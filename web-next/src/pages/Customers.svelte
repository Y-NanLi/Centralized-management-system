<script lang="ts">
  /* 客户档案 · 列表 · Svelte 5 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');

  const kw0 = untrack(() => params.get('q') || '');
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));
  const showOwner = $derived(isAdmin && !owner);

  let kw = $state(kw0);
  let ownerSel = $state(owner);
  let list = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  let editing = $state<any>(null);
  let cf = $state({ name: '', contact: '', phone: '', fax: '', addr: '', tax_no: '', note: '' });
  let saving = $state(false);

  async function load() {
    loading = true; error = '';
    try {
      const p = new URLSearchParams();
      if (kw0) p.set('q', kw0);
      if (owner) p.set('owner', owner);
      list = await ctx.api('/customers' + (p.toString() ? '?' + p.toString() : ''));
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
    if (kw.trim()) p.set('q', kw.trim());
    if (ownerSel) p.set('owner', ownerSel);
    ctx.nav('#/customers' + (p.toString() ? '?' + p.toString() : ''));
  }

  function openNew() {
    cf = { name: '', contact: '', phone: '', fax: '', addr: '', tax_no: '', note: '' };
    editing = { id: 0 };
  }

  async function save() {
    saving = true;
    try {
      await ctx.api('/customers', { method: 'POST', body: { ...cf } });
      ctx.state.customers = await ctx.api('/customers');
      editing = null;
      ctx.toast('已保存');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      saving = false;
    }
  }

  function openRow(c: any) {
    ctx.nav('#/customer?id=' + c.id + (owner ? '&owner=' + owner : ''));
  }
</script>

<PageHead
  title={owner ? '成员客户档案' : '客户档案'}
  desc={`共 ${list.length} 家 · ${owner ? '管理员查看指定成员的客户' : '每个账号只看自己的客户；开单时填客户名会自动建档'}`}
  raw={!!owner}
>
  {#snippet actions()}
    {#if owner}
      <div class="tiny">正在查看成员客户，新增客户请切回“全部成员”</div>
    {:else}
      <button class="btn primary" onclick={openNew}>+ 新增客户</button>
    {/if}
  {/snippet}
</PageHead>

<div class="card">
  <div class="toolbar">
    <form style="display:flex;gap:8px" onsubmit={search}>
      <div class="search"><input class="input" bind:value={kw} placeholder="名称 / 联系人 / 电话 / 地址" /></div>
      {#if isAdmin}
        <select class="input" style="width:150px" bind:value={ownerSel}>
          <option value="">全部成员</option>
          {#each ctx.state.owners as o (o.id)}
            <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
          {/each}
        </select>
      {/if}
      <button class="btn">搜索</button>
    </form>
  </div>

  {#if error}
    <div class="empty"><b>加载失败</b>{error}</div>
  {:else if loading && !list.length}
    <div class="empty" style="padding:24px">正在加载客户…</div>
  {:else}
    <table class="tb" style="table-layout:fixed">
      {#if showOwner}
        <colgroup>
          <col style="width:24%" /><col style="width:12%" /><col style="width:14%" /><col style="width:11%" />
          <col style="width:7%" /><col style="width:10%" /><col style="width:12%" /><col style="width:10%" />
        </colgroup>
      {:else}
        <colgroup>
          <col style="width:28%" /><col style="width:14%" /><col style="width:16%" /><col style="width:8%" />
          <col style="width:11%" /><col style="width:12%" /><col style="width:11%" />
        </colgroup>
      {/if}
      <thead>
        <tr>
          <th>客户名称</th><th>联系人</th><th>电话</th>
          {#if showOwner}<th>归属人</th>{/if}
          <th class="right">单据数</th><th class="right">累计金额</th><th>最近单据</th><th class="right">操作</th>
        </tr>
      </thead>
      <tbody>
        {#each list as c (c.id)}
          <tr class="clickable" onclick={() => openRow(c)}>
            <td><b>{c.name}</b><div class="tiny">{c.addr || ''}</div></td>
            <td>{c.contact || '—'}</td>
            <td class="mono">{c.phone || '—'}</td>
            {#if showOwner}<td class="tiny">{c.owner_name || c.owner_username || '—'}</td>{/if}
            <td class="right">{c.doc_count}</td>
            <td class="right">￥{ctx.fmt(c.total_amount)}</td>
            <td class="tiny">{c.last_date || '—'}</td>
            <td class="tiny right">
              <a
                href={`#/customer?id=${c.id}${owner ? '&owner=' + owner : ''}`}
                onclick={(e) => e.stopPropagation()}
              >详情</a>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan={showOwner ? 8 : 7}>
              <div class="empty"><b>还没有客户</b>新建单据时填客户名会自动建档</div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>

{#if editing}
  <Modal title="新增客户" wide={true} onclose={() => { editing = null; }}>
    <div class="grid2">
      <div class="field"><label>客户名称 *</label><input class="input" bind:value={cf.name} /></div>
      <div class="field"><label>联系人</label><input class="input" bind:value={cf.contact} /></div>
      <div class="field"><label>电话</label><input class="input" bind:value={cf.phone} /></div>
      <div class="field"><label>传真</label><input class="input" bind:value={cf.fax} /></div>
      <div class="field" style="grid-column:1/-1"><label>地址</label><input class="input" bind:value={cf.addr} /></div>
      <div class="field"><label>税号</label><input class="input" bind:value={cf.tax_no} /></div>
      <div class="field" style="grid-column:1/-1">
        <label>备注</label>
        <textarea class="input" rows="4" style="min-height:90px;resize:vertical" placeholder="例如：付款方式、账期、成本加点、开票要求等" bind:value={cf.note}></textarea>
      </div>
    </div>
    {#snippet footer()}
      <button class="btn" onclick={() => { editing = null; }}>取消</button>
      <button class="btn primary" disabled={saving} onclick={save}>保存</button>
    {/snippet}
  </Modal>
{/if}
