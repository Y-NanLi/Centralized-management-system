/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, i as if_block, b as append, c as pop, d as push, l as first_child, B as Button, H as text, t as template_effect, g as get, m as sibling, f as from_html, e as set, h as user_derived, j as child, w as next, q as set_text, r as reset, k as delegate, C as Card, K as event, J as Input, n as each, o as only_child, F as delegated, D as comment, z as set_class, x as clsx, L as Label, y as cn, X as remove_input_defaults, Z as bind_checked, M as bind_this, G as set_attribute, N as to_array, _ as set_checked } from "./mount.js";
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
var root_17 = from_html(`<tr><td><input type="checkbox"/></td><td><div class="font-medium text-foreground"> </div> <!></td><td><!> <!></td><td> </td><td><!></td><td> </td><td><!></td><td><div class="flex flex-col items-start gap-1"><button type="button" class="cursor-pointer" title="点击登记 / 查看开票明细"><!></button> <!> <!></div></td><td><!></td><td><div class="flex justify-end gap-2.5 text-[12px]"><!> <button type="button" class="text-foreground/75 hover:underline">开票</button> <button type="button" class="text-foreground/75 hover:underline">编辑</button> <button type="button">删除</button></div></td></tr>`);
var root_18 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th><input type="checkbox" title="全选当前列表"/></th><th>客户</th><th>摘要 / 关联单据</th><th>应收</th><th>已回款</th><th>未收</th><th>约定回款日</th><th>是否已开票</th><th>状态</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_19 = from_html(`<span class="text-foreground/80"> </span>`);
var root_20 = from_html(`<span class="text-warning">未冲账 · 预收</span>`);
var root_21 = from_html(`<div> </div>`);
var root_22 = from_html(`<tr><td> </td><td><div class="font-medium text-foreground"> </div> <!></td><td> </td><td> </td><td><!></td><td> <!></td><td> </td><td><div class="flex justify-end gap-2.5 text-[12px]"><button type="button" class="text-foreground/75 hover:underline">编辑</button> <button type="button">删除</button></div></td></tr>`);
var root_23 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>回款日期</th><th>客户</th><th>金额</th><th>方式</th><th>冲抵</th><th>凭证号 / 账户</th><th>备注</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_24 = from_html(`<tr><td> </td><td> </td><td> </td></tr>`);
var root_25 = from_html(`<div class="grid grid-cols-2 gap-3 border-b border-border p-4 lg:grid-cols-4"><div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">已开票总额</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-success"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div> <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">未开票余额</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-warning"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div> <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">本月开票</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-primary"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div> <div class="rounded-lg border border-border bg-muted/30 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">应收总额</div> <div class="mt-1 text-[18px] font-semibold tabular-nums text-foreground"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div></div> <div class="overflow-x-auto"><table><thead><tr><th>月份</th><th>开票金额</th><th>开票张数</th></tr></thead><tbody></tbody></table></div> <div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground">按开票日期统计近 12 个月；未开票余额 = 应收金额 − 已开票合计</div>`, 1);
var root_26 = from_html(`<div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground"> </div>`);
var root_27 = from_html(`<div class="flex flex-wrap items-center gap-2.5 border-b border-border px-4 py-3"><!> <form class="flex flex-1 flex-wrap items-center gap-2"><!> <!> <!> <!></form></div> <!> <!> <!>`, 1);
var root_28 = from_html(`<div class="grid grid-cols-2 gap-3 lg:grid-cols-4"><!> <!> <!> <!></div> <!>`, 1);
var root_29 = from_html(`客户 <span class="text-destructive">*</span>`, 1);
var root_30 = from_html(`<option>请选择客户</option>`);
var root_31 = from_html(`应收金额（元）<span class="text-destructive">*</span>`, 1);
var root_32 = from_html(`发票文件 <span class="text-destructive">*</span>`, 1);
var root_33 = from_html(`<p class="text-[11.5px] text-success"> </p>`);
var root_34 = from_html(`<div class="grid grid-cols-1 gap-3 rounded-lg border border-border bg-muted/30 p-3 sm:col-span-2 sm:grid-cols-3"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <input id="ar-inv-file" type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" class="block w-full cursor-pointer rounded-md border border-input bg-card px-2.5 py-1.5 text-[12px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-[11.5px]"/> <p class="text-[11.5px] text-muted-foreground">设置成已开发票必须上传发票文件（PDF 或图片），按整张应收金额登记一条开票明细。</p> <!></div></div>`);
var root_35 = from_html(`<div><!> <label class="flex h-9 cursor-pointer items-center gap-2 rounded-md border border-input bg-card px-3 text-[13px] text-foreground"><input id="ar-invoiced" type="checkbox"/> <span> </span></label></div> <!>`, 1);
var root_36 = from_html(`<div><p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">开票登记可以直接在下方添加发票；每登记一张发票都需要上传对应的发票文件。</p></div>`);
var root_37 = from_html(`<div class="flex flex-wrap items-center gap-2 text-[11.5px] text-muted-foreground"><span>已开票 <b class="tabular-nums text-success"> </b></span> <span>未开票余额 <b class="tabular-nums text-warning"> </b></span> <!></div>`);
var root_38 = from_html(`<p class="mt-2 text-[12px] text-muted-foreground">正在加载开票记录…</p>`);
var root_39 = from_html(`<a class="text-[12px] text-primary hover:underline" target="_blank" rel="noopener"> </a>`);
var root_40 = from_html(`<button type="button" class="text-[12px] text-warning hover:underline">上传文件</button>`);
var root_41 = from_html(`<tr><td> </td><td> </td><td> </td><td> </td><td><!></td><td><button type="button">删除</button></td></tr>`);
var root_42 = from_html(`<div class="mt-2.5 overflow-x-auto rounded-lg border border-border"><table><thead><tr><th>开票日期</th><th>发票号</th><th>类型</th><th>金额</th><th>发票文件</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_43 = from_html(`<p class="mt-2 rounded-lg bg-muted/50 px-3 py-2 text-[12px] text-muted-foreground">还没有开票记录，在下面登记第一张发票。</p>`);
var root_44 = from_html(`<div class="mt-3 rounded-lg border border-border p-3"><b class="text-[12px] text-foreground">登记一张发票</b> <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-5"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-2.5 flex flex-wrap items-end justify-between gap-2.5"><div><!> <input id="ar-iv-file" type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" class="block w-full cursor-pointer rounded-md border border-input bg-card px-2.5 py-1.5 text-[12px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-[11.5px]"/> <!></div> <!></div></div>`);
var root_45 = from_html(`<p class="mt-2.5 text-[11.5px] text-success">这张应收已全额开票。</p>`);
var root_46 = from_html(`<div class="mt-3.5 rounded-lg border border-border p-3"><div class="flex flex-wrap items-center justify-between gap-2"><b class="text-[12.5px] text-foreground">开票登记</b> <!></div> <input type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" hidden=""/> <!></div>`);
var root_47 = from_html(`<p class="mt-3 rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] text-muted-foreground"> </p>`);
var root_48 = from_html(`<p class="mt-2 text-[11.5px] text-muted-foreground"> </p>`);
var root_49 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <!> <div><!> <!></div> <div><!> <!></div></div> <!> <!> <!>`, 1);
var root_50 = from_html(`<p class="mb-3 text-[11.5px] text-muted-foreground"> </p>`);
var root_51 = from_html(`<a class="inline-block max-w-[150px] truncate align-middle text-[12px] text-primary hover:underline" target="_blank" rel="noopener"> </a> <a class="ml-2 inline-block align-middle text-[11.5px] text-muted-foreground hover:underline">下载</a>`, 1);
var root_52 = from_html(`<tr><td> </td><td> </td><td> </td><td> </td><td><!></td><td> </td><td><button type="button">删除</button></td></tr>`);
var root_53 = from_html(`<div class="overflow-x-auto rounded-lg border border-border"><table><thead><tr><th>开票日期</th><th>发票号</th><th>类型</th><th>金额</th><th>发票文件</th><th>备注</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_54 = from_html(`<p class="rounded-lg bg-muted/50 px-3 py-2.5 text-[12px] text-muted-foreground">还没有开票记录，在下面登记第一张发票。</p>`);
var root_55 = from_html(`<div class="mt-3.5 rounded-lg border border-border p-3"><b class="text-[12.5px] text-foreground">登记一张发票</b> <div class="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-5"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-2.5 flex flex-wrap items-end justify-between gap-2.5"><div><!> <input id="iv-file" type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" class="block w-full cursor-pointer rounded-md border border-input bg-card px-2.5 py-1.5 text-[12px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-[11.5px]"/> <p class="text-[11.5px] text-muted-foreground">设置已开发票需要上传发票文件（PDF 或图片）</p> <!></div> <!></div></div>`);
var root_56 = from_html(`<p class="mt-3 text-[11.5px] text-success">这张应收已全额开票。</p>`);
var root_57 = from_html(`<div class="mb-3 grid grid-cols-2 gap-3 rounded-lg border border-border bg-muted/40 p-3 text-[12.5px] sm:grid-cols-4"><div><div class="text-[11.5px] text-muted-foreground">应收金额</div><b class="tabular-nums"> </b></div> <div><div class="text-[11.5px] text-muted-foreground">已开票</div><b class="tabular-nums text-success"> </b></div> <div><div class="text-[11.5px] text-muted-foreground">未开票余额</div><b class="tabular-nums text-warning"> </b></div> <div><div class="text-[11.5px] text-muted-foreground">开票状态</div> <!></div></div> <!> <input type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" hidden=""/> <!> <!>`, 1);
var root_58 = from_html(`<span class="text-[11px] text-success"> </span>`);
var root_59 = from_html(`<tr><td> </td><td> </td><td> </td><td><input type="file" accept="application/pdf,image/*,.pdf,.jpg,.jpeg,.png,.webp" class="block w-full min-w-[200px] cursor-pointer rounded-md border border-input bg-card px-2 py-1.5 text-[11.5px] text-foreground file:mr-2 file:rounded file:border-0 file:bg-muted file:px-2 file:py-0.5 file:text-[11px]"/> <!></td></tr>`);
var root_60 = from_html(`<div class="mt-3 overflow-x-auto rounded-lg border border-border"><table><thead><tr><th>客户</th><th>摘要</th><th>本次开票金额</th><th>发票文件 <span class="text-destructive">*</span></th></tr></thead><tbody></tbody></table></div>`);
var root_61 = from_html(`<p class="mt-3 text-[12px] text-muted-foreground">选中的应收都已经全额开票了。</p>`);
var root_62 = from_html(`<p class="mb-3 rounded-lg bg-muted/60 px-3 py-2 text-[12px] leading-relaxed text-muted-foreground">设置成已开发票需要为每张应收上传对应的发票文件（PDF 或图片）。发票类型默认普票、发票号可留空，开票日期统一按下方的日期登记。</p> <div><!> <!></div> <!>`, 1);
var root_63 = from_html(`<div><!> <!></div> <p class="mt-3 rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">在新窗口生成可打印的对账单，含应收明细、开票明细、回款记录和合计，可直接打印或另存为 PDF。</p>`, 1);
var root_64 = from_html(`回款日期 <span class="text-destructive">*</span>`, 1);
var root_65 = from_html(`回款金额（元）<span class="text-destructive">*</span>`, 1);
var root_66 = from_html(`<p class="text-[12px] text-muted-foreground">先选客户。</p>`);
var root_67 = from_html(`<p class="mt-1.5 text-[12px] text-muted-foreground"> </p>`);
var root_68 = from_html(`<p class="text-[12px] leading-relaxed text-muted-foreground">保存时按「约定回款日」从早到晚自动冲抵该客户未结清的应收，冲不完的部分记作他的<b class="text-foreground">预收余额</b>，下次录回款可以接着冲。</p> <!>`, 1);
var root_69 = from_html(`<p class="text-[12px] text-muted-foreground">这个客户暂时没有未结清的应收，这笔钱会全额记作预收。</p>`);
var root_70 = from_html(`<div class="mt-0.5 text-[11px] font-normal text-muted-foreground"> </div>`);
var root_71 = from_html(`<tr><td><input type="checkbox"/></td><td> <div class="mt-0.5 text-[11px] text-muted-foreground"> </div></td><td> <!></td><td> </td><td><!></td></tr>`);
var root_72 = from_html(`· <span class="text-destructive">冲抵超过了回款金额</span>`, 1);
var root_73 = from_html(`<div class="overflow-hidden rounded-lg border border-border bg-card"><table><thead><tr><th></th><th>应收</th><th>应收金额</th><th>未收</th><th>本次冲抵</th></tr></thead><tbody></tbody></table></div> <p class="mt-2 text-[11.5px] text-muted-foreground">本次冲抵合计 <b class="text-foreground"> </b> <!></p>`, 1);
var root_74 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-3.5 rounded-lg border border-border bg-muted/40 p-3"><div class="flex flex-wrap items-center justify-between gap-2"><b class="text-[12.5px] text-foreground">冲抵哪几张应收</b> <!></div> <div class="mt-2.5"><!></div></div>`, 1);
var root_75 = from_html(`<tr><td><input type="checkbox"/></td><td> <div class="mt-0.5 font-sans text-[11px] text-muted-foreground"> </div></td><td> </td><td> </td><td> </td><td> </td></tr>`);
var root_76 = from_html(`<p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">这里列出<b class="text-foreground">交货中 / 已完成</b>的销售合同，以及<b class="text-foreground">已确认</b>且还没生成销售合同的报价单；已经生成过应收的、已生成销售合同的报价单、已取消和金额为 0 的都不列。生成后金额取单据金额，约定回款日留空，之后可以在台账里逐张补。</p> <div class="mt-2.5 max-h-[52vh] overflow-auto rounded-lg border border-border"><table><thead><tr><th><input type="checkbox"/></th><th>单据</th><th>类型 / 状态</th><th>客户</th><th>金额</th><th>日期</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_77 = from_html(`<div class="ui-v2"><!> <!> <!> <!> <!> <!> <!> <!></div>`);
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
  async function uploadInvoiceFile(file) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await $$props.ctx.api("/files?category=invoice", { method: "POST", body: fd });
    const row = Array.isArray(res) ? res[0] : res;
    if (!row || !row.id) throw new Error("发票文件上传失败");
    return Number(row.id);
  }
  async function attachInvoiceFile(invId, file) {
    const fid = await uploadInvoiceFile(file);
    return $$props.ctx.api("/receivable-invoices/" + invId + "/file", { method: "PUT", body: { invoice_file_id: fid } });
  }
  function fileUrl(id) {
    return `/api/files/${id}/raw?token=${encodeURIComponent($$props.ctx.state.token || "")}`;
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
    note: "",
    invoice_type: "general",
    invoice_date: ""
  }));
  let arInvFile = state(null);
  let arSaving = state(false);
  let arInvRec = state(null);
  let arInvLoading = state(false);
  let arInvForm = state(proxy({
    invoice_no: "",
    invoice_type: "general",
    amount: "",
    invoice_date: "",
    note: ""
  }));
  let arInlineFile = state(null);
  let arInvSaving = state(false);
  let arAttachTarget = state(null);
  let arAttachInput = state(void 0);
  async function arForm(row) {
    set(arEditing, row || null, true);
    set(arInvFile, null);
    set(arInvRec, null);
    set(arInvLoading, false);
    set(arInlineFile, null);
    set(
      ar,
      {
        customer_id: row ? String(row.customer_id) : "",
        amount: row ? String(row.amount) : "",
        due_date: row ? String(row.due_date || "") : "",
        invoice_no: row ? String(row.invoice_no || "") : "",
        invoiced: false,
        title: row ? String(row.title || "") : "",
        note: row ? String(row.note || "") : "",
        invoice_type: "general",
        invoice_date: $$props.ctx.today()
      },
      true
    );
    set(
      arInvForm,
      {
        invoice_no: "",
        invoice_type: "general",
        amount: "",
        invoice_date: $$props.ctx.today(),
        note: ""
      },
      true
    );
    set(arOpen, true);
    if (row) {
      set(arInvLoading, true);
      try {
        const full = await $$props.ctx.api("/receivables/" + row.id);
        if (get(arOpen) && get(arEditing) && get(arEditing).id === row.id) {
          set(arInvRec, full, true);
          set(
            arInvForm,
            {
              invoice_no: "",
              invoice_type: "general",
              amount: full.invoice_remaining > 4e-3 ? String(full.invoice_remaining) : "",
              invoice_date: $$props.ctx.today(),
              note: ""
            },
            true
          );
        }
      } catch (e) {
        $$props.ctx.toast(e.message, true);
      } finally {
        set(arInvLoading, false);
      }
    }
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
    if (!get(arEditing)) {
      if (get(ar).invoiced && !get(arInvFile)) {
        $$props.ctx.toast("设置已开发票需要上传发票文件", true);
        return;
      }
      Object.assign(body, { customer_id: Number(get(ar).customer_id) });
    }
    set(arSaving, true);
    try {
      if (get(arEditing)) {
        await $$props.ctx.api("/receivables/" + get(arEditing).id, { method: "PUT", body });
      } else {
        if (get(ar).invoiced) {
          body.invoice_file_id = await uploadInvoiceFile(get(arInvFile));
          body.invoice_no = get(ar).invoice_no;
          body.invoice_type = get(ar).invoice_type;
          body.invoice_date = get(ar).invoice_date || $$props.ctx.today();
          body.invoiced = true;
        }
        await $$props.ctx.api("/receivables", { method: "POST", body });
      }
      set(arOpen, false);
      $$props.ctx.toast("已保存");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(arSaving, false);
    }
  }
  async function arAddInvoice() {
    if (!get(arInvRec) || get(arInvSaving)) return;
    const amount = Number(get(arInvForm).amount);
    if (!(amount > 0)) {
      $$props.ctx.toast("开票金额要大于 0", true);
      return;
    }
    if (amount > get(arInvRec).invoice_remaining + 4e-3) {
      $$props.ctx.toast(`开票金额超过了未开票余额（还可开 ${money(get(arInvRec).invoice_remaining)}）`, true);
      return;
    }
    if (!get(arInvForm).invoice_date) {
      $$props.ctx.toast("开票日期不能为空", true);
      return;
    }
    if (!get(arInlineFile)) {
      $$props.ctx.toast("设置已开发票需要上传发票文件", true);
      return;
    }
    set(arInvSaving, true);
    try {
      const fid = await uploadInvoiceFile(get(arInlineFile));
      const next2 = await $$props.ctx.api("/receivables/" + get(arInvRec).id + "/invoices", {
        method: "POST",
        body: {
          invoice_no: get(arInvForm).invoice_no,
          invoice_type: get(arInvForm).invoice_type,
          amount,
          invoice_date: get(arInvForm).invoice_date,
          note: get(arInvForm).note,
          invoice_file_id: fid
        }
      });
      set(arInvRec, next2, true);
      set(arInlineFile, null);
      set(
        arInvForm,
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
      set(arInvSaving, false);
    }
  }
  async function arDelInvoice(x) {
    if (!get(arInvRec)) return;
    if (!await confirmDelete(`删除这张发票${x.invoice_no ? "「" + x.invoice_no + "」" : ""}（${money(x.amount)}）？对应的发票文件也会移入回收站`)) return;
    try {
      const next2 = await $$props.ctx.api("/receivable-invoices/" + x.id, { method: "DELETE" });
      set(arInvRec, next2, true);
      set(
        arInvForm,
        {
          ...get(arInvForm),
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
  function pickArAttach(id) {
    set(arAttachTarget, id, true);
    get(arAttachInput)?.click();
  }
  async function onArAttachPick(e) {
    const input = e.currentTarget;
    const f = input.files && input.files[0];
    input.value = "";
    const id = get(arAttachTarget);
    set(arAttachTarget, null);
    if (!f || !id || !get(arInvRec)) return;
    try {
      set(arInvRec, await attachInvoiceFile(id, f), true);
      $$props.ctx.toast("已上传发票文件");
      await load();
    } catch (err) {
      $$props.ctx.toast(err.message, true);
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
  let invFile = state(null);
  let invFileInput = state(void 0);
  let invAttachTarget = state(null);
  let invAttachInput = state(void 0);
  let invSaving = state(false);
  async function openInvoice(r) {
    try {
      const full = await $$props.ctx.api("/receivables/" + r.id);
      set(invRec, full, true);
      set(invFile, null);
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
  function onInvFilePick(e) {
    const input = e.currentTarget;
    set(invFile, input.files && input.files[0] || null, true);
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
    if (!get(invFile)) {
      $$props.ctx.toast("设置已开发票需要上传发票文件", true);
      return;
    }
    set(invSaving, true);
    try {
      const fid = await uploadInvoiceFile(get(invFile));
      const next2 = await $$props.ctx.api("/receivables/" + get(invRec).id + "/invoices", {
        method: "POST",
        body: {
          invoice_no: get(invForm).invoice_no,
          invoice_type: get(invForm).invoice_type,
          amount,
          invoice_date: get(invForm).invoice_date,
          note: get(invForm).note,
          invoice_file_id: fid
        }
      });
      set(invRec, next2, true);
      set(invFile, null);
      if (get(invFileInput)) get(invFileInput).value = "";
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
    if (!await confirmDelete(`删除这张发票${x.invoice_no ? "「" + x.invoice_no + "」" : ""}（${money(x.amount)}）？对应的发票文件也会移入回收站`)) return;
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
  function pickInvAttach(id) {
    set(invAttachTarget, id, true);
    get(invAttachInput)?.click();
  }
  async function onInvAttachPick(e) {
    const input = e.currentTarget;
    const f = input.files && input.files[0];
    input.value = "";
    const id = get(invAttachTarget);
    set(invAttachTarget, null);
    if (!f || !id || !get(invRec)) return;
    try {
      set(invRec, await attachInvoiceFile(id, f), true);
      $$props.ctx.toast("已上传发票文件");
      await load();
    } catch (err) {
      $$props.ctx.toast(err.message, true);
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
      if (!await $$props.ctx.confirmBox(`把选中的 ${get(selCount)} 张应收全部标为未开票？对应的开票明细会清空。`, "标为未开票")) return;
    }
    if (action === "delete") {
      if (!await confirmDelete(`批量删除选中的 ${get(selCount)} 张应收？已有回款核销的会自动跳过`)) return;
    }
    set(batchBusy, true);
    try {
      const r = await $$props.ctx.api("/receivables/batch", { method: "POST", body: { action, ids: get(selIds) } });
      const verb = action === "uninvoice" ? "已标为未开票" : "已删除";
      const lockTip = r.locked ? `（其中 ${r.locked} 张已结清且已开票，仅管理员可操作）` : "";
      $$props.ctx.toast(`${verb} ${r.done} 张${r.skipped ? `，跳过 ${r.skipped} 张${lockTip}` : ""}`);
      set(selected, {}, true);
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(batchBusy, false);
    }
  }
  let bInvOpen = state(false);
  let bInvFiles = state(proxy({}));
  let bInvDate = state("");
  let bInvSaving = state(false);
  const bInvRows = user_derived(() => get(list).filter((r) => tab0 === "ar" && get(selected)[String(r.id)] && (Number(r.invoice_remaining) || 0) > 4e-3));
  function openBatchInvoice() {
    if (!get(selCount)) return;
    const rows = get(list).filter((r) => get(selected)[String(r.id)] && (Number(r.invoice_remaining) || 0) > 4e-3);
    if (!rows.length) {
      $$props.ctx.toast("选中的应收都已经全额开票了");
      return;
    }
    set(bInvFiles, {}, true);
    set(bInvDate, $$props.ctx.today(), true);
    set(bInvOpen, true);
  }
  async function submitBatchInvoice() {
    if (get(bInvSaving)) return;
    const rows = get(bInvRows);
    if (!rows.length) return;
    for (const r of rows) {
      if (!get(bInvFiles)[String(r.id)]) {
        $$props.ctx.toast(`请给「${r.customer_name} · ${r.title || money(r.amount)}」选择发票文件`, true);
        return;
      }
    }
    set(bInvSaving, true);
    let done = 0;
    const errs = [];
    try {
      for (const r of rows) {
        try {
          const fid = await uploadInvoiceFile(get(bInvFiles)[String(r.id)]);
          await $$props.ctx.api("/receivables/" + r.id + "/invoices", {
            method: "POST",
            body: {
              invoice_no: "",
              invoice_type: "general",
              amount: Number(r.invoice_remaining),
              invoice_date: get(bInvDate) || $$props.ctx.today(),
              note: "批量标记已开票",
              invoice_file_id: fid
            }
          });
          done += 1;
        } catch (e) {
          errs.push(`${r.customer_name}: ${e.message}`);
        }
      }
      set(bInvOpen, false);
      set(selected, {}, true);
      if (errs.length) $$props.ctx.toast(`已开票 ${done} 张，${errs.length} 张失败：${errs[0]}`, true);
      else $$props.ctx.toast(`已标为已开票 ${done} 张`);
      await load();
    } finally {
      set(bInvSaving, false);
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
  async function confirmDelete(text2, okText = "确认删除") {
    if (!await $$props.ctx.confirmBox(text2, "下一步")) return false;
    return $$props.ctx.confirmBox(`再次确认：${text2} 删除后不可恢复。`, okText);
  }
  async function delAr(r) {
    const extra = r.locked ? get(isAdmin) ? "管理员删除会同时解除回款核销，发票文件移入回收站" : "已结清且已上传发票，仅管理员可删除" : "已核销过的不能删";
    if (!await confirmDelete(`删除应收「${r.customer_name} ${money(r.amount)}」？${extra}`)) return;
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
    const extra = p.locked ? "（这笔回款冲抵的应收已结清且已上传发票，仅管理员可删除；删除后对应应收会退回未收）" : "；对应应收的已收金额会退回未收";
    if (!await confirmDelete(`删除这笔回款 ${money(p.amount)}？${extra}`)) return;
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
      $$props.ctx.toast("至少勾选一张单据", true);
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
  var div = root_77();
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
            var text_1 = text("客户对账单");
            append($$anchor3, text_1);
          },
          $$slots: { default: true }
        });
        var node_2 = sibling(node_1, 2);
        Button(node_2, {
          variant: "outline",
          onclick: importForm,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_2 = text("从合同 / 报价导入应收");
            append($$anchor3, text_2);
          },
          $$slots: { default: true }
        });
        var node_3 = sibling(node_2, 2);
        Button(node_3, {
          variant: "outline",
          onclick: exportCsv,
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_3 = text();
            template_effect(() => set_text(text_3, tab0 === "inv" ? "导出应收 CSV" : "导出 CSV"));
            append($$anchor3, text_3);
          },
          $$slots: { default: true }
        });
        var node_4 = sibling(node_3, 2);
        Button(node_4, {
          variant: "outline",
          onclick: () => payForm(null),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_4 = text("+ 记一笔回款");
            append($$anchor3, text_4);
          },
          $$slots: { default: true }
        });
        var node_5 = sibling(node_4, 2);
        Button(node_5, {
          onclick: () => arForm(null),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_5 = text("+ 新增应收");
            append($$anchor3, text_5);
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
                    var text_6 = only_child(option_1, true);
                    var option_1_value = {};
                    template_effect(
                      ($0, $1) => {
                        set_text(text_6, $0);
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
                    var text_7 = only_child(option_11);
                    var option_11_value = {};
                    template_effect(
                      ($0) => {
                        set_text(text_7, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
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
              var text_8 = text("筛选");
              append($$anchor4, text_8);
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
              var text_9 = only_child(span);
              var node_24 = sibling(span, 2);
              Button(node_24, {
                size: "sm",
                variant: "outline",
                get disabled() {
                  return get(batchBusy);
                },
                onclick: openBatchInvoice,
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_10 = text("标为已开票");
                  append($$anchor5, text_10);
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
                  var text_11 = text("标为未开票");
                  append($$anchor5, text_11);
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
                  var text_12 = text("批量删除");
                  append($$anchor5, text_12);
                },
                $$slots: { default: true }
              });
              var button = sibling(node_26, 2);
              reset(div_4);
              template_effect(() => set_text(text_9, `已选 ${get(selCount) ?? ""} 张`));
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
                    desc: "销售合同改成「交货中」或「已完成」，或报价单改成「已确认」后，点「从合同 / 报价导入应收」把金额一次带过来；也可以手工新增",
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
                  var input_1 = child(th);
                  remove_input_defaults(input_1);
                  set_class(input_1, 1, clsx(cbCls));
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
                    var input_2 = child(td);
                    remove_input_defaults(input_2);
                    set_class(input_2, 1, clsx(cbCls));
                    reset(td);
                    var td_1 = sibling(td);
                    var div_7 = child(td_1);
                    var text_13 = only_child(div_7, true);
                    var node_30 = sibling(div_7, 2);
                    {
                      var consequent_7 = ($$anchor7) => {
                        var div_8 = root_10();
                        var text_14 = only_child(div_8, true);
                        template_effect(() => set_text(text_14, get(r).owner_name));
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
                        var text_15 = only_child(a_1, true);
                        var text_16 = sibling(a_1, 1, true);
                        template_effect(() => {
                          set_attribute(a_1, "href", `#/doc?id=${get(r).document_id}`);
                          set_text(text_15, get(r).doc_no);
                          set_text(text_16, get(r).title && get(r).title !== get(r).doc_no ? " · " + get(r).title : "");
                        });
                        append($$anchor7, fragment_16);
                      };
                      var alternate = ($$anchor7) => {
                        var text_17 = text();
                        template_effect(() => set_text(text_17, get(r).title || "—"));
                        append($$anchor7, text_17);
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
                        var text_18 = only_child(div_9, true);
                        template_effect(() => set_text(text_18, get(r).note));
                        append($$anchor7, div_9);
                      };
                      if_block(node_32, ($$render) => {
                        if (get(r).note) $$render(consequent_9);
                      });
                    }
                    reset(td_2);
                    var td_3 = sibling(td_2);
                    var text_19 = only_child(td_3, true);
                    var td_4 = sibling(td_3);
                    var node_33 = child(td_4);
                    {
                      var consequent_10 = ($$anchor7) => {
                        var text_20 = text();
                        template_effect(($0) => set_text(text_20, $0), [() => money(get(r).received)]);
                        append($$anchor7, text_20);
                      };
                      var alternate_1 = ($$anchor7) => {
                        var text_21 = text("—");
                        append($$anchor7, text_21);
                      };
                      if_block(node_33, ($$render) => {
                        if (get(r).received) $$render(consequent_10);
                        else $$render(alternate_1, -1);
                      });
                    }
                    reset(td_4);
                    var td_5 = sibling(td_4);
                    var text_22 = only_child(td_5, true);
                    var td_6 = sibling(td_5);
                    var node_34 = child(td_6);
                    {
                      var consequent_11 = ($$anchor7) => {
                        var span_1 = root_12();
                        var text_23 = only_child(span_1, true);
                        template_effect(() => {
                          set_class(span_1, 1, clsx(get(r).overdue ? "font-semibold text-destructive" : "text-muted-foreground"));
                          set_text(text_23, get(r).due_date);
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
                            var text_24 = text("已开票");
                            append($$anchor8, text_24);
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
                            var text_25 = text("部分开票");
                            append($$anchor8, text_25);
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
                            var text_26 = text("未开票");
                            append($$anchor8, text_26);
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
                        var text_27 = child(span_3);
                        var node_37 = sibling(text_27);
                        {
                          var consequent_14 = ($$anchor8) => {
                            var text_28 = text();
                            template_effect(() => set_text(text_28, `· ${get(r).invoice_count ?? ""} 张`));
                            append($$anchor8, text_28);
                          };
                          if_block(node_37, ($$render) => {
                            if (get(r).invoice_count > 1) $$render(consequent_14);
                          });
                        }
                        var node_38 = sibling(node_37);
                        {
                          var consequent_15 = ($$anchor8) => {
                            var text_29 = text();
                            template_effect(($0) => set_text(text_29, `· 余 ${$0 ?? ""}`), [() => money(get(r).invoice_remaining)]);
                            append($$anchor8, text_29);
                          };
                          if_block(node_38, ($$render) => {
                            if (get(r).invoice_status === "partial") $$render(consequent_15);
                          });
                        }
                        reset(span_3);
                        template_effect(($0) => set_text(text_27, `已开 ${$0 ?? ""}`), [() => money(get(r).invoice_total)]);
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
                        var text_30 = only_child(span_4, true);
                        template_effect(() => {
                          set_attribute(span_4, "title", get(r).invoice_nos);
                          set_text(text_30, get(r).invoice_nos);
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
                            var text_31 = text("已结清");
                            append($$anchor8, text_31);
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
                            var text_32 = text();
                            template_effect(($0) => set_text(text_32, `逾期 ${$0 ?? ""} 天`), [() => overdueDays(get(r))]);
                            append($$anchor8, text_32);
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
                            var text_33 = text("部分回款");
                            append($$anchor8, text_33);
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
                            var text_34 = text("未回款");
                            append($$anchor8, text_34);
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
                        set_checked(input_2, $1);
                        set_class(td_1, 1, clsx(tdCls));
                        set_text(text_13, get(r).customer_name || "—");
                        set_class(td_2, 1, $2);
                        set_class(td_3, 1, clsx(tdRightCls));
                        set_text(text_19, $3);
                        set_class(td_4, 1, $4);
                        set_class(td_5, 1, $5);
                        set_text(text_22, $6);
                        set_class(td_6, 1, $7);
                        set_class(td_7, 1, clsx(tdCls));
                        set_class(td_8, 1, clsx(tdCls));
                        set_class(td_9, 1, $8);
                        set_class(button_5, 1, clsx(get(r).locked && !get(isAdmin) ? "cursor-not-allowed text-muted-foreground/50" : "text-destructive hover:underline"));
                        button_5.disabled = get(r).locked && !get(isAdmin);
                        set_attribute(button_5, "title", get(r).locked && !get(isAdmin) ? "已结清且已上传发票，仅管理员可删除" : void 0);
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
                    delegated("change", input_2, (e) => toggleSel(get(r).id, e.currentTarget.checked));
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
                      set_checked(input_1, get(allSel));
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
                  delegated("change", input_1, toggleAllSel);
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
                    var text_35 = only_child(td_10, true);
                    var td_11 = sibling(td_10);
                    var div_14 = child(td_11);
                    var text_36 = only_child(div_14, true);
                    var node_44 = sibling(div_14, 2);
                    {
                      var consequent_24 = ($$anchor7) => {
                        var div_15 = root_10();
                        var text_37 = only_child(div_15, true);
                        template_effect(() => set_text(text_37, get(p).owner_name));
                        append($$anchor7, div_15);
                      };
                      if_block(node_44, ($$render) => {
                        if (get(isAdmin) && get(p).owner_name) $$render(consequent_24);
                      });
                    }
                    reset(td_11);
                    var td_12 = sibling(td_11);
                    var text_38 = only_child(td_12, true);
                    var td_13 = sibling(td_12);
                    var text_39 = only_child(td_13, true);
                    var td_14 = sibling(td_13);
                    var node_45 = child(td_14);
                    {
                      var consequent_25 = ($$anchor7) => {
                        var span_5 = root_19();
                        var text_40 = only_child(span_5);
                        template_effect(() => set_text(text_40, `冲抵 ${get(p).alloc_count ?? ""} 张应收`));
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
                    var text_41 = child(td_15);
                    var node_46 = sibling(text_41);
                    {
                      var consequent_26 = ($$anchor7) => {
                        var div_16 = root_21();
                        var text_42 = only_child(div_16, true);
                        template_effect(() => set_text(text_42, get(p).account));
                        append($$anchor7, div_16);
                      };
                      if_block(node_46, ($$render) => {
                        if (get(p).account) $$render(consequent_26);
                      });
                    }
                    reset(td_15);
                    var td_16 = sibling(td_15);
                    var text_43 = only_child(td_16, true);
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
                        set_text(text_35, get(p).pay_date);
                        set_class(td_11, 1, clsx(tdCls));
                        set_text(text_36, get(p).customer_name || "—");
                        set_class(td_12, 1, $1);
                        set_text(text_38, $2);
                        set_class(td_13, 1, clsx(tdCls));
                        set_text(text_39, $3);
                        set_class(td_14, 1, $4);
                        set_class(td_15, 1, $5);
                        set_text(text_41, `${(get(p).ref_no || "—") ?? ""} `);
                        set_class(td_16, 1, $6);
                        set_attribute(td_16, "title", get(p).note || "");
                        set_text(text_43, get(p).note || "");
                        set_class(td_17, 1, $7);
                        set_class(button_7, 1, clsx(get(p).locked && !get(isAdmin) ? "cursor-not-allowed text-muted-foreground/50" : "text-destructive hover:underline"));
                        button_7.disabled = get(p).locked && !get(isAdmin);
                        set_attribute(button_7, "title", get(p).locked && !get(isAdmin) ? "这笔回款冲抵的应收已结清且已上传发票，仅管理员可删除" : void 0);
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
                  var text_44 = only_child(div_20, true);
                  var div_21 = sibling(div_20, 2);
                  var text_45 = only_child(div_21);
                  reset(div_19);
                  var div_22 = sibling(div_19, 2);
                  var div_23 = sibling(child(div_22), 2);
                  var text_46 = only_child(div_23, true);
                  var div_24 = sibling(div_23, 2);
                  var text_47 = only_child(div_24);
                  reset(div_22);
                  var div_25 = sibling(div_22, 2);
                  var div_26 = sibling(child(div_25), 2);
                  var text_48 = only_child(div_26, true);
                  var div_27 = sibling(div_26, 2);
                  var text_49 = only_child(div_27);
                  reset(div_25);
                  var div_28 = sibling(div_25, 2);
                  var div_29 = sibling(child(div_28), 2);
                  var text_50 = only_child(div_29, true);
                  var div_30 = sibling(div_29, 2);
                  var text_51 = only_child(div_30);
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
                    var text_52 = only_child(td_18, true);
                    var td_19 = sibling(td_18);
                    var text_53 = only_child(td_19, true);
                    var td_20 = sibling(td_19);
                    var text_54 = only_child(td_20, true);
                    reset(tr_5);
                    template_effect(
                      ($0, $1, $2, $3) => {
                        set_class(tr_5, 1, clsx(rowCls));
                        set_class(td_18, 1, $0);
                        set_text(text_52, get(m).month);
                        set_class(td_19, 1, $1);
                        set_text(text_53, $2);
                        set_class(td_20, 1, $3);
                        set_text(text_54, get(m).invoice_count || "—");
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
                      set_text(text_44, $0);
                      set_text(text_45, `共 ${get(invStats).invoice_count ?? ""} 张发票`);
                      set_text(text_46, $1);
                      set_text(text_47, `未开 ${get(invStats).uninvoiced_count ?? ""} 笔 · 部分开票 ${get(invStats).partial_count ?? ""} 笔`);
                      set_text(text_48, $2);
                      set_text(text_49, `本月 ${get(invStats).month_invoice_count ?? ""} 张`);
                      set_text(text_50, $3);
                      set_text(text_51, `已全额开票 ${get(invStats).invoiced_count ?? ""} 笔`);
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
              var text_55 = only_child(div_33);
              template_effect(() => set_text(text_55, `共 ${get(list).length ?? ""} 条${tab0 === "ar" ? " · 未结清的排在前面，同状态按约定回款日先后" : ""}`));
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
    var consequent_47 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_33 = root_6();
          var node_51 = first_child(fragment_33);
          Button(node_51, {
            variant: "outline",
            onclick: () => set(arOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_56 = text("取消");
              append($$anchor4, text_56);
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
              var text_57 = text();
              template_effect(() => set_text(text_57, get(arSaving) ? "保存中…" : "保存"));
              append($$anchor4, text_57);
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
            var fragment_35 = root_49();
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
                class: "w-full",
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
                    var text_58 = only_child(option_13, true);
                    var option_13_value = {};
                    template_effect(
                      ($03, $1) => {
                        set_text(text_58, $03);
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
                var text_59 = text("约定回款日");
                append($$anchor4, text_59);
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
              var consequent_34 = ($$anchor4) => {
                var fragment_39 = root_35();
                var div_38 = first_child(fragment_39);
                var node_62 = child(div_38);
                Label(node_62, {
                  for: "ar-invoiced",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_60 = text("是否已开发票");
                    append($$anchor5, text_60);
                  },
                  $$slots: { default: true }
                });
                var label = sibling(node_62, 2);
                var input_3 = child(label);
                remove_input_defaults(input_3);
                set_class(input_3, 1, clsx(cbCls));
                var span_7 = sibling(input_3, 2);
                var text_61 = only_child(span_7, true);
                reset(label);
                reset(div_38);
                var node_63 = sibling(div_38, 2);
                {
                  var consequent_33 = ($$anchor5) => {
                    var div_39 = root_34();
                    var div_40 = child(div_39);
                    set_class(div_40, 1, clsx(fieldCls));
                    var node_64 = child(div_40);
                    Label(node_64, {
                      for: "ar-inv",
                      children: ($$anchor6, $$slotProps2) => {
                        next();
                        var text_62 = text("发票号");
                        append($$anchor6, text_62);
                      },
                      $$slots: { default: true }
                    });
                    var node_65 = sibling(node_64, 2);
                    Input(node_65, {
                      id: "ar-inv",
                      placeholder: "选填",
                      get value() {
                        return get(ar).invoice_no;
                      },
                      set value($$value) {
                        get(ar).invoice_no = $$value;
                      }
                    });
                    reset(div_40);
                    var div_41 = sibling(div_40, 2);
                    set_class(div_41, 1, clsx(fieldCls));
                    var node_66 = child(div_41);
                    Label(node_66, {
                      for: "ar-inv-type",
                      children: ($$anchor6, $$slotProps2) => {
                        next();
                        var text_63 = text("发票类型");
                        append($$anchor6, text_63);
                      },
                      $$slots: { default: true }
                    });
                    var node_67 = sibling(node_66, 2);
                    Select(node_67, {
                      id: "ar-inv-type",
                      class: "w-full",
                      get value() {
                        return get(ar).invoice_type;
                      },
                      set value($$value) {
                        get(ar).invoice_type = $$value;
                      },
                      children: ($$anchor6, $$slotProps2) => {
                        var fragment_40 = comment();
                        var node_68 = first_child(fragment_40);
                        each(node_68, 17, () => INV_TYPES, ([k, l]) => k, ($$anchor7, $$item) => {
                          var $$array = user_derived(() => to_array(get($$item), 2));
                          let k = () => get($$array)[0];
                          let l = () => get($$array)[1];
                          var option_14 = root_1();
                          var text_64 = only_child(option_14, true);
                          var option_14_value = {};
                          template_effect(() => {
                            set_text(text_64, l());
                            if (option_14_value !== (option_14_value = k())) {
                              option_14.value = (option_14.__value = option_14_value) ?? "";
                            }
                          });
                          append($$anchor7, option_14);
                        });
                        append($$anchor6, fragment_40);
                      },
                      $$slots: { default: true }
                    });
                    reset(div_41);
                    var div_42 = sibling(div_41, 2);
                    set_class(div_42, 1, clsx(fieldCls));
                    var node_69 = child(div_42);
                    Label(node_69, {
                      for: "ar-inv-date",
                      children: ($$anchor6, $$slotProps2) => {
                        next();
                        var text_65 = text("开票日期");
                        append($$anchor6, text_65);
                      },
                      $$slots: { default: true }
                    });
                    var node_70 = sibling(node_69, 2);
                    Input(node_70, {
                      id: "ar-inv-date",
                      type: "date",
                      get value() {
                        return get(ar).invoice_date;
                      },
                      set value($$value) {
                        get(ar).invoice_date = $$value;
                      }
                    });
                    reset(div_42);
                    var div_43 = sibling(div_42, 2);
                    var node_71 = child(div_43);
                    Label(node_71, {
                      for: "ar-inv-file",
                      children: ($$anchor6, $$slotProps2) => {
                        next();
                        var fragment_41 = root_32();
                        next();
                        append($$anchor6, fragment_41);
                      },
                      $$slots: { default: true }
                    });
                    var input_4 = sibling(node_71, 2);
                    var node_72 = sibling(input_4, 4);
                    {
                      var consequent_32 = ($$anchor6) => {
                        var p_1 = root_33();
                        var text_66 = only_child(p_1);
                        template_effect(() => set_text(text_66, `已选择：${get(arInvFile).name ?? ""}`));
                        append($$anchor6, p_1);
                      };
                      if_block(node_72, ($$render) => {
                        if (get(arInvFile)) $$render(consequent_32);
                      });
                    }
                    reset(div_43);
                    reset(div_39);
                    template_effect(($02) => set_class(div_43, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-3"))]);
                    delegated("change", input_4, (e) => {
                      set(arInvFile, e.currentTarget.files?.[0] || null, true);
                    });
                    append($$anchor5, div_39);
                  };
                  if_block(node_63, ($$render) => {
                    if (get(ar).invoiced) $$render(consequent_33);
                  });
                }
                template_effect(
                  ($02) => {
                    set_class(div_38, 1, $02);
                    set_text(text_61, get(ar).invoiced ? "已开发票" : "未开发票");
                  },
                  [() => clsx(cn(fieldCls, "sm:col-span-2"))]
                );
                bind_checked(input_3, () => get(ar).invoiced, ($$value) => get(ar).invoiced = $$value);
                append($$anchor4, fragment_39);
              };
              var alternate_10 = ($$anchor4) => {
                var div_44 = root_36();
                template_effect(($02) => set_class(div_44, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
                append($$anchor4, div_44);
              };
              if_block(node_61, ($$render) => {
                if (!get(arEditing)) $$render(consequent_34);
                else $$render(alternate_10, -1);
              });
            }
            var div_45 = sibling(node_61, 2);
            var node_73 = child(div_45);
            Label(node_73, {
              for: "ar-title",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_67 = text("摘要");
                append($$anchor4, text_67);
              },
              $$slots: { default: true }
            });
            var node_74 = sibling(node_73, 2);
            Input(node_74, {
              id: "ar-title",
              placeholder: "如：XX 项目合同款 / 尾款",
              get value() {
                return get(ar).title;
              },
              set value($$value) {
                get(ar).title = $$value;
              }
            });
            reset(div_45);
            var div_46 = sibling(div_45, 2);
            var node_75 = child(div_46);
            Label(node_75, {
              for: "ar-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_68 = text("备注");
                append($$anchor4, text_68);
              },
              $$slots: { default: true }
            });
            var node_76 = sibling(node_75, 2);
            Input(node_76, {
              id: "ar-note",
              get value() {
                return get(ar).note;
              },
              set value($$value) {
                get(ar).note = $$value;
              }
            });
            reset(div_46);
            reset(div_34);
            var node_77 = sibling(div_34, 2);
            {
              var consequent_44 = ($$anchor4) => {
                var div_47 = root_46();
                var div_48 = child(div_47);
                var node_78 = sibling(child(div_48), 2);
                {
                  var consequent_37 = ($$anchor5) => {
                    var div_49 = root_37();
                    var span_8 = child(div_49);
                    var b_1 = sibling(child(span_8));
                    var text_69 = only_child(b_1, true);
                    reset(span_8);
                    var span_9 = sibling(span_8, 2);
                    var b_2 = sibling(child(span_9));
                    var text_70 = only_child(b_2, true);
                    reset(span_9);
                    var node_79 = sibling(span_9, 2);
                    {
                      var consequent_35 = ($$anchor6) => {
                        Badge($$anchor6, {
                          variant: "success",
                          dot: true,
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_71 = text("已开票");
                            append($$anchor7, text_71);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var consequent_36 = ($$anchor6) => {
                        Badge($$anchor6, {
                          variant: "warning",
                          dot: true,
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_72 = text("部分开票");
                            append($$anchor7, text_72);
                          },
                          $$slots: { default: true }
                        });
                      };
                      var alternate_11 = ($$anchor6) => {
                        Badge($$anchor6, {
                          variant: "secondary",
                          dot: true,
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_73 = text("未开票");
                            append($$anchor7, text_73);
                          },
                          $$slots: { default: true }
                        });
                      };
                      if_block(node_79, ($$render) => {
                        if (get(arInvRec).invoice_status === "full") $$render(consequent_35);
                        else if (get(arInvRec).invoice_status === "partial") $$render(consequent_36, 1);
                        else $$render(alternate_11, -1);
                      });
                    }
                    reset(div_49);
                    template_effect(
                      ($02, $1) => {
                        set_text(text_69, $02);
                        set_text(text_70, $1);
                      },
                      [
                        () => money(get(arInvRec).invoice_total),
                        () => money(get(arInvRec).invoice_remaining)
                      ]
                    );
                    append($$anchor5, div_49);
                  };
                  if_block(node_78, ($$render) => {
                    if (get(arInvRec)) $$render(consequent_37);
                  });
                }
                reset(div_48);
                var input_5 = sibling(div_48, 2);
                bind_this(input_5, ($$value) => set(arAttachInput, $$value), () => get(arAttachInput));
                var node_80 = sibling(input_5, 2);
                {
                  var consequent_38 = ($$anchor5) => {
                    var p_2 = root_38();
                    append($$anchor5, p_2);
                  };
                  var consequent_43 = ($$anchor5) => {
                    var fragment_45 = root_6();
                    var node_81 = first_child(fragment_45);
                    {
                      var consequent_40 = ($$anchor6) => {
                        var div_50 = root_42();
                        var table_3 = child(div_50);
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
                        each(tbody_3, 21, () => get(arInvRec).invoices, (x) => x.id, ($$anchor7, x) => {
                          var tr_7 = root_41();
                          var td_21 = child(tr_7);
                          var text_74 = only_child(td_21, true);
                          var td_22 = sibling(td_21);
                          var text_75 = only_child(td_22, true);
                          var td_23 = sibling(td_22);
                          var text_76 = only_child(td_23, true);
                          var td_24 = sibling(td_23);
                          var text_77 = only_child(td_24, true);
                          var td_25 = sibling(td_24);
                          var node_82 = child(td_25);
                          {
                            var consequent_39 = ($$anchor8) => {
                              var a_2 = root_39();
                              var text_78 = only_child(a_2, true);
                              template_effect(
                                ($02) => {
                                  set_attribute(a_2, "href", $02);
                                  set_text(text_78, get(x).file_name || "查看");
                                },
                                [() => fileUrl(get(x).file_id)]
                              );
                              append($$anchor8, a_2);
                            };
                            var alternate_12 = ($$anchor8) => {
                              var button_8 = root_40();
                              delegated("click", button_8, () => pickArAttach(get(x).id));
                              append($$anchor8, button_8);
                            };
                            if_block(node_82, ($$render) => {
                              if (get(x).file_id) $$render(consequent_39);
                              else $$render(alternate_12, -1);
                            });
                          }
                          reset(td_25);
                          var td_26 = sibling(td_25);
                          var button_9 = only_child(td_26);
                          reset(tr_7);
                          template_effect(
                            ($02, $1, $2, $3, $4) => {
                              set_class(td_21, 1, $02);
                              set_text(text_74, get(x).invoice_date);
                              set_class(td_22, 1, $1);
                              set_text(text_75, get(x).invoice_no || "—");
                              set_class(td_23, 1, clsx(tdCls));
                              set_text(text_76, get(x).invoice_type_label);
                              set_class(td_24, 1, $2);
                              set_text(text_77, $3);
                              set_class(td_25, 1, clsx(tdCls));
                              set_class(td_26, 1, $4);
                              set_class(button_9, 1, clsx(get(arInvRec).locked && !get(isAdmin) ? "cursor-not-allowed text-[12px] text-muted-foreground/50" : "text-[12px] text-destructive hover:underline"));
                              button_9.disabled = get(arInvRec).locked && !get(isAdmin);
                              set_attribute(button_9, "title", get(arInvRec).locked && !get(isAdmin) ? "已结清且已上传发票，仅管理员可删除" : void 0);
                            },
                            [
                              () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums")),
                              () => clsx(cn(tdCls, "font-mono text-[12px]")),
                              () => clsx(cn(tdRightCls, "font-semibold")),
                              () => money(get(x).amount),
                              () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                            ]
                          );
                          delegated("click", button_9, () => arDelInvoice(get(x)));
                          append($$anchor7, tr_7);
                        });
                        reset(tbody_3);
                        reset(table_3);
                        reset(div_50);
                        template_effect(() => {
                          set_class(table_3, 1, clsx(tableCls));
                          set_class(th_21, 1, clsx(thCls));
                          set_class(th_22, 1, clsx(thCls));
                          set_class(th_23, 1, clsx(thCls));
                          set_class(th_24, 1, clsx(thRightCls));
                          set_class(th_25, 1, clsx(thCls));
                          set_class(th_26, 1, clsx(thRightCls));
                        });
                        append($$anchor6, div_50);
                      };
                      var alternate_13 = ($$anchor6) => {
                        var p_3 = root_43();
                        append($$anchor6, p_3);
                      };
                      if_block(node_81, ($$render) => {
                        if (get(arInvRec).invoices && get(arInvRec).invoices.length) $$render(consequent_40);
                        else $$render(alternate_13, -1);
                      });
                    }
                    var node_83 = sibling(node_81, 2);
                    {
                      var consequent_42 = ($$anchor6) => {
                        var div_51 = root_44();
                        var div_52 = sibling(child(div_51), 2);
                        var div_53 = child(div_52);
                        set_class(div_53, 1, clsx(fieldCls));
                        var node_84 = child(div_53);
                        Label(node_84, {
                          for: "ar-iv-no",
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_79 = text("发票号");
                            append($$anchor7, text_79);
                          },
                          $$slots: { default: true }
                        });
                        var node_85 = sibling(node_84, 2);
                        Input(node_85, {
                          id: "ar-iv-no",
                          placeholder: "选填",
                          get value() {
                            return get(arInvForm).invoice_no;
                          },
                          set value($$value) {
                            get(arInvForm).invoice_no = $$value;
                          }
                        });
                        reset(div_53);
                        var div_54 = sibling(div_53, 2);
                        set_class(div_54, 1, clsx(fieldCls));
                        var node_86 = child(div_54);
                        Label(node_86, {
                          for: "ar-iv-type",
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_80 = text("发票类型");
                            append($$anchor7, text_80);
                          },
                          $$slots: { default: true }
                        });
                        var node_87 = sibling(node_86, 2);
                        Select(node_87, {
                          id: "ar-iv-type",
                          class: "w-full",
                          get value() {
                            return get(arInvForm).invoice_type;
                          },
                          set value($$value) {
                            get(arInvForm).invoice_type = $$value;
                          },
                          children: ($$anchor7, $$slotProps2) => {
                            var fragment_46 = comment();
                            var node_88 = first_child(fragment_46);
                            each(node_88, 17, () => INV_TYPES, ([k, l]) => k, ($$anchor8, $$item) => {
                              var $$array_1 = user_derived(() => to_array(get($$item), 2));
                              let k = () => get($$array_1)[0];
                              let l = () => get($$array_1)[1];
                              var option_15 = root_1();
                              var text_81 = only_child(option_15, true);
                              var option_15_value = {};
                              template_effect(() => {
                                set_text(text_81, l());
                                if (option_15_value !== (option_15_value = k())) {
                                  option_15.value = (option_15.__value = option_15_value) ?? "";
                                }
                              });
                              append($$anchor8, option_15);
                            });
                            append($$anchor7, fragment_46);
                          },
                          $$slots: { default: true }
                        });
                        reset(div_54);
                        var div_55 = sibling(div_54, 2);
                        set_class(div_55, 1, clsx(fieldCls));
                        var node_89 = child(div_55);
                        Label(node_89, {
                          for: "ar-iv-amount",
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_82 = text("开票金额");
                            append($$anchor7, text_82);
                          },
                          $$slots: { default: true }
                        });
                        var node_90 = sibling(node_89, 2);
                        Input(node_90, {
                          id: "ar-iv-amount",
                          type: "number",
                          min: "0",
                          step: "0.01",
                          get value() {
                            return get(arInvForm).amount;
                          },
                          set value($$value) {
                            get(arInvForm).amount = $$value;
                          }
                        });
                        reset(div_55);
                        var div_56 = sibling(div_55, 2);
                        set_class(div_56, 1, clsx(fieldCls));
                        var node_91 = child(div_56);
                        Label(node_91, {
                          for: "ar-iv-date",
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_83 = text("开票日期");
                            append($$anchor7, text_83);
                          },
                          $$slots: { default: true }
                        });
                        var node_92 = sibling(node_91, 2);
                        Input(node_92, {
                          id: "ar-iv-date",
                          type: "date",
                          get value() {
                            return get(arInvForm).invoice_date;
                          },
                          set value($$value) {
                            get(arInvForm).invoice_date = $$value;
                          }
                        });
                        reset(div_56);
                        var div_57 = sibling(div_56, 2);
                        set_class(div_57, 1, clsx(fieldCls));
                        var node_93 = child(div_57);
                        Label(node_93, {
                          for: "ar-iv-note",
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_84 = text("备注");
                            append($$anchor7, text_84);
                          },
                          $$slots: { default: true }
                        });
                        var node_94 = sibling(node_93, 2);
                        Input(node_94, {
                          id: "ar-iv-note",
                          placeholder: "选填",
                          get value() {
                            return get(arInvForm).note;
                          },
                          set value($$value) {
                            get(arInvForm).note = $$value;
                          }
                        });
                        reset(div_57);
                        reset(div_52);
                        var div_58 = sibling(div_52, 2);
                        var div_59 = child(div_58);
                        var node_95 = child(div_59);
                        Label(node_95, {
                          for: "ar-iv-file",
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var fragment_47 = root_32();
                            next();
                            append($$anchor7, fragment_47);
                          },
                          $$slots: { default: true }
                        });
                        var input_6 = sibling(node_95, 2);
                        var node_96 = sibling(input_6, 2);
                        {
                          var consequent_41 = ($$anchor7) => {
                            var p_4 = root_33();
                            var text_85 = only_child(p_4);
                            template_effect(() => set_text(text_85, `已选择：${get(arInlineFile).name ?? ""}`));
                            append($$anchor7, p_4);
                          };
                          if_block(node_96, ($$render) => {
                            if (get(arInlineFile)) $$render(consequent_41);
                          });
                        }
                        reset(div_59);
                        var node_97 = sibling(div_59, 2);
                        Button(node_97, {
                          size: "sm",
                          get disabled() {
                            return get(arInvSaving);
                          },
                          onclick: arAddInvoice,
                          children: ($$anchor7, $$slotProps2) => {
                            next();
                            var text_86 = text();
                            template_effect(() => set_text(text_86, get(arInvSaving) ? "登记中…" : "添加发票"));
                            append($$anchor7, text_86);
                          },
                          $$slots: { default: true }
                        });
                        reset(div_58);
                        reset(div_51);
                        template_effect(($02) => set_class(div_59, 1, $02), [() => clsx(cn(fieldCls, "min-w-[220px] flex-1"))]);
                        delegated("change", input_6, (e) => {
                          set(arInlineFile, e.currentTarget.files?.[0] || null, true);
                        });
                        append($$anchor6, div_51);
                      };
                      var alternate_14 = ($$anchor6) => {
                        var p_5 = root_45();
                        append($$anchor6, p_5);
                      };
                      if_block(node_83, ($$render) => {
                        if (get(arInvRec).invoice_remaining > 4e-3) $$render(consequent_42);
                        else $$render(alternate_14, -1);
                      });
                    }
                    append($$anchor5, fragment_45);
                  };
                  if_block(node_80, ($$render) => {
                    if (get(arInvLoading)) $$render(consequent_38);
                    else if (get(arInvRec)) $$render(consequent_43, 1);
                  });
                }
                reset(div_47);
                delegated("change", input_5, onArAttachPick);
                append($$anchor4, div_47);
              };
              if_block(node_77, ($$render) => {
                if (get(arEditing)) $$render(consequent_44);
              });
            }
            var node_98 = sibling(node_77, 2);
            {
              var consequent_45 = ($$anchor4) => {
                var p_6 = root_47();
                var text_87 = only_child(p_6);
                template_effect(($02) => set_text(text_87, `这张应收已经收到 ${$02 ?? ""}，金额不能改到比已收还少。`), [() => money(get(arEditing).received)]);
                append($$anchor4, p_6);
              };
              if_block(node_98, ($$render) => {
                if (get(arEditing) && get(arEditing).received) $$render(consequent_45);
              });
            }
            var node_99 = sibling(node_98, 2);
            {
              var consequent_46 = ($$anchor4) => {
                var p_7 = root_48();
                var text_88 = only_child(p_7);
                template_effect(() => set_text(text_88, `关联单据：${get(arEditing).doc_no ?? ""}`));
                append($$anchor4, p_7);
              };
              if_block(node_99, ($$render) => {
                if (get(arEditing) && get(arEditing).doc_no) $$render(consequent_46);
              });
            }
            template_effect(
              ($02, $1) => {
                set_class(div_45, 1, $02);
                set_class(div_46, 1, $1);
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
      if (get(arOpen)) $$render(consequent_47);
    });
  }
  var node_100 = sibling(node_50, 2);
  {
    var consequent_55 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            onclick: () => set(invOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_89 = text("关闭");
              append($$anchor4, text_89);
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
            var fragment_51 = root_57();
            var div_60 = first_child(fragment_51);
            var div_61 = child(div_60);
            var b_3 = sibling(child(div_61));
            var text_90 = only_child(b_3, true);
            reset(div_61);
            var div_62 = sibling(div_61, 2);
            var b_4 = sibling(child(div_62));
            var text_91 = only_child(b_4, true);
            reset(div_62);
            var div_63 = sibling(div_62, 2);
            var b_5 = sibling(child(div_63));
            var text_92 = only_child(b_5, true);
            reset(div_63);
            var div_64 = sibling(div_63, 2);
            var node_101 = sibling(child(div_64), 2);
            {
              var consequent_48 = ($$anchor4) => {
                Badge($$anchor4, {
                  variant: "success",
                  dot: true,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_93 = text("已开票");
                    append($$anchor5, text_93);
                  },
                  $$slots: { default: true }
                });
              };
              var consequent_49 = ($$anchor4) => {
                Badge($$anchor4, {
                  variant: "warning",
                  dot: true,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_94 = text("部分开票");
                    append($$anchor5, text_94);
                  },
                  $$slots: { default: true }
                });
              };
              var alternate_15 = ($$anchor4) => {
                Badge($$anchor4, {
                  variant: "secondary",
                  dot: true,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_95 = text("未开票");
                    append($$anchor5, text_95);
                  },
                  $$slots: { default: true }
                });
              };
              if_block(node_101, ($$render) => {
                if (get(invRec).invoice_status === "full") $$render(consequent_48);
                else if (get(invRec).invoice_status === "partial") $$render(consequent_49, 1);
                else $$render(alternate_15, -1);
              });
            }
            reset(div_64);
            reset(div_60);
            var node_102 = sibling(div_60, 2);
            {
              var consequent_50 = ($$anchor4) => {
                var p_8 = root_50();
                var text_96 = only_child(p_8);
                template_effect(() => set_text(text_96, `对应应收：${get(invRec).doc_no ? get(invRec).doc_no + " · " : ""}${(get(invRec).title || "—") ?? ""}`));
                append($$anchor4, p_8);
              };
              if_block(node_102, ($$render) => {
                if (get(invRec).title || get(invRec).doc_no) $$render(consequent_50);
              });
            }
            var input_7 = sibling(node_102, 2);
            bind_this(input_7, ($$value) => set(invAttachInput, $$value), () => get(invAttachInput));
            var node_103 = sibling(input_7, 2);
            {
              var consequent_52 = ($$anchor4) => {
                var div_65 = root_53();
                var table_4 = child(div_65);
                var thead_4 = child(table_4);
                var tr_8 = child(thead_4);
                var th_27 = child(tr_8);
                var th_28 = sibling(th_27);
                var th_29 = sibling(th_28);
                var th_30 = sibling(th_29);
                var th_31 = sibling(th_30);
                var th_32 = sibling(th_31);
                var th_33 = sibling(th_32);
                reset(tr_8);
                reset(thead_4);
                var tbody_4 = sibling(thead_4);
                each(tbody_4, 21, () => get(invRec).invoices, (x) => x.id, ($$anchor5, x) => {
                  var tr_9 = root_52();
                  var td_27 = child(tr_9);
                  var text_97 = only_child(td_27, true);
                  var td_28 = sibling(td_27);
                  var text_98 = only_child(td_28, true);
                  var td_29 = sibling(td_28);
                  var text_99 = only_child(td_29, true);
                  var td_30 = sibling(td_29);
                  var text_100 = only_child(td_30, true);
                  var td_31 = sibling(td_30);
                  var node_104 = child(td_31);
                  {
                    var consequent_51 = ($$anchor6) => {
                      var fragment_55 = root_51();
                      var a_3 = first_child(fragment_55);
                      var text_101 = only_child(a_3, true);
                      var a_4 = sibling(a_3, 2);
                      template_effect(
                        ($02, $1) => {
                          set_attribute(a_3, "href", $02);
                          set_attribute(a_3, "title", get(x).file_name);
                          set_text(text_101, get(x).file_name || "查看");
                          set_attribute(a_4, "href", $1);
                        },
                        [
                          () => fileUrl(get(x).file_id),
                          () => `/api/files/${get(x).file_id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`
                        ]
                      );
                      append($$anchor6, fragment_55);
                    };
                    var alternate_16 = ($$anchor6) => {
                      var button_10 = root_40();
                      delegated("click", button_10, () => pickInvAttach(get(x).id));
                      append($$anchor6, button_10);
                    };
                    if_block(node_104, ($$render) => {
                      if (get(x).file_id) $$render(consequent_51);
                      else $$render(alternate_16, -1);
                    });
                  }
                  reset(td_31);
                  var td_32 = sibling(td_31);
                  var text_102 = only_child(td_32, true);
                  var td_33 = sibling(td_32);
                  var button_11 = only_child(td_33);
                  reset(tr_9);
                  template_effect(
                    ($02, $1, $2, $3, $4, $5) => {
                      set_class(td_27, 1, $02);
                      set_text(text_97, get(x).invoice_date);
                      set_class(td_28, 1, $1);
                      set_text(text_98, get(x).invoice_no || "—");
                      set_class(td_29, 1, clsx(tdCls));
                      set_text(text_99, get(x).invoice_type_label);
                      set_class(td_30, 1, $2);
                      set_text(text_100, $3);
                      set_class(td_31, 1, clsx(tdCls));
                      set_class(td_32, 1, $4);
                      set_text(text_102, get(x).note || "—");
                      set_class(td_33, 1, $5);
                      set_class(button_11, 1, clsx(get(invRec).locked && !get(isAdmin) ? "cursor-not-allowed text-[12px] text-muted-foreground/50" : "text-[12px] text-destructive hover:underline"));
                      button_11.disabled = get(invRec).locked && !get(isAdmin);
                      set_attribute(button_11, "title", get(invRec).locked && !get(isAdmin) ? "已结清且已上传发票，仅管理员可删除" : void 0);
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
                  delegated("click", button_11, () => delInvoice(get(x)));
                  append($$anchor5, tr_9);
                });
                reset(tbody_4);
                reset(table_4);
                reset(div_65);
                template_effect(() => {
                  set_class(table_4, 1, clsx(tableCls));
                  set_class(th_27, 1, clsx(thCls));
                  set_class(th_28, 1, clsx(thCls));
                  set_class(th_29, 1, clsx(thCls));
                  set_class(th_30, 1, clsx(thRightCls));
                  set_class(th_31, 1, clsx(thCls));
                  set_class(th_32, 1, clsx(thCls));
                  set_class(th_33, 1, clsx(thRightCls));
                });
                append($$anchor4, div_65);
              };
              var alternate_17 = ($$anchor4) => {
                var p_9 = root_54();
                append($$anchor4, p_9);
              };
              if_block(node_103, ($$render) => {
                if (get(invRec).invoices && get(invRec).invoices.length) $$render(consequent_52);
                else $$render(alternate_17, -1);
              });
            }
            var node_105 = sibling(node_103, 2);
            {
              var consequent_54 = ($$anchor4) => {
                var div_66 = root_55();
                var div_67 = sibling(child(div_66), 2);
                var div_68 = child(div_67);
                set_class(div_68, 1, clsx(fieldCls));
                var node_106 = child(div_68);
                Label(node_106, {
                  for: "iv-no",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_103 = text("发票号");
                    append($$anchor5, text_103);
                  },
                  $$slots: { default: true }
                });
                var node_107 = sibling(node_106, 2);
                Input(node_107, {
                  id: "iv-no",
                  placeholder: "选填",
                  get value() {
                    return get(invForm).invoice_no;
                  },
                  set value($$value) {
                    get(invForm).invoice_no = $$value;
                  }
                });
                reset(div_68);
                var div_69 = sibling(div_68, 2);
                set_class(div_69, 1, clsx(fieldCls));
                var node_108 = child(div_69);
                Label(node_108, {
                  for: "iv-type",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_104 = text("发票类型");
                    append($$anchor5, text_104);
                  },
                  $$slots: { default: true }
                });
                var node_109 = sibling(node_108, 2);
                Select(node_109, {
                  id: "iv-type",
                  class: "w-full",
                  get value() {
                    return get(invForm).invoice_type;
                  },
                  set value($$value) {
                    get(invForm).invoice_type = $$value;
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    var fragment_56 = comment();
                    var node_110 = first_child(fragment_56);
                    each(node_110, 17, () => INV_TYPES, ([k, l]) => k, ($$anchor6, $$item) => {
                      var $$array_2 = user_derived(() => to_array(get($$item), 2));
                      let k = () => get($$array_2)[0];
                      let l = () => get($$array_2)[1];
                      var option_16 = root_1();
                      var text_105 = only_child(option_16, true);
                      var option_16_value = {};
                      template_effect(() => {
                        set_text(text_105, l());
                        if (option_16_value !== (option_16_value = k())) {
                          option_16.value = (option_16.__value = option_16_value) ?? "";
                        }
                      });
                      append($$anchor6, option_16);
                    });
                    append($$anchor5, fragment_56);
                  },
                  $$slots: { default: true }
                });
                reset(div_69);
                var div_70 = sibling(div_69, 2);
                set_class(div_70, 1, clsx(fieldCls));
                var node_111 = child(div_70);
                Label(node_111, {
                  for: "iv-amount",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_106 = text("开票金额");
                    append($$anchor5, text_106);
                  },
                  $$slots: { default: true }
                });
                var node_112 = sibling(node_111, 2);
                Input(node_112, {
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
                reset(div_70);
                var div_71 = sibling(div_70, 2);
                set_class(div_71, 1, clsx(fieldCls));
                var node_113 = child(div_71);
                Label(node_113, {
                  for: "iv-date",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_107 = text("开票日期");
                    append($$anchor5, text_107);
                  },
                  $$slots: { default: true }
                });
                var node_114 = sibling(node_113, 2);
                Input(node_114, {
                  id: "iv-date",
                  type: "date",
                  get value() {
                    return get(invForm).invoice_date;
                  },
                  set value($$value) {
                    get(invForm).invoice_date = $$value;
                  }
                });
                reset(div_71);
                var div_72 = sibling(div_71, 2);
                set_class(div_72, 1, clsx(fieldCls));
                var node_115 = child(div_72);
                Label(node_115, {
                  for: "iv-note",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_108 = text("备注");
                    append($$anchor5, text_108);
                  },
                  $$slots: { default: true }
                });
                var node_116 = sibling(node_115, 2);
                Input(node_116, {
                  id: "iv-note",
                  placeholder: "选填",
                  get value() {
                    return get(invForm).note;
                  },
                  set value($$value) {
                    get(invForm).note = $$value;
                  }
                });
                reset(div_72);
                reset(div_67);
                var div_73 = sibling(div_67, 2);
                var div_74 = child(div_73);
                var node_117 = child(div_74);
                Label(node_117, {
                  for: "iv-file",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var fragment_57 = root_32();
                    next();
                    append($$anchor5, fragment_57);
                  },
                  $$slots: { default: true }
                });
                var input_8 = sibling(node_117, 2);
                bind_this(input_8, ($$value) => set(invFileInput, $$value), () => get(invFileInput));
                var node_118 = sibling(input_8, 4);
                {
                  var consequent_53 = ($$anchor5) => {
                    var p_10 = root_33();
                    var text_109 = only_child(p_10);
                    template_effect(() => set_text(text_109, `已选择：${get(invFile).name ?? ""}`));
                    append($$anchor5, p_10);
                  };
                  if_block(node_118, ($$render) => {
                    if (get(invFile)) $$render(consequent_53);
                  });
                }
                reset(div_74);
                var node_119 = sibling(div_74, 2);
                Button(node_119, {
                  size: "sm",
                  get disabled() {
                    return get(invSaving);
                  },
                  onclick: addInvoice,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_110 = text();
                    template_effect(() => set_text(text_110, get(invSaving) ? "登记中…" : "添加发票"));
                    append($$anchor5, text_110);
                  },
                  $$slots: { default: true }
                });
                reset(div_73);
                reset(div_66);
                template_effect(($02) => set_class(div_74, 1, $02), [() => clsx(cn(fieldCls, "min-w-[220px] flex-1"))]);
                delegated("change", input_8, onInvFilePick);
                append($$anchor4, div_66);
              };
              var alternate_18 = ($$anchor4) => {
                var p_11 = root_56();
                append($$anchor4, p_11);
              };
              if_block(node_105, ($$render) => {
                if (get(invRec).invoice_remaining > 4e-3) $$render(consequent_54);
                else $$render(alternate_18, -1);
              });
            }
            template_effect(
              ($02, $1, $2) => {
                set_text(text_90, $02);
                set_text(text_91, $1);
                set_text(text_92, $2);
              },
              [
                () => money(get(invRec).amount),
                () => money(get(invRec).invoice_total),
                () => money(get(invRec).invoice_remaining)
              ]
            );
            delegated("change", input_7, onInvAttachPick);
            append($$anchor3, fragment_51);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_100, ($$render) => {
      if (get(invOpen) && get(invRec)) $$render(consequent_55);
    });
  }
  var node_120 = sibling(node_100, 2);
  {
    var consequent_58 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_60 = root_6();
          var node_121 = first_child(fragment_60);
          Button(node_121, {
            variant: "outline",
            onclick: () => set(bInvOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_111 = text("取消");
              append($$anchor4, text_111);
            },
            $$slots: { default: true }
          });
          var node_122 = sibling(node_121, 2);
          {
            let $02 = user_derived(() => get(bInvSaving) || !get(bInvRows).length);
            Button(node_122, {
              get disabled() {
                return get($02);
              },
              onclick: submitBatchInvoice,
              children: ($$anchor4, $$slotProps) => {
                next();
                var text_112 = text();
                template_effect(() => set_text(text_112, get(bInvSaving) ? "登记中…" : "确认开票"));
                append($$anchor4, text_112);
              },
              $$slots: { default: true }
            });
          }
          append($$anchor3, fragment_60);
        };
        let $0 = user_derived(() => `批量标为已开票（${get(bInvRows).length} 张）`);
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          wide: true,
          onclose: () => set(bInvOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_62 = root_62();
            var div_75 = sibling(first_child(fragment_62), 2);
            set_class(div_75, 1, clsx(fieldCls));
            var node_123 = child(div_75);
            Label(node_123, {
              for: "biv-date",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_113 = text("开票日期");
                append($$anchor4, text_113);
              },
              $$slots: { default: true }
            });
            var node_124 = sibling(node_123, 2);
            Input(node_124, {
              id: "biv-date",
              type: "date",
              get value() {
                return get(bInvDate);
              },
              set value($$value) {
                set(bInvDate, $$value, true);
              }
            });
            reset(div_75);
            var node_125 = sibling(div_75, 2);
            {
              var consequent_57 = ($$anchor4) => {
                var div_76 = root_60();
                var table_5 = child(div_76);
                var thead_5 = child(table_5);
                var tr_10 = child(thead_5);
                var th_34 = child(tr_10);
                var th_35 = sibling(th_34);
                var th_36 = sibling(th_35);
                var th_37 = sibling(th_36);
                reset(tr_10);
                reset(thead_5);
                var tbody_5 = sibling(thead_5);
                each(tbody_5, 21, () => get(bInvRows), (r) => r.id, ($$anchor5, r) => {
                  var tr_11 = root_59();
                  var td_34 = child(tr_11);
                  var text_114 = only_child(td_34, true);
                  var td_35 = sibling(td_34);
                  var text_115 = only_child(td_35, true);
                  var td_36 = sibling(td_35);
                  var text_116 = only_child(td_36, true);
                  var td_37 = sibling(td_36);
                  var input_9 = child(td_37);
                  var node_126 = sibling(input_9, 2);
                  {
                    var consequent_56 = ($$anchor6) => {
                      var span_10 = root_58();
                      var text_117 = only_child(span_10);
                      template_effect(($02) => set_text(text_117, `已选择：${$02 ?? ""}`), [() => get(bInvFiles)[String(get(r).id)]?.name]);
                      append($$anchor6, span_10);
                    };
                    var d_1 = user_derived(() => get(bInvFiles)[String(get(r).id)]);
                    if_block(node_126, ($$render) => {
                      if (get(d_1)) $$render(consequent_56);
                    });
                  }
                  reset(td_37);
                  reset(tr_11);
                  template_effect(
                    ($02, $1) => {
                      set_class(td_34, 1, clsx(tdCls));
                      set_text(text_114, get(r).customer_name || "—");
                      set_class(td_35, 1, $02);
                      set_text(text_115, get(r).title || "—");
                      set_class(td_36, 1, clsx(tdRightCls));
                      set_text(text_116, $1);
                      set_class(td_37, 1, clsx(tdCls));
                      set_attribute(input_9, "id", `biv-file-${get(r).id}`);
                    },
                    [
                      () => clsx(cn(tdCls, "text-foreground/85")),
                      () => money(get(r).invoice_remaining)
                    ]
                  );
                  delegated("change", input_9, (e) => {
                    const f = e.currentTarget.files?.[0] || null;
                    set(bInvFiles, { ...get(bInvFiles), [String(get(r).id)]: f }, true);
                  });
                  append($$anchor5, tr_11);
                });
                reset(tbody_5);
                reset(table_5);
                reset(div_76);
                template_effect(() => {
                  set_class(table_5, 1, clsx(tableCls));
                  set_class(th_34, 1, clsx(thCls));
                  set_class(th_35, 1, clsx(thCls));
                  set_class(th_36, 1, clsx(thRightCls));
                  set_class(th_37, 1, clsx(thCls));
                });
                append($$anchor4, div_76);
              };
              var alternate_19 = ($$anchor4) => {
                var p_12 = root_61();
                append($$anchor4, p_12);
              };
              if_block(node_125, ($$render) => {
                if (get(bInvRows).length) $$render(consequent_57);
                else $$render(alternate_19, -1);
              });
            }
            append($$anchor3, fragment_62);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_120, ($$render) => {
      if (get(bInvOpen)) $$render(consequent_58);
    });
  }
  var node_127 = sibling(node_120, 2);
  {
    var consequent_59 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_64 = root_6();
          var node_128 = first_child(fragment_64);
          Button(node_128, {
            variant: "outline",
            onclick: () => set(stOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_118 = text("取消");
              append($$anchor4, text_118);
            },
            $$slots: { default: true }
          });
          var node_129 = sibling(node_128, 2);
          Button(node_129, {
            onclick: printStatement,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_119 = text("生成并打开");
              append($$anchor4, text_119);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_64);
        };
        Dialog($$anchor2, {
          title: "客户对账单",
          onclose: () => set(stOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_65 = root_63();
            var div_77 = first_child(fragment_65);
            set_class(div_77, 1, clsx(fieldCls));
            var node_130 = child(div_77);
            Label(node_130, {
              for: "st-cust",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_120 = text("选择客户");
                append($$anchor4, text_120);
              },
              $$slots: { default: true }
            });
            var node_131 = sibling(node_130, 2);
            Select(node_131, {
              id: "st-cust",
              class: "w-full",
              get value() {
                return get(stCid);
              },
              set value($$value) {
                set(stCid, $$value, true);
              },
              children: ($$anchor4, $$slotProps2) => {
                var fragment_66 = comment();
                var node_132 = first_child(fragment_66);
                each(node_132, 17, custList, (c) => c.id, ($$anchor5, c) => {
                  var option_17 = root_1();
                  var text_121 = only_child(option_17, true);
                  var option_17_value = {};
                  template_effect(
                    ($0, $1) => {
                      set_text(text_121, $0);
                      if (option_17_value !== (option_17_value = $1)) {
                        option_17.value = (option_17.__value = option_17_value) ?? "";
                      }
                    },
                    [() => custDisp(get(c)), () => String(get(c).id)]
                  );
                  append($$anchor5, option_17);
                });
                append($$anchor4, fragment_66);
              },
              $$slots: { default: true }
            });
            reset(div_77);
            next(2);
            append($$anchor3, fragment_65);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_127, ($$render) => {
      if (get(stOpen)) $$render(consequent_59);
    });
  }
  var node_133 = sibling(node_127, 2);
  {
    var consequent_67 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_68 = root_6();
          var node_134 = first_child(fragment_68);
          Button(node_134, {
            variant: "outline",
            onclick: () => set(payOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_122 = text("取消");
              append($$anchor4, text_122);
            },
            $$slots: { default: true }
          });
          var node_135 = sibling(node_134, 2);
          Button(node_135, {
            get disabled() {
              return get(pmSaving);
            },
            onclick: savePay,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_123 = text();
              template_effect(() => set_text(text_123, get(pmSaving) ? "保存中…" : "保存回款"));
              append($$anchor4, text_123);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_68);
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
            var fragment_70 = root_74();
            var div_78 = first_child(fragment_70);
            var div_79 = child(div_78);
            set_class(div_79, 1, clsx(fieldCls));
            var node_136 = child(div_79);
            Label(node_136, {
              for: "pm-cust",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_71 = root_29();
                next();
                append($$anchor4, fragment_71);
              },
              $$slots: { default: true }
            });
            var node_137 = sibling(node_136, 2);
            {
              let $02 = user_derived(() => !!get(payEditing));
              Select(node_137, {
                id: "pm-cust",
                class: "w-full",
                get disabled() {
                  return get($02);
                },
                get value() {
                  return get(pm).customer_id;
                },
                onchange: onPayCustomer,
                children: ($$anchor4, $$slotProps2) => {
                  var fragment_72 = root_6();
                  var node_138 = first_child(fragment_72);
                  {
                    var consequent_60 = ($$anchor5) => {
                      var option_18 = root_30();
                      option_18.value = option_18.__value = "";
                      append($$anchor5, option_18);
                    };
                    if_block(node_138, ($$render) => {
                      if (!get(payEditing)) $$render(consequent_60);
                    });
                  }
                  var node_139 = sibling(node_138, 2);
                  each(node_139, 17, custList, (c) => c.id, ($$anchor5, c) => {
                    var option_19 = root_1();
                    var text_124 = only_child(option_19, true);
                    var option_19_value = {};
                    template_effect(
                      ($03, $1) => {
                        set_text(text_124, $03);
                        if (option_19_value !== (option_19_value = $1)) {
                          option_19.value = (option_19.__value = option_19_value) ?? "";
                        }
                      },
                      [() => custDisp(get(c)), () => String(get(c).id)]
                    );
                    append($$anchor5, option_19);
                  });
                  append($$anchor4, fragment_72);
                },
                $$slots: { default: true }
              });
            }
            reset(div_79);
            var div_80 = sibling(div_79, 2);
            set_class(div_80, 1, clsx(fieldCls));
            var node_140 = child(div_80);
            Label(node_140, {
              for: "pm-date",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_73 = root_64();
                next();
                append($$anchor4, fragment_73);
              },
              $$slots: { default: true }
            });
            var node_141 = sibling(node_140, 2);
            Input(node_141, {
              id: "pm-date",
              type: "date",
              get value() {
                return get(pm).pay_date;
              },
              set value($$value) {
                get(pm).pay_date = $$value;
              }
            });
            reset(div_80);
            var div_81 = sibling(div_80, 2);
            set_class(div_81, 1, clsx(fieldCls));
            var node_142 = child(div_81);
            Label(node_142, {
              for: "pm-amount",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_74 = root_65();
                next();
                append($$anchor4, fragment_74);
              },
              $$slots: { default: true }
            });
            var node_143 = sibling(node_142, 2);
            Input(node_143, {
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
            reset(div_81);
            var div_82 = sibling(div_81, 2);
            set_class(div_82, 1, clsx(fieldCls));
            var node_144 = child(div_82);
            Label(node_144, {
              for: "pm-method",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_125 = text("收款方式");
                append($$anchor4, text_125);
              },
              $$slots: { default: true }
            });
            var node_145 = sibling(node_144, 2);
            Select(node_145, {
              id: "pm-method",
              class: "w-full",
              get value() {
                return get(pm).method;
              },
              set value($$value) {
                get(pm).method = $$value;
              },
              children: ($$anchor4, $$slotProps2) => {
                var fragment_75 = comment();
                var node_146 = first_child(fragment_75);
                each(node_146, 17, () => METHODS, ([k, l]) => k, ($$anchor5, $$item) => {
                  var $$array_3 = user_derived(() => to_array(get($$item), 2));
                  let k = () => get($$array_3)[0];
                  let l = () => get($$array_3)[1];
                  var option_20 = root_1();
                  var text_126 = only_child(option_20, true);
                  var option_20_value = {};
                  template_effect(() => {
                    set_text(text_126, l());
                    if (option_20_value !== (option_20_value = k())) {
                      option_20.value = (option_20.__value = option_20_value) ?? "";
                    }
                  });
                  append($$anchor5, option_20);
                });
                append($$anchor4, fragment_75);
              },
              $$slots: { default: true }
            });
            reset(div_82);
            var div_83 = sibling(div_82, 2);
            set_class(div_83, 1, clsx(fieldCls));
            var node_147 = child(div_83);
            Label(node_147, {
              for: "pm-account",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_127 = text("收款账户");
                append($$anchor4, text_127);
              },
              $$slots: { default: true }
            });
            var node_148 = sibling(node_147, 2);
            Input(node_148, {
              id: "pm-account",
              placeholder: "如：农行 6228…（选填）",
              get value() {
                return get(pm).account;
              },
              set value($$value) {
                get(pm).account = $$value;
              }
            });
            reset(div_83);
            var div_84 = sibling(div_83, 2);
            set_class(div_84, 1, clsx(fieldCls));
            var node_149 = child(div_84);
            Label(node_149, {
              for: "pm-ref",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_128 = text("凭证号 / 流水号");
                append($$anchor4, text_128);
              },
              $$slots: { default: true }
            });
            var node_150 = sibling(node_149, 2);
            Input(node_150, {
              id: "pm-ref",
              placeholder: "选填",
              get value() {
                return get(pm).ref_no;
              },
              set value($$value) {
                get(pm).ref_no = $$value;
              }
            });
            reset(div_84);
            var div_85 = sibling(div_84, 2);
            var node_151 = child(div_85);
            Label(node_151, {
              for: "pm-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_129 = text("备注");
                append($$anchor4, text_129);
              },
              $$slots: { default: true }
            });
            var node_152 = sibling(node_151, 2);
            Input(node_152, {
              id: "pm-note",
              placeholder: "如：合同首付款、含承兑 5 万",
              get value() {
                return get(pm).note;
              },
              set value($$value) {
                get(pm).note = $$value;
              }
            });
            reset(div_85);
            reset(div_78);
            var div_86 = sibling(div_78, 2);
            var div_87 = child(div_86);
            var node_153 = sibling(child(div_87), 2);
            Segmented(node_153, {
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
            reset(div_87);
            var div_88 = sibling(div_87, 2);
            var node_154 = child(div_88);
            {
              var consequent_61 = ($$anchor4) => {
                var p_13 = root_66();
                append($$anchor4, p_13);
              };
              var consequent_63 = ($$anchor4) => {
                var fragment_76 = root_68();
                var node_155 = sibling(first_child(fragment_76), 2);
                {
                  var consequent_62 = ($$anchor5) => {
                    var p_14 = root_67();
                    var text_130 = only_child(p_14);
                    template_effect(($02) => set_text(text_130, `本次 ${$02 ?? ""} 将从最早到期的应收开始依次冲抵。`), [() => money(Number(get(pm).amount) || 0)]);
                    append($$anchor5, p_14);
                  };
                  var d_2 = user_derived(() => (Number(get(pm).amount) || 0) > 0);
                  if_block(node_155, ($$render) => {
                    if (get(d_2)) $$render(consequent_62);
                  });
                }
                append($$anchor4, fragment_76);
              };
              var consequent_64 = ($$anchor4) => {
                var p_15 = root_69();
                append($$anchor4, p_15);
              };
              var alternate_20 = ($$anchor4) => {
                var fragment_77 = root_73();
                var div_89 = first_child(fragment_77);
                var table_6 = child(div_89);
                var thead_6 = child(table_6);
                var tr_12 = child(thead_6);
                var th_38 = child(tr_12);
                var th_39 = sibling(th_38);
                var th_40 = sibling(th_39);
                var th_41 = sibling(th_40);
                var th_42 = sibling(th_41);
                reset(tr_12);
                reset(thead_6);
                var tbody_6 = sibling(thead_6);
                each(tbody_6, 21, () => get(allocRows), (r) => r.id, ($$anchor5, r) => {
                  var tr_13 = root_71();
                  var td_38 = child(tr_13);
                  var input_10 = child(td_38);
                  remove_input_defaults(input_10);
                  set_class(input_10, 1, clsx(cbCls));
                  reset(td_38);
                  var td_39 = sibling(td_38);
                  var text_131 = child(td_39);
                  var div_90 = sibling(text_131);
                  var text_132 = only_child(div_90, true);
                  reset(td_39);
                  var td_40 = sibling(td_39);
                  var text_133 = child(td_40);
                  var node_156 = sibling(text_133);
                  {
                    var consequent_65 = ($$anchor6) => {
                      var div_91 = root_70();
                      var text_134 = only_child(div_91);
                      template_effect(($02) => set_text(text_134, `已收 ${$02 ?? ""}`), [() => money(get(r).received)]);
                      append($$anchor6, div_91);
                    };
                    if_block(node_156, ($$render) => {
                      if (get(r).received) $$render(consequent_65);
                    });
                  }
                  reset(td_40);
                  var td_41 = sibling(td_40);
                  var text_135 = only_child(td_41, true);
                  var td_42 = sibling(td_41);
                  var node_157 = child(td_42);
                  {
                    let $02 = user_derived(() => get(picked)[String(get(r).id)] != null ? get(picked)[String(get(r).id)] : "");
                    Input(node_157, {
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
                  reset(td_42);
                  reset(tr_13);
                  template_effect(
                    ($02, $1, $2, $3, $4, $5) => {
                      set_class(td_38, 1, $02);
                      set_checked(input_10, $1);
                      set_class(td_39, 1, $2);
                      set_text(text_131, `${get(r).doc_no ? get(r).doc_no + " · " : ""}${(get(r).title || "应收") ?? ""} `);
                      set_text(text_132, get(r).due_date || "未约定回款日");
                      set_class(td_40, 1, clsx(tdRightCls));
                      set_text(text_133, `${$3 ?? ""} `);
                      set_class(td_41, 1, $4);
                      set_text(text_135, $5);
                      set_class(td_42, 1, clsx(tdRightCls));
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
                  delegated("change", input_10, (e) => togglePick(get(r), e.currentTarget.checked));
                  append($$anchor5, tr_13);
                });
                reset(tbody_6);
                reset(table_6);
                reset(div_89);
                var p_16 = sibling(div_89, 2);
                var b_6 = sibling(child(p_16));
                var text_136 = only_child(b_6, true);
                var text_137 = sibling(b_6);
                var node_158 = sibling(text_137);
                {
                  var consequent_66 = ($$anchor5) => {
                    var fragment_78 = root_72();
                    next();
                    append($$anchor5, fragment_78);
                  };
                  var d_3 = user_derived(() => allocTotal() > (Number(get(pm).amount) || 0) + 4e-3);
                  if_block(node_158, ($$render) => {
                    if (get(d_3)) $$render(consequent_66);
                  });
                }
                reset(p_16);
                template_effect(
                  ($02, $1, $2, $3) => {
                    set_class(table_6, 1, clsx(tableCls));
                    set_class(th_38, 1, $02);
                    set_class(th_39, 1, clsx(thCls));
                    set_class(th_40, 1, clsx(thRightCls));
                    set_class(th_41, 1, clsx(thRightCls));
                    set_class(th_42, 1, $1);
                    set_text(text_136, $2);
                    set_text(text_137, ` ·
              ${$3 ?? ""} `);
                  },
                  [
                    () => clsx(cn(thCls, "w-9")),
                    () => clsx(cn(thRightCls, "w-[130px]")),
                    () => money(allocTotal()),
                    () => get(diff) > 4e-3 ? `剩余 ${money(get(diff))} 记作预收` : "正好冲完"
                  ]
                );
                append($$anchor4, fragment_77);
              };
              if_block(node_154, ($$render) => {
                if (!get(customerIdNow)) $$render(consequent_61);
                else if (get(pmMode) === "auto") $$render(consequent_63, 1);
                else if (!get(allocRows).length) $$render(consequent_64, 2);
                else $$render(alternate_20, -1);
              });
            }
            reset(div_88);
            reset(div_86);
            template_effect(($02) => set_class(div_85, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
            append($$anchor3, fragment_70);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_133, ($$render) => {
      if (get(payOpen)) $$render(consequent_67);
    });
  }
  var node_159 = sibling(node_133, 2);
  {
    var consequent_70 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_80 = root_6();
          var node_160 = first_child(fragment_80);
          Button(node_160, {
            variant: "outline",
            onclick: () => set(impOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_138 = text();
              template_effect(() => set_text(text_138, get(cands).length ? "取消" : "知道了"));
              append($$anchor4, text_138);
            },
            $$slots: { default: true }
          });
          var node_161 = sibling(node_160, 2);
          {
            var consequent_68 = ($$anchor4) => {
              Button($$anchor4, {
                get disabled() {
                  return get(impSaving);
                },
                onclick: doImport,
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_139 = text();
                  template_effect(() => set_text(text_139, get(impSaving) ? "生成中…" : "生成应收"));
                  append($$anchor5, text_139);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_161, ($$render) => {
              if (get(cands).length) $$render(consequent_68);
            });
          }
          append($$anchor3, fragment_80);
        };
        Dialog($$anchor2, {
          title: "从合同 / 报价单生成应收",
          wide: true,
          onclose: () => set(impOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_84 = comment();
            var node_162 = first_child(fragment_84);
            {
              var consequent_69 = ($$anchor4) => {
                var fragment_85 = root_76();
                var div_92 = sibling(first_child(fragment_85), 2);
                var table_7 = child(div_92);
                var thead_7 = child(table_7);
                var tr_14 = child(thead_7);
                var th_43 = child(tr_14);
                var input_11 = child(th_43);
                remove_input_defaults(input_11);
                set_class(input_11, 1, clsx(cbCls));
                reset(th_43);
                var th_44 = sibling(th_43);
                var th_45 = sibling(th_44);
                var th_46 = sibling(th_45);
                var th_47 = sibling(th_46);
                var th_48 = sibling(th_47);
                reset(tr_14);
                reset(thead_7);
                var tbody_7 = sibling(thead_7);
                each(tbody_7, 21, () => get(cands), (d) => d.id, ($$anchor5, d) => {
                  var tr_15 = root_75();
                  var td_43 = child(tr_15);
                  var input_12 = child(td_43);
                  remove_input_defaults(input_12);
                  set_class(input_12, 1, clsx(cbCls));
                  reset(td_43);
                  var td_44 = sibling(td_43);
                  var text_140 = child(td_44);
                  var div_93 = sibling(text_140);
                  var text_141 = only_child(div_93, true);
                  reset(td_44);
                  var td_45 = sibling(td_44);
                  var text_142 = only_child(td_45);
                  var td_46 = sibling(td_45);
                  var text_143 = only_child(td_46, true);
                  var td_47 = sibling(td_46);
                  var text_144 = only_child(td_47, true);
                  var td_48 = sibling(td_47);
                  var text_145 = only_child(td_48, true);
                  reset(tr_15);
                  template_effect(
                    ($0, $1, $2, $3, $4, $5, $6, $7) => {
                      set_class(td_43, 1, $0);
                      set_checked(input_12, $1);
                      set_class(td_44, 1, $2);
                      set_text(text_140, `${get(d).doc_no ?? ""} `);
                      set_text(text_141, get(d).title || "");
                      set_class(td_45, 1, $3);
                      set_text(text_142, `${$4 ?? ""} · ${$5 ?? ""}`);
                      set_class(td_46, 1, clsx(tdCls));
                      set_text(text_143, get(d).customer_name || "—");
                      set_class(td_47, 1, clsx(tdRightCls));
                      set_text(text_144, $6);
                      set_class(td_48, 1, $7);
                      set_text(text_145, get(d).doc_date);
                    },
                    [
                      () => clsx(cn(tdCls, "text-center")),
                      () => !!get(impChecked)[String(get(d).id)],
                      () => clsx(cn(tdCls, "font-mono text-[12px]")),
                      () => clsx(cn(tdCls, "whitespace-nowrap text-[12px]")),
                      () => $$props.ctx.typeLabel(get(d).type),
                      () => $$props.ctx.statusLabel(get(d).type, get(d).status),
                      () => money(get(d).amount),
                      () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground"))
                    ]
                  );
                  delegated("change", input_12, (e) => {
                    set(
                      impChecked,
                      {
                        ...get(impChecked),
                        [String(get(d).id)]: e.currentTarget.checked
                      },
                      true
                    );
                  });
                  append($$anchor5, tr_15);
                });
                reset(tbody_7);
                reset(table_7);
                reset(div_92);
                template_effect(
                  ($0) => {
                    set_class(table_7, 1, clsx(tableCls));
                    set_class(th_43, 1, $0);
                    set_checked(input_11, get(allChecked));
                    set_class(th_44, 1, clsx(thCls));
                    set_class(th_45, 1, clsx(thCls));
                    set_class(th_46, 1, clsx(thCls));
                    set_class(th_47, 1, clsx(thRightCls));
                    set_class(th_48, 1, clsx(thCls));
                  },
                  [() => clsx(cn(thCls, "w-10 text-center"))]
                );
                delegated("change", input_11, toggleAll);
                append($$anchor4, fragment_85);
              };
              var alternate_21 = ($$anchor4) => {
                Empty($$anchor4, {
                  title: "没有可导入的单据",
                  desc: "销售合同要么还没到交货中 / 已完成，要么已经生成过应收；已确认的报价单如果已经生成销售合同，会统一走销售合同，不在这里重复列出。",
                  icon: true
                });
              };
              if_block(node_162, ($$render) => {
                if (get(cands).length) $$render(consequent_69);
                else $$render(alternate_21, -1);
              });
            }
            append($$anchor3, fragment_84);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_159, ($$render) => {
      if (get(impOpen)) $$render(consequent_70);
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
