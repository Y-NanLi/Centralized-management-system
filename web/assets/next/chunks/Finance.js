/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, i as if_block, b as append, c as pop, d as push, l as first_child, B as Button, H as text, t as template_effect, g as get, m as sibling, f as from_html, e as set, h as user_derived, j as child, w as next, q as set_text, r as reset, k as delegate, C as Card, K as event, J as Input, n as each, o as only_child, F as delegated, D as comment, z as set_class, x as clsx, L as Label, y as cn, X as remove_input_defaults, Z as bind_checked, N as to_array, _ as set_checked, G as set_attribute } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { B as Badge } from "./badge.js";
import { S as Stat } from "./stat.js";
import { S as Segmented } from "./segmented.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, d as tdRightCls, t as tableCls, a as thCls, b as thRightCls, e as rowCls } from "./table.js";
var root = from_html(`<!> <!> <!> <!> <!>`, 1);
var root_1 = from_html(`<option> </option>`);
var root_2 = from_html(`<option>全部客户</option> <!>`, 1);
var root_3 = from_html(`<div class="relative min-w-[150px] flex-1"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!>`, 1);
var root_4 = from_html(`<option>全部状态</option> <option>未结清</option> <option>已逾期</option> <option>已结清</option>`, 1);
var root_5 = from_html(`<option>全部开票</option> <option>已开票</option> <option>部分开票</option> <option>未开票</option>`, 1);
var root_6 = from_html(`<!> <!>`, 1);
var root_7 = from_html(`<option>全部成员</option> <!>`, 1);
var root_8 = from_html(`<div class="flex flex-wrap items-center gap-2 border-b border-border bg-muted/40 px-4 py-2 text-[12px]"><span class="mr-1 font-medium text-foreground"> </span> <!> <!> <!> <button type="button" class="ml-1 text-[12px] text-muted-foreground hover:underline">取消选择</button></div>`);
var root_9 = from_html(`<div class="p-4"><!></div>`);
var root_10 = from_html(`<div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div>`);
var root_11 = from_html(`<a class="font-mono text-[12px] text-primary hover:underline"> </a> `, 1);
var root_12 = from_html(`<span> </span>`);
var root_13 = from_html(`<span class="text-muted-foreground">未约定</span>`);
var root_14 = from_html(`<span class="whitespace-nowrap text-[11px] text-muted-foreground"> <!><!></span>`);
var root_15 = from_html(`<span class="max-w-[140px] truncate text-[11px] text-muted-foreground"> </span>`);
var root_16 = from_html(`<button type="button" class="text-primary hover:underline">记回款</button>`);
var root_17 = from_html(`<tr><td><input type="checkbox"/></td><td><div class="font-medium text-foreground"> </div> <!></td><td><!> <!></td><td> </td><td><!></td><td> </td><td><!></td><td><div class="flex flex-col items-start gap-1"><button type="button" class="cursor-pointer" title="点击登记 / 查看开票明细"><!></button> <!> <!></div></td><td><!></td><td><div class="flex justify-end gap-2.5 text-[12px]"><!> <button type="button" class="text-foreground/75 hover:underline">开票</button> <button type="button" class="text-foreground/75 hover:underline">编辑</button> <button type="button" class="text-destructive hover:underline">删除</button></div></td></tr>`);
var root_18 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th><input type="checkbox" title="全选当前列表"/></th><th>客户</th><th>摘要 / 关联单据</th><th>应收</th><th>已回款</th><th>未收</th><th>约定回款日</th><th>是否已开票</th><th>状态</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_19 = from_html(`<span class="text-foreground/80"> </span>`);
var root_20 = from_html(`<span class="text-warning">未冲账 · 预收</span>`);
var root_21 = from_html(`<div> </div>`);
var root_22 = from_html(`<tr><td> </td><td><div class="font-medium text-foreground"> </div> <!></td><td> </td><td> </td><td><!></td><td> <!></td><td> </td><td><div class="flex justify-end gap-2.5 text-[12px]"><button type="button" class="text-foreground/75 hover:underline">编辑</button> <button type="button" class="text-destructive hover:underline">删除</button></div></td></tr>`);
var root_23 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>回款日期</th><th>客户</th><th>金额</th><th>方式</th><th>冲抵</th><th>凭证号 / 账户</th><th>备注</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_24 = from_html(`<tr><td> </td><td> </td><td> </td></tr>`);
var root_25 = from_html(`<div class="grid grid-cols-2 gap-3 border-b border-border p-4 lg:grid-cols-4"><div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">已开票总额</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-success"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div> <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">未开票余额</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-warning"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div> <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">本月开票</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-primary"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div> <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">应收总额</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-foreground"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div></div> <div class="overflow-x-auto"><table><thead><tr><th>月份</th><th>开票金额</th><th>开票张数</th></tr></thead><tbody></tbody></table></div> <div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground">按开票日期统计近 12 个月；未开票余额 = 应收金额 − 已开票合计</div>`, 1);
var root_26 = from_html(`<div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground"> </div>`);
var root_27 = from_html(`<div class="flex flex-wrap items-center gap-2.5 border-b border-border px-4 py-3"><!> <form class="flex flex-1 flex-wrap items-center gap-2"><!> <!> <!> <!></form></div> <!> <!> <!>`, 1);
var root_28 = from_html(`<div class="grid grid-cols-2 gap-3 lg:grid-cols-4"><!> <!> <!> <!></div> <!>`, 1);
var root_29 = from_html(`客户 <span class="text-destructive">*</span>`, 1);
var root_30 = from_html(`<option>请选择客户</option>`);
var root_31 = from_html(`应收金额（元）<span class="text-destructive">*</span>`, 1);
var root_32 = from_html(`<div><!> <!></div> <div><!> <label class="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-3 text-[13px] text-foreground"><input id="ar-invoiced" type="checkbox"/> <span> </span></label></div>`, 1);
var root_33 = from_html(`<div><p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">开票信息（开票日期、普票 / 专票、分次开票与发票号）请在台账里点「开票」登记。</p></div>`);
var root_34 = from_html(`<p class="mt-3 rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] text-muted-foreground"> </p>`);
var root_35 = from_html(`<p class="mt-2 text-[11.5px] text-muted-foreground"> </p>`);
var root_36 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <!> <div><!> <!></div> <div><!> <!></div></div> <!> <!>`, 1);
var root_37 = from_html(`<p class="mb-3 text-[11.5px] text-muted-foreground"> </p>`);
var root_38 = from_html(`<tr><td> </td><td> </td><td> </td><td> </td><td> </td><td><button type="button" class="text-[12px] text-destructive hover:underline">删除</button></td></tr>`);
var root_39 = from_html(`<div class="overflow-hidden rounded-lg border border-border"><table><thead><tr><th>开票日期</th><th>发票号</th><th>类型</th><th>金额</th><th>备注</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_40 = from_html(`<p class="rounded-lg bg-muted/50 px-3 py-2.5 text-[12px] text-muted-foreground">还没有开票记录，在下面登记第一张发票。</p>`);
var root_41 = from_html(`<div class="mt-3.5 rounded-lg border border-border p-3"><b class="text-[12.5px] text-foreground">登记一张发票</b> <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-5"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-2.5 flex justify-end"><!></div></div>`);
var root_42 = from_html(`<p class="mt-3 text-[11.5px] text-success">这张应收已全额开票。</p>`);
var root_43 = from_html(`<div class="mb-3 grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/40 p-3 text-[12.5px] sm:grid-cols-4"><div><div class="text-[11.5px] text-muted-foreground">应收金额</div><b class="tabular-nums"> </b></div> <div><div class="text-[11.5px] text-muted-foreground">已开票</div><b class="tabular-nums text-success"> </b></div> <div><div class="text-[11.5px] text-muted-foreground">未开票余额</div><b class="tabular-nums text-warning"> </b></div> <div><div class="text-[11.5px] text-muted-foreground">开票状态</div> <!></div></div> <!> <!> <!>`, 1);
var root_44 = from_html(`<div><!> <!></div> <p class="mt-3 rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">在新窗口生成可打印的对账单，含应收明细、开票明细、回款记录和合计，可直接打印或另存为 PDF。</p>`, 1);
var root_45 = from_html(`回款日期 <span class="text-destructive">*</span>`, 1);
var root_46 = from_html(`回款金额（元）<span class="text-destructive">*</span>`, 1);
var root_47 = from_html(`<p class="text-[12px] text-muted-foreground">先选客户。</p>`);
var root_48 = from_html(`<p class="mt-1.5 text-[12px] text-muted-foreground"> </p>`);
var root_49 = from_html(`<p class="text-[12px] leading-relaxed text-muted-foreground">保存时按「约定回款日」从早到晚自动冲抵该客户未结清的应收，冲不完的部分记作他的<b class="text-foreground">预收余额</b>，下次录回款可以接着冲。</p> <!>`, 1);
var root_50 = from_html(`<p class="text-[12px] text-muted-foreground">这个客户暂时没有未结清的应收，这笔钱会全额记作预收。</p>`);
var root_51 = from_html(`<div class="mt-0.5 text-[11px] font-normal text-muted-foreground"> </div>`);
var root_52 = from_html(`<tr><td><input type="checkbox"/></td><td> <div class="mt-0.5 text-[11px] text-muted-foreground"> </div></td><td> <!></td><td> </td><td><!></td></tr>`);
var root_53 = from_html(`· <span class="text-destructive">冲抵超过了回款金额</span>`, 1);
var root_54 = from_html(`<div class="overflow-hidden rounded-lg border border-border bg-card"><table><thead><tr><th></th><th>应收</th><th>应收金额</th><th>未收</th><th>本次冲抵</th></tr></thead><tbody></tbody></table></div> <p class="mt-2 text-[11.5px] text-muted-foreground">本次冲抵合计 <b class="text-foreground"> </b> <!></p>`, 1);
var root_55 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-3.5 rounded-lg border border-border bg-muted/40 p-3"><div class="flex flex-wrap items-center justify-between gap-2"><b class="text-[12.5px] text-foreground">冲抵哪几张应收</b> <!></div> <div class="mt-2.5"><!></div></div>`, 1);
var root_56 = from_html(`<tr><td><input type="checkbox"/></td><td> <div class="mt-0.5 font-sans text-[11px] text-muted-foreground"> </div></td><td> </td><td> </td><td> </td></tr>`);
var root_57 = from_html(`<p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">这里只列<b class="text-foreground">交货中 / 已完成</b>且还没生成过应收的合同。签了还没交货的（草稿、已签订）先不生成，等状态改成「交货中」或「已完成」再来导入；已取消的不列，金额为 0 的跳过。生成后金额取合同金额，约定回款日留空，之后可以在台账里逐张补。</p> <div class="mt-2.5 max-h-[52vh] overflow-auto rounded-lg border border-border"><table><thead><tr><th><input type="checkbox"/></th><th>合同</th><th>客户</th><th>金额</th><th>日期</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_58 = from_html(`<div class="ui-v2"><!> <!> <!> <!> <!> <!> <!></div>`);
function Finance($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const tab0 = untrack(() => $$props.params.get("tab") === "pay" ? "pay" : $$props.params.get("tab") === "inv" ? "inv" : "ar");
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
  let invStats = state(null);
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
        tab0 === "inv" ? $$props.ctx.api("/finance/invoice-stats" + (base.toString() ? "?" + base.toString() : "")) : $$props.ctx.api((tab0 === "ar" ? "/receivables?" : "/payments?") + fl.toString())
      ]);
      set(ov, o, true);
      if (tab0 === "inv") {
        set(invStats, l, true);
        set(list, [], true);
      } else set(list, l, true);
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
    if (tab0 === "inv") {
      go({ owner: get(owner) });
      return;
    }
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
    p.set("kind", tab0 === "pay" ? "payments" : "receivables");
    if (owner0) p.set("owner", owner0);
    if (tab0 === "ar") {
      if (kw0) p.set("q", kw0);
      if (cid0) p.set("customer_id", cid0);
      if (st0) p.set("st", st0);
      if (inv0) p.set("inv", inv0);
    }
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
        invoiced: row ? row.invoice_status === "full" : false,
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
      title: get(ar).title,
      note: get(ar).note
    };
    if (!get(arEditing)) Object.assign(body, {
      customer_id: Number(get(ar).customer_id),
      invoice_no: get(ar).invoice_no,
      invoiced: get(ar).invoiced
    });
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
  const INV_TYPES = [["general", "普票"], ["special", "专票"]];
  let invOpen = state(false);
  let invRec = state(null);
  let invForm = state(proxy({
    invoice_no: "",
    invoice_type: "general",
    amount: "",
    invoice_date: "",
    note: ""
  }));
  let invSaving = state(false);
  async function openInvoice(r) {
    try {
      const full = await $$props.ctx.api("/receivables/" + r.id);
      set(invRec, full, true);
      set(
        invForm,
        {
          invoice_no: "",
          invoice_type: "general",
          amount: full.invoice_remaining > 4e-3 ? String(full.invoice_remaining) : "",
          invoice_date: $$props.ctx.today(),
          note: ""
        },
        true
      );
      set(invOpen, true);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function addInvoice() {
    if (!get(invRec)) return;
    const amount = Number(get(invForm).amount);
    if (!(amount > 0)) {
      $$props.ctx.toast("开票金额要大于 0", true);
      return;
    }
    if (amount > get(invRec).invoice_remaining + 4e-3) {
      $$props.ctx.toast(`开票金额超过了未开票余额（还可开 ${money(get(invRec).invoice_remaining)}）`, true);
      return;
    }
    if (!get(invForm).invoice_date) {
      $$props.ctx.toast("开票日期不能为空", true);
      return;
    }
    set(invSaving, true);
    try {
      const next2 = await $$props.ctx.api("/receivables/" + get(invRec).id + "/invoices", {
        method: "POST",
        body: {
          invoice_no: get(invForm).invoice_no,
          invoice_type: get(invForm).invoice_type,
          amount,
          invoice_date: get(invForm).invoice_date,
          note: get(invForm).note
        }
      });
      set(invRec, next2, true);
      set(
        invForm,
        {
          invoice_no: "",
          invoice_type: "general",
          amount: next2.invoice_remaining > 4e-3 ? String(next2.invoice_remaining) : "",
          invoice_date: $$props.ctx.today(),
          note: ""
        },
        true
      );
      $$props.ctx.toast("已登记开票");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(invSaving, false);
    }
  }
  async function delInvoice(x) {
    if (!get(invRec)) return;
    if (!await $$props.ctx.confirmBox(`删除这张发票${x.invoice_no ? "「" + x.invoice_no + "」" : ""}（${money(x.amount)}）？`, "删除")) return;
    try {
      const next2 = await $$props.ctx.api("/receivable-invoices/" + x.id, { method: "DELETE" });
      set(invRec, next2, true);
      set(
        invForm,
        {
          ...get(invForm),
          amount: next2.invoice_remaining > 4e-3 ? String(next2.invoice_remaining) : ""
        },
        true
      );
      $$props.ctx.toast("已删除发票记录");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  let selected = state(proxy({}));
  let batchBusy = state(false);
  const selIds = user_derived(() => get(list).filter((r) => tab0 === "ar" && get(selected)[String(r.id)]).map((r) => r.id));
  const selCount = user_derived(() => get(selIds).length);
  const allSel = user_derived(() => tab0 === "ar" && get(list).length > 0 && get(list).every((r) => get(selected)[String(r.id)]));
  function toggleSel(id, on) {
    set(selected, { ...get(selected), [String(id)]: on }, true);
  }
  function toggleAllSel() {
    const on = !get(allSel);
    const next2 = {};
    if (on) for (const r of get(list)) next2[String(r.id)] = true;
    set(selected, next2, true);
  }
  async function runBatch(action) {
    if (!get(selCount) || get(batchBusy)) return;
    if (action === "uninvoice") {
      if (!await $$props.ctx.confirmBox(`把选中的 ${get(selCount)} 张应收全部标为未开票？对应的开票明细会被清空。`, "标为未开票")) return;
    }
    if (action === "delete") {
      if (!await $$props.ctx.confirmBox(`批量删除选中的 ${get(selCount)} 张应收？已有回款核销的会自动跳过。`, "批量删除")) return;
    }
    set(batchBusy, true);
    try {
      const r = await $$props.ctx.api("/receivables/batch", { method: "POST", body: { action, ids: get(selIds) } });
      const verb = action === "invoice" ? "已标记已开票" : action === "uninvoice" ? "已标为未开票" : "已删除";
      $$props.ctx.toast(`${verb} ${r.done} 张${r.skipped ? `，跳过 ${r.skipped} 张` : ""}`);
      set(selected, {}, true);
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(batchBusy, false);
    }
  }
  let stOpen = state(false);
  let stCid = state("");
  function openStatement() {
    const cs = custList();
    if (!cs.length) {
      $$props.ctx.toast("先去「客户档案」建一个客户", true);
      return;
    }
    set(stCid, cid0 || String(cs[0].id), true);
    set(stOpen, true);
  }
  function printStatement() {
    if (!get(stCid)) {
      $$props.ctx.toast("请选择客户", true);
      return;
    }
    const p = new URLSearchParams();
    p.set("customer_id", get(stCid));
    if (owner0) p.set("owner", owner0);
    if ($$props.ctx.state.token) p.set("token", $$props.ctx.state.token);
    window.open("/api/finance/statement?" + p.toString(), "_blank");
    set(stOpen, false);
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
  var div = root_58();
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
          onclick: openStatement,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text$1 = text("客户对账单");
            append($$anchor3, text$1);
          },
          $$slots: { default: true }
        });
        var node_2 = sibling(node_1, 2);
        Button(node_2, {
          variant: "outline",
          onclick: importForm,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_1 = text("从合同导入应收");
            append($$anchor3, text_1);
          },
          $$slots: { default: true }
        });
        var node_3 = sibling(node_2, 2);
        Button(node_3, {
          variant: "outline",
          onclick: exportCsv,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_2 = text();
            template_effect(() => set_text(text_2, tab0 === "inv" ? "导出应收 CSV" : "导出 CSV"));
            append($$anchor3, text_2);
          },
          $$slots: { default: true }
        });
        var node_4 = sibling(node_3, 2);
        Button(node_4, {
          variant: "outline",
          onclick: () => payForm(null),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_3 = text("+ 记一笔回款");
            append($$anchor3, text_3);
          },
          $$slots: { default: true }
        });
        var node_5 = sibling(node_4, 2);
        Button(node_5, {
          onclick: () => arForm(null),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_4 = text("+ 新增应收");
            append($$anchor3, text_4);
          },
          $$slots: { default: true }
        });
        append($$anchor2, fragment);
      },
      $$slots: { default: true }
    });
  }
  var node_6 = sibling(node, 2);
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
    var consequent_30 = ($$anchor2) => {
      var fragment_6 = root_28();
      var div_1 = first_child(fragment_6);
      var node_7 = child(div_1);
      {
        let $0 = user_derived(() => money(get(ov).total));
        let $1 = user_derived(() => `共 ${get(ov).count} 笔 · 未回款 ${get(ov).open} 笔 · 已开票 ${get(ov).invoicedCount || 0} 笔${get(ov).partialInvoicedCount ? ` · 部分开票 ${get(ov).partialInvoicedCount} 笔` : ""}`);
        Stat(node_7, {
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
      var node_8 = sibling(node_7, 2);
      {
        let $0 = user_derived(() => money(get(ov).received));
        let $1 = user_derived(() => `本月回款 ${money(get(ov).monthReceived)}`);
        Stat(node_8, {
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
      var node_9 = sibling(node_8, 2);
      {
        let $0 = user_derived(() => money(get(ov).outstanding));
        let $1 = user_derived(() => `部分回款 ${get(ov).partial} 笔 · 已结清 ${get(ov).paid} 笔`);
        Stat(node_9, {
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
      var node_10 = sibling(node_9, 2);
      {
        let $0 = user_derived(() => money(get(ov).overdueAmount));
        let $1 = user_derived(() => `${get(ov).overdueCount} 笔逾期 · 预收余额 ${money(get(ov).prepaid)}`);
        Stat(node_10, {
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
      var node_11 = sibling(div_1, 2);
      Card(node_11, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_7 = root_27();
          var div_2 = first_child(fragment_7);
          var node_12 = child(div_2);
          Segmented(node_12, {
            get value() {
              return get(tabValue);
            },
            options: [
              { value: "ar", label: "应收台账" },
              { value: "pay", label: "回款记录" },
              { value: "inv", label: "开票统计" }
            ],
            onchange: (v) => {
              set(selected, {}, true);
              go({ tab: v || "ar", st: "", inv: "" });
            }
          });
          var form = sibling(node_12, 2);
          var node_13 = child(form);
          {
            var consequent_2 = ($$anchor4) => {
              var fragment_8 = root_3();
              var div_3 = first_child(fragment_8);
              var node_14 = sibling(child(div_3), 2);
              {
                let $0 = user_derived(() => tab0 === "ar" ? "客户 / 单号 / 摘要 / 发票号" : "客户 / 凭证号 / 备注");
                Input(node_14, {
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
              var node_15 = sibling(div_3, 2);
              Select(node_15, {
                class: "w-[150px]",
                get value() {
                  return get(cid);
                },
                set value($$value) {
                  set(cid, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_9 = root_2();
                  var option = first_child(fragment_9);
                  option.value = option.__value = "";
                  var node_16 = sibling(option, 2);
                  each(node_16, 17, custList, (c) => c.id, ($$anchor6, c) => {
                    var option_1 = root_1();
                    var text_5 = only_child(option_1, true);
                    var option_1_value = {};
                    template_effect(
                      ($0, $1) => {
                        set_text(text_5, $0);
                        if (option_1_value !== (option_1_value = $1)) {
                          option_1.value = (option_1.__value = option_1_value) ?? "";
                        }
                      },
                      [() => custDisp(get(c)), () => String(get(c).id)]
                    );
                    append($$anchor6, option_1);
                  });
                  append($$anchor5, fragment_9);
                },
                $$slots: { default: true }
              });
              append($$anchor4, fragment_8);
            };
            if_block(node_13, ($$render) => {
              if (tab0 !== "inv") $$render(consequent_2);
            });
          }
          var node_17 = sibling(node_13, 2);
          {
            var consequent_3 = ($$anchor4) => {
              var fragment_10 = root_6();
              var node_18 = first_child(fragment_10);
              Select(node_18, {
                class: "w-[110px]",
                get value() {
                  return get(st);
                },
                set value($$value) {
                  set(st, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_11 = root_4();
                  var option_2 = first_child(fragment_11);
                  option_2.value = option_2.__value = "";
                  var option_3 = sibling(option_2, 2);
                  option_3.value = option_3.__value = "unpaid";
                  var option_4 = sibling(option_3, 2);
                  option_4.value = option_4.__value = "overdue";
                  var option_5 = sibling(option_4, 2);
                  option_5.value = option_5.__value = "paid";
                  append($$anchor5, fragment_11);
                },
                $$slots: { default: true }
              });
              var node_19 = sibling(node_18, 2);
              Select(node_19, {
                class: "w-[110px]",
                get value() {
                  return get(inv);
                },
                set value($$value) {
                  set(inv, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_12 = root_5();
                  var option_6 = first_child(fragment_12);
                  option_6.value = option_6.__value = "";
                  var option_7 = sibling(option_6, 2);
                  option_7.value = option_7.__value = "yes";
                  var option_8 = sibling(option_7, 2);
                  option_8.value = option_8.__value = "partial";
                  var option_9 = sibling(option_8, 2);
                  option_9.value = option_9.__value = "no";
                  append($$anchor5, fragment_12);
                },
                $$slots: { default: true }
              });
              append($$anchor4, fragment_10);
            };
            if_block(node_17, ($$render) => {
              if (tab0 === "ar") $$render(consequent_3);
            });
          }
          var node_20 = sibling(node_17, 2);
          {
            var consequent_4 = ($$anchor4) => {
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
                  var fragment_14 = root_7();
                  var option_10 = first_child(fragment_14);
                  option_10.value = option_10.__value = "";
                  var node_21 = sibling(option_10, 2);
                  each(node_21, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor6, o) => {
                    var option_11 = root_1();
                    var text_6 = only_child(option_11);
                    var option_11_value = {};
                    template_effect(
                      ($0) => {
                        set_text(text_6, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                        if (option_11_value !== (option_11_value = $0)) {
                          option_11.value = (option_11.__value = option_11_value) ?? "";
                        }
                      },
                      [() => String(get(o).id)]
                    );
                    append($$anchor6, option_11);
                  });
                  append($$anchor5, fragment_14);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_20, ($$render) => {
              if (get(isAdmin)) $$render(consequent_4);
            });
          }
          var node_22 = sibling(node_20, 2);
          Button(node_22, {
            type: "submit",
            size: "sm",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_7 = text("筛选");
              append($$anchor4, text_7);
            },
            $$slots: { default: true }
          });
          reset(form);
          reset(div_2);
          var node_23 = sibling(div_2, 2);
          {
            var consequent_5 = ($$anchor4) => {
              var div_4 = root_8();
              var span = child(div_4);
              var text_8 = only_child(span);
              var node_24 = sibling(span, 2);
              Button(node_24, {
                size: "sm",
                variant: "outline",
                get disabled() {
                  return get(batchBusy);
                },
                onclick: () => runBatch("invoice"),
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_9 = text("标为已开票");
                  append($$anchor5, text_9);
                },
                $$slots: { default: true }
              });
              var node_25 = sibling(node_24, 2);
              Button(node_25, {
                size: "sm",
                variant: "outline",
                get disabled() {
                  return get(batchBusy);
                },
                onclick: () => runBatch("uninvoice"),
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_10 = text("标为未开票");
                  append($$anchor5, text_10);
                },
                $$slots: { default: true }
              });
              var node_26 = sibling(node_25, 2);
              Button(node_26, {
                size: "sm",
                variant: "outline",
                class: "text-destructive",
                get disabled() {
                  return get(batchBusy);
                },
                onclick: () => runBatch("delete"),
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_11 = text("批量删除");
                  append($$anchor5, text_11);
                },
                $$slots: { default: true }
              });
              var button = sibling(node_26, 2);
              reset(div_4);
              template_effect(() => set_text(text_8, `已选 ${get(selCount) ?? ""} 张`));
              delegated("click", button, () => set(selected, {}, true));
              append($$anchor4, div_4);
            };
            if_block(node_23, ($$render) => {
              if (tab0 === "ar" && get(selCount) > 0) $$render(consequent_5);
            });
          }
          var node_27 = sibling(node_23, 2);
          {
            var consequent_22 = ($$anchor4) => {
              var fragment_15 = comment();
              var node_28 = first_child(fragment_15);
              {
                var consequent_6 = ($$anchor5) => {
                  var div_5 = root_9();
                  var node_29 = child(div_5);
                  Empty(node_29, {
                    title: "还没有应收记录",
                    desc: "合同改成「交货中」或「已完成」后，点「从合同导入应收」把金额一次带过来，也可以手工新增",
                    icon: true
                  });
                  reset(div_5);
                  append($$anchor5, div_5);
                };
                var alternate_5 = ($$anchor5) => {
                  var div_6 = root_18();
                  var table = child(div_6);
                  var thead = child(table);
                  var tr = child(thead);
                  var th = child(tr);
                  var input = child(th);
                  remove_input_defaults(input);
                  set_class(input, 1, clsx(cbCls));
                  reset(th);
                  var th_1 = sibling(th);
                  var th_2 = sibling(th_1);
                  var th_3 = sibling(th_2);
                  var th_4 = sibling(th_3);
                  var th_5 = sibling(th_4);
                  var th_6 = sibling(th_5);
                  var th_7 = sibling(th_6);
                  var th_8 = sibling(th_7);
                  var th_9 = sibling(th_8);
                  reset(tr);
                  reset(thead);
                  var tbody = sibling(thead);
                  each(tbody, 21, () => get(list), (r) => r.id, ($$anchor6, r) => {
                    var tr_1 = root_17();
                    var td = child(tr_1);
                    var input_1 = child(td);
                    remove_input_defaults(input_1);
                    set_class(input_1, 1, clsx(cbCls));
                    reset(td);
                    var td_1 = sibling(td);
                    var div_7 = child(td_1);
                    var text_12 = only_child(div_7, true);
                    var node_30 = sibling(div_7, 2);
                    {
                      var consequent_7 = ($$anchor7) => {
                        var div_8 = root_10();
                        var text_13 = only_child(div_8, true);
                        template_effect(() => set_text(text_13, get(r).owner_name));
                        append($$anchor7, div_8);
                      };
                      if_block(node_30, ($$render) => {
                        if (get(isAdmin) && get(r).owner_name) $$render(consequent_7);
                      });
                    }
                    reset(td_1);
                    var td_2 = sibling(td_1);
                    var node_31 = child(td_2);
                    {
                      var consequent_8 = ($$anchor7) => {
                        var fragment_16 = root_11();
                        var a_1 = first_child(fragment_16);
                        var text_14 = only_child(a_1, true);
                        var text_15 = sibling(a_1, 1, true);
                        template_effect(() => {
                          set_attribute(a_1, "href", `#/doc?id=${get(r).document_id}`);
                          set_text(text_14, get(r).doc_no);
                          set_text(text_15, get(r).title && get(r).title !== get(r).doc_no ? " · " + get(r).title : "");
                        });
                        append($$anchor7, fragment_16);
                      };
                      var alternate = ($$anchor7) => {
                        var text_16 = text();
                        template_effect(() => set_text(text_16, get(r).title || "—"));
                        append($$anchor7, text_16);
                      };
                      if_block(node_31, ($$render) => {
                        if (get(r).doc_no) $$render(consequent_8);
                        else $$render(alternate, -1);
                      });
                    }
                    var node_32 = sibling(node_31, 2);
                    {
                      var consequent_9 = ($$anchor7) => {
                        var div_9 = root_10();
                        var text_17 = only_child(div_9, true);
                        template_effect(() => set_text(text_17, get(r).note));
                        append($$anchor7, div_9);
                      };
                      if_block(node_32, ($$render) => {
                        if (get(r).note) $$render(consequent_9);
                      });
                    }
                    reset(td_2);
                    var td_3 = sibling(td_2);
                    var text_18 = only_child(td_3, true);
                    var td_4 = sibling(td_3);
                    var node_33 = child(td_4);
                    {
                      var consequent_10 = ($$anchor7) => {
                        var text_19 = text();
                        template_effect(($0) => set_text(text_19, $0), [() => money(get(r).received)]);
                        append($$anchor7, text_19);
                      };
                      var alternate_1 = ($$anchor7) => {
                        var text_20 = text("—");
                        append($$anchor7, text_20);
                      };
                      if_block(node_33, ($$render) => {
                        if (get(r).received) $$render(consequent_10);
                        else $$render(alternate_1, -1);
                      });
                    }
                    reset(td_4);
                    var td_5 = sibling(td_4);
                    var text_21 = only_child(td_5, true);
                    var td_6 = sibling(td_5);
                    var node_34 = child(td_6);
                    {
                      var consequent_11 = ($$anchor7) => {
                        var span_1 = root_12();
                        var text_22 = only_child(span_1, true);
                        template_effect(() => {
                          set_class(span_1, 1, clsx(get(r).overdue ? "font-semibold text-destructive" : "text-muted-foreground"));
                          set_text(text_22, get(r).due_date);
                        });
                        append($$anchor7, span_1);
                      };
                      var alternate_2 = ($$anchor7) => {
                        var span_2 = root_13();
                        append($$anchor7, span_2);
                      };
                      if_block(node_34, ($$render) => {
                        if (get(r).due_date) $$render(consequent_11);
                        else $$render(alternate_2, -1);
                      });
                    }
                    reset(td_6);
                    var td_7 = sibling(td_6);
                    var div_10 = child(td_7);
                    var button_1 = child(div_10);
                    var node_35 = child(button_1);
                    {
                      var consequent_12 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "success",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_23 = text("已开票");
                            append($$anchor8, text_23);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var consequent_13 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "warning",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_24 = text("部分开票");
                            append($$anchor8, text_24);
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
                            var text_25 = text("未开票");
                            append($$anchor8, text_25);
                          },
                          $$slots: { default: true }
                        });
                      };
                      if_block(node_35, ($$render) => {
                        if (get(r).invoice_status === "full") $$render(consequent_12);
                        else if (get(r).invoice_status === "partial") $$render(consequent_13, 1);
                        else $$render(alternate_3, -1);
                      });
                    }
                    reset(button_1);
                    var node_36 = sibling(button_1, 2);
                    {
                      var consequent_16 = ($$anchor7) => {
                        var span_3 = root_14();
                        var text_26 = child(span_3);
                        var node_37 = sibling(text_26);
                        {
                          var consequent_14 = ($$anchor8) => {
                            var text_27 = text();
                            template_effect(() => set_text(text_27, `· ${get(r).invoice_count ?? ""} 张`));
                            append($$anchor8, text_27);
                          };
                          if_block(node_37, ($$render) => {
                            if (get(r).invoice_count > 1) $$render(consequent_14);
                          });
                        }
                        var node_38 = sibling(node_37);
                        {
                          var consequent_15 = ($$anchor8) => {
                            var text_28 = text();
                            template_effect(($0) => set_text(text_28, `· 余 ${$0 ?? ""}`), [() => money(get(r).invoice_remaining)]);
                            append($$anchor8, text_28);
                          };
                          if_block(node_38, ($$render) => {
                            if (get(r).invoice_status === "partial") $$render(consequent_15);
                          });
                        }
                        reset(span_3);
                        template_effect(($0) => set_text(text_26, `已开 ${$0 ?? ""}`), [() => money(get(r).invoice_total)]);
                        append($$anchor7, span_3);
                      };
                      if_block(node_36, ($$render) => {
                        if (get(r).invoice_total > 0) $$render(consequent_16);
                      });
                    }
                    var node_39 = sibling(node_36, 2);
                    {
                      var consequent_17 = ($$anchor7) => {
                        var span_4 = root_15();
                        var text_29 = only_child(span_4, true);
                        template_effect(() => {
                          set_attribute(span_4, "title", get(r).invoice_nos);
                          set_text(text_29, get(r).invoice_nos);
                        });
                        append($$anchor7, span_4);
                      };
                      if_block(node_39, ($$render) => {
                        if (get(r).invoice_nos) $$render(consequent_17);
                      });
                    }
                    reset(div_10);
                    reset(td_7);
                    var td_8 = sibling(td_7);
                    var node_40 = child(td_8);
                    {
                      var consequent_18 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "success",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_30 = text("已结清");
                            append($$anchor8, text_30);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var consequent_19 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "danger",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_31 = text();
                            template_effect(($0) => set_text(text_31, `逾期 ${$0 ?? ""} 天`), [() => overdueDays(get(r))]);
                            append($$anchor8, text_31);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var consequent_20 = ($$anchor7) => {
                        Badge($$anchor7, {
                          variant: "info",
                          dot: true,
                          children: ($$anchor8, $$slotProps2) => {
                            next();
                            var text_32 = text("部分回款");
                            append($$anchor8, text_32);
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
                            var text_33 = text("未回款");
                            append($$anchor8, text_33);
                          },
                          $$slots: { default: true }
                        });
                      };
                      if_block(node_40, ($$render) => {
                        if (get(r).status === "paid") $$render(consequent_18);
                        else if (get(r).overdue) $$render(consequent_19, 1);
                        else if (get(r).status === "partial") $$render(consequent_20, 2);
                        else $$render(alternate_4, -1);
                      });
                    }
                    reset(td_8);
                    var td_9 = sibling(td_8);
                    var div_11 = child(td_9);
                    var node_41 = child(div_11);
                    {
                      var consequent_21 = ($$anchor7) => {
                        var button_2 = root_16();
                        delegated("click", button_2, () => payForm({
                          customer_id: get(r).customer_id,
                          receivable_id: get(r).id,
                          amount: get(r).outstanding
                        }));
                        append($$anchor7, button_2);
                      };
                      if_block(node_41, ($$render) => {
                        if (get(r).status !== "paid") $$render(consequent_21);
                      });
                    }
                    var button_3 = sibling(node_41, 2);
                    var button_4 = sibling(button_3, 2);
                    var button_5 = sibling(button_4, 2);
                    reset(div_11);
                    reset(td_9);
                    reset(tr_1);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7, $8) => {
                        set_class(tr_1, 1, clsx(rowCls));
                        set_class(td, 1, $0);
                        set_checked(input_1, $1);
                        set_class(td_1, 1, clsx(tdCls));
                        set_text(text_12, get(r).customer_name || "—");
                        set_class(td_2, 1, $2);
                        set_class(td_3, 1, clsx(tdRightCls));
                        set_text(text_18, $3);
                        set_class(td_4, 1, $4);
                        set_class(td_5, 1, $5);
                        set_text(text_21, $6);
                        set_class(td_6, 1, $7);
                        set_class(td_7, 1, clsx(tdCls));
                        set_class(td_8, 1, clsx(tdCls));
                        set_class(td_9, 1, $8);
                      },
                      [
                        () => clsx(cn(tdCls, "w-8")),
                        () => !!get(selected)[String(get(r).id)],
                        () => clsx(cn(tdCls, "text-foreground/85")),
                        () => money(get(r).amount),
                        () => clsx(cn(tdRightCls, "text-muted-foreground")),
                        () => clsx(cn(tdRightCls, "font-semibold")),
                        () => money(get(r).outstanding),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums")),
                        () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                      ]
                    );
                    delegated("change", input_1, (e) => toggleSel(get(r).id, e.currentTarget.checked));
                    delegated("click", button_1, () => openInvoice(get(r)));
                    delegated("click", button_3, () => openInvoice(get(r)));
                    delegated("click", button_4, () => arForm(get(r)));
                    delegated("click", button_5, () => delAr(get(r)));
                    append($$anchor6, tr_1);
                  });
                  reset(tbody);
                  reset(table);
                  reset(div_6);
                  template_effect(
                    ($0) => {
                      set_class(table, 1, clsx(tableCls));
                      set_class(th, 1, $0);
                      set_checked(input, get(allSel));
                      set_class(th_1, 1, clsx(thCls));
                      set_class(th_2, 1, clsx(thCls));
                      set_class(th_3, 1, clsx(thRightCls));
                      set_class(th_4, 1, clsx(thRightCls));
                      set_class(th_5, 1, clsx(thRightCls));
                      set_class(th_6, 1, clsx(thCls));
                      set_class(th_7, 1, clsx(thCls));
                      set_class(th_8, 1, clsx(thCls));
                      set_class(th_9, 1, clsx(thRightCls));
                    },
                    [() => clsx(cn(thCls, "w-8"))]
                  );
                  delegated("change", input, toggleAllSel);
                  append($$anchor5, div_6);
                };
                if_block(node_28, ($$render) => {
                  if (!get(list).length) $$render(consequent_6);
                  else $$render(alternate_5, -1);
                });
              }
              append($$anchor4, fragment_15);
            };
            var consequent_27 = ($$anchor4) => {
              var fragment_29 = comment();
              var node_42 = first_child(fragment_29);
              {
                var consequent_23 = ($$anchor5) => {
                  var div_12 = root_9();
                  var node_43 = child(div_12);
                  Empty(node_43, {
                    title: "还没有回款记录",
                    desc: "收到客户货款后在这里记一笔，会自动冲抵对应的应收",
                    icon: true
                  });
                  reset(div_12);
                  append($$anchor5, div_12);
                };
                var alternate_7 = ($$anchor5) => {
                  var div_13 = root_23();
                  var table_1 = child(div_13);
                  var thead_1 = child(table_1);
                  var tr_2 = child(thead_1);
                  var th_10 = child(tr_2);
                  var th_11 = sibling(th_10);
                  var th_12 = sibling(th_11);
                  var th_13 = sibling(th_12);
                  var th_14 = sibling(th_13);
                  var th_15 = sibling(th_14);
                  var th_16 = sibling(th_15);
                  var th_17 = sibling(th_16);
                  reset(tr_2);
                  reset(thead_1);
                  var tbody_1 = sibling(thead_1);
                  each(tbody_1, 21, () => get(list), (p) => p.id, ($$anchor6, p) => {
                    var tr_3 = root_22();
                    var td_10 = child(tr_3);
                    var text_34 = only_child(td_10, true);
                    var td_11 = sibling(td_10);
                    var div_14 = child(td_11);
                    var text_35 = only_child(div_14, true);
                    var node_44 = sibling(div_14, 2);
                    {
                      var consequent_24 = ($$anchor7) => {
                        var div_15 = root_10();
                        var text_36 = only_child(div_15, true);
                        template_effect(() => set_text(text_36, get(p).owner_name));
                        append($$anchor7, div_15);
                      };
                      if_block(node_44, ($$render) => {
                        if (get(isAdmin) && get(p).owner_name) $$render(consequent_24);
                      });
                    }
                    reset(td_11);
                    var td_12 = sibling(td_11);
                    var text_37 = only_child(td_12, true);
                    var td_13 = sibling(td_12);
                    var text_38 = only_child(td_13, true);
                    var td_14 = sibling(td_13);
                    var node_45 = child(td_14);
                    {
                      var consequent_25 = ($$anchor7) => {
                        var span_5 = root_19();
                        var text_39 = only_child(span_5);
                        template_effect(() => set_text(text_39, `冲抵 ${get(p).alloc_count ?? ""} 张应收`));
                        append($$anchor7, span_5);
                      };
                      var alternate_6 = ($$anchor7) => {
                        var span_6 = root_20();
                        append($$anchor7, span_6);
                      };
                      if_block(node_45, ($$render) => {
                        if (get(p).alloc_count) $$render(consequent_25);
                        else $$render(alternate_6, -1);
                      });
                    }
                    reset(td_14);
                    var td_15 = sibling(td_14);
                    var text_40 = child(td_15);
                    var node_46 = sibling(text_40);
                    {
                      var consequent_26 = ($$anchor7) => {
                        var div_16 = root_21();
                        var text_41 = only_child(div_16, true);
                        template_effect(() => set_text(text_41, get(p).account));
                        append($$anchor7, div_16);
                      };
                      if_block(node_46, ($$render) => {
                        if (get(p).account) $$render(consequent_26);
                      });
                    }
                    reset(td_15);
                    var td_16 = sibling(td_15);
                    var text_42 = only_child(td_16, true);
                    var td_17 = sibling(td_16);
                    var div_17 = child(td_17);
                    var button_6 = child(div_17);
                    var button_7 = sibling(button_6, 2);
                    reset(div_17);
                    reset(td_17);
                    reset(tr_3);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7) => {
                        set_class(tr_3, 1, clsx(rowCls));
                        set_class(td_10, 1, $0);
                        set_text(text_34, get(p).pay_date);
                        set_class(td_11, 1, clsx(tdCls));
                        set_text(text_35, get(p).customer_name || "—");
                        set_class(td_12, 1, $1);
                        set_text(text_37, $2);
                        set_class(td_13, 1, clsx(tdCls));
                        set_text(text_38, $3);
                        set_class(td_14, 1, $4);
                        set_class(td_15, 1, $5);
                        set_text(text_40, `${(get(p).ref_no || "—") ?? ""} `);
                        set_class(td_16, 1, $6);
                        set_attribute(td_16, "title", get(p).note || "");
                        set_text(text_42, get(p).note || "");
                        set_class(td_17, 1, $7);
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
                    delegated("click", button_6, () => editPay(get(p).id));
                    delegated("click", button_7, () => delPay(get(p)));
                    append($$anchor6, tr_3);
                  });
                  reset(tbody_1);
                  reset(table_1);
                  reset(div_13);
                  template_effect(() => {
                    set_class(table_1, 1, clsx(tableCls));
                    set_class(th_10, 1, clsx(thCls));
                    set_class(th_11, 1, clsx(thCls));
                    set_class(th_12, 1, clsx(thRightCls));
                    set_class(th_13, 1, clsx(thCls));
                    set_class(th_14, 1, clsx(thCls));
                    set_class(th_15, 1, clsx(thCls));
                    set_class(th_16, 1, clsx(thCls));
                    set_class(th_17, 1, clsx(thRightCls));
                  });
                  append($$anchor5, div_13);
                };
                if_block(node_42, ($$render) => {
                  if (!get(list).length) $$render(consequent_23);
                  else $$render(alternate_7, -1);
                });
              }
              append($$anchor4, fragment_29);
            };
            var alternate_9 = ($$anchor4) => {
              var fragment_30 = comment();
              var node_47 = first_child(fragment_30);
              {
                var consequent_28 = ($$anchor5) => {
                  var fragment_31 = root_25();
                  var div_18 = first_child(fragment_31);
                  var div_19 = child(div_18);
                  var div_20 = sibling(child(div_19), 2);
                  var text_43 = only_child(div_20, true);
                  var div_21 = sibling(div_20, 2);
                  var text_44 = only_child(div_21);
                  reset(div_19);
                  var div_22 = sibling(div_19, 2);
                  var div_23 = sibling(child(div_22), 2);
                  var text_45 = only_child(div_23, true);
                  var div_24 = sibling(div_23, 2);
                  var text_46 = only_child(div_24);
                  reset(div_22);
                  var div_25 = sibling(div_22, 2);
                  var div_26 = sibling(child(div_25), 2);
                  var text_47 = only_child(div_26, true);
                  var div_27 = sibling(div_26, 2);
                  var text_48 = only_child(div_27);
                  reset(div_25);
                  var div_28 = sibling(div_25, 2);
                  var div_29 = sibling(child(div_28), 2);
                  var text_49 = only_child(div_29, true);
                  var div_30 = sibling(div_29, 2);
                  var text_50 = only_child(div_30);
                  reset(div_28);
                  reset(div_18);
                  var div_31 = sibling(div_18, 2);
                  var table_2 = child(div_31);
                  var thead_2 = child(table_2);
                  var tr_4 = child(thead_2);
                  var th_18 = child(tr_4);
                  var th_19 = sibling(th_18);
                  var th_20 = sibling(th_19);
                  reset(tr_4);
                  reset(thead_2);
                  var tbody_2 = sibling(thead_2);
                  each(tbody_2, 21, () => [...get(invStats).months].reverse(), (m) => m.month, ($$anchor6, m) => {
                    var tr_5 = root_24();
                    var td_18 = child(tr_5);
                    var text_51 = only_child(td_18, true);
                    var td_19 = sibling(td_18);
                    var text_52 = only_child(td_19, true);
                    var td_20 = sibling(td_19);
                    var text_53 = only_child(td_20, true);
                    reset(tr_5);
                    template_effect(
                      ($0, $1, $2, $3) => {
                        set_class(tr_5, 1, clsx(rowCls));
                        set_class(td_18, 1, $0);
                        set_text(text_51, get(m).month);
                        set_class(td_19, 1, $1);
                        set_text(text_52, $2);
                        set_class(td_20, 1, $3);
                        set_text(text_53, get(m).invoice_count || "—");
                      },
                      [
                        () => clsx(cn(tdCls, "font-mono text-[12px]")),
                        () => clsx(cn(tdRightCls, "font-semibold")),
                        () => get(m).invoice_amount ? money(get(m).invoice_amount) : "—",
                        () => clsx(cn(tdRightCls, "text-muted-foreground"))
                      ]
                    );
                    append($$anchor6, tr_5);
                  });
                  reset(tbody_2);
                  reset(table_2);
                  reset(div_31);
                  next(2);
                  template_effect(
                    ($0, $1, $2, $3) => {
                      set_text(text_43, $0);
                      set_text(text_44, `共 ${get(invStats).invoice_count ?? ""} 张发票`);
                      set_text(text_45, $1);
                      set_text(text_46, `未开 ${get(invStats).uninvoiced_count ?? ""} 笔 · 部分开票 ${get(invStats).partial_count ?? ""} 笔`);
                      set_text(text_47, $2);
                      set_text(text_48, `本月 ${get(invStats).month_invoice_count ?? ""} 张`);
                      set_text(text_49, $3);
                      set_text(text_50, `已全额开票 ${get(invStats).invoiced_count ?? ""} 笔`);
                      set_class(table_2, 1, clsx(tableCls));
                      set_class(th_18, 1, clsx(thCls));
                      set_class(th_19, 1, clsx(thRightCls));
                      set_class(th_20, 1, clsx(thRightCls));
                    },
                    [
                      () => money(get(invStats).invoiced_total),
                      () => money(get(invStats).uninvoiced_amount),
                      () => money(get(invStats).month_invoiced),
                      () => money(get(invStats).total_receivable)
                    ]
                  );
                  append($$anchor5, fragment_31);
                };
                var alternate_8 = ($$anchor5) => {
                  var div_32 = root_9();
                  var node_48 = child(div_32);
                  Empty(node_48, { title: "正在加载开票统计…" });
                  reset(div_32);
                  append($$anchor5, div_32);
                };
                if_block(node_47, ($$render) => {
                  if (get(invStats)) $$render(consequent_28);
                  else $$render(alternate_8, -1);
                });
              }
              append($$anchor4, fragment_30);
            };
            if_block(node_27, ($$render) => {
              if (tab0 === "ar") $$render(consequent_22);
              else if (tab0 === "pay") $$render(consequent_27, 1);
              else $$render(alternate_9, -1);
            });
          }
          var node_49 = sibling(node_27, 2);
          {
            var consequent_29 = ($$anchor4) => {
              var div_33 = root_26();
              var text_54 = only_child(div_33);
              template_effect(() => set_text(text_54, `共 ${get(list).length ?? ""} 条${tab0 === "ar" ? " · 未结清的排在前面，同状态按约定回款日先后" : ""}`));
              append($$anchor4, div_33);
            };
            if_block(node_49, ($$render) => {
              if (tab0 !== "inv" && get(list).length) $$render(consequent_29);
            });
          }
          event("submit", form, submitFilter);
          append($$anchor3, fragment_7);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_6);
    };
    if_block(node_6, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(ov)) $$render(consequent_1, 1);
      else if (get(ov)) $$render(consequent_30, 2);
    });
  }
  var node_50 = sibling(node_6, 2);
  {
    var consequent_35 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_33 = root_6();
          var node_51 = first_child(fragment_33);
          Button(node_51, {
            variant: "outline",
            onclick: () => set(arOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_55 = text("取消");
              append($$anchor4, text_55);
            },
            $$slots: { default: true }
          });
          var node_52 = sibling(node_51, 2);
          Button(node_52, {
            get disabled() {
              return get(arSaving);
            },
            onclick: saveAr,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_56 = text();
              template_effect(() => set_text(text_56, get(arSaving) ? "保存中…" : "保存"));
              append($$anchor4, text_56);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_33);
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
            var fragment_35 = root_36();
            var div_34 = first_child(fragment_35);
            var div_35 = child(div_34);
            set_class(div_35, 1, clsx(fieldCls));
            var node_53 = child(div_35);
            Label(node_53, {
              for: "ar-cust",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_36 = root_29();
                next();
                append($$anchor4, fragment_36);
              },
              $$slots: { default: true }
            });
            var node_54 = sibling(node_53, 2);
            {
              let $02 = user_derived(() => !!get(arEditing));
              Select(node_54, {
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
                  var fragment_37 = root_6();
                  var node_55 = first_child(fragment_37);
                  {
                    var consequent_31 = ($$anchor5) => {
                      var option_12 = root_30();
                      option_12.value = option_12.__value = "";
                      append($$anchor5, option_12);
                    };
                    if_block(node_55, ($$render) => {
                      if (!get(arEditing)) $$render(consequent_31);
                    });
                  }
                  var node_56 = sibling(node_55, 2);
                  each(node_56, 17, custList, (c) => c.id, ($$anchor5, c) => {
                    var option_13 = root_1();
                    var text_57 = only_child(option_13, true);
                    var option_13_value = {};
                    template_effect(
                      ($03, $1) => {
                        set_text(text_57, $03);
                        if (option_13_value !== (option_13_value = $1)) {
                          option_13.value = (option_13.__value = option_13_value) ?? "";
                        }
                      },
                      [() => custDisp(get(c)), () => String(get(c).id)]
                    );
                    append($$anchor5, option_13);
                  });
                  append($$anchor4, fragment_37);
                },
                $$slots: { default: true }
              });
            }
            reset(div_35);
            var div_36 = sibling(div_35, 2);
            set_class(div_36, 1, clsx(fieldCls));
            var node_57 = child(div_36);
            Label(node_57, {
              for: "ar-amount",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_38 = root_31();
                next();
                append($$anchor4, fragment_38);
              },
              $$slots: { default: true }
            });
            var node_58 = sibling(node_57, 2);
            Input(node_58, {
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
            reset(div_36);
            var div_37 = sibling(div_36, 2);
            set_class(div_37, 1, clsx(fieldCls));
            var node_59 = child(div_37);
            Label(node_59, {
              for: "ar-due",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_58 = text("约定回款日");
                append($$anchor4, text_58);
              },
              $$slots: { default: true }
            });
            var node_60 = sibling(node_59, 2);
            Input(node_60, {
              id: "ar-due",
              type: "date",
              get value() {
                return get(ar).due_date;
              },
              set value($$value) {
                get(ar).due_date = $$value;
              }
            });
            reset(div_37);
            var node_61 = sibling(div_37, 2);
            {
              var consequent_32 = ($$anchor4) => {
                var fragment_39 = root_32();
                var div_38 = first_child(fragment_39);
                set_class(div_38, 1, clsx(fieldCls));
                var node_62 = child(div_38);
                Label(node_62, {
                  for: "ar-inv",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_59 = text("发票号（选填，勾选已开票时自动记一张整额普票）");
                    append($$anchor5, text_59);
                  },
                  $$slots: { default: true }
                });
                var node_63 = sibling(node_62, 2);
                Input(node_63, {
                  id: "ar-inv",
                  placeholder: "选填",
                  get value() {
                    return get(ar).invoice_no;
                  },
                  set value($$value) {
                    get(ar).invoice_no = $$value;
                  }
                });
                reset(div_38);
                var div_39 = sibling(div_38, 2);
                var node_64 = child(div_39);
                Label(node_64, {
                  for: "ar-invoiced",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_60 = text("是否已开发票");
                    append($$anchor5, text_60);
                  },
                  $$slots: { default: true }
                });
                var label = sibling(node_64, 2);
                var input_2 = child(label);
                remove_input_defaults(input_2);
                set_class(input_2, 1, clsx(cbCls));
                var span_7 = sibling(input_2, 2);
                var text_61 = only_child(span_7, true);
                reset(label);
                reset(div_39);
                template_effect(
                  ($02) => {
                    set_class(div_39, 1, $02);
                    set_text(text_61, get(ar).invoiced ? "已开发票" : "未开发票");
                  },
                  [() => clsx(cn(fieldCls, "sm:col-span-2"))]
                );
                bind_checked(input_2, () => get(ar).invoiced, ($$value) => get(ar).invoiced = $$value);
                append($$anchor4, fragment_39);
              };
              var alternate_10 = ($$anchor4) => {
                var div_40 = root_33();
                template_effect(($02) => set_class(div_40, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
                append($$anchor4, div_40);
              };
              if_block(node_61, ($$render) => {
                if (!get(arEditing)) $$render(consequent_32);
                else $$render(alternate_10, -1);
              });
            }
            var div_41 = sibling(node_61, 2);
            var node_65 = child(div_41);
            Label(node_65, {
              for: "ar-title",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_62 = text("摘要");
                append($$anchor4, text_62);
              },
              $$slots: { default: true }
            });
            var node_66 = sibling(node_65, 2);
            Input(node_66, {
              id: "ar-title",
              placeholder: "如：XX 项目合同款 / 尾款",
              get value() {
                return get(ar).title;
              },
              set value($$value) {
                get(ar).title = $$value;
              }
            });
            reset(div_41);
            var div_42 = sibling(div_41, 2);
            var node_67 = child(div_42);
            Label(node_67, {
              for: "ar-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_63 = text("备注");
                append($$anchor4, text_63);
              },
              $$slots: { default: true }
            });
            var node_68 = sibling(node_67, 2);
            Input(node_68, {
              id: "ar-note",
              get value() {
                return get(ar).note;
              },
              set value($$value) {
                get(ar).note = $$value;
              }
            });
            reset(div_42);
            reset(div_34);
            var node_69 = sibling(div_34, 2);
            {
              var consequent_33 = ($$anchor4) => {
                var p_1 = root_34();
                var text_64 = only_child(p_1);
                template_effect(($02) => set_text(text_64, `这张应收已经收到 ${$02 ?? ""}，金额不能改到比已收还少。`), [() => money(get(arEditing).received)]);
                append($$anchor4, p_1);
              };
              if_block(node_69, ($$render) => {
                if (get(arEditing) && get(arEditing).received) $$render(consequent_33);
              });
            }
            var node_70 = sibling(node_69, 2);
            {
              var consequent_34 = ($$anchor4) => {
                var p_2 = root_35();
                var text_65 = only_child(p_2);
                template_effect(() => set_text(text_65, `关联单据：${get(arEditing).doc_no ?? ""}`));
                append($$anchor4, p_2);
              };
              if_block(node_70, ($$render) => {
                if (get(arEditing) && get(arEditing).doc_no) $$render(consequent_34);
              });
            }
            template_effect(
              ($02, $1) => {
                set_class(div_41, 1, $02);
                set_class(div_42, 1, $1);
              },
              [
                () => clsx(cn(fieldCls, "sm:col-span-2")),
                () => clsx(cn(fieldCls, "sm:col-span-2"))
              ]
            );
            append($$anchor3, fragment_35);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_50, ($$render) => {
      if (get(arOpen)) $$render(consequent_35);
    });
  }
  var node_71 = sibling(node_50, 2);
  {
    var consequent_41 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            onclick: () => set(invOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_66 = text("关闭");
              append($$anchor4, text_66);
            },
            $$slots: { default: true }
          });
        };
        let $0 = user_derived(() => `开票登记 · ${get(invRec).customer_name || ""}`);
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          wide: true,
          onclose: () => set(invOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_42 = root_43();
            var div_43 = first_child(fragment_42);
            var div_44 = child(div_43);
            var b_1 = sibling(child(div_44));
            var text_67 = only_child(b_1, true);
            reset(div_44);
            var div_45 = sibling(div_44, 2);
            var b_2 = sibling(child(div_45));
            var text_68 = only_child(b_2, true);
            reset(div_45);
            var div_46 = sibling(div_45, 2);
            var b_3 = sibling(child(div_46));
            var text_69 = only_child(b_3, true);
            reset(div_46);
            var div_47 = sibling(div_46, 2);
            var node_72 = sibling(child(div_47), 2);
            {
              var consequent_36 = ($$anchor4) => {
                Badge($$anchor4, {
                  variant: "success",
                  dot: true,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_70 = text("已开票");
                    append($$anchor5, text_70);
                  },
                  $$slots: { default: true }
                });
              };
              var consequent_37 = ($$anchor4) => {
                Badge($$anchor4, {
                  variant: "warning",
                  dot: true,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_71 = text("部分开票");
                    append($$anchor5, text_71);
                  },
                  $$slots: { default: true }
                });
              };
              var alternate_11 = ($$anchor4) => {
                Badge($$anchor4, {
                  variant: "secondary",
                  dot: true,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_72 = text("未开票");
                    append($$anchor5, text_72);
                  },
                  $$slots: { default: true }
                });
              };
              if_block(node_72, ($$render) => {
                if (get(invRec).invoice_status === "full") $$render(consequent_36);
                else if (get(invRec).invoice_status === "partial") $$render(consequent_37, 1);
                else $$render(alternate_11, -1);
              });
            }
            reset(div_47);
            reset(div_43);
            var node_73 = sibling(div_43, 2);
            {
              var consequent_38 = ($$anchor4) => {
                var p_3 = root_37();
                var text_73 = only_child(p_3);
                template_effect(() => set_text(text_73, `对应应收：${get(invRec).doc_no ? get(invRec).doc_no + " · " : ""}${(get(invRec).title || "—") ?? ""}`));
                append($$anchor4, p_3);
              };
              if_block(node_73, ($$render) => {
                if (get(invRec).title || get(invRec).doc_no) $$render(consequent_38);
              });
            }
            var node_74 = sibling(node_73, 2);
            {
              var consequent_39 = ($$anchor4) => {
                var div_48 = root_39();
                var table_3 = child(div_48);
                var thead_3 = child(table_3);
                var tr_6 = child(thead_3);
                var th_21 = child(tr_6);
                var th_22 = sibling(th_21);
                var th_23 = sibling(th_22);
                var th_24 = sibling(th_23);
                var th_25 = sibling(th_24);
                var th_26 = sibling(th_25);
                reset(tr_6);
                reset(thead_3);
                var tbody_3 = sibling(thead_3);
                each(tbody_3, 21, () => get(invRec).invoices, (x) => x.id, ($$anchor5, x) => {
                  var tr_7 = root_38();
                  var td_21 = child(tr_7);
                  var text_74 = only_child(td_21, true);
                  var td_22 = sibling(td_21);
                  var text_75 = only_child(td_22, true);
                  var td_23 = sibling(td_22);
                  var text_76 = only_child(td_23, true);
                  var td_24 = sibling(td_23);
                  var text_77 = only_child(td_24, true);
                  var td_25 = sibling(td_24);
                  var text_78 = only_child(td_25, true);
                  var td_26 = sibling(td_25);
                  var button_8 = only_child(td_26);
                  reset(tr_7);
                  template_effect(
                    ($02, $1, $2, $3, $4, $5) => {
                      set_class(td_21, 1, $02);
                      set_text(text_74, get(x).invoice_date);
                      set_class(td_22, 1, $1);
                      set_text(text_75, get(x).invoice_no || "—");
                      set_class(td_23, 1, clsx(tdCls));
                      set_text(text_76, get(x).invoice_type_label);
                      set_class(td_24, 1, $2);
                      set_text(text_77, $3);
                      set_class(td_25, 1, $4);
                      set_text(text_78, get(x).note || "—");
                      set_class(td_26, 1, $5);
                    },
                    [
                      () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums")),
                      () => clsx(cn(tdCls, "font-mono text-[12px]")),
                      () => clsx(cn(tdRightCls, "font-semibold")),
                      () => money(get(x).amount),
                      () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                      () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                    ]
                  );
                  delegated("click", button_8, () => delInvoice(get(x)));
                  append($$anchor5, tr_7);
                });
                reset(tbody_3);
                reset(table_3);
                reset(div_48);
                template_effect(() => {
                  set_class(table_3, 1, clsx(tableCls));
                  set_class(th_21, 1, clsx(thCls));
                  set_class(th_22, 1, clsx(thCls));
                  set_class(th_23, 1, clsx(thCls));
                  set_class(th_24, 1, clsx(thRightCls));
                  set_class(th_25, 1, clsx(thCls));
                  set_class(th_26, 1, clsx(thRightCls));
                });
                append($$anchor4, div_48);
              };
              var alternate_12 = ($$anchor4) => {
                var p_4 = root_40();
                append($$anchor4, p_4);
              };
              if_block(node_74, ($$render) => {
                if (get(invRec).invoices && get(invRec).invoices.length) $$render(consequent_39);
                else $$render(alternate_12, -1);
              });
            }
            var node_75 = sibling(node_74, 2);
            {
              var consequent_40 = ($$anchor4) => {
                var div_49 = root_41();
                var div_50 = sibling(child(div_49), 2);
                var div_51 = child(div_50);
                set_class(div_51, 1, clsx(fieldCls));
                var node_76 = child(div_51);
                Label(node_76, {
                  for: "iv-no",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_79 = text("发票号");
                    append($$anchor5, text_79);
                  },
                  $$slots: { default: true }
                });
                var node_77 = sibling(node_76, 2);
                Input(node_77, {
                  id: "iv-no",
                  placeholder: "选填",
                  get value() {
                    return get(invForm).invoice_no;
                  },
                  set value($$value) {
                    get(invForm).invoice_no = $$value;
                  }
                });
                reset(div_51);
                var div_52 = sibling(div_51, 2);
                set_class(div_52, 1, clsx(fieldCls));
                var node_78 = child(div_52);
                Label(node_78, {
                  for: "iv-type",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_80 = text("发票类型");
                    append($$anchor5, text_80);
                  },
                  $$slots: { default: true }
                });
                var node_79 = sibling(node_78, 2);
                Select(node_79, {
                  id: "iv-type",
                  get value() {
                    return get(invForm).invoice_type;
                  },
                  set value($$value) {
                    get(invForm).invoice_type = $$value;
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    var fragment_46 = comment();
                    var node_80 = first_child(fragment_46);
                    each(node_80, 17, () => INV_TYPES, ([k, l]) => k, ($$anchor6, $$item) => {
                      var $$array = user_derived(() => to_array(get($$item), 2));
                      let k = () => get($$array)[0];
                      let l = () => get($$array)[1];
                      var option_14 = root_1();
                      var text_81 = only_child(option_14, true);
                      var option_14_value = {};
                      template_effect(() => {
                        set_text(text_81, l());
                        if (option_14_value !== (option_14_value = k())) {
                          option_14.value = (option_14.__value = option_14_value) ?? "";
                        }
                      });
                      append($$anchor6, option_14);
                    });
                    append($$anchor5, fragment_46);
                  },
                  $$slots: { default: true }
                });
                reset(div_52);
                var div_53 = sibling(div_52, 2);
                set_class(div_53, 1, clsx(fieldCls));
                var node_81 = child(div_53);
                Label(node_81, {
                  for: "iv-amount",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_82 = text("开票金额");
                    append($$anchor5, text_82);
                  },
                  $$slots: { default: true }
                });
                var node_82 = sibling(node_81, 2);
                Input(node_82, {
                  id: "iv-amount",
                  type: "number",
                  min: "0",
                  step: "0.01",
                  get value() {
                    return get(invForm).amount;
                  },
                  set value($$value) {
                    get(invForm).amount = $$value;
                  }
                });
                reset(div_53);
                var div_54 = sibling(div_53, 2);
                set_class(div_54, 1, clsx(fieldCls));
                var node_83 = child(div_54);
                Label(node_83, {
                  for: "iv-date",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_83 = text("开票日期");
                    append($$anchor5, text_83);
                  },
                  $$slots: { default: true }
                });
                var node_84 = sibling(node_83, 2);
                Input(node_84, {
                  id: "iv-date",
                  type: "date",
                  get value() {
                    return get(invForm).invoice_date;
                  },
                  set value($$value) {
                    get(invForm).invoice_date = $$value;
                  }
                });
                reset(div_54);
                var div_55 = sibling(div_54, 2);
                set_class(div_55, 1, clsx(fieldCls));
                var node_85 = child(div_55);
                Label(node_85, {
                  for: "iv-note",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_84 = text("备注");
                    append($$anchor5, text_84);
                  },
                  $$slots: { default: true }
                });
                var node_86 = sibling(node_85, 2);
                Input(node_86, {
                  id: "iv-note",
                  placeholder: "选填",
                  get value() {
                    return get(invForm).note;
                  },
                  set value($$value) {
                    get(invForm).note = $$value;
                  }
                });
                reset(div_55);
                reset(div_50);
                var div_56 = sibling(div_50, 2);
                var node_87 = child(div_56);
                Button(node_87, {
                  size: "sm",
                  get disabled() {
                    return get(invSaving);
                  },
                  onclick: addInvoice,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_85 = text();
                    template_effect(() => set_text(text_85, get(invSaving) ? "登记中…" : "添加发票"));
                    append($$anchor5, text_85);
                  },
                  $$slots: { default: true }
                });
                reset(div_56);
                reset(div_49);
                append($$anchor4, div_49);
              };
              var alternate_13 = ($$anchor4) => {
                var p_5 = root_42();
                append($$anchor4, p_5);
              };
              if_block(node_75, ($$render) => {
                if (get(invRec).invoice_remaining > 4e-3) $$render(consequent_40);
                else $$render(alternate_13, -1);
              });
            }
            template_effect(
              ($02, $1, $2) => {
                set_text(text_67, $02);
                set_text(text_68, $1);
                set_text(text_69, $2);
              },
              [
                () => money(get(invRec).amount),
                () => money(get(invRec).invoice_total),
                () => money(get(invRec).invoice_remaining)
              ]
            );
            append($$anchor3, fragment_42);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_71, ($$render) => {
      if (get(invOpen) && get(invRec)) $$render(consequent_41);
    });
  }
  var node_88 = sibling(node_71, 2);
  {
    var consequent_42 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_49 = root_6();
          var node_89 = first_child(fragment_49);
          Button(node_89, {
            variant: "outline",
            onclick: () => set(stOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_86 = text("取消");
              append($$anchor4, text_86);
            },
            $$slots: { default: true }
          });
          var node_90 = sibling(node_89, 2);
          Button(node_90, {
            onclick: printStatement,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_87 = text("生成并打开");
              append($$anchor4, text_87);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_49);
        };
        Dialog($$anchor2, {
          title: "客户对账单",
          onclose: () => set(stOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_50 = root_44();
            var div_57 = first_child(fragment_50);
            set_class(div_57, 1, clsx(fieldCls));
            var node_91 = child(div_57);
            Label(node_91, {
              for: "st-cust",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_88 = text("选择客户");
                append($$anchor4, text_88);
              },
              $$slots: { default: true }
            });
            var node_92 = sibling(node_91, 2);
            Select(node_92, {
              id: "st-cust",
              get value() {
                return get(stCid);
              },
              set value($$value) {
                set(stCid, $$value, true);
              },
              children: ($$anchor4, $$slotProps2) => {
                var fragment_51 = comment();
                var node_93 = first_child(fragment_51);
                each(node_93, 17, custList, (c) => c.id, ($$anchor5, c) => {
                  var option_15 = root_1();
                  var text_89 = only_child(option_15, true);
                  var option_15_value = {};
                  template_effect(
                    ($0, $1) => {
                      set_text(text_89, $0);
                      if (option_15_value !== (option_15_value = $1)) {
                        option_15.value = (option_15.__value = option_15_value) ?? "";
                      }
                    },
                    [() => custDisp(get(c)), () => String(get(c).id)]
                  );
                  append($$anchor5, option_15);
                });
                append($$anchor4, fragment_51);
              },
              $$slots: { default: true }
            });
            reset(div_57);
            next(2);
            append($$anchor3, fragment_50);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_88, ($$render) => {
      if (get(stOpen)) $$render(consequent_42);
    });
  }
  var node_94 = sibling(node_88, 2);
  {
    var consequent_50 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_53 = root_6();
          var node_95 = first_child(fragment_53);
          Button(node_95, {
            variant: "outline",
            onclick: () => set(payOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_90 = text("取消");
              append($$anchor4, text_90);
            },
            $$slots: { default: true }
          });
          var node_96 = sibling(node_95, 2);
          Button(node_96, {
            get disabled() {
              return get(pmSaving);
            },
            onclick: savePay,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_91 = text();
              template_effect(() => set_text(text_91, get(pmSaving) ? "保存中…" : "保存回款"));
              append($$anchor4, text_91);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_53);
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
            var fragment_55 = root_55();
            var div_58 = first_child(fragment_55);
            var div_59 = child(div_58);
            set_class(div_59, 1, clsx(fieldCls));
            var node_97 = child(div_59);
            Label(node_97, {
              for: "pm-cust",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_56 = root_29();
                next();
                append($$anchor4, fragment_56);
              },
              $$slots: { default: true }
            });
            var node_98 = sibling(node_97, 2);
            {
              let $02 = user_derived(() => !!get(payEditing));
              Select(node_98, {
                id: "pm-cust",
                get disabled() {
                  return get($02);
                },
                get value() {
                  return get(pm).customer_id;
                },
                onchange: onPayCustomer,
                children: ($$anchor4, $$slotProps2) => {
                  var fragment_57 = root_6();
                  var node_99 = first_child(fragment_57);
                  {
                    var consequent_43 = ($$anchor5) => {
                      var option_16 = root_30();
                      option_16.value = option_16.__value = "";
                      append($$anchor5, option_16);
                    };
                    if_block(node_99, ($$render) => {
                      if (!get(payEditing)) $$render(consequent_43);
                    });
                  }
                  var node_100 = sibling(node_99, 2);
                  each(node_100, 17, custList, (c) => c.id, ($$anchor5, c) => {
                    var option_17 = root_1();
                    var text_92 = only_child(option_17, true);
                    var option_17_value = {};
                    template_effect(
                      ($03, $1) => {
                        set_text(text_92, $03);
                        if (option_17_value !== (option_17_value = $1)) {
                          option_17.value = (option_17.__value = option_17_value) ?? "";
                        }
                      },
                      [() => custDisp(get(c)), () => String(get(c).id)]
                    );
                    append($$anchor5, option_17);
                  });
                  append($$anchor4, fragment_57);
                },
                $$slots: { default: true }
              });
            }
            reset(div_59);
            var div_60 = sibling(div_59, 2);
            set_class(div_60, 1, clsx(fieldCls));
            var node_101 = child(div_60);
            Label(node_101, {
              for: "pm-date",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_58 = root_45();
                next();
                append($$anchor4, fragment_58);
              },
              $$slots: { default: true }
            });
            var node_102 = sibling(node_101, 2);
            Input(node_102, {
              id: "pm-date",
              type: "date",
              get value() {
                return get(pm).pay_date;
              },
              set value($$value) {
                get(pm).pay_date = $$value;
              }
            });
            reset(div_60);
            var div_61 = sibling(div_60, 2);
            set_class(div_61, 1, clsx(fieldCls));
            var node_103 = child(div_61);
            Label(node_103, {
              for: "pm-amount",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_59 = root_46();
                next();
                append($$anchor4, fragment_59);
              },
              $$slots: { default: true }
            });
            var node_104 = sibling(node_103, 2);
            Input(node_104, {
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
            reset(div_61);
            var div_62 = sibling(div_61, 2);
            set_class(div_62, 1, clsx(fieldCls));
            var node_105 = child(div_62);
            Label(node_105, {
              for: "pm-method",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_93 = text("收款方式");
                append($$anchor4, text_93);
              },
              $$slots: { default: true }
            });
            var node_106 = sibling(node_105, 2);
            Select(node_106, {
              id: "pm-method",
              get value() {
                return get(pm).method;
              },
              set value($$value) {
                get(pm).method = $$value;
              },
              children: ($$anchor4, $$slotProps2) => {
                var fragment_60 = comment();
                var node_107 = first_child(fragment_60);
                each(node_107, 17, () => METHODS, ([k, l]) => k, ($$anchor5, $$item) => {
                  var $$array_1 = user_derived(() => to_array(get($$item), 2));
                  let k = () => get($$array_1)[0];
                  let l = () => get($$array_1)[1];
                  var option_18 = root_1();
                  var text_94 = only_child(option_18, true);
                  var option_18_value = {};
                  template_effect(() => {
                    set_text(text_94, l());
                    if (option_18_value !== (option_18_value = k())) {
                      option_18.value = (option_18.__value = option_18_value) ?? "";
                    }
                  });
                  append($$anchor5, option_18);
                });
                append($$anchor4, fragment_60);
              },
              $$slots: { default: true }
            });
            reset(div_62);
            var div_63 = sibling(div_62, 2);
            set_class(div_63, 1, clsx(fieldCls));
            var node_108 = child(div_63);
            Label(node_108, {
              for: "pm-account",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_95 = text("收款账户");
                append($$anchor4, text_95);
              },
              $$slots: { default: true }
            });
            var node_109 = sibling(node_108, 2);
            Input(node_109, {
              id: "pm-account",
              placeholder: "如：农行 6228…（选填）",
              get value() {
                return get(pm).account;
              },
              set value($$value) {
                get(pm).account = $$value;
              }
            });
            reset(div_63);
            var div_64 = sibling(div_63, 2);
            set_class(div_64, 1, clsx(fieldCls));
            var node_110 = child(div_64);
            Label(node_110, {
              for: "pm-ref",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_96 = text("凭证号 / 流水号");
                append($$anchor4, text_96);
              },
              $$slots: { default: true }
            });
            var node_111 = sibling(node_110, 2);
            Input(node_111, {
              id: "pm-ref",
              placeholder: "选填",
              get value() {
                return get(pm).ref_no;
              },
              set value($$value) {
                get(pm).ref_no = $$value;
              }
            });
            reset(div_64);
            var div_65 = sibling(div_64, 2);
            var node_112 = child(div_65);
            Label(node_112, {
              for: "pm-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_97 = text("备注");
                append($$anchor4, text_97);
              },
              $$slots: { default: true }
            });
            var node_113 = sibling(node_112, 2);
            Input(node_113, {
              id: "pm-note",
              placeholder: "如：合同首付款、含承兑 5 万",
              get value() {
                return get(pm).note;
              },
              set value($$value) {
                get(pm).note = $$value;
              }
            });
            reset(div_65);
            reset(div_58);
            var div_66 = sibling(div_58, 2);
            var div_67 = child(div_66);
            var node_114 = sibling(child(div_67), 2);
            Segmented(node_114, {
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
            reset(div_67);
            var div_68 = sibling(div_67, 2);
            var node_115 = child(div_68);
            {
              var consequent_44 = ($$anchor4) => {
                var p_6 = root_47();
                append($$anchor4, p_6);
              };
              var consequent_46 = ($$anchor4) => {
                var fragment_61 = root_49();
                var node_116 = sibling(first_child(fragment_61), 2);
                {
                  var consequent_45 = ($$anchor5) => {
                    var p_7 = root_48();
                    var text_98 = only_child(p_7);
                    template_effect(($02) => set_text(text_98, `本次 ${$02 ?? ""} 将从最早到期的应收开始依次冲抵。`), [() => money(Number(get(pm).amount) || 0)]);
                    append($$anchor5, p_7);
                  };
                  var d_1 = user_derived(() => (Number(get(pm).amount) || 0) > 0);
                  if_block(node_116, ($$render) => {
                    if (get(d_1)) $$render(consequent_45);
                  });
                }
                append($$anchor4, fragment_61);
              };
              var consequent_47 = ($$anchor4) => {
                var p_8 = root_50();
                append($$anchor4, p_8);
              };
              var alternate_14 = ($$anchor4) => {
                var fragment_62 = root_54();
                var div_69 = first_child(fragment_62);
                var table_4 = child(div_69);
                var thead_4 = child(table_4);
                var tr_8 = child(thead_4);
                var th_27 = child(tr_8);
                var th_28 = sibling(th_27);
                var th_29 = sibling(th_28);
                var th_30 = sibling(th_29);
                var th_31 = sibling(th_30);
                reset(tr_8);
                reset(thead_4);
                var tbody_4 = sibling(thead_4);
                each(tbody_4, 21, () => get(allocRows), (r) => r.id, ($$anchor5, r) => {
                  var tr_9 = root_52();
                  var td_27 = child(tr_9);
                  var input_3 = child(td_27);
                  remove_input_defaults(input_3);
                  set_class(input_3, 1, clsx(cbCls));
                  reset(td_27);
                  var td_28 = sibling(td_27);
                  var text_99 = child(td_28);
                  var div_70 = sibling(text_99);
                  var text_100 = only_child(div_70, true);
                  reset(td_28);
                  var td_29 = sibling(td_28);
                  var text_101 = child(td_29);
                  var node_117 = sibling(text_101);
                  {
                    var consequent_48 = ($$anchor6) => {
                      var div_71 = root_51();
                      var text_102 = only_child(div_71);
                      template_effect(($02) => set_text(text_102, `已收 ${$02 ?? ""}`), [() => money(get(r).received)]);
                      append($$anchor6, div_71);
                    };
                    if_block(node_117, ($$render) => {
                      if (get(r).received) $$render(consequent_48);
                    });
                  }
                  reset(td_29);
                  var td_30 = sibling(td_29);
                  var text_103 = only_child(td_30, true);
                  var td_31 = sibling(td_30);
                  var node_118 = child(td_31);
                  {
                    let $02 = user_derived(() => get(picked)[String(get(r).id)] != null ? get(picked)[String(get(r).id)] : "");
                    Input(node_118, {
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
                  reset(td_31);
                  reset(tr_9);
                  template_effect(
                    ($02, $1, $2, $3, $4, $5) => {
                      set_class(td_27, 1, $02);
                      set_checked(input_3, $1);
                      set_class(td_28, 1, $2);
                      set_text(text_99, `${get(r).doc_no ? get(r).doc_no + " · " : ""}${(get(r).title || "应收") ?? ""} `);
                      set_text(text_100, get(r).due_date || "未约定回款日");
                      set_class(td_29, 1, clsx(tdRightCls));
                      set_text(text_101, `${$3 ?? ""} `);
                      set_class(td_30, 1, $4);
                      set_text(text_103, $5);
                      set_class(td_31, 1, clsx(tdRightCls));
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
                  delegated("change", input_3, (e) => togglePick(get(r), e.currentTarget.checked));
                  append($$anchor5, tr_9);
                });
                reset(tbody_4);
                reset(table_4);
                reset(div_69);
                var p_9 = sibling(div_69, 2);
                var b_4 = sibling(child(p_9));
                var text_104 = only_child(b_4, true);
                var text_105 = sibling(b_4);
                var node_119 = sibling(text_105);
                {
                  var consequent_49 = ($$anchor5) => {
                    var fragment_63 = root_53();
                    next();
                    append($$anchor5, fragment_63);
                  };
                  var d_2 = user_derived(() => allocTotal() > (Number(get(pm).amount) || 0) + 4e-3);
                  if_block(node_119, ($$render) => {
                    if (get(d_2)) $$render(consequent_49);
                  });
                }
                reset(p_9);
                template_effect(
                  ($02, $1, $2, $3) => {
                    set_class(table_4, 1, clsx(tableCls));
                    set_class(th_27, 1, $02);
                    set_class(th_28, 1, clsx(thCls));
                    set_class(th_29, 1, clsx(thRightCls));
                    set_class(th_30, 1, clsx(thRightCls));
                    set_class(th_31, 1, $1);
                    set_text(text_104, $2);
                    set_text(text_105, ` ·
              ${$3 ?? ""} `);
                  },
                  [
                    () => clsx(cn(thCls, "w-9")),
                    () => clsx(cn(thRightCls, "w-[130px]")),
                    () => money(allocTotal()),
                    () => get(diff) > 4e-3 ? `剩余 ${money(get(diff))} 记作预收` : "正好冲完"
                  ]
                );
                append($$anchor4, fragment_62);
              };
              if_block(node_115, ($$render) => {
                if (!get(customerIdNow)) $$render(consequent_44);
                else if (get(pmMode) === "auto") $$render(consequent_46, 1);
                else if (!get(allocRows).length) $$render(consequent_47, 2);
                else $$render(alternate_14, -1);
              });
            }
            reset(div_68);
            reset(div_66);
            template_effect(($02) => set_class(div_65, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
            append($$anchor3, fragment_55);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_94, ($$render) => {
      if (get(payOpen)) $$render(consequent_50);
    });
  }
  var node_120 = sibling(node_94, 2);
  {
    var consequent_53 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_65 = root_6();
          var node_121 = first_child(fragment_65);
          Button(node_121, {
            variant: "outline",
            onclick: () => set(impOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_106 = text();
              template_effect(() => set_text(text_106, get(cands).length ? "取消" : "知道了"));
              append($$anchor4, text_106);
            },
            $$slots: { default: true }
          });
          var node_122 = sibling(node_121, 2);
          {
            var consequent_51 = ($$anchor4) => {
              Button($$anchor4, {
                get disabled() {
                  return get(impSaving);
                },
                onclick: doImport,
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_107 = text();
                  template_effect(() => set_text(text_107, get(impSaving) ? "生成中…" : "生成应收"));
                  append($$anchor5, text_107);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_122, ($$render) => {
              if (get(cands).length) $$render(consequent_51);
            });
          }
          append($$anchor3, fragment_65);
        };
        Dialog($$anchor2, {
          title: "从合同生成应收",
          wide: true,
          onclose: () => set(impOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_69 = comment();
            var node_123 = first_child(fragment_69);
            {
              var consequent_52 = ($$anchor4) => {
                var fragment_70 = root_57();
                var div_72 = sibling(first_child(fragment_70), 2);
                var table_5 = child(div_72);
                var thead_5 = child(table_5);
                var tr_10 = child(thead_5);
                var th_32 = child(tr_10);
                var input_4 = child(th_32);
                remove_input_defaults(input_4);
                set_class(input_4, 1, clsx(cbCls));
                reset(th_32);
                var th_33 = sibling(th_32);
                var th_34 = sibling(th_33);
                var th_35 = sibling(th_34);
                var th_36 = sibling(th_35);
                reset(tr_10);
                reset(thead_5);
                var tbody_5 = sibling(thead_5);
                each(tbody_5, 21, () => get(cands), (d) => d.id, ($$anchor5, d) => {
                  var tr_11 = root_56();
                  var td_32 = child(tr_11);
                  var input_5 = child(td_32);
                  remove_input_defaults(input_5);
                  set_class(input_5, 1, clsx(cbCls));
                  reset(td_32);
                  var td_33 = sibling(td_32);
                  var text_108 = child(td_33);
                  var div_73 = sibling(text_108);
                  var text_109 = only_child(div_73, true);
                  reset(td_33);
                  var td_34 = sibling(td_33);
                  var text_110 = only_child(td_34, true);
                  var td_35 = sibling(td_34);
                  var text_111 = only_child(td_35, true);
                  var td_36 = sibling(td_35);
                  var text_112 = only_child(td_36, true);
                  reset(tr_11);
                  template_effect(
                    ($0, $1, $2, $3, $4) => {
                      set_class(td_32, 1, $0);
                      set_checked(input_5, $1);
                      set_class(td_33, 1, $2);
                      set_text(text_108, `${get(d).doc_no ?? ""} `);
                      set_text(text_109, get(d).title || "");
                      set_class(td_34, 1, clsx(tdCls));
                      set_text(text_110, get(d).customer_name || "—");
                      set_class(td_35, 1, clsx(tdRightCls));
                      set_text(text_111, $3);
                      set_class(td_36, 1, $4);
                      set_text(text_112, get(d).doc_date);
                    },
                    [
                      () => clsx(cn(tdCls, "text-center")),
                      () => !!get(impChecked)[String(get(d).id)],
                      () => clsx(cn(tdCls, "font-mono text-[12px]")),
                      () => money(get(d).amount),
                      () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground"))
                    ]
                  );
                  delegated("change", input_5, (e) => {
                    set(
                      impChecked,
                      {
                        ...get(impChecked),
                        [String(get(d).id)]: e.currentTarget.checked
                      },
                      true
                    );
                  });
                  append($$anchor5, tr_11);
                });
                reset(tbody_5);
                reset(table_5);
                reset(div_72);
                template_effect(
                  ($0) => {
                    set_class(table_5, 1, clsx(tableCls));
                    set_class(th_32, 1, $0);
                    set_checked(input_4, get(allChecked));
                    set_class(th_33, 1, clsx(thCls));
                    set_class(th_34, 1, clsx(thCls));
                    set_class(th_35, 1, clsx(thRightCls));
                    set_class(th_36, 1, clsx(thCls));
                  },
                  [() => clsx(cn(thCls, "w-10 text-center"))]
                );
                delegated("change", input_4, toggleAll);
                append($$anchor4, fragment_70);
              };
              var alternate_15 = ($$anchor4) => {
                Empty($$anchor4, {
                  title: "没有可导入的合同",
                  desc: "合同要么已经生成过应收，要么没有金额 / 客户。新签合同后回到这里再导入一次。",
                  icon: true
                });
              };
              if_block(node_123, ($$render) => {
                if (get(cands).length) $$render(consequent_52);
                else $$render(alternate_15, -1);
              });
            }
            append($$anchor3, fragment_69);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_120, ($$render) => {
      if (get(impOpen)) $$render(consequent_53);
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
