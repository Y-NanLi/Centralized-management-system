/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set, t as text, c as comment } from "./disclose-version.js";
import { o as onMount, a as onDestroy } from "./index-client.js";
import { f as first_child, p as pop, b as push, g as get, s as sibling, t as template_effect, i as delegated, c as user_derived, d as delegate, e as child, h as set_text, j as event, o as only_child, l as tick } from "./mount.js";
import { c as clsx } from "./attributes.js";
import { e as each, i as index } from "./each.js";
import { b as set_value, s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { s as set_style } from "./style.js";
import { b as bind_value } from "./input.js";
import { b as bind_this } from "./this.js";
import { p as prop } from "./props.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<button class="btn">返回列表</button> <button class="btn">导出 Excel</button> <button class="btn">保存</button> <button class="btn primary">生成报价单</button>`, 1);
var root_1 = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_2 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载成本表…</div></div>`);
var root_3 = from_html(`<div><a class="cost-chip"> </a></div>`);
var root_4 = from_html(`<span><span class="tickIn"><i> </i><i> </i></span></span>`);
var root_5 = from_html(`<span title="参考价还没确认，手填单价才算正式金额"> </span>`);
var root_6 = from_html(`<tr><td><input placeholder="配件" autocomplete="off"/></td><td><input placeholder="型号 / 规格" autocomplete="off"/></td><td><input type="number" min="0" step="1" autocomplete="off"/></td><td><input type="number" min="0" step="0.01" autocomplete="off"/></td><td><!> <input type="number" min="0" step="0.01" autocomplete="off"/></td><td class="calc"><!></td><td class="del"><button class="rowdel" type="button" title="删除本行">×</button></td></tr>`);
var root_7 = from_html(`<div class="plan-card"><div class="pct">加点 <input class="input" type="number" min="0" step="0.1" autocomplete="off"/> %</div> <div class="amt">未税<b> </b></div> <div class="amt">含税<b> </b></div> <span class="spacer"></span> <button class="rm" type="button" title="删除该方案">×</button></div>`);
var root_8 = from_html(`<div class="tiny" style="margin-bottom:6px">还没有加点方案，点下面按钮添加</div>`);
var root_9 = from_html(`<div class="card"><div class="toolbar" style="margin-bottom:0;align-items:flex-end"><div style="width:250px"><label class="tiny">客户</label> <div class="combo"><input class="input" autocomplete="off" placeholder="输入客户名会联想，也可直接填"/> <span class="caret">▼</span></div></div> <div style="flex:1;min-width:180px"><label class="tiny">品名（报价单名称列）</label> <input class="input" autocomplete="off" placeholder="如 工控机整机 / 鹿鸣机器人主机"/></div> <div style="flex:1.3;min-width:240px"><label class="tiny">配置名称（导出与报价单型号列）</label> <input class="input" autocomplete="off" placeholder="如 I5-12500/DDR4 16G/RTX3060"/></div> <div style="width:104px"><label class="tiny">税点（%）</label> <input class="input" type="number" min="0" step="0.01"/></div> <!></div></div> <div class="card"><div class="toolbar"><button class="btn" type="button">从货品库添加</button> <button class="btn" type="button">+ 添加一行</button> <span class="spacer"></span> <span class="tiny">配件默认九档（机箱 / 主板 / CPU / 内存 / 固态硬盘 / 机械硬盘 / 显卡 / 电源 / 其他），可直接改；型号栏输入关键字才出现货品联想，选中自动补全配件名与单价；<b>保存时明细会按「档位 + 型号」写进货品库</b>，下次开单直接带出</span></div> <table class="items-table cost-items"><thead><tr><th style="width:16%">配件</th><th style="width:30%">型号</th><th style="width:8%">数量</th><th style="width:13%">未税单价</th><th style="width:13%">含税单价</th><th style="width:13%">含税金额</th><th style="width:40px"></th></tr></thead><tbody></tbody></table> <div class="cost-sum"><div class="box"><span>合计（未税）</span><b> </b></div> <div class="box main"><span>合计（含税）</span><b> </b></div></div></div> <div class="card"><h3>加点方案 <span class="tiny" style="font-weight:400;margin-left:6px">生成报价单时可任选一档</span></h3> <div class="plan-list"></div> <button class="btn sm" type="button">+ 加点</button></div> <div class="card"><h3>配置字段</h3> <div class="input-with-btn"><input class="input mono" readonly=""/> <button class="btn" type="button">复制</button></div> <div class="tiny" style="margin-top:6px">各型号按顺序拼成一行，可直接粘到报价单或聊天里</div></div>`, 1);
var root_10 = from_html(`<div class="ac-price"> </div>`);
var root_11 = from_html(`<div><div class="ac-main"><b> </b><small> </small></div> <!></div>`);
var root_12 = from_html(`<div class="ac-empty">没有匹配项，可直接手填</div>`);
var root_13 = from_html(`<div class="ac-pop"></div>`);
var root_14 = from_html(`<button class="btn">关闭</button>`);
var root_15 = from_html(`<tr><td><b> </b></td><td class="mono tiny"> </td><td class="right"> </td><td class="tiny"> </td><td class="right"><button class="btn sm" type="button">添加</button></td></tr>`);
var root_16 = from_html(`<table class="tb"><thead><tr><th>品名</th><th>规格型号</th><th class="right">参考单价（含税）</th><th>备注</th><th></th></tr></thead><tbody></tbody></table>`);
var root_17 = from_html(`<div class="empty"><b>货品库是空的</b>先在货品库添加，或手动填写明细</div>`);
var root_18 = from_html(`<button class="btn">取消</button> <button class="btn primary">按所选方案生成</button>`, 1);
var root_19 = from_html(`<div><span class="dot"></span> <div class="txt"><b> </b><small> </small></div> <div class="money"> <small>含税合计</small></div></div>`);
var root_20 = from_html(`<p class="tiny" style="margin:0 0 10px">客户：<b style="color:#1b2431"> </b></p> <div class="kv" style="grid-template-columns:1fr 1fr;margin-bottom:12px"><div><div class="k">品名</div><div class="v"> </div></div> <div><div class="k">配置名称</div><div class="v"> </div></div></div> <p class="tiny" style="margin:0 0 12px">报价单只带这一行：品名 + 配置名称 + 加点后的含税总价；机箱/主板/CPU 等配件明细是内部成本，<b>不会写进报价单</b>。</p> <!>`, 1);
var root_21 = from_html(`<!> <!> <!> <!> <!>`, 1);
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
  let popBox = null;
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
        const box = popBox;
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
    const next = get(items).slice();
    next.splice(i, 1);
    set(items, next.length ? next : defaultItems(), true);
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
    const next = get(plans).slice();
    next.splice(i, 1);
    set(plans, next, true);
  }
  function planNet(p) {
    return r1(get(sum).net * (1 + num(p) / 100));
  }
  function planGross(p) {
    return r1(get(sum).gross * (1 + num(p) / 100));
  }
  let pickOpen = state(false);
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
    const btn = document.querySelector(".overlay .m-foot .btn.primary");
    if (btn) btn.disabled = true;
    try {
      const saved = await save();
      const r = await ctx().api(`/costs/${get(recId)}/quote`, { method: "POST", body: { plan_pct: opt.pct } });
      set(quoteOpen, false);
      ctx().toast(`已按「${opt.label}」生成报价单 ${r.doc_no}` + syncedText(saved));
      ctx().nav("#/doc?id=" + r.id);
    } catch (e) {
      if (btn) btn.disabled = false;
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
  var fragment = root_21();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = root();
      var button = first_child(fragment_1);
      var button_1 = sibling(button, 2);
      var button_2 = sibling(button_1, 2);
      var button_3 = sibling(button_2, 2);
      template_effect(() => button_2.disabled = get(saving));
      delegated("click", button, () => ctx().nav("#/cost"));
      delegated("click", button_1, exportXlsx);
      delegated("click", button_2, doSave);
      delegated("click", button_3, openQuote);
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => id0 ? "编辑成本表" : "新建成本表");
    PageHead(node, {
      get title() {
        return get($0);
      },
      desc: "未税与含税按税点自动联动 · 明细可从货品库带出 · 加点后可一键生成报价单",
      actions,
      $$slots: { actions: true }
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      var div = root_1();
      var div_1 = child(div);
      var text_1 = sibling(child(div_1), 1, true);
      template_effect(() => set_text(text_1, get(error)));
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_2();
      append($$anchor2, div_2);
    };
    var alternate_1 = ($$anchor2) => {
      var fragment_2 = root_9();
      var div_3 = first_child(fragment_2);
      var div_4 = child(div_3);
      var div_5 = child(div_4);
      var div_6 = sibling(child(div_5), 2);
      var input = child(div_6);
      var div_7 = sibling(div_5, 2);
      var input_1 = sibling(child(div_7), 2);
      var div_8 = sibling(div_7, 2);
      var input_2 = sibling(child(div_8), 2);
      var div_9 = sibling(div_8, 2);
      var input_3 = sibling(child(div_9), 2);
      var node_2 = sibling(div_9, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var div_10 = root_3();
          var a_1 = child(div_10);
          var text_2 = only_child(a_1);
          template_effect(() => {
            set_attribute(a_1, "href", `#/doc?id=${get(quoteId)}`);
            set_text(text_2, `已生成 ${get(quoteNo) ?? ""}`);
          });
          append($$anchor3, div_10);
        };
        if_block(node_2, ($$render) => {
          if (get(quoteNo)) $$render(consequent_2);
        });
      }
      var div_11 = sibling(div_3, 2);
      var div_12 = child(div_11);
      var button_4 = child(div_12);
      var button_5 = sibling(button_4, 2);
      var table = sibling(div_12, 2);
      var tbody = sibling(child(table));
      each(tbody, 23, () => get(items), (it) => it.k, ($$anchor3, it, i) => {
        var tr = root_6();
        var td = child(tr);
        var input_4 = child(td);
        var td_1 = sibling(td);
        var input_5 = child(td_1);
        var td_2 = sibling(td_1);
        var input_6 = child(td_2);
        var td_3 = sibling(td_2);
        var input_7 = child(td_3);
        var td_4 = sibling(td_3);
        var node_3 = child(td_4);
        {
          var consequent_3 = ($$anchor4) => {
            var span = root_4();
            var span_1 = child(span);
            var i_1 = child(span_1);
            var text_3 = only_child(i_1, true);
            var i_2 = sibling(i_1);
            var text_4 = only_child(i_2, true);
            template_effect(
              ($0, $1, $2, $3) => {
                set_class(span, 1, `stale tick ${$0 ?? ""}`);
                set_attribute(span, "title", $1);
                set_text(text_3, $2);
                set_text(text_4, $3);
              },
              [
                () => refCls(get(it)),
                () => `${refText(get(it))} · 点一下可以自己填价`,
                () => refCost(get(it)),
                () => refPrice(get(it))
              ]
            );
            append($$anchor4, span);
          };
          var d = user_derived(() => isRef(get(it)));
          if_block(node_3, ($$render) => {
            if (get(d)) $$render(consequent_3);
          });
        }
        var input_8 = sibling(node_3, 2);
        var td_5 = sibling(td_4);
        var node_4 = child(td_5);
        {
          var consequent_4 = ($$anchor4) => {
            var span_2 = root_5();
            var text_5 = only_child(span_2, true);
            template_effect(
              ($0, $1) => {
                set_class(span_2, 1, `stale ${$0 ?? ""}`);
                set_text(text_5, $1);
              },
              [() => refCls(get(it)), () => refText(get(it))]
            );
            append($$anchor4, span_2);
          };
          var d_1 = user_derived(() => isRef(get(it)));
          var alternate = ($$anchor4) => {
            var text_6 = text();
            template_effect(($0) => set_text(text_6, $0), [() => r1(qtyOf(get(it)) * num(get(it).gross))]);
            append($$anchor4, text_6);
          };
          if_block(node_4, ($$render) => {
            if (get(d_1)) $$render(consequent_4);
            else $$render(alternate, -1);
          });
        }
        var td_6 = sibling(td_5);
        var button_6 = only_child(td_6);
        template_effect(
          ($0, $1, $2) => {
            set_value(input_4, get(it).part || "");
            set_value(input_5, get(it).model || "");
            set_value(input_6, get(it).qty == null ? "" : get(it).qty);
            set_class(input_7, 1, $0);
            set_value(input_7, get(it).net || "");
            set_class(td_4, 1, $1);
            set_class(input_8, 1, $2);
            set_value(input_8, get(it).gross || "");
          },
          [
            () => clsx(isRef(get(it)) ? "ref" : ""),
            () => clsx(isRef(get(it)) ? "refCell" : ""),
            () => clsx(isRef(get(it)) ? "ref ghost" : "")
          ]
        );
        delegated("input", input_4, (e) => editField(get(it), "part", e.currentTarget.value));
        delegated("input", input_5, (e) => {
          editField(get(it), "model", e.currentTarget.value);
          openModelPop(e, get(i));
        });
        event("focus", input_5, (e) => openModelPop(e, get(i)));
        delegated("keydown", input_5, popKey);
        event("blur", input_5, () => setTimeout(closePop, 140));
        delegated("input", input_6, (e) => editField(get(it), "qty", e.currentTarget.value));
        delegated("input", input_7, (e) => editNet(get(it), e.currentTarget.value));
        delegated("input", input_8, (e) => editGross(get(it), e.currentTarget.value));
        delegated("click", button_6, () => delRow(get(i)));
        append($$anchor3, tr);
      });
      var div_13 = sibling(table, 2);
      var div_14 = child(div_13);
      var b_1 = sibling(child(div_14));
      var text_7 = only_child(b_1, true);
      var div_15 = sibling(div_14, 2);
      var b_2 = sibling(child(div_15));
      var text_8 = only_child(b_2, true);
      var div_16 = sibling(div_11, 2);
      var div_17 = sibling(child(div_16), 2);
      each(
        div_17,
        21,
        () => get(plans),
        index,
        ($$anchor3, p, i) => {
          var div_18 = root_7();
          var div_19 = child(div_18);
          var input_9 = sibling(child(div_19));
          var div_20 = sibling(div_19, 2);
          var b_3 = sibling(child(div_20));
          var text_9 = only_child(b_3, true);
          var div_21 = sibling(div_20, 2);
          var b_4 = sibling(child(div_21));
          var text_10 = only_child(b_4, true);
          var button_7 = sibling(div_21, 4);
          template_effect(
            ($0, $1) => {
              set_value(input_9, get(p));
              set_text(text_9, $0);
              set_text(text_10, $1);
            },
            [() => planNet(get(p)), () => planGross(get(p))]
          );
          delegated("input", input_9, (e) => {
            const v = num(e.currentTarget.value);
            get(plans)[i] = v;
          });
          delegated("click", button_7, () => delPlan(i));
          append($$anchor3, div_18);
        },
        ($$anchor3) => {
          var div_22 = root_8();
          append($$anchor3, div_22);
        }
      );
      var button_8 = sibling(div_17, 2);
      var div_23 = sibling(div_16, 2);
      var div_24 = sibling(child(div_23), 2);
      var input_10 = child(div_24);
      var button_9 = sibling(input_10, 2);
      template_effect(
        ($0, $1) => {
          set_text(text_7, $0);
          set_text(text_8, $1);
          set_value(input_10, get(fieldText));
        },
        [() => r1(get(sum).net), () => r1(get(sum).gross)]
      );
      delegated("input", input, (e) => {
        set(customerId, "");
        openCustPop(e);
      });
      event("focus", input, openCustPop);
      delegated("keydown", input, popKey);
      event("blur", input, () => setTimeout(closePop, 140));
      bind_value(input, () => get(customerName), ($$value) => set(customerName, $$value));
      bind_value(input_1, () => get(prodName), ($$value) => set(prodName, $$value));
      bind_value(input_2, () => get(cfgName), ($$value) => set(cfgName, $$value));
      bind_value(input_3, () => get(taxRate), ($$value) => set(taxRate, $$value));
      delegated("click", button_4, openPick);
      delegated("click", button_5, addRow);
      delegated("click", button_8, addPlan);
      delegated("click", button_9, copyField);
      append($$anchor2, fragment_2);
    };
    if_block(node_1, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading)) $$render(consequent_1, 1);
      else $$render(alternate_1, -1);
    });
  }
  var node_5 = sibling(node_1, 2);
  {
    var consequent_6 = ($$anchor2) => {
      var div_25 = root_13();
      each(
        div_25,
        21,
        () => get(pop$1).items,
        index,
        ($$anchor3, it, i) => {
          var div_26 = root_11();
          let classes;
          var div_27 = child(div_26);
          var b_5 = child(div_27);
          var text_11 = only_child(b_5, true);
          var small = sibling(b_5);
          var text_12 = only_child(small, true);
          var node_6 = sibling(div_27, 2);
          {
            var consequent_5 = ($$anchor4) => {
              var div_28 = root_10();
              var text_13 = only_child(div_28);
              template_effect(($0) => set_text(text_13, `¥${$0 ?? ""}`), [() => ctx().fmt(get(it).price)]);
              append($$anchor4, div_28);
            };
            if_block(node_6, ($$render) => {
              if (get(pop$1).kind === "model") $$render(consequent_5);
            });
          }
          template_effect(() => {
            classes = set_class(div_26, 1, "ac-item", null, classes, { active: i === get(pop$1).active });
            set_text(text_11, get(it).name);
            set_text(text_12, get(pop$1).kind === "model" ? get(it).spec || "无规格" : get(it).sub);
          });
          delegated("mousedown", div_26, (e) => {
            e.preventDefault();
            pickPop(i);
          });
          event("mouseenter", div_26, () => {
            set(pop$1, { ...get(pop$1), active: i }, true);
          });
          append($$anchor3, div_26);
        },
        ($$anchor3) => {
          var div_29 = root_12();
          append($$anchor3, div_29);
        }
      );
      bind_this(div_25, ($$value) => popBox = $$value, () => popBox);
      template_effect(() => set_style(div_25, `position:fixed;left:${get(pop$1).x}px;top:${get(pop$1).y}px;width:${get(pop$1).w}px;max-height:${get(pop$1).maxH}px;overflow:auto;z-index:9999`));
      append($$anchor2, div_25);
    };
    if_block(node_5, ($$render) => {
      if (get(pop$1).open) $$render(consequent_6);
    });
  }
  var node_7 = sibling(node_5, 2);
  {
    var consequent_8 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var button_10 = root_14();
          delegated("click", button_10, () => {
            set(pickOpen, false);
          });
          append($$anchor3, button_10);
        };
        Modal($$anchor2, {
          title: "从货品库添加到成本表",
          wide: true,
          onclose: () => {
            set(pickOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_5 = comment();
            var node_8 = first_child(fragment_5);
            {
              var consequent_7 = ($$anchor4) => {
                var table_1 = root_16();
                var tbody_1 = sibling(child(table_1));
                each(tbody_1, 21, () => ctx().state.products, (p) => p.id, ($$anchor5, p) => {
                  var tr_1 = root_15();
                  var td_7 = child(tr_1);
                  var b_6 = child(td_7);
                  var text_14 = only_child(b_6, true);
                  var td_8 = sibling(td_7);
                  var text_15 = only_child(td_8, true);
                  var td_9 = sibling(td_8);
                  var text_16 = only_child(td_9, true);
                  var td_10 = sibling(td_9);
                  var text_17 = only_child(td_10, true);
                  var td_11 = sibling(td_10);
                  var button_11 = only_child(td_11);
                  template_effect(
                    ($0) => {
                      set_text(text_14, get(p).name);
                      set_text(text_15, get(p).spec || "—");
                      set_text(text_16, $0);
                      set_text(text_17, get(p).note || "");
                    },
                    [() => ctx().fmt(get(p).price)]
                  );
                  delegated("click", button_11, () => addFromProduct(get(p)));
                  append($$anchor5, tr_1);
                });
                append($$anchor4, table_1);
              };
              var alternate_2 = ($$anchor4) => {
                var div_30 = root_17();
                append($$anchor4, div_30);
              };
              if_block(node_8, ($$render) => {
                if ((ctx().state.products || []).length) $$render(consequent_7);
                else $$render(alternate_2, -1);
              });
            }
            append($$anchor3, fragment_5);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_7, ($$render) => {
      if (get(pickOpen)) $$render(consequent_8);
    });
  }
  var node_9 = sibling(node_7, 2);
  {
    var consequent_9 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_7 = root_18();
          var button_12 = first_child(fragment_7);
          var button_13 = sibling(button_12, 2);
          delegated("click", button_12, () => {
            set(quoteOpen, false);
          });
          delegated("click", button_13, doQuote);
          append($$anchor3, fragment_7);
        };
        Modal($$anchor2, {
          title: "生成报价单",
          onclose: () => {
            set(quoteOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_8 = root_20();
            var p_1 = first_child(fragment_8);
            var b_7 = sibling(child(p_1));
            var text_18 = only_child(b_7, true);
            var div_31 = sibling(p_1, 2);
            var div_32 = child(div_31);
            var div_33 = sibling(child(div_32));
            var text_19 = only_child(div_33, true);
            var div_34 = sibling(div_32, 2);
            var div_35 = sibling(child(div_34));
            var text_20 = only_child(div_35, true);
            var node_10 = sibling(div_31, 4);
            each(node_10, 17, () => get(quoteOpts), index, ($$anchor4, o, i) => {
              var div_36 = root_19();
              let classes_1;
              var div_37 = sibling(child(div_36), 2);
              var b_8 = child(div_37);
              var text_21 = only_child(b_8, true);
              var small_1 = sibling(b_8);
              var text_22 = only_child(small_1, true);
              var div_38 = sibling(div_37, 2);
              var text_23 = child(div_38);
              template_effect(
                ($0) => {
                  classes_1 = set_class(div_36, 1, "pick", null, classes_1, { on: i === get(quotePick) });
                  set_text(text_21, get(o).label);
                  set_text(text_22, get(o).note);
                  set_text(text_23, `¥${$0 ?? ""}`);
                },
                [() => r1(get(sum).gross * (1 + get(o).pct / 100))]
              );
              delegated("click", div_36, () => {
                set(quotePick, i, true);
              });
              append($$anchor4, div_36);
            });
            template_effect(
              ($0, $1, $2) => {
                set_text(text_18, $0);
                set_text(text_19, $1);
                set_text(text_20, $2);
              },
              [
                () => get(customerName).trim(),
                () => get(prodName).trim() || get(cfgName).trim() || "未命名",
                () => get(cfgName).trim() || "配置"
              ]
            );
            append($$anchor3, fragment_8);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_9, ($$render) => {
      if (get(quoteOpen)) $$render(consequent_9);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click", "input", "keydown", "mousedown"]);
export {
  CostEdit as default
};
