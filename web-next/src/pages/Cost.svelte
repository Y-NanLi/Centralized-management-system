<script lang="ts">
  /* 配置成本表 · 列表 · Svelte 5 */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const isAdmin = $derived(ctx.state.user?.role === 'admin');
  const kw0 = params.get('q') || '';
  const owner0 = isAdmin ? params.get('owner') || '' : '';

  let kw = $state(kw0);
  let owner = $state(owner0);
  let list = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  async function load() {
    loading = true; error = '';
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

  onMount(() => { load(); });

  function search(e: Event) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (kw.trim()) p.set('q', kw.trim());
    if (owner) p.set('owner', owner);
    ctx.nav('#/cost' + (p.toString() ? '?' + p.toString() : ''));
  }

  function openEdit(id: any) { ctx.nav('#/cost/edit?id=' + id); }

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

<PageHead
  title="配置成本表"
  desc={`整机配件成本核算 · 共 ${list.length} 张 · 客户与货品库自动带出，加点后可直接生成报价单`}
>
  {#snippet actions()}
    <button class="btn" onclick={() => ctx.nav('#/docs')}>返回单据中心</button>
    <button class="btn primary" onclick={() => ctx.nav('#/cost/edit')}>+ 配置成本表</button>
  {/snippet}
</PageHead>

<div class="card">
  <div class="toolbar">
    <form style="display:flex;gap:8px;flex-wrap:wrap" onsubmit={search}>
      <div class="search"><input class="input" bind:value={kw} placeholder="配置名称 / 客户" /></div>
      {#if isAdmin}
        <select class="input" name="owner" style="width:150px" bind:value={owner}>
          <option value="">全部成员</option>
          {#each ctx.state.owners as o (o.id)}
            <option value={String(o.id)}>{o.display_name}</option>
          {/each}
        </select>
      {/if}
      <button class="btn">搜索</button>
    </form>
  </div>

  {#if error}
    <div class="empty"><b>加载失败</b>{error}</div>
  {:else if loading && !list.length}
    <div class="empty" style="padding:24px">正在加载成本表…</div>
  {:else}
    <table class="tb" style="table-layout:fixed">
      <colgroup>
        <col style="width:26%" /><col style="width:16%" /><col style="width:12%" /><col style="width:12%" />
        <col style="width:14%" /><col style="width:12%" /><col style="width:8%" />
      </colgroup>
      <thead>
        <tr>
          <th>配置名称</th><th>客户</th><th class="right">合计（未税）</th><th class="right">合计（含税）</th>
          <th>关联报价单</th><th>更新时间</th><th class="right">操作</th>
        </tr>
      </thead>
      <tbody>
        {#each list as c (c.id)}
          <tr class="clickable" onclick={() => openEdit(c.id)}>
            <td><b>{c.name}</b><div class="tiny">{c.owner_name || c.owner_username || ''}</div></td>
            <td>{c.customer_name || '—'}</td>
            <td class="right">{ctx.fmt(c.total_net)}</td>
            <td class="right"><b>{ctx.fmt(c.total_gross)}</b></td>
            <td class="tiny">
              {#if c.quote_no}
                <a href={`#/doc?id=${c.quote_id}`} onclick={(e) => e.stopPropagation()}>{c.quote_no}</a>
              {:else}
                <span class="muted">未生成</span>
              {/if}
            </td>
            <td class="tiny">{(c.updated_at || '').slice(0, 16).replace('T', ' ')}</td>
            <td class="tiny nowrap right">
              <a href="#" onclick={(e) => { e.preventDefault(); e.stopPropagation(); openEdit(c.id); }}>编辑</a>
              <a href="#" style="color:#c0392b;margin-left:8px" onclick={(e) => del(c, e)}>删除</a>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="7">
              <div class="empty"><b>还没有成本表</b>点右上角「配置成本表」新建，配件和单价可从货品库直接带出</div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>
