<script lang="ts">
  /* 应收 · 回款 · Svelte 5 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');

  const tab0 = untrack(() => (params.get('tab') === 'pay' ? 'pay' : 'ar'));
  const kw0 = untrack(() => params.get('q') || '');
  const st0 = untrack(() => params.get('st') || '');
  const cid0 = untrack(() => params.get('customer_id') || '');
  const owner0 = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));

  const METHODS: [string, string][] = [
    ['bank', '银行转账'], ['cash', '现金'], ['acceptance', '承兑汇票'],
    ['wechat', '微信'], ['alipay', '支付宝'], ['check', '支票'], ['other', '其他'],
  ];
  function methodLabel(k: string) {
    const m = METHODS.find((x) => x[0] === k);
    return m ? m[1] : '其他';
  }

  let kw = $state(kw0);
  let cid = $state(cid0);
  let st = $state(st0);
  let owner = $state(owner0);

  let ov = $state<any>(null);
  let list = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  function money(n: any) { return '￥' + ctx.fmt(n); }
  function round2(n: any) { return Math.round((Number(n) || 0) * 100) / 100; }

  function custDisp(c: any) {
    if (!isAdmin || !c.owner_name) return c.name;
    return `${c.name}（${c.owner_name}）`;
  }
  const custList = (): any[] => (ctx.state.customers || []).slice().sort((a: any, b: any) => String(a.name).localeCompare(String(b.name), 'zh-CN'));

  function overdueDays(r: any) {
    return Math.max(1, Math.round((new Date(ctx.today() + 'T00:00:00').getTime() - new Date(r.due_date + 'T00:00:00').getTime()) / 86400000));
  }

  async function load() {
    loading = true; error = '';
    try {
      const base = new URLSearchParams();
      if (owner0) base.set('owner', owner0);
      const fl = new URLSearchParams(base);
      if (kw0) fl.set('q', kw0);
      if (cid0) fl.set('customer_id', cid0);
      if (tab0 === 'ar' && st0) fl.set('st', st0);
      const [o, l] = await Promise.all([
        ctx.api('/finance/overview' + (base.toString() ? '?' + base.toString() : '')),
        ctx.api((tab0 === 'ar' ? '/receivables?' : '/payments?') + fl.toString()),
      ]);
      ov = o; list = l;
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  function go(patch: Record<string, any> = {}) {
    const next = new URLSearchParams();
    const keep: Record<string, string> = { tab: tab0, q: kw0, st: st0, customer_id: cid0, owner: owner0 };
    for (const [k, v] of Object.entries(keep)) if (v) next.set(k, v);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, String(v));
      else next.delete(k);
    }
    ctx.nav('#/finance?' + next.toString());
  }

  function submitFilter(e: Event) {
    e.preventDefault();
    go({ q: kw.trim(), customer_id: cid, st, owner });
  }

  function exportCsv() {
    const p = new URLSearchParams();
    p.set('kind', tab0 === 'ar' ? 'receivables' : 'payments');
    if (owner0) p.set('owner', owner0);
    if (ctx.state.token) p.set('token', ctx.state.token);
    const a = document.createElement('a');
    a.href = '/api/finance/export?' + p.toString();
    a.download = '';
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------------- 应收表单 ---------------- */
  let arOpen = $state(false);
  let arEditing = $state<any>(null);
  let ar = $state({ customer_id: '', amount: '', due_date: '', invoice_no: '', title: '', note: '' });
  let arSaving = $state(false);

  function arForm(row: any) {
    arEditing = row || null;
    ar = {
      customer_id: row ? String(row.customer_id) : '',
      amount: row ? String(row.amount) : '',
      due_date: row ? String(row.due_date || '') : '',
      invoice_no: row ? String(row.invoice_no || '') : '',
      title: row ? String(row.title || '') : '',
      note: row ? String(row.note || '') : '',
    };
    arOpen = true;
  }

  async function saveAr() {
    const amount = Number(ar.amount);
    if (!(amount > 0)) { ctx.toast('应收金额要大于 0', true); return; }
    const body: any = { amount, due_date: ar.due_date, invoice_no: ar.invoice_no, title: ar.title, note: ar.note };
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
    if (!(ctx.state.customers || []).length) { ctx.toast('先去「客户档案」建一个客户', true); return; }
    let row: any = null;
    if (preset && preset.id) {
      try { row = await ctx.api('/payments/' + preset.id); } catch (e: any) { ctx.toast(e.message, true); return; }
    }
    payEditing = row;
    const customerId = row ? row.customer_id : (preset && preset.customer_id) || '';
    pm = {
      customer_id: customerId ? String(customerId) : '',
      pay_date: String((row ? row.pay_date : ctx.today()) || ''),
      amount: String(row ? row.amount : ((preset && preset.amount) || '')),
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

  const customerIdNow = $derived(Number(payEditing ? (payEditing && payEditing.customer_id) : pm.customer_id) || 0);

  async function loadPool() {
    if (!customerIdNow) { pmPool = []; return; }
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
    if (!cidNow) { ctx.toast('请选择客户', true); return; }
    const amount = Number(pm.amount);
    if (!(amount > 0)) { ctx.toast('回款金额要大于 0', true); return; }
    if (!pm.pay_date) { ctx.toast('回款日期不能为空', true); return; }
    let allocs: any[] = [];
    if (pmMode === 'manual') {
      allocs = Object.entries(picked)
        .filter(([, v]) => Number(v) > 0.004)
        .map(([id, v]) => ({ receivable_id: Number(id), amount: Number(v) }));
      if (allocTotal() > amount + 0.004) { ctx.toast('冲抵合计超过了回款金额', true); return; }
    }
    const body: any = {
      customer_id: cidNow, pay_date: pm.pay_date, amount,
      method: pm.method, account: pm.account, ref_no: pm.ref_no, note: pm.note,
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
    if (!ids.length) { ctx.toast('至少勾选一张合同', true); return; }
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
</script>

<PageHead
  title="应收 · 回款"
  desc={`${isAdmin ? (owner0 ? '管理员查看指定成员的应收与回款' : '全部成员应收汇总，可切换成员查看') : '只统计你名下客户的应收与回款'} · 未收金额一律由回款核销自动算出`}
>
  {#snippet actions()}
    <button class="btn" onclick={importForm}>从合同导入应收</button>
    <button class="btn" onclick={exportCsv}>导出 CSV</button>
    <button class="btn" onclick={() => payForm(null)}>+ 记一笔回款</button>
    <button class="btn primary" onclick={() => arForm(null)}>+ 新增应收</button>
  {/snippet}
</PageHead>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading && !ov}
  <div class="card"><div class="empty" style="padding:24px">正在加载应收台账…</div></div>
{:else if ov}
  <div class="stat-grid">
    <div class="stat"><div class="k">应收总额</div><div class="v">{money(ov.total)}</div><div class="s">共 {ov.count} 笔 · 未回款 {ov.open} 笔</div><div class="bar"></div></div>
    <div class="stat"><div class="k">已回款</div><div class="v">{money(ov.received)}</div><div class="s">本月回款 {money(ov.monthReceived)}</div><div class="bar"></div></div>
    <div class="stat alt"><div class="k">未回款</div><div class="v">{money(ov.outstanding)}</div><div class="s">部分回款 {ov.partial} 笔 · 已结清 {ov.paid} 笔</div><div class="bar"></div></div>
    <div class="stat"><div class="k">逾期未收</div><div class="v">{money(ov.overdueAmount)}</div><div class="s">{ov.overdueCount} 笔逾期 · 预收余额 {money(ov.prepaid)}</div><div class="bar"></div></div>
  </div>

  <div class="card">
    <div class="toolbar" style="flex-wrap:wrap">
      <div class="seg">
        <button class="seg-btn" class:on={tab0 === 'ar'} onclick={() => go({ tab: 'ar', st: '' })}>应收台账</button>
        <button class="seg-btn" class:on={tab0 === 'pay'} onclick={() => go({ tab: 'pay', st: '' })}>回款记录</button>
      </div>
      <form style="display:flex;gap:8px;flex-wrap:wrap;align-items:center" onsubmit={submitFilter}>
        <div class="search">
          <input class="input" bind:value={kw} placeholder={tab0 === 'ar' ? '客户 / 单号 / 摘要' : '客户 / 凭证号 / 备注'} />
        </div>
        <select class="input" style="width:170px" bind:value={cid}>
          <option value="">全部客户</option>
          {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
        </select>
        {#if tab0 === 'ar'}
          <select class="input" style="width:120px" bind:value={st}>
            <option value="">全部状态</option>
            <option value="unpaid">未结清</option>
            <option value="overdue">已逾期</option>
            <option value="paid">已结清</option>
          </select>
        {/if}
        {#if isAdmin}
          <select class="input" name="owner" style="width:140px" bind:value={owner}>
            <option value="">全部成员</option>
            {#each ctx.state.owners as o (o.id)}
              <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
            {/each}
          </select>
        {/if}
        <button class="btn">筛选</button>
      </form>
    </div>

    <table class="tb">
      {#if tab0 === 'ar'}
        <thead>
          <tr>
            <th>客户</th><th>摘要 / 关联单据</th><th class="right">应收</th><th class="right">已回款</th>
            <th class="right">未收</th><th>约定回款日</th><th>状态</th><th class="right">操作</th>
          </tr>
        </thead>
        <tbody>
          {#each list as r (r.id)}
            <tr>
              <td>
                <b>{r.customer_name || '—'}</b>
                {#if isAdmin && r.owner_name}<div class="tiny">{r.owner_name}</div>{/if}
              </td>
              <td>
                {#if r.doc_no}
                  <a href={`#/doc?id=${r.document_id}`} class="mono">{r.doc_no}</a>{r.title && r.title !== r.doc_no ? ' · ' + r.title : ''}
                {:else}
                  {r.title || '—'}
                {/if}
                {#if r.invoice_no}<div class="tiny">发票 {r.invoice_no}</div>{/if}
                {#if r.note}<div class="tiny">{r.note}</div>{/if}
              </td>
              <td class="right">{money(r.amount)}</td>
              <td class="right">{#if r.received}{money(r.received)}{:else}<span class="tiny">—</span>{/if}</td>
              <td class="right"><b>{money(r.outstanding)}</b></td>
              <td class="tiny">
                {#if r.due_date}
                  <span style={r.overdue ? 'color:#c0392b;font-weight:600' : ''}>{r.due_date}</span>
                {:else}
                  <span class="tiny">未约定</span>
                {/if}
              </td>
              <td>
                {#if r.status === 'paid'}
                  <span class="badge signed">已结清</span>
                {:else if r.overdue}
                  <span class="badge canceled">逾期 {overdueDays(r)} 天</span>
                {:else if r.status === 'partial'}
                  <span class="badge delivering">部分回款</span>
                {:else}
                  <span class="badge draft">未回款</span>
                {/if}
              </td>
              <td class="tiny nowrap right">
                {#if r.status !== 'paid'}
                  <a href="#" onclick={(e) => { e.preventDefault(); payForm({ customer_id: r.customer_id, receivable_id: r.id, amount: r.outstanding }); }}>记回款</a>
                {/if}
                <a href="#" style="margin-left:8px" onclick={(e) => { e.preventDefault(); arForm(r); }}>编辑</a>
                <a href="#" style="color:#c0392b;margin-left:8px" onclick={(e) => { e.preventDefault(); delAr(r); }}>删除</a>
              </td>
            </tr>
          {:else}
            <tr>
              <td colspan="8">
                <div class="empty">
                  <b>还没有应收记录</b>合同改成「交货中」或「已完成」后，点「从合同导入应收」把金额一次带过来，也可以手工新增
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      {:else}
        <thead>
          <tr>
            <th>回款日期</th><th>客户</th><th class="right">金额</th><th>方式</th><th>冲抵</th>
            <th>凭证号 / 账户</th><th>备注</th><th class="right">操作</th>
          </tr>
        </thead>
        <tbody>
          {#each list as p (p.id)}
            <tr>
              <td class="mono">{p.pay_date}</td>
              <td>
                <b>{p.customer_name || '—'}</b>
                {#if isAdmin && p.owner_name}<div class="tiny">{p.owner_name}</div>{/if}
              </td>
              <td class="right"><b>{money(p.amount)}</b></td>
              <td>{p.method_label || methodLabel(p.method)}</td>
              <td class="tiny">
                {#if p.alloc_count}冲抵 {p.alloc_count} 张应收{:else}<span style="color:#b26a00">未冲账 · 预收</span>{/if}
              </td>
              <td class="tiny">{p.ref_no || '—'}{#if p.account}<div>{p.account}</div>{/if}</td>
              <td class="tiny">{p.note || ''}</td>
              <td class="tiny nowrap right">
                <a href="#" onclick={(e) => { e.preventDefault(); editPay(p.id); }}>编辑</a>
                <a href="#" style="color:#c0392b;margin-left:8px" onclick={(e) => { e.preventDefault(); delPay(p); }}>删除</a>
              </td>
            </tr>
          {:else}
            <tr>
              <td colspan="8">
                <div class="empty"><b>还没有回款记录</b>收到客户货款后在这里记一笔，会自动冲抵对应的应收</div>
              </td>
            </tr>
          {/each}
        </tbody>
      {/if}
    </table>
    {#if list.length}
      <div class="tiny" style="padding:8px 4px 0">共 {list.length} 条{tab0 === 'ar' ? ' · 未结清的排在前面，同状态按约定回款日先后' : ''}</div>
    {/if}
  </div>
{/if}

{#if arOpen}
  <Modal title={arEditing ? '编辑应收' : '新增应收'} onclose={() => { arOpen = false; }}>
    <div class="grid2">
      <div class="field">
        <label>客户 *</label>
        <select class="input" disabled={!!arEditing} bind:value={ar.customer_id}>
          {#if !arEditing}<option value="">请选择客户</option>{/if}
          {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
        </select>
      </div>
      <div class="field"><label>应收金额（元）*</label><input class="input" type="number" min="0" step="0.01" placeholder="0.00" bind:value={ar.amount} /></div>
      <div class="field"><label>约定回款日</label><input class="input" type="date" bind:value={ar.due_date} /></div>
      <div class="field"><label>发票号</label><input class="input" placeholder="选填" bind:value={ar.invoice_no} /></div>
      <div class="field" style="grid-column:1/-1"><label>摘要</label><input class="input" placeholder="如：XX 项目合同款 / 尾款" bind:value={ar.title} /></div>
      <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input" bind:value={ar.note} /></div>
    </div>
    {#if arEditing && arEditing.received}
      <div class="tiny" style="margin-top:10px">这张应收已经收到 {money(arEditing.received)}，金额不能改到比已收还少。</div>
    {/if}
    {#if arEditing && arEditing.doc_no}
      <div class="tiny" style="margin-top:6px">关联单据：{arEditing.doc_no}</div>
    {/if}
    {#snippet footer()}
      <button class="btn" onclick={() => { arOpen = false; }}>取消</button>
      <button class="btn primary" disabled={arSaving} onclick={saveAr}>保存</button>
    {/snippet}
  </Modal>
{/if}

{#if payOpen}
  <Modal title={payEditing ? '编辑回款' : '记一笔回款'} wide={true} onclose={() => { payOpen = false; }}>
    <div class="grid2">
      <div class="field">
        <label>客户 *</label>
        <select class="input" disabled={!!payEditing} value={pm.customer_id} onchange={onPayCustomer}>
          {#if !payEditing}<option value="">请选择客户</option>{/if}
          {#each custList() as c (c.id)}<option value={String(c.id)}>{custDisp(c)}</option>{/each}
        </select>
      </div>
      <div class="field"><label>回款日期 *</label><input class="input" type="date" bind:value={pm.pay_date} /></div>
      <div class="field"><label>回款金额（元）*</label><input class="input" type="number" min="0" step="0.01" placeholder="0.00" bind:value={pm.amount} /></div>
      <div class="field">
        <label>收款方式</label>
        <select class="input" bind:value={pm.method}>
          {#each METHODS as [k, l] (k)}<option value={k}>{l}</option>{/each}
        </select>
      </div>
      <div class="field"><label>收款账户</label><input class="input" placeholder="如：农行 6228…（选填）" bind:value={pm.account} /></div>
      <div class="field"><label>凭证号 / 流水号</label><input class="input" placeholder="选填" bind:value={pm.ref_no} /></div>
      <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input" placeholder="如：合同首付款、含承兑 5 万" bind:value={pm.note} /></div>
    </div>

    <div class="card" style="margin-top:14px;padding:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <b style="font-size:13px">冲抵哪几张应收</b>
        <div class="seg">
          <button type="button" class="seg-btn" class:on={pmMode === 'auto'} onclick={() => { pmMode = 'auto'; }}>按到期日自动冲</button>
          <button type="button" class="seg-btn" class:on={pmMode === 'manual'} onclick={() => { pmMode = 'manual'; }}>手动选</button>
        </div>
      </div>

      <div style="margin-top:10px">
        {#if !customerIdNow}
          <div class="tiny">先选客户。</div>
        {:else if pmMode === 'auto'}
          <div class="tiny" style="line-height:1.8">
            保存时按「约定回款日」从早到晚自动冲抵该客户未结清的应收，冲不完的部分记作他的<b>预收余额</b>，下次录回款可以接着冲。
          </div>
          {#if (Number(pm.amount) || 0) > 0}
            <div class="tiny" style="margin-top:6px">本次 {money(Number(pm.amount) || 0)} 将从最早到期的应收开始依次冲抵。</div>
          {/if}
        {:else if !allocRows.length}
          <div class="tiny">这个客户暂时没有未结清的应收，这笔钱会全额记作预收。</div>
        {:else}
          <table class="tb" style="margin:0">
            <colgroup><col style="width:34px" /><col /><col style="width:110px" /><col style="width:100px" /><col style="width:140px" /></colgroup>
            <thead><tr><th></th><th>应收</th><th class="right">应收金额</th><th class="right">未收</th><th class="right">本次冲抵</th></tr></thead>
            <tbody>
              {#each allocRows as r (r.id)}
                <tr>
                  <td>
                    <input
                      type="checkbox"
                      checked={picked[String(r.id)] != null}
                      onchange={(e) => togglePick(r, (e.currentTarget as HTMLInputElement).checked)}
                    />
                  </td>
                  <td>
                    {(r.doc_no ? r.doc_no + ' · ' : '')}{r.title || '应收'}
                    <div class="tiny">{r.due_date || '未约定回款日'}</div>
                  </td>
                  <td class="right">
                    {money(r.amount)}
                    {#if r.received}<div class="tiny" style="font-weight:400">已收 {money(r.received)}</div>{/if}
                  </td>
                  <td class="right"><b>{money(r.outstanding)}</b></td>
                  <td class="right">
                    <input
                      class="input"
                      type="number"
                      min="0"
                      step="0.01"
                      style="width:120px;text-align:right"
                      placeholder="0.00"
                      value={picked[String(r.id)] != null ? picked[String(r.id)] : ''}
                      oninput={(e) => setPickAmt(r, (e.currentTarget as HTMLInputElement).value)}
                    />
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
          <div class="tiny" style="margin-top:8px">
            本次冲抵合计 <b>{money(allocTotal())}</b> ·
            {(Number(pm.amount) || 0) - allocTotal() > 0.004
              ? `剩余 ${money((Number(pm.amount) || 0) - allocTotal())} 记作预收`
              : '正好冲完'}
            {#if allocTotal() > (Number(pm.amount) || 0) + 0.004}
              · <span style="color:#c0392b">冲抵超过了回款金额</span>
            {/if}
          </div>
        {/if}
      </div>
    </div>

    {#snippet footer()}
      <button class="btn" onclick={() => { payOpen = false; }}>取消</button>
      <button class="btn primary" disabled={pmSaving} onclick={savePay}>保存回款</button>
    {/snippet}
  </Modal>
{/if}

{#if impOpen}
  <Modal title="从合同生成应收" wide={true} onclose={() => { impOpen = false; }}>
    {#if cands.length}
      <p class="tiny" style="margin:0 0 10px;line-height:1.7">
        这里只列<b>交货中 / 已完成</b>且还没生成过应收的合同。签了还没交货的（草稿、已签订）先不生成，等状态改成「交货中」或「已完成」再来导入；已取消的不列，金额为 0 的跳过。生成后金额取合同金额，约定回款日留空，之后可以在台账里逐张补。
      </p>
      <div style="max-height:52vh;overflow:auto">
        <table class="tb">
          <colgroup><col style="width:40px" /><col /><col style="width:190px" /><col style="width:110px" /><col style="width:100px" /></colgroup>
          <thead>
            <tr>
              <th><input type="checkbox" checked={allChecked} onchange={toggleAll} /></th>
              <th>合同</th><th>客户</th><th class="right">金额</th><th>日期</th>
            </tr>
          </thead>
          <tbody>
            {#each cands as d (d.id)}
              <tr>
                <td>
                  <input
                    type="checkbox"
                    checked={!!impChecked[String(d.id)]}
                    onchange={(e) => { impChecked = { ...impChecked, [String(d.id)]: (e.currentTarget as HTMLInputElement).checked }; }}
                  />
                </td>
                <td class="mono">{d.doc_no}<div class="tiny">{d.title || ''}</div></td>
                <td>{d.customer_name || '—'}</td>
                <td class="right">{money(d.amount)}</td>
                <td class="tiny">{d.doc_date}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {:else}
      <div class="empty"><b>没有可导入的合同</b>合同要么已经生成过应收，要么没有金额 / 客户。新签合同后回到这里再导入一次。</div>
    {/if}
    {#snippet footer()}
      <button class="btn" onclick={() => { impOpen = false; }}>{cands.length ? '取消' : '知道了'}</button>
      {#if cands.length}
        <button class="btn primary" disabled={impSaving} onclick={doImport}>生成应收</button>
      {/if}
    {/snippet}
  </Modal>
{/if}
