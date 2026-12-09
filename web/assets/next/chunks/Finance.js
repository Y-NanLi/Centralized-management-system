/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set, c as comment, t as text } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, p as pop, b as push, g as get, s as sibling, i as delegated, c as user_derived, d as delegate, e as child, t as template_effect, h as set_text, o as only_child, j as event, k as to_array } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute, a as set_checked, b as set_value } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { s as set_style } from "./style.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value, s as select_option } from "./select.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<button class="btn">从合同导入应收</button> <button class="btn">导出 CSV</button> <button class="btn">+ 记一笔回款</button> <button class="btn primary">+ 新增应收</button>`, 1);
var root_1 = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_2 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载应收台账…</div></div>`);
var root_3 = from_html(`<option> </option>`);
var root_4 = from_html(`<select class="input" style="width:120px"><option>全部状态</option><option>未结清</option><option>已逾期</option><option>已结清</option></select>`);
var root_5 = from_html(`<select class="input" name="owner" style="width:140px"><option>全部成员</option><!></select>`);
var root_6 = from_html(`<div class="tiny"> </div>`);
var root_7 = from_html(`<a class="mono"> </a> `, 1);
var root_8 = from_html(`<span class="tiny">—</span>`);
var root_9 = from_html(`<span> </span>`);
var root_10 = from_html(`<span class="tiny">未约定</span>`);
var root_11 = from_html(`<span class="badge signed">已结清</span>`);
var root_12 = from_html(`<span class="badge canceled"> </span>`);
var root_13 = from_html(`<span class="badge delivering">部分回款</span>`);
var root_14 = from_html(`<span class="badge draft">未回款</span>`);
var root_15 = from_html(`<a href="#">记回款</a>`);
var root_16 = from_html(`<tr><td><b> </b> <!></td><td><!> <!> <!></td><td class="right"> </td><td class="right"><!></td><td class="right"><b> </b></td><td class="tiny"><!></td><td><!></td><td class="tiny nowrap right"><!> <a href="#" style="margin-left:8px">编辑</a> <a href="#" style="color:#c0392b;margin-left:8px">删除</a></td></tr>`);
var root_17 = from_html(`<tr><td colspan="8"><div class="empty"><b>还没有应收记录</b>合同改成「交货中」或「已完成」后，点「从合同导入应收」把金额一次带过来，也可以手工新增</div></td></tr>`);
var root_18 = from_html(`<thead><tr><th>客户</th><th>摘要 / 关联单据</th><th class="right">应收</th><th class="right">已回款</th><th class="right">未收</th><th>约定回款日</th><th>状态</th><th class="right">操作</th></tr></thead> <tbody></tbody>`, 1);
var root_19 = from_html(`<span style="color:#b26a00">未冲账 · 预收</span>`);
var root_20 = from_html(`<div> </div>`);
var root_21 = from_html(`<tr><td class="mono"> </td><td><b> </b> <!></td><td class="right"><b> </b></td><td> </td><td class="tiny"><!></td><td class="tiny"> <!></td><td class="tiny"> </td><td class="tiny nowrap right"><a href="#">编辑</a> <a href="#" style="color:#c0392b;margin-left:8px">删除</a></td></tr>`);
var root_22 = from_html(`<tr><td colspan="8"><div class="empty"><b>还没有回款记录</b>收到客户货款后在这里记一笔，会自动冲抵对应的应收</div></td></tr>`);
var root_23 = from_html(`<thead><tr><th>回款日期</th><th>客户</th><th class="right">金额</th><th>方式</th><th>冲抵</th><th>凭证号 / 账户</th><th>备注</th><th class="right">操作</th></tr></thead> <tbody></tbody>`, 1);
var root_24 = from_html(`<div class="tiny" style="padding:8px 4px 0"> </div>`);
var root_25 = from_html(`<div class="stat-grid"><div class="stat"><div class="k">应收总额</div><div class="v"> </div><div class="s"> </div><div class="bar"></div></div> <div class="stat"><div class="k">已回款</div><div class="v"> </div><div class="s"> </div><div class="bar"></div></div> <div class="stat alt"><div class="k">未回款</div><div class="v"> </div><div class="s"> </div><div class="bar"></div></div> <div class="stat"><div class="k">逾期未收</div><div class="v"> </div><div class="s"> </div><div class="bar"></div></div></div> <div class="card"><div class="toolbar" style="flex-wrap:wrap"><div class="seg"><button>应收台账</button> <button>回款记录</button></div> <form style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><div class="search"><input class="input"/></div> <select class="input" style="width:170px"><option>全部客户</option><!></select> <!> <!> <button class="btn">筛选</button></form></div> <table class="tb"><!></table> <!></div>`, 1);
var root_26 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存</button>`, 1);
var root_27 = from_html(`<option>请选择客户</option>`);
var root_28 = from_html(`<div class="tiny" style="margin-top:10px"> </div>`);
var root_29 = from_html(`<div class="tiny" style="margin-top:6px"> </div>`);
var root_30 = from_html(`<div class="grid2"><div class="field"><label>客户 *</label> <select class="input"><!><!></select></div> <div class="field"><label>应收金额（元）*</label><input class="input" type="number" min="0" step="0.01" placeholder="0.00"/></div> <div class="field"><label>约定回款日</label><input class="input" type="date"/></div> <div class="field"><label>发票号</label><input class="input" placeholder="选填"/></div> <div class="field" style="grid-column:1/-1"><label>摘要</label><input class="input" placeholder="如：XX 项目合同款 / 尾款"/></div> <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input"/></div></div> <!> <!>`, 1);
var root_31 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存回款</button>`, 1);
var root_32 = from_html(`<div class="tiny">先选客户。</div>`);
var root_33 = from_html(`<div class="tiny" style="line-height:1.8">保存时按「约定回款日」从早到晚自动冲抵该客户未结清的应收，冲不完的部分记作他的<b>预收余额</b>，下次录回款可以接着冲。</div> <!>`, 1);
var root_34 = from_html(`<div class="tiny">这个客户暂时没有未结清的应收，这笔钱会全额记作预收。</div>`);
var root_35 = from_html(`<div class="tiny" style="font-weight:400"> </div>`);
var root_36 = from_html(`<tr><td><input type="checkbox"/></td><td> <div class="tiny"> </div></td><td class="right"> <!></td><td class="right"><b> </b></td><td class="right"><input class="input" type="number" min="0" step="0.01" style="width:120px;text-align:right" placeholder="0.00"/></td></tr>`);
var root_37 = from_html(`· <span style="color:#c0392b">冲抵超过了回款金额</span>`, 1);
var root_38 = from_html(`<table class="tb" style="margin:0"><colgroup><col style="width:34px"/><col/><col style="width:110px"/><col style="width:100px"/><col style="width:140px"/></colgroup><thead><tr><th></th><th>应收</th><th class="right">应收金额</th><th class="right">未收</th><th class="right">本次冲抵</th></tr></thead><tbody></tbody></table> <div class="tiny" style="margin-top:8px">本次冲抵合计 <b> </b> <!></div>`, 1);
var root_39 = from_html(`<div class="grid2"><div class="field"><label>客户 *</label> <select class="input"><!><!></select></div> <div class="field"><label>回款日期 *</label><input class="input" type="date"/></div> <div class="field"><label>回款金额（元）*</label><input class="input" type="number" min="0" step="0.01" placeholder="0.00"/></div> <div class="field"><label>收款方式</label> <select class="input"></select></div> <div class="field"><label>收款账户</label><input class="input" placeholder="如：农行 6228…（选填）"/></div> <div class="field"><label>凭证号 / 流水号</label><input class="input" placeholder="选填"/></div> <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input" placeholder="如：合同首付款、含承兑 5 万"/></div></div> <div class="card" style="margin-top:14px;padding:12px"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-size:13px">冲抵哪几张应收</b> <div class="seg"><button type="button">按到期日自动冲</button> <button type="button">手动选</button></div></div> <div style="margin-top:10px"><!></div></div>`, 1);
var root_40 = from_html(`<button class="btn primary">生成应收</button>`);
var root_41 = from_html(`<button class="btn"> </button> <!>`, 1);
var root_42 = from_html(`<tr><td><input type="checkbox"/></td><td class="mono"> <div class="tiny"> </div></td><td> </td><td class="right"> </td><td class="tiny"> </td></tr>`);
var root_43 = from_html(`<p class="tiny" style="margin:0 0 10px;line-height:1.7">这里只列<b>交货中 / 已完成</b>且还没生成过应收的合同。签了还没交货的（草稿、已签订）先不生成，等状态改成「交货中」或「已完成」再来导入；已取消的不列，金额为 0 的跳过。生成后金额取合同金额，约定回款日留空，之后可以在台账里逐张补。</p> <div style="max-height:52vh;overflow:auto"><table class="tb"><colgroup><col style="width:40px"/><col/><col style="width:190px"/><col style="width:110px"/><col style="width:100px"/></colgroup><thead><tr><th><input type="checkbox"/></th><th>合同</th><th>客户</th><th class="right">金额</th><th>日期</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_44 = from_html(`<div class="empty"><b>没有可导入的合同</b>合同要么已经生成过应收，要么没有金额 / 客户。新签合同后回到这里再导入一次。</div>`);
var root_45 = from_html(`<!> <!> <!> <!> <!>`, 1);
function Finance($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const tab0 = untrack(() => $$props.params.get("tab") === "pay" ? "pay" : "ar");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const st0 = untrack(() => $$props.params.get("st") || "");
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
    const next = new URLSearchParams();
    const keep = { tab: tab0, q: kw0, st: st0, customer_id: cid0, owner: owner0 };
    for (const [k, v] of Object.entries(keep)) if (v) next.set(k, v);
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, String(v));
      else next.delete(k);
    }
    $$props.ctx.nav("#/finance?" + next.toString());
  }
  function submitFilter(e) {
    e.preventDefault();
    go({
      q: get(kw).trim(),
      customer_id: get(cid),
      st: get(st),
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
    const next = { ...get(picked) };
    if (!on) delete next[id];
    else {
      const total = Number(get(pm).amount) || 0;
      const rest = total - allocTotal(id);
      const take = total > 0 ? Math.min(r.outstanding, Math.max(0, rest)) : r.outstanding;
      next[id] = round2(take);
    }
    set(picked, next, true);
  }
  function setPickAmt(r, v) {
    const id = String(r.id);
    const n = Number(v) || 0;
    const next = { ...get(picked) };
    if (n > 0) next[id] = n;
    else delete next[id];
    set(picked, next, true);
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
  var fragment = root_45();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = root();
      var button = first_child(fragment_1);
      var button_1 = sibling(button, 2);
      var button_2 = sibling(button_1, 2);
      var button_3 = sibling(button_2, 2);
      delegated("click", button, importForm);
      delegated("click", button_1, exportCsv);
      delegated("click", button_2, () => payForm(null));
      delegated("click", button_3, () => arForm(null));
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => `${get(isAdmin) ? owner0 ? "管理员查看指定成员的应收与回款" : "全部成员应收汇总，可切换成员查看" : "只统计你名下客户的应收与回款"} · 未收金额一律由回款核销自动算出`);
    PageHead(node, {
      title: "应收 · 回款",
      get desc() {
        return get($0);
      },
      actions,
      $$slots: { actions: true }
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      var div = root_1();
      var div_1 = child(div);
      var text2 = sibling(child(div_1), 1, true);
      template_effect(() => set_text(text2, get(error)));
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_2();
      append($$anchor2, div_2);
    };
    var consequent_19 = ($$anchor2) => {
      var fragment_2 = root_25();
      var div_3 = first_child(fragment_2);
      var div_4 = child(div_3);
      var div_5 = sibling(child(div_4));
      var text_1 = only_child(div_5, true);
      var div_6 = sibling(div_5);
      var text_2 = only_child(div_6);
      var div_7 = sibling(div_4, 2);
      var div_8 = sibling(child(div_7));
      var text_3 = only_child(div_8, true);
      var div_9 = sibling(div_8);
      var text_4 = only_child(div_9);
      var div_10 = sibling(div_7, 2);
      var div_11 = sibling(child(div_10));
      var text_5 = only_child(div_11, true);
      var div_12 = sibling(div_11);
      var text_6 = only_child(div_12);
      var div_13 = sibling(div_10, 2);
      var div_14 = sibling(child(div_13));
      var text_7 = only_child(div_14, true);
      var div_15 = sibling(div_14);
      var text_8 = only_child(div_15);
      var div_16 = sibling(div_3, 2);
      var div_17 = child(div_16);
      var div_18 = child(div_17);
      var button_4 = child(div_18);
      let classes;
      var button_5 = sibling(button_4, 2);
      let classes_1;
      var form = sibling(div_18, 2);
      var div_19 = child(form);
      var input = child(div_19);
      var select = sibling(div_19, 2);
      var option = child(select);
      option.value = option.__value = "";
      var node_2 = sibling(option);
      each(node_2, 17, custList, (c) => c.id, ($$anchor3, c) => {
        var option_1 = root_3();
        var text_9 = only_child(option_1, true);
        var option_1_value = {};
        template_effect(
          ($0, $1) => {
            set_text(text_9, $0);
            if (option_1_value !== (option_1_value = $1)) {
              option_1.value = (option_1.__value = option_1_value) ?? "";
            }
          },
          [() => custDisp(get(c)), () => String(get(c).id)]
        );
        append($$anchor3, option_1);
      });
      init_select(select);
      var node_3 = sibling(select, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var select_1 = root_4();
          var option_2 = child(select_1);
          option_2.value = option_2.__value = "";
          var option_3 = sibling(option_2);
          option_3.value = option_3.__value = "unpaid";
          var option_4 = sibling(option_3);
          option_4.value = option_4.__value = "overdue";
          var option_5 = sibling(option_4);
          option_5.value = option_5.__value = "paid";
          init_select(select_1);
          bind_select_value(select_1, () => get(st), ($$value) => set(st, $$value));
          append($$anchor3, select_1);
        };
        if_block(node_3, ($$render) => {
          if (tab0 === "ar") $$render(consequent_2);
        });
      }
      var node_4 = sibling(node_3, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var select_2 = root_5();
          var option_6 = child(select_2);
          option_6.value = option_6.__value = "";
          var node_5 = sibling(option_6);
          each(node_5, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor4, o) => {
            var option_7 = root_3();
            var text_10 = only_child(option_7);
            var option_7_value = {};
            template_effect(
              ($0) => {
                set_text(text_10, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                if (option_7_value !== (option_7_value = $0)) {
                  option_7.value = (option_7.__value = option_7_value) ?? "";
                }
              },
              [() => String(get(o).id)]
            );
            append($$anchor4, option_7);
          });
          init_select(select_2);
          bind_select_value(select_2, () => get(owner), ($$value) => set(owner, $$value));
          append($$anchor3, select_2);
        };
        if_block(node_4, ($$render) => {
          if (get(isAdmin)) $$render(consequent_3);
        });
      }
      var table = sibling(div_17, 2);
      var node_6 = child(table);
      {
        var consequent_14 = ($$anchor3) => {
          var fragment_3 = root_18();
          var tbody = sibling(first_child(fragment_3), 2);
          each(
            tbody,
            21,
            () => get(list),
            (r) => r.id,
            ($$anchor4, r) => {
              var tr = root_16();
              var td = child(tr);
              var b_1 = child(td);
              var text_11 = only_child(b_1, true);
              var node_7 = sibling(b_1, 2);
              {
                var consequent_4 = ($$anchor5) => {
                  var div_20 = root_6();
                  var text_12 = only_child(div_20, true);
                  template_effect(() => set_text(text_12, get(r).owner_name));
                  append($$anchor5, div_20);
                };
                if_block(node_7, ($$render) => {
                  if (get(isAdmin) && get(r).owner_name) $$render(consequent_4);
                });
              }
              var td_1 = sibling(td);
              var node_8 = child(td_1);
              {
                var consequent_5 = ($$anchor5) => {
                  var fragment_4 = root_7();
                  var a_1 = first_child(fragment_4);
                  var text_13 = only_child(a_1, true);
                  var text_14 = sibling(a_1, 1, true);
                  template_effect(() => {
                    set_attribute(a_1, "href", `#/doc?id=${get(r).document_id}`);
                    set_text(text_13, get(r).doc_no);
                    set_text(text_14, get(r).title && get(r).title !== get(r).doc_no ? " · " + get(r).title : "");
                  });
                  append($$anchor5, fragment_4);
                };
                var alternate = ($$anchor5) => {
                  var text_15 = text();
                  template_effect(() => set_text(text_15, get(r).title || "—"));
                  append($$anchor5, text_15);
                };
                if_block(node_8, ($$render) => {
                  if (get(r).doc_no) $$render(consequent_5);
                  else $$render(alternate, -1);
                });
              }
              var node_9 = sibling(node_8, 2);
              {
                var consequent_6 = ($$anchor5) => {
                  var div_21 = root_6();
                  var text_16 = only_child(div_21);
                  template_effect(() => set_text(text_16, `发票 ${get(r).invoice_no ?? ""}`));
                  append($$anchor5, div_21);
                };
                if_block(node_9, ($$render) => {
                  if (get(r).invoice_no) $$render(consequent_6);
                });
              }
              var node_10 = sibling(node_9, 2);
              {
                var consequent_7 = ($$anchor5) => {
                  var div_22 = root_6();
                  var text_17 = only_child(div_22, true);
                  template_effect(() => set_text(text_17, get(r).note));
                  append($$anchor5, div_22);
                };
                if_block(node_10, ($$render) => {
                  if (get(r).note) $$render(consequent_7);
                });
              }
              var td_2 = sibling(td_1);
              var text_18 = only_child(td_2, true);
              var td_3 = sibling(td_2);
              var node_11 = child(td_3);
              {
                var consequent_8 = ($$anchor5) => {
                  var text_19 = text();
                  template_effect(($0) => set_text(text_19, $0), [() => money(get(r).received)]);
                  append($$anchor5, text_19);
                };
                var alternate_1 = ($$anchor5) => {
                  var span = root_8();
                  append($$anchor5, span);
                };
                if_block(node_11, ($$render) => {
                  if (get(r).received) $$render(consequent_8);
                  else $$render(alternate_1, -1);
                });
              }
              var td_4 = sibling(td_3);
              var b_2 = child(td_4);
              var text_20 = only_child(b_2, true);
              var td_5 = sibling(td_4);
              var node_12 = child(td_5);
              {
                var consequent_9 = ($$anchor5) => {
                  var span_1 = root_9();
                  var text_21 = only_child(span_1, true);
                  template_effect(() => {
                    set_style(span_1, get(r).overdue ? "color:#c0392b;font-weight:600" : "");
                    set_text(text_21, get(r).due_date);
                  });
                  append($$anchor5, span_1);
                };
                var alternate_2 = ($$anchor5) => {
                  var span_2 = root_10();
                  append($$anchor5, span_2);
                };
                if_block(node_12, ($$render) => {
                  if (get(r).due_date) $$render(consequent_9);
                  else $$render(alternate_2, -1);
                });
              }
              var td_6 = sibling(td_5);
              var node_13 = child(td_6);
              {
                var consequent_10 = ($$anchor5) => {
                  var span_3 = root_11();
                  append($$anchor5, span_3);
                };
                var consequent_11 = ($$anchor5) => {
                  var span_4 = root_12();
                  var text_22 = only_child(span_4);
                  template_effect(($0) => set_text(text_22, `逾期 ${$0 ?? ""} 天`), [() => overdueDays(get(r))]);
                  append($$anchor5, span_4);
                };
                var consequent_12 = ($$anchor5) => {
                  var span_5 = root_13();
                  append($$anchor5, span_5);
                };
                var alternate_3 = ($$anchor5) => {
                  var span_6 = root_14();
                  append($$anchor5, span_6);
                };
                if_block(node_13, ($$render) => {
                  if (get(r).status === "paid") $$render(consequent_10);
                  else if (get(r).overdue) $$render(consequent_11, 1);
                  else if (get(r).status === "partial") $$render(consequent_12, 2);
                  else $$render(alternate_3, -1);
                });
              }
              var td_7 = sibling(td_6);
              var node_14 = child(td_7);
              {
                var consequent_13 = ($$anchor5) => {
                  var a_2 = root_15();
                  delegated("click", a_2, (e) => {
                    e.preventDefault();
                    payForm({
                      customer_id: get(r).customer_id,
                      receivable_id: get(r).id,
                      amount: get(r).outstanding
                    });
                  });
                  append($$anchor5, a_2);
                };
                if_block(node_14, ($$render) => {
                  if (get(r).status !== "paid") $$render(consequent_13);
                });
              }
              var a_3 = sibling(node_14, 2);
              var a_4 = sibling(a_3, 2);
              template_effect(
                ($0, $1) => {
                  set_text(text_11, get(r).customer_name || "—");
                  set_text(text_18, $0);
                  set_text(text_20, $1);
                },
                [
                  () => money(get(r).amount),
                  () => money(get(r).outstanding)
                ]
              );
              delegated("click", a_3, (e) => {
                e.preventDefault();
                arForm(get(r));
              });
              delegated("click", a_4, (e) => {
                e.preventDefault();
                delAr(get(r));
              });
              append($$anchor4, tr);
            },
            ($$anchor4) => {
              var tr_1 = root_17();
              append($$anchor4, tr_1);
            }
          );
          append($$anchor3, fragment_3);
        };
        var alternate_5 = ($$anchor3) => {
          var fragment_7 = root_23();
          var tbody_1 = sibling(first_child(fragment_7), 2);
          each(
            tbody_1,
            21,
            () => get(list),
            (p) => p.id,
            ($$anchor4, p) => {
              var tr_2 = root_21();
              var td_8 = child(tr_2);
              var text_23 = only_child(td_8, true);
              var td_9 = sibling(td_8);
              var b_3 = child(td_9);
              var text_24 = only_child(b_3, true);
              var node_15 = sibling(b_3, 2);
              {
                var consequent_15 = ($$anchor5) => {
                  var div_23 = root_6();
                  var text_25 = only_child(div_23, true);
                  template_effect(() => set_text(text_25, get(p).owner_name));
                  append($$anchor5, div_23);
                };
                if_block(node_15, ($$render) => {
                  if (get(isAdmin) && get(p).owner_name) $$render(consequent_15);
                });
              }
              var td_10 = sibling(td_9);
              var b_4 = child(td_10);
              var text_26 = only_child(b_4, true);
              var td_11 = sibling(td_10);
              var text_27 = only_child(td_11, true);
              var td_12 = sibling(td_11);
              var node_16 = child(td_12);
              {
                var consequent_16 = ($$anchor5) => {
                  var text_28 = text();
                  template_effect(() => set_text(text_28, `冲抵 ${get(p).alloc_count ?? ""} 张应收`));
                  append($$anchor5, text_28);
                };
                var alternate_4 = ($$anchor5) => {
                  var span_7 = root_19();
                  append($$anchor5, span_7);
                };
                if_block(node_16, ($$render) => {
                  if (get(p).alloc_count) $$render(consequent_16);
                  else $$render(alternate_4, -1);
                });
              }
              var td_13 = sibling(td_12);
              var text_29 = child(td_13);
              var node_17 = sibling(text_29);
              {
                var consequent_17 = ($$anchor5) => {
                  var div_24 = root_20();
                  var text_30 = only_child(div_24, true);
                  template_effect(() => set_text(text_30, get(p).account));
                  append($$anchor5, div_24);
                };
                if_block(node_17, ($$render) => {
                  if (get(p).account) $$render(consequent_17);
                });
              }
              var td_14 = sibling(td_13);
              var text_31 = only_child(td_14, true);
              var td_15 = sibling(td_14);
              var a_5 = child(td_15);
              var a_6 = sibling(a_5, 2);
              template_effect(
                ($0, $1) => {
                  set_text(text_23, get(p).pay_date);
                  set_text(text_24, get(p).customer_name || "—");
                  set_text(text_26, $0);
                  set_text(text_27, $1);
                  set_text(text_29, get(p).ref_no || "—");
                  set_text(text_31, get(p).note || "");
                },
                [
                  () => money(get(p).amount),
                  () => get(p).method_label || methodLabel(get(p).method)
                ]
              );
              delegated("click", a_5, (e) => {
                e.preventDefault();
                editPay(get(p).id);
              });
              delegated("click", a_6, (e) => {
                e.preventDefault();
                delPay(get(p));
              });
              append($$anchor4, tr_2);
            },
            ($$anchor4) => {
              var tr_3 = root_22();
              append($$anchor4, tr_3);
            }
          );
          append($$anchor3, fragment_7);
        };
        if_block(node_6, ($$render) => {
          if (tab0 === "ar") $$render(consequent_14);
          else $$render(alternate_5, -1);
        });
      }
      var node_18 = sibling(table, 2);
      {
        var consequent_18 = ($$anchor3) => {
          var div_25 = root_24();
          var text_32 = only_child(div_25);
          template_effect(() => set_text(text_32, `共 ${get(list).length ?? ""} 条${tab0 === "ar" ? " · 未结清的排在前面，同状态按约定回款日先后" : ""}`));
          append($$anchor3, div_25);
        };
        if_block(node_18, ($$render) => {
          if (get(list).length) $$render(consequent_18);
        });
      }
      template_effect(
        ($0, $1, $2, $3, $4, $5) => {
          set_text(text_1, $0);
          set_text(text_2, `共 ${get(ov).count ?? ""} 笔 · 未回款 ${get(ov).open ?? ""} 笔`);
          set_text(text_3, $1);
          set_text(text_4, `本月回款 ${$2 ?? ""}`);
          set_text(text_5, $3);
          set_text(text_6, `部分回款 ${get(ov).partial ?? ""} 笔 · 已结清 ${get(ov).paid ?? ""} 笔`);
          set_text(text_7, $4);
          set_text(text_8, `${get(ov).overdueCount ?? ""} 笔逾期 · 预收余额 ${$5 ?? ""}`);
          classes = set_class(button_4, 1, "seg-btn", null, classes, { on: tab0 === "ar" });
          classes_1 = set_class(button_5, 1, "seg-btn", null, classes_1, { on: tab0 === "pay" });
          set_attribute(input, "placeholder", tab0 === "ar" ? "客户 / 单号 / 摘要" : "客户 / 凭证号 / 备注");
        },
        [
          () => money(get(ov).total),
          () => money(get(ov).received),
          () => money(get(ov).monthReceived),
          () => money(get(ov).outstanding),
          () => money(get(ov).overdueAmount),
          () => money(get(ov).prepaid)
        ]
      );
      delegated("click", button_4, () => go({ tab: "ar", st: "" }));
      delegated("click", button_5, () => go({ tab: "pay", st: "" }));
      event("submit", form, submitFilter);
      bind_value(input, () => get(kw), ($$value) => set(kw, $$value));
      bind_select_value(select, () => get(cid), ($$value) => set(cid, $$value));
      append($$anchor2, fragment_2);
    };
    if_block(node_1, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(ov)) $$render(consequent_1, 1);
      else if (get(ov)) $$render(consequent_19, 2);
    });
  }
  var node_19 = sibling(node_1, 2);
  {
    var consequent_23 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_10 = root_26();
          var button_6 = first_child(fragment_10);
          var button_7 = sibling(button_6, 2);
          template_effect(() => button_7.disabled = get(arSaving));
          delegated("click", button_6, () => {
            set(arOpen, false);
          });
          delegated("click", button_7, saveAr);
          append($$anchor3, fragment_10);
        };
        let $0 = user_derived(() => get(arEditing) ? "编辑应收" : "新增应收");
        Modal($$anchor2, {
          get title() {
            return get($0);
          },
          onclose: () => {
            set(arOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_11 = root_30();
            var div_26 = first_child(fragment_11);
            var div_27 = child(div_26);
            var select_3 = sibling(child(div_27), 2);
            var node_20 = child(select_3);
            {
              var consequent_20 = ($$anchor4) => {
                var option_8 = root_27();
                option_8.value = option_8.__value = "";
                append($$anchor4, option_8);
              };
              if_block(node_20, ($$render) => {
                if (!get(arEditing)) $$render(consequent_20);
              });
            }
            var node_21 = sibling(node_20);
            each(node_21, 17, custList, (c) => c.id, ($$anchor4, c) => {
              var option_9 = root_3();
              var text_33 = only_child(option_9, true);
              var option_9_value = {};
              template_effect(
                ($02, $1) => {
                  set_text(text_33, $02);
                  if (option_9_value !== (option_9_value = $1)) {
                    option_9.value = (option_9.__value = option_9_value) ?? "";
                  }
                },
                [() => custDisp(get(c)), () => String(get(c).id)]
              );
              append($$anchor4, option_9);
            });
            init_select(select_3);
            var div_28 = sibling(div_27, 2);
            var input_1 = sibling(child(div_28));
            var div_29 = sibling(div_28, 2);
            var input_2 = sibling(child(div_29));
            var div_30 = sibling(div_29, 2);
            var input_3 = sibling(child(div_30));
            var div_31 = sibling(div_30, 2);
            var input_4 = sibling(child(div_31));
            var div_32 = sibling(div_31, 2);
            var input_5 = sibling(child(div_32));
            var node_22 = sibling(div_26, 2);
            {
              var consequent_21 = ($$anchor4) => {
                var div_33 = root_28();
                var text_34 = only_child(div_33);
                template_effect(($02) => set_text(text_34, `这张应收已经收到 ${$02 ?? ""}，金额不能改到比已收还少。`), [() => money(get(arEditing).received)]);
                append($$anchor4, div_33);
              };
              if_block(node_22, ($$render) => {
                if (get(arEditing) && get(arEditing).received) $$render(consequent_21);
              });
            }
            var node_23 = sibling(node_22, 2);
            {
              var consequent_22 = ($$anchor4) => {
                var div_34 = root_29();
                var text_35 = only_child(div_34);
                template_effect(() => set_text(text_35, `关联单据：${get(arEditing).doc_no ?? ""}`));
                append($$anchor4, div_34);
              };
              if_block(node_23, ($$render) => {
                if (get(arEditing) && get(arEditing).doc_no) $$render(consequent_22);
              });
            }
            template_effect(() => select_3.disabled = !!get(arEditing));
            bind_select_value(select_3, () => get(ar).customer_id, ($$value) => get(ar).customer_id = $$value);
            bind_value(input_1, () => get(ar).amount, ($$value) => get(ar).amount = $$value);
            bind_value(input_2, () => get(ar).due_date, ($$value) => get(ar).due_date = $$value);
            bind_value(input_3, () => get(ar).invoice_no, ($$value) => get(ar).invoice_no = $$value);
            bind_value(input_4, () => get(ar).title, ($$value) => get(ar).title = $$value);
            bind_value(input_5, () => get(ar).note, ($$value) => get(ar).note = $$value);
            append($$anchor3, fragment_11);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_19, ($$render) => {
      if (get(arOpen)) $$render(consequent_23);
    });
  }
  var node_24 = sibling(node_19, 2);
  {
    var consequent_31 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_13 = root_31();
          var button_8 = first_child(fragment_13);
          var button_9 = sibling(button_8, 2);
          template_effect(() => button_9.disabled = get(pmSaving));
          delegated("click", button_8, () => {
            set(payOpen, false);
          });
          delegated("click", button_9, savePay);
          append($$anchor3, fragment_13);
        };
        let $0 = user_derived(() => get(payEditing) ? "编辑回款" : "记一笔回款");
        Modal($$anchor2, {
          get title() {
            return get($0);
          },
          wide: true,
          onclose: () => {
            set(payOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_14 = root_39();
            var div_35 = first_child(fragment_14);
            var div_36 = child(div_35);
            var select_4 = sibling(child(div_36), 2);
            var node_25 = child(select_4);
            {
              var consequent_24 = ($$anchor4) => {
                var option_10 = root_27();
                option_10.value = option_10.__value = "";
                append($$anchor4, option_10);
              };
              if_block(node_25, ($$render) => {
                if (!get(payEditing)) $$render(consequent_24);
              });
            }
            var node_26 = sibling(node_25);
            each(node_26, 17, custList, (c) => c.id, ($$anchor4, c) => {
              var option_11 = root_3();
              var text_36 = only_child(option_11, true);
              var option_11_value = {};
              template_effect(
                ($02, $1) => {
                  set_text(text_36, $02);
                  if (option_11_value !== (option_11_value = $1)) {
                    option_11.value = (option_11.__value = option_11_value) ?? "";
                  }
                },
                [() => custDisp(get(c)), () => String(get(c).id)]
              );
              append($$anchor4, option_11);
            });
            var select_4_value;
            init_select(select_4);
            var div_37 = sibling(div_36, 2);
            var input_6 = sibling(child(div_37));
            var div_38 = sibling(div_37, 2);
            var input_7 = sibling(child(div_38));
            var div_39 = sibling(div_38, 2);
            var select_5 = sibling(child(div_39), 2);
            each(select_5, 21, () => METHODS, ([k, l]) => k, ($$anchor4, $$item) => {
              var $$array = user_derived(() => to_array(get($$item), 2));
              let k = () => get($$array)[0];
              let l = () => get($$array)[1];
              var option_12 = root_3();
              var text_37 = only_child(option_12, true);
              var option_12_value = {};
              template_effect(() => {
                set_text(text_37, l());
                if (option_12_value !== (option_12_value = k())) {
                  option_12.value = (option_12.__value = option_12_value) ?? "";
                }
              });
              append($$anchor4, option_12);
            });
            init_select(select_5);
            var div_40 = sibling(div_39, 2);
            var input_8 = sibling(child(div_40));
            var div_41 = sibling(div_40, 2);
            var input_9 = sibling(child(div_41));
            var div_42 = sibling(div_41, 2);
            var input_10 = sibling(child(div_42));
            var div_43 = sibling(div_35, 2);
            var div_44 = child(div_43);
            var div_45 = sibling(child(div_44), 2);
            var button_10 = child(div_45);
            let classes_2;
            var button_11 = sibling(button_10, 2);
            let classes_3;
            var div_46 = sibling(div_44, 2);
            var node_27 = child(div_46);
            {
              var consequent_25 = ($$anchor4) => {
                var div_47 = root_32();
                append($$anchor4, div_47);
              };
              var consequent_27 = ($$anchor4) => {
                var fragment_15 = root_33();
                var node_28 = sibling(first_child(fragment_15), 2);
                {
                  var consequent_26 = ($$anchor5) => {
                    var div_48 = root_29();
                    var text_38 = only_child(div_48);
                    template_effect(($02) => set_text(text_38, `本次 ${$02 ?? ""} 将从最早到期的应收开始依次冲抵。`), [() => money(Number(get(pm).amount) || 0)]);
                    append($$anchor5, div_48);
                  };
                  var d_1 = user_derived(() => (Number(get(pm).amount) || 0) > 0);
                  if_block(node_28, ($$render) => {
                    if (get(d_1)) $$render(consequent_26);
                  });
                }
                append($$anchor4, fragment_15);
              };
              var consequent_28 = ($$anchor4) => {
                var div_49 = root_34();
                append($$anchor4, div_49);
              };
              var alternate_6 = ($$anchor4) => {
                var fragment_16 = root_38();
                var table_1 = first_child(fragment_16);
                var tbody_2 = sibling(child(table_1), 2);
                each(tbody_2, 21, () => get(allocRows), (r) => r.id, ($$anchor5, r) => {
                  var tr_4 = root_36();
                  var td_16 = child(tr_4);
                  var input_11 = child(td_16);
                  var td_17 = sibling(td_16);
                  var text_39 = child(td_17);
                  var div_50 = sibling(text_39);
                  var text_40 = only_child(div_50, true);
                  var td_18 = sibling(td_17);
                  var text_41 = child(td_18);
                  var node_29 = sibling(text_41);
                  {
                    var consequent_29 = ($$anchor6) => {
                      var div_51 = root_35();
                      var text_42 = only_child(div_51);
                      template_effect(($02) => set_text(text_42, `已收 ${$02 ?? ""}`), [() => money(get(r).received)]);
                      append($$anchor6, div_51);
                    };
                    if_block(node_29, ($$render) => {
                      if (get(r).received) $$render(consequent_29);
                    });
                  }
                  var td_19 = sibling(td_18);
                  var b_5 = child(td_19);
                  var text_43 = only_child(b_5, true);
                  var td_20 = sibling(td_19);
                  var input_12 = child(td_20);
                  template_effect(
                    ($02, $1, $2, $3) => {
                      set_checked(input_11, $02);
                      set_text(text_39, `${get(r).doc_no ? get(r).doc_no + " · " : ""}${(get(r).title || "应收") ?? ""} `);
                      set_text(text_40, get(r).due_date || "未约定回款日");
                      set_text(text_41, `${$1 ?? ""} `);
                      set_text(text_43, $2);
                      set_value(input_12, $3);
                    },
                    [
                      () => get(picked)[String(get(r).id)] != null,
                      () => money(get(r).amount),
                      () => money(get(r).outstanding),
                      () => get(picked)[String(get(r).id)] != null ? get(picked)[String(get(r).id)] : ""
                    ]
                  );
                  delegated("change", input_11, (e) => togglePick(get(r), e.currentTarget.checked));
                  delegated("input", input_12, (e) => setPickAmt(get(r), e.currentTarget.value));
                  append($$anchor5, tr_4);
                });
                var div_52 = sibling(table_1, 2);
                var b_6 = sibling(child(div_52));
                var text_44 = only_child(b_6, true);
                var text_45 = sibling(b_6);
                var node_30 = sibling(text_45);
                {
                  var consequent_30 = ($$anchor5) => {
                    var fragment_17 = root_37();
                    append($$anchor5, fragment_17);
                  };
                  var d_2 = user_derived(() => allocTotal() > (Number(get(pm).amount) || 0) + 4e-3);
                  if_block(node_30, ($$render) => {
                    if (get(d_2)) $$render(consequent_30);
                  });
                }
                template_effect(
                  ($02, $1) => {
                    set_text(text_44, $02);
                    set_text(text_45, ` ·
            ${$1 ?? ""} `);
                  },
                  [
                    () => money(allocTotal()),
                    () => (Number(get(pm).amount) || 0) - allocTotal() > 4e-3 ? `剩余 ${money((Number(get(pm).amount) || 0) - allocTotal())} 记作预收` : "正好冲完"
                  ]
                );
                append($$anchor4, fragment_16);
              };
              if_block(node_27, ($$render) => {
                if (!get(customerIdNow)) $$render(consequent_25);
                else if (get(pmMode) === "auto") $$render(consequent_27, 1);
                else if (!get(allocRows).length) $$render(consequent_28, 2);
                else $$render(alternate_6, -1);
              });
            }
            template_effect(() => {
              select_4.disabled = !!get(payEditing);
              if (select_4_value !== (select_4_value = get(pm).customer_id)) {
                select_4.value = (select_4.__value = select_4_value) ?? "", select_option(select_4, select_4_value);
              }
              classes_2 = set_class(button_10, 1, "seg-btn", null, classes_2, { on: get(pmMode) === "auto" });
              classes_3 = set_class(button_11, 1, "seg-btn", null, classes_3, { on: get(pmMode) === "manual" });
            });
            delegated("change", select_4, onPayCustomer);
            bind_value(input_6, () => get(pm).pay_date, ($$value) => get(pm).pay_date = $$value);
            bind_value(input_7, () => get(pm).amount, ($$value) => get(pm).amount = $$value);
            bind_select_value(select_5, () => get(pm).method, ($$value) => get(pm).method = $$value);
            bind_value(input_8, () => get(pm).account, ($$value) => get(pm).account = $$value);
            bind_value(input_9, () => get(pm).ref_no, ($$value) => get(pm).ref_no = $$value);
            bind_value(input_10, () => get(pm).note, ($$value) => get(pm).note = $$value);
            delegated("click", button_10, () => {
              set(pmMode, "auto");
            });
            delegated("click", button_11, () => {
              set(pmMode, "manual");
            });
            append($$anchor3, fragment_14);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_24, ($$render) => {
      if (get(payOpen)) $$render(consequent_31);
    });
  }
  var node_31 = sibling(node_24, 2);
  {
    var consequent_34 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_19 = root_41();
          var button_12 = first_child(fragment_19);
          var text_46 = only_child(button_12, true);
          var node_32 = sibling(button_12, 2);
          {
            var consequent_32 = ($$anchor4) => {
              var button_13 = root_40();
              template_effect(() => button_13.disabled = get(impSaving));
              delegated("click", button_13, doImport);
              append($$anchor4, button_13);
            };
            if_block(node_32, ($$render) => {
              if (get(cands).length) $$render(consequent_32);
            });
          }
          template_effect(() => set_text(text_46, get(cands).length ? "取消" : "知道了"));
          delegated("click", button_12, () => {
            set(impOpen, false);
          });
          append($$anchor3, fragment_19);
        };
        Modal($$anchor2, {
          title: "从合同生成应收",
          wide: true,
          onclose: () => {
            set(impOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_20 = comment();
            var node_33 = first_child(fragment_20);
            {
              var consequent_33 = ($$anchor4) => {
                var fragment_21 = root_43();
                var div_53 = sibling(first_child(fragment_21), 2);
                var table_2 = child(div_53);
                var thead = sibling(child(table_2));
                var tr_5 = child(thead);
                var th = child(tr_5);
                var input_13 = child(th);
                var tbody_3 = sibling(thead);
                each(tbody_3, 21, () => get(cands), (d) => d.id, ($$anchor5, d) => {
                  var tr_6 = root_42();
                  var td_21 = child(tr_6);
                  var input_14 = child(td_21);
                  var td_22 = sibling(td_21);
                  var text_47 = child(td_22);
                  var div_54 = sibling(text_47);
                  var text_48 = only_child(div_54, true);
                  var td_23 = sibling(td_22);
                  var text_49 = only_child(td_23, true);
                  var td_24 = sibling(td_23);
                  var text_50 = only_child(td_24, true);
                  var td_25 = sibling(td_24);
                  var text_51 = only_child(td_25, true);
                  template_effect(
                    ($0, $1) => {
                      set_checked(input_14, $0);
                      set_text(text_47, get(d).doc_no);
                      set_text(text_48, get(d).title || "");
                      set_text(text_49, get(d).customer_name || "—");
                      set_text(text_50, $1);
                      set_text(text_51, get(d).doc_date);
                    },
                    [
                      () => !!get(impChecked)[String(get(d).id)],
                      () => money(get(d).amount)
                    ]
                  );
                  delegated("change", input_14, (e) => {
                    set(
                      impChecked,
                      {
                        ...get(impChecked),
                        [String(get(d).id)]: e.currentTarget.checked
                      },
                      true
                    );
                  });
                  append($$anchor5, tr_6);
                });
                template_effect(() => set_checked(input_13, get(allChecked)));
                delegated("change", input_13, toggleAll);
                append($$anchor4, fragment_21);
              };
              var alternate_7 = ($$anchor4) => {
                var div_55 = root_44();
                append($$anchor4, div_55);
              };
              if_block(node_33, ($$render) => {
                if (get(cands).length) $$render(consequent_33);
                else $$render(alternate_7, -1);
              });
            }
            append($$anchor3, fragment_20);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_31, ($$render) => {
      if (get(impOpen)) $$render(consequent_34);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click", "change", "input"]);
export {
  Finance as default
};
