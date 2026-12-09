<script lang="ts">
  /* 仓库打单 · Svelte 5 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isWh = $derived(me?.role === 'warehouse');

  const status0 = untrack(() => params.get('status') || 'all');
  const kw0 = untrack(() => params.get('q') || '');
  const page0 = untrack(() => Number(params.get('page') || 1));

  let kw = $state(kw0);
  let data = $state<any>(null);
  let quote = $state<any>(null);
  let error = $state('');
  let loading = $state(true);

  const TABS: [string, string][] = [['all', '全部'], ['pending', '待接收'], ['received', '处理中'], ['done', '已完成']];

  const pages = $derived(Math.max(1, Math.ceil((data?.total || 0) / (data?.page_size || 20))));
  const labels = $derived((data && data.labels) || {});

  function badgeCls(s: string) { return s === 'done' ? 'accepted' : s === 'received' ? 'sent' : 'draft'; }

  function tabHref(s: string) {
    const p = new URLSearchParams();
    if (s && s !== 'all') p.set('status', s);
    if (kw0) p.set('q', kw0);
    return '#/warehouse' + (p.toString() ? '?' + p.toString() : '');
  }

  function pageHref(n: number) {
    const p = new URLSearchParams();
    p.set('status', status0);
    p.set('page', String(n));
    if (kw0) p.set('q', kw0);
    return '#/warehouse?' + p.toString();
  }

  async function load() {
    loading = true; error = '';
    const p = new URLSearchParams({ status: status0, page: String(page0) });
    if (kw0) p.set('q', kw0);
    try {
      const [d, qt] = await Promise.all([
        ctx.api('/warehouse/deliveries?' + p.toString()),
        ctx.api('/daily-quote').catch(() => null),
      ]);
      data = d; quote = qt;
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  function search(e: Event) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (status0) p.set('status', status0);
    if (kw.trim()) p.set('q', kw.trim());
    ctx.nav('#/warehouse?' + p.toString());
  }

  async function receive(id: any) {
    await ctx.api(`/documents/${id}/warehouse`, { method: 'POST', body: { action: 'receive' } });
    ctx.toast('已接收，进入编辑');
    ctx.nav('#/doc/edit?id=' + id);
  }

  async function receiveAndEdit(id: any) {
    try { await receive(id); } catch (e: any) { ctx.toast(e.message, true); await load(); }
  }

  async function done(id: any) {
    try {
      await ctx.api(`/documents/${id}/warehouse`, { method: 'POST', body: { action: 'done' } });
      ctx.toast('已完成');
      await load();
    } catch (e: any) { ctx.toast(e.message, true); }
  }

  async function printDoc(d: any) {
    try {
      if (d.warehouse_status === 'pending') {
        await ctx.api(`/documents/${d.id}/warehouse`, { method: 'POST', body: { action: 'receive' } });
        ctx.toast('已接收，正在打开打印');
      }
      ctx.nav(`#/doc/edit?id=${d.id}&print=1`);
    } catch (e: any) { ctx.toast(e.message, true); await load(); }
  }

  /* 单击 300ms 后进详情；双击取消单击的定时器，仓库账号直接进编辑 */
  const timers = new Map<any, any>();

  function rowClick(e: MouseEvent, d: any) {
    const tg = e.target as HTMLElement;
    if (tg.closest('a, button, input, select, textarea')) return;
    if (e.detail > 1) return;
    const old = timers.get(d.id);
    if (old) clearTimeout(old);
    timers.set(d.id, setTimeout(() => { timerClear(d.id); ctx.nav(`#/doc?id=${d.id}`); }, 300));
  }

  async function rowDbl(e: MouseEvent, d: any) {
    const tg = e.target as HTMLElement;
    if (tg.closest('a, button, input, select, textarea')) return;
    if (!isWh) return;
    e.preventDefault();
    timerClear(d.id);
    try {
      if (d.warehouse_status === 'pending') await receive(d.id);
      else ctx.nav(`#/doc/edit?id=${d.id}`);
    } catch (err: any) { ctx.toast(err.message, true); await load(); }
  }

  function timerClear(id: any) {
    const t = timers.get(id);
    if (t) { clearTimeout(t); timers.delete(id); }
  }

  $effect(() => () => { timers.forEach((t) => clearTimeout(t)); timers.clear(); });
</script>

<PageHead
  title="仓库打单"
  desc={isWh
    ? '业务员提交送货单后，在这里接收、编辑、打印并完成；列表单击查看、双击编辑；也可以不接收，直接手动新建送货单'
    : '管理员只读查看仓库队列；单击可查看；接收、编辑、打印和完成由仓库账号操作'}
