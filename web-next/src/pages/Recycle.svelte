<script lang="ts">
  /* 回收站 · Svelte 5（单据 / 文件 / 管理员保管区 三个子页） */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');

  const rawKind = untrack(() => params.get('kind'));
  const kind = untrack(() => (rawKind === 'file' ? 'file' : rawKind === 'vault' ? 'vault' : 'doc'));
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));

  let data = $state<any>(null);
  let error = $state('');
  let loading = $state(true);
  let preview = $state<any>(null);      // 预览中的回收站单据
  let previewLoading = $state(false);

  const purgeLabel = $derived(isAdmin ? '移出回收站' : '永久删除');
  const purgeAskDoc = $derived(isAdmin
    ? `移出回收站后，这张单据会转给管理员再保管 ${data?.vault_days ?? 30} 天，期间只有管理员能恢复，${data?.vault_days ?? 30} 天后才彻底删除。确定继续？`
    : '立即永久删除这张单据？删除后不可恢复，建议先点「查看」核对内容。');
  const purgeAskFile = $derived(isAdmin
    ? `移出回收站后，这个文件会转给管理员再保管 ${data?.vault_days ?? 30} 天，期间只有管理员能恢复，${data?.vault_days ?? 30} 天后才彻底删除。确定继续？`
    : '立即永久删除这个文件？删除后不可恢复。');
  const purgeDone = $derived(isAdmin ? `已移出回收站，转管理员保管 ${data?.vault_days ?? 30} 天` : '已永久删除');
  const vaultCount = $derived(((data?.vault_documents || []).length) + ((data?.vault_files || []).length));

  async function load() {
    loading = true; error = '';
    try {
      const p = new URLSearchParams();
      if (owner) p.set('owner', owner);
      data = await ctx.api('/recycle' + (p.toString() ? '?' + p.toString() : ''));
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  function tabHref(k: string) {
    const p = new URLSearchParams();
    if (k === 'file') p.set('kind', 'file');
    if (k === 'vault') p.set('kind', 'vault');
    if (owner) p.set('owner', owner);
    return '#/recycle' + (p.toString() ? '?' + p.toString() : '');
  }

  function onOwnerChange(e: Event) {
    const v = (e.currentTarget as HTMLSelectElement).value;
    const p = new URLSearchParams();
    if (kind === 'file') p.set('kind', 'file');
    else if (kind === 'vault') p.set('kind', 'vault');
    if (v) p.set('owner', v);
    ctx.nav('#/recycle' + (p.toString() ? '?' + p.toString() : ''));
  }

  function kb(n: any) { return (Number(n) / 1024).toFixed(0) + ' KB'; }

  function fileMark(f: any) {
    if (/^image\//.test(f.mime || '')) return 'IMG';
    return String((f.name || '').split('.').pop() || 'FILE').slice(0, 4).toUpperCase();
  }

  async function viewDoc(d: any) {
    previewLoading = true;
    preview = { doc_no: d.doc_no };
    try {
      preview = await ctx.api('/recycle/documents/' + d.id);
    } catch (e: any) {
      preview = null;
      ctx.toast(e.message, true);
    } finally {
      previewLoading = false;
    }
  }

  async function act(path: string, method: string, done: string, ask?: string) {
    if (ask && !(await ctx.confirmBox(ask, purgeLabel))) return;
    try {
      await ctx.api(path, { method });
      ctx.toast(done);
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  const pv = $derived(preview || {});
  const pvPayload = $derived(pv.payload || {});
  const pvItems = $derived(
    (Array.isArray(pvPayload.items) ? pvPayload.items : []).filter((it: any) => it && (it.name || it.spec))
  );
</script>

<PageHead title="回收站" raw={true}>
  {#snippet actions()}
    <div style="display:flex;gap:8px;align-items:center">
      {#if isAdmin}
        <select class="input" style="width:150px" value={owner} onchange={onOwnerChange}>
          <option value="">全部成员</option>
          {#each ctx.state.owners as o (o.id)}
            <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
          {/each}
        </select>
      {/if}
    </div>
  {/snippet}
</PageHead>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading && !data}
  <div class="card"><div class="empty" style="padding:24px">正在加载回收站…</div></div>
{:else if data}
  <div class="card">
    <div class="toolbar">
      <div style="display:flex;gap:4px;background:#f3f6fb;border-radius:9px;padding:3px">
        <a class="btn ghost {kind === 'doc' ? 'primary' : ''}" style="border:0;padding:5px 14px" href={tabHref('doc')}>单据 {data.documents.length}</a>
        <a class="btn ghost {kind === 'file' ? 'primary' : ''}" style="border:0;padding:5px 14px" href={tabHref('file')}>文件 {data.files.length}</a>
        {#if isAdmin}
          <a class="btn ghost {kind === 'vault' ? 'primary' : ''}" style="border:0;padding:5px 14px" href={tabHref('vault')}>管理员保管区 {vaultCount}</a>
        {/if}
      </div>
      <div class="spacer"></div>
      <div class="tiny">到期由系统每 6 小时自动处理一次</div>
    </div>

    {#if kind === 'vault'}
      <div class="tiny" style="padding:0 0 10px">这里的条目已经从回收站「永久删除」，磁盘文件仍在服务器上再保留 {data.vault_days} 天，只有管理员能看到和恢复，到期后自动彻底删除。</div>
      <h3 style="font-size:14px;margin:0 0 8px">单据 <span class="tiny">{data.vault_documents.length} 张</span></h3>
      <table class="tb">
        <thead><tr><th>类型</th><th>编号</th><th>客户 / 标题</th><th>制单人</th><th>删除时间</th><th>保管</th><th>操作</th></tr></thead>
        <tbody>
          {#each data.vault_documents as d (d.id)}
            <tr>
              <td><span class="type-tag {d.type}">{ctx.typeLabel(d.type)}</span></td>
              <td class="mono">{d.doc_no}</td>
              <td>{d.customer_name || d.title || '—'}</td>
              <td class="tiny">{d.owner_name || d.owner_username || '—'}</td>
              <td class="tiny nowrap">{ctx.dt(d.deleted_at)}</td>
              <td><span class="badge" style="background:#fdecea;color:#b3261e">剩 {d.days_left} 天</span></td>
              <td class="nowrap">
                <button class="btn sm" onclick={() => viewDoc(d)}>查看</button>
                <button class="btn sm" onclick={() => act('/recycle/vault/documents/' + d.id + '/restore', 'POST', '单据已恢复回正常列表')}>恢复</button>
                <button class="btn sm danger" onclick={() => act('/recycle/vault/documents/' + d.id, 'DELETE', '已彻底删除', '跳过剩余保管期，立刻彻底删除这张单据和它的明细？删除后无法恢复。')}>彻底删除</button>
              </td>
            </tr>
          {:else}
            <tr><td colspan="7"><div class="empty">保管区里没有单据</div></td></tr>
          {/each}
        </tbody>
      </table>
      <h3 style="font-size:14px;margin:18px 0 8px">文件 <span class="tiny">{data.vault_files.length} 个</span></h3>
      <table class="tb">
        <thead><tr><th>文件名</th><th>大小</th><th>类别</th><th>归属人</th><th>删除时间</th><th>保管</th><th>操作</th></tr></thead>
        <tbody>
          {#each data.vault_files as f (f.id)}
            <tr>
              <td><b>{f.name}</b></td>
              <td class="tiny">{kb(f.size)}</td>
              <td class="tiny">{f.category || 'other'}</td>
              <td class="tiny">{f.owner_name || f.owner_username || '—'}</td>
              <td class="tiny nowrap">{ctx.dt(f.deleted_at)}</td>
              <td><span class="badge" style="background:#fdecea;color:#b3261e">剩 {f.days_left} 天</span></td>
              <td class="nowrap">
                <button class="btn sm" onclick={() => act('/recycle/vault/files/' + f.id + '/restore', 'POST', '文件已恢复回文件库')}>恢复</button>
                <button class="btn sm danger" onclick={() => act('/recycle/vault/files/' + f.id, 'DELETE', '已彻底删除', '跳过剩余保管期，立刻彻底删除这个文件和磁盘上的实体？删除后无法恢复。')}>彻底删除</button>
              </td>
            </tr>
          {:else}
            <tr><td colspan="7"><div class="empty">保管区里没有文件</div></td></tr>
          {/each}
        </tbody>
      </table>
    {:else if kind === 'doc'}
      <table class="tb">
        <thead><tr><th>类型</th><th>编号</th><th>客户 / 标题</th><th>制单人</th><th>删除时间</th><th>保留</th><th>操作</th></tr></thead>
        <tbody>
          {#each data.documents as d (d.id)}
            <tr>
              <td><span class="type-tag {d.type}">{ctx.typeLabel(d.type)}</span></td>
              <td class="mono">{d.doc_no}</td>
              <td>{d.customer_name || d.title || '—'}</td>
              <td class="tiny">{d.owner_name || d.owner_username || '—'}</td>
              <td class="tiny nowrap">{ctx.dt(d.deleted_at)}</td>
              <td><span class="badge" style="background:#fff3e0;color:#a15c00">剩 {d.days_left} 天</span></td>
              <td class="nowrap">
                <button class="btn sm" onclick={() => viewDoc(d)}>查看</button>
                <button class="btn sm" onclick={() => act('/recycle/documents/' + d.id + '/restore', 'POST', '单据已恢复')}>恢复</button>
                <button class="btn sm danger" onclick={() => act('/recycle/documents/' + d.id, 'DELETE', purgeDone, purgeAskDoc)}>{purgeLabel}</button>
              </td>
            </tr>
          {:else}
            <tr><td colspan="7"><div class="empty">回收站里没有单据</div></td></tr>
          {/each}
        </tbody>
      </table>
    {:else}
      <table class="tb">
        <thead><tr><th>文件名</th><th>大小</th><th>类别</th><th>归属人</th><th>删除时间</th><th>保留</th><th>操作</th></tr></thead>
        <tbody>
          {#each data.files as f (f.id)}
            <tr>
              <td><b>{f.name}</b></td>
              <td class="tiny">{kb(f.size)}</td>
              <td class="tiny">{f.category || 'other'}</td>
              <td class="tiny">{f.owner_name || f.owner_username || '—'}</td>
              <td class="tiny nowrap">{ctx.dt(f.deleted_at)}</td>
              <td><span class="badge" style="background:#fff3e0;color:#a15c00">剩 {f.days_left} 天</span></td>
              <td class="nowrap">
                <button class="btn sm" onclick={() => act('/recycle/files/' + f.id + '/restore', 'POST', '文件已恢复')}>恢复</button>
                <button class="btn sm danger" onclick={() => act('/recycle/files/' + f.id, 'DELETE', purgeDone, purgeAskFile)}>{purgeLabel}</button>
              </td>
            </tr>
          {:else}
            <tr><td colspan="7"><div class="empty">回收站里没有文件</div></td></tr>
          {/each}
        </tbody>
      </table>
    {/if}
  </div>
{/if}

{#if preview}
  <Modal title={'回收站单据 · ' + (pv.doc_no || '查看')} wide={true} onclose={() => { preview = null; }}>
    {#if previewLoading}
      <div class="empty" style="padding:24px">正在读取…</div>
    {:else}
      <div class="lock-note">
        <b>{pv.in_vault ? '已移出回收站 · 管理员保管中' : '已删除 · 只读查看'}</b>
        <span>删除于 {ctx.dt(pv.deleted_at)}，操作人 {pv.deleted_by_name || pv.deleted_by_username || '—'}；{pv.in_vault
          ? `保管区剩 ${pv.days_left} 天，到期彻底删除。`
          : `剩 ${pv.days_left} 天到期自动永久删除。`}恢复后才能编辑或继续流转。</span>
      </div>
      <div style="display:flex;gap:16px;align-items:flex-start;margin-bottom:13px">
        <div style="flex:1;min-width:0">
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <span class="type-tag {pv.type}">{ctx.typeLabel(pv.type)}</span>
            <b style="font-size:18px">{pv.doc_no}</b>
            <span class="badge">{ctx.statusLabel(pv.type, pv.status)}</span>
          </div>
          <div class="tiny" style="margin-top:6px;line-height:1.8">
            {pv.customer_name || pvPayload.customer || '未填客户'} · {pv.doc_date} · 制单 {pv.owner_name || pv.owner_username || '—'} · 主体 {pv.company_name || '—'}
          </div>
          {#if pv.parent}
            <div class="tiny" style="margin-top:2px">上游单据：{ctx.typeLabel(pv.parent.type)} {pv.parent.doc_no}</div>
          {/if}
        </div>
        <div style="flex:none;text-align:right">
          <div class="tiny">金额</div>
          <div style="font-size:20px;font-weight:700">￥{ctx.fmt(pv.amount)}</div>
        </div>
      </div>
      <div class="kv">
        <div><div class="k">客户</div><div class="v">{pv.customer_name || pvPayload.customer || '未填客户'}</div></div>
        <div><div class="k">联系人</div><div class="v">{(pvPayload.cust && (pvPayload.cust.contact || pvPayload.cust.rep)) || pv.customer_contact || '—'}</div></div>
        <div><div class="k">电话</div><div class="v">{(pvPayload.cust && pvPayload.cust.phone) || pv.customer_phone || '—'}</div></div>
        <div><div class="k">地址</div><div class="v">{(pvPayload.cust && pvPayload.cust.addr) || pv.customer_addr || '—'}</div></div>
        <div><div class="k">交货 / 有效期</div><div class="v">{(pvPayload.terms && (pvPayload.terms.delivery || pvPayload.terms.validDays)) || (pvPayload.validDays ? pvPayload.validDays + ' 天' : '—')}</div></div>
        <div><div class="k">税率</div><div class="v">{pvPayload.taxRate != null ? pvPayload.taxRate + '%' : '—'}</div></div>
      </div>
      <h3 style="font-size:14px;margin:16px 0 8px">明细（{pvItems.length} 行）</h3>
      <table class="tb">
        <thead>
          <tr>
            <th style="width:40px">#</th><th>品名</th><th>规格型号</th><th style="width:60px">数量</th>
            {#if pv.type === 'delivery'}
              <th style="width:55px">单位</th>
            {:else}
              <th class="right" style="width:90px">单价</th><th class="right" style="width:100px">金额</th>
            {/if}
          </tr>
        </thead>
        <tbody>
          {#each pvItems as it, i}
            <tr>
              <td class="c">{i + 1}</td>
              <td>{it.name}</td>
              <td>{it.spec}</td>
              <td class="c">{it.qty}</td>
              {#if pv.type === 'delivery'}
                <td class="c">{it.unit || ''}</td>
              {:else}
                <td class="right">￥{ctx.fmt(it.price)}</td>
                <td class="right">￥{ctx.fmt((Number(it.qty) || 0) * (Number(it.price) || 0))}</td>
              {/if}
            </tr>
          {:else}
            <tr><td colspan="6"><div class="empty">没有明细</div></td></tr>
          {/each}
        </tbody>
      </table>
      {#if pv.type !== 'delivery'}
        <div class="total-line">
          <span class="upper">大写：{ctx.cnyUpper(pv.amount)}</span>
          <span>合计 <span class="sum">￥{ctx.fmt(pv.amount)}</span></span>
        </div>
      {/if}
      {#if pv.remark || pvPayload.remark}
        <p class="tiny" style="margin-top:9px">备注：{pv.remark || pvPayload.remark}</p>
      {/if}
      <h3 style="font-size:14px;margin:16px 0 4px">附件 <span class="tiny">{(pv.files || []).length} 个</span></h3>
      {#each pv.files || [] as f (f.id)}
        <div class="file-row" style="margin-top:7px">
          <div class="fi">{fileMark(f)}</div>
          <div class="t"><b>{f.name}</b><span>{kb(f.size)}</span></div>
          <a class="btn sm" href={ctx.fileUrl(f.id)} target="_blank">查看</a>
        </div>
      {:else}
        <div class="tiny" style="padding:6px 0">没有附件</div>
      {/each}
    {/if}
    {#snippet footer()}
      <button class="btn primary" onclick={() => { preview = null; }}>关闭</button>
    {/snippet}
  </Modal>
{/if}
