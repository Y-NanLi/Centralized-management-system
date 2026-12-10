<script lang="ts">
  /* 单据编辑器外壳 · Svelte 5
     三套生成器（web/templates/*.html）原样跑在 iframe 里，通信仍走 postMessage 桥；
     这里负责：新建/编辑的前置检查、草稿恢复、给生成器喂数据（localStorage）、加载态、草稿角标、保存后跳转。 */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import Button from '$lib/components/ui/button.svelte';
  import Card from '$lib/components/ui/card.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params?: URLSearchParams; onReady?: () => void } = $props();

  let label = $state('单据');
  let frameSrc = $state('');
  let loading = $state(true);
  let stalled = $state(false);
  let badge = $state('');
  let badgeCls = $state('');
  let failed = $state('');

  /* 任何一步卡住（旧缓存、模块没下来、接口不响应）都要给个说法，不能一直转圈 */
  function withTimeout<T>(p: Promise<T>, ms: number, what: string): Promise<T> {
    return new Promise<T>((resolve, reject) => {
      const t = setTimeout(
        () => reject(new Error(`${what}超过 ${Math.round(ms / 1000)} 秒没响应，多半是浏览器还在用旧缓存，按 Ctrl+F5 强制刷新一次`)),
        ms,
      );
      p.then(
        (v) => { clearTimeout(t); resolve(v); },
        (e) => { clearTimeout(t); reject(e); },
      );
    });
  }

  let alive = true;
  let currentId = 0;
  let currentTitle = '';

  let tplCache: any = null;
  let editorCache: any = null;
  async function legacyTpl() {
    if (!tplCache) tplCache = await import(/* @vite-ignore */ '/assets/' + 'js/template-editor.js');
    return tplCache;
  }
  async function legacyEditor() {
    if (!editorCache) editorCache = await import(/* @vite-ignore */ '/assets/' + 'js/editor.js');
    return editorCache;
  }

  /* ---------------- 组装 ed（新建 / 编辑） ---------------- */
  async function buildEd(): Promise<any> {
    const m = await legacyEditor();
    const id = params?.get('id');
    if (id) {
      const d = await ctx.api('/documents/' + id);
      if (d.locked && params?.get('print') !== '1') {
        ctx.toast('该单据已生成下游单据，金额和明细已锁定；请在详情页修改状态或备注', true);
        ctx.nav('#/doc?id=' + d.id);
        return null;
      }
      const w = d.warehouse_status || 'none';
      if (d.type === 'delivery') {
        if (w === 'pending') {
          ctx.toast(ctx.state.user?.role === 'warehouse' ? '请先在仓库打单页接收这张送货单' : '已提交仓库，接收前只能撤回，不能编辑', true);
          ctx.nav('#/doc?id=' + d.id);
          return null;
        }
        if ((w === 'received' || w === 'done') && ctx.state.user?.role !== 'warehouse') {
          ctx.toast('仓库流程中的送货单只能由仓库账号编辑', true);
          ctx.nav('#/doc?id=' + d.id);
          return null;
        }
      }
      return {
        id: d.id, type: d.type, payload: d.payload, status: d.status, doc_date: d.doc_date,
        doc_no: d.doc_no, title: d.title, remark: d.remark, company_id: d.company_id, owner_name: d.owner_name,
        /* 客户档案跟行字段一起带给生成器：payload.cust 被写坏时靠它兜回详情页看到的客户 */
        customer_name: d.customer_name || '', customer_short: d.customer_short || '', customer_contact: d.customer_contact || '',
        customer_phone: d.customer_phone || '', customer_fax: d.customer_fax || '', customer_addr: d.customer_addr || '',
        updated_at: d.updated_at, locked: !!d.locked,
      };
    }

    const me = ctx.state.user || {};
    const type = me.role === 'warehouse' ? 'delivery' : (params?.get('type') || 'quote');
    const defCo = me.def_company ? (ctx.state.companies || []).find((c: any) => c.id === Number(me.def_company)) : null;
    const company = defCo || (ctx.state.companies || [])[0];
    if (!company) throw new Error('还没有公司主体，请先在基础资料里添加公司');
    const payload = m.blankPayload(type, company);
    const noPreview = await ctx.api(`/number/next?type=${type}&company_id=${company.id}`);
    payload.no = noPreview.doc_no;
    if (type === 'delivery') {
      payload.maker = me.name || me.username || '';
      payload.agent = me.def_agent || '';
    }
    if (payload.cust) {
      if (type === 'contract' && me.def_addr) payload.cust.addr = me.def_addr;
      if (me.phone) payload.cust.phone = me.phone;
      payload._def_addr = me.def_addr || '';
      payload._def_phone = me.phone || '';
    }
    return {
      id: 0, type, payload, status: 'draft', doc_date: ctx.today(), doc_no: noPreview.doc_no,
      title: '', remark: '', company_id: company.id,
    };
  }

  /* ---------------- 桥：生成器 → 集中系统 ---------------- */
  function onMessage(ev: MessageEvent) {
    if (!alive) return;
    if (ev.origin !== location.origin) return;
    const d = (ev.data || {}) as any;
    if (d.source !== 'central-template') return;
    const tpl = tplCache;
    if (!tpl) return;
    const type = edType;
    if (d.docType && d.docType !== type) return;

    if (d.type === 'ready') {
      loading = false;
      return;
    }
    if (d.type === 'draft') {
      if (!tpl.autoSaveOn()) return;
      if (!edLocked) tpl.saveDraft(type, d.id || currentId, d.state, d.savedAt);
      if (d.savedAt) {
        badge = '本地草稿已暂存 ' + new Date(d.savedAt).toLocaleTimeString('zh-CN', { hour12: false });
        badgeCls = '';
      }
      return;
    }
    if (d.type === 'saved') {
      const oldId = currentId;
      currentId = Number(d.id) || currentId;
      if (d.title) currentTitle = d.title;
      tpl.removeDraft(type, oldId);
      tpl.removeDraft(type, currentId);
      badge = '已保存到系统';
      badgeCls = 'saved';
      try {
        const meta = JSON.parse(localStorage.getItem('__central_template_meta') || '{}') || {};
        meta.docId = currentId;
        if (currentTitle != null) meta.title = currentTitle;
        localStorage.setItem('__central_template_meta', JSON.stringify(meta));
      } catch { /* meta 只用于刷新恢复 */ }
      if (currentId) history.replaceState(null, '', `#/doc?id=${currentId}`);
      return;
    }
    if (d.type === 'close') {
      if (Number(d.id)) currentId = Number(d.id);
      alive = false;
      ctx.nav(currentId ? `#/doc?id=${currentId}&t=${Date.now()}` : '#/docs');
    }
  }

  let edType = 'quote';
  let edLocked = false;

  function onFrameLoad() {
    setTimeout(() => { if (alive) loading = false; }, 900);
  }

  onMount(async () => {
    let tpl: any = null;
    let ed: any = null;
    try {
      tpl = await withTimeout(legacyTpl(), 8000, '编辑器模块加载');
      ed = await withTimeout(buildEd(), 12000, '单据数据准备');
    } catch (e: any) {
      failed = e?.message || String(e);
      ctx.toast(failed, true);
      loading = false;
      return;
    }
    if (!ed) { loading = false; return; }

    edType = ed.type;
    edLocked = !!ed.locked;
    currentId = Number(ed.id) || 0;
    currentTitle = ed.title || '';
    label = ctx.typeLabel(ed.type);
    const autoPrint = params?.get('print') === '1';

    /* 草稿：先清过期，再看有没有更晚的未保存内容 */
    let recovered = null;
    tpl.cleanupDrafts();
    if (ed.locked) tpl.removeDraft(ed.type, ed.id);
    const localDraft = ed.locked ? null : tpl.readDraft(ed.type, ed.id);
    if (localDraft) {
      if (ed.id && ed.updated_at && Number(localDraft.savedAt) <= Date.parse(ed.updated_at)) {
        tpl.removeDraft(ed.type, ed.id);
      } else {
        const action = await tpl.askRecoverDraft(ed, localDraft);
        if (action === 'restore') recovered = localDraft.state;
        else if (action === 'discard') tpl.removeDraft(ed.type, ed.id);
      }
    }

    try {
      await withTimeout(tpl.seedCompanies(), 8000, '公司主体读取');
      tpl.seed(ed, autoPrint, recovered);
    } catch (e: any) {
      failed = e.message || String(e);
      ctx.toast(failed, true);
      loading = false;
      return;
    }

    badge = tpl.autoSaveOn() ? '本地草稿自动保存已开启' : '本地草稿自动保存已关闭';
    if (recovered) { badge = '已恢复本地草稿，保存后写入系统'; badgeCls = 'restored'; }

    frameSrc = `/templates/${ed.type}.html?central=1&doc=${Number(ed.id) || 0}&company_id=${Number(ed.company_id) || 0}&_=${Date.now()}`;
    window.addEventListener('message', onMessage);
    /* iframe 长时间没回 ready：不装作好了，直接把话说明白 */
    setTimeout(() => { if (alive && loading) stalled = true; }, 12000);
    onReady?.();
  });

  $effect(() => () => {
    alive = false;
    window.removeEventListener('message', onMessage);
  });
