<script lang="ts">
  /* 应收 · 回款 · shadcn-svelte 版 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Stat from '$lib/components/ui/stat.svelte';
  import Segmented from '$lib/components/ui/segmented.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');

  const tab0 = untrack(() => (params.get('tab') === 'pay' ? 'pay' : 'ar')) as 'ar' | 'pay';
  const kw0 = untrack(() => params.get('q') || '');
  const st0 = untrack(() => params.get('st') || '');
  const inv0 = untrack(() => params.get('inv') || '');
  const cid0 = untrack(() => params.get('customer_id') || '');
  const owner0 = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));

  const METHODS: [string, string][] = [
    ['bank', '银行转账'],
    ['cash', '现金'],
    ['acceptance', '承兑汇票'],
    ['wechat', '微信'],
    ['alipay', '支付宝'],
    ['check', '支票'],
    ['other', '其他'],
  ];
  function methodLabel(k: string) {
    const m = METHODS.find((x) => x[0] === k);
    return m ? m[1] : '其他';
  }

  let kw = $state(kw0);
  let cid = $state(cid0);
  let st = $state(st0);
  let inv = $state(inv0);
  let owner = $state(owner0);

  let ov = $state<any>(null);
  let list = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  function money(n: any) {
    return '￥' + ctx.fmt(n);
  }
  function round2(n: any) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }

  function custDisp(c: any) {
    if (!isAdmin || !c.owner_name) return c.name;
    return `${c.name}（${c.owner_name}）`;
  }
  const custList = (): any[] =>
    (ctx.state.customers || []).slice().sort((a: any, b: any) => String(a.name).localeCompare(String(b.name), 'zh-CN'));

  function overdueDays(r: any) {
    return Math.max(
      1,
      Math.round(
        (new Date(ctx.today() + 'T00:00:00').getTime() - new Date(r.due_date + 'T00:00:00').getTime()) / 86400000,
      ),
    );
  }

  async function load() {
    loading = true;
    error = '';
    try {
      const base = new URLSearchParams();
      if (owner0) base.set('owner', owner0);
      const fl = new URLSearchParams(base);
      if (kw0) fl.set('q', kw0);
      if (cid0) fl.set('customer_id', cid0);
      if (tab0 === 'ar' && st0) fl.set('st', st0);
      if (tab0 === 'ar' && inv0) fl.set('inv', inv0);
      const [o, l] = await Promise.all([
        ctx.api('/finance/overview' + (base.toString() ? '?' + base.toString() : '')),
        ctx.api((tab0 === 'ar' ? '/receivables?' : '/payments?') + fl.toString()),
      ]);
      ov = o;
      list = l;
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

  function go(patch: Record<string, any> = {}) {
    const next = new URLSearchParams();
    const keep: Record<string, string> = { tab: tab0, q: kw0, st: st0, inv: inv0, customer_id: cid0, owner: owner0 };
    for (const [k, v] of Object.entries(keep)) if (v) next.set(k, v);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, String(v));
      else next.delete(k);
    }
    ctx.nav('#/finance?' + next.toString());
  }

  function submitFilter(e: Event) {
    e.preventDefault();
    go({ q: kw.trim(), customer_id: cid, st, inv, owner });
  }

  function exportCsv() {
    const p = new URLSearchParams();
    p.set('kind', tab0 === 'ar' ? 'receivables' : 'payments');
    if (owner0) p.set('owner', owner0);
    if (ctx.state.token) p.set('token', ctx.state.token);
    const a = document.createElement('a');
    a.href = '/api/finance/export?' + p.toString();
    a.download = '';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  /* ---------------- 应收表单 ---------------- */
  let arOpen = $state(false);
  let arEditing = $state<any>(null);
  let ar = $state({ customer_id: '', amount: '', due_date: '', invoice_no: '', invoiced: false, title: '', note: '' });
  let arSaving = $state(false);

  function arForm(row: any) {
    arEditing = row || null;
    ar = {
      customer_id: row ? String(row.customer_id) : '',
      amount: row ? String(row.amount) : '',
      due_date: row ? String(row.due_date || '') : '',
      invoice_no: row ? String(row.invoice_no || '') : '',
      invoiced: row ? !!row.invoiced : false,
      title: row ? String(row.title || '') : '',
      note: row ? String(row.note || '') : '',
    };
    arOpen = true;
  }

  async function saveAr() {
    const amount = Number(ar.amount);
    if (!(amount > 0)) {
      ctx.toast('应收金额要大于 0', true);
      return;
    }
    const body: any = { amount, due_date: ar.due_date, invoice_no: ar.invoice_no, invoiced: ar.invoiced, title: ar.title, note: ar.note };
    if (!arEditing) body.customer_id = Number(ar.customer_id);
    arSaving = true;
    try {
      if (arEditing) await ctx.api('/receivables/' + arEditing.id, { method: 'PUT', body });
      else await ctx.api('/receivables', { method: 'POST', body });
      arOpen = false;
      ctx.toast('已保存');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      arSaving = false;
    }
  }

  /* 快捷切换是否已开票 */
  let invToggling = $state<Record<string, boolean>>({});
  async function toggleInvoiced(r: any) {
    if (invToggling[String(r.id)]) return;
    invToggling = { ...invToggling, [String(r.id)]: true };
    try {
      const next = await ctx.api('/receivables/' + r.id, { method: 'PUT', body: { invoiced: !r.invoiced } });
      list = list.map((x: any) => (x.id === r.id ? { ...x, invoiced: !!next.invoiced } : x));
      ctx.toast(next.invoiced ? '已标记为已开发票' : '已改为未开发票');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      invToggling = { ...invToggling, [String(r.id)]: false };
    }
  }

  async function delAr(r: any) {
    if (!(await ctx.confirmBox(`删除应收「${r.customer_name} ${money(r.amount)}」？已核销过的不能删。`, '删除'))) return;
    try {
      await ctx.api('/receivables/' + r.id, { method: 'DELETE' });
      ctx.toast('已删除');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  /* ---------------- 回款表单（含冲抵） ---------------- */
  let payOpen = $state(false);
  let payEditing = $state<any>(null);
  let pm = $state({ customer_id: '', pay_date: '', amount: '', method: 'bank', account: '', ref_no: '', note: '' });
  let pmMode = $state<'auto' | 'manual'>('auto');
  let pmPool = $state<any[]>([]);
  let picked = $state<Record<string, number>>({});
  let pmSaving = $state(false);

  async function payForm(preset: any) {
    if (!(ctx.state.customers || []).length) {
      ctx.toast('先去「客户档案」建一个客户', true);
      return;
    }
    let row: any = null;
    if (preset && preset.id) {
      try {
        row = await ctx.api('/payments/' + preset.id);
      } catch (e: any) {
        ctx.toast(e.message, true);
        return;
      }
    }
    payEditing = row;
    const customerId = row ? row.customer_id : (preset && preset.customer_id) || '';
    pm = {
      customer_id: customerId ? String(customerId) : '',
      pay_date: String((row ? row.pay_date : ctx.today()) || ''),
      amount: String(row ? row.amount : (preset && preset.amount) || ''),
      method: String((row && row.method) || 'bank'),
      account: String((row && row.account) || ''),
      ref_no: String((row && row.ref_no) || ''),
      note: String((row && row.note) || ''),
    };
    pmMode = row || (preset && preset.receivable_id) ? 'manual' : 'auto';
    picked = {};
    pmPool = [];
    payOpen = true;
    if (row && row.allocs) {
      const p: Record<string, number> = {};
      for (const a of row.allocs) p[String(a.receivable_id)] = Number(a.alloc_amount) || 0;
      picked = p;
    } else if (preset && preset.receivable_id) {
      picked = { [String(preset.receivable_id)]: Number(preset.amount) || 0 };
    }
    await loadPool();
  }

  const customerIdNow = $derived(Number(payEditing ? payEditing && payEditing.customer_id : pm.customer_id) || 0);

  async function loadPool() {
    if (!customerIdNow) {
      pmPool = [];
      return;
    }
    try {
      pmPool = await ctx.api('/receivables?customer_id=' + customerIdNow);
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function onPayCustomer(e: Event) {
    pm.customer_id = (e.currentTarget as HTMLSelectElement).value;
    picked = {};
    await loadPool();
  }

  const allocTotal = (skipId?: string) =>
    Object.entries(picked).reduce((s, [id, v]) => (id === skipId ? s : s + Number(v || 0)), 0);

  const allocRows = $derived(pmPool.filter((r: any) => r.outstanding > 0.004 || picked[String(r.id)] != null));

  function togglePick(r: any, on: boolean) {
    const id = String(r.id);
    const next = { ...picked };
    if (!on) delete next[id];
    else {
      const total = Number(pm.amount) || 0;
      const rest = total - allocTotal(id);
      const take = total > 0 ? Math.min(r.outstanding, Math.max(0, rest)) : r.outstanding;
      next[id] = round2(take);
    }
    picked = next;
  }

  function setPickAmt(r: any, v: string) {
    const id = String(r.id);
    const n = Number(v) || 0;
    const next = { ...picked };
    if (n > 0) next[id] = n;
    else delete next[id];
    picked = next;
  }

  async function savePay() {
    const cidNow = customerIdNow;
    if (!cidNow) {
      ctx.toast('请选择客户', true);
      return;
    }
    const amount = Number(pm.amount);
    if (!(amount > 0)) {
      ctx.toast('回款金额要大于 0', true);
      return;
    }
    if (!pm.pay_date) {
      ctx.toast('回款日期不能为空', true);
      return;
    }
    let allocs: any[] = [];
    if (pmMode === 'manual') {
      allocs = Object.entries(picked)
        .filter(([, v]) => Number(v) > 0.004)
        .map(([id, v]) => ({ receivable_id: Number(id), amount: Number(v) }));
      if (allocTotal() > amount + 0.004) {
        ctx.toast('冲抵合计超过了回款金额', true);
        return;
      }
    }
    const body: any = {
      customer_id: cidNow,
      pay_date: pm.pay_date,
      amount,
      method: pm.method,
      account: pm.account,
      ref_no: pm.ref_no,
      note: pm.note,
      allocs,
    };
    pmSaving = true;
    try {
      if (payEditing) await ctx.api('/payments/' + payEditing.id, { method: 'PUT', body });
      else await ctx.api('/payments', { method: 'POST', body });
      payOpen = false;
      ctx.toast(payEditing ? '已保存' : '回款已记录，应收已自动核销');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      pmSaving = false;
    }
  }

  async function delPay(p: any) {
    if (!(await ctx.confirmBox(`删除这笔回款 ${money(p.amount)}？对应应收的已收金额会退回未收。`, '删除'))) return;
    try {
      await ctx.api('/payments/' + p.id, { method: 'DELETE' });
      ctx.toast('已删除');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function editPay(id: any) {
    await payForm({ id });
  }

  /* ---------------- 从合同导入 ---------------- */
  let impOpen = $state(false);
  let cands = $state<any[]>([]);
  let impChecked = $state<Record<string, boolean>>({});
  let impSaving = $state(false);

  async function importForm() {
    try {
      cands = await ctx.api('/receivables/contract-candidates');
    } catch (e: any) {
      ctx.toast(e.message, true);
      return;
    }
    const c: Record<string, boolean> = {};
    for (const d of cands) c[String(d.id)] = true;
    impChecked = c;
    impOpen = true;
  }

  const allChecked = $derived(cands.length > 0 && cands.every((d: any) => impChecked[String(d.id)]));

  function toggleAll() {
    const on = !allChecked;
    const c: Record<string, boolean> = {};
    for (const d of cands) c[String(d.id)] = on;
    impChecked = c;
  }

  async function doImport() {
    const ids = cands.filter((d: any) => impChecked[String(d.id)]).map((d: any) => Number(d.id));
    if (!ids.length) {
      ctx.toast('至少勾选一张合同', true);
      return;
    }
    impSaving = true;
    try {
      const r = await ctx.api('/receivables/from-contracts', { method: 'POST', body: { ids } });
      impOpen = false;
      ctx.toast(`已生成 ${r.created} 张应收`);
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      impSaving = false;
    }
  }

  const fieldCls = 'space-y-1.5';
  const cbCls = 'size-4 shrink-0 cursor-pointer accent-[var(--primary)]';
  const tabValue = $derived(tab0);
  const diff = $derived((Number(pm.amount) || 0) - allocTotal());
</script>

<div class="ui-v2">
  <PageHead
    title="应收 · 回款"
    desc={`${isAdmin ? (owner0 ? '管理员查看指定成员的应收与回款' : '全部成员应收汇总，可切换成员查看') : '只统计你名下客户的应收与回款'} · 未收金额一律由回款核销自动算出`}
  >
    <Button variant="outline" onclick={importForm}>从合同导入应收</Button>
    <Button variant="outline" onclick={exportCsv}>导出 CSV</Button>
    <Button variant="outline" onclick={() => payForm(null)}>+ 记一笔回款</Button>
    <Button onclick={() => arForm(null)}>+ 新增应收</Button>
  </PageHead>

  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !ov}
    <Card><Empty title="正在加载应收台账…" /></Card>
  {:else if ov}
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Stat label="应收总额" value={money(ov.total)} sub={`共 ${ov.count} 笔 · 未回款 ${ov.open} 笔 · 已开票 ${ov.invoicedCount || 0} 笔`} tone="primary" />
      <Stat label="已回款" value={money(ov.received)} sub={`本月回款 ${money(ov.monthReceived)}`} tone="success" />
      <Stat label="未回款" value={money(ov.outstanding)} sub={`部分回款 ${ov.partial} 笔 · 已结清 ${ov.paid} 笔`} tone="warning" />
      <Stat label="逾期未收" value={money(ov.overdueAmount)} sub={`${ov.overdueCount} 笔逾期 · 预收余额 ${money(ov.prepaid)}`} tone="muted" />
    </div>

    <Card padded={false} class="mt-3.5">
      <div class="flex flex-wrap items-center gap-2.5 border-b border-border px-4 py-3">
        <Segmented
          value={tabValue}
          options={[
            { value: 'ar', label: '应收台账' },
            { value: 'pay', label: '回款记录' },
          ]}
          onchange={(v) => go({ tab: v || 'ar', st: '', inv: '' })}
        />
        <form class="flex flex-1 flex-wrap items-center gap-2" onsubmit={submitFilter}>
          <div class="relative min-w-[150px] flex-1">
            <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            <Input class="pl-8" bind:value={kw} placeholder={tab0 === 'ar' ? '客户 / 单号 / 摘要' : '客户 / 凭证号 / 备注'} />
          </div>
          <Select class="w-[150px]" bind:value={cid}>
            <option value="">全部客户</option>
            {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
          </Select>
          {#if tab0 === 'ar'}
            <Select class="w-[110px]" bind:value={st}>
              <option value="">全部状态</option>
              <option value="unpaid">未结清</option>
              <option value="overdue">已逾期</option>
              <option value="paid">已结清</option>
            </Select>
            <Select class="w-[110px]" bind:value={inv}>
              <option value="">全部开票</option>
              <option value="yes">已开票</option>
              <option value="no">未开票</option>
            </Select>
          {/if}
          {#if isAdmin}
            <Select class="w-[126px]" name="owner" bind:value={owner}>
              <option value="">全部成员</option>
              {#each ctx.state.owners as o (o.id)}
                <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
              {/each}
            </Select>
          {/if}
          <Button type="submit" size="sm">筛选</Button>
        </form>
      </div>

      {#if tab0 === 'ar'}
        {#if !list.length}
          <div class="p-4">
            <Empty title="还没有应收记录" desc="合同改成「交货中」或「已完成」后，点「从合同导入应收」把金额一次带过来，也可以手工新增" icon />
          </div>
        {:else}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={thCls}>客户</th>
                  <th class={thCls}>摘要 / 关联单据</th>
                  <th class={thRightCls}>应收</th>
                  <th class={thRightCls}>已回款</th>
                  <th class={thRightCls}>未收</th>
                  <th class={thCls}>约定回款日</th>
                  <th class={thCls}>是否已开票</th>
                  <th class={thCls}>状态</th>
                  <th class={thRightCls}>操作</th>
                </tr>
              </thead>
              <tbody>
                {#each list as r (r.id)}
                  <tr class={rowCls}>
                    <td class={tdCls}>
                      <div class="font-medium text-foreground">{r.customer_name || '—'}</div>
                      {#if isAdmin && r.owner_name}<div class="mt-0.5 text-[11.5px] text-muted-foreground">{r.owner_name}</div>{/if}
                    </td>
                    <td class={cn(tdCls, 'text-foreground/85')}>
                      {#if r.doc_no}
                        <a class="font-mono text-[12px] text-primary hover:underline" href={`#/doc?id=${r.document_id}`}>{r.doc_no}</a>{r.title && r.title !== r.doc_no ? ' · ' + r.title : ''}
                      {:else}
                        {r.title || '—'}
                      {/if}
                      {#if r.invoice_no}<div class="mt-0.5 text-[11.5px] text-muted-foreground">发票 {r.invoice_no}</div>{/if}
                      {#if r.note}<div class="mt-0.5 text-[11.5px] text-muted-foreground">{r.note}</div>{/if}
                    </td>
                    <td class={tdRightCls}>{money(r.amount)}</td>
                    <td class={cn(tdRightCls, 'text-muted-foreground')}>{#if r.received}{money(r.received)}{:else}—{/if}</td>
                    <td class={cn(tdRightCls, 'font-semibold')}>{money(r.outstanding)}</td>
                    <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums')}>
                      {#if r.due_date}
                        <span class={r.overdue ? 'font-semibold text-destructive' : 'text-muted-foreground'}>{r.due_date}</span>
                      {:else}
                        <span class="text-muted-foreground">未约定</span>
                      {/if}
                    </td>
                    <td class={tdCls}>
                      <button
                        type="button"
                        class="cursor-pointer disabled:cursor-wait disabled:opacity-60"
                        disabled={!!invToggling[String(r.id)]}
                        title="点击切换是否已开发票"
                        onclick={() => toggleInvoiced(r)}
                      >
                        {#if r.invoiced}
                          <Badge variant="success" dot>已开票</Badge>
                        {:else}
                          <Badge variant="secondary" dot>未开票</Badge>
                        {/if}
                      </button>
                    </td>
                    <td class={tdCls}>
                      {#if r.status === 'paid'}
                        <Badge variant="success" dot>已结清</Badge>
                      {:else if r.overdue}
                        <Badge variant="danger" dot>逾期 {overdueDays(r)} 天</Badge>
                      {:else if r.status === 'partial'}
                        <Badge variant="info" dot>部分回款</Badge>
                      {:else}
                        <Badge variant="secondary" dot>未回款</Badge>
                      {/if}
                    </td>
                    <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                      <div class="flex justify-end gap-2.5 text-[12px]">
                        {#if r.status !== 'paid'}
                          <button
                            type="button"
                            class="text-primary hover:underline"
                            onclick={() => payForm({ customer_id: r.customer_id, receivable_id: r.id, amount: r.outstanding })}>记回款</button>
                        {/if}
                        <button type="button" class="text-foreground/75 hover:underline" onclick={() => arForm(r)}>编辑</button>
                        <button type="button" class="text-destructive hover:underline" onclick={() => delAr(r)}>删除</button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {:else}
        {#if !list.length}
          <div class="p-4"><Empty title="还没有回款记录" desc="收到客户货款后在这里记一笔，会自动冲抵对应的应收" icon /></div>
        {:else}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={thCls}>回款日期</th>
                  <th class={thCls}>客户</th>
                  <th class={thRightCls}>金额</th>
                  <th class={thCls}>方式</th>
                  <th class={thCls}>冲抵</th>
                  <th class={thCls}>凭证号 / 账户</th>
                  <th class={thCls}>备注</th>
                  <th class={thRightCls}>操作</th>
                </tr>
              </thead>
              <tbody>
                {#each list as p (p.id)}
                  <tr class={rowCls}>
                    <td class={cn(tdCls, 'whitespace-nowrap font-mono text-[12px] text-foreground/75')}>{p.pay_date}</td>
                    <td class={tdCls}>
                      <div class="font-medium text-foreground">{p.customer_name || '—'}</div>
                      {#if isAdmin && p.owner_name}<div class="mt-0.5 text-[11.5px] text-muted-foreground">{p.owner_name}</div>{/if}
                    </td>
                    <td class={cn(tdRightCls, 'font-semibold')}>{money(p.amount)}</td>
                    <td class={tdCls}>{p.method_label || methodLabel(p.method)}</td>
                    <td class={cn(tdCls, 'text-[12px]')}>
                      {#if p.alloc_count}
                        <span class="text-foreground/80">冲抵 {p.alloc_count} 张应收</span>
                      {:else}
                        <span class="text-warning">未冲账 · 预收</span>
                      {/if}
                    </td>
                    <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>
                      {p.ref_no || '—'}
                      {#if p.account}<div>{p.account}</div>{/if}
                    </td>
                    <td class={cn(tdCls, 'max-w-[220px] truncate text-[12px] text-muted-foreground')} title={p.note || ''}>{p.note || ''}</td>
                    <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                      <div class="flex justify-end gap-2.5 text-[12px]">
                        <button type="button" class="text-foreground/75 hover:underline" onclick={() => editPay(p.id)}>编辑</button>
                        <button type="button" class="text-destructive hover:underline" onclick={() => delPay(p)}>删除</button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {/if}
      {#if list.length}
        <div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground">
          共 {list.length} 条{tab0 === 'ar' ? ' · 未结清的排在前面，同状态按约定回款日先后' : ''}
        </div>
      {/if}
    </Card>
  {/if}

  {#if arOpen}
    <Dialog title={arEditing ? '编辑应收' : '新增应收'} wide onclose={() => (arOpen = false)}>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class={fieldCls}>
          <Label for="ar-cust">客户 <span class="text-destructive">*</span></Label>
          <Select id="ar-cust" disabled={!!arEditing} bind:value={ar.customer_id}>
            {#if !arEditing}<option value="">请选择客户</option>{/if}
            {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
          </Select>
        </div>
        <div class={fieldCls}>
          <Label for="ar-amount">应收金额（元）<span class="text-destructive">*</span></Label>
          <Input id="ar-amount" type="number" min="0" step="0.01" placeholder="0.00" bind:value={ar.amount} />
        </div>
        <div class={fieldCls}>
          <Label for="ar-due">约定回款日</Label>
          <Input id="ar-due" type="date" bind:value={ar.due_date} />
        </div>
        <div class={fieldCls}>
          <Label for="ar-inv">发票号</Label>
          <Input id="ar-inv" placeholder="选填" bind:value={ar.invoice_no} />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="ar-invoiced">是否已开发票</Label>
          <label class="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-3 text-[13px] text-foreground">
            <input id="ar-invoiced" class={cbCls} type="checkbox" bind:checked={ar.invoiced} />
            <span>{ar.invoiced ? '已开发票' : '未开发票'}</span>
          </label>
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="ar-title">摘要</Label>
          <Input id="ar-title" placeholder="如：XX 项目合同款 / 尾款" bind:value={ar.title} />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="ar-note">备注</Label>
          <Input id="ar-note" bind:value={ar.note} />
        </div>
      </div>
      {#if arEditing && arEditing.received}
        <p class="mt-3 rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] text-muted-foreground">
          这张应收已经收到 {money(arEditing.received)}，金额不能改到比已收还少。
        </p>
      {/if}
      {#if arEditing && arEditing.doc_no}
        <p class="mt-2 text-[11.5px] text-muted-foreground">关联单据：{arEditing.doc_no}</p>
      {/if}
      {#snippet footer()}
        <Button variant="outline" onclick={() => (arOpen = false)}>取消</Button>
        <Button disabled={arSaving} onclick={saveAr}>{arSaving ? '保存中…' : '保存'}</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if payOpen}
    <Dialog title={payEditing ? '编辑回款' : '记一笔回款'} wide onclose={() => (payOpen = false)}>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class={fieldCls}>
          <Label for="pm-cust">客户 <span class="text-destructive">*</span></Label>
          <Select id="pm-cust" disabled={!!payEditing} value={pm.customer_id} onchange={onPayCustomer}>
            {#if !payEditing}<option value="">请选择客户</option>{/if}
            {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
          </Select>
        </div>
        <div class={fieldCls}>
          <Label for="pm-date">回款日期 <span class="text-destructive">*</span></Label>
          <Input id="pm-date" type="date" bind:value={pm.pay_date} />
        </div>
        <div class={fieldCls}>
          <Label for="pm-amount">回款金额（元）<span class="text-destructive">*</span></Label>
          <Input id="pm-amount" type="number" min="0" step="0.01" placeholder="0.00" bind:value={pm.amount} />
        </div>
        <div class={fieldCls}>
          <Label for="pm-method">收款方式</Label>
          <Select id="pm-method" bind:value={pm.method}>
            {#each METHODS as [k, l] (k)}<option value={k}>{l}</option>{/each}
          </Select>
        </div>
        <div class={fieldCls}>
          <Label for="pm-account">收款账户</Label>
          <Input id="pm-account" placeholder="如：农行 6228…（选填）" bind:value={pm.account} />
        </div>
        <div class={fieldCls}>
          <Label for="pm-ref">凭证号 / 流水号</Label>
          <Input id="pm-ref" placeholder="选填" bind:value={pm.ref_no} />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="pm-note">备注</Label>
          <Input id="pm-note" placeholder="如：合同首付款、含承兑 5 万" bind:value={pm.note} />
        </div>
      </div>

      <div class="mt-3.5 rounded-lg border border-border bg-muted/40 p-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <b class="text-[12.5px] text-foreground">冲抵哪几张应收</b>
          <Segmented
            size="sm"
            value={pmMode}
            options={[
              { value: 'auto', label: '按到期日自动冲' },
              { value: 'manual', label: '手动选' },
            ]}
            onchange={(v) => (pmMode = v === 'manual' ? 'manual' : 'auto')}
          />
        </div>

        <div class="mt-2.5">
          {#if !customerIdNow}
            <p class="text-[12px] text-muted-foreground">先选客户。</p>
          {:else if pmMode === 'auto'}
            <p class="text-[12px] leading-relaxed text-muted-foreground">
              保存时按「约定回款日」从早到晚自动冲抵该客户未结清的应收，冲不完的部分记作他的<b class="text-foreground">预收余额</b>，下次录回款可以接着冲。
            </p>
            {#if (Number(pm.amount) || 0) > 0}
              <p class="mt-1.5 text-[12px] text-muted-foreground">本次 {money(Number(pm.amount) || 0)} 将从最早到期的应收开始依次冲抵。</p>
            {/if}
          {:else if !allocRows.length}
            <p class="text-[12px] text-muted-foreground">这个客户暂时没有未结清的应收，这笔钱会全额记作预收。</p>
          {:else}
            <div class="overflow-hidden rounded-lg border border-border bg-card">
              <table class={tableCls}>
                <thead>
                  <tr>
                    <th class={cn(thCls, 'w-9')}></th>
                    <th class={thCls}>应收</th>
                    <th class={thRightCls}>应收金额</th>
                    <th class={thRightCls}>未收</th>
                    <th class={cn(thRightCls, 'w-[130px]')}>本次冲抵</th>
                  </tr>
                </thead>
                <tbody>
                  {#each allocRows as r (r.id)}
                    <tr>
                      <td class={cn(tdCls, 'text-center')}>
                        <input
                          class={cbCls}
                          type="checkbox"
                          checked={picked[String(r.id)] != null}
                          onchange={(e) => togglePick(r, (e.currentTarget as HTMLInputElement).checked)}
                        />
                      </td>
                      <td class={cn(tdCls, 'text-[12.5px]')}>
                        {r.doc_no ? r.doc_no + ' · ' : ''}{r.title || '应收'}
                        <div class="mt-0.5 text-[11px] text-muted-foreground">{r.due_date || '未约定回款日'}</div>
                      </td>
                      <td class={tdRightCls}>
                        {money(r.amount)}
                        {#if r.received}<div class="mt-0.5 text-[11px] font-normal text-muted-foreground">已收 {money(r.received)}</div>{/if}
                      </td>
                      <td class={cn(tdRightCls, 'font-semibold')}>{money(r.outstanding)}</td>
                      <td class={tdRightCls}>
                        <Input
                          class="h-8 w-[118px] text-right"
                          type="number"
                          min="0"
                          step="0.01"
                          placeholder="0.00"
                          value={picked[String(r.id)] != null ? picked[String(r.id)] : ''}
                          oninput={(e: Event) => setPickAmt(r, (e.currentTarget as HTMLInputElement).value)}
                        />
                      </td>
                    </tr>
                  {/each}
                </tbody>
              </table>
            </div>
            <p class="mt-2 text-[11.5px] text-muted-foreground">
              本次冲抵合计 <b class="text-foreground">{money(allocTotal())}</b> ·
              {diff > 0.004 ? `剩余 ${money(diff)} 记作预收` : '正好冲完'}
              {#if allocTotal() > (Number(pm.amount) || 0) + 0.004}
                · <span class="text-destructive">冲抵超过了回款金额</span>
              {/if}
            </p>
          {/if}
        </div>
      </div>

      {#snippet footer()}
        <Button variant="outline" onclick={() => (payOpen = false)}>取消</Button>
        <Button disabled={pmSaving} onclick={savePay}>{pmSaving ? '保存中…' : '保存回款'}</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if impOpen}
    <Dialog title="从合同生成应收" wide onclose={() => (impOpen = false)}>
      {#if cands.length}
        <p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">
          这里只列<b class="text-foreground">交货中 / 已完成</b>且还没生成过应收的合同。签了还没交货的（草稿、已签订）先不生成，等状态改成「交货中」或「已完成」再来导入；已取消的不列，金额为 0 的跳过。生成后金额取合同金额，约定回款日留空，之后可以在台账里逐张补。
        </p>
        <div class="mt-2.5 max-h-[52vh] overflow-auto rounded-lg border border-border">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={cn(thCls, 'w-10 text-center')}>
                  <input class={cbCls} type="checkbox" checked={allChecked} onchange={toggleAll} />
                </th>
                <th class={thCls}>合同</th>
                <th class={thCls}>客户</th>
                <th class={thRightCls}>金额</th>
                <th class={thCls}>日期</th>
              </tr>
            </thead>
            <tbody>
              {#each cands as d (d.id)}
                <tr>
                  <td class={cn(tdCls, 'text-center')}>
                    <input
                      class={cbCls}
                      type="checkbox"
                      checked={!!impChecked[String(d.id)]}
                      onchange={(e) => {
                        impChecked = { ...impChecked, [String(d.id)]: (e.currentTarget as HTMLInputElement).checked };
                      }}
                    />
                  </td>
                  <td class={cn(tdCls, 'font-mono text-[12px]')}>
                    {d.doc_no}
                    <div class="mt-0.5 font-sans text-[11px] text-muted-foreground">{d.title || ''}</div>
                  </td>
                  <td class={tdCls}>{d.customer_name || '—'}</td>
                  <td class={tdRightCls}>{money(d.amount)}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{d.doc_date}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {:else}
        <Empty title="没有可导入的合同" desc="合同要么已经生成过应收，要么没有金额 / 客户。新签合同后回到这里再导入一次。" icon />
      {/if}
      {#snippet footer()}
        <Button variant="outline" onclick={() => (impOpen = false)}>{cands.length ? '取消' : '知道了'}</Button>
        {#if cands.length}
          <Button disabled={impSaving} onclick={doImport}>{impSaving ? '生成中…' : '生成应收'}</Button>
        {/if}
      {/snippet}
    </Dialog>
  {/if}
</div>
