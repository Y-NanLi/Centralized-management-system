<script lang="ts">
  /* 单据详情 · Svelte 5（含上下游链路图、转单、仓库动作、附件） */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import Modal from '../lib/Modal.svelte';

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
    loading = true; error = '';
    try {
      const [doc, chain] = await Promise.all([
        ctx.api('/documents/' + id),
        ctx.api('/documents/' + id + '/chain'),
      ]);
      d = doc; chainData = chain;
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  const p = $derived((d && d.payload) || {});
  const items = $derived((p.items || []) as any[]);
  const shownItems = $derived(items.filter((it: any) => it.name || it.spec));

  function isRefRow(it: any) { return !!(it && it.ref && it.ref.at); }
  function rowPrice(it: any) { return isRefRow(it) ? 0 : Number(it.price) || 0; }
  const amount = $derived(shownItems.reduce((s: number, it: any) => s + (Number(it.qty) || 0) * rowPrice(it), 0));

  const isWh = $derived(me?.role === 'warehouse');
  const w = $derived((d && d.warehouse_status) || 'none');
  const wLabel = $derived(({ none: '未提交', pending: '待仓库接收', received: '仓库处理中', done: '仓库已完成' } as any)[w] || w);
  const wBadge = $derived(w === 'done' ? 'accepted' : w === 'received' ? 'sent' : (w === 'pending' ? 'draft' : ''));
  const isMine = $derived(!!d && Number(d.owner_id) === Number(me?.id));
  const canOwn = $derived(isMine || me?.role === 'admin');
  const canConvertContract = $derived(!!d && d.type === 'quote' && canOwn);
  const canConvertDelivery = $derived(!!d && (d.type === 'quote' || d.type === 'contract') && canOwn);
  const canEdit = $derived(!!d && (isWh ? w === 'received' : (canOwn && w === 'none' && !d.locked)));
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
    const roots = chainNodes.filter((n) => {
      const parent = Number(n.parent_id);
      return !parent || !chainIds.has(parent);
    }).sort(sortById);

    const graphNodes: Node[] = [];
    let nextRow = 0;
    const chainTypes = new Set(chainNodes.map((n) => n.type));
    const contractCol = chainTypes.has('quote') ? 1 : 0;
    const deliveryCol = chainTypes.has('contract') ? contractCol + 1 : (chainTypes.has('quote') ? 1 : 0);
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
      if (!kids.length) { n._row = nextRow; nextRow += 1; return; }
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
    const edges = graphNodes.flatMap((parent) => (parent._kids as Node[]).map((k) => {
      const a = nodeXY(parent), b = nodeXY(k);
      const x1 = a.x + CARD_W, y1 = a.y + CARD_H / 2;
      const x2 = b.x - 9, y2 = b.y + CARD_H / 2;
      if (parent._kids.length === 1) return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#chainArrow)"/>`;
      const bx = x1 + Math.min(22, GAP_X / 2);
      return `<path d="M${x1} ${y1} H${bx} V${y2} H${x2}" marker-end="url(#chainArrow)"/>`;
    })).join('');
    const cards = graphNodes.map((n) => {
      const xy = nodeXY(n);
      return {
        id: n.id, type: n.type, doc_no: n.doc_no, on: Number(n.id) === Number(curId),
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
  function stampOf(v: any) { return String(v || '').slice(0, 16).replace('T', ' '); }

  /* 链路节点：单击看详情，双击（报价/合同）进编辑 */
  const timers = new Map<any, any>();
  function nodeClick(e: MouseEvent, n: any) {
    if (e.detail > 1) return;
    const old = timers.get(n.id);
    if (old) clearTimeout(old);
    timers.set(n.id, setTimeout(() => { timers.delete(n.id); ctx.nav('#/doc?id=' + n.id); }, 300));
  }
  function nodeDbl(e: MouseEvent, n: any) {
    if (!['quote', 'contract'].includes(n.type)) return;
    e.preventDefault();
    const t = timers.get(n.id);
    if (t) { clearTimeout(t); timers.delete(n.id); }
    ctx.nav('#/doc/edit?id=' + n.id);
  }
  $effect(() => () => { timers.forEach((t) => clearTimeout(t)); timers.clear(); });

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
    } catch (err: any) { ctx.toast(err.message, true); }
  }

  async function doPrint() {
    try {
      if (d.type === 'delivery' && isWh && w === 'pending') {
        await ctx.api(`/documents/${d.id}/warehouse`, { method: 'POST', body: { action: 'receive' } });
        ctx.toast('已接收，正在打开打印');
      }
      ctx.nav(`#/doc/edit?id=${d.id}&print=1`);
    } catch (e: any) { ctx.toast(e.message, true); }
  }

  async function whAct(action: string, msg: string) {
    try {
      await ctx.api(`/documents/${d.id}/warehouse`, { method: 'POST', body: { action } });
      ctx.toast(msg);
      await load();
    } catch (e: any) { ctx.toast(e.message, true); }
  }

  async function del() {
    if (!(await ctx.confirmBox('确定删除 ' + d.doc_no + '？单据会移入回收站，30 天内可恢复。', '移入回收站'))) return;
    try {
      await ctx.api('/documents/' + d.id, { method: 'DELETE' });
      ctx.toast('已移入回收站，30 天内可恢复');
      ctx.nav('#/docs');
    } catch (e: any) { ctx.toast(e.message, true); }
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
    } catch (e: any) { ctx.toast(e.message, true); }
  }

  async function convert(to: string, mode = 'new') {
    try {
      const nd = await ctx.api(`/documents/${d.id}/convert`, { method: 'POST', body: { to, mode } });
      ctx.toast((mode === 'overwrite' ? '已覆盖 ' : '已生成 ') + nd.doc_no);
      ctx.nav('#/doc?id=' + nd.id);
    } catch (e: any) { ctx.toast(e.message, true); }
  }

  function startConvert(to: string) {
    const nodes = (chainData?.nodes || []) as any[];
    const existing = nodes.filter((n) => Number(n.parent_id) === Number(d.id) && n.type === to);
    if (!existing.length) {
      const linked = d.type === 'quote' && to === 'delivery' ? nodes.filter((n) => n.type === 'delivery') : [];
      if (linked.length) {
        dupList = linked; dupTo = to; dupOpen = true;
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
    } catch (e: any) { ctx.toast(e.message, true); }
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
    } catch (e: any) { ctx.toast(e.message, true); }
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
</script>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading && !d}
  <div class="card"><div class="empty" style="padding:24px">正在加载单据…</div></div>
{:else if d}
  <div class="doc-hero">
    <button class="btn ghost sm" type="button" style="flex:0 0 auto;margin-top:2px" title="返回上一页（回到单据中心）" onclick={back}>← 返回</button>
    <div style="flex:1">
      <div class="no">{d.doc_no}</div>
      <div class="doc-meta">
        <span>{ctx.typeLabel(d.type)} · <b>{d.customer_name || p.customer || '未填客户'}</b></span>
        <span>日期 <b>{d.doc_date}</b></span>
        <span>金额 <b>￥{ctx.fmt(amount)}</b></span>
        <span>主体 <b>{d.company_name}</b></span>
        <span>制单 <b>{d.owner_name || ''}</b></span>
        {#if d.type === 'delivery'}
          <span>仓库 <b><span class="badge {wBadge}">{wLabel}</span></b></span>
        {/if}
      </div>
    </div>
    <div class="actions" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
      <select
        class="input"
        style="width:112px"
        disabled={!canStatus}
        title={canStatus ? '' : '仅制单人可改业务状态'}
        value={d.status}
        onchange={changeStatus}
      >
        {#each statusOpts as s (s.key)}<option value={s.key}>{s.label}</option>{/each}
      </select>
      {#if d.type === 'delivery'}
        {#if w === 'none' && isMine && d.status !== 'canceled'}
          <button class="btn" onclick={async () => { if (await ctx.confirmBox('把这张送货单交给仓库处理？仓库可以接收、编辑并打印。')) whAct('send', '已提交仓库，等待接收'); }}>交仓库</button>
        {/if}
        {#if w === 'pending' && isMine}
          <button class="btn" onclick={async () => { if (await ctx.confirmBox('撤回后仓库将看不到这张送货单。')) whAct('withdraw', '已撤回'); }}>撤回</button>
        {/if}
        {#if w === 'pending' && isWh}
          <button class="btn primary" onclick={() => whAct('receive', '已接收，可编辑和打印')}>接收</button>
        {/if}
        {#if w === 'received' && isWh}
          <button class="btn primary" onclick={() => whAct('done', '仓库已完成')}>完成</button>
        {/if}
      {/if}
      {#if canEdit}
        <button class="btn" onclick={() => ctx.nav(`#/doc/edit?id=${d.id}`)}>编辑</button>
      {/if}
      {#if canEditRemark}
        <button class="btn" onclick={openRemark}>编辑备注</button>
      {/if}
      <button class="btn primary" onclick={doPrint}>打印 / PDF</button>
      {#if canConvertContract}
        <button class="btn" onclick={() => startConvert('contract')}>转合同</button>
      {/if}
      {#if canConvertDelivery}
        <button class="btn" onclick={() => startConvert('delivery')}>转送货单</button>
      {/if}
      {#if canDelete}
        <button class="btn danger" onclick={del}>删除</button>
      {/if}
    </div>
  </div>

  {#if d.locked}
    <div class="lock-note">
      <b>关键内容已锁定</b>
      <span>该单据已生成 {d.downstream_count} 张下游单据。为保证报价、合同、送货单金额一致，客户、明细、金额、日期、编号和供货主体不可再改；状态、备注和附件仍可维护。</span>
    </div>
  {/if}

  <div class="chain">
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
            onclick={(e) => nodeClick(e, n)}
            ondblclick={(e) => nodeDbl(e, n)}
          >
            <div class="flow-main"><b>{n.typeText}</b><span class="st">{n.statusText}</span></div>
            <span class="n">{n.doc_no}</span>
          </div>
        {/each}
      </div>
    {:else}
      <span class="tiny">此单据还没有上下游关联</span>
    {/if}
  </div>

  <div class="card">
    <div class="kv">
      <div><div class="k">{d.type === 'delivery' ? '收货单位' : '客户'}</div><div class="v">{d.customer_name || p.customer || '—'}</div></div>
      <div><div class="k">联系人</div><div class="v">{(p.cust && (p.cust.contact || p.cust.rep)) || d.customer_contact || '—'}</div></div>
      <div><div class="k">电话</div><div class="v">{(p.cust && p.cust.phone) || d.customer_phone || '—'}</div></div>
      <div><div class="k">地址</div><div class="v">{(p.cust && p.cust.addr) || d.customer_addr || '—'}</div></div>
      <div><div class="k">交货 / 有效期</div><div class="v">{(p.terms && (p.terms.delivery || p.terms.validDays)) || (p.validDays ? p.validDays + ' 天' : '—')}</div></div>
      <div><div class="k">税率</div><div class="v">{p.taxRate != null ? p.taxRate + '%' : '—'}</div></div>
    </div>
  </div>

  <div class="card" style="margin-top:14px">
    <h3>明细（{shownItems.length} 行）</h3>
    <table class="tb">
      <thead>
        <tr>
          <th style="width:44px">#</th><th>品名</th><th>规格型号</th><th style="width:70px">数量</th>
          {#if d.type === 'delivery'}
            <th style="width:60px">单位</th>
          {:else}
            <th class="right" style="width:100px">单价</th><th class="right" style="width:110px">金额</th>
          {/if}
        </tr>
      </thead>
      <tbody>
        {#each shownItems as it, i}
          <tr>
            <td class="c">{i + 1}</td>
            <td>{it.name}</td>
            <td>{it.spec}</td>
            <td class="c">{it.qty}</td>
            {#if d.type === 'delivery'}
              <td class="c">{it.unit || ''}</td>
            {:else}
              <td class="right">￥{ctx.fmt(rowPrice(it))}</td>
              <td class="right">￥{ctx.fmt((Number(it.qty) || 0) * rowPrice(it))}</td>
            {/if}
          </tr>
        {:else}
          <tr><td colspan="6"><div class="empty">没有明细</div></td></tr>
        {/each}
      </tbody>
    </table>
    {#if d.type !== 'delivery'}
      <div class="total-line">
        <span class="upper">大写：{ctx.cnyUpper(amount)}</span>
        <span>合计 <span class="sum">￥{ctx.fmt(amount)}</span></span>
      </div>
    {/if}
    {#if p.remark}
      <p class="tiny" style="margin-top:10px">备注：{p.remark}</p>
    {/if}
  </div>

  <div class="card" style="margin-top:14px">
    <h3>附件 <span class="tiny">合同扫描件 / 发票 / 送货回单</span></h3>
    <div class="files">
      {#each d.files || [] as f (f.id)}
        <div class="file-row">
          <div class="fi">{fileMark(f)}</div>
          <div class="t"><b>{f.name}</b><span>{(Number(f.size) / 1024).toFixed(0)} KB · {stampOf(f.created_at)}</span></div>
          <a class="btn sm" href={`/api/files/${f.id}/raw?token=${encodeURIComponent(ctx.state.token || '')}`} target="_blank">查看</a>
          <a class="btn sm" href={`/api/files/${f.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</a>
          {#if me?.role === 'admin'}
            <button class="btn sm danger" onclick={() => removeFile(f)}>移除</button>
          {/if}
        </div>
      {:else}
        <div class="empty" style="padding:14px">还没有附件</div>
      {/each}
    </div>
    <div
      class="drop"
      class:on={dragOn}
      style="margin-top:12px"
      role="button"
      tabindex="0"
      onclick={() => fileInput?.click()}
      ondragover={(e) => { e.preventDefault(); dragOn = true; }}
      ondragleave={() => { dragOn = false; }}
      ondrop={onDrop}
    >点击或拖入文件上传（单个 ≤ 100MB）</div>
    <input bind:this={fileInput} type="file" multiple hidden onchange={onPick} />
  </div>
{/if}

{#if remarkOpen && d}
  <Modal title="编辑备注" onclose={() => { remarkOpen = false; }}>
    <p class="tiny" style="margin:0 0 8px;line-height:1.7">
      这张{ctx.typeLabel(d.type)}已生成下游单据，金额和明细不能改，备注、状态和附件可以继续维护。
    </p>
    <textarea class="input" rows="5" placeholder="填写内部备注" bind:value={remarkVal}></textarea>
    {#snippet footer()}
      <button class="btn" onclick={() => { remarkOpen = false; }}>取消</button>
      <button class="btn primary" onclick={saveRemark}>保存备注</button>
    {/snippet}
  </Modal>
{/if}

{#if dupOpen}
  <Modal title="链路已有送货单" onclose={() => { dupOpen = false; }}>
    <p style="margin:0 0 10px;line-height:1.8">
      当前业务链已经有 <b>{dupList.length}</b> 张送货单，再生成会多出一张直接挂在报价单下的送货单。
    </p>
    <p class="tiny" style="margin:0;line-height:1.8">继续生成时，新送货单会自动使用一个未占用编号，不会重复占用已有单号。</p>
    {#snippet footer()}
      <button class="btn" onclick={() => { dupOpen = false; }}>取消</button>
      <button class="btn primary" onclick={() => { dupOpen = false; convert(dupTo, 'new'); }}>仍要生成</button>
    {/snippet}
  </Modal>
{/if}

{#if existOpen}
  <Modal title={`已有${existLabel}`} onclose={() => { existOpen = false; }}>
    <p style="margin:0 0 10px;line-height:1.8">
      这张{ctx.typeLabel(d?.type || '')}已经生成过 <b>{existList.length}</b> 张{existLabel}，最近一张编号是 <b>{existList[existList.length - 1]?.doc_no}</b>。
    </p>
    <p class="tiny" style="margin:0;line-height:1.8">
      覆盖：保留原编号，用当前单据内容替换最近一张。<br />
      另存：保留原{existLabel}，新建一张{existLabel}，编号从当前单据编号往后自动找未占用的编号。
    </p>
    {#snippet footer()}
      <button class="btn" onclick={() => { existOpen = false; }}>取消</button>
      <button class="btn" onclick={() => { existOpen = false; convert(existTo, 'overwrite'); }}>覆盖原{existLabel}</button>
      <button class="btn primary" onclick={() => { existOpen = false; convert(existTo, 'new'); }}>另存新{existLabel}</button>
    {/snippet}
  </Modal>
{/if}