</script>

{#if failed}
  <div class="ui-v2">
    <Card>
      <div class="flex items-start gap-3">
        <div class="grid size-9 shrink-0 place-items-center rounded-full bg-destructive/10 text-destructive">
          <svg class="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v5M12 16.5v.01" /></svg>
        </div>
        <div class="min-w-0 flex-1">
          <div class="text-[13.5px] font-semibold text-foreground">编辑器打不开</div>
          <p class="mt-1 text-[12px] leading-relaxed text-muted-foreground">{failed}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <Button size="sm" onclick={() => location.reload()}>重新加载</Button>
            <Button variant="outline" size="sm" onclick={() => ctx.nav('#/docs')}>返回单据列表</Button>
          </div>
        </div>
      </div>
    </Card>
  </div>
{:else}
  <div class="tpl-overlay">
    {#if frameSrc}
      <iframe
        class="tpl-frame"
        title={`${label}生成器`}
        allow="clipboard-write; clipboard-read"
        src={frameSrc}
        onload={onFrameLoad}
      ></iframe>
    {/if}
    <div class="tpl-loading" class:hide={!loading && !stalled}>
      {#if stalled}
        <div class="ui-v2 w-full max-w-[460px] rounded-xl border border-border bg-card px-5 py-4 text-center shadow-[0_18px_50px_-24px_rgba(15,23,42,.35)]">
          <div class="text-[13.5px] font-semibold text-foreground">生成器 12 秒还没打开</div>
          <p class="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
            多半是浏览器还在用旧页面缓存。按 <b class="text-foreground">Ctrl + F5</b> 强制刷新一次通常就好；还不行就返回单据列表再来。
          </p>
          <div class="mt-3 flex justify-center gap-2">
            <Button size="sm" onclick={() => location.reload()}>强制重试</Button>
            <Button variant="outline" size="sm" onclick={() => ctx.nav('#/docs')}>返回单据列表</Button>
          </div>
        </div>
      {:else}
        <span class="tpl-spin"></span><span>正在打开{label}生成器…</span>
      {/if}
    </div>
    {#if badge}
      <div class="draft-badge" class:restored={badgeCls === 'restored'} class:saved={badgeCls === 'saved'}>{badge}</div>
    {/if}
  </div>
{/if}
