<script lang="ts">
  /* 单据详情 · shadcn-svelte 版（链路图沿用老 flow-node 绘制，其余全部换新组件） */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Textarea from '$lib/components/ui/textarea.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const id = untrack(() => params.get('id'));

  let d = $state<any>(null);
  let chainData = $state<any>(null);
  let error = $state('');
  let loading = $state(true);

  let remarkOpen = $state(false);
  let remarkVal = $state('');
  let dupOpen = $state(false);
  let dupList = $state<any[]>([]);
  let dupTo = $state('');
  let existOpen = $state(false);
  let existList = $state<any[]>([]);
  let existTo = $state('');
  let existLabel = $state('');

  let dragOn = $state(false);
  let fileInput: HTMLInputElement | undefined = $state();

  async function load() {
    loading = true;
    error = '';
    try {
      const [doc, chain] = await Promise.all([
        ctx.api('/documents/' + id),
        ctx.api('/documents/' + id + '/chain'),
      ]);
      d = doc;
      chainData = chain;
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

  const p = $derived((d && d.payload) || {});
  const items = $derived((p.items || []) as any[]);
  const shownItems = $derived(items.filter((it: any) => it.name || it.spec));

  function isRefRow(it: any) {
    return !!(it && it.ref && it.ref.at);
  }
  function rowPrice(it: any) {
    return isRefRow(it) ? 0 : Number(it.price) || 0;
  }
  const amount = $derived(shownItems.reduce((s: number, it: any) => s + (Number(it.qty) || 0) * rowPrice(it), 0));

  const isWh = $derived(me?.role === 'warehouse');
  const w = $derived((d && d.warehouse_status) || 'none');
  const wLabel = $derived(
    ({ none: '未提交', pending: '待仓库接收', received: '仓库处理中', done: '仓库已完成' } as any)[w] || w,
  );
  const wVariant = $derived<'secondary' | 'warning' | 'info' | 'success'>(w === 'done' ? 'success' : w === 'received' ? 'info' : w === 'pending' ? 'warning' : 'secondary');
  const isMine = $derived(!!d && Number(d.owner_id) === Number(me?.id));
  const canOwn = $derived(isMine || me?.role === 'admin');
  const canConvertContract = $derived(!!d && d.type === 'quote' && canOwn);
  const canConvertDelivery = $derived(!!d && (d.type === 'quote' || d.type === 'contract') && canOwn);
  const canEdit = $derived(!!d && (isWh ? w === 'received' : canOwn && w === 'none' && !d.locked));
  const canStatus = $derived(canOwn && me?.role !== 'warehouse');
  const canEditRemark = $derived(!!d && canOwn && !!d.locked && d.type !== 'delivery');
  const canDelete = $derived(canOwn);

  const statusOpts = $derived.by(() => {
    if (!d) return [];
    const m = (ctx.state.meta && ctx.state.meta.statuses) || {};
    return (m[d.type] || []) as any[];
  });

  /* ---------- 链路图排版（原 documents.ts 的算法，逐行搬过来） ---------- */
  type Node = any;

  function buildChain(nodesIn: Node[], curId: any, typeLabel: (t: string) => string, statusLabel: (t: string, s: string) => string) {
    const chainNodes: Node[] = (nodesIn || []).map((n) => ({ ...n, on: Number(n.id) === Number(curId) }));
    if (!chainNodes.length) chainNodes.push({ id: curId, doc_no: '', type: '', status: '', on: true });
    const chainIds = new Set(chainNodes.map((n) => Number(n.id)));
    const childMap = new Map<number, Node[]>();
    chainNodes.forEach((n) => {
      const parent = Number(n.parent_id);
      if (parent && chainIds.has(parent)) {
        if (!childMap.has(parent)) childMap.set(parent, []);
        childMap.get(parent)!.push(n);
      }
    });
    const sortById = (a: Node, b: Node) => Number(a.id) - Number(b.id);
    const typeOrder: Record<string, number> = { quote: 0, contract: 1, delivery: 2 };
    const sortChildren = (a: Node, b: Node) => (typeOrder[a.type] ?? 9) - (typeOrder[b.type] ?? 9) || sortById(a, b);
    const roots = chainNodes
      .filter((n) => {
        const parent = Number(n.parent_id);
        return !parent || !chainIds.has(parent);
      })
      .sort(sortById);

    const graphNodes: Node[] = [];
    let nextRow = 0;
    const chainTypes = new Set(chainNodes.map((n) => n.type));
    const contractCol = chainTypes.has('quote') ? 1 : 0;
    const deliveryCol = chainTypes.has('contract') ? contractCol + 1 : chainTypes.has('quote') ? 1 : 0;
    const stageDepth = (n: Node) => {
      if (n.type === 'quote') return 0;
      if (n.type === 'contract') return contractCol;
      if (n.type === 'delivery') return deliveryCol;
      return (n._depth || 0) + 1;
    };
    const layoutNode = (n: Node, depth: number) => {
      const kids = (childMap.get(Number(n.id)) || []).slice().sort(sortChildren);
      n._depth = depth;
      n._kids = kids;
      graphNodes.push(n);
      if (!kids.length) {
        n._row = nextRow;
        nextRow += 1;
        return;
      }
      kids.forEach((k) => layoutNode(k, stageDepth(k)));
      n._row = (kids[0]._row + kids[kids.length - 1]._row) / 2;
    };
    roots.forEach((r, i) => {
      if (i) nextRow += 1;
      layoutNode(r, 0);
    });

    const compact = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(max-width:900px)').matches;
    const CARD_W = compact ? 116 : 190;
    const CARD_H = compact ? 60 : 58;
    const GAP_X = compact ? 28 : 86;
    const GAP_Y = compact ? 20 : 22;
    const PAD = compact ? 6 : 8;
    const maxDepth = Math.max(0, ...graphNodes.map((n) => n._depth || 0));
    const rowCount = Math.max(1, nextRow || 1);
    const graphW = PAD * 2 + (maxDepth + 1) * CARD_W + maxDepth * GAP_X;
    const graphH = PAD * 2 + rowCount * CARD_H + (rowCount - 1) * GAP_Y;
    const nodeXY = (n: Node) => ({ x: PAD + n._depth * (CARD_W + GAP_X), y: PAD + n._row * (CARD_H + GAP_Y) });
    const edges = graphNodes
      .flatMap((parent) =>
        (parent._kids as Node[]).map((k) => {
          const a = nodeXY(parent);
          const b = nodeXY(k);
          const x1 = a.x + CARD_W;
          const y1 = a.y + CARD_H / 2;
          const x2 = b.x - 9;
          const y2 = b.y + CARD_H / 2;
          if (parent._kids.length === 1) return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#chainArrow)"/>`;
          const bx = x1 + Math.min(22, GAP_X / 2);
          return `<path d="M${x1} ${y1} H${bx} V${y2} H${x2}" marker-end="url(#chainArrow)"/>`;
        }),
      )
      .join('');
    const cards = graphNodes.map((n) => {
      const xy = nodeXY(n);
      return {
        id: n.id,
        type: n.type,
        doc_no: n.doc_no,
        on: Number(n.id) === Number(curId),
        style: `left:${xy.x}px;top:${xy.y}px;width:${CARD_W}px;height:${CARD_H}px`,
        title: n.type === 'quote' || n.type === 'contract' ? '单击查看详情，双击进入编辑' : '单击查看详情',
        typeText: typeLabel(n.type),
        statusText: statusLabel(n.type, n.status),
      };
    });
    return { hasRoots: roots.length > 0, graphW, graphH, edges, cards, chainNodes };
  }

  const chain = $derived(d ? buildChain(chainData?.nodes || [], d.id, ctx.typeLabel, ctx.statusLabel) : null);

  function fileMark(f: any) {
    if (/^image\//.test(f.mime || '')) return 'IMG';
    return String((f.name || '').split('.').pop() || 'FILE').slice(0, 4).toUpperCase();
  }
  function stampOf(v: any) {
    return String(v || '').slice(0, 16).replace('T', ' ');
  }

  const timers = new Map<any, any>();
  /* detail 只在鼠标事件里有，键盘进来的按 1 次算 */
  function nodeClick(e: MouseEvent | KeyboardEvent, n: any) {
    if ((e as MouseEvent).detail > 1) return;
    const old = timers.get(n.id);
    if (old) clearTimeout(old);
    timers.set(
      n.id,
      setTimeout(() => {
        timers.delete(n.id);
        ctx.nav('#/doc?id=' + n.id);
      }, 300),
    );
  }
  function nodeDbl(e: MouseEvent, n: any) {
    if (!['quote', 'contract'].includes(n.type)) return;
    e.preventDefault();
    const t = timers.get(n.id);
    if (t) {
      clearTimeout(t);
      timers.delete(n.id);
    }
    ctx.nav('#/doc/edit?id=' + n.id);
  }
  $effect(() => () => {
    timers.forEach((t) => clearTimeout(t));
    timers.clear();
  });

  function back() {
    if (history.length > 1) history.back();
    else ctx.nav('#/docs');
  }

  async function changeStatus(e: Event) {
    const v = (e.currentTarget as HTMLSelectElement).value;
    try {
      await ctx.api(`/documents/${d.id}/status`, { method: 'POST', body: { status: v } });
      ctx.toast('状态已更新');
      await load();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  async function doPrint() {
    try {
      if (d.type === 'delivery' && isWh && w === 'pending') {
        await ctx.api(`/documents/${d.id}/warehouse`, { method: 'POST', body: { action: 'receive' } });
        ctx.toast('已接收，正在打开打印');
      }
      ctx.nav(`#/doc/edit?id=${d.id}&print=1`);
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function whAct(action: string, msg: string) {
    try {
      await ctx.api(`/documents/${d.id}/warehouse`, { method: 'POST', body: { action } });
      ctx.toast(msg);
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function del() {
    if (!(await ctx.confirmBox('确定删除 ' + d.doc_no + '？单据会移入回收站，30 天内可恢复。', '移入回收站'))) return;
    try {
      await ctx.api('/documents/' + d.id, { method: 'DELETE' });
      ctx.toast('已移入回收站，30 天内可恢复');
      ctx.nav('#/docs');
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function openRemark() {
    remarkVal = d.remark || p.remark || '';
    remarkOpen = true;
  }

  async function saveRemark() {
    try {
      await ctx.api('/documents/' + d.id, { method: 'PUT', body: { remark: remarkVal } });
      remarkOpen = false;
      ctx.toast('备注已更新');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function convert(to: string, mode = 'new') {
    try {
      const nd = await ctx.api(`/documents/${d.id}/convert`, { method: 'POST', body: { to, mode } });
      ctx.toast((mode === 'overwrite' ? '已覆盖 ' : '已生成 ') + nd.doc_no);
      ctx.nav('#/doc?id=' + nd.id);
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function startConvert(to: string) {
    const nodes = (chainData?.nodes || []) as any[];
    const existing = nodes.filter((n) => Number(n.parent_id) === Number(d.id) && n.type === to);
    if (!existing.length) {
      const linked = d.type === 'quote' && to === 'delivery' ? nodes.filter((n) => n.type === 'delivery') : [];
      if (linked.length) {
        dupList = linked;
        dupTo = to;
        dupOpen = true;
        return;
      }
      convert(to, 'new');
      return;
    }
    existList = existing;
    existTo = to;
    existLabel = to === 'contract' ? '销售合同' : '送货单';
    existOpen = true;
  }

  async function removeFile(f: any) {
    if (!(await ctx.confirmBox('从本单据移除该附件？文件仍保留在文件库。'))) return;
    try {
      await ctx.api(`/documents/${d.id}/files/${f.id}`, { method: 'DELETE' });
      ctx.toast('已移除');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function upload(files: FileList | File[] | null) {
    const arr = Array.from(files || []);
    if (!arr.length) return;
    const fd = new FormData();
    arr.forEach((f) => fd.append('file', f));
    try {
      await ctx.api('/documents/' + d.id + '/files?category=attachment', { method: 'POST', body: fd });
      ctx.toast('已上传 ' + arr.length + ' 个文件');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function onPick(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const files = input.files;
    input.value = '';
    upload(files);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    dragOn = false;
    if (e.dataTransfer && e.dataTransfer.files.length) upload(e.dataTransfer.files);
  }

  const typeTone: Record<string, string> = {
    quote: 'bg-[#2f6fd0]/10 text-[#2f6fd0]',
    contract: 'bg-primary/10 text-primary',
    delivery: 'bg-success/12 text-success',
  };
  const kvRows = $derived([
    [d?.type === 'delivery' ? '收货单位' : '客户', d?.customer_name || p.customer || '—'],
    ['联系人', (p.cust && (p.cust.contact || p.cust.rep)) || d?.customer_contact || '—'],
    ['电话', (p.cust && p.cust.phone) || d?.customer_phone || '—'],
    ['地址', (p.cust && p.cust.addr) || d?.customer_addr || '—'],
    ['交货 / 有效期', (p.terms && (p.terms.delivery || p.terms.validDays)) || (p.validDays ? p.validDays + ' 天' : '—')],
    ['税率', p.taxRate != null ? p.taxRate + '%' : '—'],
  ]);
</script>

<div class="ui-v2">
  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !d}
    <Card><Empty title="正在加载单据…" /></Card>
  {:else if d}
    <Card>
      <div class="flex flex-wrap items-start gap-3">
        <Button variant="ghost" size="sm" class="shrink-0" title="返回上一页（回到单据中心）" onclick={back}>← 返回</Button>
        <div class="min-w-0 flex-1">
          <div class="flex flex-wrap items-baseline gap-2">
            <span class={cn('inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', typeTone[d.type] || 'bg-muted text-muted-foreground')}>{ctx.typeLabel(d.type)}</span>
            <h1 class="font-mono text-[20px] font-semibold tracking-tight text-foreground">{d.doc_no}</h1>
            <Badge variant="secondary">{ctx.statusLabel(d.type, d.status)}</Badge>
            {#if d.type === 'delivery'}<Badge variant={wVariant} dot>{wLabel}</Badge>{/if}
          </div>
          <div class="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
            <span>客户 <b class="font-medium text-foreground">{d.customer_name || p.customer || '未填客户'}</b></span>
            <span>日期 <b class="font-medium tabular-nums text-foreground">{d.doc_date}</b></span>
            <span>金额 <b class="font-medium tabular-nums text-foreground">￥{ctx.fmt(amount)}</b></span>
            <span>主体 <b class="font-medium text-foreground">{d.company_name}</b></span>
            <span>制单 <b class="font-medium text-foreground">{d.owner_name || ''}</b></span>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-end gap-2">
          <Select
            class="w-[118px]"
            disabled={!canStatus}
            title={canStatus ? '' : '仅制单人可改业务状态'}
            value={d.status}
            onchange={changeStatus}
          >
            {#each statusOpts as s (s.key)}<option value={s.key}>{s.label}</option>{/each}
          </Select>
          {#if d.type === 'delivery'}
            {#if w === 'none' && isMine && d.status !== 'canceled'}
              <Button
                variant="outline"
                onclick={async () => {
                  if (await ctx.confirmBox('把这张送货单交给仓库处理？仓库可以接收、编辑并打印。')) whAct('send', '已提交仓库，等待接收');
                }}>交仓库</Button>
            {/if}
            {#if w === 'pending' && isMine}
              <Button
                variant="outline"
                onclick={async () => {
                  if (await ctx.confirmBox('撤回后仓库将看不到这张送货单。')) whAct('withdraw', '已撤回');
                }}>撤回</Button>
            {/if}
            {#if w === 'pending' && isWh}
              <Button onclick={() => whAct('receive', '已接收，可编辑和打印')}>接收</Button>
            {/if}
            {#if w === 'received' && isWh}
              <Button onclick={() => whAct('done', '仓库已完成')}>完成</Button>
            {/if}
          {/if}
          {#if canEdit}
            <Button variant="outline" onclick={() => ctx.nav(`#/doc/edit?id=${d.id}`)}>编辑</Button>
          {/if}
          {#if canEditRemark}
            <Button variant="outline" onclick={openRemark}>编辑备注</Button>
          {/if}
          <Button onclick={doPrint}>打印 / PDF</Button>
          {#if canConvertContract}
            <Button variant="outline" onclick={() => startConvert('contract')}>转合同</Button>
          {/if}
          {#if canConvertDelivery}
            <Button variant="outline" onclick={() => startConvert('delivery')}>转送货单</Button>
          {/if}
          {#if canDelete}
            <Button variant="ghost" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={del}>删除</Button>
          {/if}
        </div>
      </div>
    </Card>

    {#if d.locked}
      <div class="mt-3 flex items-start gap-2.5 rounded-lg border border-warning/30 bg-warning/8 px-3.5 py-2.5">
        <svg class="mt-0.5 size-4 shrink-0 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
        <div class="text-[12px] leading-relaxed">
          <b class="text-foreground">关键内容已锁定</b>
          <p class="mt-0.5 text-muted-foreground">
            该单据已生成 {d.downstream_count} 张下游单据。为保证报价、合同、送货单金额一致，客户、明细、金额、日期、编号和供货主体不可再改；状态、备注和附件仍可维护。
          </p>
        </div>
      </div>
    {/if}

    <div class="chain mt-3.5">
      {#if chain && chain.hasRoots}
        <div class="chain-graph" style="width:{chain.graphW}px;height:{chain.graphH}px">
          <svg class="chain-links" width={chain.graphW} height={chain.graphH} aria-hidden="true">
            <defs>
              <marker id="chainArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0 0 L7 3.5 L0 7" fill="#9aa7b8" stroke="none" />
              </marker>
            </defs>
            {@html chain.edges}
          </svg>
          {#each chain.cards as n (n.id)}
            <div
              class="flow-node"
              class:on={n.on}
              style={n.style}
              title={n.title}
              role="button"
              tabindex="0"
              aria-label={`${n.typeText} ${n.doc_no} ${n.statusText}`}
              onclick={(e) => nodeClick(e, n)}
              ondblclick={(e) => nodeDbl(e, n)}
              onkeydown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  nodeClick(e, n);
                }
              }}
            >
              <div class="flow-main"><b>{n.typeText}</b><span class="st">{n.statusText}</span></div>
              <span class="n">{n.doc_no}</span>
            </div>
          {/each}
        </div>
      {:else}
        <span class="text-[12px] text-muted-foreground">此单据还没有上下游关联</span>
      {/if}
    </div>

    <Card class="mt-3.5" title="客户与条款">
      <div class="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3">
        {#each kvRows as [k, v] (k)}
          <div class="min-w-0">
            <div class="text-[11px] text-muted-foreground">{k}</div>
            <div class="truncate text-[12.5px] text-foreground" title={String(v)}>{v}</div>
          </div>
        {/each}
      </div>
    </Card>

    <Card padded={false} class="mt-3.5">
      <div class="flex items-center gap-2 border-b border-border px-4 py-3">
        <span class="text-[13px] font-semibold text-foreground">明细</span>
        <Badge variant="secondary">{shownItems.length} 行</Badge>
      </div>
      {#if !shownItems.length}
        <div class="p-4"><Empty title="没有明细" /></div>
      {:else}
        <div class="overflow-x-auto">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={cn(thCls, 'w-11 text-center')}>#</th>
                <th class={thCls}>品名</th>
                <th class={thCls}>规格型号</th>
                <th class={cn(thCls, 'w-[80px] text-center')}>数量</th>
                {#if d.type === 'delivery'}
                  <th class={cn(thCls, 'w-[70px] text-center')}>单位</th>
                {:else}
                  <th class={cn(thRightCls, 'w-[110px]')}>单价</th>
                  <th class={cn(thRightCls, 'w-[120px]')}>金额</th>
                {/if}
              </tr>
            </thead>
            <tbody>
              {#each shownItems as it, i}
                <tr>
                  <td class={cn(tdCls, 'text-center tabular-nums text-muted-foreground')}>{i + 1}</td>
                  <td class={tdCls}>{it.name}</td>
                  <td class={cn(tdCls, 'text-foreground/80')}>{it.spec}</td>
                  <td class={cn(tdCls, 'text-center tabular-nums')}>{it.qty}</td>
                  {#if d.type === 'delivery'}
                    <td class={cn(tdCls, 'text-center')}>{it.unit || ''}</td>
                  {:else}
                    <td class={tdRightCls}>￥{ctx.fmt(rowPrice(it))}</td>
                    <td class={cn(tdRightCls, 'font-medium')}>￥{ctx.fmt((Number(it.qty) || 0) * rowPrice(it))}</td>
                  {/if}
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
      {#if d.type !== 'delivery'}
        <div class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-4 py-2.5">
          <span class="text-[12px] text-muted-foreground">大写：{ctx.cnyUpper(amount)}</span>
          <span class="text-[12.5px] text-foreground/80">合计 <span class="ml-1.5 text-[16px] font-bold tabular-nums text-foreground">￥{ctx.fmt(amount)}</span></span>
        </div>
      {/if}
      {#if p.remark}
        <div class="border-t border-border px-4 py-2.5 text-[12px] text-muted-foreground">备注：{p.remark}</div>
      {/if}
    </Card>

    <Card class="mt-3.5" title="附件" desc="合同扫描件 / 发票 / 送货回单">
      <div class="space-y-1.5">
        {#each d.files || [] as f (f.id)}
          <div class="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2">
            <div class="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground">{fileMark(f)}</div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[12.5px] text-foreground">{f.name}</div>
              <div class="text-[11px] tabular-nums text-muted-foreground">{(Number(f.size) / 1024).toFixed(0)} KB · {stampOf(f.created_at)}</div>
            </div>
            <Button variant="outline" size="xs" href={`/api/files/${f.id}/raw?token=${encodeURIComponent(ctx.state.token || '')}`}>查看</Button>
            <Button variant="outline" size="xs" href={`/api/files/${f.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</Button>
            {#if me?.role === 'admin'}
              <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => removeFile(f)}>移除</Button>
            {/if}
          </div>
        {:else}
          <Empty title="还没有附件" />
        {/each}
      </div>

      <div
        class={cn(
          'mt-3 grid cursor-pointer place-items-center rounded-lg border border-dashed px-3 py-5 text-[12.5px] transition-colors',
          dragOn ? 'border-primary bg-primary/5 text-primary' : 'border-border bg-muted/40 text-muted-foreground hover:border-ring/60 hover:text-foreground',
        )}
        role="button"
        tabindex="0"
        onclick={() => fileInput?.click()}
        onkeydown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInput?.click();
          }
        }}
        ondragover={(e) => {
          e.preventDefault();
          dragOn = true;
        }}
        ondragleave={() => {
          dragOn = false;
        }}
        ondrop={onDrop}
      >点击或拖入文件上传（单个 ≤ 100MB）</div>
      <input bind:this={fileInput} type="file" multiple hidden onchange={onPick} />
    </Card>
  {/if}

  {#if remarkOpen && d}
    <Dialog title="编辑备注" onclose={() => (remarkOpen = false)}>
      <p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] leading-relaxed text-muted-foreground">
        这张{ctx.typeLabel(d.type)}已生成下游单据，金额和明细不能改，备注、状态和附件可以继续维护。
      </p>
      <div class="mt-3">
        <Textarea rows={5} placeholder="填写内部备注" bind:value={remarkVal} />
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (remarkOpen = false)}>取消</Button>
        <Button onclick={saveRemark}>保存备注</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if dupOpen}
    <Dialog title="链路已有送货单" onclose={() => (dupOpen = false)}>
      <div class="space-y-2 text-[13px] leading-relaxed text-foreground/85">
        <p>当前业务链已经有 <b class="text-foreground">{dupList.length}</b> 张送货单，再生成会多出一张直接挂在报价单下的送货单。</p>
        <p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground">
          继续生成时，新送货单会自动使用一个未占用编号，不会重复占用已有单号。
        </p>
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (dupOpen = false)}>取消</Button>
        <Button
          onclick={() => {
            dupOpen = false;
            convert(dupTo, 'new');
          }}>仍要生成</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if existOpen}
    <Dialog title={`已有${existLabel}`} onclose={() => (existOpen = false)}>
      <div class="space-y-2 text-[13px] leading-relaxed text-foreground/85">
        <p>
          这张{ctx.typeLabel(d?.type || '')}已经生成过 <b class="text-foreground">{existList.length}</b> 张{existLabel}，最近一张编号是 <b class="font-mono text-foreground">{existList[existList.length - 1]?.doc_no}</b>。
        </p>
        <ul class="space-y-1 rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground">
          <li><b class="text-foreground">覆盖</b>：保留原编号，用当前单据内容替换最近一张。</li>
          <li><b class="text-foreground">另存</b>：保留原{existLabel}，新建一张{existLabel}，编号从当前单据编号往后自动找未占用的编号。</li>
        </ul>
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (existOpen = false)}>取消</Button>
        <Button
          variant="outline"
          onclick={() => {
            existOpen = false;
            convert(existTo, 'overwrite');
          }}>覆盖原{existLabel}</Button>
        <Button
          onclick={() => {
            existOpen = false;
            convert(existTo, 'new');
          }}>另存新{existLabel}</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
