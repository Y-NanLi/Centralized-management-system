/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, b as set, f as from_html } from "./disclose-version.js";
import { u as untrack, g as get, a as user_effect, f as first_child, t as template_effect, i as delegated, j as event, p as pop, b as push, e as child, s as sibling, c as user_derived, h as set_text, o as only_child, d as delegate, k as to_array } from "./mount.js";
import { e as each, i as index } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value, a as set_selected } from "./select.js";
import { P as PageHead } from "./PageHead.js";
var root = from_html(`<a class="btn ghost"> </a>`);
var root_1 = from_html(`<a class="btn" href="#/cost">配置成本表</a> <button class="btn">+ 报价单</button> <button class="btn">+ 合同</button> <button class="btn primary">+ 送货单</button>`, 1);
var root_2 = from_html(`<!> <!>`, 1);
var root_3 = from_html(`<a style="border:0;padding:5px 12px"> </a>`);
var root_4 = from_html(`<a class="btn sm">上一页</a>`);
var root_5 = from_html(`<a class="btn sm">下一页</a>`);
var root_6 = from_html(`<option> </option>`);
var root_7 = from_html(`<select class="input" name="owner"><option>我的单据</option><option>全部成员</option><!></select>`);
var root_8 = from_html(`<button type="button"> </button>`);
var root_9 = from_html(`<div class="empty"><b>加载失败</b> </div>`);
var root_10 = from_html(`<div class="empty" style="padding:24px">正在加载单据…</div>`);
var root_11 = from_html(`<tr class="chain-group"><td colspan="8"><div class="chain-group-head"><span class="cg-label">关联单据</span> <b> </b> <span class="badge"> </span> <span class="cg-cust"> </span> <span class="cg-path"> </span></div></td></tr>`);
var root_12 = from_html(`<div style="margin-top:3px"><span> </span></div>`);
var root_13 = from_html(`<tr title="单击查看详情，双击进入编辑"><td><span> </span></td><td class="mono"> </td><td> </td><td class="tiny"> </td><td class="right nowrap"> </td><td><span> </span> <!></td><td class="tiny nowrap"> </td><td class="tiny nowrap"> </td></tr>`);
var root_14 = from_html(`<tr><td colspan="8"><div class="empty"><b>暂无单据</b> </div></td></tr>`);
var root_15 = from_html(`<table class="tb"><thead><tr><th>类型</th><th>编号</th><th>客户</th><th>关联</th><th class="right">金额</th><th>状态</th><th>日期</th><th>制单人</th></tr></thead><tbody></tbody></table>`);
var root_16 = from_html(`<!> <div class="card"><div class="doc-top"><div class="doc-tabs"></div> <div class="doc-pager"><span class="tiny"> </span> <!> <!> <button class="btn sm" type="button" title="按当前筛选条件导出，最多 2 万行"> </button></div></div> <form id="fDoc" class="doc-filter"><div class="df-line"><div class="search"><input class="input" placeholder="单号 / 客户 / 标题"/></div> <select class="input" name="quick" title="快捷筛选"></select> <div class="df-dates"><div><input class="input" type="date" title="开始日期"/> <span class="df-ph">开始日期</span></div> <span class="df-tilde">至</span> <div><input class="input" type="date" title="结束日期"/> <span class="df-ph">结束日期</span></div></div> <select class="input" name="customer_id" title="按客户筛选"><option>全部客户</option><!></select> <select class="input" name="status"><option>全部状态</option><!></select> <!></div> <div class="df-chips"><button class="btn">筛选</button> <a class="btn ghost sm" href="#/docs">重置</a> <span class="df-sep"></span> <span class="tiny">日期快选</span> <!> <span class="spacer"></span> <span class="tiny df-hint">导出会带上当前筛选条件</span></div></form> <!></div>`, 1);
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
  let ownerSel = state(proxy(get(allMode) ? "all" : ownerQ0));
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
  function whCls(s) {
    return s === "done" ? "accepted" : s === "received" ? "sent" : "draft";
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
  var fragment = root_16();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = root_2();
      var node_1 = first_child(fragment_1);
      {
        var consequent = ($$anchor3) => {
          var a_1 = root();
          var text = only_child(a_1, true);
          template_effect(
            ($02) => {
              set_attribute(a_1, "href", $02);
              set_text(text, get(allMode) ? "只看我的单据" : "显示所有成员单据");
            },
            [() => switchHref()]
          );
          append($$anchor3, a_1);
        };
        if_block(node_1, ($$render) => {
          if (get(isAdmin)) $$render(consequent);
        });
      }
      var node_2 = sibling(node_1, 2);
      {
        var consequent_1 = ($$anchor3) => {
          var fragment_2 = root_1();
          var button = sibling(first_child(fragment_2), 2);
          var button_1 = sibling(button, 2);
          var button_2 = sibling(button_1, 2);
          delegated("click", button, () => $$props.ctx.nav("#/doc/new?type=quote"));
          delegated("click", button_1, () => $$props.ctx.nav("#/doc/new?type=contract"));
          delegated("click", button_2, () => $$props.ctx.nav("#/doc/new?type=delivery"));
          append($$anchor3, fragment_2);
        };
        if_block(node_2, ($$render) => {
          if (!get(viewingOther)) $$render(consequent_1);
        });
      }
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => `共 ${get(data)?.total ?? 0} 张 · 编号全系统共用，遇到已占用号自动跳过 · 单击查看，双击编辑${get(isAdmin) && get(allMode) ? " · 当前显示所有成员的单据" : ""}${get(viewingOther) ? " · 正在查看成员单据，新建请先切回“我的单据”" : ""}`);
    PageHead(node, {
      get title() {
        return get(title);
      },
      get desc() {
        return get($0);
      },
      actions,
      $$slots: { actions: true }
    });
  }
  var div = sibling(node, 2);
  var div_1 = child(div);
  var div_2 = child(div_1);
  each(div_2, 20, () => ["", "quote", "contract", "delivery"], (t) => t, ($$anchor2, t) => {
    var a_2 = root_3();
    var text_1 = only_child(a_2, true);
    template_effect(
      ($0, $1) => {
        set_class(a_2, 1, `btn ghost ${t === type0 ? "primary" : ""}`);
        set_attribute(a_2, "href", $0);
        set_text(text_1, $1);
      },
      [() => tabHref(t), () => t ? $$props.ctx.typeLabel(t) : "全部"]
    );
    append($$anchor2, a_2);
  });
  var div_3 = sibling(div_2, 2);
  var span = child(div_3);
  var text_2 = only_child(span);
  var node_3 = sibling(span, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var a_3 = root_4();
      template_effect(($0) => set_attribute(a_3, "href", $0), [() => pageHref((get(data)?.page ?? 1) - 1)]);
      append($$anchor2, a_3);
    };
    if_block(node_3, ($$render) => {
      if ((get(data)?.page ?? 1) > 1) $$render(consequent_2);
    });
  }
  var node_4 = sibling(node_3, 2);
  {
    var consequent_3 = ($$anchor2) => {
      var a_4 = root_5();
      template_effect(($0) => set_attribute(a_4, "href", $0), [() => pageHref((get(data)?.page ?? 1) + 1)]);
      append($$anchor2, a_4);
    };
    if_block(node_4, ($$render) => {
      if ((get(data)?.page ?? 1) < get(pages)) $$render(consequent_3);
    });
  }
  var button_3 = sibling(node_4, 2);
  var text_3 = only_child(button_3, true);
  var form = sibling(div_1, 2);
  var div_4 = child(form);
  var div_5 = child(div_4);
  var input = child(div_5);
  var select = sibling(div_5, 2);
  each(select, 21, () => quickOpts, ([k, l]) => k, ($$anchor2, $$item) => {
    var $$array = user_derived(() => to_array(get($$item), 2));
    let k = () => get($$array)[0];
    let l = () => get($$array)[1];
    var option = root_6();
    var text_4 = only_child(option, true);
    var option_value = {};
    template_effect(() => {
      set_text(text_4, l());
      if (option_value !== (option_value = k())) {
        option.value = (option.__value = option_value) ?? "";
      }
    });
    append($$anchor2, option);
  });
  init_select(select);
  var div_6 = sibling(select, 2);
  var div_7 = child(div_6);
  let classes;
  var input_1 = child(div_7);
  var div_8 = sibling(div_7, 4);
  let classes_1;
  var input_2 = child(div_8);
  var select_1 = sibling(div_6, 2);
  var option_1 = child(select_1);
  option_1.value = option_1.__value = "";
  var node_5 = sibling(option_1);
  each(node_5, 17, () => $$props.ctx.state.customers, (c) => c.id, ($$anchor2, c) => {
    var option_2 = root_6();
    var text_5 = only_child(option_2, true);
    var option_2_value = {};
    template_effect(
      ($0) => {
        set_text(text_5, get(c).name);
        if (option_2_value !== (option_2_value = $0)) {
          option_2.value = (option_2.__value = option_2_value) ?? "";
        }
      },
      [() => String(get(c).id)]
    );
    append($$anchor2, option_2);
  });
  init_select(select_1);
  var select_2 = sibling(select_1, 2);
  var option_3 = child(select_2);
  option_3.value = option_3.__value = "";
  var node_6 = sibling(option_3);
  each(node_6, 17, () => get(statusOpts), (s) => s.key, ($$anchor2, s) => {
    var option_4 = root_6();
    var text_6 = only_child(option_4, true);
    var option_4_value = {};
    template_effect(() => {
      set_text(text_6, get(s).label);
      if (option_4_value !== (option_4_value = get(s).key)) {
        option_4.value = (option_4.__value = option_4_value) ?? "";
      }
    });
    append($$anchor2, option_4);
  });
  init_select(select_2);
  var node_7 = sibling(select_2, 2);
  {
    var consequent_4 = ($$anchor2) => {
      var select_3 = root_7();
      var option_5 = child(select_3);
      option_5.value = option_5.__value = "";
      var option_6 = sibling(option_5);
      option_6.value = option_6.__value = "all";
      var node_8 = sibling(option_6);
      each(node_8, 17, () => $$props.ctx.state.owners.filter((o) => String(o.id) !== get(selfId)), (o) => o.id, ($$anchor3, o) => {
        var option_7 = root_6();
        var text_7 = only_child(option_7);
        var option_7_value = {};
        template_effect(
          ($0) => {
            set_text(text_7, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
            if (option_7_value !== (option_7_value = $0)) {
              option_7.value = (option_7.__value = option_7_value) ?? "";
            }
          },
          [() => String(get(o).id)]
        );
        append($$anchor3, option_7);
      });
      init_select(select_3);
      template_effect(($0) => set_selected(option_5, $0), [
        () => !get(allMode) && String(get(owner)) === get(selfId)
      ]);
      bind_select_value(select_3, () => get(ownerSel), ($$value) => set(ownerSel, $$value));
      append($$anchor2, select_3);
    };
    if_block(node_7, ($$render) => {
      if (get(isAdmin)) $$render(consequent_4);
    });
  }
  var div_9 = sibling(div_4, 2);
  var node_9 = sibling(child(div_9), 8);
  each(
    node_9,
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
    ($$anchor2, $$item) => {
      var $$array_1 = user_derived(() => to_array($$item, 2));
      let k = () => get($$array_1)[0];
      let l = () => get($$array_1)[1];
      var button_4 = root_8();
      let classes_2;
      var text_8 = only_child(button_4, true);
      template_effect(
        ($0) => {
          classes_2 = set_class(button_4, 1, "chip", null, classes_2, { on: $0 });
          set_text(text_8, l());
        },
        [
          () => !!(dateRange(k())[0] && dateRange(k())[0] === from0 && dateRange(k())[1] === to0)
        ]
      );
      delegated("click", button_4, () => applyChip(k()));
      append($$anchor2, button_4);
    }
  );
  var node_10 = sibling(form, 2);
  {
    var consequent_5 = ($$anchor2) => {
      var div_10 = root_9();
      var text_9 = sibling(child(div_10), 1, true);
      template_effect(() => set_text(text_9, get(error)));
      append($$anchor2, div_10);
    };
    var consequent_6 = ($$anchor2) => {
      var div_11 = root_10();
      append($$anchor2, div_11);
    };
    var alternate = ($$anchor2) => {
      var table = root_15();
      var tbody = sibling(child(table));
      each(
        tbody,
        21,
        () => get(groups),
        index,
        ($$anchor3, g) => {
          var fragment_3 = root_2();
          var node_11 = first_child(fragment_3);
          {
            var consequent_7 = ($$anchor4) => {
              var tr = root_11();
              var td = child(tr);
              var div_12 = child(td);
              var b_1 = sibling(child(div_12), 2);
              var text_10 = only_child(b_1, true);
              var span_1 = sibling(b_1, 2);
              var text_11 = only_child(span_1, true);
              var span_2 = sibling(span_1, 2);
              var text_12 = only_child(span_2, true);
              var span_3 = sibling(span_2, 2);
              var text_13 = only_child(span_3, true);
              template_effect(() => {
                set_text(text_10, get(g).root.root_doc_no || get(g).root.doc_no);
                set_text(text_11, get(g).countText);
                set_text(text_12, get(g).root.customer_name || "");
                set_text(text_13, get(g).pathText);
              });
              append($$anchor4, tr);
            };
            if_block(node_11, ($$render) => {
              if (get(g).chain) $$render(consequent_7);
            });
          }
          var node_12 = sibling(node_11, 2);
          each(node_12, 17, () => get(g).rows, (r) => r.doc.id, ($$anchor4, r) => {
            var tr_1 = root_13();
            let classes_3;
            var td_1 = child(tr_1);
            var span_4 = child(td_1);
            var text_14 = only_child(span_4, true);
            var td_2 = sibling(td_1);
            var text_15 = only_child(td_2, true);
            var td_3 = sibling(td_2);
            var text_16 = only_child(td_3, true);
            var td_4 = sibling(td_3);
            var text_17 = only_child(td_4, true);
            var td_5 = sibling(td_4);
            var text_18 = only_child(td_5);
            var td_6 = sibling(td_5);
            var span_5 = child(td_6);
            var text_19 = only_child(span_5, true);
            var node_13 = sibling(span_5, 2);
            {
              var consequent_8 = ($$anchor5) => {
                var div_13 = root_12();
                var span_6 = child(div_13);
                var text_20 = only_child(span_6);
                template_effect(
                  ($0, $1) => {
                    set_class(span_6, 1, `badge ${$0 ?? ""}`);
                    set_text(text_20, `仓 ${$1 ?? ""}`);
                  },
                  [
                    () => whCls(get(r).doc.warehouse_status),
                    () => whText(get(r).doc.warehouse_status)
                  ]
                );
                append($$anchor5, div_13);
              };
              if_block(node_13, ($$render) => {
                if (get(r).doc.type === "delivery" && get(r).doc.warehouse_status && get(r).doc.warehouse_status !== "none") $$render(consequent_8);
              });
            }
            var td_7 = sibling(td_6);
            var text_21 = only_child(td_7, true);
            var td_8 = sibling(td_7);
            var text_22 = only_child(td_8, true);
            template_effect(
              ($0, $1, $2) => {
                classes_3 = set_class(tr_1, 1, "clickable", null, classes_3, { "chain-member": get(g).chain });
                set_class(span_4, 1, `type-tag ${get(r).doc.type ?? ""}`);
                set_text(text_14, $0);
                set_text(text_15, get(r).doc.doc_no);
                set_text(text_16, get(r).doc.customer_name || "—");
                set_text(text_17, get(r).relation || "—");
                set_text(text_18, `￥${$1 ?? ""}`);
                set_class(span_5, 1, `badge ${get(r).doc.status ?? ""}`);
                set_text(text_19, $2);
                set_text(text_21, get(r).doc.doc_date);
                set_text(text_22, get(r).doc.owner_name || get(r).doc.owner_username || "");
              },
              [
                () => $$props.ctx.typeLabel(get(r).doc.type),
                () => $$props.ctx.fmt(get(r).doc.amount),
                () => $$props.ctx.statusLabel(get(r).doc.type, get(r).doc.status)
              ]
            );
            delegated("click", tr_1, (e) => rowClick(e, get(r).doc));
            delegated("dblclick", tr_1, (e) => rowDbl(e, get(r).doc));
            append($$anchor4, tr_1);
          });
          append($$anchor3, fragment_3);
        },
        ($$anchor3) => {
          var tr_2 = root_14();
          var td_9 = child(tr_2);
          var div_14 = child(td_9);
          var text_23 = sibling(child(div_14), 1, true);
          template_effect(() => set_text(text_23, get(viewingOther) ? "该成员还没有单据" : get(allMode) ? "所有成员都还没有单据" : "点右上角新建，或从旧系统导入备份"));
          append($$anchor3, tr_2);
        }
      );
      append($$anchor2, table);
    };
    if_block(node_10, ($$render) => {
      if (get(error)) $$render(consequent_5);
      else if (get(loading) && !get(data)) $$render(consequent_6, 1);
      else $$render(alternate, -1);
    });
  }
  template_effect(() => {
    set_text(text_2, `第 ${get(data)?.page ?? 1 ?? ""} / ${get(pages) ?? ""} 页 · 共 ${get(data)?.total ?? 0 ?? ""} 张`);
    button_3.disabled = get(exporting);
    set_text(text_3, get(exporting) ? "导出中…" : "导出 CSV");
    classes = set_class(div_7, 1, "df-date", null, classes, { "is-empty": !get(from) });
    classes_1 = set_class(div_8, 1, "df-date", null, classes_1, { "is-empty": !get(to) });
  });
  delegated("click", button_3, exportCsv);
  event("submit", form, (e) => {
    e.preventDefault();
    submit();
  });
  bind_value(input, () => get(kw), ($$value) => set(kw, $$value));
  bind_select_value(select, () => get(quickSel), ($$value) => set(quickSel, $$value));
  bind_value(input_1, () => get(from), ($$value) => set(from, $$value));
  bind_value(input_2, () => get(to), ($$value) => set(to, $$value));
  bind_select_value(select_1, () => get(customerSel), ($$value) => set(customerSel, $$value));
  bind_select_value(select_2, () => get(statusSel), ($$value) => set(statusSel, $$value));
  append($$anchor, fragment);
  pop();
}
delegate(["click", "dblclick"]);
export {
  Docs as default
};
