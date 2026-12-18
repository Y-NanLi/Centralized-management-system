<script lang="ts">
  /* 客户档案 · 列表 · shadcn-svelte 版 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Textarea from '$lib/components/ui/textarea.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowClickCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');

  const kw0 = untrack(() => params.get('q') || '');
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));
  const page0 = untrack(() => Math.max(1, Number(params.get('page') || 1) || 1));
  const showOwner = $derived(isAdmin && !owner);

  let kw = $state(kw0);
  let ownerSel = $state(owner);
  let list = $state<any[]>([]);
  let totalCount = $state(0);
  let pages = $state(1);
  let error = $state('');
  let loading = $state(true);

  let editing = $state<any>(null);
  let cf = $state({ name: '', short_name: '', contact: '', phone: '', fax: '', addr: '', tax_no: '', bank_name: '', bank_account: '', note: '' });
  let saving = $state(false);
  let invalid = $state(false);
  const emptyCf = { name: '', short_name: '', contact: '', phone: '', fax: '', addr: '', tax_no: '', bank_name: '', bank_account: '', note: '' };

  async function load() {
    loading = true;
    error = '';
    try {
      const p = new URLSearchParams();
      if (kw0) p.set('q', kw0);
      if (owner) p.set('owner', owner);
      p.set('page', String(page0));
      p.set('page_size', '50');
      const res: any = await ctx.api('/customers?' + p.toString());
      /* 带 page 返回 { items, total, pages }；开单联想用的是不带 page 的数组形态 */
      list = Array.isArray(res) ? res : res?.items || [];
      totalCount = Array.isArray(res) ? list.length : Number(res?.total || 0);
      pages = Array.isArray(res) ? 1 : Number(res?.pages || 1);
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
    if (kw.trim()) p.set('q', kw.trim());
    if (ownerSel) p.set('owner', ownerSel);
    ctx.nav('#/customers' + (p.toString() ? '?' + p.toString() : ''));
  }

  function pageHref(n: number) {
    const p = new URLSearchParams();
    if (kw0) p.set('q', kw0);
    if (owner) p.set('owner', owner);
    p.set('page', String(n));
    return '#/customers?' + p.toString();
  }

  function openNew() {
    cf = { ...emptyCf };
    invalid = false;
    editing = { id: 0 };
  }

  /* 列表里直接编辑：带出整条档案（含简称），保存走 PUT */
  function openEdit(c: any) {
    cf = {
      name: String(c.name || ''),
      short_name: String(c.short_name || ''),
      contact: String(c.contact || ''),
      phone: String(c.phone || ''),
      fax: String(c.fax || ''),
      addr: String(c.addr || ''),
      tax_no: String(c.tax_no || ''),
      bank_name: String(c.bank_name || ''),
      bank_account: String(c.bank_account || ''),
      note: String(c.note || ''),
    };
    invalid = false;
    editing = { id: c.id };
  }

  async function save() {
    if (!cf.name.trim()) {
      invalid = true;
      return;
    }
    saving = true;
    try {
      if (editing && editing.id) await ctx.api('/customers/' + editing.id, { method: 'PUT', body: { ...cf } });
      else await ctx.api('/customers', { method: 'POST', body: { ...cf } });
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

  const total = $derived(list.reduce((s, c) => s + Number(c.total_amount || 0), 0));
  const fieldCls = 'space-y-1.5';
</script>

<div class="ui-v2">
  <PageHead
    title={owner ? '成员客户档案' : '客户档案'}
    desc={`共 ${list.length} 家 · 累计 ${ctx.fmt(total)} · ${owner ? '管理员查看指定成员的客户' : '每个账号只看自己的客户；开单时填客户名会自动建档'}`}
  >
    {#if owner}
      <span class="text-[12px] text-muted-foreground">正在查看成员客户，新增客户请切回“全部成员”</span>
    {:else}
      <Button onclick={openNew}>+ 新增客户</Button>
    {/if}
  </PageHead>

  <Card padded={false}>
    <form class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3" onsubmit={search}>
      <div class="relative min-w-[220px] flex-1">
        <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
        <Input class="pl-8" bind:value={kw} placeholder="名称 / 联系人 / 电话 / 地址" />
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
      {#if kw0 || owner}
        <Button variant="ghost" size="sm" href="#/customers">重置</Button>
      {/if}
    </form>

    {#if error}
      <div class="p-4"><Empty title="加载失败" desc={error} icon /></div>
    {:else if loading && !list.length}
      <div class="p-4"><Empty title="正在加载客户…" /></div>
    {:else if !list.length}
      <div class="p-4"><Empty title="还没有客户" desc="新建单据时填客户名会自动建档，也可以点右上角新增" icon /></div>
    {:else}
      <div class="overflow-x-auto">
        <table class={tableCls}>
          <thead>
            <tr>
              <th class={thCls}>客户名称</th>
              <th class={thCls}>简称</th>
              <th class={thCls}>联系人</th>
              <th class={thCls}>电话</th>
              {#if showOwner}<th class={thCls}>归属人</th>{/if}
              <th class={thRightCls}>单据数</th>
              <th class={thRightCls}>累计金额</th>
              <th class={thCls}>最近单据</th>
              <th class={thRightCls}>操作</th>
            </tr>
          </thead>
          <tbody>
            {#each list as c (c.id)}
              <tr class={rowClickCls} onclick={() => openRow(c)}>
                <td class={tdCls}>
                  <div class="font-medium text-foreground">{c.name}</div>
                  {#if c.addr}<div class="mt-0.5 text-[11.5px] text-muted-foreground">{c.addr}</div>{/if}
                </td>
                <td class={tdCls}>{c.short_name || '—'}</td>
                <td class={tdCls}>{c.contact || '—'}</td>
                <td class={cn(tdCls, 'tabular-nums text-foreground/80')}>{c.phone || '—'}</td>
                {#if showOwner}<td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{c.owner_name || c.owner_username || '—'}</td>{/if}
                <td class={cn(tdRightCls, 'tabular-nums')}>{c.doc_count}</td>
                <td class={cn(tdRightCls, 'tabular-nums')}>{ctx.fmt(c.total_amount)}</td>
                <td class={cn(tdCls, 'tabular-nums text-[12px] text-muted-foreground')}>{c.last_date || '—'}</td>
                <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                  <a
                    class="text-[12px] text-primary hover:underline"
                    href={`#/customer?id=${c.id}${owner ? '&owner=' + owner : ''}`}
                    onclick={(e) => e.stopPropagation()}
                  >详情</a>
                  {#if !owner}
                    <button
                      type="button"
                      class="ml-2 text-[12px] text-primary hover:underline"
                      onclick={(e) => { e.stopPropagation(); openEdit(c); }}
                    >编辑</button>
                  {/if}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}

    {#if pages > 1}
      <div class="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-2.5">
        <span class="text-[12px] tabular-nums text-muted-foreground">第 {page0} / {pages} 页 · 共 {totalCount} 家</span>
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
    <Dialog
      title={editing.id ? '编辑客户' : '新增客户'}
      desc="名称必填，其余可后补；简称会用在导出 PDF / Word / Excel 的文件名里"
      wide
      onclose={() => (editing = null)}
    >
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class={fieldCls}>
          <Label for="cf-name">客户名称 <span class="text-destructive">*</span></Label>
          <Input id="cf-name" bind:value={cf.name} class={invalid && !cf.name.trim() ? 'border-destructive' : ''} />
          {#if invalid && !cf.name.trim()}<p class="text-[11.5px] text-destructive">请填写客户名称</p>{/if}
        </div>
        <div class={fieldCls}>
          <Label for="cf-short">简称</Label>
          <Input id="cf-short" bind:value={cf.short_name} maxlength={20} placeholder="如「鹿鸣」，导出文件名用「简称-单据号」" />
        </div>
        <div class={fieldCls}>
          <Label for="cf-contact">联系人</Label>
          <Input id="cf-contact" bind:value={cf.contact} />
        </div>
        <div class={fieldCls}>
          <Label for="cf-phone">电话</Label>
          <Input id="cf-phone" bind:value={cf.phone} />
        </div>
        <div class={fieldCls}>
          <Label for="cf-tax">税号</Label>
          <Input id="cf-tax" bind:value={cf.tax_no} />
        </div>
        <div class={fieldCls}>
          <Label for="cf-fax">传真</Label>
          <Input id="cf-fax" bind:value={cf.fax} />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="cf-addr">地址</Label>
          <Input id="cf-addr" bind:value={cf.addr} />
        </div>
        <div class={fieldCls}>
          <Label for="cf-bank">开户行</Label>
          <Input id="cf-bank" bind:value={cf.bank_name} maxlength={100} placeholder="如：中国建设银行苏州分行营业部" />
        </div>
        <div class={fieldCls}>
          <Label for="cf-account">对公账户</Label>
          <Input id="cf-account" class="tabular-nums" bind:value={cf.bank_account} maxlength={60} placeholder="如：3225010123456789" />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="cf-note">备注</Label>
          <Textarea id="cf-note" rows={4} placeholder="例如：付款方式、账期、成本加点、开票要求等" bind:value={cf.note} />
        </div>
      </div>

      {#snippet footer()}
        <Button variant="outline" onclick={() => (editing = null)}>取消</Button>
        <Button disabled={saving} onclick={save}>{saving ? '保存中…' : '保存'}</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
