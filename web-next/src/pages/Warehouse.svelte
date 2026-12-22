<script lang="ts">
  /* 仓库打单 · shadcn-svelte 版 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Stat from '$lib/components/ui/stat.svelte';
  import Segmented from '$lib/components/ui/segmented.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowClickCls } from '$lib/components/ui/table.js';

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
  const tabValue = $derived(status0 === 'all' ? '' : status0);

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
    loading = true;
    error = '';
    const p = new URLSearchParams({ status: status0, page: String(page0) });
    if (kw0) p.set('q', kw0);
    try {
      const [d, qt] = await Promise.all([
        ctx.api('/warehouse/deliveries?' + p.toString()),
        ctx.api('/daily-quote').catch(() => null),
      ]);
      data = d;
      quote = qt;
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
    try {
      await receive(id);
    } catch (e: any) {
      ctx.toast(e.message, true);
      await load();
    }
  }

  async function done(id: any) {
    try {
      await ctx.api(`/documents/${id}/warehouse`, { method: 'POST', body: { action: 'done' } });
      ctx.toast('已完成');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function printDoc(d: any) {
    try {
      if (d.warehouse_status === 'pending') {
        await ctx.api(`/documents/${d.id}/warehouse`, { method: 'POST', body: { action: 'receive' } });
        ctx.toast('已接收，正在打开打印');
      }
      ctx.nav(`#/doc/edit?id=${d.id}&print=1`);
    } catch (e: any) {
      ctx.toast(e.message, true);
      await load();
    }
  }

  const timers = new Map<any, any>();

  function rowClick(e: MouseEvent, d: any) {
    const tg = e.target as HTMLElement;
    if (tg.closest('a, button, input, select, textarea')) return;
    if (e.detail > 1) return;
    const old = timers.get(d.id);
    if (old) clearTimeout(old);
    timers.set(
      d.id,
      setTimeout(() => {
        timerClear(d.id);
        ctx.nav(`#/doc?id=${d.id}`);
      }, 300),
    );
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
    } catch (err: any) {
      ctx.toast(err.message, true);
      await load();
    }
  }

  function timerClear(id: any) {
    const t = timers.get(id);
    if (t) {
      clearTimeout(t);
      timers.delete(id);
    }
  }

  $effect(() => () => {
    timers.forEach((t) => clearTimeout(t));
    timers.clear();
  });

  function whVariant(s: string): 'success' | 'info' | 'warning' {
    return s === 'done' ? 'success' : s === 'received' ? 'info' : 'warning';
  }

  /* 生成离线客户端（单文件 exe）：仓库账号和管理员都能下载，服务器出故障时接着用 */
  let offBusy = $state(false);
  async function genClient() {
    if (offBusy) return;
    offBusy = true;
    ctx.toast('正在生成离线客户端，首次约需 10–60 秒…');
    try {
      const res = await fetch('/api/offline/client', { headers: { Authorization: 'Bearer ' + (ctx.state.token || '') } });
      if (!res.ok) {
        let msg = '生成失败（HTTP ' + res.status + '）';
        try { const j = await res.json(); if (j && j.error) msg = j.error; } catch { /* 非 JSON 响应 */ }
        throw new Error(msg);
      }
      const blob = await res.blob();
      const ver = (ctx.state.meta && ctx.state.meta.version) || '';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `CRM离线客户端-v${ver}.exe`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      ctx.toast(`客户端已生成（${(blob.size / 1048576).toFixed(1)} MB），双击运行即可`);
    } catch (e: any) {
      ctx.toast(e.message || '生成失败', true);
    } finally {
      offBusy = false;
    }
  }
</script>

