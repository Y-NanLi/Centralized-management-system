<script lang="ts">
  /* 配置成本表 · 列表 · shadcn-svelte 版 */
  import { onMount, untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowClickCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const isAdmin = $derived(ctx.state.user?.role === 'admin');
  const kw0 = untrack(() => params.get('q') || '');
  const owner0 = untrack(() => (isAdmin ? params.get('owner') || '' : ''));

  let kw = $state(kw0);
  let owner = $state(owner0);
  let list = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  async function load() {
    loading = true;
    error = '';
    try {
      const p = new URLSearchParams();
      if (kw0) p.set('q', kw0);
      if (owner0) p.set('owner', owner0);
      list = await ctx.api('/costs' + (p.toString() ? '?' + p.toString() : ''));
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  onMount(() => {
    load();
  });

  function search(e: Event) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (kw.trim()) p.set('q', kw.trim());
    if (owner) p.set('owner', owner);
    ctx.nav('#/cost' + (p.toString() ? '?' + p.toString() : ''));
  }

  function openEdit(id: any) {
    ctx.nav('#/cost/edit?id=' + id);
  }

  async function del(c: any, e: Event) {
    e.preventDefault();
    e.stopPropagation();
    if (!(await ctx.confirmBox(`删除成本表「${c.name}」？已生成的报价单不受影响`, '删除'))) return;
    try {
      await ctx.api('/costs/' + c.id, { method: 'DELETE' });
      ctx.toast('已删除');
      await load();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }
</script>

<div class="ui-v2">
  <PageHead title="配置成本表" desc={`整机配件成本核算 · 共 ${list.length} 张 · 客户与货品库自动带出，加点后可直接生成报价单`}>
    <Button variant="outline" href="#/docs">返回单据中心</Button>
    <Button onclick={() => ctx.nav('#/cost/edit')}>+ 配置成本表</Button>
  </PageHead>

  <Card padded={false}>
    <form class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3" onsubmit={search}>
      <div class="relative min-w-[220px] flex-1">
        <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
        <Input class="pl-8" bind:value={kw} placeholder="配置名称 / 客户" />
      </div>
      {#if isAdmin}
        <Select class="w-[158px]" name="owner" bind:value={owner}>
          <option value="">全部成员</option>
          {#each ctx.state.owners as o (o.id)}
            <option value={String(o.id)}>{o.display_name}</option>
          {/each}
        </Select>
      {/if}
      <Button type="submit" size="sm">搜索</Button>
      {#if kw0 || owner0}
        <Button variant="ghost" size="sm" href="#/cost">重置</Button>
      {/if}
    </form>

    {#if error}
      <div class="p-4"><Empty title="加载失败" desc={error} icon /></div>
    {:else if loading && !list.length}
      <div class="p-4"><Empty title="正在加载成本表…" /></div>
    {:else if !list.length}
      <div class="p-4"><Empty title="还没有成本表" desc="点右上角「配置成本表」新建，配件和单价可从货品库直接带出" icon /></div>
    {:else}
      <div class="overflow-x-auto">
        <table class={tableCls}>
          <thead>
            <tr>
              <th class={thCls}>配置名称</th>
              <th class={thCls}>客户</th>
              <th class={thRightCls}>合计（未税）</th>
              <th class={thRightCls}>合计（含税）</th>
              <th class={thCls}>关联报价单</th>
              <th class={thCls}>更新时间</th>
              <th class={thRightCls}>操作</th>
            </tr>
          </thead>
          <tbody>
            {#each list as c (c.id)}
              <tr class={rowClickCls} onclick={() => openEdit(c.id)}>
                <td class={tdCls}>
                  <div class="font-medium text-foreground">{c.name}</div>
                  <div class="mt-0.5 text-[11.5px] text-muted-foreground">{c.owner_name || c.owner_username || ''}</div>
                </td>
                <td class={tdCls}>{c.customer_name || '—'}</td>
                <td class={cn(tdRightCls, 'text-foreground/75')}>{ctx.fmt(c.total_net)}</td>
                <td class={cn(tdRightCls, 'font-semibold')}>{ctx.fmt(c.total_gross)}</td>
                <td class={cn(tdCls, 'whitespace-nowrap text-[12px]')}>
                  {#if c.quote_no}
                    <a class="font-mono text-primary hover:underline" href={`#/doc?id=${c.quote_id}`} onclick={(e) => e.stopPropagation()}>{c.quote_no}</a>
                  {:else}
                    <span class="text-muted-foreground">未生成</span>
                  {/if}
                </td>
                <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{(c.updated_at || '').slice(0, 16).replace('T', ' ')}</td>
                <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                  <button
                    type="button"
                    class="text-[12px] text-primary hover:underline"
                    onclick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      openEdit(c.id);
                    }}>编辑</button>
                  <button type="button" class="ml-2.5 text-[12px] text-destructive hover:underline" onclick={(e) => del(c, e)}>删除</button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </Card>
</div>
