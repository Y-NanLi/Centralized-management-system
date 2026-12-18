<script lang="ts">
  /* 客户详情 · shadcn-svelte 版 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Textarea from '$lib/components/ui/textarea.svelte';
  import Stat from '$lib/components/ui/stat.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowClickCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const id = untrack(() => params.get('id'));
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));

  let d = $state<any>(null);
  let error = $state('');
  let loading = $state(true);

  let editing = $state<any>(null);
  let cf = $state({ name: '', short_name: '', contact: '', phone: '', fax: '', addr: '', tax_no: '', bank_name: '', bank_account: '', note: '' });
  let saving = $state(false);
  let invalid = $state(false);

  let fileInput: HTMLInputElement | undefined = $state();
  let dragOn = $state(false);

  const canManage = $derived(!!d && (me?.role === 'admin' || Number(d.created_by) === Number(me?.id)));
  const subLine = $derived(d ? [d.addr, d.contact, d.phone].filter(Boolean).join(' · ') : '');

  async function load() {
    loading = true;
    error = '';
    try {
      d = await ctx.api('/customers/' + id);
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

  function openEdit() {
    cf = {
      name: String(d.name || ''),
      short_name: String(d.short_name || ''),
      contact: String(d.contact || ''),
      phone: String(d.phone || ''),
      fax: String(d.fax || ''),
      addr: String(d.addr || ''),
      tax_no: String(d.tax_no || ''),
      bank_name: String(d.bank_name || ''),
      bank_account: String(d.bank_account || ''),
      note: String(d.note || ''),
    };
    invalid = false;
    editing = d;
  }

  async function save() {
    if (!cf.name.trim()) {
      invalid = true;
      return;
    }
    saving = true;
    try {
      await ctx.api('/customers/' + d.id, { method: 'PUT', body: { ...cf } });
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

  async function removeFile(f: any) {
    if (!(await ctx.confirmBox('从客户档案移除该附件？文件仍保留在文件库。'))) return;
    try {
      await ctx.api(`/customers/${d.id}/files/${f.id}`, { method: 'DELETE' });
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
      await ctx.api('/customers/' + d.id + '/files', { method: 'POST', body: fd });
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

  function fileMark(f: any) {
    if (/^image\//.test(f.mime || '')) return 'IMG';
    return String((f.name || '').split('.').pop() || 'FILE').slice(0, 4).toUpperCase();
  }

  function stampOf(v: any) {
    return String(v || '').slice(0, 16).replace('T', ' ');
  }

  const typeTone: Record<string, string> = {
    quote: 'bg-[#2f6fd0]/10 text-[#2f6fd0]',
    contract: 'bg-primary/10 text-primary',
    delivery: 'bg-success/12 text-success',
  };
  function statusVariant(status: string): 'secondary' | 'success' | 'danger' | 'warning' {
    const s = String(status || '');
    if (/(cancel|void)/.test(s)) return 'danger';
    if (/(signed|done|completed)/.test(s)) return 'success';
    if (/(pending|delivering)/.test(s)) return 'warning';
    return 'secondary';
  }
  const fieldCls = 'space-y-1.5';
</script>

<div class="ui-v2">
  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !d}
    <Card><Empty title="正在加载客户…" /></Card>
  {:else if d}
    <PageHead title={d.short_name ? `${d.name}（${d.short_name}）` : d.name} desc={subLine}>
      <Button variant="outline" onclick={openEdit}>编辑资料</Button>
      {#if owner}
        <span class="text-[12px] text-muted-foreground">查看成员客户时不提供新建单据入口</span>
      {:else}
        <Button variant="outline" onclick={() => ctx.nav('#/doc/new?type=contract')}>新建合同</Button>
        <Button onclick={() => ctx.nav('#/doc/new?type=quote')}>给该客户报价</Button>
      {/if}
    </PageHead>

    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Stat label="单据总数" value={d.stats.documents} tone="primary" />
      <Stat label="合同金额" value={`￥${ctx.fmt(d.stats.contract_amount)}`} />
      <Stat label="报价单" value={d.stats.quote_count} tone="muted" />
      <Stat label="送货单" value={d.stats.delivery_count} tone="success" />
    </div>

    <Card class="mt-3.5" title="开票与对公信息">
      <div class="grid grid-cols-1 gap-x-8 gap-y-2 text-[13.5px] sm:grid-cols-2">
        <div class="min-w-0">
          <span class="text-muted-foreground">税号：</span>
          <span class="text-foreground/90">{d.tax_no || '—'}</span>
        </div>
        <div class="min-w-0">
          <span class="text-muted-foreground">开户行：</span>
          <span class="text-foreground/90">{d.bank_name || '—'}</span>
        </div>
        <div class="min-w-0 sm:col-span-2">
          <span class="text-muted-foreground">对公账户：</span>
          <span class="tabular-nums text-foreground/90">{d.bank_account || '—'}</span>
        </div>
      </div>
    </Card>

    <Card class="mt-3.5" title="客户备注">
      {#if d.note}
        <div class="whitespace-pre-wrap text-[13.5px] leading-[1.85] text-foreground/85">{d.note}</div>
      {:else}
        <Empty title="还没有备注" desc="点右上角“编辑资料”添加付款方式、账期、成本加点等信息" />
      {/if}
    </Card>

    <Card class="mt-3.5" title="客户附件" desc="付款资料 / 客户信息 / 合同扫描件等">
      <div class="space-y-1.5">
        {#each d.files || [] as f (f.id)}
          <div class="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2">
            <div class="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground">{fileMark(f)}</div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[12.5px] text-foreground">{f.name}</div>
              <div class="text-[11px] tabular-nums text-muted-foreground">{(Number(f.size) / 1024).toFixed(0)} KB · {stampOf(f.created_at)}</div>
            </div>
            <Button variant="outline" size="xs" href={ctx.fileUrl(f.id)}>查看</Button>
            <Button variant="outline" size="xs" href={`/api/files/${f.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</Button>
            {#if canManage}
              <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => removeFile(f)}>移除</Button>
            {/if}
          </div>
        {:else}
          <Empty title="还没有附件" />
        {/each}
      </div>

      {#if canManage}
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
      {/if}
    </Card>

    <Card padded={false} class="mt-3.5">
      <div class="border-b border-border px-4 py-3 text-[13px] font-semibold text-foreground">往来单据</div>
      {#if !(d.documents || []).length}
        <div class="p-4"><Empty title="还没有单据" icon /></div>
      {:else}
        <div class="overflow-x-auto">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>类型</th>
                <th class={thCls}>编号</th>
                <th class={thCls}>标题</th>
                <th class={thRightCls}>金额</th>
                <th class={thCls}>状态</th>
                <th class={thCls}>日期</th>
              </tr>
            </thead>
            <tbody>
              {#each d.documents as x (x.id)}
                <tr class={rowClickCls} onclick={() => ctx.nav('#/doc?id=' + x.id)}>
                  <td class={tdCls}>
                    <span class={cn('inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', typeTone[x.type] || 'bg-muted text-muted-foreground')}>{ctx.typeLabel(x.type)}</span>
                  </td>
                  <td class={cn(tdCls, 'whitespace-nowrap font-mono text-[12px] text-foreground/75')}>{x.doc_no}</td>
                  <td class={tdCls}>{x.title}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>￥{ctx.fmt(x.amount)}</td>
                  <td class={tdCls}><Badge variant={statusVariant(x.status)} dot>{ctx.statusLabel(x.type, x.status)}</Badge></td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{x.doc_date}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </Card>
  {/if}

  {#if editing}
    <Dialog title="编辑客户" desc="名称必填，其余可后补；简称会用在导出 PDF / Word / Excel 的文件名里" wide onclose={() => (editing = null)}>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class={fieldCls}>
          <Label for="ec-name">客户名称 <span class="text-destructive">*</span></Label>
          <Input id="ec-name" bind:value={cf.name} class={invalid && !cf.name.trim() ? 'border-destructive' : ''} />
          {#if invalid && !cf.name.trim()}<p class="text-[11.5px] text-destructive">请填写客户名称</p>{/if}
        </div>
        <div class={fieldCls}>
          <Label for="ec-short">简称</Label>
          <Input id="ec-short" bind:value={cf.short_name} maxlength={20} placeholder="如「鹿鸣」，导出文件名用「简称-单据号」" />
        </div>
        <div class={fieldCls}>
          <Label for="ec-contact">联系人</Label>
          <Input id="ec-contact" bind:value={cf.contact} />
        </div>
        <div class={fieldCls}>
          <Label for="ec-phone">电话</Label>
          <Input id="ec-phone" bind:value={cf.phone} />
        </div>
        <div class={fieldCls}>
          <Label for="ec-tax">税号</Label>
          <Input id="ec-tax" bind:value={cf.tax_no} />
        </div>
        <div class={fieldCls}>
          <Label for="ec-fax">传真</Label>
          <Input id="ec-fax" bind:value={cf.fax} />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="ec-addr">地址</Label>
          <Input id="ec-addr" bind:value={cf.addr} />
        </div>
        <div class={fieldCls}>
          <Label for="ec-bank">开户行</Label>
          <Input id="ec-bank" bind:value={cf.bank_name} maxlength={100} placeholder="如：中国建设银行苏州分行营业部" />
        </div>
        <div class={fieldCls}>
          <Label for="ec-account">对公账户</Label>
          <Input id="ec-account" class="tabular-nums" bind:value={cf.bank_account} maxlength={60} placeholder="如：3225010123456789" />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="ec-note">备注</Label>
          <Textarea id="ec-note" rows={4} placeholder="例如：付款方式、账期、成本加点、开票要求等" bind:value={cf.note} />
        </div>
      </div>

      {#snippet footer()}
        <Button variant="outline" onclick={() => (editing = null)}>取消</Button>
        <Button disabled={saving} onclick={save}>{saving ? '保存中…' : '保存'}</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
