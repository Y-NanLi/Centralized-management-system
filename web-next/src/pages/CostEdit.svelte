<script lang="ts">
  /* 配置成本表 · 编辑 · Svelte 5（联想下拉重写为组件内浮层，参考价逻辑保留） */
  import { onMount, onDestroy, tick } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const id0 = Number(params.get('id')) || 0;

  const PARTS = ['机箱', '主板', 'CPU', '内存', '固态硬盘', '机械硬盘', '显卡', '电源', '其他'];

  const num = (v: any) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
  const r1 = (v: any) => (Math.round((num(v) + 1e-9) * 10) / 10).toFixed(1);
  const r2 = (v: any) => Math.round((num(v) + 1e-9) * 100) / 100;

  function guessPart(p: any) {
    const text = `${(p && p.name) || ''} ${(p && p.spec) || ''}`.toLowerCase();
    if (/机箱/.test(text)) return '机箱';
    if (/主板/.test(text)) return '主板';
    if (/(cpu|i3-|i5-|i7-|i9-|锐龙|ryzen|至强|xeon)/.test(text)) return 'CPU';
    if (/(内存|ddr)/.test(text)) return '内存';
    if (/(固态|ssd|nvme|m\.2)/.test(text)) return '固态硬盘';
    if (/(机械|hdd)/.test(text)) return '机械硬盘';
    if (/(硬盘|磁盘)/.test(text)) {
      if (/(^|\D)(500|512|1t|2t|3t|4t|6t|8t)\s*(g|t)/.test(text)) return '机械硬盘';
      return '固态硬盘';
    }
    if (/(显卡|gtx|rtx|铭鑫)/.test(text)) return '显卡';
    if (/电源/.test(text)) return '电源';
    return '其他';
  }

  function nextPart(items: any[]) {
    const used = new Set(items.map((it) => String(it.part || '').trim()));
    return PARTS.find((p) => !used.has(p)) || '';
  }

  let uniq = 0;
  const mkItem = (o: any = {}) => ({ k: 'r' + ++uniq, part: '', model: '', qty: '', net: 0, gross: 0, ...o });
  const defaultItems = () => PARTS.map((p) => mkItem({ part: p, model: '', qty: '', net: 0, gross: 0 }));

  let loading = $state(true);
  let error = $state('');
  let saving = $state(false);

  let customerId = $state<any>('');
  let customerName = $state('');
  let cfgName = $state('');
  let prodName = $state('');
  let taxRate = $state<number>(13);
  let items = $state<any[]>(defaultItems());
  let plans = $state<number[]>([5, 15, 25]);
  let quoteNo = $state('');
  let quoteId = $state(0);
  let recId = $state(id0);

  const rate = $derived(num(taxRate) / 100);

  const isRef = (it: any) => !!(it && it.ref && it.ref.at);
  const qtyOf = (it: any) => num(it.qty) || 1;

  const sum = $derived.by(() => {
    let net = 0, gross = 0;
    for (const it of items) {
      if (isRef(it)) continue;
      net += qtyOf(it) * num(it.net);
      gross += qtyOf(it) * num(it.gross);
    }
    return { net, gross };
  });

  const fieldText = $derived(items.map((it) => String(it.model || '').trim()).filter(Boolean).join('/'));

  const filledItems = () => items.filter((it) => String(it.model || '').trim() || num(it.gross) || num(it.net));
  const confirmedItems = () => filledItems().filter((it) => !isRef(it) && String(it.model || '').trim());

  /* ---------- 参考价展示 ---------- */
  function refDays(it: any) {
    const days = Math.floor((Date.now() - Date.parse(it.ref.at)) / 86400000);
    return Number.isFinite(days) ? days : 0;
  }
  function refCls(it: any) {
    const days = refDays(it);
    if (days < 3) return 'grey';
    return days >= 15 ? 'red' : days >= 7 ? 'amber' : 'grey';
  }
  function refText(it: any) {
    const days = refDays(it);
    return days >= 3 ? `此金额${days}日未更新` : '参考价待确认';
  }
  function refProd(it: any) {
    return (ctx.state.products || []).find((p: any) => String(p.id) === String(it.ref.pid)) || null;
  }
  function refCost(it: any) {
    const p = refProd(it);
    const c = p ? num(p.cost) : 0;
    return '成本价格：' + (c > 0 ? c.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) : '未录');
  }
  function refPrice(it: any) {
    const p = refProd(it);
    const v = p ? num(p.price) : num(it.gross);
    return '参考价格：' + (v > 0 ? v.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) : '未录');
  }

  /* ---------- 价格改动回写货品库 ---------- */
  const pendingPrices = new Map<string, number>();
  function queuePrice(pid: any, price: any) {
    const p = num(pid), v = num(price);
    if (!p || !(v > 0)) return;
    pendingPrices.set(String(p), v);
  }
  async function flushPrices() {
    if (!pendingPrices.size) return 0;
    const list = Array.from(pendingPrices.entries());
    pendingPrices.clear();
    let n = 0;
    for (const [pid, price] of list) {
      try {
        const r = await ctx.api(`/products/${pid}/price`, { method: 'POST', body: { price } });
        const idx = (ctx.state.products || []).findIndex((x: any) => String(x.id) === String(pid));
        if (idx >= 0) ctx.state.products[idx] = { ...ctx.state.products[idx], ...r };
        n += 1;
      } catch { /* 货品被删也不影响填表 */ }
    }
    return n;
  }

  async function load() {
    loading = true; error = '';
    try {
      if (id0) {
        const rec = await ctx.api('/costs/' + id0);
        customerId = rec.customer_id || '';
        customerName = rec.customer_name || '';
        cfgName = rec.name || '';
        prodName = rec.product_name || '';
        taxRate = rec.tax_rate != null ? num(rec.tax_rate) : 13;
        items = rec.items && rec.items.length ? rec.items.map((it: any) => mkItem({ ...it })) : defaultItems();
        plans = rec.plans && rec.plans.length ? rec.plans.map((p: any) => num(p)) : [5, 15, 25];
        quoteNo = rec.quote_no || '';
        quoteId = rec.quote_id || 0;
      }
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  onMount(() => {
    load();
    window.addEventListener('scroll', closePop, true);
    window.addEventListener('resize', closePop);
  });
  onDestroy(() => {
    window.removeEventListener('scroll', closePop, true);
    window.removeEventListener('resize', closePop);
  });

  /* ---------- 联想下拉（fixed 浮层） ---------- */
  type Pop = { open: boolean; kind: 'model' | 'cust'; row: number; items: any[]; x: number; y: number; w: number; active: number; maxH: number };
  let pop = $state<Pop>({ open: false, kind: 'model', row: -1, items: [], x: 0, y: 0, w: 0, active: 0, maxH: 260 });
  let popBox: any = null;

  function closePop() {
    if (pop.open) pop = { ...pop, open: false, items: [], active: 0 };
  }

  function placePop(el: HTMLElement) {
    const r = el.getBoundingClientRect();
    const w = Math.max(280, Math.min(480, Math.max(r.width, 280) + 80));
    const y = Math.min(r.bottom + 6, Math.max(8, window.innerHeight - pop.maxH - 10));
    pop = { ...pop, x: Math.max(8, Math.min(r.left, window.innerWidth - w - 8)), y, w };
  }

  function productItems(kw: string) {
    const key = String(kw || '').trim().toLowerCase();
    if (!key) return [];
    const list = (ctx.state.products || []).filter((p: any) => `${p.name} ${p.spec || ''}`.toLowerCase().includes(key));
    return list.sort((a: any, b: any) => num(b.price) - num(a.price)).slice(0, 40);
  }

  function openModelPop(e: Event, row: number) {
    const el = e.currentTarget as HTMLInputElement;
    const list = productItems(el.value);
    if (!String(el.value || '').trim()) { closePop(); return; }
    pop = { open: true, kind: 'model', row, items: list, x: 0, y: 0, w: 0, active: 0, maxH: 260 };
    placePop(el);
  }

  function applyProduct(row: number, p: any) {
    const it = items[row];
    if (!it) return;
    it.part = guessPart(p);
    it.model = p.spec || p.name;
    const g = num(p.price);
    it.gross = g;
    it.net = Number(r1(g / (1 + rate)));
    /* 记下来源货品与更新时间，用来算「N 日未更新」 */
    it.ref = { pid: p.id || 0, at: p.updated_at || new Date().toISOString() };
    /* 同一档位存在空行就并掉，避免两行「固态硬盘」 */
    const dup = items.findIndex((x: any, j: number) => j !== row
      && String(x.part || '').trim() === it.part
      && !String(x.model || '').trim() && !num(x.gross) && !num(x.net));
    if (dup >= 0) items.splice(dup, 1);
    closePop();
  }

  function customerItems(kw: string) {
    const key = String(kw || '').trim().toLowerCase();
    const list = (ctx.state.customers || []).filter((c: any) => String(c.name || '').toLowerCase().includes(key)).slice(0, 40);
    return [{ id: '', name: '不关联客户', sub: '保留手填的名称，生成报价单时自动建档' }]
      .concat(list.map((c: any) => ({ id: c.id, name: c.name, sub: [c.contact, c.phone].filter(Boolean).join(' · ') || '客户档案' })));
  }

  function openCustPop(e: Event) {
    const el = e.currentTarget as HTMLInputElement;
    if (!String(el.value || '').trim()) { closePop(); return; }
    pop = { open: true, kind: 'cust', row: -1, items: customerItems(el.value), x: 0, y: 0, w: 0, active: 0, maxH: 280 };
    placePop(el);
  }

  function applyCustomer(i: number) {
    const c = pop.items[i];
    if (!c) return;
    if (c.id) {
      customerId = c.id;
      customerName = c.name;
    } else {
      customerId = '';
      customerName = customerName.trim();
    }
    closePop();
  }

  function pickPop(i: number) {
    if (pop.kind === 'model') applyProduct(pop.row, pop.items[i]);
    else applyCustomer(i);
  }

  function popKey(e: KeyboardEvent) {
    if (!pop.open) return;
    const n = pop.items.length;
    if (!n) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      pop = { ...pop, active: (pop.active + (e.key === 'ArrowDown' ? 1 : -1) + n) % n };
      tick().then(() => {
        const box = popBox as HTMLElement | null;
        const el = box && box.querySelector('.ac-item.active');
        if (el) (el as HTMLElement).scrollIntoView({ block: 'nearest' });
      });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      pickPop(pop.active);
    } else if (e.key === 'Escape') {
      closePop();
    }
  }

  /* ---------- 明细输入 ---------- */
  function editField(it: any, f: 'part' | 'model' | 'qty', v: string) {
    it[f] = v;
  }
  function editNet(it: any, v: string) {
    it.net = v === '' ? '' : num(v);
    if (v !== '') {
      it.gross = Number(r1(num(v) * (1 + rate)));
      confirmRef(it);
    }
  }
  function editGross(it: any, v: string) {
    it.gross = v === '' ? '' : num(v);
    if (v !== '') {
      it.net = Number(r1(num(v) / (1 + rate)));
      confirmRef(it);
    }
  }
  /* 手动填过价 = 确认，灰字和时效提示撤掉，并把新价记到待回写表 */
  function confirmRef(it: any) {
    if (!isRef(it)) return;
    queuePrice(it.ref.pid, num(it.gross) || num(it.net) * (1 + rate));
    it.ref = null;
  }

  function addRow() {
    items = items.concat([mkItem({ part: nextPart(items), model: '', qty: '', net: 0, gross: 0 })]);
  }
  function delRow(i: number) {
    closePop();
    const next = items.slice();
    next.splice(i, 1);
    items = next.length ? next : defaultItems();
  }

  /* ---------- 加点方案 ---------- */
  function addPlan() {
    plans = plans.concat([plans.length ? num(plans[plans.length - 1]) + 5 : 15]);
  }
  function delPlan(i: number) {
    const next = plans.slice();
    next.splice(i, 1);
    plans = next;
  }
  function planNet(p: number) { return r1(sum.net * (1 + num(p) / 100)); }
  function planGross(p: number) { return r1(sum.gross * (1 + num(p) / 100)); }

  /* ---------- 货品库挑一件 ---------- */
  let pickOpen = $state(false);
  function openPick() { pickOpen = true; }
  function addFromProduct(p: any) {
    const g = num(p.price);
    items = items.concat([mkItem({ part: guessPart(p), model: p.spec || p.name, qty: '', gross: g, net: Number(r1(g / (1 + rate))) })]);
    if (items.length === 2 && !items[0].part && !items[0].model) items.shift();
    ctx.toast(`已添加 ${p.name}`);
  }

  /* ---------- 保存 / 报价 / 导出 ---------- */
  function syncedText(r: any) {
    const bits: string[] = [];
    if (r.parts_synced) bits.push(`${r.parts_synced} 条配件`);
    if (r.synced) bits.push(`${r.synced} 条参考单价`);
    return bits.length ? `，货品库同步 ${bits.join('、')}` : '';
  }

  async function save() {
    const body = {
      id: recId || undefined,
      name: cfgName.trim(),
      product_name: prodName.trim(),
      customer_id: customerId || null,
      customer_name: customerName.trim(),
      tax_rate: num(taxRate),
      items: filledItems(),
      plans,
    };
    const r = await ctx.api('/costs', { method: 'POST', body });
    recId = r.id;
    quoteNo = r.quote_no || quoteNo;
    quoteId = r.quote_id || quoteId;
    history.replaceState(null, '', '#/cost/edit?id=' + r.id);
    r.synced = await flushPrices();
    return r;
  }

  async function doSave() {
    saving = true;
    try {
      const r = await save();
      ctx.toast('已保存' + syncedText(r));
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      saving = false;
    }
  }

  /* 生成报价单：多档方案任选 */
  let quoteOpen = $state(false);
  let quotePick = $state(1);

  const quoteOpts = $derived(
    [{ pct: 0, label: '不加点', note: '按成本价报价' }]
      .concat(plans.map((p) => ({ pct: num(p), label: `加点 ${num(p)}%`, note: '按加点后单价报价' })))
  );

  function openQuote() {
    if (!sum.gross) { ctx.toast('还没填单价，先把成本填好再生成报价单', true); return; }
    if (!customerName.trim()) { ctx.toast('生成报价单前先选客户或填写客户名称', true); return; }
    quotePick = quoteOpts.length > 1 ? 1 : 0;
    quoteOpen = true;
  }

  async function doQuote() {
    const opt = quoteOpts[quotePick];
    const btn = document.querySelector('.overlay .m-foot .btn.primary') as HTMLButtonElement | null;
    if (btn) btn.disabled = true;
    try {
      const saved = await save();
      const r = await ctx.api(`/costs/${recId}/quote`, { method: 'POST', body: { plan_pct: opt.pct } });
      quoteOpen = false;
      ctx.toast(`已按「${opt.label}」生成报价单 ${r.doc_no}` + syncedText(saved));
      ctx.nav('#/doc?id=' + r.id);
    } catch (e: any) {
      if (btn) btn.disabled = false;
      ctx.toast(e.message, true);
    }
  }

  async function copyField() {
    if (!fieldText) { ctx.toast('型号为空，先填明细', true); return; }
    try {
      await navigator.clipboard.writeText(fieldText);
      ctx.toast('已复制');
    } catch {
      ctx.toast('复制失败，请手动选中', true);
    }
  }

  let XLSX_LOADING: any = null;
  function loadXlsx(): Promise<any> {
    const w = window as any;
    if (w.XLSX) return Promise.resolve(w.XLSX);
    if (XLSX_LOADING) return XLSX_LOADING;
    XLSX_LOADING = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = '/vendor/xlsx/xlsx.style.min.js';
      s.onload = () => resolve(w.XLSX);
      s.onerror = () => { XLSX_LOADING = null; reject(new Error('Excel 组件加载失败，请刷新重试')); };
      document.head.appendChild(s);
    });
    return XLSX_LOADING;
  }

  async function exportXlsx() {
    try {
      const XLSX = await loadXlsx();
      const t = { net: sum.net, gross: sum.gross };
      const list = confirmedItems().map((it) => ({
        part: String(it.part || '').trim(),
        model: String(it.model || '').trim(),
        qty: qtyOf(it),
        net: num(it.net) || '-',
        gross: num(it.gross) || '-',
        line: qtyOf(it) * num(it.gross),
      }));
      const planRows = plans.map((p) => ({ label: `${p}点`, amount: r2(t.gross * (1 + num(p) / 100)) }));
      const custName = customerName.trim();
      const cfg = cfgName.trim();
      const prod = prodName.trim();

      const infoRows: string[] = [];
      if (custName) infoRows.push(`客户名称：${custName}`);
      if (prod) infoRows.push(`品名：${prod}`);
      if (cfg) infoRows.push(cfg);
      const headerRow = infoRows.length ? infoRows.length + 1 : 0;
      const firstRow = headerRow + 1;
      const nRow = list.length;
      const totalRow = firstRow + nRow;
      const blankA = totalRow + 1;
      const planStart = blankA + 1;

      const aoa: any[] = infoRows.map((text) => [text]);
      if (infoRows.length) aoa.push(['', '', '', '', '', '']);
      aoa.push(['配件', '型号', '数量', '未税单价', '含税单价', '含税金额']);
      list.forEach((it) => aoa.push([it.part, it.model, it.qty, it.net, it.gross, r1(it.line)]));
      aoa.push(['合计', '', '', '', '', r1(t.gross)]);
      aoa.push(['', '', '', '', '', '']);
      planRows.forEach((p) => aoa.push(['', '', '', '', p.label, p.amount === 0 ? '-' : p.amount]));
      if (!planRows.length) aoa.push(['', '', '', '', '', '']);

      const ws = XLSX.utils.aoa_to_sheet(aoa);
      ws['!cols'] = [{ wch: 14 }, { wch: 24 }, { wch: 6 }, { wch: 11 }, { wch: 11 }, { wch: 12 }];
      ws['!margins'] = { left: 0.25, right: 0.25, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 };
      const heights: any[] = [];
      for (let i = 0; i < headerRow; i += 1) heights.push({ hpt: 20 });
      heights.push({ hpt: 22 });
      ws['!rows'] = heights;

      const thin = { style: 'thin', color: { rgb: 'FFB7C6C0' } };
      const bd = { top: thin, bottom: thin, left: thin, right: thin };
      const st = (r: number, c: number, s: any) => {
        const addr = XLSX.utils.encode_cell({ r, c });
        if (!ws[addr]) ws[addr] = { t: 's', v: '' };
        ws[addr].s = s;
      };
      for (let c = 0; c <= 5; c += 1) {
        st(headerRow, c, {
          font: { bold: true, color: { rgb: 'FF1F2A26' } },
          fill: { fgColor: { rgb: 'FFE7F1EE' } },
          alignment: { horizontal: c <= 1 ? 'left' : 'center', vertical: 'center' },
          border: bd,
        });
      }
      for (let r = firstRow; r < firstRow + nRow; r += 1) {
        for (let c = 0; c <= 5; c += 1) {
          const s: any = { alignment: { horizontal: c <= 1 ? 'left' : 'right', vertical: 'center' }, border: bd };
          if (c === 0) s.font = { bold: true };
          if (c >= 3) s.numFmt = '0.0';
          st(r, c, s);
        }
      }
      st(totalRow, 5, { font: { bold: true }, alignment: { horizontal: 'right', vertical: 'center' }, numFmt: '0.0' });
      planRows.forEach((p, i) => {
        st(planStart + i, 4, { alignment: { horizontal: 'left', vertical: 'center' } });
        st(planStart + i, 5, { alignment: { horizontal: 'right', vertical: 'center' }, numFmt: '0.0' });
      });
      const merges: any[] = [];
      infoRows.forEach((text, i) => {
        st(i, 0, {
          font: { bold: i < 2, size: i === 0 ? 12 : 11 },
          alignment: { horizontal: 'left', vertical: 'center' },
        });
        merges.push({ s: { r: i, c: 0 }, e: { r: i, c: 5 } });
      });
      if (merges.length) ws['!merges'] = merges;
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, '配置成本');
      const safe = (x: any) => String(x || '').replace(/[\\/:*?"<>|]/g, '-').trim();
      const base = safe(custName) ? `${safe(custName)}-${safe(cfg) || '配置成本'}` : (safe(cfg) || '配置成本');
      XLSX.writeFile(wb, base + '.xlsx', { bookType: 'xlsx' });
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }
</script>

<PageHead
  title={id0 ? '编辑成本表' : '新建成本表'}
  desc="未税与含税按税点自动联动 · 明细可从货品库带出 · 加点后可一键生成报价单"
>
  {#snippet actions()}
    <button class="btn" onclick={() => ctx.nav('#/cost')}>返回列表</button>
    <button class="btn" onclick={exportXlsx}>导出 Excel</button>
    <button class="btn" disabled={saving} onclick={doSave}>保存</button>
    <button class="btn primary" onclick={openQuote}>生成报价单</button>
  {/snippet}
</PageHead>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading}
  <div class="card"><div class="empty" style="padding:24px">正在加载成本表…</div></div>
{:else}
  <div class="card">
    <div class="toolbar" style="margin-bottom:0;align-items:flex-end">
      <div style="width:250px">
        <label class="tiny">客户</label>
        <div class="combo">
          <input
            class="input"
            autocomplete="off"
            placeholder="输入客户名会联想，也可直接填"
            bind:value={customerName}
            oninput={(e) => { customerId = ''; openCustPop(e); }}
            onfocus={openCustPop}
            onkeydown={popKey}
            onblur={() => setTimeout(closePop, 140)}
          />
          <span class="caret">▼</span>
        </div>
      </div>
      <div style="flex:1;min-width:180px">
        <label class="tiny">品名（报价单名称列）</label>
        <input class="input" autocomplete="off" bind:value={prodName} placeholder="如 工控机整机 / 鹿鸣机器人主机" />
      </div>
      <div style="flex:1.3;min-width:240px">
        <label class="tiny">配置名称（导出与报价单型号列）</label>
        <input class="input" autocomplete="off" bind:value={cfgName} placeholder="如 I5-12500/DDR4 16G/RTX3060" />
      </div>
      <div style="width:104px">
        <label class="tiny">税点（%）</label>
        <input class="input" type="number" min="0" step="0.01" bind:value={taxRate} />
      </div>
      {#if quoteNo}
        <div><a class="cost-chip" href={`#/doc?id=${quoteId}`}>已生成 {quoteNo}</a></div>
      {/if}
    </div>
  </div>

  <div class="card">
    <div class="toolbar">
      <button class="btn" type="button" onclick={openPick}>从货品库添加</button>
      <button class="btn" type="button" onclick={addRow}>+ 添加一行</button>
      <span class="spacer"></span>
      <span class="tiny">
        配件默认九档（机箱 / 主板 / CPU / 内存 / 固态硬盘 / 机械硬盘 / 显卡 / 电源 / 其他），可直接改；型号栏输入关键字才出现货品联想，选中自动补全配件名与单价；<b>保存时明细会按「档位 + 型号」写进货品库</b>，下次开单直接带出
      </span>
    </div>
    <table class="items-table cost-items">
      <thead>
        <tr>
          <th style="width:16%">配件</th><th style="width:30%">型号</th><th style="width:8%">数量</th>
          <th style="width:13%">未税单价</th><th style="width:13%">含税单价</th><th style="width:13%">含税金额</th>
          <th style="width:40px"></th>
        </tr>
      </thead>
      <tbody>
        {#each items as it, i (it.k)}
          <tr>
            <td><input value={it.part || ''} placeholder="配件" autocomplete="off" oninput={(e) => editField(it, 'part', (e.currentTarget as HTMLInputElement).value)} /></td>
            <td>
              <input
                value={it.model || ''}
                placeholder="型号 / 规格"
                autocomplete="off"
                oninput={(e) => { editField(it, 'model', (e.currentTarget as HTMLInputElement).value); openModelPop(e, i); }}
                onfocus={(e) => openModelPop(e, i)}
                onkeydown={popKey}
                onblur={() => setTimeout(closePop, 140)}
              />
            </td>
            <td><input type="number" min="0" step="1" autocomplete="off" value={it.qty == null ? '' : it.qty} oninput={(e) => editField(it, 'qty', (e.currentTarget as HTMLInputElement).value)} /></td>
            <td>
              <input
                type="number"
                min="0"
                step="0.01"
                autocomplete="off"
                class={isRef(it) ? 'ref' : ''}
                value={it.net || ''}
                oninput={(e) => editNet(it, (e.currentTarget as HTMLInputElement).value)}
              />
            </td>
            <td class={isRef(it) ? 'refCell' : ''}>
              {#if isRef(it)}
                <span class="stale tick {refCls(it)}" title={`${refText(it)} · 点一下可以自己填价`}>
                  <span class="tickIn"><i>{refCost(it)}</i><i>{refPrice(it)}</i></span>
                </span>
              {/if}
              <input
                type="number"
                min="0"
                step="0.01"
                autocomplete="off"
                class={isRef(it) ? 'ref ghost' : ''}
                value={it.gross || ''}
                oninput={(e) => editGross(it, (e.currentTarget as HTMLInputElement).value)}
              />
            </td>
            <td class="calc">
              {#if isRef(it)}
                <span class="stale {refCls(it)}" title="参考价还没确认，手填单价才算正式金额">{refText(it)}</span>
              {:else}
                {r1(qtyOf(it) * num(it.gross))}
              {/if}
            </td>
            <td class="del"><button class="rowdel" type="button" title="删除本行" onclick={() => delRow(i)}>×</button></td>
          </tr>
        {/each}
      </tbody>
    </table>
    <div class="cost-sum">
      <div class="box"><span>合计（未税）</span><b>{r1(sum.net)}</b></div>
      <div class="box main"><span>合计（含税）</span><b>{r1(sum.gross)}</b></div>
    </div>
  </div>

  <div class="card">
    <h3>加点方案 <span class="tiny" style="font-weight:400;margin-left:6px">生成报价单时可任选一档</span></h3>
    <div class="plan-list">
      {#each plans as p, i (i)}
        <div class="plan-card">
          <div class="pct">加点 <input class="input" type="number" min="0" step="0.1" autocomplete="off" value={p} oninput={(e) => { const v = num((e.currentTarget as HTMLInputElement).value); plans[i] = v; }} /> %</div>
          <div class="amt">未税<b>{planNet(p)}</b></div>
          <div class="amt">含税<b>{planGross(p)}</b></div>
          <span class="spacer"></span>
          <button class="rm" type="button" title="删除该方案" onclick={() => delPlan(i)}>×</button>
        </div>
      {:else}
        <div class="tiny" style="margin-bottom:6px">还没有加点方案，点下面按钮添加</div>
      {/each}
    </div>
    <button class="btn sm" type="button" onclick={addPlan}>+ 加点</button>
  </div>

  <div class="card">
    <h3>配置字段</h3>
    <div class="input-with-btn">
      <input class="input mono" readonly value={fieldText} />
      <button class="btn" type="button" onclick={copyField}>复制</button>
    </div>
    <div class="tiny" style="margin-top:6px">各型号按顺序拼成一行，可直接粘到报价单或聊天里</div>
  </div>
{/if}

{#if pop.open}
  <div
    class="ac-pop"
    bind:this={popBox}
    style={`position:fixed;left:${pop.x}px;top:${pop.y}px;width:${pop.w}px;max-height:${pop.maxH}px;overflow:auto;z-index:9999`}
  >
    {#each pop.items as it, i (i)}
      <div
        class="ac-item"
        class:active={i === pop.active}
        onmousedown={(e) => { e.preventDefault(); pickPop(i); }}
        onmouseenter={() => { pop = { ...pop, active: i }; }}
      >
        <div class="ac-main"><b>{it.name}</b><small>{pop.kind === 'model' ? (it.spec || '无规格') : it.sub}</small></div>
        {#if pop.kind === 'model'}<div class="ac-price">¥{ctx.fmt(it.price)}</div>{/if}
      </div>
    {:else}
      <div class="ac-empty">没有匹配项，可直接手填</div>
    {/each}
  </div>
{/if}

{#if pickOpen}
  <Modal title="从货品库添加到成本表" wide={true} onclose={() => { pickOpen = false; }}>
    {#if (ctx.state.products || []).length}
      <table class="tb">
        <thead><tr><th>品名</th><th>规格型号</th><th class="right">参考单价（含税）</th><th>备注</th><th></th></tr></thead>
        <tbody>
          {#each ctx.state.products as p (p.id)}
            <tr>
              <td><b>{p.name}</b></td>
              <td class="mono tiny">{p.spec || '—'}</td>
              <td class="right">{ctx.fmt(p.price)}</td>
              <td class="tiny">{p.note || ''}</td>
              <td class="right"><button class="btn sm" type="button" onclick={() => addFromProduct(p)}>添加</button></td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else}
      <div class="empty"><b>货品库是空的</b>先在货品库添加，或手动填写明细</div>
    {/if}
    {#snippet footer()}
      <button class="btn" onclick={() => { pickOpen = false; }}>关闭</button>
    {/snippet}
  </Modal>
{/if}

{#if quoteOpen}
  <Modal title="生成报价单" onclose={() => { quoteOpen = false; }}>
    <p class="tiny" style="margin:0 0 10px">客户：<b style="color:#1b2431">{customerName.trim()}</b></p>
    <div class="kv" style="grid-template-columns:1fr 1fr;margin-bottom:12px">
      <div><div class="k">品名</div><div class="v">{prodName.trim() || cfgName.trim() || '未命名'}</div></div>
      <div><div class="k">配置名称</div><div class="v">{cfgName.trim() || '配置'}</div></div>
    </div>
    <p class="tiny" style="margin:0 0 12px">
      报价单只带这一行：品名 + 配置名称 + 加点后的含税总价；机箱/主板/CPU 等配件明细是内部成本，<b>不会写进报价单</b>。
    </p>
    {#each quoteOpts as o, i (i)}
      <div class="pick" class:on={i === quotePick} onclick={() => { quotePick = i; }}>
        <span class="dot"></span>
        <div class="txt"><b>{o.label}</b><small>{o.note}</small></div>
        <div class="money">¥{r1(sum.gross * (1 + o.pct / 100))}<small>含税合计</small></div>
      </div>
    {/each}
    {#snippet footer()}
      <button class="btn" onclick={() => { quoteOpen = false; }}>取消</button>
      <button class="btn primary" onclick={doQuote}>按所选方案生成</button>
    {/snippet}
  </Modal>
{/if}
