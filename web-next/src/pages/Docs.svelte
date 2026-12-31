<script lang="ts">
  /* 单据中心 · 列表 · shadcn-svelte 版（含报价→合同→送货单 链路分组）
     逻辑与 v1.80 的老实现一致，只换 DOM 与样式 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn, money } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Segmented from '$lib/components/ui/segmented.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls } from '$lib/components/ui/table.js';
  import { ICON } from '$icons';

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
  const owner = $derived(isAdmin ? (allMode ? '' : ownerQ0 || selfId) : '');
  const ownerParam = $derived(isAdmin ? (allMode ? 'all' : owner) : '');
  const viewingOther = $derived(!!owner && owner !== selfId);

  let kw = $state(kw0);
  let quickSel = $state(quick0);
  let statusSel = $state(status0);
  let from = $state(from0);
  let to = $state(to0);
  let customerSel = $state(customerId0);
  let ownerSel = $state(ownerQ0 === 'all' ? 'all' : ownerQ0);

  let data = $state<any>(null);
  let error = $state('');
  let loading = $state(true);
  let exporting = $state(false);

  const TYPE_ORDER: Record<string, number> = { quote: 0, contract: 1, delivery: 2 };

  const pages = $derived(
    Math.max(1, (data && data.pages) || Math.ceil(((data && data.total) || 0) / ((data && data.page_size) || 20))),
  );

  const title = $derived(
    !isAdmin || allMode
      ? '单据中心'
      : viewingOther
        ? `${(ctx.state.owners.find((o: any) => String(o.id) === owner) || {}).display_name || '成员'}的单据`
        : '我的单据',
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
    loading = true;
    error = '';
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

  $effect(() => {
    load();
  });

  type Group = {
    chain: boolean;
    root?: any;
    countText?: string;
    pathText?: string;
    rows: { doc: any; relation: string }[];
  };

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
      const kidsOf = (pid: number) =>
        list
          .filter((x: any) => Number(x.parent_id) === pid)
          .sort(
            (a: any, b: any) =>
              (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id),
          );
      const ordered: any[] = [];
      const seen = new Set<number>();
      const walk = (x: any) => {
        if (seen.has(Number(x.id))) return;
        seen.add(Number(x.id));
        ordered.push(x);
        kidsOf(Number(x.id)).forEach(walk);
      };
      list
        .filter((x: any) => !byId.has(Number(x.parent_id)))
        .sort(
          (a: any, b: any) =>
            (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id),
        )
        .forEach(walk);
      list
        .filter((x: any) => !seen.has(Number(x.id)))
        .sort(
          (a: any, b: any) =>
            (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id),
        )
        .forEach(walk);

      if (!list.some((x: any) => x.chain_size > 1)) {
        out.push({ chain: false, rows: [{ doc: ordered[0], relation: '' }] });
        continue;
      }
      const rootDoc = ordered.find((x: any) => x.type === 'quote') || ordered[0];
      const chainTotal = rootDoc.chain_size || list.length;
      const countText = chainTotal > list.length ? `共 ${chainTotal} 张 · 本页 ${list.length}` : `共 ${chainTotal} 张`;
      const rootType = rootDoc.root_type || rootDoc.type;
      const pathText =
        rootType === 'quote' ? '报价单 → 合同 → 送货单' : rootType === 'contract' ? '合同 → 送货单' : '';
      out.push({
        chain: true,
        root: rootDoc,
        countText,
        pathText,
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

  function whVariant(s: string): 'success' | 'info' | 'warning' {
    return s === 'done' ? 'success' : s === 'received' ? 'info' : 'warning';
  }

  const timers = new Map<any, any>();
  function rowClick(e: MouseEvent, x: any) {
    if (e.detail > 1) return;
    const old = timers.get(x.id);
    if (old) clearTimeout(old);
    timers.set(
      x.id,
      setTimeout(() => {
        timers.delete(x.id);
        ctx.nav('#/doc?id=' + x.id);
      }, 300),
    );
  }
  function rowDbl(e: MouseEvent, x: any) {
    e.preventDefault();
    const t = timers.get(x.id);
    if (t) {
      clearTimeout(t);
      timers.delete(x.id);
    }
    ctx.nav('#/doc/edit?id=' + x.id);
  }
  $effect(() => () => {
    timers.forEach((t) => clearTimeout(t));
    timers.clear();
  });

  function pad2(n: number) {
    return String(n).padStart(2, '0');
  }
  function ymd(d: Date) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function dateRange(key: string): [string, string] {
    const now = new Date();
    const shift = (days: number) => {
      const d = new Date(now);
      d.setDate(d.getDate() - days);
      return d;
    };
    switch (key) {
      case 'thisMonth':
        return [ymd(new Date(now.getFullYear(), now.getMonth(), 1)), ymd(new Date(now.getFullYear(), now.getMonth() + 1, 0))];
      case 'lastMonth':
        return [ymd(new Date(now.getFullYear(), now.getMonth() - 1, 1)), ymd(new Date(now.getFullYear(), now.getMonth(), 0))];
      case 'last7':
        return [ymd(shift(6)), ymd(now)];
      case 'last30':
        return [ymd(shift(29)), ymd(now)];
      case 'last90':
        return [ymd(shift(89)), ymd(now)];
      default:
        return ['', ''];
    }
  }

  function applyChip(key: string) {
    const [f, t] = dateRange(key);
    from = f;
    to = t;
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
    qs.delete('page');
    qs.delete('page_size');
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

  const typeTone: Record<string, string> = {
    quote: 'bg-[#2f6fd0]/10 text-[#2f6fd0]',
    contract: 'bg-primary/10 text-primary',
    delivery: 'bg-success/12 text-success',
  };
  function statusVariant(type: string, status: string): 'secondary' | 'success' | 'danger' | 'warning' {
    const s = String(status || '');
    if (/(cancel|void)/.test(s)) return 'danger';
    if (/(signed|done|completed)/.test(s)) return 'success';
    if (/(pending|delivering)/.test(s)) return 'warning';
    return 'secondary';
  }
  const tabValue = $derived(type0 || '');
</script>

<div class="ui-v2">
  <PageHead
    {title}
    desc={`共 ${data?.total ?? 0} 张 · 编号全系统共用，遇到已占用号自动跳过 · 单击查看，双击编辑${isAdmin && allMode ? ' · 当前显示所有成员的单据' : ''}${viewingOther ? ' · 正在查看成员单据，新建请先切回“我的单据”' : ''}`}
  >
    {#if isAdmin}
      <Button variant="ghost" href={switchHref()}>{allMode ? '只看我的单据' : '显示所有成员单据'}</Button>
    {/if}
    {#if !viewingOther}
      <Button variant="outline" href="#/cost">{@html ICON('calculator')}配置成本表</Button>
      <Button variant="outline" onclick={() => ctx.nav('#/doc/new?type=quote')}>{@html ICON('file-text')}报价单</Button>
      <Button variant="outline" onclick={() => ctx.nav('#/doc/new?type=contract')}>{@html ICON('file-done')}合同</Button>
      <Button onclick={() => ctx.nav('#/doc/new?type=delivery')}>{@html ICON('printer')}送货单</Button>
    {/if}
  </PageHead>

  <Card padded={false}>
    <div class="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
      <Segmented
        value={tabValue}
        options={[
          { value: '', label: '全部' },
          { value: 'quote', label: ctx.typeLabel('quote') },
          { value: 'contract', label: ctx.typeLabel('contract') },
          { value: 'delivery', label: ctx.typeLabel('delivery') },
        ]}
        onchange={(v) => ctx.nav(tabHref(v))}
      />
      <div class="ml-auto flex flex-wrap items-center gap-2">
        <span class="text-[12px] text-muted-foreground tabular-nums">
          第 {data?.page ?? 1} / {pages} 页 · 共 {data?.total ?? 0} 张
        </span>
        {#if (data?.page ?? 1) > 1}
          <Button variant="outline" size="sm" href={pageHref((data?.page ?? 1) - 1)}>上一页</Button>
        {/if}
        {#if (data?.page ?? 1) < pages}
          <Button variant="outline" size="sm" href={pageHref((data?.page ?? 1) + 1)}>下一页</Button>
        {/if}
        <Button variant="outline" size="sm" disabled={exporting} onclick={exportCsv} title="按当前筛选条件导出，最多 2 万行">
          {@html ICON('export')}{exporting ? '导出中…' : '导出 CSV'}
        </Button>
      </div>
    </div>

    <form
      class="border-b border-border px-4 pb-3 pt-3"
      onsubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div class="flex flex-wrap items-center gap-2">
        <div class="relative min-w-[190px] flex-1">
          <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
          <Input class="pl-8" bind:value={kw} placeholder="单号 / 客户 / 标题 / 附件文件名" />
        </div>
        <Select class="w-[132px]" bind:value={quickSel} title="快捷筛选">
          {#each quickOpts as [k, l] (k)}<option value={k}>{l}</option>{/each}
        </Select>
        <div class="flex items-center gap-1.5">
          <Input class="w-[136px]" type="date" bind:value={from} title="开始日期" />
          <span class="text-[12px] text-muted-foreground">至</span>
          <Input class="w-[136px]" type="date" bind:value={to} title="结束日期" />
        </div>
        <Select class="w-[150px]" bind:value={customerSel} title="按客户筛选">
          <option value="">全部客户</option>
          {#each ctx.state.customers as c (c.id)}<option value={String(c.id)}>{c.name}</option>{/each}
        </Select>
        <Select class="w-[124px]" bind:value={statusSel}>
          <option value="">全部状态</option>
          {#each statusOpts as s (s.key)}<option value={s.key}>{s.label}</option>{/each}
        </Select>
        {#if isAdmin}
          <Select class="w-[140px]" bind:value={ownerSel}>
            <option value="" selected={!allMode && String(owner) === selfId}>我的单据</option>
            <option value="all">全部成员</option>
            {#each ctx.state.owners.filter((o: any) => String(o.id) !== selfId) as o (o.id)}
              <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
            {/each}
          </Select>
        {/if}
      </div>

      <div class="mt-2.5 flex flex-wrap items-center gap-1.5">
        <Button type="submit" size="sm">{@html ICON('filter')}筛选</Button>
        <Button variant="ghost" size="sm" href="#/docs">{@html ICON('reload')}重置</Button>
        <span class="mx-1 h-4 w-px bg-border"></span>
        <span class="text-[12px] text-muted-foreground">日期快选</span>
        {#each [['thisMonth', '本月'], ['lastMonth', '上月'], ['last7', '近 7 天'], ['last30', '近 30 天'], ['last90', '近 90 天'], ['clear', '不限日期']] as [k, l] (k)}
          <button
            type="button"
            class={cn(
              'h-6 rounded-full border px-2.5 text-[11.5px] transition-colors',
              dateRange(k)[0] && dateRange(k)[0] === from0 && dateRange(k)[1] === to0
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground/70 hover:border-border hover:bg-muted',
            )}
            onclick={() => applyChip(k)}
          >{l}</button>
        {/each}
        <span class="ml-auto text-[11.5px] text-muted-foreground">导出会带上当前筛选条件</span>
      </div>
    </form>

    {#if error}
      <div class="p-4"><Empty title="加载失败" desc={error} icon /></div>
    {:else if loading && !data}
      <div class="p-4"><Empty title="正在加载单据…" /></div>
    {:else if !groups.length}
      <div class="p-4">
        <Empty
          title="暂无单据"
          desc={viewingOther ? '该成员还没有单据' : allMode ? '所有成员都还没有单据' : '点右上角新建，或从旧系统导入备份'}
          icon
        />
      </div>
    {:else}
      <div class="overflow-x-auto">
        <table class={tableCls}>
          <thead>
            <tr>
              <th class={thCls}>类型</th>
              <th class={thCls}>编号</th>
              <th class={thCls}>客户</th>
              <th class={thCls}>关联</th>
              <th class={thRightCls}>金额</th>
              <th class={thCls}>状态</th>
              <th class={thCls}>文件</th>
              <th class={thCls}>日期</th>
              <th class={thCls}>制单人</th>
            </tr>
          </thead>
          <tbody>
            {#each groups as g, gi (gi)}
              {#if g.chain}
                <tr class="bg-[#f5f9ff]">
                  <td colspan="9" class="border-y border-[#dce7f7] px-3 py-2">
                    <div class="flex flex-wrap items-center gap-2 text-[12px]">
                      <span class="rounded-[5px] bg-primary/10 px-1.5 py-0.5 font-medium text-primary">关联单据</span>
                      <b class="font-mono text-[12.5px] text-foreground">{g.root.root_doc_no || g.root.doc_no}</b>
                      <Badge variant="secondary">{g.countText}</Badge>
                      <span class="text-foreground/70">{g.root.customer_name || ''}</span>
                      <span class="ml-auto text-[11.5px] text-muted-foreground">{g.pathText}</span>
                    </div>
                  </td>
                </tr>
              {/if}
              {#each g.rows as r (r.doc.id)}
                <tr
                  class={cn('cursor-pointer transition-colors hover:bg-accent/60', g.chain && 'bg-[#fcfdff]')}
                  title="单击查看详情，双击进入编辑"
                  onclick={(e) => rowClick(e, r.doc)}
                  ondblclick={(e) => rowDbl(e, r.doc)}
                >
                  <td class={cn(tdCls, g.chain && 'border-l-[3px] border-l-primary/20 pl-3.5')}>
                    <span class={cn('inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', typeTone[r.doc.type] || 'bg-muted text-muted-foreground')}>
                      {ctx.typeLabel(r.doc.type)}
                    </span>
                  </td>
                  <td class={cn(tdCls, 'whitespace-nowrap font-mono text-[12px] text-foreground/70')}>{r.doc.doc_no}</td>
                  <td class={tdCls}>{r.doc.customer_name || '—'}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] text-muted-foreground')}>{r.relation || '—'}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>{money(r.doc.amount)}</td>
                  <td class={tdCls}>
                    <div class="flex flex-wrap items-center gap-1.5">
                      <Badge variant={statusVariant(r.doc.type, r.doc.status)} dot>
                        {ctx.statusLabel(r.doc.type, r.doc.status)}
                      </Badge>
                      {#if r.doc.type === 'delivery' && r.doc.warehouse_status && r.doc.warehouse_status !== 'none'}
                        <Badge variant={whVariant(r.doc.warehouse_status)} dot>仓 {whText(r.doc.warehouse_status)}</Badge>
                      {/if}
                    </div>
                  </td>
                  <td class={cn(tdCls, 'max-w-[200px]')}>
                    {#if r.doc.files?.length}
                      <div class="flex flex-wrap items-center gap-1">
                        {#each r.doc.files.slice(0, 3) as f (f.id)}
                          <button
                            type="button"
                            class="inline-flex max-w-[150px] items-center rounded-[5px] border border-border bg-secondary/50 px-1.5 py-0.5 text-[11px] text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary"
                            title={`点击预览：${f.name}`}
                            onclick={(e) => {
                              e.stopPropagation();
                              ctx.previewFile(f);
                            }}
                            ondblclick={(e) => e.stopPropagation()}
                          ><span class="truncate">{f.name}</span></button>
                        {/each}
                        {#if r.doc.files.length > 3}
                          <span
                            class="text-[11px] text-muted-foreground"
                            title={r.doc.files.slice(3).map((x: any) => x.name).join('、')}
                          >+{r.doc.files.length - 3}</span>
                        {/if}
                      </div>
                    {:else}
                      <span class="text-[12px] text-muted-foreground">—</span>
                    {/if}
                  </td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] text-muted-foreground')}>{r.doc.doc_date}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] text-muted-foreground')}>{r.doc.owner_name || r.doc.owner_username || ''}</td>
                </tr>
              {/each}
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </Card>
</div>
