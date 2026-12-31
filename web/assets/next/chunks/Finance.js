/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, i as if_block, b as append, c as pop, d as push, l as first_child, B as Button, H as text, g as get, m as sibling, f as from_html, e as set, h as user_derived, j as child, w as next, r as reset, k as delegate, C as Card, J as Input, n as each, o as only_child, t as template_effect, q as set_text, K as event, D as comment, z as set_class, x as clsx, L as Label, X as remove_input_defaults, y as cn, Z as bind_checked, N as to_array, _ as set_checked, F as delegated, G as set_attribute } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { B as Badge } from "./badge.js";
import { S as Stat } from "./stat.js";
import { S as Segmented } from "./segmented.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, d as tdRightCls, a as thCls, b as thRightCls, t as tableCls, e as rowCls } from "./table.js";
var root = from_html(`<!> <!> <!> <!>`, 1);
var root_1 = from_html(`<option> </option>`);
var root_2 = from_html(`<option>全部客户</option> <!>`, 1);
var root_3 = from_html(`<option>全部状态</option> <option>未结清</option> <option>已逾期</option> <option>已结清</option>`, 1);
var root_4 = from_html(`<option>全部开票</option> <option>已开票</option> <option>未开票</option>`, 1);
var root_5 = from_html(`<!> <!>`, 1);
var root_6 = from_html(`<option>全部成员</option> <!>`, 1);
var root_7 = from_html(`<div class="p-4"><!></div>`);
var root_8 = from_html(`<div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div>`);
var root_9 = from_html(`<a class="font-mono text-[12px] text-primary hover:underline"> </a> `, 1);
var root_10 = from_html(`<span> </span>`);
var root_11 = from_html(`<span class="text-muted-foreground">未约定</span>`);
var root_12 = from_html(`<button type="button" class="text-primary hover:underline">记回款</button>`);
var root_13 = from_html(`<tr><td><div class="font-medium text-foreground"> </div> <!></td><td><!> <!> <!></td><td> </td><td><!></td><td> </td><td><!></td><td><button type="button" class="cursor-pointer disabled:cursor-wait disabled:opacity-60" title="点击切换是否已开发票"><!></button></td><td><!></td><td><div class="flex justify-end gap-2.5 text-[12px]"><!> <button type="button" class="text-foreground/75 hover:underline">编辑</button> <button type="button" class="text-destructive hover:underline">删除</button></div></td></tr>`);
var root_14 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>客户</th><th>摘要 / 关联单据</th><th>应收</th><th>已回款</th><th>未收</th><th>约定回款日</th><th>是否已开票</th><th>状态</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_15 = from_html(`<span class="text-foreground/80"> </span>`);
var root_16 = from_html(`<span class="text-warning">未冲账 · 预收</span>`);
var root_17 = from_html(`<div> </div>`);
var root_18 = from_html(`<tr><td> </td><td><div class="font-medium text-foreground"> </div> <!></td><td> </td><td> </td><td><!></td><td> <!></td><td> </td><td><div class="flex justify-end gap-2.5 text-[12px]"><button type="button" class="text-foreground/75 hover:underline">编辑</button> <button type="button" class="text-destructive hover:underline">删除</button></div></td></tr>`);
var root_19 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>回款日期</th><th>客户</th><th>金额</th><th>方式</th><th>冲抵</th><th>凭证号 / 账户</th><th>备注</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_20 = from_html(`<div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground"> </div>`);
var root_21 = from_html(`<div class="flex flex-wrap items-center gap-2.5 border-b border-border px-4 py-3"><!> <form class="flex flex-1 flex-wrap items-center gap-2"><div class="relative min-w-[150px] flex-1"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!> <!> <!> <!></form></div> <!> <!>`, 1);
var root_22 = from_html(`<div class="grid grid-cols-2 gap-3 lg:grid-cols-4"><!> <!> <!> <!></div> <!>`, 1);
var root_23 = from_html(`客户 <span class="text-destructive">*</span>`, 1);
var root_24 = from_html(`<option>请选择客户</option>`);
var root_25 = from_html(`应收金额（元）<span class="text-destructive">*</span>`, 1);
var root_26 = from_html(`<p class="mt-3 rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] text-muted-foreground"> </p>`);
var root_27 = from_html(`<p class="mt-2 text-[11.5px] text-muted-foreground"> </p>`);
var root_28 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <label class="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-3 text-[13px] text-foreground"><input id="ar-invoiced" type="checkbox"/> <span> </span></label></div> <div><!> <!></div> <div><!> <!></div></div> <!> <!>`, 1);
var root_29 = from_html(`回款日期 <span class="text-destructive">*</span>`, 1);
var root_30 = from_html(`回款金额（元）<span class="text-destructive">*</span>`, 1);
var root_31 = from_html(`<p class="text-[12px] text-muted-foreground">先选客户。</p>`);
var root_32 = from_html(`<p class="mt-1.5 text-[12px] text-muted-foreground"> </p>`);
var root_33 = from_html(`<p class="text-[12px] leading-relaxed text-muted-foreground">保存时按「约定回款日」从早到晚自动冲抵该客户未结清的应收，冲不完的部分记作他的<b class="text-foreground">预收余额</b>，下次录回款可以接着冲。</p> <!>`, 1);
var root_34 = from_html(`<p class="text-[12px] text-muted-foreground">这个客户暂时没有未结清的应收，这笔钱会全额记作预收。</p>`);
var root_35 = from_html(`<div class="mt-0.5 text-[11px] font-normal text-muted-foreground"> </div>`);
var root_36 = from_html(`<tr><td><input type="checkbox"/></td><td> <div class="mt-0.5 text-[11px] text-muted-foreground"> </div></td><td> <!></td><td> </td><td><!></td></tr>`);
var root_37 = from_html(`· <span class="text-destructive">冲抵超过了回款金额</span>`, 1);
var root_38 = from_html(`<div class="overflow-hidden rounded-lg border border-border bg-card"><table><thead><tr><th></th><th>应收</th><th>应收金额</th><th>未收</th><th>本次冲抵</th></tr></thead><tbody></tbody></table></div> <p class="mt-2 text-[11.5px] text-muted-foreground">本次冲抵合计 <b class="text-foreground"> </b> <!></p>`, 1);
var root_39 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-3.5 rounded-lg border border-border bg-muted/40 p-3"><div class="flex flex-wrap items-center justify-between gap-2"><b class="text-[12.5px] text-foreground">冲抵哪几张应收</b> <!></div> <div class="mt-2.5"><!></div></div>`, 1);
var root_40 = from_html(`<tr><td><input type="checkbox"/></td><td> <div class="mt-0.5 font-sans text-[11px] text-muted-foreground"> </div></td><td> </td><td> </td><td> </td></tr>`);
var root_41 = from_html(`<p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">这里只列<b class="text-foreground">交货中 / 已完成</b>且还没生成过应收的合同。签了还没交货的（草稿、已签订）先不生成，等状态改成「交货中」或「已完成」再来导入；已取消的不列，金额为 0 的跳过。生成后金额取合同金额，约定回款日留空，之后可以在台账里逐张补。</p> <div class="mt-2.5 max-h-[52vh] overflow-auto rounded-lg border border-border"><table><thead><tr><th><input type="checkbox"/></th><th>合同</th><th>客户</th><th>金额</th><th>日期</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_42 = from_html(`<div class="ui-v2"><!> <!> <!> <!> <!></div>`);
function Finance($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const tab0 = untrack(() => $$props.params.get("tab") === "pay" ? "pay" : "ar");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const st0 = untrack(() => $$props.params.get("st") || "");
  const inv0 = untrack(() => $$props.params.get("inv") || "");
  const cid0 = untrack(() => $$props.params.get("customer_id") || "");
  const owner0 = untrack(() => $$props.ctx.state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  const METHODS = [
    ["bank", "银行转账"],
    ["cash", "现金"],
    ["acceptance", "承兑汇票"],
    ["wechat", "微信"],
    ["alipay", "支付宝"],
    ["check", "支票"],
    ["other", "其他"]
  ];
  function methodLabel(k) {
    const m = METHODS.find((x) => x[0] === k);
    return m ? m[1] : "其他";
  }
  let kw = state(proxy(kw0));
  let cid = state(proxy(cid0));
  let st = state(proxy(st0));
  let inv = state(proxy(inv0));
  let owner = state(proxy(owner0));
  let ov = state(null);
  let list = state(proxy([]));
  let error = state("");
  let loading = state(true);
  function money(n) {
    return "￥" + $$props.ctx.fmt(n);
  }
  function round2(n) {
    return Math.round((Number(n) || 0) * 100) / 100;
  }
  function custDisp(c) {
    if (!get(isAdmin) || !c.owner_name) return c.name;
    return `${c.name}（${c.owner_name}）`;
  }
  const custList = () => ($$props.ctx.state.customers || []).slice().sort((a, b) => String(a.name).localeCompare(String(b.name), "zh-CN"));
  function overdueDays(r) {
    return Math.max(1, Math.round(((/* @__PURE__ */ new Date($$props.ctx.today() + "T00:00:00")).getTime() - (/* @__PURE__ */ new Date(r.due_date + "T00:00:00")).getTime()) / 864e5));
  }
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const base = new URLSearchParams();
      if (owner0) base.set("owner", owner0);
      const fl = new URLSearchParams(base);
      if (kw0) fl.set("q", kw0);
      if (cid0) fl.set("customer_id", cid0);
      if (tab0 === "ar" && st0) fl.set("st", st0);
      if (tab0 === "ar" && inv0) fl.set("inv", inv0);
      const [o, l] = await Promise.all([
        $$props.ctx.api("/finance/overview" + (base.toString() ? "?" + base.toString() : "")),
        $$props.ctx.api((tab0 === "ar" ? "/receivables?" : "/payments?") + fl.toString())
      ]);
      set(ov, o, true);
      set(list, l, true);
    } catch (e) {
      set(error, String(e?.message || e || "加载失败"), true);
    } finally {
      set(loading, false);
      $$props.onReady?.();
    }
  }
  user_effect(() => {
    load();
  });
  function go(patch = {}) {
    const next2 = new URLSearchParams();
    const keep = {
      tab: tab0,
      q: kw0,
      st: st0,
      inv: inv0,
      customer_id: cid0,
      owner: owner0
    };
    for (const [k, v] of Object.entries(keep)) if (v) next2.set(k, v);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next2.set(k, String(v));
      else next2.delete(k);
    }
    $$props.ctx.nav("#/finance?" + next2.toString());
  }
  function submitFilter(e) {
    e.preventDefault();
    go({
      q: get(kw).trim(),
      customer_id: get(cid),
      st: get(st),
      inv: get(inv),
      owner: get(owner)
    });
  }
  function exportCsv() {
    const p = new URLSearchParams();
    p.set("kind", tab0 === "ar" ? "receivables" : "payments");
    if (owner0) p.set("owner", owner0);
    if ($$props.ctx.state.token) p.set("token", $$props.ctx.state.token);
    const a = document.createElement("a");
    a.href = "/api/finance/export?" + p.toString();
    a.download = "";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
  let arOpen = state(false);
  let arEditing = state(null);
  let ar = state(proxy({
    customer_id: "",
    amount: "",
    due_date: "",
    invoice_no: "",
    invoiced: false,
    title: "",
    note: ""
  }));
  let arSaving = state(false);
  function arForm(row) {
    set(arEditing, row || null, true);
    set(
      ar,
      {
        customer_id: row ? String(row.customer_id) : "",
        amount: row ? String(row.amount) : "",
        due_date: row ? String(row.due_date || "") : "",
        invoice_no: row ? String(row.invoice_no || "") : "",
        invoiced: row ? !!row.invoiced : false,
        title: row ? String(row.title || "") : "",
        note: row ? String(row.note || "") : ""
      },
      true
    );
    set(arOpen, true);
  }
  async function saveAr() {
    const amount = Number(get(ar).amount);
    if (!(amount > 0)) {
      $$props.ctx.toast("应收金额要大于 0", true);
      return;
    }
    const body = {
      amount,
      due_date: get(ar).due_date,
      invoice_no: get(ar).invoice_no,
      invoiced: get(ar).invoiced,
      title: get(ar).title,
      note: get(ar).note
    };
    if (!get(arEditing)) body.customer_id = Number(get(ar).customer_id);
    set(arSaving, true);
    try {
      if (get(arEditing)) await $$props.ctx.api("/receivables/" + get(arEditing).id, { method: "PUT", body });
      else await $$props.ctx.api("/receivables", { method: "POST", body });
      set(arOpen, false);
      $$props.ctx.toast("已保存");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(arSaving, false);
    }
  }
  let invToggling = state(proxy({}));
  async function toggleInvoiced(r) {
    if (get(invToggling)[String(r.id)]) return;
    set(invToggling, { ...get(invToggling), [String(r.id)]: true }, true);
    try {
      const next2 = await $$props.ctx.api("/receivables/" + r.id, { method: "PUT", body: { invoiced: !r.invoiced } });
      set(list, get(list).map((x) => x.id === r.id ? { ...x, invoiced: !!next2.invoiced } : x), true);
      $$props.ctx.toast(next2.invoiced ? "已标记为已开发票" : "已改为未开发票");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(invToggling, { ...get(invToggling), [String(r.id)]: false }, true);
    }
  }
  async function delAr(r) {
    if (!await $$props.ctx.confirmBox(`删除应收「${r.customer_name} ${money(r.amount)}」？已核销过的不能删。`, "删除")) return;
    try {
      await $$props.ctx.api("/receivables/" + r.id, { method: "DELETE" });
      $$props.ctx.toast("已删除");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  let payOpen = state(false);
  let payEditing = state(null);
  let pm = state(proxy({
    customer_id: "",
    pay_date: "",
    amount: "",
    method: "bank",
    account: "",
    ref_no: "",
    note: ""
  }));
  let pmMode = state("auto");
  let pmPool = state(proxy([]));
  let picked = state(proxy({}));
  let pmSaving = state(false);
  async function payForm(preset) {
    if (!($$props.ctx.state.customers || []).length) {
      $$props.ctx.toast("先去「客户档案」建一个客户", true);
      return;
    }
    let row = null;
    if (preset && preset.id) {
      try {
        row = await $$props.ctx.api("/payments/" + preset.id);
      } catch (e) {
        $$props.ctx.toast(e.message, true);
        return;
      }
    }
    set(payEditing, row, true);
    const customerId = row ? row.customer_id : preset && preset.customer_id || "";
    set(
      pm,
      {
        customer_id: customerId ? String(customerId) : "",
        pay_date: String((row ? row.pay_date : $$props.ctx.today()) || ""),
        amount: String(row ? row.amount : preset && preset.amount || ""),
        method: String(row && row.method || "bank"),
        account: String(row && row.account || ""),
        ref_no: String(row && row.ref_no || ""),
        note: String(row && row.note || "")
      },
      true
    );
    set(pmMode, row || preset && preset.receivable_id ? "manual" : "auto", true);
    set(picked, {}, true);
    set(pmPool, [], true);
    set(payOpen, true);
    if (row && row.allocs) {
      const p = {};
      for (const a of row.allocs) p[String(a.receivable_id)] = Number(a.alloc_amount) || 0;
      set(picked, p, true);
    } else if (preset && preset.receivable_id) {
      set(picked, { [String(preset.receivable_id)]: Number(preset.amount) || 0 }, true);
    }
    await loadPool();
  }
  const customerIdNow = user_derived(() => Number(get(payEditing) ? get(payEditing) && get(payEditing).customer_id : get(pm).customer_id) || 0);
  async function loadPool() {
    if (!get(customerIdNow)) {
      set(pmPool, [], true);
      return;
    }
    try {
      set(pmPool, await $$props.ctx.api("/receivables?customer_id=" + get(customerIdNow)), true);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function onPayCustomer(e) {
    get(pm).customer_id = e.currentTarget.value;
    set(picked, {}, true);
    await loadPool();
  }
  const allocTotal = (skipId) => Object.entries(get(picked)).reduce((s, [id, v]) => id === skipId ? s : s + Number(v || 0), 0);
  const allocRows = user_derived(() => get(pmPool).filter((r) => r.outstanding > 4e-3 || get(picked)[String(r.id)] != null));
  function togglePick(r, on) {
    const id = String(r.id);
    const next2 = { ...get(picked) };
    if (!on) delete next2[id];
    else {
      const total = Number(get(pm).amount) || 0;
      const rest = total - allocTotal(id);
      const take = total > 0 ? Math.min(r.outstanding, Math.max(0, rest)) : r.outstanding;
      next2[id] = round2(take);
    }
    set(picked, next2, true);
  }
  function setPickAmt(r, v) {
    const id = String(r.id);
    const n = Number(v) || 0;
    const next2 = { ...get(picked) };
    if (n > 0) next2[id] = n;
    else delete next2[id];
    set(picked, next2, true);
  }
  async function savePay() {
    const cidNow = get(customerIdNow);
    if (!cidNow) {
      $$props.ctx.toast("请选择客户", true);
      return;
    }
    const amount = Number(get(pm).amount);
    if (!(amount > 0)) {
      $$props.ctx.toast("回款金额要大于 0", true);
      return;
    }
    if (!get(pm).pay_date) {
      $$props.ctx.toast("回款日期不能为空", true);
      return;
    }
    let allocs = [];
    if (get(pmMode) === "manual") {
      allocs = Object.entries(get(picked)).filter(([, v]) => Number(v) > 4e-3).map(([id, v]) => ({ receivable_id: Number(id), amount: Number(v) }));
      if (allocTotal() > amount + 4e-3) {
        $$props.ctx.toast("冲抵合计超过了回款金额", true);
        return;
      }
    }
    const body = {
      customer_id: cidNow,
      pay_date: get(pm).pay_date,
      amount,
      method: get(pm).method,
      account: get(pm).account,
      ref_no: get(pm).ref_no,
      note: get(pm).note,
      allocs
    };
    set(pmSaving, true);
    try {
      if (get(payEditing)) await $$props.ctx.api("/payments/" + get(payEditing).id, { method: "PUT", body });
      else await $$props.ctx.api("/payments", { method: "POST", body });
      set(payOpen, false);
      $$props.ctx.toast(get(payEditing) ? "已保存" : "回款已记录，应收已自动核销");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(pmSaving, false);
    }
  }
  async function delPay(p) {
    if (!await $$props.ctx.confirmBox(`删除这笔回款 ${money(p.amount)}？对应应收的已收金额会退回未收。`, "删除")) return;
    try {
      await $$props.ctx.api("/payments/" + p.id, { method: "DELETE" });
      $$props.ctx.toast("已删除");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function editPay(id) {
    await payForm({ id });
  }
  let impOpen = state(false);
  let cands = state(proxy([]));
  let impChecked = state(proxy({}));
  let impSaving = state(false);
  async function importForm() {
    try {
      set(cands, await $$props.ctx.api("/receivables/contract-candidates"), true);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
      return;
    }
    const c = {};
    for (const d of get(cands)) c[String(d.id)] = true;
    set(impChecked, c, true);
    set(impOpen, true);
  }
  const allChecked = user_derived(() => get(cands).length > 0 && get(cands).every((d) => get(impChecked)[String(d.id)]));
  function toggleAll() {
    const on = !get(allChecked);
    const c = {};
    for (const d of get(cands)) c[String(d.id)] = on;
    set(impChecked, c, true);
  }
  async function doImport() {
    const ids = get(cands).filter((d) => get(impChecked)[String(d.id)]).map((d) => Number(d.id));
    if (!ids.length) {
      $$props.ctx.toast("至少勾选一张合同", true);
      return;
    }
    set(impSaving, true);
    try {
      const r = await $$props.ctx.api("/receivables/from-contracts", { method: "POST", body: { ids } });
      set(impOpen, false);
      $$props.ctx.toast(`已生成 ${r.created} 张应收`);
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(impSaving, false);
    }
  }
  const fieldCls = "space-y-1.5";
  const cbCls = "size-4 shrink-0 cursor-pointer accent-[var(--primary)]";
  const tabValue = user_derived(() => tab0);
  const diff = user_derived(() => (Number(get(pm).amount) || 0) - allocTotal());
  var div = root_42();
  var node = child(div);
  {
    let $0 = user_derived(() => `${get(isAdmin) ? owner0 ? "管理员查看指定成员的应收与回款" : "全部成员应收汇总，可切换成员查看" : "只统计你名下客户的应收与回款"} · 未收金额一律由回款核销自动算出`);
    Page_head(node, {
      title: "应收 · 回款",
      get desc() {
        return get($0);
      },
      children: ($$anchor2, $$slotProps) => {
        var fragment = root();
        var node_1 = first_child(fragment);
        Button(node_1, {
          variant: "outline",
          onclick: importForm,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text$1 = text("从合同导入应收");
            append($$anchor3, text$1);
          },
          $$slots: { default: true }
        });
        var node_2 = sibling(node_1, 2);
        Button(node_2, {
          variant: "outline",
          onclick: exportCsv,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_1 = text("导出 CSV");
            append($$anchor3, text_1);
          },
          $$slots: { default: true }
        });
        var node_3 = sibling(node_2, 2);
        Button(node_3, {
          variant: "outline",
          onclick: () => payForm(null),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_2 = text("+ 记一笔回款");
            append($$anchor3, text_2);
          },
          $$slots: { default: true }
        });
        var node_4 = sibling(node_3, 2);
        Button(node_4, {
          onclick: () => arForm(null),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_3 = text("+ 新增应收");
            append($$anchor3, text_3);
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
          Empty($$anchor3, { title: "正在加载应收台账…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_22 = ($$anchor2) => {
      var fragment_5 = root_22();
      var div_1 = first_child(fragment_5);
      var node_6 = child(div_1);
      {
        let $0 = user_derived(() => money(get(ov).total));
        let $1 = user_derived(() => `共 ${get(ov).count} 笔 · 未回款 ${get(ov).open} 笔 · 已开票 ${get(ov).invoicedCount || 0} 笔`);
        Stat(node_6, {
          label: "应收总额",
          get value() {
            return get($0);
          },
          get sub() {
            return get($1);
          },
          tone: "primary"
        });
      }
      var node_7 = sibling(node_6, 2);
      {
        let $0 = user_derived(() => money(get(ov).received));
        let $1 = user_derived(() => `本月回款 ${money(get(ov).monthReceived)}`);
        Stat(node_7, {
          label: "已回款",
          get value() {
            return get($0);
          },
          get sub() {
            return get($1);
          },
          tone: "success"
        });
      }
      var node_8 = sibling(node_7, 2);
      {
        let $0 = user_derived(() => money(get(ov).outstanding));
        let $1 = user_derived(() => `部分回款 ${get(ov).partial} 笔 · 已结清 ${get(ov).paid} 笔`);
        Stat(node_8, {
          label: "未回款",
          get value() {
            return get($0);
          },
          get sub() {
            return get($1);
          },
          tone: "warning"
        });
      }
      var node_9 = sibling(node_8, 2);
      {
        let $0 = user_derived(() => money(get(ov).overdueAmount));
        let $1 = user_derived(() => `${get(ov).overdueCount} 笔逾期 · 预收余额 ${money(get(ov).prepaid)}`);
        Stat(node_9, {
          label: "逾期未收",
          get value() {
            return get($0);
          },
          get sub() {
            return get($1);
          },
          tone: "muted"
        });
      }
      reset(div_1);
      var node_10 = sibling(div_1, 2);
      Card(node_10, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_6 = root_21();
          var div_2 = first_child(fragment_6);
          var node_11 = child(div_2);
          Segmented(node_11, {
            get value() {
              return get(tabValue);
            },
            options: [
              { value: "ar", label: "应收台账" },
              { value: "pay", label: "回款记录" }
            ],
            onchange: (v) => go({ tab: v || "ar", st: "", inv: "" })
          });
          var form = sibling(node_11, 2);
          var div_3 = child(form);
          var node_12 = sibling(child(div_3), 2);
          {
            let $0 = user_derived(() => tab0 === "ar" ? "客户 / 单号 / 摘要" : "客户 / 凭证号 / 备注");
            Input(node_12, {
              class: "pl-8",
              get placeholder() {
                return get($0);
              },
              get value() {
                return get(kw);
              },
              set value($$value) {
                set(kw, $$value, true);
              }
            });
          }
          reset(div_3);
          var node_13 = sibling(div_3, 2);
          Select(node_13, {
            class: "w-[150px]",
            get value() {
              return get(cid);
            },
            set value($$value) {
              set(cid, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_7 = root_2();
              var option = first_child(fragment_7);
              option.value = option.__value = "";
              var node_14 = sibling(option, 2);
              each(node_14, 17, custList, (c) => c.id, ($$anchor5, c) => {
                var option_1 = root_1();
                var text_4 = only_child(option_1, true);
                var option_1_value = {};
                template_effect(
                  ($0, $1) => {
                    set_text(text_4, $0);
                    if (option_1_value !== (option_1_value = $1)) {
                      option_1.value = (option_1.__value = option_1_value) ?? "";
                    }
                  },
                  [() => custDisp(get(c)), () => String(get(c).id)]
                );
                append($$anchor5, option_1);
              });
              append($$anchor4, fragment_7);
            },
            $$slots: { default: true }
          });
          var node_15 = sibling(node_13, 2);
          {
            var consequent_2 = ($$anchor4) => {
              var fragment_8 = root_5();
              var node_16 = first_child(fragment_8);
              Select(node_16, {
                class: "w-[110px]",
                get value() {
                  return get(st);
                },
                set value($$value) {
                  set(st, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_9 = root_3();
                  var option_2 = first_child(fragment_9);
                  option_2.value = option_2.__value = "";
                  var option_3 = sibling(option_2, 2);
                  option_3.value = option_3.__value = "unpaid";
                  var option_4 = sibling(option_3, 2);
                  option_4.value = option_4.__value = "overdue";
                  var option_5 = sibling(option_4, 2);
                  option_5.value = option_5.__value = "paid";
                  append($$anchor5, fragment_9);
                },
                $$slots: { default: true }
              });
              var node_17 = sibling(node_16, 2);
              Select(node_17, {
                class: "w-[110px]",
                get value() {
                  return get(inv);
                },
                set value($$value) {
                  set(inv, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_10 = root_4();
                  var option_6 = first_child(fragment_10);
                  option_6.value = option_6.__value = "";
                  var option_7 = sibling(option_6, 2);
                  option_7.value = option_7.__value = "yes";
                  var option_8 = sibling(option_7, 2);
                  option_8.value = option_8.__value = "no";
                  append($$anchor5, fragment_10);
                },
                $$slots: { default: true }
              });
              append($$anchor4, fragment_8);
            };
            if_block(node_15, ($$render) => {
              if (tab0 === "ar") $$render(consequent_2);
            });
          }
          var node_18 = sibling(node_15, 2);
          {
            var consequent_3 = ($$anchor4) => {
              Select($$anchor4, {
                class: "w-[126px]",
                name: "owner",
                get value() {
                  return get(owner);
                },
                set value($$value) {
                  set(owner, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_12 = root_6();
                  var option_9 = first_child(fragment_12);
                  option_9.value = option_9.__value = "";
                  var node_19 = sibling(option_9, 2);
                  each(node_19, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor6, o) => {
                    var option_10 = root_1();
                    var text_5 = only_child(option_10);
                    var option_10_value = {};
                    template_effect(
                      ($0) => {
                        set_text(text_5, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                        if (option_10_value !== (option_10_value = $0)) {
                          option_10.value = (option_10.__value = option_10_value) ?? "";
                        }
                      },
                      [() => String(get(o).id)]
                    );
                    append($$anchor6, option_10);
                  });
                  append($$anchor5, fragment_12);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_18, ($$render) => {
              if (get(isAdmin)) $$render(consequent_3);
            });
          }
          var node_20 = sibling(node_18, 2);
          Button(node_20, {
            type: "submit",
            size: "sm",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_6 = text("筛选");
              append($$anchor4, text_6);
            },
            $$slots: { default: true }
          });
          reset(form);
          reset(div_2);
          var node_21 = sibling(div_2, 2);
          {
            var consequent_16 = ($$anchor4) => {
              var fragment_13 = comment();
              var node_22 = first_child(fragment_13);
              {
                var consequent_4 = ($$anchor5) => {
                  var div_4 = root_7();
                  var node_23 = child(div_4);
                  Empty(node_23, {
                    title: "还没有应收记录",
                    desc: "合同改成「交货中」或「已完成」后，点「从合同导入应收」把金额一次带过来，也可以手工新增",
                    icon: true
                  });
                  reset(div_4);
                  append($$anchor5, div_4);
                };
                var alternate_5 = ($$anchor5) => {
                  var div_5 = root_14();
                  var table = child(div_5);
                  var thead = child(table);
                  var tr = child(thead);
                  var th = child(tr);
                  var th_1 = sibling(th);
                  var th_2 = sibling(th_1);
                  var th_3 = sibling(th_2);
                  var th_4 = sibling(th_3);
                  var th_5 = sibling(th_4);
                  var th_6 = sibling(th_5);
                  var th_7 = sibling(th_6);
                  var th_8 = sibling(th_7);
                  reset(tr);
                  reset(thead);
                  var tbody = sibling(thead);
                  each(tbody, 21, () => get(list), (r) => r.id, ($$anchor6, r) => {
                    var tr_1 = root_13();
                    var td = child(tr_1);
                    var div_6 = child(td);
                    var text_7 = only_child(div_6, true);
                    var node_24 = sibling(div_6, 2);
                    {
                      var consequent_5 = ($$anchor7) => {
                        var div_7 = root_8();
                        var text_8 = only_child(div_7, true);
                        template_effect(() => set_text(text_8, get(r).owner_name));
                        append($$anchor7, div_7);
                      };
                      if_block(node_24, ($$render) => {
                        if (get(isAdmin) && get(r).owner_name) $$render(consequent_5);
                      });
                    }
                    reset(td);
                    var td_1 = sibling(td);
                    var node_25 = child(td_1);
                    {
                      var consequent_6 = ($$anchor7) => {
                        var fragment_14 = root_9();
                        var a_1 = first_child(fragment_14);
                        var text_9 = only_child(a_1, true);
                        var text_10 = sibling(a_1, 1, true);
                        template_effect(() => {
                          set_attribute(a_1, "href", `#/doc?id=${get(r).document_id}`);
                          set_text(text_9, get(r).doc_no);
                          set_text(text_10, get(r).title && get(r).title !== get(r).doc_no ? " · " + get(r).title : "");
                        });
                        append($$anchor7, fragment_14);
                      };
                      var alternate = ($$anchor7) => {
                        var text_11 = text();
                        template_effect(() => set_text(text_11, get(r).title || "—"));
                        append($$anchor7, text_11);
                      };
                      if_block(node_25, ($$render) => {
                        if (get(r).doc_no) $$render(consequent_6);
                        else $$render(alternate, -1);
                      });
                    }
                    var node_26 = sibling(node_25, 2);
                    {
                      var consequent_7 = ($$anchor7) => {
                        var div_8 = root_8();
                        var text_12 = only_child(div_8);
                        template_effect(() => set_text(text_12, `发票 ${get(r).invoice_no ?? ""}`));
                        append($$anchor7, div_8);
                      };
                      if_block(node_26, ($$render) => {
                        if (get(r).invoice_no) $$render(consequent_7);
                      });
                    }
                    var node_27 = sibling(node_26, 2);
                    {
                      var consequent_8 = ($$anchor7) => {
                        var div_9 = root_8();
                        var text_13 = only_child(div_9, true);
                        template_effect(() => set_text(text_13, get(r).note));
                        append($$anchor7, div_9);
                      };
                      if_block(node_27, ($$render) => {
                        if (get(r).note) $$render(consequent_8);
                      });
                    }
                    reset(td_1);
                    var td_2 = sibling(td_1);
                    var text_14 = only_child(td_2, true);
                    var td_3 = sibling(td_2);
                    var node_28 = child(td_3);
                    {
                      var consequent_9 = ($$anchor7) => {
                        var text_15 = text();
                        template_effect(($0) => set_text(text_15, $0), [() => money(get(r).received)]);
                        append($$anchor7, text_15);
                      };
                      var alternate_1 = ($$anchor7) => {
                        var text_16 = text("—");
                        append($$anchor7, text_16);
                      };
                      if_block(node_28, ($$render) => {
                        if (get(r).received) $$render(consequent_9);
                        else $$render(alternate_1, -1);
                      });
                    }
                    reset(td_3);
                    var td_4 = sibling(td_3);
                    var text_17 = only_child(td_4, true);
                    var td_5 = sibling(td_4);
                    var node_29 = child(td_5);
                    {
                      var consequent_10 = ($$anchor7) => {
                        var span = root_10();
                        var text_18 = only_child(span, true);
                        template_effect(() => {
                          set_class(span, 1, clsx(get(r).overdue ? "font-semibold text-destructive" : "text-muted-foreground"));
                          set_text(text_18, get(r).due_date);
                        });
                        append($$anchor7, span);
                      };
                      var alternate_2 = ($$anchor7) => {
                        var span_1 = root_11();
                        append($$anchor7, span_1);
                      };
                      if_block(node_29, ($$render) => {
                        if (get(r).due_date) $$render(consequent_10);
                        else $$render(alternate_2, -1);
                      });
                    }
                    reset(td_5);
                    var td_6 = sibling(td_5);
                    var button = child(td_6);
                    var node_30 = child(button);
                    {
                      var consequent_11 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "success",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_19 = text("已开票");
                            append($$anchor8, text_19);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var alternate_3 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "secondary",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_20 = text("未开票");
                            append($$anchor8, text_20);
                          },
                          $$slots: { default: true }
                        });
                      };
                      if_block(node_30, ($$render) => {
                        if (get(r).invoiced) $$render(consequent_11);
                        else $$render(alternate_3, -1);
                      });
                    }
                    reset(button);
                    reset(td_6);
                    var td_7 = sibling(td_6);
                    var node_31 = child(td_7);
                    {
                      var consequent_12 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "success",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_21 = text("已结清");
                            append($$anchor8, text_21);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var consequent_13 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "danger",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_22 = text();
                            template_effect(($0) => set_text(text_22, `逾期 ${$0 ?? ""} 天`), [() => overdueDays(get(r))]);
                            append($$anchor8, text_22);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var consequent_14 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "info",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_23 = text("部分回款");
                            append($$anchor8, text_23);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var alternate_4 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "secondary",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_24 = text("未回款");
                            append($$anchor8, text_24);
                          },
                          $$slots: { default: true }
                        });
                      };
                      if_block(node_31, ($$render) => {
                        if (get(r).status === "paid") $$render(consequent_12);
                        else if (get(r).overdue) $$render(consequent_13, 1);
                        else if (get(r).status === "partial") $$render(consequent_14, 2);
                        else $$render(alternate_4, -1);
                      });
                    }
                    reset(td_7);
                    var td_8 = sibling(td_7);
                    var div_10 = child(td_8);
                    var node_32 = child(div_10);
                    {
                      var consequent_15 = ($$anchor7) => {
                        var button_1 = root_12();
                        delegated("click", button_1, () => payForm({
                          customer_id: get(r).customer_id,
                          receivable_id: get(r).id,
                          amount: get(r).outstanding
                        }));
                        append($$anchor7, button_1);
                      };
                      if_block(node_32, ($$render) => {
                        if (get(r).status !== "paid") $$render(consequent_15);
                      });
                    }
                    var button_2 = sibling(node_32, 2);
                    var button_3 = sibling(button_2, 2);
                    reset(div_10);
                    reset(td_8);
                    reset(tr_1);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7) => {
                        set_class(tr_1, 1, clsx(rowCls));
                        set_class(td, 1, clsx(tdCls));
                        set_text(text_7, get(r).customer_name || "—");
                        set_class(td_1, 1, $0);
                        set_class(td_2, 1, clsx(tdRightCls));
                        set_text(text_14, $1);
                        set_class(td_3, 1, $2);
                        set_class(td_4, 1, $3);
                        set_text(text_17, $4);
                        set_class(td_5, 1, $5);
                        set_class(td_6, 1, clsx(tdCls));
                        button.disabled = $6;
                        set_class(td_7, 1, clsx(tdCls));
                        set_class(td_8, 1, $7);
                      },
                      [
                        () => clsx(cn(tdCls, "text-foreground/85")),
                        () => money(get(r).amount),
                        () => clsx(cn(tdRightCls, "text-muted-foreground")),
                        () => clsx(cn(tdRightCls, "font-semibold")),
                        () => money(get(r).outstanding),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums")),
                        () => !!get(invToggling)[String(get(r).id)],
                        () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                      ]
                    );
                    delegated("click", button, () => toggleInvoiced(get(r)));
                    delegated("click", button_2, () => arForm(get(r)));
                    delegated("click", button_3, () => delAr(get(r)));
                    append($$anchor6, tr_1);
                  });
                  reset(tbody);
                  reset(table);
                  reset(div_5);
                  template_effect(() => {
                    set_class(table, 1, clsx(tableCls));
                    set_class(th, 1, clsx(thCls));
                    set_class(th_1, 1, clsx(thCls));
                    set_class(th_2, 1, clsx(thRightCls));
                    set_class(th_3, 1, clsx(thRightCls));
                    set_class(th_4, 1, clsx(thRightCls));
                    set_class(th_5, 1, clsx(thCls));
                    set_class(th_6, 1, clsx(thCls));
                    set_class(th_7, 1, clsx(thCls));
                    set_class(th_8, 1, clsx(thRightCls));
                  });
                  append($$anchor5, div_5);
                };
                if_block(node_22, ($$render) => {
                  if (!get(list).length) $$render(consequent_4);
                  else $$render(alternate_5, -1);
                });
              }
              append($$anchor4, fragment_13);
            };
            var alternate_8 = ($$anchor4) => {
              var fragment_24 = comment();
              var node_33 = first_child(fragment_24);
              {
                var consequent_17 = ($$anchor5) => {
                  var div_11 = root_7();
                  var node_34 = child(div_11);
                  Empty(node_34, {
                    title: "还没有回款记录",
                    desc: "收到客户货款后在这里记一笔，会自动冲抵对应的应收",
                    icon: true
                  });
                  reset(div_11);
                  append($$anchor5, div_11);
                };
                var alternate_7 = ($$anchor5) => {
                  var div_12 = root_19();
                  var table_1 = child(div_12);
                  var thead_1 = child(table_1);
                  var tr_2 = child(thead_1);
                  var th_9 = child(tr_2);
                  var th_10 = sibling(th_9);
                  var th_11 = sibling(th_10);
                  var th_12 = sibling(th_11);
                  var th_13 = sibling(th_12);
                  var th_14 = sibling(th_13);
                  var th_15 = sibling(th_14);
                  var th_16 = sibling(th_15);
                  reset(tr_2);
                  reset(thead_1);
                  var tbody_1 = sibling(thead_1);
                  each(tbody_1, 21, () => get(list), (p) => p.id, ($$anchor6, p) => {
                    var tr_3 = root_18();
                    var td_9 = child(tr_3);
                    var text_25 = only_child(td_9, true);
                    var td_10 = sibling(td_9);
                    var div_13 = child(td_10);
                    var text_26 = only_child(div_13, true);
                    var node_35 = sibling(div_13, 2);
                    {
                      var consequent_18 = ($$anchor7) => {
                        var div_14 = root_8();
                        var text_27 = only_child(div_14, true);
                        template_effect(() => set_text(text_27, get(p).owner_name));
                        append($$anchor7, div_14);
                      };
                      if_block(node_35, ($$render) => {
                        if (get(isAdmin) && get(p).owner_name) $$render(consequent_18);
                      });
                    }
                    reset(td_10);
                    var td_11 = sibling(td_10);
                    var text_28 = only_child(td_11, true);
                    var td_12 = sibling(td_11);
                    var text_29 = only_child(td_12, true);
                    var td_13 = sibling(td_12);
                    var node_36 = child(td_13);
                    {
                      var consequent_19 = ($$anchor7) => {
                        var span_2 = root_15();
                        var text_30 = only_child(span_2);
                        template_effect(() => set_text(text_30, `冲抵 ${get(p).alloc_count ?? ""} 张应收`));
                        append($$anchor7, span_2);
                      };
                      var alternate_6 = ($$anchor7) => {
                        var span_3 = root_16();
                        append($$anchor7, span_3);
                      };
                      if_block(node_36, ($$render) => {
                        if (get(p).alloc_count) $$render(consequent_19);
                        else $$render(alternate_6, -1);
                      });
                    }
                    reset(td_13);
                    var td_14 = sibling(td_13);
                    var text_31 = child(td_14);
                    var node_37 = sibling(text_31);
                    {
                      var consequent_20 = ($$anchor7) => {
                        var div_15 = root_17();
                        var text_32 = only_child(div_15, true);
                        template_effect(() => set_text(text_32, get(p).account));
                        append($$anchor7, div_15);
                      };
                      if_block(node_37, ($$render) => {
                        if (get(p).account) $$render(consequent_20);
                      });
                    }
                    reset(td_14);
                    var td_15 = sibling(td_14);
                    var text_33 = only_child(td_15, true);
                    var td_16 = sibling(td_15);
                    var div_16 = child(td_16);
                    var button_4 = child(div_16);
                    var button_5 = sibling(button_4, 2);
                    reset(div_16);
                    reset(td_16);
                    reset(tr_3);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7) => {
                        set_class(tr_3, 1, clsx(rowCls));
                        set_class(td_9, 1, $0);
                        set_text(text_25, get(p).pay_date);
                        set_class(td_10, 1, clsx(tdCls));
                        set_text(text_26, get(p).customer_name || "—");
                        set_class(td_11, 1, $1);
                        set_text(text_28, $2);
                        set_class(td_12, 1, clsx(tdCls));
                        set_text(text_29, $3);
                        set_class(td_13, 1, $4);
                        set_class(td_14, 1, $5);
                        set_text(text_31, `${(get(p).ref_no || "—") ?? ""} `);
                        set_class(td_15, 1, $6);
                        set_attribute(td_15, "title", get(p).note || "");
                        set_text(text_33, get(p).note || "");
                        set_class(td_16, 1, $7);
                      },
                      [
                        () => clsx(cn(tdCls, "whitespace-nowrap font-mono text-[12px] text-foreground/75")),
                        () => clsx(cn(tdRightCls, "font-semibold")),
                        () => money(get(p).amount),
                        () => get(p).method_label || methodLabel(get(p).method),
                        () => clsx(cn(tdCls, "text-[12px]")),
                        () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdCls, "max-w-[220px] truncate text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                      ]
                    );
                    delegated("click", button_4, () => editPay(get(p).id));
                    delegated("click", button_5, () => delPay(get(p)));
                    append($$anchor6, tr_3);
                  });
                  reset(tbody_1);
                  reset(table_1);
                  reset(div_12);
                  template_effect(() => {
                    set_class(table_1, 1, clsx(tableCls));
                    set_class(th_9, 1, clsx(thCls));
                    set_class(th_10, 1, clsx(thCls));
                    set_class(th_11, 1, clsx(thRightCls));
                    set_class(th_12, 1, clsx(thCls));
                    set_class(th_13, 1, clsx(thCls));
                    set_class(th_14, 1, clsx(thCls));
                    set_class(th_15, 1, clsx(thCls));
                    set_class(th_16, 1, clsx(thRightCls));
                  });
                  append($$anchor5, div_12);
                };
                if_block(node_33, ($$render) => {
                  if (!get(list).length) $$render(consequent_17);
                  else $$render(alternate_7, -1);
                });
              }
              append($$anchor4, fragment_24);
            };
            if_block(node_21, ($$render) => {
              if (tab0 === "ar") $$render(consequent_16);
              else $$render(alternate_8, -1);
            });
          }
          var node_38 = sibling(node_21, 2);
          {
            var consequent_21 = ($$anchor4) => {
              var div_17 = root_20();
              var text_34 = only_child(div_17);
              template_effect(() => set_text(text_34, `共 ${get(list).length ?? ""} 条${tab0 === "ar" ? " · 未结清的排在前面，同状态按约定回款日先后" : ""}`));
              append($$anchor4, div_17);
            };
            if_block(node_38, ($$render) => {
              if (get(list).length) $$render(consequent_21);
            });
          }
          event("submit", form, submitFilter);
          append($$anchor3, fragment_6);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_5);
    };
    if_block(node_5, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(ov)) $$render(consequent_1, 1);
      else if (get(ov)) $$render(consequent_22, 2);
    });
  }
  var node_39 = sibling(node_5, 2);
  {
    var consequent_26 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_26 = root_5();
          var node_40 = first_child(fragment_26);
          Button(node_40, {
            variant: "outline",
            onclick: () => set(arOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_35 = text("取消");
              append($$anchor4, text_35);
            },
            $$slots: { default: true }
          });
          var node_41 = sibling(node_40, 2);
          Button(node_41, {
            get disabled() {
              return get(arSaving);
            },
            onclick: saveAr,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_36 = text();
              template_effect(() => set_text(text_36, get(arSaving) ? "保存中…" : "保存"));
              append($$anchor4, text_36);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_26);
        };
        let $0 = user_derived(() => get(arEditing) ? "编辑应收" : "新增应收");
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          wide: true,
          onclose: () => set(arOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_28 = root_28();
            var div_18 = first_child(fragment_28);
            var div_19 = child(div_18);
            set_class(div_19, 1, clsx(fieldCls));
            var node_42 = child(div_19);
            Label(node_42, {
              for: "ar-cust",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_29 = root_23();
                next();
                append($$anchor4, fragment_29);
              },
              $$slots: { default: true }
            });
            var node_43 = sibling(node_42, 2);
            {
              let $02 = user_derived(() => !!get(arEditing));
              Select(node_43, {
                id: "ar-cust",
                get disabled() {
                  return get($02);
                },
                get value() {
                  return get(ar).customer_id;
                },
                set value($$value) {
                  get(ar).customer_id = $$value;
                },
                children: ($$anchor4, $$slotProps2) => {
                  var fragment_30 = root_5();
                  var node_44 = first_child(fragment_30);
                  {
                    var consequent_23 = ($$anchor5) => {
                      var option_11 = root_24();
                      option_11.value = option_11.__value = "";
                      append($$anchor5, option_11);
                    };
                    if_block(node_44, ($$render) => {
                      if (!get(arEditing)) $$render(consequent_23);
                    });
                  }
                  var node_45 = sibling(node_44, 2);
                  each(node_45, 17, custList, (c) => c.id, ($$anchor5, c) => {
                    var option_12 = root_1();
                    var text_37 = only_child(option_12, true);
                    var option_12_value = {};
                    template_effect(
                      ($03, $1) => {
                        set_text(text_37, $03);
                        if (option_12_value !== (option_12_value = $1)) {
                          option_12.value = (option_12.__value = option_12_value) ?? "";
                        }
                      },
                      [() => custDisp(get(c)), () => String(get(c).id)]
                    );
                    append($$anchor5, option_12);
                  });
                  append($$anchor4, fragment_30);
                },
                $$slots: { default: true }
              });
            }
            reset(div_19);
            var div_20 = sibling(div_19, 2);
            set_class(div_20, 1, clsx(fieldCls));
            var node_46 = child(div_20);
            Label(node_46, {
              for: "ar-amount",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_31 = root_25();
                next();
                append($$anchor4, fragment_31);
              },
              $$slots: { default: true }
            });
            var node_47 = sibling(node_46, 2);
            Input(node_47, {
              id: "ar-amount",
              type: "number",
              min: "0",
              step: "0.01",
              placeholder: "0.00",
              get value() {
                return get(ar).amount;
              },
              set value($$value) {
                get(ar).amount = $$value;
              }
            });
            reset(div_20);
            var div_21 = sibling(div_20, 2);
            set_class(div_21, 1, clsx(fieldCls));
            var node_48 = child(div_21);
            Label(node_48, {
              for: "ar-due",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_38 = text("约定回款日");
                append($$anchor4, text_38);
              },
              $$slots: { default: true }
            });
            var node_49 = sibling(node_48, 2);
            Input(node_49, {
              id: "ar-due",
              type: "date",
              get value() {
                return get(ar).due_date;
              },
              set value($$value) {
                get(ar).due_date = $$value;
              }
            });
            reset(div_21);
            var div_22 = sibling(div_21, 2);
            set_class(div_22, 1, clsx(fieldCls));
            var node_50 = child(div_22);
            Label(node_50, {
              for: "ar-inv",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_39 = text("发票号");
                append($$anchor4, text_39);
              },
              $$slots: { default: true }
            });
            var node_51 = sibling(node_50, 2);
            Input(node_51, {
              id: "ar-inv",
              placeholder: "选填",
              get value() {
                return get(ar).invoice_no;
              },
              set value($$value) {
                get(ar).invoice_no = $$value;
              }
            });
            reset(div_22);
            var div_23 = sibling(div_22, 2);
            var node_52 = child(div_23);
            Label(node_52, {
              for: "ar-invoiced",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_40 = text("是否已开发票");
                append($$anchor4, text_40);
              },
              $$slots: { default: true }
            });
            var label = sibling(node_52, 2);
            var input = child(label);
            remove_input_defaults(input);
            set_class(input, 1, clsx(cbCls));
            var span_4 = sibling(input, 2);
            var text_41 = only_child(span_4, true);
            reset(label);
            reset(div_23);
            var div_24 = sibling(div_23, 2);
            var node_53 = child(div_24);
            Label(node_53, {
              for: "ar-title",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_42 = text("摘要");
                append($$anchor4, text_42);
              },
              $$slots: { default: true }
            });
            var node_54 = sibling(node_53, 2);
            Input(node_54, {
              id: "ar-title",
              placeholder: "如：XX 项目合同款 / 尾款",
              get value() {
                return get(ar).title;
              },
              set value($$value) {
                get(ar).title = $$value;
              }
            });
            reset(div_24);
            var div_25 = sibling(div_24, 2);
            var node_55 = child(div_25);
            Label(node_55, {
              for: "ar-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_43 = text("备注");
                append($$anchor4, text_43);
              },
              $$slots: { default: true }
            });
            var node_56 = sibling(node_55, 2);
            Input(node_56, {
              id: "ar-note",
              get value() {
                return get(ar).note;
              },
              set value($$value) {
                get(ar).note = $$value;
              }
            });
            reset(div_25);
            reset(div_18);
            var node_57 = sibling(div_18, 2);
            {
              var consequent_24 = ($$anchor4) => {
                var p_1 = root_26();
                var text_44 = only_child(p_1);
                template_effect(($02) => set_text(text_44, `这张应收已经收到 ${$02 ?? ""}，金额不能改到比已收还少。`), [() => money(get(arEditing).received)]);
                append($$anchor4, p_1);
              };
              if_block(node_57, ($$render) => {
                if (get(arEditing) && get(arEditing).received) $$render(consequent_24);
              });
            }
            var node_58 = sibling(node_57, 2);
            {
              var consequent_25 = ($$anchor4) => {
                var p_2 = root_27();
                var text_45 = only_child(p_2);
                template_effect(() => set_text(text_45, `关联单据：${get(arEditing).doc_no ?? ""}`));
                append($$anchor4, p_2);
              };
              if_block(node_58, ($$render) => {
                if (get(arEditing) && get(arEditing).doc_no) $$render(consequent_25);
              });
            }
            template_effect(
              ($02, $1, $2) => {
                set_class(div_23, 1, $02);
                set_text(text_41, get(ar).invoiced ? "已开发票" : "未开发票");
                set_class(div_24, 1, $1);
                set_class(div_25, 1, $2);
              },
              [
                () => clsx(cn(fieldCls, "sm:col-span-2")),
                () => clsx(cn(fieldCls, "sm:col-span-2")),
                () => clsx(cn(fieldCls, "sm:col-span-2"))
              ]
            );
            bind_checked(input, () => get(ar).invoiced, ($$value) => get(ar).invoiced = $$value);
            append($$anchor3, fragment_28);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_39, ($$render) => {
      if (get(arOpen)) $$render(consequent_26);
    });
  }
  var node_59 = sibling(node_39, 2);
  {
    var consequent_34 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_33 = root_5();
          var node_60 = first_child(fragment_33);
          Button(node_60, {
            variant: "outline",
            onclick: () => set(payOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_46 = text("取消");
              append($$anchor4, text_46);
            },
            $$slots: { default: true }
          });
          var node_61 = sibling(node_60, 2);
          Button(node_61, {
            get disabled() {
              return get(pmSaving);
            },
            onclick: savePay,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_47 = text();
              template_effect(() => set_text(text_47, get(pmSaving) ? "保存中…" : "保存回款"));
              append($$anchor4, text_47);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_33);
        };
        let $0 = user_derived(() => get(payEditing) ? "编辑回款" : "记一笔回款");
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          wide: true,
          onclose: () => set(payOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_35 = root_39();
            var div_26 = first_child(fragment_35);
            var div_27 = child(div_26);
            set_class(div_27, 1, clsx(fieldCls));
            var node_62 = child(div_27);
            Label(node_62, {
              for: "pm-cust",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_36 = root_23();
                next();
                append($$anchor4, fragment_36);
              },
              $$slots: { default: true }
            });
            var node_63 = sibling(node_62, 2);
            {
              let $02 = user_derived(() => !!get(payEditing));
              Select(node_63, {
                id: "pm-cust",
                get disabled() {
                  return get($02);
                },
                get value() {
                  return get(pm).customer_id;
                },
                onchange: onPayCustomer,
                children: ($$anchor4, $$slotProps2) => {
                  var fragment_37 = root_5();
                  var node_64 = first_child(fragment_37);
                  {
                    var consequent_27 = ($$anchor5) => {
                      var option_13 = root_24();
                      option_13.value = option_13.__value = "";
                      append($$anchor5, option_13);
                    };
                    if_block(node_64, ($$render) => {
                      if (!get(payEditing)) $$render(consequent_27);
                    });
                  }
                  var node_65 = sibling(node_64, 2);
                  each(node_65, 17, custList, (c) => c.id, ($$anchor5, c) => {
                    var option_14 = root_1();
                    var text_48 = only_child(option_14, true);
                    var option_14_value = {};
                    template_effect(
                      ($03, $1) => {
                        set_text(text_48, $03);
                        if (option_14_value !== (option_14_value = $1)) {
                          option_14.value = (option_14.__value = option_14_value) ?? "";
                        }
                      },
                      [() => custDisp(get(c)), () => String(get(c).id)]
                    );
                    append($$anchor5, option_14);
                  });
                  append($$anchor4, fragment_37);
                },
                $$slots: { default: true }
              });
            }
            reset(div_27);
            var div_28 = sibling(div_27, 2);
            set_class(div_28, 1, clsx(fieldCls));
            var node_66 = child(div_28);
            Label(node_66, {
              for: "pm-date",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_38 = root_29();
                next();
                append($$anchor4, fragment_38);
              },
              $$slots: { default: true }
            });
            var node_67 = sibling(node_66, 2);
            Input(node_67, {
              id: "pm-date",
              type: "date",
              get value() {
                return get(pm).pay_date;
              },
              set value($$value) {
                get(pm).pay_date = $$value;
              }
            });
            reset(div_28);
            var div_29 = sibling(div_28, 2);
            set_class(div_29, 1, clsx(fieldCls));
            var node_68 = child(div_29);
            Label(node_68, {
              for: "pm-amount",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_39 = root_30();
                next();
                append($$anchor4, fragment_39);
              },
              $$slots: { default: true }
            });
            var node_69 = sibling(node_68, 2);
            Input(node_69, {
              id: "pm-amount",
              type: "number",
              min: "0",
              step: "0.01",
              placeholder: "0.00",
              get value() {
                return get(pm).amount;
              },
              set value($$value) {
                get(pm).amount = $$value;
              }
            });
            reset(div_29);
            var div_30 = sibling(div_29, 2);
            set_class(div_30, 1, clsx(fieldCls));
            var node_70 = child(div_30);
            Label(node_70, {
              for: "pm-method",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_49 = text("收款方式");
                append($$anchor4, text_49);
              },
              $$slots: { default: true }
            });
            var node_71 = sibling(node_70, 2);
            Select(node_71, {
              id: "pm-method",
              get value() {
                return get(pm).method;
              },
              set value($$value) {
                get(pm).method = $$value;
              },
              children: ($$anchor4, $$slotProps2) => {
                var fragment_40 = comment();
                var node_72 = first_child(fragment_40);
                each(node_72, 17, () => METHODS, ([k, l]) => k, ($$anchor5, $$item) => {
                  var $$array = user_derived(() => to_array(get($$item), 2));
                  let k = () => get($$array)[0];
                  let l = () => get($$array)[1];
                  var option_15 = root_1();
                  var text_50 = only_child(option_15, true);
                  var option_15_value = {};
                  template_effect(() => {
                    set_text(text_50, l());
                    if (option_15_value !== (option_15_value = k())) {
                      option_15.value = (option_15.__value = option_15_value) ?? "";
                    }
                  });
                  append($$anchor5, option_15);
                });
                append($$anchor4, fragment_40);
              },
              $$slots: { default: true }
            });
            reset(div_30);
            var div_31 = sibling(div_30, 2);
            set_class(div_31, 1, clsx(fieldCls));
            var node_73 = child(div_31);
            Label(node_73, {
              for: "pm-account",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_51 = text("收款账户");
                append($$anchor4, text_51);
              },
              $$slots: { default: true }
            });
            var node_74 = sibling(node_73, 2);
            Input(node_74, {
              id: "pm-account",
              placeholder: "如：农行 6228…（选填）",
              get value() {
                return get(pm).account;
              },
              set value($$value) {
                get(pm).account = $$value;
              }
            });
            reset(div_31);
            var div_32 = sibling(div_31, 2);
            set_class(div_32, 1, clsx(fieldCls));
            var node_75 = child(div_32);
            Label(node_75, {
              for: "pm-ref",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_52 = text("凭证号 / 流水号");
                append($$anchor4, text_52);
              },
              $$slots: { default: true }
            });
            var node_76 = sibling(node_75, 2);
            Input(node_76, {
              id: "pm-ref",
              placeholder: "选填",
              get value() {
                return get(pm).ref_no;
              },
              set value($$value) {
                get(pm).ref_no = $$value;
              }
            });
            reset(div_32);
            var div_33 = sibling(div_32, 2);
            var node_77 = child(div_33);
            Label(node_77, {
              for: "pm-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_53 = text("备注");
                append($$anchor4, text_53);
              },
              $$slots: { default: true }
            });
            var node_78 = sibling(node_77, 2);
            Input(node_78, {
              id: "pm-note",
              placeholder: "如：合同首付款、含承兑 5 万",
              get value() {
                return get(pm).note;
              },
              set value($$value) {
                get(pm).note = $$value;
              }
            });
            reset(div_33);
            reset(div_26);
            var div_34 = sibling(div_26, 2);
            var div_35 = child(div_34);
            var node_79 = sibling(child(div_35), 2);
            Segmented(node_79, {
              size: "sm",
              get value() {
                return get(pmMode);
              },
              options: [
                { value: "auto", label: "按到期日自动冲" },
                { value: "manual", label: "手动选" }
              ],
              onchange: (v) => set(pmMode, v === "manual" ? "manual" : "auto", true)
            });
            reset(div_35);
            var div_36 = sibling(div_35, 2);
            var node_80 = child(div_36);
            {
              var consequent_28 = ($$anchor4) => {
                var p_3 = root_31();
                append($$anchor4, p_3);
              };
              var consequent_30 = ($$anchor4) => {
                var fragment_41 = root_33();
                var node_81 = sibling(first_child(fragment_41), 2);
                {
                  var consequent_29 = ($$anchor5) => {
                    var p_4 = root_32();
                    var text_54 = only_child(p_4);
                    template_effect(($02) => set_text(text_54, `本次 ${$02 ?? ""} 将从最早到期的应收开始依次冲抵。`), [() => money(Number(get(pm).amount) || 0)]);
                    append($$anchor5, p_4);
                  };
                  var d_1 = user_derived(() => (Number(get(pm).amount) || 0) > 0);
                  if_block(node_81, ($$render) => {
                    if (get(d_1)) $$render(consequent_29);
                  });
                }
                append($$anchor4, fragment_41);
              };
              var consequent_31 = ($$anchor4) => {
                var p_5 = root_34();
                append($$anchor4, p_5);
              };
              var alternate_9 = ($$anchor4) => {
                var fragment_42 = root_38();
                var div_37 = first_child(fragment_42);
                var table_2 = child(div_37);
                var thead_2 = child(table_2);
                var tr_4 = child(thead_2);
                var th_17 = child(tr_4);
                var th_18 = sibling(th_17);
                var th_19 = sibling(th_18);
                var th_20 = sibling(th_19);
                var th_21 = sibling(th_20);
                reset(tr_4);
                reset(thead_2);
                var tbody_2 = sibling(thead_2);
                each(tbody_2, 21, () => get(allocRows), (r) => r.id, ($$anchor5, r) => {
                  var tr_5 = root_36();
                  var td_17 = child(tr_5);
                  var input_1 = child(td_17);
                  remove_input_defaults(input_1);
                  set_class(input_1, 1, clsx(cbCls));
                  reset(td_17);
                  var td_18 = sibling(td_17);
                  var text_55 = child(td_18);
                  var div_38 = sibling(text_55);
                  var text_56 = only_child(div_38, true);
                  reset(td_18);
                  var td_19 = sibling(td_18);
                  var text_57 = child(td_19);
                  var node_82 = sibling(text_57);
                  {
                    var consequent_32 = ($$anchor6) => {
                      var div_39 = root_35();
                      var text_58 = only_child(div_39);
                      template_effect(($02) => set_text(text_58, `已收 ${$02 ?? ""}`), [() => money(get(r).received)]);
                      append($$anchor6, div_39);
                    };
                    if_block(node_82, ($$render) => {
                      if (get(r).received) $$render(consequent_32);
                    });
                  }
                  reset(td_19);
                  var td_20 = sibling(td_19);
                  var text_59 = only_child(td_20, true);
                  var td_21 = sibling(td_20);
                  var node_83 = child(td_21);
                  {
                    let $02 = user_derived(() => get(picked)[String(get(r).id)] != null ? get(picked)[String(get(r).id)] : "");
                    Input(node_83, {
                      class: "h-8 w-[118px] text-right",
                      type: "number",
                      min: "0",
                      step: "0.01",
                      placeholder: "0.00",
                      get value() {
                        return get($02);
                      },
                      oninput: (e) => setPickAmt(get(r), e.currentTarget.value)
                    });
                  }
                  reset(td_21);
                  reset(tr_5);
                  template_effect(
                    ($02, $1, $2, $3, $4, $5) => {
                      set_class(td_17, 1, $02);
                      set_checked(input_1, $1);
                      set_class(td_18, 1, $2);
                      set_text(text_55, `${get(r).doc_no ? get(r).doc_no + " · " : ""}${(get(r).title || "应收") ?? ""} `);
                      set_text(text_56, get(r).due_date || "未约定回款日");
                      set_class(td_19, 1, clsx(tdRightCls));
                      set_text(text_57, `${$3 ?? ""} `);
                      set_class(td_20, 1, $4);
                      set_text(text_59, $5);
                      set_class(td_21, 1, clsx(tdRightCls));
                    },
                    [
                      () => clsx(cn(tdCls, "text-center")),
                      () => get(picked)[String(get(r).id)] != null,
                      () => clsx(cn(tdCls, "text-[12.5px]")),
                      () => money(get(r).amount),
                      () => clsx(cn(tdRightCls, "font-semibold")),
                      () => money(get(r).outstanding)
                    ]
                  );
                  delegated("change", input_1, (e) => togglePick(get(r), e.currentTarget.checked));
                  append($$anchor5, tr_5);
                });
                reset(tbody_2);
                reset(table_2);
                reset(div_37);
                var p_6 = sibling(div_37, 2);
                var b_1 = sibling(child(p_6));
                var text_60 = only_child(b_1, true);
                var text_61 = sibling(b_1);
                var node_84 = sibling(text_61);
                {
                  var consequent_33 = ($$anchor5) => {
                    var fragment_43 = root_37();
                    next();
                    append($$anchor5, fragment_43);
                  };
                  var d_2 = user_derived(() => allocTotal() > (Number(get(pm).amount) || 0) + 4e-3);
                  if_block(node_84, ($$render) => {
                    if (get(d_2)) $$render(consequent_33);
                  });
                }
                reset(p_6);
                template_effect(
                  ($02, $1, $2, $3) => {
                    set_class(table_2, 1, clsx(tableCls));
                    set_class(th_17, 1, $02);
                    set_class(th_18, 1, clsx(thCls));
                    set_class(th_19, 1, clsx(thRightCls));
                    set_class(th_20, 1, clsx(thRightCls));
                    set_class(th_21, 1, $1);
                    set_text(text_60, $2);
                    set_text(text_61, ` ·
              ${$3 ?? ""} `);
                  },
                  [
                    () => clsx(cn(thCls, "w-9")),
                    () => clsx(cn(thRightCls, "w-[130px]")),
                    () => money(allocTotal()),
                    () => get(diff) > 4e-3 ? `剩余 ${money(get(diff))} 记作预收` : "正好冲完"
                  ]
                );
                append($$anchor4, fragment_42);
              };
              if_block(node_80, ($$render) => {
                if (!get(customerIdNow)) $$render(consequent_28);
                else if (get(pmMode) === "auto") $$render(consequent_30, 1);
                else if (!get(allocRows).length) $$render(consequent_31, 2);
                else $$render(alternate_9, -1);
              });
            }
            reset(div_36);
            reset(div_34);
            template_effect(($02) => set_class(div_33, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
            append($$anchor3, fragment_35);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_59, ($$render) => {
      if (get(payOpen)) $$render(consequent_34);
    });
  }
  var node_85 = sibling(node_59, 2);
  {
    var consequent_37 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_45 = root_5();
          var node_86 = first_child(fragment_45);
          Button(node_86, {
            variant: "outline",
            onclick: () => set(impOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_62 = text();
              template_effect(() => set_text(text_62, get(cands).length ? "取消" : "知道了"));
              append($$anchor4, text_62);
            },
            $$slots: { default: true }
          });
          var node_87 = sibling(node_86, 2);
          {
            var consequent_35 = ($$anchor4) => {
              Button($$anchor4, {
                get disabled() {
                  return get(impSaving);
                },
                onclick: doImport,
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_63 = text();
                  template_effect(() => set_text(text_63, get(impSaving) ? "生成中…" : "生成应收"));
                  append($$anchor5, text_63);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_87, ($$render) => {
              if (get(cands).length) $$render(consequent_35);
            });
          }
          append($$anchor3, fragment_45);
        };
        Dialog($$anchor2, {
          title: "从合同生成应收",
          wide: true,
          onclose: () => set(impOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_49 = comment();
            var node_88 = first_child(fragment_49);
            {
              var consequent_36 = ($$anchor4) => {
                var fragment_50 = root_41();
                var div_40 = sibling(first_child(fragment_50), 2);
                var table_3 = child(div_40);
                var thead_3 = child(table_3);
                var tr_6 = child(thead_3);
                var th_22 = child(tr_6);
                var input_2 = child(th_22);
                remove_input_defaults(input_2);
                set_class(input_2, 1, clsx(cbCls));
                reset(th_22);
                var th_23 = sibling(th_22);
                var th_24 = sibling(th_23);
                var th_25 = sibling(th_24);
                var th_26 = sibling(th_25);
                reset(tr_6);
                reset(thead_3);
                var tbody_3 = sibling(thead_3);
                each(tbody_3, 21, () => get(cands), (d) => d.id, ($$anchor5, d) => {
                  var tr_7 = root_40();
                  var td_22 = child(tr_7);
                  var input_3 = child(td_22);
                  remove_input_defaults(input_3);
                  set_class(input_3, 1, clsx(cbCls));
                  reset(td_22);
                  var td_23 = sibling(td_22);
                  var text_64 = child(td_23);
                  var div_41 = sibling(text_64);
                  var text_65 = only_child(div_41, true);
                  reset(td_23);
                  var td_24 = sibling(td_23);
                  var text_66 = only_child(td_24, true);
                  var td_25 = sibling(td_24);
                  var text_67 = only_child(td_25, true);
                  var td_26 = sibling(td_25);
                  var text_68 = only_child(td_26, true);
                  reset(tr_7);
                  template_effect(
                    ($0, $1, $2, $3, $4) => {
                      set_class(td_22, 1, $0);
                      set_checked(input_3, $1);
                      set_class(td_23, 1, $2);
                      set_text(text_64, `${get(d).doc_no ?? ""} `);
                      set_text(text_65, get(d).title || "");
                      set_class(td_24, 1, clsx(tdCls));
                      set_text(text_66, get(d).customer_name || "—");
                      set_class(td_25, 1, clsx(tdRightCls));
                      set_text(text_67, $3);
                      set_class(td_26, 1, $4);
                      set_text(text_68, get(d).doc_date);
                    },
                    [
                      () => clsx(cn(tdCls, "text-center")),
                      () => !!get(impChecked)[String(get(d).id)],
                      () => clsx(cn(tdCls, "font-mono text-[12px]")),
                      () => money(get(d).amount),
                      () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground"))
                    ]
                  );
                  delegated("change", input_3, (e) => {
                    set(
                      impChecked,
                      {
                        ...get(impChecked),
                        [String(get(d).id)]: e.currentTarget.checked
                      },
                      true
                    );
                  });
                  append($$anchor5, tr_7);
                });
                reset(tbody_3);
                reset(table_3);
                reset(div_40);
                template_effect(
                  ($0) => {
                    set_class(table_3, 1, clsx(tableCls));
                    set_class(th_22, 1, $0);
                    set_checked(input_2, get(allChecked));
                    set_class(th_23, 1, clsx(thCls));
                    set_class(th_24, 1, clsx(thCls));
                    set_class(th_25, 1, clsx(thRightCls));
                    set_class(th_26, 1, clsx(thCls));
                  },
                  [() => clsx(cn(thCls, "w-10 text-center"))]
                );
                delegated("change", input_2, toggleAll);
                append($$anchor4, fragment_50);
              };
              var alternate_10 = ($$anchor4) => {
                Empty($$anchor4, {
                  title: "没有可导入的合同",
                  desc: "合同要么已经生成过应收，要么没有金额 / 客户。新签合同后回到这里再导入一次。",
                  icon: true
                });
              };
              if_block(node_88, ($$render) => {
                if (get(cands).length) $$render(consequent_36);
                else $$render(alternate_10, -1);
              });
            }
            append($$anchor3, fragment_49);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_85, ($$render) => {
      if (get(impOpen)) $$render(consequent_37);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click", "change"]);
export {
  Finance as default
};
