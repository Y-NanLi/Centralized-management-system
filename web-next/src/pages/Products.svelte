<script lang="ts">
  /* 货品库 · Svelte 5 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');
  const isGuest = $derived(me?.role === 'guest');
  const kw0 = untrack(() => params.get('q') || '');
  const owner0 = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));

  let kw = $state(kw0);
  let ownerSel = $state(owner0);
  let list = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  /* 弹窗：null 关闭；{ id: 0 } 表示新增 */
  let editing = $state<any>(null);
  let form = $state({ name: '', spec: '', unit: '', cost: '', price: '', note: '' });
  let saving = $state(false);

  const desc = $derived(
    owner0
      ? '管理员查看指定成员创建的货品'
      : isGuest
        ? '全系统共享；游客可以新增和修改货品，删除需要先登录账户'
        : '全系统共享；所有人都可以修改或删除货品，开单时输规格即可带出品名与单价'
  );

  async function load() {
    loading = true;
    error = '';
    try {
      const qs = new URLSearchParams();
      if (kw0) qs.set('q', kw0);
      if (owner0) qs.set('owner', owner0);
      list = await ctx.api('/products' + (qs.toString() ? '?' + qs.toString() : ''));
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
    const qs = new URLSearchParams();
    if (kw.trim()) qs.set('q', kw.trim());
    if (ownerSel) qs.set('owner', ownerSel);
    ctx.nav('#/products' + (qs.toString() ? '?' + qs.toString() : ''));
  }

  function openNew() {
    form = { name: '', spec: '', unit: '', cost: '', price: '', note: '' };
    editing = { id: 0 };
  }

  function openEdit(p: any) {
    form = {
      name: String(p.name || ''),
      spec: String(p.spec || ''),
      unit: String(p.unit || ''),
      cost: p.cost ? String(p.cost) : '',
      price: String(p.price || ''),
      note: String(p.note || ''),
    };
    editing = p;
  }

  async function save() {
    saving = true;
    const body = {
      name: form.name,
      spec: form.spec,
      unit: form.unit,
      price: Number(form.price) || 0,
      cost: Number(form.cost) || 0,
      note: form.note,
    };
    try {
      if (editing?.id) await ctx.api('/products/' + editing.id, { method: 'PUT', body });
      else await ctx.api('/products', { method: 'POST', body });
      ctx.state.products = await ctx.api('/products');
      editing = null;
      ctx.toast('已保存');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      saving = false;
    }
  }

  async function del(p: any) {
    if (isGuest) {
      ctx.needLogin('删除货品');
      return;
    }
    if (!(await ctx.confirmBox('删除货品「' + p.name + '」？'))) return;
    try {
      await ctx.api('/products/' + p.id, { method: 'DELETE' });
      ctx.state.products = await ctx.api('/products');
      ctx.toast('已删除');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }
</script>

<PageHead
  title={owner0 ? '成员货品库' : '货品库'}
  desc={`共 ${list.length} 条 · ${desc}`}
  raw={!!owner0}
>
  {#snippet actions()}
    {#if owner0}
      <div class="tiny">正在查看成员货品，新增货品请切回“全部成员”</div>
    {:else}
      <button class="btn primary" onclick={openNew}>+ 新增货品</button>
    {/if}
  {/snippet}
</PageHead>

<div class="card">
  <div class="toolbar">
    <form style="display:flex;gap:8px" onsubmit={search}>
      <div class="search"><input class="input" bind:value={kw} placeholder="品名 / 规格" /></div>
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
    <div class="empty" style="padding:24px">正在加载货品…</div>
  {:else}
    <table class="tb" style="table-layout:fixed">
      <colgroup>
        <col style="width:18%" /><col style="width:13%" /><col style="width:5%" /><col style="width:9%" /><col style="width:10%" />
        <col style="width:13%" /><col style="width:14%" /><col style="width:8%" /><col style="width:10%" />
      </colgroup>
      <thead>
        <tr>
          <th>品名</th><th>规格型号</th><th>单位</th>
          <th class="right">成本价</th><th class="right">参考单价</th>
          <th>价格更新时间</th><th>备注</th><th>创建人</th><th class="right">操作</th>
        </tr>
      </thead>
      <tbody>
        {#each list as p (p.id)}
          <tr>
            <td><b>{p.name}</b></td>
            <td class="mono">{p.spec || '—'}</td>
            <td>{p.unit || '—'}</td>
            <td class="right">{p.cost > 0 ? '￥' + ctx.fmt(p.cost) : '—'}</td>
            <td class="right">￥{ctx.fmt(p.price)}</td>
            <td class="tiny">{ctx.dt(p.updated_at)}</td>
            <td class="tiny">{p.note || ''}</td>
            <td class="tiny">{p.owner_name || p.owner_username || '—'}</td>
            <td class="tiny nowrap right">
              <a href="#" onclick={(e) => { e.preventDefault(); openEdit(p); }}>编辑</a>
              <a href="#" style="color:#c0392b;margin-left:8px"
                 onclick={(e) => { e.preventDefault(); del(p); }}>删除</a>
            </td>
          </tr>
        {:else}
          <tr>
            <td colspan="9">
              <div class="empty"><b>货品库是空的</b>开单时明细填齐会自动入库，也可以在这里手动添加</div>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  {/if}
</div>

{#if editing}
  <Modal title={editing.id ? '编辑货品' : '新增货品'} onclose={() => { editing = null; }}>
    <div class="grid2">
      <div class="field"><label>品名 *</label><input class="input" bind:value={form.name} /></div>
      <div class="field"><label>规格型号</label><input class="input" bind:value={form.spec} /></div>
      <div class="field"><label>单位</label><input class="input" bind:value={form.unit} /></div>
      <div class="field"><label>成本价</label><input class="input" type="number" step="0.01" bind:value={form.cost} placeholder="进价，可不填" /></div>
      <div class="field"><label>参考单价</label><input class="input" type="number" step="0.01" bind:value={form.price} /></div>
      <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input" bind:value={form.note} /></div>
    </div>
    {#snippet footer()}
      <button class="btn" onclick={() => { editing = null; }}>取消</button>
      <button class="btn primary" disabled={saving} onclick={save}>保存</button>
    {/snippet}
  </Modal>
{/if}
