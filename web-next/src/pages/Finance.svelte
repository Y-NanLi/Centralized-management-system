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

  const tab0 = untrack(() => (params.get('tab') === 'pay' ? 'pay' : params.get('tab') === 'inv' ? 'inv' : 'ar')) as 'ar' | 'pay' | 'inv';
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
  let invStats = $state<any>(null);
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
        tab0 === 'inv'
          ? ctx.api('/finance/invoice-stats' + (base.toString() ? '?' + base.toString() : ''))
          : ctx.api((tab0 === 'ar' ? '/receivables?' : '/payments?') + fl.toString()),
      ]);
      ov = o;
      if (tab0 === 'inv') { invStats = l; list = []; }
      else list = l;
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
    if (tab0 === 'inv') {
      go({ owner });
      return;
    }
    go({ q: kw.trim(), customer_id: cid, st, inv, owner });
  }

  function exportCsv() {
    const p = new URLSearchParams();
    p.set('kind', tab0 === 'pay' ? 'payments' : 'receivables');
    if (owner0) p.set('owner', owner0);
    if (tab0 === 'ar') {
      if (kw0) p.set('q', kw0);
      if (cid0) p.set('customer_id', cid0);
      if (st0) p.set('st', st0);
      if (inv0) p.set('inv', inv0);
    }
    if (ctx.state.token) p.set('token', ctx.state.token);
    const a = document.createElement('a');
    a.href = '/api/finance/export?' + p.toString();
    a.download = '';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  /* ---------------- 发票文件上传 ---------------- */
  async function uploadInvoiceFile(file: File): Promise<number> {
    const fd = new FormData();
    fd.append('file', file);
    const res = await ctx.api('/files?category=invoice', { method: 'POST', body: fd });
    const row = Array.isArray(res) ? res[0] : res;
    if (!row || !row.id) throw new Error('发票文件上传失败');
    return Number(row.id);
  }
  async function attachInvoiceFile(invId: number, file: File) {
    const fid = await uploadInvoiceFile(file);
    return ctx.api('/receivable-invoices/' + invId + '/file', { method: 'PUT', body: { invoice_file_id: fid } });
  }
  function fileUrl(id: any) {
    return `/api/files/${id}/raw?token=${encodeURIComponent(ctx.state.token || '')}`;
  }

  /* ---------------- 应收表单（新增 / 编辑，编辑弹窗里也能直接开票） ---------------- */
  let arOpen = $state(false);
  let arEditing = $state<any>(null);
  let ar = $state({ customer_id: '', amount: '', due_date: '', invoice_no: '', invoiced: false, title: '', note: '', invoice_type: 'general', invoice_date: '' });
  let arInvFile = $state<File | null>(null);
  let arSaving = $state(false);

  let arInvRec = $state<any>(null);
  let arInvLoading = $state(false);
  let arInvForm = $state({ invoice_no: '', invoice_type: 'general', amount: '', invoice_date: '', note: '' });
  let arInlineFile = $state<File | null>(null);
  let arInvSaving = $state(false);
  let arAttachTarget = $state<number | null>(null);
  let arAttachInput: HTMLInputElement | undefined = $state();

  async function arForm(row: any) {
    arEditing = row || null;
    arInvFile = null;
    arInvRec = null;
    arInvLoading = false;
    arInlineFile = null;
    ar = {
      customer_id: row ? String(row.customer_id) : '',
      amount: row ? String(row.amount) : '',
      due_date: row ? String(row.due_date || '') : '',
      invoice_no: row ? String(row.invoice_no || '') : '',
      invoiced: false,
      title: row ? String(row.title || '') : '',
      note: row ? String(row.note || '') : '',
      invoice_type: 'general',
      invoice_date: ctx.today(),
    };
    arInvForm = { invoice_no: '', invoice_type: 'general', amount: '', invoice_date: ctx.today(), note: '' };
    arOpen = true;
    if (row) {
      arInvLoading = true;
      try {
        const full = await ctx.api('/receivables/' + row.id);
        if (arOpen && arEditing && arEditing.id === row.id) {
          arInvRec = full;
          arInvForm = {
            invoice_no: '',
            invoice_type: 'general',
            amount: full.invoice_remaining > 0.004 ? String(full.invoice_remaining) : '',
            invoice_date: ctx.today(),
            note: '',
          };
        }
      } catch (e: any) {
        ctx.toast(e.message, true);
      } finally {
        arInvLoading = false;
      }
    }
  }

  async function saveAr() {
    const amount = Number(ar.amount);
    if (!(amount > 0)) {
      ctx.toast('应收金额要大于 0', true);
      return;
    }
    const body: any = { amount, due_date: ar.due_date, title: ar.title, note: ar.note };
    if (!arEditing) {
      if (ar.invoiced && !arInvFile) {
        ctx.toast('设置已开发票需要上传发票文件', true);
        return;
      }
      Object.assign(body, { customer_id: Number(ar.customer_id) });
    }
    arSaving = true;
    try {
      if (arEditing) {
        await ctx.api('/receivables/' + arEditing.id, { method: 'PUT', body });
      } else {
        if (ar.invoiced) {
          body.invoice_file_id = await uploadInvoiceFile(arInvFile as File);
          body.invoice_no = ar.invoice_no;
          body.invoice_type = ar.invoice_type;
          body.invoice_date = ar.invoice_date || ctx.today();
          body.invoiced = true;
        }
        await ctx.api('/receivables', { method: 'POST', body });
      }
      arOpen = false;
      ctx.toast('已保存');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      arSaving = false;
    }
  }

  async function arAddInvoice() {
    if (!arInvRec || arInvSaving) return;
    const amount = Number(arInvForm.amount);
    if (!(amount > 0)) {
      ctx.toast('开票金额要大于 0', true);
      return;
    }
    if (amount > arInvRec.invoice_remaining + 0.004) {
      ctx.toast(`开票金额超过了未开票余额（还可开 ${money(arInvRec.invoice_remaining)}）`, true);
      return;
    }
    if (!arInvForm.invoice_date) {
      ctx.toast('开票日期不能为空', true);
      return;
    }
    if (!arInlineFile) {
      ctx.toast('设置已开发票需要上传发票文件', true);
      return;
    }
    arInvSaving = true;
    try {
      const fid = await uploadInvoiceFile(arInlineFile);
      const next = await ctx.api('/receivables/' + arInvRec.id + '/invoices', {
        method: 'POST',
        body: {
          invoice_no: arInvForm.invoice_no,
          invoice_type: arInvForm.invoice_type,
          amount,
          invoice_date: arInvForm.invoice_date,
          note: arInvForm.note,
          invoice_file_id: fid,
        },
      });
      arInvRec = next;
      arInlineFile = null;
      arInvForm = {
        invoice_no: '',
        invoice_type: 'general',
        amount: next.invoice_remaining > 0.004 ? String(next.invoice_remaining) : '',
        invoice_date: ctx.today(),
        note: '',
      };
      ctx.toast('已登记开票');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      arInvSaving = false;
    }
  }

  async function arDelInvoice(x: any) {
    if (!arInvRec) return;
    if (!(await confirmDelete(`删除这张发票${x.invoice_no ? '「' + x.invoice_no + '」' : ''}（${money(x.amount)}）？对应的发票文件也会移入回收站`))) return;
    try {
      const next = await ctx.api('/receivable-invoices/' + x.id, { method: 'DELETE' });
      arInvRec = next;
      arInvForm = {
        ...arInvForm,
        amount: next.invoice_remaining > 0.004 ? String(next.invoice_remaining) : '',
      };
      ctx.toast('已删除发票记录');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function pickArAttach(id: number) {
    arAttachTarget = id;
    arAttachInput?.click();
  }
  async function onArAttachPick(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const f = input.files && input.files[0];
    input.value = '';
    const id = arAttachTarget;
    arAttachTarget = null;
    if (!f || !id || !arInvRec) return;
    try {
      arInvRec = await attachInvoiceFile(id, f);
      ctx.toast('已上传发票文件');
      await load();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  /* ---------------- 开票登记（一张应收可分多次开票） ---------------- */
  const INV_TYPES: [string, string][] = [
    ['general', '普票'],
    ['special', '专票'],
  ];
  let invOpen = $state(false);
  let invRec = $state<any>(null);
  let invForm = $state({ invoice_no: '', invoice_type: 'general', amount: '', invoice_date: '', note: '' });
  let invFile = $state<File | null>(null);
  let invFileInput: HTMLInputElement | undefined = $state();
  let invAttachTarget = $state<number | null>(null);
  let invAttachInput: HTMLInputElement | undefined = $state();
  let invSaving = $state(false);

  async function openInvoice(r: any) {
    try {
      const full = await ctx.api('/receivables/' + r.id);
      invRec = full;
      invFile = null;
      invForm = {
        invoice_no: '',
        invoice_type: 'general',
        amount: full.invoice_remaining > 0.004 ? String(full.invoice_remaining) : '',
        invoice_date: ctx.today(),
        note: '',
      };
      invOpen = true;
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function onInvFilePick(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    invFile = (input.files && input.files[0]) || null;
  }

  async function addInvoice() {
    if (!invRec) return;
    const amount = Number(invForm.amount);
    if (!(amount > 0)) {
      ctx.toast('开票金额要大于 0', true);
      return;
    }
    if (amount > invRec.invoice_remaining + 0.004) {
      ctx.toast(`开票金额超过了未开票余额（还可开 ${money(invRec.invoice_remaining)}）`, true);
      return;
    }
    if (!invForm.invoice_date) {
      ctx.toast('开票日期不能为空', true);
      return;
    }
    if (!invFile) {
      ctx.toast('设置已开发票需要上传发票文件', true);
      return;
    }
    invSaving = true;
    try {
      const fid = await uploadInvoiceFile(invFile);
      const next = await ctx.api('/receivables/' + invRec.id + '/invoices', {
        method: 'POST',
        body: {
          invoice_no: invForm.invoice_no,
          invoice_type: invForm.invoice_type,
          amount,
          invoice_date: invForm.invoice_date,
          note: invForm.note,
          invoice_file_id: fid,
        },
      });
      invRec = next;
      invFile = null;
      if (invFileInput) invFileInput.value = '';
      invForm = {
        invoice_no: '',
        invoice_type: 'general',
        amount: next.invoice_remaining > 0.004 ? String(next.invoice_remaining) : '',
        invoice_date: ctx.today(),
        note: '',
      };
      ctx.toast('已登记开票');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      invSaving = false;
    }
  }

  async function delInvoice(x: any) {
    if (!invRec) return;
    if (!(await confirmDelete(`删除这张发票${x.invoice_no ? '「' + x.invoice_no + '」' : ''}（${money(x.amount)}）？对应的发票文件也会移入回收站`))) return;
    try {
      const next = await ctx.api('/receivable-invoices/' + x.id, { method: 'DELETE' });
      invRec = next;
      invForm = {
        ...invForm,
        amount: next.invoice_remaining > 0.004 ? String(next.invoice_remaining) : '',
      };
      ctx.toast('已删除发票记录');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function pickInvAttach(id: number) {
    invAttachTarget = id;
    invAttachInput?.click();
  }
  async function onInvAttachPick(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const f = input.files && input.files[0];
    input.value = '';
    const id = invAttachTarget;
    invAttachTarget = null;
    if (!f || !id || !invRec) return;
    try {
      invRec = await attachInvoiceFile(id, f);
      ctx.toast('已上传发票文件');
      await load();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  /* ---------------- 批量操作 ---------------- */
  let selected = $state<Record<string, boolean>>({});
  let batchBusy = $state(false);
  const selIds = $derived(list.filter((r: any) => tab0 === 'ar' && selected[String(r.id)]).map((r: any) => r.id));
  const selCount = $derived(selIds.length);
  const allSel = $derived(tab0 === 'ar' && list.length > 0 && list.every((r: any) => selected[String(r.id)]));

  function toggleSel(id: any, on: boolean) {
    selected = { ...selected, [String(id)]: on };
  }
  function toggleAllSel() {
    const on = !allSel;
    const next: Record<string, boolean> = {};
    if (on) for (const r of list) next[String(r.id)] = true;
    selected = next;
  }

  async function runBatch(action: 'uninvoice' | 'delete') {
    if (!selCount || batchBusy) return;
    if (action === 'uninvoice') {
      if (!(await ctx.confirmBox(`把选中的 ${selCount} 张应收全部标为未开票？对应的开票明细会清空。`, '标为未开票'))) return;
    }
    if (action === 'delete') {
      if (!(await confirmDelete(`批量删除选中的 ${selCount} 张应收？已有回款核销的会自动跳过`))) return;
    }
    batchBusy = true;
    try {
      const r = await ctx.api('/receivables/batch', { method: 'POST', body: { action, ids: selIds } });
      const verb = action === 'uninvoice' ? '已标为未开票' : '已删除';
      const lockTip = r.locked ? `（其中 ${r.locked} 张已结清且已开票，仅管理员可操作）` : '';
      ctx.toast(`${verb} ${r.done} 张${r.skipped ? `，跳过 ${r.skipped} 张${lockTip}` : ''}`);
      selected = {};
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      batchBusy = false;
    }
  }

  /* 批量标为已开票：每张都要带发票文件 */
  let bInvOpen = $state(false);
  let bInvFiles = $state<Record<string, File | null>>({});
  let bInvDate = $state('');
  let bInvSaving = $state(false);
  const bInvRows = $derived(
    list.filter((r: any) => tab0 === 'ar' && selected[String(r.id)] && (Number(r.invoice_remaining) || 0) > 0.004),
  );
  function openBatchInvoice() {
    if (!selCount) return;
    const rows = list.filter((r: any) => selected[String(r.id)] && (Number(r.invoice_remaining) || 0) > 0.004);
    if (!rows.length) {
      ctx.toast('选中的应收都已经全额开票了');
      return;
    }
    bInvFiles = {};
    bInvDate = ctx.today();
    bInvOpen = true;
  }
  async function submitBatchInvoice() {
    if (bInvSaving) return;
    const rows = bInvRows;
    if (!rows.length) return;
    for (const r of rows) {
      if (!bInvFiles[String(r.id)]) {
        ctx.toast(`请给「${r.customer_name} · ${r.title || money(r.amount)}」选择发票文件`, true);
        return;
      }
    }
    bInvSaving = true;
    let done = 0;
    const errs: string[] = [];
    try {
      for (const r of rows) {
        try {
          const fid = await uploadInvoiceFile(bInvFiles[String(r.id)] as File);
          await ctx.api('/receivables/' + r.id + '/invoices', {
            method: 'POST',
            body: {
              invoice_no: '',
              invoice_type: 'general',
              amount: Number(r.invoice_remaining),
              invoice_date: bInvDate || ctx.today(),
              note: '批量标记已开票',
              invoice_file_id: fid,
            },
          });
          done += 1;
        } catch (e: any) {
          errs.push(`${r.customer_name}: ${e.message}`);
        }
      }
      bInvOpen = false;
      selected = {};
      if (errs.length) ctx.toast(`已开票 ${done} 张，${errs.length} 张失败：${errs[0]}`, true);
      else ctx.toast(`已标为已开票 ${done} 张`);
      await load();
    } finally {
      bInvSaving = false;
    }
  }

  /* ---------------- 客户对账单 ---------------- */
  let stOpen = $state(false);
  let stCid = $state('');
  function openStatement() {
    const cs = custList();
    if (!cs.length) {
      ctx.toast('先去「客户档案」建一个客户', true);
      return;
    }
    stCid = cid0 || String(cs[0].id);
    stOpen = true;
  }
  function printStatement() {
    if (!stCid) {
      ctx.toast('请选择客户', true);
      return;
    }
    const p = new URLSearchParams();
    p.set('customer_id', stCid);
    if (owner0) p.set('owner', owner0);
    if (ctx.state.token) p.set('token', ctx.state.token);
    window.open('/api/finance/statement?' + p.toString(), '_blank');
    stOpen = false;
  }

  /* 应收回款里的删除统一二次确认：第一次点「下一步」，第二次点「确认删除」才真正执行 */
  async function confirmDelete(text: string, okText = '确认删除') {
    if (!(await ctx.confirmBox(text, '下一步'))) return false;
    return ctx.confirmBox(`再次确认：${text} 删除后不可恢复。`, okText);
  }

  async function delAr(r: any) {
    const extra = r.locked
      ? (isAdmin ? '管理员删除会同时解除回款核销，发票文件移入回收站' : '已结清且已上传发票，仅管理员可删除')
      : '已核销过的不能删';
    if (!(await confirmDelete(`删除应收「${r.customer_name} ${money(r.amount)}」？${extra}`))) return;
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
    const extra = p.locked ? '（这笔回款冲抵的应收已结清且已上传发票，仅管理员可删除；删除后对应应收会退回未收）' : '；对应应收的已收金额会退回未收';
    if (!(await confirmDelete(`删除这笔回款 ${money(p.amount)}？${extra}`))) return;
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
      ctx.toast('至少勾选一张单据', true);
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
    <Button variant="outline" onclick={openStatement}>客户对账单</Button>
    <Button variant="outline" onclick={importForm}>从合同 / 报价导入应收</Button>
    <Button variant="outline" onclick={exportCsv}>{tab0 === 'inv' ? '导出应收 CSV' : '导出 CSV'}</Button>
    <Button variant="outline" onclick={() => payForm(null)}>+ 记一笔回款</Button>
    <Button onclick={() => arForm(null)}>+ 新增应收</Button>
  </PageHead>

  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !ov}
    <Card><Empty title="正在加载应收台账…" /></Card>
  {:else if ov}
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Stat label="应收总额" value={money(ov.total)} sub={`共 ${ov.count} 笔 · 未回款 ${ov.open} 笔 · 已开票 ${ov.invoicedCount || 0} 笔${ov.partialInvoicedCount ? ` · 部分开票 ${ov.partialInvoicedCount} 笔` : ''}`} tone="primary" />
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
            { value: 'inv', label: '开票统计' },
          ]}
          onchange={(v) => {
            selected = {};
            go({ tab: v || 'ar', st: '', inv: '' });
          }}
        />
        <form class="flex flex-1 flex-wrap items-center gap-2" onsubmit={submitFilter}>
          {#if tab0 !== 'inv'}
            <div class="relative min-w-[150px] flex-1">
              <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
              <Input class="pl-8" bind:value={kw} placeholder={tab0 === 'ar' ? '客户 / 单号 / 摘要 / 发票号' : '客户 / 凭证号 / 备注'} />
            </div>
            <Select class="w-[150px]" bind:value={cid}>
              <option value="">全部客户</option>
              {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
            </Select>
          {/if}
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
              <option value="partial">部分开票</option>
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

      {#if tab0 === 'ar' && selCount > 0}
        <div class="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-4 py-2 text-[12px]">
          <span class="mr-1 font-medium text-foreground">已选 {selCount} 张</span>
          <Button size="sm" variant="outline" disabled={batchBusy} onclick={openBatchInvoice}>标为已开票</Button>
          <Button size="sm" variant="outline" disabled={batchBusy} onclick={() => runBatch('uninvoice')}>标为未开票</Button>
          <Button size="sm" variant="outline" class="text-destructive" disabled={batchBusy} onclick={() => runBatch('delete')}>批量删除</Button>
          <button type="button" class="ml-1 text-[12px] text-muted-foreground hover:underline" onclick={() => (selected = {})}>取消选择</button>
        </div>
      {/if}

      {#if tab0 === 'ar'}
        {#if !list.length}
          <div class="p-4">
            <Empty title="还没有应收记录" desc="销售合同改成「交货中」或「已完成」，或报价单改成「已确认」后，点「从合同 / 报价导入应收」把金额一次带过来；也可以手工新增" icon />
          </div>
        {:else}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={cn(thCls, 'w-8')}>
                    <input class={cbCls} type="checkbox" checked={allSel} onchange={toggleAllSel} title="全选当前列表" />
                  </th>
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
                    <td class={cn(tdCls, 'w-8')}>
                      <input
                        class={cbCls}
                        type="checkbox"
                        checked={!!selected[String(r.id)]}
                        onchange={(e) => toggleSel(r.id, (e.currentTarget as HTMLInputElement).checked)}
                      />
                    </td>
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
                      <div class="flex flex-col items-start gap-1">
                        <button type="button" class="cursor-pointer" title="点击登记 / 查看开票明细" onclick={() => openInvoice(r)}>
                          {#if r.invoice_status === 'full'}
                            <Badge variant="success" dot>已开票</Badge>
                          {:else if r.invoice_status === 'partial'}
                            <Badge variant="warning" dot>部分开票</Badge>
                          {:else}
                            <Badge variant="secondary" dot>未开票</Badge>
                          {/if}
                        </button>
                        {#if r.invoice_total > 0}
                          <span class="whitespace-nowrap text-[11px] text-muted-foreground">
                            已开 {money(r.invoice_total)}{#if r.invoice_count > 1} · {r.invoice_count} 张{/if}{#if r.invoice_status === 'partial'} · 余 {money(r.invoice_remaining)}{/if}
                          </span>
                        {/if}
                        {#if r.invoice_nos}
                          <span class="max-w-[140px] truncate text-[11px] text-muted-foreground" title={r.invoice_nos}>{r.invoice_nos}</span>
                        {/if}
                      </div>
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
                        <button type="button" class="text-foreground/75 hover:underline" onclick={() => openInvoice(r)}>开票</button>
                        <button type="button" class="text-foreground/75 hover:underline" onclick={() => arForm(r)}>编辑</button>
                        <button
                          type="button"
                          class={r.locked && !isAdmin ? 'cursor-not-allowed text-muted-foreground/50' : 'text-destructive hover:underline'}
                          disabled={r.locked && !isAdmin}
                          title={r.locked && !isAdmin ? '已结清且已上传发票，仅管理员可删除' : undefined}
                          onclick={() => delAr(r)}>删除</button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {:else if tab0 === 'pay'}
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
                        <button
                          type="button"
                          class={p.locked && !isAdmin ? 'cursor-not-allowed text-muted-foreground/50' : 'text-destructive hover:underline'}
                          disabled={p.locked && !isAdmin}
                          title={p.locked && !isAdmin ? '这笔回款冲抵的应收已结清且已上传发票，仅管理员可删除' : undefined}
                          onclick={() => delPay(p)}>删除</button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {:else}
        {#if invStats}
          <div class="grid grid-cols-2 gap-3 border-b border-border p-4 lg:grid-cols-4">
            <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5">
              <div class="text-[11.5px] text-muted-foreground">已开票总额</div>
              <div class="mt-1 text-[18px] font-semibold tabular-nums text-success">{money(invStats.invoiced_total)}</div>
              <div class="mt-0.5 text-[11.5px] text-muted-foreground">共 {invStats.invoice_count} 张发票</div>
            </div>
            <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5">
              <div class="text-[11.5px] text-muted-foreground">未开票余额</div>
              <div class="mt-1 text-[18px] font-semibold tabular-nums text-warning">{money(invStats.uninvoiced_amount)}</div>
              <div class="mt-0.5 text-[11.5px] text-muted-foreground">未开 {invStats.uninvoiced_count} 笔 · 部分开票 {invStats.partial_count} 笔</div>
            </div>
            <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5">
              <div class="text-[11.5px] text-muted-foreground">本月开票</div>
              <div class="mt-1 text-[18px] font-semibold tabular-nums text-primary">{money(invStats.month_invoiced)}</div>
              <div class="mt-0.5 text-[11.5px] text-muted-foreground">本月 {invStats.month_invoice_count} 张</div>
            </div>
            <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5">
              <div class="text-[11.5px] text-muted-foreground">应收总额</div>
              <div class="mt-1 text-[18px] font-semibold tabular-nums text-foreground">{money(invStats.total_receivable)}</div>
              <div class="mt-0.5 text-[11.5px] text-muted-foreground">已全额开票 {invStats.invoiced_count} 笔</div>
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={thCls}>月份</th>
                  <th class={thRightCls}>开票金额</th>
                  <th class={thRightCls}>开票张数</th>
                </tr>
              </thead>
              <tbody>
                {#each [...invStats.months].reverse() as m (m.month)}
                  <tr class={rowCls}>
                    <td class={cn(tdCls, 'font-mono text-[12px]')}>{m.month}</td>
                    <td class={cn(tdRightCls, 'font-semibold')}>{m.invoice_amount ? money(m.invoice_amount) : '—'}</td>
                    <td class={cn(tdRightCls, 'text-muted-foreground')}>{m.invoice_count || '—'}</td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
          <div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground">按开票日期统计近 12 个月；未开票余额 = 应收金额 − 已开票合计</div>
        {:else}
          <div class="p-4"><Empty title="正在加载开票统计…" /></div>
        {/if}
      {/if}
      {#if tab0 !== 'inv' && list.length}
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
          <Select id="ar-cust" class="w-full" disabled={!!arEditing} bind:value={ar.customer_id}>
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
        {#if !arEditing}
          <div class={cn(fieldCls, 'sm:col-span-2')}>
            <Label for="ar-invoiced">是否已开发票</Label>
            <label class="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-3 text-[13px] text-foreground">
              <input id="ar-invoiced" class={cbCls} type="checkbox" bind:checked={ar.invoiced} />
              <span>{ar.invoiced ? '已开发票' : '未开发票'}</span>
            </label>
          </div>
          {#if ar.invoiced}
            <div class="grid grid-cols-1 gap-3 rounded-lg border border-border bg-muted/30 p-3 sm:col-span-2 sm:grid-cols-3">
              <div class={fieldCls}>
                <Label for="ar-inv">发票号</Label>
                <Input id="ar-inv" placeholder="选填" bind:value={ar.invoice_no} />
              </div>
              <div class={fieldCls}>
                <Label for="ar-inv-type">发票类型</Label>
                <Select id="ar-inv-type" class="w-full" bind:value={ar.invoice_type}>
                  {#each INV_TYPES as [k, l] (k)}<option value={k}>{l}</option>{/each}
                </Select>
              </div>
              <div class={fieldCls}>
                <Label for="ar-inv-date">开票日期</Label>
                <Input id="ar-inv-date" type="date" bind:value={ar.invoice_date} />
              </div>
              <div class={cn(fieldCls, 'sm:col-span-3')}>
                <Label for="ar-inv-file">发票文件 <span class="text-destructive">*</span></Label>
                <input
                  id="ar-inv-file"
                  type="file"
                  accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp"
                  class="block w-full cursor-pointer rounded-md border border-input bg-card px-2.5 py-1.5 text-[12px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-[11.5px]"
                  onchange={(e) => {
                    arInvFile = (e.currentTarget as HTMLInputElement).files?.[0] || null;
                  }}
                />
                <p class="text-[11.5px] text-muted-foreground">设置成已开发票必须上传发票文件（PDF 或图片），按整张应收金额登记一条开票明细。</p>
                {#if arInvFile}<p class="text-[11.5px] text-success">已选择：{arInvFile.name}</p>{/if}
              </div>
            </div>
          {/if}
        {:else}
          <div class={cn(fieldCls, 'sm:col-span-2')}>
            <p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">
              开票登记可以直接在下方添加发票；每登记一张发票都需要上传对应的发票文件。
            </p>
          </div>
        {/if}
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="ar-title">摘要</Label>
          <Input id="ar-title" placeholder="如：XX 项目合同款 / 尾款" bind:value={ar.title} />
        </div>
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <Label for="ar-note">备注</Label>
          <Input id="ar-note" bind:value={ar.note} />
        </div>
      </div>

      {#if arEditing}
        <div class="mt-3.5 rounded-lg border border-border p-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <b class="text-[12.5px] text-foreground">开票登记</b>
            {#if arInvRec}
              <div class="flex flex-wrap items-center gap-2 text-[11.5px] text-muted-foreground">
                <span>已开票 <b class="tabular-nums text-success">{money(arInvRec.invoice_total)}</b></span>
                <span>未开票余额 <b class="tabular-nums text-warning">{money(arInvRec.invoice_remaining)}</b></span>
                {#if arInvRec.invoice_status === 'full'}
                  <Badge variant="success" dot>已开票</Badge>
                {:else if arInvRec.invoice_status === 'partial'}
                  <Badge variant="warning" dot>部分开票</Badge>
                {:else}
                  <Badge variant="secondary" dot>未开票</Badge>
                {/if}
              </div>
            {/if}
          </div>
          <input bind:this={arAttachInput} type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" hidden onchange={onArAttachPick} />
          {#if arInvLoading}
            <p class="mt-2 text-[12px] text-muted-foreground">正在加载开票记录…</p>
          {:else if arInvRec}
            {#if arInvRec.invoices && arInvRec.invoices.length}
              <div class="mt-2.5 overflow-x-auto rounded-lg border border-border">
                <table class={tableCls}>
                  <thead>
                    <tr>
                      <th class={thCls}>开票日期</th>
                      <th class={thCls}>发票号</th>
                      <th class={thCls}>类型</th>
                      <th class={thRightCls}>金额</th>
                      <th class={thCls}>发票文件</th>
                      <th class={thRightCls}>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {#each arInvRec.invoices as x (x.id)}
                      <tr>
                        <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums')}>{x.invoice_date}</td>
                        <td class={cn(tdCls, 'font-mono text-[12px]')}>{x.invoice_no || '—'}</td>
                        <td class={tdCls}>{x.invoice_type_label}</td>
                        <td class={cn(tdRightCls, 'font-semibold')}>{money(x.amount)}</td>
                        <td class={tdCls}>
                          {#if x.file_id}
                            <a class="text-[12px] text-primary hover:underline" href={fileUrl(x.file_id)} target="_blank" rel="noopener">{x.file_name || '查看'}</a>
                          {:else}
                            <button type="button" class="text-[12px] text-warning hover:underline" onclick={() => pickArAttach(x.id)}>上传文件</button>
                          {/if}
                        </td>
                        <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                          <button
                            type="button"
                            class={arInvRec.locked && !isAdmin ? 'cursor-not-allowed text-[12px] text-muted-foreground/50' : 'text-[12px] text-destructive hover:underline'}
                            disabled={arInvRec.locked && !isAdmin}
                            title={arInvRec.locked && !isAdmin ? '已结清且已上传发票，仅管理员可删除' : undefined}
                            onclick={() => arDelInvoice(x)}>删除</button>
                        </td>
                      </tr>
                    {/each}
                  </tbody>
                </table>
              </div>
            {:else}
              <p class="mt-2 rounded-lg bg-muted/50 px-3 py-2 text-[12px] text-muted-foreground">还没有开票记录，在下面登记第一张发票。</p>
            {/if}
            {#if arInvRec.invoice_remaining > 0.004}
              <div class="mt-3 rounded-lg border border-border p-3">
                <b class="text-[12px] text-foreground">登记一张发票</b>
                <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                  <div class={fieldCls}>
                    <Label for="ar-iv-no">发票号</Label>
                    <Input id="ar-iv-no" placeholder="选填" bind:value={arInvForm.invoice_no} />
                  </div>
                  <div class={fieldCls}>
                    <Label for="ar-iv-type">发票类型</Label>
                    <Select id="ar-iv-type" class="w-full" bind:value={arInvForm.invoice_type}>
                      {#each INV_TYPES as [k, l] (k)}<option value={k}>{l}</option>{/each}
                    </Select>
                  </div>
                  <div class={fieldCls}>
                    <Label for="ar-iv-amount">开票金额</Label>
                    <Input id="ar-iv-amount" type="number" min="0" step="0.01" bind:value={arInvForm.amount} />
                  </div>
                  <div class={fieldCls}>
                    <Label for="ar-iv-date">开票日期</Label>
                    <Input id="ar-iv-date" type="date" bind:value={arInvForm.invoice_date} />
                  </div>
                  <div class={fieldCls}>
                    <Label for="ar-iv-note">备注</Label>
                    <Input id="ar-iv-note" placeholder="选填" bind:value={arInvForm.note} />
                  </div>
                </div>
                <div class="mt-2.5 flex flex-wrap items-end justify-between gap-2.5">
                  <div class={cn(fieldCls, 'min-w-[220px] flex-1')}>
                    <Label for="ar-iv-file">发票文件 <span class="text-destructive">*</span></Label>
                    <input
                      id="ar-iv-file"
                      type="file"
                      accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp"
                      class="block w-full cursor-pointer rounded-md border border-input bg-card px-2.5 py-1.5 text-[12px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-[11.5px]"
                      onchange={(e) => {
                        arInlineFile = (e.currentTarget as HTMLInputElement).files?.[0] || null;
                      }}
                    />
                    {#if arInlineFile}<p class="text-[11.5px] text-success">已选择：{arInlineFile.name}</p>{/if}
                  </div>
                  <Button size="sm" disabled={arInvSaving} onclick={arAddInvoice}>{arInvSaving ? '登记中…' : '添加发票'}</Button>
                </div>
              </div>
            {:else}
              <p class="mt-2.5 text-[11.5px] text-success">这张应收已全额开票。</p>
            {/if}
          {/if}
        </div>
      {/if}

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

  {#if invOpen && invRec}
    <Dialog title={`开票登记 · ${invRec.customer_name || ''}`} wide onclose={() => (invOpen = false)}>
      <div class="mb-3 grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/40 p-3 text-[12.5px] sm:grid-cols-4">
        <div><div class="text-[11.5px] text-muted-foreground">应收金额</div><b class="tabular-nums">{money(invRec.amount)}</b></div>
        <div><div class="text-[11.5px] text-muted-foreground">已开票</div><b class="tabular-nums text-success">{money(invRec.invoice_total)}</b></div>
        <div><div class="text-[11.5px] text-muted-foreground">未开票余额</div><b class="tabular-nums text-warning">{money(invRec.invoice_remaining)}</b></div>
        <div>
          <div class="text-[11.5px] text-muted-foreground">开票状态</div>
          {#if invRec.invoice_status === 'full'}
            <Badge variant="success" dot>已开票</Badge>
          {:else if invRec.invoice_status === 'partial'}
            <Badge variant="warning" dot>部分开票</Badge>
          {:else}
            <Badge variant="secondary" dot>未开票</Badge>
          {/if}
        </div>
      </div>
      {#if invRec.title || invRec.doc_no}
        <p class="mb-3 text-[11.5px] text-muted-foreground">对应应收：{invRec.doc_no ? invRec.doc_no + ' · ' : ''}{invRec.title || '—'}</p>
      {/if}
      <input bind:this={invAttachInput} type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" hidden onchange={onInvAttachPick} />
      {#if invRec.invoices && invRec.invoices.length}
        <div class="overflow-x-auto rounded-lg border border-border">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>开票日期</th>
                <th class={thCls}>发票号</th>
                <th class={thCls}>类型</th>
                <th class={thRightCls}>金额</th>
                <th class={thCls}>发票文件</th>
                <th class={thCls}>备注</th>
                <th class={thRightCls}>操作</th>
              </tr>
            </thead>
            <tbody>
              {#each invRec.invoices as x (x.id)}
                <tr>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums')}>{x.invoice_date}</td>
                  <td class={cn(tdCls, 'font-mono text-[12px]')}>{x.invoice_no || '—'}</td>
                  <td class={tdCls}>{x.invoice_type_label}</td>
                  <td class={cn(tdRightCls, 'font-semibold')}>{money(x.amount)}</td>
                  <td class={tdCls}>
                    {#if x.file_id}
                      <a class="inline-block max-w-[150px] truncate align-middle text-[12px] text-primary hover:underline" href={fileUrl(x.file_id)} target="_blank" rel="noopener" title={x.file_name}>{x.file_name || '查看'}</a>
                      <a class="ml-2 inline-block align-middle text-[11.5px] text-muted-foreground hover:underline" href={`/api/files/${x.file_id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</a>
                    {:else}
                      <button type="button" class="text-[12px] text-warning hover:underline" onclick={() => pickInvAttach(x.id)}>上传文件</button>
                    {/if}
                  </td>
                  <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{x.note || '—'}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                    <button
                      type="button"
                      class={invRec.locked && !isAdmin ? 'cursor-not-allowed text-[12px] text-muted-foreground/50' : 'text-[12px] text-destructive hover:underline'}
                      disabled={invRec.locked && !isAdmin}
                      title={invRec.locked && !isAdmin ? '已结清且已上传发票，仅管理员可删除' : undefined}
                      onclick={() => delInvoice(x)}>删除</button>
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {:else}
        <p class="rounded-lg bg-muted/50 px-3 py-2.5 text-[12px] text-muted-foreground">还没有开票记录，在下面登记第一张发票。</p>
      {/if}
      {#if invRec.invoice_remaining > 0.004}
        <div class="mt-3.5 rounded-lg border border-border p-3">
          <b class="text-[12.5px] text-foreground">登记一张发票</b>
          <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
            <div class={fieldCls}>
              <Label for="iv-no">发票号</Label>
              <Input id="iv-no" placeholder="选填" bind:value={invForm.invoice_no} />
            </div>
            <div class={fieldCls}>
              <Label for="iv-type">发票类型</Label>
              <Select id="iv-type" class="w-full" bind:value={invForm.invoice_type}>
                {#each INV_TYPES as [k, l] (k)}<option value={k}>{l}</option>{/each}
              </Select>
            </div>
            <div class={fieldCls}>
              <Label for="iv-amount">开票金额</Label>
              <Input id="iv-amount" type="number" min="0" step="0.01" bind:value={invForm.amount} />
            </div>
            <div class={fieldCls}>
              <Label for="iv-date">开票日期</Label>
              <Input id="iv-date" type="date" bind:value={invForm.invoice_date} />
            </div>
            <div class={fieldCls}>
              <Label for="iv-note">备注</Label>
              <Input id="iv-note" placeholder="选填" bind:value={invForm.note} />
            </div>
          </div>
          <div class="mt-2.5 flex flex-wrap items-end justify-between gap-2.5">
            <div class={cn(fieldCls, 'min-w-[220px] flex-1')}>
              <Label for="iv-file">发票文件 <span class="text-destructive">*</span></Label>
              <input
                bind:this={invFileInput}
                id="iv-file"
                type="file"
                accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp"
                class="block w-full cursor-pointer rounded-md border border-input bg-card px-2.5 py-1.5 text-[12px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-[11.5px]"
                onchange={onInvFilePick}
              />
              <p class="text-[11.5px] text-muted-foreground">设置已开发票需要上传发票文件（PDF 或图片）</p>
              {#if invFile}<p class="text-[11.5px] text-success">已选择：{invFile.name}</p>{/if}
            </div>
            <Button size="sm" disabled={invSaving} onclick={addInvoice}>{invSaving ? '登记中…' : '添加发票'}</Button>
          </div>
        </div>
      {:else}
        <p class="mt-3 text-[11.5px] text-success">这张应收已全额开票。</p>
      {/if}
      {#snippet footer()}
        <Button variant="outline" onclick={() => (invOpen = false)}>关闭</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if bInvOpen}
    <Dialog title={`批量标为已开票（${bInvRows.length} 张）`} wide onclose={() => (bInvOpen = false)}>
      <p class="mb-3 rounded-lg bg-muted/60 px-3 py-2 text-[12px] leading-relaxed text-muted-foreground">
        设置成已开发票需要为每张应收上传对应的发票文件（PDF 或图片）。发票类型默认普票、发票号可留空，开票日期统一按下方的日期登记。
      </p>
      <div class={fieldCls}>
        <Label for="biv-date">开票日期</Label>
        <Input id="biv-date" type="date" bind:value={bInvDate} />
      </div>
      {#if bInvRows.length}
        <div class="mt-3 overflow-x-auto rounded-lg border border-border">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>客户</th>
                <th class={thCls}>摘要</th>
                <th class={thRightCls}>本次开票金额</th>
                <th class={thCls}>发票文件 <span class="text-destructive">*</span></th>
              </tr>
            </thead>
            <tbody>
              {#each bInvRows as r (r.id)}
                <tr>
                  <td class={tdCls}>{r.customer_name || '—'}</td>
                  <td class={cn(tdCls, 'text-foreground/85')}>{r.title || '—'}</td>
                  <td class={tdRightCls}>{money(r.invoice_remaining)}</td>
                  <td class={tdCls}>
                    <input
                      id={`biv-file-${r.id}`}
                      type="file"
                      accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp"
                      class="block w-full min-w-[200px] cursor-pointer rounded-md border border-input bg-card px-2 py-1.5 text-[11.5px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-0.5 file:text-[11px]"
                      onchange={(e) => {
                        const f = (e.currentTarget as HTMLInputElement).files?.[0] || null;
                        bInvFiles = { ...bInvFiles, [String(r.id)]: f };
                      }}
                    />
                    {#if bInvFiles[String(r.id)]}<span class="text-[11px] text-success">已选择：{bInvFiles[String(r.id)]?.name}</span>{/if}
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {:else}
        <p class="mt-3 text-[12px] text-muted-foreground">选中的应收都已经全额开票了。</p>
      {/if}
      {#snippet footer()}
        <Button variant="outline" onclick={() => (bInvOpen = false)}>取消</Button>
        <Button disabled={bInvSaving || !bInvRows.length} onclick={submitBatchInvoice}>{bInvSaving ? '登记中…' : '确认开票'}</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if stOpen}
    <Dialog title="客户对账单" onclose={() => (stOpen = false)}>
      <div class={fieldCls}>
        <Label for="st-cust">选择客户</Label>
        <Select id="st-cust" class="w-full" bind:value={stCid}>
          {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
        </Select>
      </div>
      <p class="mt-3 rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">
        在新窗口生成可打印的对账单，含应收明细、开票明细、回款记录和合计，可直接打印或另存为 PDF。
      </p>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (stOpen = false)}>取消</Button>
        <Button onclick={printStatement}>生成并打开</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if payOpen}
    <Dialog title={payEditing ? '编辑回款' : '记一笔回款'} wide onclose={() => (payOpen = false)}>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class={fieldCls}>
          <Label for="pm-cust">客户 <span class="text-destructive">*</span></Label>
          <Select id="pm-cust" class="w-full" disabled={!!payEditing} value={pm.customer_id} onchange={onPayCustomer}>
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
          <Select id="pm-method" class="w-full" bind:value={pm.method}>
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
    <Dialog title="从合同 / 报价单生成应收" wide onclose={() => (impOpen = false)}>
      {#if cands.length}
        <p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">
          这里列出<b class="text-foreground">交货中 / 已完成</b>的销售合同，以及<b class="text-foreground">已确认</b>且还没生成销售合同的报价单；已经生成过应收的、已生成销售合同的报价单、已取消和金额为 0 的都不列。生成后金额取单据金额，约定回款日留空，之后可以在台账里逐张补。
        </p>
        <div class="mt-2.5 max-h-[52vh] overflow-auto rounded-lg border border-border">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={cn(thCls, 'w-10 text-center')}>
                  <input class={cbCls} type="checkbox" checked={allChecked} onchange={toggleAll} />
                </th>
                <th class={thCls}>单据</th>
                <th class={thCls}>类型 / 状态</th>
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
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px]')}>{ctx.typeLabel(d.type)} · {ctx.statusLabel(d.type, d.status)}</td>
                  <td class={tdCls}>{d.customer_name || '—'}</td>
                  <td class={tdRightCls}>{money(d.amount)}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{d.doc_date}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {:else}
        <Empty title="没有可导入的单据" desc="销售合同要么还没到交货中 / 已完成，要么已经生成过应收；已确认的报价单如果已经生成销售合同，会统一走销售合同，不在这里重复列出。" icon />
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