<div class="ui-v2">
  <PageHead
    title="仓库打单"
    desc={isWh
      ? '业务员提交送货单后，在这里接收、编辑、打印并完成；列表单击查看、双击编辑；也可以不接收，直接手动新建送货单'
      : '管理员只读查看仓库队列；单击可查看；接收、编辑、打印和完成由仓库账号操作'}
  >
    {#if isWh}
      <Button onclick={() => ctx.nav('#/doc/new?type=delivery')}>＋ 新建送货单</Button>
    {/if}
    {#if isWh || me?.role === 'admin'}
      <Button variant="outline" disabled={offBusy} onclick={genClient}>{offBusy ? '正在生成…' : '生成客户端（.exe）'}</Button>
    {/if}
  </PageHead>

  {#if quote}
    <div class="contents">{@html ctx.quoteCard(quote)}</div>
  {/if}

  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !data}
    <Card><Empty title="正在加载仓库队列…" /></Card>
  {:else if data}
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Stat label="待接收" value={data.stats.pending} sub="其他用户刚提交的送货单" tone="warning" />
      <Stat label="处理中" value={data.stats.received} sub="已接收，可编辑和打印" tone="primary" />
      <Stat label="已完成" value={data.stats.done} sub="仓库已完成打单" tone="success" />
    </div>

    <Card padded={false} class="mt-3.5">
      <div class="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
        <Segmented
          value={tabValue}
          options={TABS.map(([s, l]) => ({ value: s === 'all' ? '' : s, label: l }))}
          onchange={(v) => ctx.nav(tabHref(v || 'all'))}
        />
        <form class="ml-auto flex items-center gap-2" onsubmit={search}>
          <div class="relative w-[220px]">
            <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            <Input class="pl-8" bind:value={kw} placeholder="单号 / 客户 / 标题" />
          </div>
          <Button type="submit" size="sm" variant="outline">搜索</Button>
        </form>
        <div class="flex items-center gap-2">
          <span class="text-[12px] tabular-nums text-muted-foreground">第 {data.page} / {pages} 页 · 共 {data.total} 张</span>
          {#if page0 > 1}<Button variant="outline" size="xs" href={pageHref(page0 - 1)}>上一页</Button>{/if}
          {#if page0 < pages}<Button variant="outline" size="xs" href={pageHref(page0 + 1)}>下一页</Button>{/if}
        </div>
      </div>

      {#if !data.items.length}
        <div class="p-4">
          <Empty title={status0 === 'pending' ? '没有待接收的送货单' : '这个状态下没有送货单'} icon />
        </div>
      {:else}
        <div class="overflow-x-auto">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>送货单号</th>
                <th class={thCls}>客户</th>
                <th class={thCls}>制单人</th>
                <th class={thCls}>送货日期</th>
                <th class={thRightCls}>金额</th>
                <th class={thCls}>提交仓库</th>
                <th class={thCls}>状态</th>
                <th class={thRightCls}>操作</th>
              </tr>
            </thead>
            <tbody>
              {#each data.items as d (d.id)}
                <tr
                  class={rowClickCls}
                  title={isWh ? '单击查看详情，双击进入编辑' : '单击查看详情'}
                  onclick={(e) => rowClick(e, d)}
                  ondblclick={(e) => rowDbl(e, d)}
                >
                  <td class={cn(tdCls, 'whitespace-nowrap font-mono text-[12px] text-foreground/75')}>{d.doc_no}</td>
                  <td class={cn(tdCls, 'font-medium text-foreground')}>{d.customer_name || d.title || '—'}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] text-muted-foreground')}>{d.owner_name || d.owner_username || '—'}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{d.doc_date}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>￥{ctx.fmt(d.amount)}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{d.warehouse_at ? ctx.dt(d.warehouse_at) : '—'}</td>
                  <td class={tdCls}>
                    <Badge variant={whVariant(d.warehouse_status)} dot>{labels[d.warehouse_status] || d.warehouse_status}</Badge>
                  </td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                    <div class="flex flex-wrap justify-end gap-1.5">
                      {#if !isWh}
                        <Button variant="outline" size="xs" href={`#/doc?id=${d.id}`}>查看</Button>
                      {:else if d.warehouse_status === 'pending'}
                        <Button size="xs" onclick={() => receiveAndEdit(d.id)}>接收并编辑</Button>
                        <Button variant="outline" size="xs" onclick={() => printDoc(d)}>打印</Button>
                        <Button variant="ghost" size="xs" href={`#/doc?id=${d.id}`}>查看</Button>
                      {:else if d.warehouse_status === 'received'}
                        <Button variant="outline" size="xs" href={`#/doc/edit?id=${d.id}`}>编辑</Button>
                        <Button variant="outline" size="xs" onclick={() => printDoc(d)}>打印</Button>
                        <Button size="xs" onclick={() => done(d.id)}>完成</Button>
                      {:else}
                        <Button variant="outline" size="xs" href={`#/doc?id=${d.id}`}>查看</Button>
                        <Button variant="ghost" size="xs" onclick={() => printDoc(d)}>打印</Button>
                      {/if}
                    </div>
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </Card>
  {/if}
</div>
