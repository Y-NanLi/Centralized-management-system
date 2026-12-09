/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, s as state, p as proxy, i as if_block, B as Button, a as set, f as set_attribute, k as remove_input_defaults, c as clsx, d as cn, o as set_value, e as set_class, b as set_style } from "./button.js";
import { o as onMount, a as onDestroy } from "./index-client.js";
import { b as append, p as pop, c as push, i as first_child, k as text, t as template_effect, g as get, s as sibling, f as from_html, e as child, d as user_derived, n as next, j as set_text, r as reset, h as delegate, o as only_child, m as delegated, q as event, l as comment, x as tick } from "./mount.js";
import { e as each, i as index } from "./each.js";
import { b as bind_this } from "./this.js";
import { P as Page_head } from "./page-head.js";
import { C as Card } from "./card.js";
import { I as Input } from "./input.js";
import { L as Label } from "./label.js";
import { E as Empty } from "./empty.js";
import { D as Dialog } from "./dialog.js";
import { c as tdCls, d as tdRightCls, e as rowCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
var root = from_html(`<!> <!> <!> <!>`, 1);
var root_1 = from_html(`<a class="inline-flex h-9 items-center rounded-md border border-primary/30 bg-primary/8 px-2.5 text-[12px] font-medium text-primary hover:bg-primary/12"> </a>`);
var root_2 = from_html(`<div class="flex flex-wrap items-end gap-3"><div class="w-[250px] space-y-1.5"><!> <div class="relative"><!> <span class="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-muted-foreground">▼</span></div></div> <div class="min-w-[180px] flex-1 space-y-1.5"><!> <!></div> <div class="min-w-[240px] flex-[1.3] space-y-1.5"><!> <!></div> <div class="w-[104px] space-y-1.5"><!> <!></div> <!></div>`);
var root_3 = from_html(`<div class="mb-1 flex flex-wrap gap-1"><span> </span> <span class="text-[10px] text-muted-foreground"> </span></div>`);
var root_4 = from_html(`<span title="参考价还没确认，手填单价才算正式金额">待确认</span>`);
var root_5 = from_html(`<tr class="transition-colors hover:bg-muted/30"><td class="border-b border-border/60 px-1.5 py-1.5"><input class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-[12.5px] text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20" placeholder="配件" autocomplete="off"/></td><td class="border-b border-border/60 px-1.5 py-1.5"><input class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-[12.5px] text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20" placeholder="型号 / 规格" autocomplete="off"/></td><td class="border-b border-border/60 px-1.5 py-1.5"><input class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-center text-[12.5px] tabular-nums text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20" type="number" min="0" step="1" autocomplete="off"/></td><td class="border-b border-border/60 px-1.5 py-1.5"><input class="h-8 w-full rounded-md border border-transparent bg-transparent px-1.5 text-right text-[12.5px] tabular-nums text-foreground outline-none transition-colors hover:border-border focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20" type="number" min="0" step="0.01" autocomplete="off"/></td><td class="border-b border-border/60 px-1.5 py-1.5"><!> <input type="number" min="0" step="0.01" autocomplete="off"/></td><td class="border-b border-border/60 px-2 py-1.5 text-right text-[12.5px] tabular-nums text-foreground"><!></td><td class="border-b border-border/60 px-1 py-1.5 text-center"><button class="grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive" type="button" title="删除本行">×</button></td></tr>`);
var root_6 = from_html(`<div class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-2.5"><!> <!> <span class="ml-auto max-w-[560px] text-[11px] leading-relaxed text-muted-foreground">配件默认九档（机箱 / 主板 / CPU / 内存 / 固态硬盘 / 机械硬盘 / 显卡 / 电源 / 其他），可直接改；型号栏输入关键字才出现货品联想，选中自动补全配件名与单价；<b class="text-foreground">保存时明细会按「档位 + 型号」写进货品库</b>，下次开单直接带出</span></div> <div class="overflow-x-auto"><table class="w-full border-collapse text-[13px]"><thead><tr><th class="h-9 border-b border-border bg-muted/70 px-2 text-left text-[11.5px] font-semibold text-muted-foreground" style="width:16%">配件</th><th class="h-9 border-b border-border bg-muted/70 px-2 text-left text-[11.5px] font-semibold text-muted-foreground" style="width:30%">型号</th><th class="h-9 border-b border-border bg-muted/70 px-2 text-center text-[11.5px] font-semibold text-muted-foreground" style="width:8%">数量</th><th class="h-9 border-b border-border bg-muted/70 px-2 text-right text-[11.5px] font-semibold text-muted-foreground" style="width:13%">未税单价</th><th class="h-9 border-b border-border bg-muted/70 px-2 text-right text-[11.5px] font-semibold text-muted-foreground" style="width:13%">含税单价</th><th class="h-9 border-b border-border bg-muted/70 px-2 text-right text-[11.5px] font-semibold text-muted-foreground" style="width:13%">含税金额</th><th class="h-9 w-10 border-b border-border bg-muted/70"></th></tr></thead><tbody></tbody></table></div> <div class="flex flex-wrap items-center justify-end gap-2.5 border-t border-border bg-muted/40 px-4 py-3"><div class="flex items-baseline gap-2 rounded-lg border border-border bg-card px-3 py-1.5"><span class="text-[11.5px] text-muted-foreground">合计（未税）</span> <b class="text-[15px] font-semibold tabular-nums text-foreground"> </b></div> <div class="flex items-baseline gap-2 rounded-lg border border-primary/30 bg-primary/6 px-3 py-1.5"><span class="text-[11.5px] text-muted-foreground">合计（含税）</span> <b class="text-[15px] font-semibold tabular-nums text-primary"> </b></div></div>`, 1);
var root_7 = from_html(`<div class="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted/30 px-3 py-2"><div class="flex items-center gap-1.5 text-[12.5px] text-foreground">加点 <input class="h-7 w-16 rounded-md border border-border bg-card px-1.5 text-center text-[12.5px] tabular-nums outline-none focus:border-ring focus:ring-2 focus:ring-ring/20" type="number" min="0" step="0.1" autocomplete="off"/> %</div> <div class="text-[12px] text-muted-foreground">未税 <b class="ml-1 tabular-nums text-foreground"> </b></div> <div class="text-[12px] text-muted-foreground">含税 <b class="ml-1 tabular-nums text-foreground"> </b></div> <button class="ml-auto grid size-6 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive" type="button" title="删除该方案">×</button></div>`);
var root_8 = from_html(`<p class="text-[12px] text-muted-foreground">还没有加点方案，点下面按钮添加</p>`);
var root_9 = from_html(`<div class="space-y-2"></div> <!>`, 1);
var root_10 = from_html(`<div class="flex items-center gap-2"><!> <!></div>`);
var root_11 = from_html(`<div class="shrink-0 text-[12px] tabular-nums text-primary"> </div>`);
var root_12 = from_html(`<div role="presentation"><div class="min-w-0 flex-1"><div class="truncate text-[12.5px] font-medium text-foreground"> </div> <div class="truncate text-[11px] text-muted-foreground"> </div></div> <!></div>`);
var root_13 = from_html(`<div class="px-2 py-2 text-[12px] text-muted-foreground">没有匹配项，可直接手填</div>`);
var root_14 = from_html(`<div class="fixed z-[9999] overflow-auto rounded-lg border border-border bg-popover p-1 shadow-[0_18px_40px_-16px_rgba(15,23,42,.3)]"></div>`);
var root_15 = from_html(`<tr><td> </td><td> </td><td> </td><td> </td><td><!></td></tr>`);
var root_16 = from_html(`<div class="overflow-hidden rounded-lg border border-border"><table><thead><tr><th>品名</th><th>规格型号</th><th>参考单价（含税）</th><th>备注</th><th></th></tr></thead><tbody></tbody></table></div>`);
var root_17 = from_html(`<!> <!>`, 1);
var root_18 = from_html(`<span class="size-2 rounded-full bg-primary"></span>`);
var root_19 = from_html(`<div role="presentation"><span><!></span> <div class="min-w-0 flex-1"><div class="text-[12.5px] font-medium text-foreground"> </div> <div class="text-[11px] text-muted-foreground"> </div></div> <div class="text-right"><div class="text-[13.5px] font-semibold tabular-nums text-foreground"> </div> <div class="text-[10.5px] text-muted-foreground">含税合计</div></div></div>`);
var root_20 = from_html(`<p class="text-[12.5px] text-muted-foreground">客户：<b class="text-foreground"> </b></p> <div class="mt-2.5 grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/40 px-3.5 py-2.5"><div><div class="text-[11px] text-muted-foreground">品名</div> <div class="truncate text-[12.5px] text-foreground"> </div></div> <div><div class="text-[11px] text-muted-foreground">配置名称</div> <div class="truncate text-[12.5px] text-foreground"> </div></div></div> <p class="mt-2.5 text-[11.5px] leading-relaxed text-muted-foreground">报价单只带这一行：品名 + 配置名称 + 加点后的含税总价；机箱/主板/CPU 等配件明细是内部成本，<b class="text-foreground">不会写进报价单</b>。</p> <div class="mt-2.5 space-y-1.5"></div>`, 1);
var root_21 = from_html(`<div class="ui-v2"><!> <!> <!> <!> <!></div>`);
function CostEdit($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const id0 = Number($$props.params.get("id")) || 0;
  const PARTS = ["机箱", "主板", "CPU", "内存", "固态硬盘", "机械硬盘", "显卡", "电源", "其他"];
  const num = (v) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };
  const r1 = (v) => (Math.round((num(v) + 1e-9) * 10) / 10).toFixed(1);
  const r2 = (v) => Math.round((num(v) + 1e-9) * 100) / 100;
  function guessPart(p) {
    const text2 = `${p && p.name || ""} ${p && p.spec || ""}`.toLowerCase();
    if (/机箱/.test(text2)) return "机箱";
    if (/主板/.test(text2)) return "主板";
    if (/(cpu|i3-|i5-|i7-|i9-|锐龙|ryzen|至强|xeon)/.test(text2)) return "CPU";
    if (/(内存|ddr)/.test(text2)) return "内存";
    if (/(固态|ssd|nvme|m\.2)/.test(text2)) return "固态硬盘";
    if (/(机械|hdd)/.test(text2)) return "机械硬盘";
    if (/(硬盘|磁盘)/.test(text2)) {
      if (/(^|\D)(500|512|1t|2t|3t|4t|6t|8t)\s*(g|t)/.test(text2)) return "机械硬盘";
      return "固态硬盘";
    }
    if (/(显卡|gtx|rtx|铭鑫)/.test(text2)) return "显卡";
    if (/电源/.test(text2)) return "电源";
    return "其他";
  }
  function nextPart(items2) {
    const used = new Set(items2.map((it) => String(it.part || "").trim()));
    return PARTS.find((p) => !used.has(p)) || "";
  }
  let uniq = 0;
  const mkItem = (o = {}) => ({
    k: "r" + ++uniq,
    part: "",
    model: "",
    qty: "",
    net: 0,
    gross: 0,
    ...o
  });
  const defaultItems = () => PARTS.map((p) => mkItem({ part: p, model: "", qty: "", net: 0, gross: 0 }));
  let loading = state(true);
  let error = state("");
  let saving = state(false);
  let customerId = state("");
  let customerName = state("");
  let cfgName = state("");
  let prodName = state("");
  let taxRate = state(13);
  let items = state(proxy(defaultItems()));
  let plans = state(proxy([5, 15, 25]));
  let quoteNo = state("");
  let quoteId = state(0);
  let recId = state(proxy(id0));
  const rate = user_derived(() => num(get(taxRate)) / 100);
  const isRef = (it) => !!(it && it.ref && it.ref.at);
  const qtyOf = (it) => num(it.qty) || 1;
  const sum = user_derived(() => {
    let net = 0, gross = 0;
    for (const it of get(items)) {
      if (isRef(it)) continue;
      net += qtyOf(it) * num(it.net);
      gross += qtyOf(it) * num(it.gross);
    }
    return { net, gross };
  });
  const fieldText = user_derived(() => get(items).map((it) => String(it.model || "").trim()).filter(Boolean).join("/"));
  const filledItems = () => get(items).filter((it) => String(it.model || "").trim() || num(it.gross) || num(it.net));
  const confirmedItems = () => filledItems().filter((it) => !isRef(it) && String(it.model || "").trim());
  function refDays(it) {
    const days = Math.floor((Date.now() - Date.parse(it.ref.at)) / 864e5);
    return Number.isFinite(days) ? days : 0;
  }
  function refCls(it) {
    const days = refDays(it);
    if (days < 3) return "grey";
    return days >= 15 ? "red" : days >= 7 ? "amber" : "grey";
  }
  function refText(it) {
    const days = refDays(it);
    return days >= 3 ? `此金额${days}日未更新` : "参考价待确认";
  }
  function refProd(it) {
    return (ctx().state.products || []).find((p) => String(p.id) === String(it.ref.pid)) || null;
  }
  function refCost(it) {
    const p = refProd(it);
    const c = p ? num(p.cost) : 0;
    return "成本价格：" + (c > 0 ? c.toLocaleString("zh-CN", { maximumFractionDigits: 2 }) : "未录");
  }
  function refPrice(it) {
    const p = refProd(it);
    const v = p ? num(p.price) : num(it.gross);
    return "参考价格：" + (v > 0 ? v.toLocaleString("zh-CN", { maximumFractionDigits: 2 }) : "未录");
  }
  const pendingPrices = /* @__PURE__ */ new Map();
  function queuePrice(pid, price) {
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
        const r = await ctx().api(`/products/${pid}/price`, { method: "POST", body: { price } });
        const idx = (ctx().state.products || []).findIndex((x) => String(x.id) === String(pid));
        if (idx >= 0) ctx().state.products[idx] = { ...ctx().state.products[idx], ...r };
        n += 1;
      } catch {
      }
    }
    return n;
  }
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      if (id0) {
        const rec = await ctx().api("/costs/" + id0);
        set(customerId, rec.customer_id || "", true);
        set(customerName, rec.customer_name || "", true);
        set(cfgName, rec.name || "", true);
        set(prodName, rec.product_name || "", true);
        set(taxRate, rec.tax_rate != null ? num(rec.tax_rate) : 13, true);
        set(
          items,
          rec.items && rec.items.length ? rec.items.map((it) => mkItem({ ...it })) : defaultItems(),
          true
        );
        set(plans, rec.plans && rec.plans.length ? rec.plans.map((p) => num(p)) : [5, 15, 25], true);
        set(quoteNo, rec.quote_no || "", true);
        set(quoteId, rec.quote_id || 0, true);
      }
    } catch (e) {
      set(error, String(e?.message || e || "加载失败"), true);
    } finally {
      set(loading, false);
      $$props.onReady?.();
    }
  }
  onMount(() => {
    load();
    window.addEventListener("scroll", closePop, true);
    window.addEventListener("resize", closePop);
  });
  onDestroy(() => {
    window.removeEventListener("scroll", closePop, true);
    window.removeEventListener("resize", closePop);
  });
  let pop$1 = state(proxy({
    open: false,
    kind: "model",
    row: -1,
    items: [],
    x: 0,
    y: 0,
    w: 0,
    active: 0,
    maxH: 260
  }));
  let popBox = state(null);
  function closePop() {
    if (get(pop$1).open) set(pop$1, { ...get(pop$1), open: false, items: [], active: 0 }, true);
  }
  function placePop(el) {
    const r = el.getBoundingClientRect();
    const w = Math.max(280, Math.min(480, Math.max(r.width, 280) + 80));
    const y = Math.min(r.bottom + 6, Math.max(8, window.innerHeight - get(pop$1).maxH - 10));
    set(
      pop$1,
      {
        ...get(pop$1),
        x: Math.max(8, Math.min(r.left, window.innerWidth - w - 8)),
        y,
        w
      },
      true
    );
  }
  function productItems(kw) {
    const key = String(kw || "").trim().toLowerCase();
    if (!key) return [];
    const list = (ctx().state.products || []).filter((p) => `${p.name} ${p.spec || ""}`.toLowerCase().includes(key));
    return list.sort((a, b) => num(b.price) - num(a.price)).slice(0, 40);
  }
  function openModelPop(e, row) {
    const el = e.currentTarget;
    const list = productItems(el.value);
    if (!String(el.value || "").trim()) {
      closePop();
      return;
    }
    set(
      pop$1,
      {
        open: true,
        kind: "model",
        row,
        items: list,
        x: 0,
        y: 0,
        w: 0,
        active: 0,
        maxH: 260
      },
      true
    );
    placePop(el);
  }
  function applyProduct(row, p) {
    const it = get(items)[row];
    if (!it) return;
    it.part = guessPart(p);
    it.model = p.spec || p.name;
    const g = num(p.price);
    it.gross = g;
    it.net = Number(r1(g / (1 + get(rate))));
    it.ref = { pid: p.id || 0, at: p.updated_at || (/* @__PURE__ */ new Date()).toISOString() };
    const dup = get(items).findIndex((x, j) => j !== row && String(x.part || "").trim() === it.part && !String(x.model || "").trim() && !num(x.gross) && !num(x.net));
    if (dup >= 0) get(items).splice(dup, 1);
    closePop();
  }
  function customerItems(kw) {
    const key = String(kw || "").trim().toLowerCase();
    const list = (ctx().state.customers || []).filter((c) => String(c.name || "").toLowerCase().includes(key)).slice(0, 40);
    return [{ id: "", name: "不关联客户", sub: "保留手填的名称，生成报价单时自动建档" }].concat(list.map((c) => ({
      id: c.id,
      name: c.name,
      sub: [c.contact, c.phone].filter(Boolean).join(" · ") || "客户档案"
    })));
  }
  function openCustPop(e) {
    const el = e.currentTarget;
    if (!String(el.value || "").trim()) {
      closePop();
      return;
    }
    set(
      pop$1,
      {
        open: true,
        kind: "cust",
        row: -1,
        items: customerItems(el.value),
        x: 0,
        y: 0,
        w: 0,
        active: 0,
        maxH: 280
      },
      true
    );
    placePop(el);
  }
  function applyCustomer(i) {
    const c = get(pop$1).items[i];
    if (!c) return;
    if (c.id) {
      set(customerId, c.id, true);
      set(customerName, c.name, true);
    } else {
      set(customerId, "");
      set(customerName, get(customerName).trim(), true);
    }
    closePop();
  }
  function pickPop(i) {
    if (get(pop$1).kind === "model") applyProduct(get(pop$1).row, get(pop$1).items[i]);
    else applyCustomer(i);
  }
  function popKey(e) {
    if (!get(pop$1).open) return;
    const n = get(pop$1).items.length;
    if (!n) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      set(
        pop$1,
        {
          ...get(pop$1),
          active: (get(pop$1).active + (e.key === "ArrowDown" ? 1 : -1) + n) % n
        },
        true
      );
      tick().then(() => {
        const box = get(popBox);
        const el = box && box.querySelector(".ac-item.active");
        if (el) el.scrollIntoView({ block: "nearest" });
      });
    } else if (e.key === "Enter") {
      e.preventDefault();
      pickPop(get(pop$1).active);
    } else if (e.key === "Escape") {
      closePop();
    }
  }
  function editField(it, f, v) {
    it[f] = v;
  }
  function editNet(it, v) {
    it.net = v === "" ? "" : num(v);
    if (v !== "") {
      it.gross = Number(r1(num(v) * (1 + get(rate))));
      confirmRef(it);
    }
  }
  function editGross(it, v) {
    it.gross = v === "" ? "" : num(v);
    if (v !== "") {
      it.net = Number(r1(num(v) / (1 + get(rate))));
      confirmRef(it);
    }
  }
  function confirmRef(it) {
    if (!isRef(it)) return;
    queuePrice(it.ref.pid, num(it.gross) || num(it.net) * (1 + get(rate)));
    it.ref = null;
  }
  function addRow() {
    set(
      items,
      get(items).concat([
        mkItem({
          part: nextPart(get(items)),
          model: "",
          qty: "",
          net: 0,
          gross: 0
        })
      ]),
      true
    );
  }
  function delRow(i) {
    closePop();
    const next2 = get(items).slice();
    next2.splice(i, 1);
    set(items, next2.length ? next2 : defaultItems(), true);
  }
  function addPlan() {
    set(
      plans,
      get(plans).concat([
        get(plans).length ? num(get(plans)[get(plans).length - 1]) + 5 : 15
      ]),
      true
    );
  }
  function delPlan(i) {
    const next2 = get(plans).slice();
    next2.splice(i, 1);
    set(plans, next2, true);
  }
  function planNet(p) {
    return r1(get(sum).net * (1 + num(p) / 100));
  }
  function planGross(p) {
    return r1(get(sum).gross * (1 + num(p) / 100));
  }
  let pickOpen = state(false);
  let quoting = state(false);
  function openPick() {
    set(pickOpen, true);
  }
  function addFromProduct(p) {
    const g = num(p.price);
    set(
      items,
      get(items).concat([
        mkItem({
          part: guessPart(p),
          model: p.spec || p.name,
          qty: "",
          gross: g,
          net: Number(r1(g / (1 + get(rate))))
        })
      ]),
      true
    );
    if (get(items).length === 2 && !get(items)[0].part && !get(items)[0].model) get(items).shift();
    ctx().toast(`已添加 ${p.name}`);
  }
  function syncedText(r) {
    const bits = [];
    if (r.parts_synced) bits.push(`${r.parts_synced} 条配件`);
    if (r.synced) bits.push(`${r.synced} 条参考单价`);
    return bits.length ? `，货品库同步 ${bits.join("、")}` : "";
  }
  async function save() {
    const body = {
      id: get(recId) || void 0,
      name: get(cfgName).trim(),
      product_name: get(prodName).trim(),
      customer_id: get(customerId) || null,
      customer_name: get(customerName).trim(),
      tax_rate: num(get(taxRate)),
      items: filledItems(),
      plans: get(plans)
    };
    const r = await ctx().api("/costs", { method: "POST", body });
    set(recId, r.id, true);
    set(quoteNo, r.quote_no || get(quoteNo), true);
    set(quoteId, r.quote_id || get(quoteId), true);
    history.replaceState(null, "", "#/cost/edit?id=" + r.id);
    r.synced = await flushPrices();
    return r;
  }
  async function doSave() {
    set(saving, true);
    try {
      const r = await save();
      ctx().toast("已保存" + syncedText(r));
    } catch (e) {
      ctx().toast(e.message, true);
    } finally {
      set(saving, false);
    }
  }
  let quoteOpen = state(false);
  let quotePick = state(1);
  const quoteOpts = user_derived(() => [{ pct: 0, label: "不加点", note: "按成本价报价" }].concat(get(plans).map((p) => ({ pct: num(p), label: `加点 ${num(p)}%`, note: "按加点后单价报价" }))));
  function openQuote() {
    if (!get(sum).gross) {
      ctx().toast("还没填单价，先把成本填好再生成报价单", true);
      return;
    }
    if (!get(customerName).trim()) {
      ctx().toast("生成报价单前先选客户或填写客户名称", true);
      return;
    }
    set(quotePick, get(quoteOpts).length > 1 ? 1 : 0, true);
    set(quoteOpen, true);
  }
  async function doQuote() {
    const opt = get(quoteOpts)[get(quotePick)];
    set(quoting, true);
    try {
      const saved = await save();
      const r = await ctx().api(`/costs/${get(recId)}/quote`, { method: "POST", body: { plan_pct: opt.pct } });
      set(quoteOpen, false);
      ctx().toast(`已按「${opt.label}」生成报价单 ${r.doc_no}` + syncedText(saved));
      ctx().nav("#/doc?id=" + r.id);
    } catch (e) {
      set(quoting, false);
      ctx().toast(e.message, true);
    }
  }
  async function copyField() {
    if (!get(fieldText)) {
      ctx().toast("型号为空，先填明细", true);
      return;
    }
    try {
      await navigator.clipboard.writeText(get(fieldText));
      ctx().toast("已复制");
    } catch {
      ctx().toast("复制失败，请手动选中", true);
    }
  }
  let XLSX_LOADING = null;
  function loadXlsx() {
    const w = window;
    if (w.XLSX) return Promise.resolve(w.XLSX);
    if (XLSX_LOADING) return XLSX_LOADING;
    XLSX_LOADING = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "/vendor/xlsx/xlsx.style.min.js";
      s.onload = () => resolve(w.XLSX);
      s.onerror = () => {
        XLSX_LOADING = null;
        reject(new Error("Excel 组件加载失败，请刷新重试"));
      };
      document.head.appendChild(s);
    });
    return XLSX_LOADING;
  }
  async function exportXlsx() {
    try {
      const XLSX = await loadXlsx();
      const t = { net: get(sum).net, gross: get(sum).gross };
      const list = confirmedItems().map((it) => ({
        part: String(it.part || "").trim(),
        model: String(it.model || "").trim(),
        qty: qtyOf(it),
        net: num(it.net) || "-",
        gross: num(it.gross) || "-",
        line: qtyOf(it) * num(it.gross)
      }));
      const planRows = get(plans).map((p) => ({ label: `${p}点`, amount: r2(t.gross * (1 + num(p) / 100)) }));
      const custName = get(customerName).trim();
      const cfg = get(cfgName).trim();
      const prod = get(prodName).trim();
      const infoRows = [];
      if (custName) infoRows.push(`客户名称：${custName}`);
      if (prod) infoRows.push(`品名：${prod}`);
      if (cfg) infoRows.push(cfg);
      const headerRow = infoRows.length ? infoRows.length + 1 : 0;
      const firstRow = headerRow + 1;
      const nRow = list.length;
      const totalRow = firstRow + nRow;
      const blankA = totalRow + 1;
      const planStart = blankA + 1;
      const aoa = infoRows.map((text2) => [text2]);
      if (infoRows.length) aoa.push(["", "", "", "", "", ""]);
      aoa.push(["配件", "型号", "数量", "未税单价", "含税单价", "含税金额"]);
      list.forEach((it) => aoa.push([it.part, it.model, it.qty, it.net, it.gross, r1(it.line)]));
      aoa.push(["合计", "", "", "", "", r1(t.gross)]);
      aoa.push(["", "", "", "", "", ""]);
      planRows.forEach((p) => aoa.push(["", "", "", "", p.label, p.amount === 0 ? "-" : p.amount]));
      if (!planRows.length) aoa.push(["", "", "", "", "", ""]);
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      ws["!cols"] = [
        { wch: 14 },
        { wch: 24 },
        { wch: 6 },
        { wch: 11 },
        { wch: 11 },
        { wch: 12 }
      ];
      ws["!margins"] = {
        left: 0.25,
        right: 0.25,
        top: 0.4,
        bottom: 0.4,
        header: 0.2,
        footer: 0.2
      };
      const heights = [];
      for (let i = 0; i < headerRow; i += 1) heights.push({ hpt: 20 });
      heights.push({ hpt: 22 });
      ws["!rows"] = heights;
      const thin = { style: "thin", color: { rgb: "FFB7C6C0" } };
      const bd = { top: thin, bottom: thin, left: thin, right: thin };
      const st = (r, c, s) => {
        const addr = XLSX.utils.encode_cell({ r, c });
        if (!ws[addr]) ws[addr] = { t: "s", v: "" };
        ws[addr].s = s;
      };
      for (let c = 0; c <= 5; c += 1) {
        st(headerRow, c, {
          font: { bold: true, color: { rgb: "FF1F2A26" } },
          fill: { fgColor: { rgb: "FFE7F1EE" } },
          alignment: { horizontal: c <= 1 ? "left" : "center", vertical: "center" },
          border: bd
        });
      }
      for (let r = firstRow; r < firstRow + nRow; r += 1) {
        for (let c = 0; c <= 5; c += 1) {
          const s = {
            alignment: { horizontal: c <= 1 ? "left" : "right", vertical: "center" },
            border: bd
          };
          if (c === 0) s.font = { bold: true };
          if (c >= 3) s.numFmt = "0.0";
          st(r, c, s);
        }
      }
      st(totalRow, 5, {
        font: { bold: true },
        alignment: { horizontal: "right", vertical: "center" },
        numFmt: "0.0"
      });
      planRows.forEach((p, i) => {
        st(planStart + i, 4, { alignment: { horizontal: "left", vertical: "center" } });
        st(planStart + i, 5, {
          alignment: { horizontal: "right", vertical: "center" },
          numFmt: "0.0"
        });
      });
      const merges = [];
      infoRows.forEach((text2, i) => {
        st(i, 0, {
          font: { bold: i < 2, size: i === 0 ? 12 : 11 },
          alignment: { horizontal: "left", vertical: "center" }
        });
        merges.push({ s: { r: i, c: 0 }, e: { r: i, c: 5 } });
      });
      if (merges.length) ws["!merges"] = merges;
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "配置成本");
      const safe = (x) => String(x || "").replace(/[\\/:*?"<>|]/g, "-").trim();
      const base = safe(custName) ? `${safe(custName)}-${safe(cfg) || "配置成本"}` : safe(cfg) || "配置成本";
      XLSX.writeFile(wb, base + ".xlsx", { bookType: "xlsx" });
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  var div = root_21();
  var node = child(div);
  {
    let $0 = user_derived(() => id0 ? "编辑成本表" : "新建成本表");
    Page_head(node, {
      get title() {
        return get($0);
      },
      desc: "未税与含税按税点自动联动 · 明细可从货品库带出 · 加点后可一键生成报价单",
      children: ($$anchor2, $$slotProps) => {
        var fragment = root();
        var node_1 = first_child(fragment);
        Button(node_1, {
          variant: "outline",
          onclick: () => ctx().nav("#/cost"),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_1 = text("返回列表");
            append($$anchor3, text_1);
          },
          $$slots: { default: true }
        });
        var node_2 = sibling(node_1, 2);
        Button(node_2, {
          variant: "outline",
          onclick: exportXlsx,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_2 = text("导出 Excel");
            append($$anchor3, text_2);
          },
          $$slots: { default: true }
        });
        var node_3 = sibling(node_2, 2);
        Button(node_3, {
          variant: "outline",
          get disabled() {
            return get(saving);
          },
          onclick: doSave,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_3 = text();
            template_effect(() => set_text(text_3, get(saving) ? "保存中…" : "保存"));
            append($$anchor3, text_3);
          },
          $$slots: { default: true }
        });
        var node_4 = sibling(node_3, 2);
        Button(node_4, {
          onclick: openQuote,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_4 = text("生成报价单");
            append($$anchor3, text_4);
          },
          $$slots: { default: true }
        });
        append($$anchor2, fragment);
      },
      $$slots: { default: true }
    });
  }
  var node_5 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, {
            title: "加载失败",
            get desc() {
              return get(error);
            },
            icon: true
          });
        },
        $$slots: { default: true }
      });
    };
    var consequent_1 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在加载成本表…" });
        },
        $$slots: { default: true }
      });
    };
    var alternate_1 = ($$anchor2) => {
      var fragment_6 = root();
      var node_6 = first_child(fragment_6);
      Card(node_6, {
        children: ($$anchor3, $$slotProps) => {
          var div_1 = root_2();
          var div_2 = child(div_1);
          var node_7 = child(div_2);
          Label(node_7, {
            for: "ce-cust",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_5 = text("客户");
              append($$anchor4, text_5);
            },
            $$slots: { default: true }
          });
          var div_3 = sibling(node_7, 2);
          var node_8 = child(div_3);
          Input(node_8, {
            id: "ce-cust",
            class: "pr-7",
            autocomplete: "off",
            placeholder: "输入客户名会联想，也可直接填",
            oninput: (e) => {
              set(customerId, "");
              openCustPop(e);
            },
            onfocus: (e) => openCustPop(e),
            onkeydown: popKey,
            onblur: () => setTimeout(closePop, 140),
            get value() {
              return get(customerName);
            },
            set value($$value) {
              set(customerName, $$value, true);
            }
          });
          next(2);
          reset(div_3);
          reset(div_2);
          var div_4 = sibling(div_2, 2);
          var node_9 = child(div_4);
          Label(node_9, {
            for: "ce-prod",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_6 = text("品名（报价单名称列）");
              append($$anchor4, text_6);
            },
            $$slots: { default: true }
          });
          var node_10 = sibling(node_9, 2);
          Input(node_10, {
            id: "ce-prod",
            autocomplete: "off",
            placeholder: "如 工控机整机 / 鹿鸣机器人主机",
            get value() {
              return get(prodName);
            },
            set value($$value) {
              set(prodName, $$value, true);
            }
          });
          reset(div_4);
          var div_5 = sibling(div_4, 2);
          var node_11 = child(div_5);
          Label(node_11, {
            for: "ce-cfg",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_7 = text("配置名称（导出与报价单型号列）");
              append($$anchor4, text_7);
            },
            $$slots: { default: true }
          });
          var node_12 = sibling(node_11, 2);
          Input(node_12, {
            id: "ce-cfg",
            autocomplete: "off",
            placeholder: "如 I5-12500/DDR4 16G/RTX3060",
            get value() {
              return get(cfgName);
            },
            set value($$value) {
              set(cfgName, $$value, true);
            }
          });
          reset(div_5);
          var div_6 = sibling(div_5, 2);
          var node_13 = child(div_6);
          Label(node_13, {
            for: "ce-tax",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_8 = text("税点（%）");
              append($$anchor4, text_8);
            },
            $$slots: { default: true }
          });
          var node_14 = sibling(node_13, 2);
          Input(node_14, {
            id: "ce-tax",
            type: "number",
            min: "0",
            step: "0.01",
            get value() {
              return get(taxRate);
            },
            set value($$value) {
              set(taxRate, $$value, true);
            }
          });
          reset(div_6);
          var node_15 = sibling(div_6, 2);
          {
            var consequent_2 = ($$anchor4) => {
              var a_1 = root_1();
              var text_9 = only_child(a_1);
              template_effect(() => {
                set_attribute(a_1, "href", `#/doc?id=${get(quoteId)}`);
                set_text(text_9, `已生成 ${get(quoteNo) ?? ""}`);
              });
              append($$anchor4, a_1);
            };
            if_block(node_15, ($$render) => {
              if (get(quoteNo)) $$render(consequent_2);
            });
          }
          reset(div_1);
          append($$anchor3, div_1);
        },
        $$slots: { default: true }
      });
      var node_16 = sibling(node_6, 2);
      Card(node_16, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_7 = root_6();
          var div_7 = first_child(fragment_7);
          var node_17 = child(div_7);
          Button(node_17, {
            variant: "outline",
            size: "sm",
            onclick: openPick,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_10 = text("从货品库添加");
              append($$anchor4, text_10);
            },
            $$slots: { default: true }
          });
          var node_18 = sibling(node_17, 2);
          Button(node_18, {
            variant: "outline",
            size: "sm",
            onclick: addRow,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_11 = text("+ 添加一行");
              append($$anchor4, text_11);
            },
            $$slots: { default: true }
          });
          next(2);
          reset(div_7);
          var div_8 = sibling(div_7, 2);
          var table = child(div_8);
          var tbody = sibling(child(table));
          each(tbody, 23, () => get(items), (it) => it.k, ($$anchor4, it, i) => {
            var tr = root_5();
            var td = child(tr);
            var input = child(td);
            remove_input_defaults(input);
            reset(td);
            var td_1 = sibling(td);
            var input_1 = child(td_1);
            remove_input_defaults(input_1);
            reset(td_1);
            var td_2 = sibling(td_1);
            var input_2 = child(td_2);
            remove_input_defaults(input_2);
            reset(td_2);
            var td_3 = sibling(td_2);
            var input_3 = child(td_3);
            remove_input_defaults(input_3);
            reset(td_3);
            var td_4 = sibling(td_3);
            var node_19 = child(td_4);
            {
              var consequent_3 = ($$anchor5) => {
                var div_9 = root_3();
                var span = child(div_9);
                var text_12 = only_child(span, true);
                var span_1 = sibling(span, 2);
                var text_13 = only_child(span_1);
                reset(div_9);
                template_effect(
                  ($0, $1, $2, $3, $4) => {
                    set_class(span, 1, $0);
                    set_attribute(span, "title", $1);
                    set_text(text_12, $2);
                    set_text(text_13, `${$3 ?? ""} · ${$4 ?? ""}`);
                  },
                  [
                    () => clsx(cn("inline-flex items-center rounded-[4px] px-1 py-px text-[10px] font-medium", refCls(get(it)) === "red" ? "bg-destructive/10 text-destructive" : refCls(get(it)) === "amber" ? "bg-warning/12 text-warning" : "bg-muted text-muted-foreground")),
                    () => `${refText(get(it))} · 点一下可以自己填价`,
                    () => refText(get(it)),
                    () => refCost(get(it)),
                    () => refPrice(get(it))
                  ]
                );
                append($$anchor5, div_9);
              };
              var d = user_derived(() => isRef(get(it)));
              if_block(node_19, ($$render) => {
                if (get(d)) $$render(consequent_3);
              });
            }
            var input_4 = sibling(node_19, 2);
            remove_input_defaults(input_4);
            reset(td_4);
            var td_5 = sibling(td_4);
            var node_20 = child(td_5);
            {
              var consequent_4 = ($$anchor5) => {
                var span_2 = root_4();
                template_effect(($0) => set_class(span_2, 1, $0), [
                  () => clsx(cn("text-[11px]", refCls(get(it)) === "red" ? "text-destructive" : "text-muted-foreground"))
                ]);
                append($$anchor5, span_2);
              };
              var d_1 = user_derived(() => isRef(get(it)));
              var alternate = ($$anchor5) => {
                var text_14 = text();
                template_effect(($0) => set_text(text_14, $0), [() => r1(qtyOf(get(it)) * num(get(it).gross))]);
                append($$anchor5, text_14);
              };
              if_block(node_20, ($$render) => {
                if (get(d_1)) $$render(consequent_4);
                else $$render(alternate, -1);
              });
            }
            reset(td_5);
            var td_6 = sibling(td_5);
            var button = only_child(td_6);
            reset(tr);
            template_effect(
              ($0) => {
                set_value(input, get(it).part || "");
                set_value(input_1, get(it).model || "");
                set_value(input_2, get(it).qty == null ? "" : get(it).qty);
                set_value(input_3, get(it).net || "");
                set_class(input_4, 1, $0);
                set_value(input_4, get(it).gross || "");
              },
              [
                () => clsx(cn("h-8 w-full rounded-md border bg-transparent px-1.5 text-right text-[12.5px] tabular-nums text-foreground outline-none transition-colors focus:border-ring focus:bg-card focus:ring-2 focus:ring-ring/20", isRef(get(it)) ? "border-dashed border-border text-muted-foreground" : "border-transparent hover:border-border"))
              ]
            );
            delegated("input", input, (e) => editField(get(it), "part", e.currentTarget.value));
            delegated("input", input_1, (e) => {
              editField(get(it), "model", e.currentTarget.value);
              openModelPop(e, get(i));
            });
            event("focus", input_1, (e) => openModelPop(e, get(i)));
            delegated("keydown", input_1, popKey);
            event("blur", input_1, () => setTimeout(closePop, 140));
            delegated("input", input_2, (e) => editField(get(it), "qty", e.currentTarget.value));
            delegated("input", input_3, (e) => editNet(get(it), e.currentTarget.value));
            delegated("input", input_4, (e) => editGross(get(it), e.currentTarget.value));
            delegated("click", button, () => delRow(get(i)));
            append($$anchor4, tr);
          });
          reset(tbody);
          reset(table);
          reset(div_8);
          var div_10 = sibling(div_8, 2);
          var div_11 = child(div_10);
          var b_1 = sibling(child(div_11), 2);
          var text_15 = only_child(b_1, true);
          reset(div_11);
          var div_12 = sibling(div_11, 2);
          var b_2 = sibling(child(div_12), 2);
          var text_16 = only_child(b_2, true);
          reset(div_12);
          reset(div_10);
          template_effect(
            ($0, $1) => {
              set_text(text_15, $0);
              set_text(text_16, $1);
            },
            [() => r1(get(sum).net), () => r1(get(sum).gross)]
          );
          append($$anchor3, fragment_7);
        },
        $$slots: { default: true }
      });
      var node_21 = sibling(node_16, 2);
      Card(node_21, {
        class: "mt-3.5",
        title: "加点方案",
        desc: "生成报价单时可任选一档",
        children: ($$anchor3, $$slotProps) => {
          var fragment_9 = root_9();
          var div_13 = first_child(fragment_9);
          each(
            div_13,
            21,
            () => get(plans),
            index,
            ($$anchor4, p, i) => {
              var div_14 = root_7();
              var div_15 = child(div_14);
              var input_5 = sibling(child(div_15));
              remove_input_defaults(input_5);
              next();
              reset(div_15);
              var div_16 = sibling(div_15, 2);
              var b_3 = sibling(child(div_16));
              var text_17 = only_child(b_3, true);
              reset(div_16);
              var div_17 = sibling(div_16, 2);
              var b_4 = sibling(child(div_17));
              var text_18 = only_child(b_4, true);
              reset(div_17);
              var button_1 = sibling(div_17, 2);
              reset(div_14);
              template_effect(
                ($0, $1) => {
                  set_value(input_5, get(p));
                  set_text(text_17, $0);
                  set_text(text_18, $1);
                },
                [() => planNet(get(p)), () => planGross(get(p))]
              );
              delegated("input", input_5, (e) => {
                const v = num(e.currentTarget.value);
                get(plans)[i] = v;
              });
              delegated("click", button_1, () => delPlan(i));
              append($$anchor4, div_14);
            },
            ($$anchor4) => {
              var p_1 = root_8();
              append($$anchor4, p_1);
            }
          );
          reset(div_13);
          var node_22 = sibling(div_13, 2);
          Button(node_22, {
            variant: "outline",
            size: "sm",
            class: "mt-2.5",
            onclick: addPlan,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_19 = text("+ 加点");
              append($$anchor4, text_19);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_9);
        },
        $$slots: { default: true }
      });
      var node_23 = sibling(node_21, 2);
      Card(node_23, {
        class: "mt-3.5",
        title: "配置字段",
        desc: "各型号按顺序拼成一行，可直接粘到报价单或聊天里",
        children: ($$anchor3, $$slotProps) => {
          var div_18 = root_10();
          var node_24 = child(div_18);
          Input(node_24, {
            class: "font-mono text-[12px]",
            readonly: true,
            get value() {
              return get(fieldText);
            }
          });
          var node_25 = sibling(node_24, 2);
          Button(node_25, {
            variant: "outline",
            size: "sm",
            class: "shrink-0",
            onclick: copyField,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_20 = text("复制");
              append($$anchor4, text_20);
            },
            $$slots: { default: true }
          });
          reset(div_18);
          append($$anchor3, div_18);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_6);
    };
    if_block(node_5, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading)) $$render(consequent_1, 1);
      else $$render(alternate_1, -1);
    });
  }
  var node_26 = sibling(node_5, 2);
  {
    var consequent_6 = ($$anchor2) => {
      var div_19 = root_14();
      each(
        div_19,
        21,
        () => get(pop$1).items,
        index,
        ($$anchor3, it, i) => {
          var div_20 = root_12();
          var div_21 = child(div_20);
          var div_22 = child(div_21);
          var text_21 = only_child(div_22, true);
          var div_23 = sibling(div_22, 2);
          var text_22 = only_child(div_23, true);
          reset(div_21);
          var node_27 = sibling(div_21, 2);
          {
            var consequent_5 = ($$anchor4) => {
              var div_24 = root_11();
              var text_23 = only_child(div_24);
              template_effect(($0) => set_text(text_23, `¥${$0 ?? ""}`), [() => ctx().fmt(get(it).price)]);
              append($$anchor4, div_24);
            };
            if_block(node_27, ($$render) => {
              if (get(pop$1).kind === "model") $$render(consequent_5);
            });
          }
          reset(div_20);
          template_effect(
            ($0) => {
              set_class(div_20, 1, $0);
              set_text(text_21, get(it).name);
              set_text(text_22, get(pop$1).kind === "model" ? get(it).spec || "无规格" : get(it).sub);
            },
            [
              () => clsx(cn("flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5", i === get(pop$1).active ? "bg-accent text-accent-foreground" : "hover:bg-muted"))
            ]
          );
          delegated("mousedown", div_20, (e) => {
            e.preventDefault();
            pickPop(i);
          });
          event("mouseenter", div_20, () => {
            set(pop$1, { ...get(pop$1), active: i }, true);
          });
          append($$anchor3, div_20);
        },
        ($$anchor3) => {
          var div_25 = root_13();
          append($$anchor3, div_25);
        }
      );
      reset(div_19);
      bind_this(div_19, ($$value) => set(popBox, $$value), () => get(popBox));
      template_effect(() => set_style(div_19, `left:${get(pop$1).x}px;top:${get(pop$1).y}px;width:${get(pop$1).w}px;max-height:${get(pop$1).maxH}px`));
      append($$anchor2, div_19);
    };
    if_block(node_26, ($$render) => {
      if (get(pop$1).open) $$render(consequent_6);
    });
  }
  var node_28 = sibling(node_26, 2);
  {
    var consequent_8 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            onclick: () => set(pickOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_24 = text("关闭");
              append($$anchor4, text_24);
            },
            $$slots: { default: true }
          });
        };
        Dialog($$anchor2, {
          title: "从货品库添加到成本表",
          wide: true,
          onclose: () => set(pickOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_12 = comment();
            var node_29 = first_child(fragment_12);
            {
              var consequent_7 = ($$anchor4) => {
                var div_26 = root_16();
                var table_1 = child(div_26);
                var thead = child(table_1);
                var tr_1 = child(thead);
                var th = child(tr_1);
                var th_1 = sibling(th);
                var th_2 = sibling(th_1);
                var th_3 = sibling(th_2);
                var th_4 = sibling(th_3);
                reset(tr_1);
                reset(thead);
                var tbody_1 = sibling(thead);
                each(tbody_1, 21, () => ctx().state.products, (p) => p.id, ($$anchor5, p) => {
                  var tr_2 = root_15();
                  var td_7 = child(tr_2);
                  var text_25 = only_child(td_7, true);
                  var td_8 = sibling(td_7);
                  var text_26 = only_child(td_8, true);
                  var td_9 = sibling(td_8);
                  var text_27 = only_child(td_9, true);
                  var td_10 = sibling(td_9);
                  var text_28 = only_child(td_10, true);
                  var td_11 = sibling(td_10);
                  var node_30 = child(td_11);
                  Button(node_30, {
                    variant: "outline",
                    size: "xs",
                    onclick: () => addFromProduct(get(p)),
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_29 = text("添加");
                      append($$anchor6, text_29);
                    },
                    $$slots: { default: true }
                  });
                  reset(td_11);
                  reset(tr_2);
                  template_effect(
                    ($0, $1, $2, $3, $4, $5) => {
                      set_class(tr_2, 1, clsx(rowCls));
                      set_class(td_7, 1, $0);
                      set_text(text_25, get(p).name);
                      set_class(td_8, 1, $1);
                      set_text(text_26, get(p).spec || "—");
                      set_class(td_9, 1, $2);
                      set_text(text_27, $3);
                      set_class(td_10, 1, $4);
                      set_text(text_28, get(p).note || "");
                      set_class(td_11, 1, $5);
                    },
                    [
                      () => clsx(cn(tdCls, "font-medium text-foreground")),
                      () => clsx(cn(tdCls, "font-mono text-[11.5px] text-foreground/75")),
                      () => clsx(cn(tdRightCls, "whitespace-nowrap")),
                      () => ctx().fmt(get(p).price),
                      () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                      () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                    ]
                  );
                  append($$anchor5, tr_2);
                });
                reset(tbody_1);
                reset(table_1);
                reset(div_26);
                template_effect(() => {
                  set_class(table_1, 1, clsx(tableCls));
                  set_class(th, 1, clsx(thCls));
                  set_class(th_1, 1, clsx(thCls));
                  set_class(th_2, 1, clsx(thRightCls));
                  set_class(th_3, 1, clsx(thCls));
                  set_class(th_4, 1, clsx(thRightCls));
                });
                append($$anchor4, div_26);
              };
              var alternate_2 = ($$anchor4) => {
                Empty($$anchor4, { title: "货品库是空的", desc: "先在货品库添加，或手动填写明细", icon: true });
              };
              if_block(node_29, ($$render) => {
                if ((ctx().state.products || []).length) $$render(consequent_7);
                else $$render(alternate_2, -1);
              });
            }
            append($$anchor3, fragment_12);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_28, ($$render) => {
      if (get(pickOpen)) $$render(consequent_8);
    });
  }
  var node_31 = sibling(node_28, 2);
  {
    var consequent_10 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_15 = root_17();
          var node_32 = first_child(fragment_15);
          Button(node_32, {
            variant: "outline",
            onclick: () => set(quoteOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_30 = text("取消");
              append($$anchor4, text_30);
            },
            $$slots: { default: true }
          });
          var node_33 = sibling(node_32, 2);
          Button(node_33, {
            get disabled() {
              return get(quoting);
            },
            onclick: doQuote,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_31 = text();
              template_effect(() => set_text(text_31, get(quoting) ? "生成中…" : "按所选方案生成"));
              append($$anchor4, text_31);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_15);
        };
        Dialog($$anchor2, {
          title: "生成报价单",
          onclose: () => set(quoteOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_17 = root_20();
            var p_2 = first_child(fragment_17);
            var b_5 = sibling(child(p_2));
            var text_32 = only_child(b_5, true);
            reset(p_2);
            var div_27 = sibling(p_2, 2);
            var div_28 = child(div_27);
            var div_29 = sibling(child(div_28), 2);
            var text_33 = only_child(div_29, true);
            reset(div_28);
            var div_30 = sibling(div_28, 2);
            var div_31 = sibling(child(div_30), 2);
            var text_34 = only_child(div_31, true);
            reset(div_30);
            reset(div_27);
            var div_32 = sibling(div_27, 4);
            each(div_32, 21, () => get(quoteOpts), index, ($$anchor4, o, i) => {
              var div_33 = root_19();
              var span_3 = child(div_33);
              var node_34 = child(span_3);
              {
                var consequent_9 = ($$anchor5) => {
                  var span_4 = root_18();
                  append($$anchor5, span_4);
                };
                if_block(node_34, ($$render) => {
                  if (i === get(quotePick)) $$render(consequent_9);
                });
              }
              reset(span_3);
              var div_34 = sibling(span_3, 2);
              var div_35 = child(div_34);
              var text_35 = only_child(div_35, true);
              var div_36 = sibling(div_35, 2);
              var text_36 = only_child(div_36, true);
              reset(div_34);
              var div_37 = sibling(div_34, 2);
              var div_38 = child(div_37);
              var text_37 = only_child(div_38);
              next(2);
              reset(div_37);
              reset(div_33);
              template_effect(
                ($0, $1, $2) => {
                  set_class(div_33, 1, $0);
                  set_class(span_3, 1, $1);
                  set_text(text_35, get(o).label);
                  set_text(text_36, get(o).note);
                  set_text(text_37, `¥${$2 ?? ""}`);
                },
                [
                  () => clsx(cn("flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors", i === get(quotePick) ? "border-primary bg-primary/6" : "border-border hover:bg-muted/40")),
                  () => clsx(cn("grid size-4 place-items-center rounded-full border", i === get(quotePick) ? "border-primary" : "border-border")),
                  () => r1(get(sum).gross * (1 + get(o).pct / 100))
                ]
              );
              delegated("click", div_33, () => {
                set(quotePick, i, true);
              });
              append($$anchor4, div_33);
            });
            reset(div_32);
            template_effect(
              ($0, $1, $2) => {
                set_text(text_32, $0);
                set_text(text_33, $1);
                set_text(text_34, $2);
              },
              [
                () => get(customerName).trim(),
                () => get(prodName).trim() || get(cfgName).trim() || "未命名",
                () => get(cfgName).trim() || "配置"
              ]
            );
            append($$anchor3, fragment_17);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_31, ($$render) => {
      if (get(quoteOpen)) $$render(consequent_10);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["input", "keydown", "click", "mousedown"]);
export {
  CostEdit as default
};
