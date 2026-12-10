<script lang="ts">
  /* 配置成本表 · 编辑 · Svelte 5（联想下拉重写为组件内浮层，参考价逻辑保留） */
  import { onMount, onDestroy, tick, untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowCls } from '$lib/components/ui/table.js';
  import { cn } from '$lib/utils.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const id0 = untrack(() => Number(params.get('id')) || 0);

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
  let popBox = $state<any>(null);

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
  let quoting = $state(false);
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
    quoting = true;
    try {
      const saved = await save();
      const r = await ctx.api(`/costs/${recId}/quote`, { method: 'POST', body: { plan_pct: opt.pct } });
      quoteOpen = false;
      ctx.toast(`已按「${opt.label}」生成报价单 ${r.doc_no}` + syncedText(saved));
      ctx.nav('#/doc?id=' + r.id);
    } catch (e: any) {
      quoting = false;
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
<div class="ui-v2">
  <PageHead
    title={id0 ? '编辑成本表' : '新建成本表'}
    desc="未税与含税按税点自动联动 · 明细可从货品库带出 · 加点后可一键生成报价单"
  >
    <Button variant="outline" onclick={() => ctx.nav('#/cost')}>返回列表</Button>
    <Button variant="outline" onclick={exportXlsx}>导出 Excel</Button>
    <Button variant="outline" disabled={saving} onclick={doSave}>{saving ? '保存中…' : '保存'}</Button>
    <Button onclick={openQuote}>生成报价单</Button>
  </PageHead>

  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading}
    <Card><Empty title="正在加载成本表…" /></Card>
  {:else}
    <Card>
      <div class="flex flex-wrap items-end gap-3">
        <div class="w-[250px] space-y-1.5">
          <Label for="ce-cust">客户</Label>
          <div class="relative">
            <Input
              id="ce-cust"
              class="pr-7"
              autocomplete="off"
              placeholder="输入客户名会联想，也可直接填"
              bind:value={customerName}
              oninput={(e: Event) => {
                customerId = '';
                openCustPop(e);
              }}
              onfocus={(e: Event) => openCustPop(e)}
              onkeydown={popKey}
              onblur={() => setTimeout(closePop, 140)}
            />
            <span class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-muted-foreground">▼</span>
          </div>
        </div>
        <div class="min-w-[180px] flex-1 space-y-1.5">
          <Label for="ce-prod">品名（报价单名称列）</Label>
          <Input id="ce-prod" autocomplete="off" bind:value={prodName} placeholder="如 工控机整机 / 鹿鸣机器人主机" />
        </div>
        <div class="min-w-[240px] flex-[1.3] space-y-1.5">
          <Label for="ce-cfg">配置名称（导出与报价单型号列）</Label>
          <Input id="ce-cfg" autocomplete="off" bind:value={cfgName} placeholder="如 I5-12500/DDR4 16G/RTX3060" />
        </div>
        <div class="w-[104px] space-y-1.5">
          <Label for="ce-tax">税点（%）</Label>
          <Input id="ce-tax" type="number" min="0" step="0.01" bind:value={taxRate} />
        </div>
        {#if quoteNo}
          <a
            class="inline-flex h-9 items-center rounded-md border border-primary/30 bg-primary/8 px-2.5 text-[12px] font-medium text-primary hover:bg-primary/12"
            href={`#/doc?id=${quoteId}`}>已生成 {quoteNo}</a>
        {/if}
      </div>
    </Card>

    <Card padded={false} class="mt-3.5">
      <div class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-2.5">
        <Button variant="outline" size="sm" onclick={openPick}>从货品库添加</Button>
        <Button variant="outline" size="sm" onclick={addRow}>+ 添加一行</Button>
        <span class="ml-auto max-w-[560px] text-[11px] leading-relaxed text-muted-foreground">
          配件默认九档（机箱 / 主板 / CPU / 内存 / 固态硬盘 / 机械硬盘 / 显卡 / 电源 / 其他），可直接改；型号栏输入关键字才出现货品联想，选中自动补全配件名与单价；<b class="text-foreground">保存时明细会按「档位 + 型号」写进货品库</b>，下次开单直接带出
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-[13px]">
          <thead>
            <tr>
              <th class="h-9 border-b border-border bg-muted/70 px-2 text-left text-[11.5px] font-semibold text-muted-foreground" style="width:16%">配件</th>
              <th class="h-9 border-b border-border bg-muted/70 px-2 text-left text-[11.5px] font-semibold text-muted-foreground" style="width:30%">型号</th>
              <th class="h-9 border-b border-border bg-muted/70 px-2 text-center text-[11.5px] font-semibold text-muted-foreground" style="width:8%">数量</th>
              <th class="h-9 border-b border-border bg-muted/70 px-2 text-right text-[11.5px] font-semibold text-muted-foreground" style="width:13%">未税单价</th>
              <th class="h-9 border-b border-border bg-muted/70 px-2 text-right text-[11.5px] font-semibold text-muted-foreground" style="width:13%">含税单价</th>
              <th class="h-9 border-b border-border bg-muted/70 px-2 text-right text-[11.5px] font-semibold text-muted-foreground" style="width:13%">含税金额</th>
              <th class="h-9 w-10 border-b border-border bg-muted/70"></th>
            </tr>
          </thead>
          <tbody>
            {#each items as it, i (it.k)}
              <tr class="transition-colors hover:bg-muted/30">
                <td class="border-b border-border/60 px-1.5 py-1.5">
                  <input
                    class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-[12.5px] text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20"
                    value={it.part || ''}
                    placeholder="配件"
                    autocomplete="off"
                    oninput={(e) => editField(it, 'part', (e.currentTarget as HTMLInputElement).value)}
                  />
                </td>
                <td class="border-b border-border/60 px-1.5 py-1.5">
                  <input
                    class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-[12.5px] text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20"
                    value={it.model || ''}
                    placeholder="型号 / 规格"
                    autocomplete="off"
                    oninput={(e) => {
                      editField(it, 'model', (e.currentTarget as HTMLInputElement).value);
                      openModelPop(e, i);
                    }}
                    onfocus={(e) => openModelPop(e, i)}
                    onkeydown={popKey}
                    onblur={() => setTimeout(closePop, 140)}
                  />
                </td>
                <td class="border-b border-border/60 px-1.5 py-1.5">
                  <input
                    class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-center text-[12.5px] tabular-nums text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20"
                    type="number"
                    min="0"
                    step="1"
                    autocomplete="off"
                    value={it.qty == null ? '' : it.qty}
                    oninput={(e) => editField(it, 'qty', (e.currentTarget as HTMLInputElement).value)}
                  />
                </td>
                <td class="border-b border-border/60 px-1.5 py-1.5">
                  <input
                    class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-right text-[12.5px] tabular-nums text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20"
                    type="number"
                    min="0"
                    step="0.01"
                    autocomplete="off"
                    value={it.net || ''}
                    oninput={(e) => editNet(it, (e.currentTarget as HTMLInputElement).value)}
                  />
                </td>
                <td class="border-b border-border/60 px-1.5 py-1.5">
                  {#if isRef(it)}
                    <div class="mb-1 flex flex-wrap gap-1">
                      <span
                        class={cn(
                          'inline-flex items-center rounded-[4px] px-1 py-px text-[10px] font-medium',
                          refCls(it) === 'red'
                            ? 'bg-destructive/10 text-destructive'
                            : refCls(it) === 'amber'
                              ? 'bg-warning/12 text-warning'
                              : 'bg-muted text-muted-foreground',
                        )}
                        title={`${refText(it)} · 点一下可以自己填价`}
                      >{refText(it)}</span>
                      <span class="text-[10px] text-muted-foreground">{refCost(it)} · {refPrice(it)}</span>
                    </div>
                  {/if}
                  <input
                    class={cn(
                      'h-8 w-full rounded-md border bg-transparent px-1.5 text-right text-[12.5px] tabular-nums text-foreground outline-none transition-colors focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20',
                      isRef(it) ? 'border-dashed border-border text-muted-foreground' : 'border-transparent hover:border-border',
                    )}
                    type="number"
                    min="0"
                    step="0.01"
                    autocomplete="off"
                    value={it.gross || ''}
                    oninput={(e) => editGross(it, (e.currentTarget as HTMLInputElement).value)}
                  />
                </td>
                <td class="border-b border-border/60 px-2 py-1.5 text-right text-[12.5px] tabular-nums text-foreground">
                  {#if isRef(it)}
                    <span class={cn('text-[11px]', refCls(it) === 'red' ? 'text-destructive' : 'text-muted-foreground')} title="参考价还没确认，手填单价才算正式金额">待确认</span>
                  {:else}
                    {r1(qtyOf(it) * num(it.gross))}
                  {/if}
                </td>
                <td class="border-b border-border/60 px-1 py-1.5 text-center">
                  <button
                    class="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    type="button"
                    title="删除本行"
                    onclick={() => delRow(i)}>×</button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <div class="flex flex-wrap items-center justify-end gap-2.5 border-t border-border bg-muted/40 px-4 py-3">
        <div class="flex items-baseline gap-2 rounded-lg border border-border bg-card px-3 py-1.5">
          <span class="text-[11.5px] text-muted-foreground">合计（未税）</span>
          <b class="text-[15px] font-semibold tabular-nums text-foreground">{r1(sum.net)}</b>
        </div>
        <div class="flex items-baseline gap-2 rounded-lg border border-primary/30 bg-primary/6 px-3 py-1.5">
          <span class="text-[11.5px] text-muted-foreground">合计（含税）</span>
          <b class="text-[15px] font-semibold tabular-nums text-primary">{r1(sum.gross)}</b>
        </div>
      </div>
    </Card>

    <Card class="mt-3.5" title="加点方案" desc="生成报价单时可任选一档">
      <div class="space-y-2">
        {#each plans as p, i (i)}
          <div class="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2">
            <div class="flex items-center gap-1.5 text-[12.5px] text-foreground">
              加点
              <input
                class="h-7 w-16 rounded-md border border-border bg-card px-1.5 text-center text-[12.5px] tabular-nums outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                type="number"
                min="0"
                step="0.1"
                autocomplete="off"
                value={p}
                oninput={(e) => {
                  const v = num((e.currentTarget as HTMLInputElement).value);
                  plans[i] = v;
                }}
              />
              %
            </div>
            <div class="text-[12px] text-muted-foreground">未税 <b class="ml-1 tabular-nums text-foreground">{planNet(p)}</b></div>
            <div class="text-[12px] text-muted-foreground">含税 <b class="ml-1 tabular-nums text-foreground">{planGross(p)}</b></div>
            <button
              class="ml-auto grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              type="button"
              title="删除该方案"
              onclick={() => delPlan(i)}>×</button>
          </div>
        {:else}
          <p class="text-[12px] text-muted-foreground">还没有加点方案，点下面按钮添加</p>
        {/each}
      </div>
      <Button variant="outline" size="sm" class="mt-2.5" onclick={addPlan}>+ 加点</Button>
    </Card>

    <Card class="mt-3.5" title="配置字段" desc="各型号按顺序拼成一行，可直接粘到报价单或聊天里">
      <div class="flex items-center gap-2">
        <Input class="font-mono text-[12px]" readonly value={fieldText} />
        <Button variant="outline" size="sm" class="shrink-0" onclick={copyField}>复制</Button>
      </div>
    </Card>
  {/if}

  {#if pop.open}
    <div
      class="fixed z-[9999] overflow-auto rounded-lg border border-border bg-popover p-1 shadow-[0_18px_40px_-16px_rgba(15,23,42,.3)]"
      bind:this={popBox}
      style={`left:${pop.x}px;top:${pop.y}px;width:${pop.w}px;max-height:${pop.maxH}px`}
    >
      {#each pop.items as it, i (i)}
        <div
          class={cn(
            'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5',
            i === pop.active ? 'bg-accent text-accent-foreground' : 'hover:bg-muted',
          )}
          role="presentation"
          onmousedown={(e) => {
            e.preventDefault();
            pickPop(i);
          }}
          onmouseenter={() => {
            pop = { ...pop, active: i };
          }}
        >
          <div class="min-w-0 flex-1">
            <div class="truncate text-[12.5px] font-medium text-foreground">{it.name}</div>
            <div class="truncate text-[11px] text-muted-foreground">{pop.kind === 'model' ? it.spec || '无规格' : it.sub}</div>
          </div>
          {#if pop.kind === 'model'}<div class="shrink-0 text-[12px] tabular-nums text-primary">¥{ctx.fmt(it.price)}</div>{/if}
        </div>
      {:else}
        <div class="px-2 py-2 text-[12px] text-muted-foreground">没有匹配项，可直接手填</div>
      {/each}
    </div>
  {/if}

  {#if pickOpen}
    <Dialog title="从货品库添加到成本表" wide onclose={() => (pickOpen = false)}>
      {#if (ctx.state.products || []).length}
        <div class="overflow-hidden rounded-lg border border-border">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>品名</th>
                <th class={thCls}>规格型号</th>
                <th class={thRightCls}>参考单价（含税）</th>
                <th class={thCls}>备注</th>
                <th class={thRightCls}></th>
              </tr>
            </thead>
            <tbody>
              {#each ctx.state.products as p (p.id)}
                <tr class={rowCls}>
                  <td class={cn(tdCls, 'font-medium text-foreground')}>{p.name}</td>
                  <td class={cn(tdCls, 'font-mono text-[11.5px] text-foreground/75')}>{p.spec || '—'}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>{ctx.fmt(p.price)}</td>
                  <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{p.note || ''}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                    <Button variant="outline" size="xs" onclick={() => addFromProduct(p)}>添加</Button>
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {:else}
        <Empty title="货品库是空的" desc="先在货品库添加，或手动填写明细" icon />
      {/if}
      {#snippet footer()}
        <Button variant="outline" onclick={() => (pickOpen = false)}>关闭</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if quoteOpen}
    <Dialog title="生成报价单" onclose={() => (quoteOpen = false)}>
      <p class="text-[12.5px] text-muted-foreground">客户：<b class="text-foreground">{customerName.trim()}</b></p>
      <div class="mt-2.5 grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/40 px-3.5 py-2.5">
        <div>
          <div class="text-[11px] text-muted-foreground">品名</div>
          <div class="truncate text-[12.5px] text-foreground">{prodName.trim() || cfgName.trim() || '未命名'}</div>
        </div>
        <div>
          <div class="text-[11px] text-muted-foreground">配置名称</div>
          <div class="truncate text-[12.5px] text-foreground">{cfgName.trim() || '配置'}</div>
        </div>
      </div>
      <p class="mt-2.5 text-[11.5px] leading-relaxed text-muted-foreground">
        报价单只带这一行：品名 + 配置名称 + 加点后的含税总价；机箱/主板/CPU 等配件明细是内部成本，<b class="text-foreground">不会写进报价单</b>。
      </p>

      <div class="mt-2.5 space-y-1.5">
        {#each quoteOpts as o, i (i)}
          <div
            class={cn(
              'flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors',
              i === quotePick ? 'border-primary bg-primary/6' : 'border-border hover:bg-muted/40',
            )}
            role="presentation"
            onclick={() => {
              quotePick = i;
            }}
          >
            <span class={cn('grid size-4 place-items-center rounded-full border', i === quotePick ? 'border-primary' : 'border-border')}>
              {#if i === quotePick}<span class="size-2 rounded-full bg-primary"></span>{/if}
            </span>
            <div class="min-w-0 flex-1">
              <div class="text-[12.5px] font-medium text-foreground">{o.label}</div>
              <div class="text-[11px] text-muted-foreground">{o.note}</div>
            </div>
            <div class="text-right">
              <div class="text-[13.5px] font-semibold tabular-nums text-foreground">¥{r1(sum.gross * (1 + o.pct / 100))}</div>
              <div class="text-[10.5px] text-muted-foreground">含税合计</div>
            </div>
          </div>
        {/each}
      </div>

      {#snippet footer()}
        <Button variant="outline" onclick={() => (quoteOpen = false)}>取消</Button>
        <Button disabled={quoting} onclick={doQuote}>{quoting ? '生成中…' : '按所选方案生成'}</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