>
  {#snippet actions()}
    {#if isWh}
      <button class="btn primary" type="button" onclick={() => ctx.nav('#/doc/new?type=delivery')}>＋ 新建送货单</button>
    {/if}
  {/snippet}
</PageHead>

{#if quote}
  <div style="display:contents">{@html ctx.quoteCard(quote)}</div>
{/if}

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading && !data}
  <div class="card"><div class="empty" style="padding:24px">正在加载仓库队列…</div></div>
{:else if data}
  <div class="stat-grid" style="grid-template-columns:repeat(3,1fr)">
    <div class="stat"><div class="k">待接收</div><div class="v">{data.stats.pending}</div><div class="s">其他用户刚提交的送货单</div><div class="bar"></div></div>
    <div class="stat"><div class="k">处理中</div><div class="v">{data.stats.received}</div><div class="s">已接收，可编辑和打印</div><div class="bar"></div></div>
    <div class="stat"><div class="k">已完成</div><div class="v">{data.stats.done}</div><div class="s">仓库已完成打单</div><div class="bar"></div></div>
  </div>

  <div class="card">
    <div class="toolbar">
      <div style="display:flex;gap:4px;background:#f3f6fb;border-radius:9px;padding:3px">
        {#each TABS as [s, l] (s)}
          <a class="btn ghost {s === status0 ? 'primary' : ''}" style="border:0;padding:5px 14px" href={tabHref(s)}>{l}</a>
        {/each}
      </div>
      <div class="spacer"></div>
      <form style="display:flex;gap:8px" onsubmit={search}>
        <div class="search"><input class="input" bind:value={kw} placeholder="单号 / 客户 / 标题" /></div>
        <button class="btn">搜索</button>
      </form>
      <div class="tiny">第 {data.page} / {pages} 页 · 共 {data.total} 张</div>
      {#if page0 > 1}<a class="btn sm" href={pageHref(page0 - 1)}>上一页</a>{/if}
      {#if page0 < pages}<a class="btn sm" href={pageHref(page0 + 1)}>下一页</a>{/if}
    </div>

    <table class="tb">
      <thead>
        <tr>
          <th>送货单号</th><th>客户</th><th>制单人</th><th>送货日期</th><th class="right">金额</th>
          <th>提交仓库</th><th>状态</th><th>操作</th>
        </tr>
      </thead>
      <tbody>
        {#each data.items as d (d.id)}
          <tr
            class="clickable"
            title={isWh ? '单击查看详情，双击进入编辑' : '单击查看详情'}
            onclick={(e) => rowClick(e, d)}
            ondblclick={(e) => rowDbl(e, d)}
          >
            <td class="mono">{d.doc_no}</td>
            <td><b>{d.customer_name || d.title || '—'}</b></td>
            <td class="tiny">{d.owner_name || d.owner_username || '—'}</td>
            <td class="tiny nowrap">{d.doc_date}</td>
            <td class="right nowrap">￥{ctx.fmt(d.amount)}</td>
            <td class="tiny nowrap">{d.warehouse_at ? ctx.dt(d.warehouse_at) : '—'}</td>
            <td><span class="badge {badgeCls(d.warehouse_status)}">{labels[d.warehouse_status] || d.warehouse_status}</span></td>
            <td class="nowrap">
              {#if !isWh}
                <a class="btn sm" href={`#/doc?id=${d.id}`}>查看</a>
              {:else if d.warehouse_status === 'pending'}
                <button class="btn sm primary" onclick={() => receiveAndEdit(d.id)}>接收并编辑</button>
                <button class="btn sm" onclick={() => printDoc(d)}>打印</button>
                <a class="btn sm" href={`#/doc?id=${d.id}`}>查看</a>
              {:else if d.warehouse_status === 'received'}
                <a class="btn sm" href={`#/doc/edit?id=${d.id}`}>编辑</a>
                <button class="btn sm" onclick={() => printDoc(d)}>打印</button>
                <button class="btn sm primary" onclick={() => done(d.id)}>完成</button>
              {:else}
                <a class="btn sm" href={`#/doc?id=${d.id}`}>查看</a>
                <button class="btn sm" onclick={() => printDoc(d)}>打印</button>
              {/if}
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="8">
              <div class="empty">{status0 === 'pending' ? '没有待接收的送货单' : '这个状态下没有送货单'}</div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{/if}
