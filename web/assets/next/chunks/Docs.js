/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, C as Card, b as append, c as pop, d as push, l as first_child, i as if_block, g as get, B as Button, v as html, t as template_effect, J as Input, e as set, D as comment, n as each, K as event, j as child, h as user_derived, m as sibling, f as from_html, w as next, H as text, q as set_text, o as only_child, r as reset, N as to_array, x as clsx, y as cn, z as set_class, F as delegated, S as set_selected, E as money, G as set_attribute, O as index, k as delegate } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { B as Badge } from "./badge.js";
import { S as Segmented } from "./segmented.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, d as tdRightCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
import { I as ICON } from "./icons.js";
var root = from_html(`<!>配置成本表`, 1);
var root_1 = from_html(`<!>报价单`, 1);
var root_2 = from_html(`<!>合同`, 1);
var root_3 = from_html(`<!>送货单`, 1);
var root_4 = from_html(`<!> <!> <!> <!>`, 1);
var root_5 = from_html(`<!> <!>`, 1);
var root_6 = from_html(`<!> `, 1);
var root_7 = from_html(`<option> </option>`);
var root_8 = from_html(`<option>全部客户</option> <!>`, 1);
var root_9 = from_html(`<option>全部状态</option> <!>`, 1);
var root_10 = from_html(`<option>我的单据</option> <option>全部成员</option> <!>`, 1);
var root_11 = from_html(`<!>筛选`, 1);
var root_12 = from_html(`<!>重置`, 1);
var root_13 = from_html(`<button type="button"> </button>`);
var root_14 = from_html(`<div class="p-4"><!></div>`);
var root_15 = from_html(`<tr class="bg-[#f5f9ff]"><td colspan="9" class="border-y border-[#dce7f7] px-3 py-2"><div class="flex flex-wrap items-center gap-2 text-[12px]"><span class="rounded-[5px] bg-primary/10 px-1.5 py-0.5 font-medium text-primary">关联单据</span> <b class="font-mono text-[12.5px] text-foreground"> </b> <!> <span class="text-foreground/70"> </span> <span class="ml-auto text-[11.5px] text-muted-foreground"> </span></div></td></tr>`);
var root_16 = from_html(`<button type="button" class="inline-flex max-w-[150px] items-center rounded-[5px] border border-border bg-secondary/50 px-1.5 py-0.5 text-[11px] text-foreground/80 transition-colors hover:border-primary/40 hover:text-primary"><span class="truncate"> </span></button>`);
var root_17 = from_html(`<span class="text-[11px] text-muted-foreground"> </span>`);
var root_18 = from_html(`<div class="flex flex-wrap items-center gap-1"><!> <!></div>`);
var root_19 = from_html(`<span class="text-[12px] text-muted-foreground">—</span>`);
var root_20 = from_html(`<tr title="单击查看详情，双击进入编辑"><td><span> </span></td><td> </td><td> </td><td> </td><td> </td><td><div class="flex flex-wrap items-center gap-1.5"><!> <!></div></td><td><!></td><td> </td><td> </td></tr>`);
var root_21 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>类型</th><th>编号</th><th>客户</th><th>关联</th><th>金额</th><th>状态</th><th>文件</th><th>日期</th><th>制单人</th></tr></thead><tbody></tbody></table></div>`);
var root_22 = from_html(`<div class="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3"><!> <div class="ml-auto flex flex-wrap items-center gap-2"><span class="text-[12px] text-muted-foreground tabular-nums"> </span> <!> <!> <!></div></div> <form class="border-b border-border px-4 pb-3 pt-3"><div class="flex flex-wrap items-center gap-2"><div class="relative min-w-[190px] flex-1"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!> <div class="flex items-center gap-1.5"><!> <span class="text-[12px] text-muted-foreground">至</span> <!></div> <!> <!> <!></div> <div class="mt-2.5 flex flex-wrap items-center gap-1.5"><!> <!> <span class="mx-1 h-4 w-px bg-border"></span> <span class="text-[12px] text-muted-foreground">日期快选</span> <!> <span class="ml-auto text-[11.5px] text-muted-foreground">导出会带上当前筛选条件</span></div></form> <!>`, 1);
var root_23 = from_html(`<div class="ui-v2"><!> <!></div>`);
function Docs($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const selfId = user_derived(() => String(get(me)?.id ?? ""));
  const type0 = untrack(() => $$props.params.get("type") || "");
  const status0 = untrack(() => $$props.params.get("status") || "");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const from0 = untrack(() => $$props.params.get("from") || "");
  const to0 = untrack(() => $$props.params.get("to") || "");
  const customerId0 = untrack(() => $$props.params.get("customer_id") || "");
  const quick0 = untrack(() => $$props.params.get("quick") || "");
  const ownerQ0 = untrack(() => $$props.ctx.state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  const page0 = untrack(() => Number($$props.params.get("page") || 1));
  const allMode = user_derived(() => ownerQ0 === "all");
  const owner = user_derived(() => get(isAdmin) ? get(allMode) ? "" : ownerQ0 || get(selfId) : "");
  const ownerParam = user_derived(() => get(isAdmin) ? get(allMode) ? "all" : get(owner) : "");
  const viewingOther = user_derived(() => !!get(owner) && get(owner) !== get(selfId));
  let kw = state(proxy(kw0));
  let quickSel = state(proxy(quick0));
  let statusSel = state(proxy(status0));
  let from = state(proxy(from0));
  let to = state(proxy(to0));
  let customerSel = state(proxy(customerId0));
  let ownerSel = state(proxy(ownerQ0 === "all" ? "all" : ownerQ0));
  let data = state(null);
  let error = state("");
  let loading = state(true);
  let exporting = state(false);
  const TYPE_ORDER = { quote: 0, contract: 1, delivery: 2 };
  const pages = user_derived(() => Math.max(1, get(data) && get(data).pages || Math.ceil((get(data) && get(data).total || 0) / (get(data) && get(data).page_size || 20))));
  const title = user_derived(() => !get(isAdmin) || get(allMode) ? "单据中心" : get(viewingOther) ? `${($$props.ctx.state.owners.find((o) => String(o.id) === get(owner)) || {}).display_name || "成员"}的单据` : "我的单据");
  const commonFilters = user_derived(() => {
    const o = {};
    if (get(ownerParam)) o.owner = get(ownerParam);
    if (kw0) o.q = kw0;
    if (status0) o.status = status0;
    if (from0) o.from = from0;
    if (to0) o.to = to0;
    if (customerId0) o.customer_id = customerId0;
    return o;
  });
  const statusOpts = user_derived(() => {
    const m = $$props.ctx.state.meta && $$props.ctx.state.meta.statuses || {};
    if (type0) return (m[type0] || []).map((s) => ({ key: s.key, label: s.label }));
    const all = Object.values(m).flat();
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    for (const s of all) {
      if (!s || seen.has(s.key)) continue;
      seen.add(s.key);
      out.push({ key: s.key, label: s.label });
    }
    return out;
  });
  const quickOpts = [
    ["", "普通筛选"],
    ["quote_no_contract", "报价未转合同"],
    ["contract_no_delivery", "合同未送货"],
    ["delivery_pending", "送货待接收"],
    ["delivery_received", "仓库处理中"]
  ];
  function tabHref(t) {
    const p = new URLSearchParams(get(commonFilters));
    if (t) p.set("type", t);
    return "#/docs?" + p.toString();
  }
  function switchHref() {
    const p = new URLSearchParams(get(commonFilters));
    p.set("owner", get(allMode) ? String(get(selfId)) : "all");
    if (type0) p.set("type", type0);
    return "#/docs?" + p.toString();
  }
  function pageHref(n) {
    const p = new URLSearchParams($$props.params.toString());
    p.set("page", String(n));
    return "#/docs?" + p.toString();
  }
  async function load() {
    set(loading, true);
    set(error, "");
    const p = new URLSearchParams();
    if (type0) p.set("type", type0);
    if (status0) p.set("status", status0);
    if (kw0) p.set("q", kw0);
    if (from0) p.set("from", from0);
    if (to0) p.set("to", to0);
    if (customerId0) p.set("customer_id", customerId0);
    if (quick0) p.set("quick", quick0);
    if (get(ownerParam)) p.set("owner", get(ownerParam));
    p.set("page", String(page0));
    try {
      set(data, await $$props.ctx.api("/documents?" + p.toString()), true);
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
  const groups = user_derived(() => {
    const items = get(data) && get(data).items || [];
    const map = /* @__PURE__ */ new Map();
    items.forEach((x) => {
      const k = String(x.root_id || x.id);
      if (!map.has(k)) map.set(k, []);
      map.get(k).push(x);
    });
    const out = [];
    for (const list of map.values()) {
      const byId = new Map(list.map((x) => [Number(x.id), x]));
      const kidsOf = (pid) => list.filter((x) => Number(x.parent_id) === pid).sort((a, b) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id));
      const ordered = [];
      const seen = /* @__PURE__ */ new Set();
      const walk = (x) => {
        if (seen.has(Number(x.id))) return;
        seen.add(Number(x.id));
        ordered.push(x);
        kidsOf(Number(x.id)).forEach(walk);
      };
      list.filter((x) => !byId.has(Number(x.parent_id))).sort((a, b) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id)).forEach(walk);
      list.filter((x) => !seen.has(Number(x.id))).sort((a, b) => (TYPE_ORDER[a.type] ?? 9) - (TYPE_ORDER[b.type] ?? 9) || Number(a.id) - Number(b.id)).forEach(walk);
      if (!list.some((x) => x.chain_size > 1)) {
        out.push({ chain: false, rows: [{ doc: ordered[0], relation: "" }] });
        continue;
      }
      const rootDoc = ordered.find((x) => x.type === "quote") || ordered[0];
      const chainTotal = rootDoc.chain_size || list.length;
      const countText = chainTotal > list.length ? `共 ${chainTotal} 张 · 本页 ${list.length}` : `共 ${chainTotal} 张`;
      const rootType = rootDoc.root_type || rootDoc.type;
      const pathText = rootType === "quote" ? "报价单 → 合同 → 送货单" : rootType === "contract" ? "合同 → 送货单" : "";
      out.push({
        chain: true,
        root: rootDoc,
        countText,
        pathText,
        rows: ordered.map((x) => {
          const parent = byId.get(Number(x.parent_id));
          return {
            doc: x,
            relation: parent ? `${$$props.ctx.typeLabel(parent.type)} → ${$$props.ctx.typeLabel(x.type)}` : "根单据"
          };
        })
      });
    }
    return out;
  });
  function whText(s) {
    return { pending: "待接收", received: "处理中", done: "已完成" }[s] || s;
  }
  function whVariant(s) {
    return s === "done" ? "success" : s === "received" ? "info" : "warning";
  }
  const timers = /* @__PURE__ */ new Map();
  function rowClick(e, x) {
    if (e.detail > 1) return;
    const old = timers.get(x.id);
    if (old) clearTimeout(old);
    timers.set(x.id, setTimeout(
      () => {
        timers.delete(x.id);
        $$props.ctx.nav("#/doc?id=" + x.id);
      },
      300
    ));
  }
  function rowDbl(e, x) {
    e.preventDefault();
    const t = timers.get(x.id);
    if (t) {
      clearTimeout(t);
      timers.delete(x.id);
    }
    $$props.ctx.nav("#/doc/edit?id=" + x.id);
  }
  user_effect(() => () => {
    timers.forEach((t) => clearTimeout(t));
    timers.clear();
  });
  function pad2(n) {
    return String(n).padStart(2, "0");
  }
  function ymd(d) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }
  function dateRange(key) {
    const now = /* @__PURE__ */ new Date();
    const shift = (days) => {
      const d = new Date(now);
      d.setDate(d.getDate() - days);
      return d;
    };
    switch (key) {
      case "thisMonth":
        return [
          ymd(new Date(now.getFullYear(), now.getMonth(), 1)),
          ymd(new Date(now.getFullYear(), now.getMonth() + 1, 0))
        ];
      case "lastMonth":
        return [
          ymd(new Date(now.getFullYear(), now.getMonth() - 1, 1)),
          ymd(new Date(now.getFullYear(), now.getMonth(), 0))
        ];
      case "last7":
        return [ymd(shift(6)), ymd(now)];
      case "last30":
        return [ymd(shift(29)), ymd(now)];
      case "last90":
        return [ymd(shift(89)), ymd(now)];
      default:
        return ["", ""];
    }
  }
  function applyChip(key) {
    const [f, t] = dateRange(key);
    set(from, f, true);
    set(to, t, true);
    submit();
  }
  function submit() {
    const p = new URLSearchParams();
    if (type0 && !get(quickSel)) p.set("type", type0);
    if (get(quickSel)) p.set("quick", get(quickSel));
    if (get(kw).trim()) p.set("q", get(kw).trim());
    if (get(statusSel)) p.set("status", get(statusSel));
    if (get(from)) p.set("from", get(from));
    if (get(to)) p.set("to", get(to));
    if (get(customerSel)) p.set("customer_id", get(customerSel));
    if (get(ownerSel) === "all") p.set("owner", "all");
    else if (get(ownerSel) && get(ownerSel) !== get(selfId)) p.set("owner", get(ownerSel));
    $$props.ctx.nav("#/docs" + (p.toString() ? "?" + p.toString() : ""));
  }
  async function exportCsv() {
    set(exporting, true);
    const qs = new URLSearchParams(String(location.hash.split("?")[1] || ""));
    qs.delete("page");
    qs.delete("page_size");
    try {
      const res = await fetch("/api/documents/export" + (qs.toString() ? "?" + qs.toString() : ""), {
        headers: $$props.ctx.state.token ? { Authorization: "Bearer " + $$props.ctx.state.token } : {}
      });
      if (!res.ok) throw new Error("导出失败 " + res.status);
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement("a");
      a.href = url;
      a.download = `单据清单-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5e3);
      $$props.ctx.toast("已按当前筛选导出 CSV");
    } catch (err) {
      $$props.ctx.toast(err.message || "导出失败", true);
    } finally {
      set(exporting, false);
    }
  }
  const typeTone = {
    quote: "bg-[#2f6fd0]/10 text-[#2f6fd0]",
    contract: "bg-primary/10 text-primary",
    delivery: "bg-success/12 text-success"
  };
  function statusVariant(type, status) {
    const s = String(status || "");
    if (/(cancel|void)/.test(s)) return "danger";
    if (/(signed|done|completed)/.test(s)) return "success";
    if (/(pending|delivering)/.test(s)) return "warning";
    return "secondary";
  }
  const tabValue = user_derived(() => type0 || "");
  var div = root_23();
  var node = child(div);
  {
    let $0 = user_derived(() => `共 ${get(data)?.total ?? 0} 张 · 编号全系统共用，遇到已占用号自动跳过 · 单击查看，双击编辑${get(isAdmin) && get(allMode) ? " · 当前显示所有成员的单据" : ""}${get(viewingOther) ? " · 正在查看成员单据，新建请先切回“我的单据”" : ""}`);
    Page_head(node, {
      get title() {
        return get(title);
      },
      get desc() {
        return get($0);
      },
      children: ($$anchor2, $$slotProps) => {
        var fragment = root_5();
        var node_1 = first_child(fragment);
        {
          var consequent = ($$anchor3) => {
            {
              let $02 = user_derived(switchHref);
              Button($$anchor3, {
                variant: "ghost",
                get href() {
                  return get($02);
                },
                children: ($$anchor4, $$slotProps2) => {
                  next();
                  var text$1 = text();
                  template_effect(() => set_text(text$1, get(allMode) ? "只看我的单据" : "显示所有成员单据"));
                  append($$anchor4, text$1);
                },
                $$slots: { default: true }
              });
            }
          };
          if_block(node_1, ($$render) => {
            if (get(isAdmin)) $$render(consequent);
          });
        }
        var node_2 = sibling(node_1, 2);
        {
          var consequent_1 = ($$anchor3) => {
            var fragment_3 = root_4();
            var node_3 = first_child(fragment_3);
            Button(node_3, {
              variant: "outline",
              href: "#/cost",
              children: ($$anchor4, $$slotProps2) => {
                var fragment_4 = root();
                var node_4 = first_child(fragment_4);
                html(node_4, () => ICON("calculator"));
                next();
                append($$anchor4, fragment_4);
              },
              $$slots: { default: true }
            });
            var node_5 = sibling(node_3, 2);
            Button(node_5, {
              variant: "outline",
              onclick: () => $$props.ctx.nav("#/doc/new?type=quote"),
              children: ($$anchor4, $$slotProps2) => {
                var fragment_5 = root_1();
                var node_6 = first_child(fragment_5);
                html(node_6, () => ICON("file-text"));
                next();
                append($$anchor4, fragment_5);
              },
              $$slots: { default: true }
            });
            var node_7 = sibling(node_5, 2);
            Button(node_7, {
              variant: "outline",
              onclick: () => $$props.ctx.nav("#/doc/new?type=contract"),
              children: ($$anchor4, $$slotProps2) => {
                var fragment_6 = root_2();
                var node_8 = first_child(fragment_6);
                html(node_8, () => ICON("file-done"));
                next();
                append($$anchor4, fragment_6);
              },
              $$slots: { default: true }
            });
            var node_9 = sibling(node_7, 2);
            Button(node_9, {
              onclick: () => $$props.ctx.nav("#/doc/new?type=delivery"),
              children: ($$anchor4, $$slotProps2) => {
                var fragment_7 = root_3();
                var node_10 = first_child(fragment_7);
                html(node_10, () => ICON("printer"));
                next();
                append($$anchor4, fragment_7);
              },
              $$slots: { default: true }
            });
            append($$anchor3, fragment_3);
          };
          if_block(node_2, ($$render) => {
            if (!get(viewingOther)) $$render(consequent_1);
          });
        }
        append($$anchor2, fragment);
      },
      $$slots: { default: true }
    });
  }
  var node_11 = sibling(node, 2);
  Card(node_11, {
    padded: false,
    children: ($$anchor2, $$slotProps) => {
      var fragment_8 = root_22();
      var div_1 = first_child(fragment_8);
      var node_12 = child(div_1);
      {
        let $0 = user_derived(() => [
          { value: "", label: "全部" },
          { value: "quote", label: $$props.ctx.typeLabel("quote") },
          { value: "contract", label: $$props.ctx.typeLabel("contract") },
          { value: "delivery", label: $$props.ctx.typeLabel("delivery") }
        ]);
        Segmented(node_12, {
          get value() {
            return get(tabValue);
          },
          get options() {
            return get($0);
          },
          onchange: (v) => $$props.ctx.nav(tabHref(v))
        });
      }
      var div_2 = sibling(node_12, 2);
      var span = child(div_2);
      var text_1 = only_child(span);
      var node_13 = sibling(span, 2);
      {
        var consequent_2 = ($$anchor3) => {
          {
            let $0 = user_derived(() => pageHref((get(data)?.page ?? 1) - 1));
            Button($$anchor3, {
              variant: "outline",
              size: "sm",
              get href() {
                return get($0);
              },
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_2 = text("上一页");
                append($$anchor4, text_2);
              },
              $$slots: { default: true }
            });
          }
        };
        if_block(node_13, ($$render) => {
          if ((get(data)?.page ?? 1) > 1) $$render(consequent_2);
        });
      }
      var node_14 = sibling(node_13, 2);
      {
        var consequent_3 = ($$anchor3) => {
          {
            let $0 = user_derived(() => pageHref((get(data)?.page ?? 1) + 1));
            Button($$anchor3, {
              variant: "outline",
              size: "sm",
              get href() {
                return get($0);
              },
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_3 = text("下一页");
                append($$anchor4, text_3);
              },
              $$slots: { default: true }
            });
          }
        };
        if_block(node_14, ($$render) => {
          if ((get(data)?.page ?? 1) < get(pages)) $$render(consequent_3);
        });
      }
      var node_15 = sibling(node_14, 2);
      Button(node_15, {
        variant: "outline",
        size: "sm",
        get disabled() {
          return get(exporting);
        },
        onclick: exportCsv,
        title: "按当前筛选条件导出，最多 2 万行",
        children: ($$anchor3, $$slotProps2) => {
          var fragment_11 = root_6();
          var node_16 = first_child(fragment_11);
          html(node_16, () => ICON("export"));
          var text_4 = sibling(node_16, 1, true);
          template_effect(() => set_text(text_4, get(exporting) ? "导出中…" : "导出 CSV"));
          append($$anchor3, fragment_11);
        },
        $$slots: { default: true }
      });
      reset(div_2);
      reset(div_1);
      var form = sibling(div_1, 2);
      var div_3 = child(form);
      var div_4 = child(div_3);
      var node_17 = sibling(child(div_4), 2);
      Input(node_17, {
        class: "pl-8",
        placeholder: "单号 / 客户 / 标题 / 附件文件名",
        get value() {
          return get(kw);
        },
        set value($$value) {
          set(kw, $$value, true);
        }
      });
      reset(div_4);
      var node_18 = sibling(div_4, 2);
      Select(node_18, {
        class: "w-[132px]",
        title: "快捷筛选",
        get value() {
          return get(quickSel);
        },
        set value($$value) {
          set(quickSel, $$value, true);
        },
        children: ($$anchor3, $$slotProps2) => {
          var fragment_12 = comment();
          var node_19 = first_child(fragment_12);
          each(node_19, 17, () => quickOpts, ([k, l]) => k, ($$anchor4, $$item) => {
            var $$array = user_derived(() => to_array(get($$item), 2));
            let k = () => get($$array)[0];
            let l = () => get($$array)[1];
            var option = root_7();
            var text_5 = only_child(option, true);
            var option_value = {};
            template_effect(() => {
              set_text(text_5, l());
              if (option_value !== (option_value = k())) {
                option.value = (option.__value = option_value) ?? "";
              }
            });
            append($$anchor4, option);
          });
          append($$anchor3, fragment_12);
        },
        $$slots: { default: true }
      });
      var div_5 = sibling(node_18, 2);
      var node_20 = child(div_5);
      Input(node_20, {
        class: "w-[136px]",
        type: "date",
        title: "开始日期",
        get value() {
          return get(from);
        },
        set value($$value) {
          set(from, $$value, true);
        }
      });
      var node_21 = sibling(node_20, 4);
      Input(node_21, {
        class: "w-[136px]",
        type: "date",
        title: "结束日期",
        get value() {
          return get(to);
        },
        set value($$value) {
          set(to, $$value, true);
        }
      });
      reset(div_5);
      var node_22 = sibling(div_5, 2);
      Select(node_22, {
        class: "w-[150px]",
        title: "按客户筛选",
        get value() {
          return get(customerSel);
        },
        set value($$value) {
          set(customerSel, $$value, true);
        },
        children: ($$anchor3, $$slotProps2) => {
          var fragment_13 = root_8();
          var option_1 = first_child(fragment_13);
          option_1.value = option_1.__value = "";
          var node_23 = sibling(option_1, 2);
          each(node_23, 17, () => $$props.ctx.state.customers, (c) => c.id, ($$anchor4, c) => {
            var option_2 = root_7();
            var text_6 = only_child(option_2, true);
            var option_2_value = {};
            template_effect(
              ($0) => {
                set_text(text_6, get(c).name);
                if (option_2_value !== (option_2_value = $0)) {
                  option_2.value = (option_2.__value = option_2_value) ?? "";
                }
              },
              [() => String(get(c).id)]
            );
            append($$anchor4, option_2);
          });
          append($$anchor3, fragment_13);
        },
        $$slots: { default: true }
      });
      var node_24 = sibling(node_22, 2);
      Select(node_24, {
        class: "w-[124px]",
        get value() {
          return get(statusSel);
        },
        set value($$value) {
          set(statusSel, $$value, true);
        },
        children: ($$anchor3, $$slotProps2) => {
          var fragment_14 = root_9();
          var option_3 = first_child(fragment_14);
          option_3.value = option_3.__value = "";
          var node_25 = sibling(option_3, 2);
          each(node_25, 17, () => get(statusOpts), (s) => s.key, ($$anchor4, s) => {
            var option_4 = root_7();
            var text_7 = only_child(option_4, true);
            var option_4_value = {};
            template_effect(() => {
              set_text(text_7, get(s).label);
              if (option_4_value !== (option_4_value = get(s).key)) {
                option_4.value = (option_4.__value = option_4_value) ?? "";
              }
            });
            append($$anchor4, option_4);
          });
          append($$anchor3, fragment_14);
        },
        $$slots: { default: true }
      });
      var node_26 = sibling(node_24, 2);
      {
        var consequent_4 = ($$anchor3) => {
          Select($$anchor3, {
            class: "w-[140px]",
            get value() {
              return get(ownerSel);
            },
            set value($$value) {
              set(ownerSel, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_16 = root_10();
              var option_5 = first_child(fragment_16);
              option_5.value = option_5.__value = "";
              var option_6 = sibling(option_5, 2);
              option_6.value = option_6.__value = "all";
              var node_27 = sibling(option_6, 2);
              each(node_27, 17, () => $$props.ctx.state.owners.filter((o) => String(o.id) !== get(selfId)), (o) => o.id, ($$anchor5, o) => {
                var option_7 = root_7();
                var text_8 = only_child(option_7);
                var option_7_value = {};
                template_effect(
                  ($0) => {
                    set_text(text_8, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                    if (option_7_value !== (option_7_value = $0)) {
                      option_7.value = (option_7.__value = option_7_value) ?? "";
                    }
                  },
                  [() => String(get(o).id)]
                );
                append($$anchor5, option_7);
              });
              template_effect(($0) => set_selected(option_5, $0), [
                () => !get(allMode) && String(get(owner)) === get(selfId)
              ]);
              append($$anchor4, fragment_16);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_26, ($$render) => {
          if (get(isAdmin)) $$render(consequent_4);
        });
      }
      reset(div_3);
      var div_6 = sibling(div_3, 2);
      var node_28 = child(div_6);
      Button(node_28, {
        type: "submit",
        size: "sm",
        children: ($$anchor3, $$slotProps2) => {
          var fragment_17 = root_11();
          var node_29 = first_child(fragment_17);
          html(node_29, () => ICON("filter"));
          next();
          append($$anchor3, fragment_17);
        },
        $$slots: { default: true }
      });
      var node_30 = sibling(node_28, 2);
      Button(node_30, {
        variant: "ghost",
        size: "sm",
        href: "#/docs",
        children: ($$anchor3, $$slotProps2) => {
          var fragment_18 = root_12();
          var node_31 = first_child(fragment_18);
          html(node_31, () => ICON("reload"));
          next();
          append($$anchor3, fragment_18);
        },
        $$slots: { default: true }
      });
      var node_32 = sibling(node_30, 6);
      each(
        node_32,
        16,
        () => [
          ["thisMonth", "本月"],
          ["lastMonth", "上月"],
          ["last7", "近 7 天"],
          ["last30", "近 30 天"],
          ["last90", "近 90 天"],
          ["clear", "不限日期"]
        ],
        ([k, l]) => k,
        ($$anchor3, $$item) => {
          var $$array_1 = user_derived(() => to_array($$item, 2));
          let k = () => get($$array_1)[0];
          let l = () => get($$array_1)[1];
          var button = root_13();
          var text_9 = only_child(button, true);
          template_effect(
            ($0) => {
              set_class(button, 1, $0);
              set_text(text_9, l());
            },
            [
              () => clsx(cn("h-6 rounded-full border px-2.5 text-[11.5px] transition-colors", dateRange(k())[0] && dateRange(k())[0] === from0 && dateRange(k())[1] === to0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground/70 hover:border-border hover:bg-muted"))
            ]
          );
          delegated("click", button, () => applyChip(k()));
          append($$anchor3, button);
        }
      );
      next(2);
      reset(div_6);
      reset(form);
      var node_33 = sibling(form, 2);
      {
        var consequent_5 = ($$anchor3) => {
          var div_7 = root_14();
          var node_34 = child(div_7);
          Empty(node_34, {
            title: "加载失败",
            get desc() {
              return get(error);
            },
            icon: true
          });
          reset(div_7);
          append($$anchor3, div_7);
        };
        var consequent_6 = ($$anchor3) => {
          var div_8 = root_14();
          var node_35 = child(div_8);
          Empty(node_35, { title: "正在加载单据…" });
          reset(div_8);
          append($$anchor3, div_8);
        };
        var consequent_7 = ($$anchor3) => {
          var div_9 = root_14();
          var node_36 = child(div_9);
          {
            let $0 = user_derived(() => get(viewingOther) ? "该成员还没有单据" : get(allMode) ? "所有成员都还没有单据" : "点右上角新建，或从旧系统导入备份");
            Empty(node_36, {
              title: "暂无单据",
              get desc() {
                return get($0);
              },
              icon: true
            });
          }
          reset(div_9);
          append($$anchor3, div_9);
        };
        var alternate_1 = ($$anchor3) => {
          var div_10 = root_21();
          var table = child(div_10);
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
          each(tbody, 21, () => get(groups), index, ($$anchor4, g) => {
            var fragment_19 = root_5();
            var node_37 = first_child(fragment_19);
            {
              var consequent_8 = ($$anchor5) => {
                var tr_1 = root_15();
                var td = child(tr_1);
                var div_11 = child(td);
                var b_1 = sibling(child(div_11), 2);
                var text_10 = only_child(b_1, true);
                var node_38 = sibling(b_1, 2);
                Badge(node_38, {
                  variant: "secondary",
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_11 = text();
                    template_effect(() => set_text(text_11, get(g).countText));
                    append($$anchor6, text_11);
                  },
                  $$slots: { default: true }
                });
                var span_1 = sibling(node_38, 2);
                var text_12 = only_child(span_1, true);
                var span_2 = sibling(span_1, 2);
                var text_13 = only_child(span_2, true);
                reset(div_11);
                reset(td);
                reset(tr_1);
                template_effect(() => {
                  set_text(text_10, get(g).root.root_doc_no || get(g).root.doc_no);
                  set_text(text_12, get(g).root.customer_name || "");
                  set_text(text_13, get(g).pathText);
                });
                append($$anchor5, tr_1);
              };
              if_block(node_37, ($$render) => {
                if (get(g).chain) $$render(consequent_8);
              });
            }
            var node_39 = sibling(node_37, 2);
            each(node_39, 17, () => get(g).rows, (r) => r.doc.id, ($$anchor5, r) => {
              var tr_2 = root_20();
              var td_1 = child(tr_2);
              var span_3 = child(td_1);
              var text_14 = only_child(span_3, true);
              reset(td_1);
              var td_2 = sibling(td_1);
              var text_15 = only_child(td_2, true);
              var td_3 = sibling(td_2);
              var text_16 = only_child(td_3, true);
              var td_4 = sibling(td_3);
              var text_17 = only_child(td_4, true);
              var td_5 = sibling(td_4);
              var text_18 = only_child(td_5, true);
              var td_6 = sibling(td_5);
              var div_12 = child(td_6);
              var node_40 = child(div_12);
              {
                let $0 = user_derived(() => statusVariant(get(r).doc.type, get(r).doc.status));
                Badge(node_40, {
                  get variant() {
                    return get($0);
                  },
                  dot: true,
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_19 = text();
                    template_effect(($02) => set_text(text_19, $02), [
                      () => $$props.ctx.statusLabel(get(r).doc.type, get(r).doc.status)
                    ]);
                    append($$anchor6, text_19);
                  },
                  $$slots: { default: true }
                });
              }
              var node_41 = sibling(node_40, 2);
              {
                var consequent_9 = ($$anchor6) => {
                  {
                    let $0 = user_derived(() => whVariant(get(r).doc.warehouse_status));
                    Badge($$anchor6, {
                      get variant() {
                        return get($0);
                      },
                      dot: true,
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_20 = text();
                        template_effect(($02) => set_text(text_20, `仓 ${$02 ?? ""}`), [() => whText(get(r).doc.warehouse_status)]);
                        append($$anchor7, text_20);
                      },
                      $$slots: { default: true }
                    });
                  }
                };
                if_block(node_41, ($$render) => {
                  if (get(r).doc.type === "delivery" && get(r).doc.warehouse_status && get(r).doc.warehouse_status !== "none") $$render(consequent_9);
                });
              }
              reset(div_12);
              reset(td_6);
              var td_7 = sibling(td_6);
              var node_42 = child(td_7);
              {
                var consequent_11 = ($$anchor6) => {
                  var div_13 = root_18();
                  var node_43 = child(div_13);
                  each(node_43, 17, () => get(r).doc.files.slice(0, 3), (f) => f.id, ($$anchor7, f) => {
                    var button_1 = root_16();
                    var span_4 = child(button_1);
                    var text_21 = only_child(span_4, true);
                    reset(button_1);
                    template_effect(() => {
                      set_attribute(button_1, "title", `点击预览：${get(f).name}`);
                      set_text(text_21, get(f).name);
                    });
                    delegated("click", button_1, (e) => {
                      e.stopPropagation();
                      $$props.ctx.previewFile(get(f));
                    });
                    delegated("dblclick", button_1, (e) => e.stopPropagation());
                    append($$anchor7, button_1);
                  });
                  var node_44 = sibling(node_43, 2);
                  {
                    var consequent_10 = ($$anchor7) => {
                      var span_5 = root_17();
                      var text_22 = only_child(span_5);
                      template_effect(
                        ($0) => {
                          set_attribute(span_5, "title", $0);
                          set_text(text_22, `+${get(r).doc.files.length - 3}`);
                        },
                        [
                          () => get(r).doc.files.slice(3).map((x) => x.name).join("、")
                        ]
                      );
                      append($$anchor7, span_5);
                    };
                    if_block(node_44, ($$render) => {
                      if (get(r).doc.files.length > 3) $$render(consequent_10);
                    });
                  }
                  reset(div_13);
                  append($$anchor6, div_13);
                };
                var alternate = ($$anchor6) => {
                  var span_6 = root_19();
                  append($$anchor6, span_6);
                };
                if_block(node_42, ($$render) => {
                  if (get(r).doc.files?.length) $$render(consequent_11);
                  else $$render(alternate, -1);
                });
              }
              reset(td_7);
              var td_8 = sibling(td_7);
              var text_23 = only_child(td_8, true);
              var td_9 = sibling(td_8);
              var text_24 = only_child(td_9, true);
              reset(tr_2);
              template_effect(
                ($0, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10) => {
                  set_class(tr_2, 1, $0);
                  set_class(td_1, 1, $1);
                  set_class(span_3, 1, $2);
                  set_text(text_14, $3);
                  set_class(td_2, 1, $4);
                  set_text(text_15, get(r).doc.doc_no);
                  set_class(td_3, 1, clsx(tdCls));
                  set_text(text_16, get(r).doc.customer_name || "—");
                  set_class(td_4, 1, $5);
                  set_text(text_17, get(r).relation || "—");
                  set_class(td_5, 1, $6);
                  set_text(text_18, $7);
                  set_class(td_6, 1, clsx(tdCls));
                  set_class(td_7, 1, $8);
                  set_class(td_8, 1, $9);
                  set_text(text_23, get(r).doc.doc_date);
                  set_class(td_9, 1, $10);
                  set_text(text_24, get(r).doc.owner_name || get(r).doc.owner_username || "");
                },
                [
                  () => clsx(cn("cursor-pointer transition-colors hover:bg-accent/60", get(g).chain && "bg-[#fcfdff]")),
                  () => clsx(cn(tdCls, get(g).chain && "border-l-[3px] border-l-primary/20 pl-3.5")),
                  () => clsx(cn("inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", typeTone[get(r).doc.type] || "bg-muted text-muted-foreground")),
                  () => $$props.ctx.typeLabel(get(r).doc.type),
                  () => clsx(cn(tdCls, "whitespace-nowrap font-mono text-[12px] text-foreground/70")),
                  () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] text-muted-foreground")),
                  () => clsx(cn(tdRightCls, "whitespace-nowrap")),
                  () => money(get(r).doc.amount),
                  () => clsx(cn(tdCls, "max-w-[200px]")),
                  () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] text-muted-foreground")),
                  () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] text-muted-foreground"))
                ]
              );
              delegated("click", tr_2, (e) => rowClick(e, get(r).doc));
              delegated("dblclick", tr_2, (e) => rowDbl(e, get(r).doc));
              append($$anchor5, tr_2);
            });
            append($$anchor4, fragment_19);
          });
          reset(tbody);
          reset(table);
          reset(div_10);
          template_effect(() => {
            set_class(table, 1, clsx(tableCls));
            set_class(th, 1, clsx(thCls));
            set_class(th_1, 1, clsx(thCls));
            set_class(th_2, 1, clsx(thCls));
            set_class(th_3, 1, clsx(thCls));
            set_class(th_4, 1, clsx(thRightCls));
            set_class(th_5, 1, clsx(thCls));
            set_class(th_6, 1, clsx(thCls));
            set_class(th_7, 1, clsx(thCls));
            set_class(th_8, 1, clsx(thCls));
          });
          append($$anchor3, div_10);
        };
        if_block(node_33, ($$render) => {
          if (get(error)) $$render(consequent_5);
          else if (get(loading) && !get(data)) $$render(consequent_6, 1);
          else if (!get(groups).length) $$render(consequent_7, 2);
          else $$render(alternate_1, -1);
        });
      }
      template_effect(() => set_text(text_1, `第 ${get(data)?.page ?? 1 ?? ""} / ${get(pages) ?? ""} 页 · 共 ${get(data)?.total ?? 0 ?? ""} 张`));
      event("submit", form, (e) => {
        e.preventDefault();
        submit();
      });
      append($$anchor2, fragment_8);
    },
    $$slots: { default: true }
  });
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click", "dblclick"]);
export {
  Docs as default
};
