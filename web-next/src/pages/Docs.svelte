<script lang="ts">
  /* 单据中心 · 列表 · Svelte 5（含报价→合同→送货单 链路分组） */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');
  const selfId = $derived(String(me?.id ?? ''));

  const type0 = untrack(() => params.get('type') || '');
  const status0 = untrack(() => params.get('status') || '');
  const kw0 = untrack(() => params.get('q') || '');
  const from0 = untrack(() => params.get('from') || '');
  const to0 = untrack(() => params.get('to') || '');
  const customerId0 = untrack(() => params.get('customer_id') || '');
  const quick0 = untrack(() => params.get('quick') || '');
  const ownerQ0 = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));
  const page0 = untrack(() => Number(params.get('page') || 1));

  const allMode = $derived(ownerQ0 === 'all');
  const owner = $derived(isAdmin ? (allMode ? '' : (ownerQ0 || selfId)) : '');
  const ownerParam = $derived(isAdmin ? (allMode ? 'all' : owner) : '');
  const viewingOther = $derived(!!owner && owner !== selfId);

  let kw = $state(kw0);
  let quickSel = $state(quick0);
  let statusSel = $state(status0);
  let from = $state(from0);
  let to = $state(to0);
  let customerSel = $state(customerId0);
  let ownerSel = $state(allMode ? 'all' : ownerQ0);

  let data = $state<any>(null);
  let error = $state('');
  let loading = $state(true);
  let exporting = $state(false);

  const TYPE_ORDER: Record<string, number> = { quote: 0, contract: 1, delivery: 2 };

  const pages = $derived(Math.max(1, (data && data.pages) || Math.ceil(((data && data.total) || 0) / ((data && data.page_size) || 20))));

  const title = $derived(
    !isAdmin || allMode ? '单据中心'
      : viewingOther
        ? `${(ctx.state.owners.find((o: any) => String(o.id) === owner) || {}).display_name || '成员'}的单据`
        : '我的单据'
  );

  const commonFilters = $derived.by(() => {
    const o: Record<string, string> = {};
    if (ownerParam) o.owner = ownerParam;
    if (kw0) o.q = kw0;
    if (status0) o.status = status0;
    if (from0) o.from = from0;
    if (to0) o.to = to0;
    if (customerId0) o.customer_id = customerId0;
    return o;
  });

  const statusOpts = $derived.by(() => {
    const m = (ctx.state.meta && ctx.state.meta.statuses) || {};
    if (type0) return (m[type0] || []).map((s: any) => ({ key: s.key, label: s.label }));
    const all: any[] = Object.values(m).flat() as any[];
    const seen = new Set<string>();
    const out: any[] = [];
    for (const s of all) {
      if (!s || seen.has(s.key)) continue;
      seen.add(s.key);
      out.push({ key: s.key, label: s.label });
    }
    return out;
  });

  const quickOpts: [string, string][] = [
    ['', '普通筛选'],
    ['quote_no_contract', '报价未转合同'],
    ['contract_no_delivery', '合同未送货'],
    ['delivery_pending', '送货待接收'],
    ['delivery_received', '仓库处理中'],
  ];

  function tabHref(t: string) {
    const p = new URLSearchParams(commonFilters as any);
    if (t) p.set('type', t);
    return '#/docs?' + p.toString();
  }

  function switchHref() {
    const p = new URLSearchParams(commonFilters as any);
    p.set('owner', allMode ? String(selfId) : 'all');
    if (type0) p.set('type', type0);
    return '#/docs?' + p.toString();
  }

  function pageHref(n: number) {
    const p = new URLSearchParams(params.toString());
    p.set('page', String(n));
    return '#/docs?' + p.toString();
  }

  async function load() {
    loading = true; error = '';
    const p = new URLSearchParams();
    if (type0) p.set('type', type0);
    if (status0) p.set('status', status0);
    if (kw0) p.set('q', kw0);
    if (from0) p.set('from', from0);
    if (to0) p.set('to', to0);
    if (customerId0) p.set('customer_id', customerId0);
    if (quick0) p.set('quick', quick0);
    if (ownerParam) p.set('owner', ownerParam);
    p.set('page', String(page0));
    try {
      data = await ctx.api('/documents?' + p.toString());
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  /* 把同一条业务链的单据按 报价 → 合同 → 送货单 排好，父在前子在后 */
  type Group = { chain: boolean; root?: any; countText?: string; pathText?: string; rows: { doc: any; relation: string }[] };

  const groups = $derived.by<Group[]>(() => {
    const items = (data && data.items) || [];
    const map = new Map<string, any[]>();
    items.forEach((x: any) => {
      const k = String(x.root_id || x.id);
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(x);
    });
    const out: Group[] = [];
    for (const list of map.values()) {
      const byId = new Map<number, any>(list.map((x: any) => [Number(x.id), x]));
      const kidsOf = (pid: number) => list.filter((x: any) => Number(x.parent_id) === pid)
        .sort((a: any, b: any) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id));
      const ordered: any[] = [];
      const seen = new Set<number>();
      const walk = (x: any) => {
        if (seen.has(Number(x.id))) return;
        seen.add(Number(x.id));
        ordered.push(x);
        kidsOf(Number(x.id)).forEach(walk);
      };
      list.filter((x: any) => !byId.has(Number(x.parent_id)))
        .sort((a: any, b: any) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id))
        .forEach(walk);
      list.filter((x: any) => !seen.has(Number(x.id)))
        .sort((a: any, b: any) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id))
        .forEach(walk);

      if (!list.some((x: any) => x.chain_size > 1)) {
        out.push({ chain: false, rows: [{ doc: ordered[0], relation: '' }] });
        continue;
      }
      const rootDoc = ordered.find((x: any) => x.type === 'quote') || ordered[0];
      const chainTotal = rootDoc.chain_size || list.length;
      const countText = chainTotal > list.length ? `共 ${chainTotal} 张 · 本页 ${list.length}` : `共 ${chainTotal} 张`;
      const rootType = rootDoc.root_type || rootDoc.type;
      const pathText = rootType === 'quote' ? '报价单 → 合同 → 送货单' : rootType === 'contract' ? '合同 → 送货单' : '';
      out.push({
        chain: true, root: rootDoc, countText, pathText,
        rows: ordered.map((x: any) => {
          const parent = byId.get(Number(x.parent_id));
          return { doc: x, relation: parent ? `${ctx.typeLabel(parent.type)} → ${ctx.typeLabel(x.type)}` : '根单据' };
        }),
      });
    }
    return out;
  });

  function whText(s: string) {
    return ({ pending: '待接收', received: '处理中', done: '已完成' } as any)[s] || s;
  }

  function whCls(s: string) { return s === 'done' ? 'accepted' : s === 'received' ? 'sent' : 'draft'; }

  /* 单击 300ms 进详情，双击进编辑 */
  const timers = new Map<any, any>();
  function rowClick(e: MouseEvent, x: any) {
    if (e.detail > 1) return;
    const old = timers.get(x.id);
    if (old) clearTimeout(old);
    timers.set(x.id, setTimeout(() => { timers.delete(x.id); ctx.nav('#/doc?id=' + x.id); }, 300));
  }
  function rowDbl(e: MouseEvent, x: any) {
    e.preventDefault();
    const t = timers.get(x.id);
    if (t) { clearTimeout(t); timers.delete(x.id); }
    ctx.nav('#/doc/edit?id=' + x.id);
  }
  $effect(() => () => { timers.forEach((t) => clearTimeout(t)); timers.clear(); });

  /* 日期快选 */
  function pad2(n: number) { return String(n).padStart(2, '0'); }
  function ymd(d: Date) { return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
  function dateRange(key: string): [string, string] {
    const now = new Date();
    const shift = (days: number) => { const d = new Date(now); d.setDate(d.getDate() - days); return d; };
    switch (key) {
      case 'thisMonth': return [ymd(new Date(now.getFullYear(), now.getMonth(), 1)), ymd(new Date(now.getFullYear(), now.getMonth() + 1, 0))];
      case 'lastMonth': return [ymd(new Date(now.getFullYear(), now.getMonth() - 1, 1)), ymd(new Date(now.getFullYear(), now.getMonth(), 0))];
      case 'last7': return [ymd(shift(6)), ymd(now)];
      case 'last30': return [ymd(shift(29)), ymd(now)];
      case 'last90': return [ymd(shift(89)), ymd(now)];
      default: return ['', ''];
    }
  }

  function applyChip(key: string) {
    const [f, t] = dateRange(key);
    from = f; to = t;
    submit();
  }

  function submit() {
    const p = new URLSearchParams();
    if (type0 && !quickSel) p.set('type', type0);
    if (quickSel) p.set('quick', quickSel);
    if (kw.trim()) p.set('q', kw.trim());
    if (statusSel) p.set('status', statusSel);
    if (from) p.set('from', from);
    if (to) p.set('to', to);
    if (customerSel) p.set('customer_id', customerSel);
    if (ownerSel === 'all') p.set('owner', 'all');
    else if (ownerSel && ownerSel !== selfId) p.set('owner', ownerSel);
    ctx.nav('#/docs' + (p.toString() ? '?' + p.toString() : ''));
  }

  async function exportCsv() {
    exporting = true;
    const qs = new URLSearchParams(String(location.hash.split('?')[1] || ''));
    qs.delete('page'); qs.delete('page_size');
    try {
      const res = await fetch('/api/documents/export' + (qs.toString() ? '?' + qs.toString() : ''), {
        headers: ctx.state.token ? { Authorization: 'Bearer ' + ctx.state.token } : {},
      });
      if (!res.ok) throw new Error('导出失败 ' + res.status);
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement('a');
      a.href = url;
      a.download = `单据清单-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      ctx.toast('已按当前筛选导出 CSV');
    } catch (err: any) {
      ctx.toast(err.message || '导出失败', true);
    } finally {
      exporting = false;
    }
  }
</script>

<PageHead
  title={title}
  desc={`共 ${data?.total ?? 0} 张 · 编号全系统共用，遇到已占用号自动跳过 · 单击查看，双击编辑${isAdmin && allMode ? ' · 当前显示所有成员的单据' : ''}${viewingOther ? ' · 正在查看成员单据，新建请先切回“我的单据”' : ''}`}
>
  {#snippet actions()}
    {#if isAdmin}
      <a class="btn ghost" href={switchHref()}>{allMode ? '只看我的单据' : '显示所有成员单据'}</a>
    {/if}
    {#if !viewingOther}
      <a class="btn" href="#/cost">配置成本表</a>
      <button class="btn" onclick={() => ctx.nav('#/doc/new?type=quote')}>+ 报价单</button>
      <button class="btn" onclick={() => ctx.nav('#/doc/new?type=contract')}>+ 合同</button>
      <button class="btn primary" onclick={() => ctx.nav('#/doc/new?type=delivery')}>+ 送货单</button>
    {/if}
  {/snippet}
</PageHead>

<div class="card">
  <div class="doc-top">
    <div class="doc-tabs">
      {#each ['', 'quote', 'contract', 'delivery'] as t (t)}
        <a class="btn ghost {t === type0 ? 'primary' : ''}" style="border:0;padding:5px 12px" href={tabHref(t)}>{t ? ctx.typeLabel(t) : '全部'}</a>
      {/each}
    </div>
    <div class="doc-pager">
      <span class="tiny">第 {data?.page ?? 1} / {pages} 页 · 共 {data?.total ?? 0} 张</span>
      {#if (data?.page ?? 1) > 1}<a class="btn sm" href={pageHref((data?.page ?? 1) - 1)}>上一页</a>{/if}
      {#if (data?.page ?? 1) < pages}<a class="btn sm" href={pageHref((data?.page ?? 1) + 1)}>下一页</a>{/if}
      <button class="btn sm" type="button" title="按当前筛选条件导出，最多 2 万行" disabled={exporting} onclick={exportCsv}>
        {exporting ? '导出中…' : '导出 CSV'}
      </button>
    </div>
  </div>

  <form id="fDoc" class="doc-filter" onsubmit={(e) => { e.preventDefault(); submit(); }}>
    <div class="df-line">
      <div class="search"><input class="input" bind:value={kw} placeholder="单号 / 客户 / 标题" /></div>
      <select class="input" name="quick" title="快捷筛选" bind:value={quickSel}>
        {#each quickOpts as [k, l] (k)}<option value={k}>{l}</option>{/each}
      </select>
      <div class="df-dates">
        <div class="df-date" class:is-empty={!from}>
          <input class="input" type="date" title="开始日期" bind:value={from} />
          <span class="df-ph">开始日期</span>
        </div>
        <span class="df-tilde">至</span>
        <div class="df-date" class:is-empty={!to}>
          <input class="input" type="date" title="结束日期" bind:value={to} />
          <span class="df-ph">结束日期</span>
        </div>
      </div>
      <select class="input" name="customer_id" title="按客户筛选" bind:value={customerSel}>
        <option value="">全部客户</option>
        {#each ctx.state.customers as c (c.id)}<option value={String(c.id)}>{c.name}</option>{/each}
      </select>
      <select class="input" name="status" bind:value={statusSel}>
        <option value="">全部状态</option>
        {#each statusOpts as s (s.key)}<option value={s.key}>{s.label}</option>{/each}
      </select>
      {#if isAdmin}
        <select class="input" name="owner" bind:value={ownerSel}>
          <option value="" selected={!allMode && String(owner) === selfId}>我的单据</option>
          <option value="all">全部成员</option>
          {#each ctx.state.owners.filter((o: any) => String(o.id) !== selfId) as o (o.id)}
            <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
          {/each}
        </select>
      {/if}
    </div>
    <div class="df-chips">
      <button class="btn">筛选</button>
      <a class="btn ghost sm" href="#/docs">重置</a>
      <span class="df-sep"></span>
      <span class="tiny">日期快选</span>
      {#each [['thisMonth', '本月'], ['lastMonth', '上月'], ['last7', '近 7 天'], ['last30', '近 30 天'], ['last90', '近 90 天'], ['clear', '不限日期']] as [k, l] (k)}
        <button
          type="button"
          class="chip"
          class:on={!!(dateRange(k)[0] && dateRange(k)[0] === from0 && dateRange(k)[1] === to0)}
          onclick={() => applyChip(k)}
        >{l}</button>
      {/each}
      <span class="spacer"></span>
      <span class="tiny df-hint">导出会带上当前筛选条件</span>
    </div>
  </form>

  {#if error}
    <div class="empty"><b>加载失败</b>{error}</div>
  {:else if loading && !data}
    <div class="empty" style="padding:24px">正在加载单据…</div>
  {:else}
    <table class="tb">
      <thead>
        <tr>
          <th>类型</th><th>编号</th><th>客户</th><th>关联</th><th class="right">金额</th>
          <th>状态</th><th>日期</th><th>制单人</th>
        </tr>
      </thead>
      <tbody>
        {#each groups as g, gi (gi)}
          {#if g.chain}
            <tr class="chain-group">
              <td colspan="8">
                <div class="chain-group-head">
                  <span class="cg-label">关联单据</span>
                  <b>{g.root.root_doc_no || g.root.doc_no}</b>
                  <span class="badge">{g.countText}</span>
                  <span class="cg-cust">{g.root.customer_name || ''}</span>
                  <span class="cg-path">{g.pathText}</span>
                </div>
              </td>
            </tr>
          {/if}
          {#each g.rows as r (r.doc.id)}
            <tr
              class="clickable"
              class:chain-member={g.chain}
              title="单击查看详情，双击进入编辑"
              onclick={(e) => rowClick(e, r.doc)}
              ondblclick={(e) => rowDbl(e, r.doc)}
            >
              <td><span class="type-tag {r.doc.type}">{ctx.typeLabel(r.doc.type)}</span></td>
              <td class="mono">{r.doc.doc_no}</td>
              <td>{r.doc.customer_name || '—'}</td>
              <td class="tiny">{r.relation || '—'}</td>
              <td class="right nowrap">￥{ctx.fmt(r.doc.amount)}</td>
              <td>
                <span class="badge {r.doc.status}">{ctx.statusLabel(r.doc.type, r.doc.status)}</span>
                {#if r.doc.type === 'delivery' && r.doc.warehouse_status && r.doc.warehouse_status !== 'none'}
                  <div style="margin-top:3px"><span class="badge {whCls(r.doc.warehouse_status)}">仓 {whText(r.doc.warehouse_status)}</span></div>
                {/if}
              </td>
              <td class="tiny nowrap">{r.doc.doc_date}</td>
              <td class="tiny nowrap">{r.doc.owner_name || r.doc.owner_username || ''}</td>
            </tr>
          {/each}
        {:else}
          <tr>
            <td colspan="8">
              <div class="empty">
                <b>暂无单据</b>{viewingOther ? '该成员还没有单据' : allMode ? '所有成员都还没有单据' : '点右上角新建，或从旧系统导入备份'}
              </div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>
