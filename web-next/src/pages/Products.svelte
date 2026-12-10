<script lang="ts">
  /* 货品库 · shadcn-svelte 版 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import Check from '$lib/components/ui/check.svelte';
  import BulkBar from '$lib/components/ui/bulkbar.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');
  const isGuest = $derived(me?.role === 'guest');
  const kw0 = untrack(() => params.get('q') || '');
  const owner0 = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));
  const page0 = untrack(() => Math.max(1, Number(params.get('page') || 1) || 1));

  let kw = $state(kw0);
  let ownerSel = $state(owner0);
  let list = $state<any[]>([]);
  let total = $state(0);
  let pages = $state(1);
  let error = $state('');
  let loading = $state(true);

  let editing = $state<any>(null);
  let form = $state({ name: '', spec: '', unit: '', cost: '', price: '', note: '' });
  let saving = $state(false);
  let invalid = $state(false);

  const desc = $derived(
    owner0
      ? '管理员查看指定成员创建的货品'
      : isGuest
        ? '全系统共享；游客可以新增和修改货品，删除需要先登录账户'
        : '全系统共享；所有人都可以修改或删除货品，开单时输规格即可带出品名与单价',
  );

  async function load() {
    loading = true;
    error = '';
    try {
      const qs = new URLSearchParams();
      if (kw0) qs.set('q', kw0);
      if (owner0) qs.set('owner', owner0);
      qs.set('page', String(page0));
      qs.set('page_size', '50');
      const res: any = await ctx.api('/products?' + qs.toString());
      /* 带 page 时返回 { items, total, page, pages }；开单联想用不带 page 的老形态（数组） */
      list = Array.isArray(res) ? res : res?.items || [];
      total = Array.isArray(res) ? list.length : Number(res?.total || 0);
      pages = Array.isArray(res) ? 1 : Number(res?.pages || 1);
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      sel = sel.filter((id) => list.some((p: any) => Number(p.id) === id));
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

  function pageHref(n: number) {
    const qs = new URLSearchParams();
    if (kw0) qs.set('q', kw0);
    if (owner0) qs.set('owner', owner0);
    qs.set('page', String(n));
    return '#/products?' + qs.toString();
  }

  function openNew() {
    form = { name: '', spec: '', unit: '', cost: '', price: '', note: '' };
    invalid = false;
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
    invalid = false;
    editing = p;
  }

  async function save() {
    if (!form.name.trim()) {
      invalid = true;
      return;
    }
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

  const fieldCls = 'space-y-1.5';

  /* ---------- 多选（游客不能删货品，就不给勾选） ---------- */
  let sel = $state<number[]>([]);
  const selSet = $derived(new Set(sel));
  const selAll = $derived(list.length > 0 && list.every((p: any) => selSet.has(Number(p.id))));
  const selSome = $derived(sel.length > 0 && !selAll);

  function toggle(id: number) {
    sel = sel.includes(id) ? sel.filter((x) => x !== id) : sel.concat(id);
  }

  function selectAll() {
    sel = list.map((p: any) => Number(p.id));
  }

  function clearSel() {
    sel = [];
  }

  async function bulkDel() {
    if (!sel.length) return;
    if (!(await ctx.confirmBox(`确定删除选中的 ${sel.length} 条货品？删除后不在货品库显示，历史单据里的明细不受影响。`, '批量删除'))) return;
    try {
      const r: any = await ctx.api('/products/batch-delete', { method: 'POST', body: { ids: sel } });
      const failed = (r && r.failed) || [];
      if (failed.length) {
        const why = failed.slice(0, 2).map((x: any) => x.reason).join('；');
        ctx.toast(`已删除 ${r.done} 条，${failed.length} 条没删成：${why}`, true);
      } else {
        ctx.toast(`已删除 ${r.done} 条货品`);
      }
      sel = [];
      ctx.state.products = await ctx.api('/products');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }
</script>

<div class="ui-v2">
  <PageHead title={owner0 ? '成员货品库' : '货品库'} desc={`共 ${list.length} 条 · ${desc}`}>
    {#if owner0}
      <span class="text-[12px] text-muted-foreground">正在查看成员货品，新增货品请切回“全部成员”</span>
    {:else}
      <Button onclick={openNew}>+ 新增货品</Button>
    {/if}
  </PageHead>

  <Card padded={false}>
    <form class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3" onsubmit={search}>
      <div class="relative min-w-[220px] flex-1">
        <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
        <Input class="pl-8" bind:value={kw} placeholder="品名 / 规格" />
      </div>
      {#if isAdmin}
        <Select class="w-[158px]" bind:value={ownerSel}>
          <option value="">全部成员</option>
          {#each ctx.state.owners as o (o.id)}
            <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
          {/each}
        </Select>
      {/if}
      <Button type="submit" size="sm">搜索</Button>
      {#if kw0 || owner0}
        <Button variant="ghost" size="sm" href="#/products">重置</Button>
      {/if}
    </form>

    {#if sel.length && !isGuest}
      <div class="border-b border-border px-4 py-2.5">
        <BulkBar count={sel.length} total={list.length} unit="条" onall={selectAll} onclear={clearSel}>
          <Button variant="destructive" size="xs" onclick={bulkDel}>批量删除</Button>
        </BulkBar>
      </div>
    {/if}

    {#if error}
      <div class="p-4"><Empty title="加载失败" desc={error} icon /></div>
    {:else if loading && !list.length}
      <div class="p-4"><Empty title="正在加载货品…" /></div>
    {:else if !list.length}
      <div class="p-4"><Empty title="货品库是空的" desc="开单时明细填齐会自动入库，也可以点右上角手动添加" icon /></div>
    {:else}
      <div class="overflow-x-auto">
        <table class={tableCls}>
          <thead>
            <tr>
              {#if !isGuest}
                <th class={cn(thCls, 'w-[42px] pr-0')}>
                  <Check
                    checked={selAll}
                    indeterminate={selSome}
                    label="全选货品"
                    onchange={(v) => (v ? selectAll() : clearSel())}
                  />
                </th>
              {/if}
              <th class={thCls}>品名</th>
              <th class={thCls}>规格型号</th>
              <th class={thCls}>单位</th>
              <th class={thRightCls}>成本价</th>
              <th class={thRightCls}>参考单价</th>
              <th class={thCls}>价格更新时间</th>
              <th class={thCls}>备注</th>
              <th class={thCls}>创建人</th>
              <th class={thRightCls}>操作</th>
            </tr>
          </thead>
          <tbody>
            {#each list as p (p.id)}
              <tr class={cn(rowCls, selSet.has(Number(p.id)) && 'bg-primary/[.04]')}>
                {#if !isGuest}
                  <td class={cn(tdCls, 'w-[42px] pr-0')}>
                    <Check
                      checked={selSet.has(Number(p.id))}
                      label={'选择 ' + p.name}
                      onchange={() => toggle(Number(p.id))}
                    />
                  </td>
                {/if}
                <td class={cn(tdCls, 'font-medium text-foreground')}>{p.name}</td>
                <td class={cn(tdCls, 'tabular-nums text-foreground/80')}>{p.spec || '—'}</td>
                <td class={tdCls}>{p.unit || '—'}</td>
                <td class={cn(tdRightCls, 'text-muted-foreground')}>{p.cost > 0 ? '￥' + ctx.fmt(p.cost) : '—'}</td>
                <td class={cn(tdRightCls, 'font-medium')}>￥{ctx.fmt(p.price)}</td>
                <td class={cn(tdCls, 'whitespace-nowrap text-[12px] text-muted-foreground')}>{ctx.dt(p.updated_at)}</td>
                <td class={cn(tdCls, 'max-w-[220px] truncate text-[12px] text-muted-foreground')} title={p.note || ''}>{p.note || ''}</td>
                <td class={cn(tdCls, 'whitespace-nowrap text-[12px] text-muted-foreground')}>{p.owner_name || p.owner_username || '—'}</td>
                <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                  <button type="button" class="text-[12px] text-primary hover:underline" onclick={() => openEdit(p)}>编辑</button>
                  <button type="button" class="ml-2.5 text-[12px] text-destructive hover:underline" onclick={() => del(p)}>删除</button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}

    {#if pages > 1}
      <div class="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-2.5">
        <span class="text-[12px] tabular-nums text-muted-foreground">第 {page0} / {pages} 页 · 共 {total} 条</span>
        {#if page0 > 1}
          <Button variant="outline" size="sm" href={pageHref(page0 - 1)}>上一页</Button>
        {/if}
        {#if page0 < pages}
          <Button variant="outline" size="sm" href={pageHref(page0 + 1)}>下一页</Button>
        {/if}
      </div>
    {/if}
  </Card>

  {#if editing}
    <Dialog title={editing.id ? '编辑货品' : '新增货品'} desc="成本价只有自己能看，参考单价会带进单据明细" onclose={() => (editing = null)}>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class={fieldCls}>
          <Label for="pd-name">品名 <span class="text-destructive">*</span></Label>
          <Input id="pd-name" bind:value={form.name} class={invalid && !form.name.trim() ? 'border-destructive' : ''} />
          {#if invalid && !form.name.trim()}<p class="text-[11.5px] text-destructive">请填写品名</p>{/if}
        </div>
        <div class={fieldCls}>
          <Label for="pd-spec">规格型号</Label>
          <Input id="pd-spec" bind:value={form.spec} />
        </div>
        <div class={fieldCls}>
          <Label for="pd-unit">单位</Label>
          <Input id="pd-unit" bind:value={form.unit} placeholder="台 / 套 / 根" />
        </div>
        <div class={fieldCls}>
          <Label for="pd-cost">成本价</Label>
          <Input id="pd-cost" type="number" step="0.01" bind:value={form.cost} placeholder="进价，可不填" />
        </div>
        <div class={fieldCls}>
          <Label for="pd-price">参考单价</Label>
          <Input id="pd-price" type="number" step="0.01" bind:value={form.price} />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="pd-note">备注</Label>
          <Input id="pd-note" bind:value={form.note} />
        </div>
      </div>

      {#snippet footer()}
        <Button variant="outline" onclick={() => (editing = null)}>取消</Button>
        <Button disabled={saving} onclick={save}>{saving ? '保存中…' : '保存'}</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
