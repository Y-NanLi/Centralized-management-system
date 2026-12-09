/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set, c as comment } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, p as pop, b as push, g as get, c as user_derived, s as sibling, d as delegate, i as delegated, e as child, t as template_effect, h as set_text, o as only_child, j as event, k as to_array } from "./mount.js";
import { e as each } from "./each.js";
import { h as html } from "./html.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { b as bind_value } from "./input.js";
import { P as PageHead } from "./PageHead.js";
var root = from_html(`<button class="btn primary" type="button">＋ 新建送货单</button>`);
var root_1 = from_html(`<div style="display:contents"></div>`);
var root_2 = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_3 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载仓库队列…</div></div>`);
var root_4 = from_html(`<a style="border:0;padding:5px 14px"> </a>`);
var root_5 = from_html(`<a class="btn sm">上一页</a>`);
var root_6 = from_html(`<a class="btn sm">下一页</a>`);
var root_7 = from_html(`<a class="btn sm">查看</a>`);
var root_8 = from_html(`<button class="btn sm primary">接收并编辑</button> <button class="btn sm">打印</button> <a class="btn sm">查看</a>`, 1);
var root_9 = from_html(`<a class="btn sm">编辑</a> <button class="btn sm">打印</button> <button class="btn sm primary">完成</button>`, 1);
var root_10 = from_html(`<a class="btn sm">查看</a> <button class="btn sm">打印</button>`, 1);
var root_11 = from_html(`<tr class="clickable"><td class="mono"> </td><td><b> </b></td><td class="tiny"> </td><td class="tiny nowrap"> </td><td class="right nowrap"> </td><td class="tiny nowrap"> </td><td><span> </span></td><td class="nowrap"><!></td></tr>`);
var root_12 = from_html(`<tr><td colspan="8"><div class="empty"> </div></td></tr>`);
var root_13 = from_html(`<div class="stat-grid" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><div class="k">待接收</div><div class="v"> </div><div class="s">其他用户刚提交的送货单</div><div class="bar"></div></div> <div class="stat"><div class="k">处理中</div><div class="v"> </div><div class="s">已接收，可编辑和打印</div><div class="bar"></div></div> <div class="stat"><div class="k">已完成</div><div class="v"> </div><div class="s">仓库已完成打单</div><div class="bar"></div></div></div> <div class="card"><div class="toolbar"><div style="display:flex;gap:4px;background:#f3f6fb;border-radius:9px;padding:3px"></div> <div class="spacer"></div> <form style="display:flex;gap:8px"><div class="search"><input class="input" placeholder="单号 / 客户 / 标题"/></div> <button class="btn">搜索</button></form> <div class="tiny"> </div> <!> <!></div> <table class="tb"><thead><tr><th>送货单号</th><th>客户</th><th>制单人</th><th>送货日期</th><th class="right">金额</th><th>提交仓库</th><th>状态</th><th>操作</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_14 = from_html(`<!> <!> <!>`, 1);
function Warehouse($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isWh = user_derived(() => get(me)?.role === "warehouse");
  const status0 = untrack(() => $$props.params.get("status") || "all");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const page0 = untrack(() => Number($$props.params.get("page") || 1));
  let kw = state(proxy(kw0));
  let data = state(null);
  let quote = state(null);
  let error = state("");
  let loading = state(true);
  const TABS = [
    ["all", "全部"],
    ["pending", "待接收"],
    ["received", "处理中"],
    ["done", "已完成"]
  ];
  const pages = user_derived(() => Math.max(1, Math.ceil((get(data)?.total || 0) / (get(data)?.page_size || 20))));
  const labels = user_derived(() => get(data) && get(data).labels || {});
  function badgeCls(s) {
    return s === "done" ? "accepted" : s === "received" ? "sent" : "draft";
  }
  function tabHref(s) {
    const p = new URLSearchParams();
    if (s && s !== "all") p.set("status", s);
    if (kw0) p.set("q", kw0);
    return "#/warehouse" + (p.toString() ? "?" + p.toString() : "");
  }
  function pageHref(n) {
    const p = new URLSearchParams();
    p.set("status", status0);
    p.set("page", String(n));
    if (kw0) p.set("q", kw0);
    return "#/warehouse?" + p.toString();
  }
  async function load() {
    set(loading, true);
    set(error, "");
    const p = new URLSearchParams({ status: status0, page: String(page0) });
    if (kw0) p.set("q", kw0);
    try {
      const [d, qt] = await Promise.all([
        $$props.ctx.api("/warehouse/deliveries?" + p.toString()),
        $$props.ctx.api("/daily-quote").catch(() => null)
      ]);
      set(data, d, true);
      set(quote, qt, true);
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
  function search(e) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (status0) p.set("status", status0);
    if (get(kw).trim()) p.set("q", get(kw).trim());
    $$props.ctx.nav("#/warehouse?" + p.toString());
  }
  async function receive(id) {
    await $$props.ctx.api(`/documents/${id}/warehouse`, { method: "POST", body: { action: "receive" } });
    $$props.ctx.toast("已接收，进入编辑");
    $$props.ctx.nav("#/doc/edit?id=" + id);
  }
  async function receiveAndEdit(id) {
    try {
      await receive(id);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
      await load();
    }
  }
  async function done(id) {
    try {
      await $$props.ctx.api(`/documents/${id}/warehouse`, { method: "POST", body: { action: "done" } });
      $$props.ctx.toast("已完成");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function printDoc(d) {
    try {
      if (d.warehouse_status === "pending") {
        await $$props.ctx.api(`/documents/${d.id}/warehouse`, { method: "POST", body: { action: "receive" } });
        $$props.ctx.toast("已接收，正在打开打印");
      }
      $$props.ctx.nav(`#/doc/edit?id=${d.id}&print=1`);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
      await load();
    }
  }
  const timers = /* @__PURE__ */ new Map();
  function rowClick(e, d) {
    const tg = e.target;
    if (tg.closest("a, button, input, select, textarea")) return;
    if (e.detail > 1) return;
    const old = timers.get(d.id);
    if (old) clearTimeout(old);
    timers.set(d.id, setTimeout(
      () => {
        timerClear(d.id);
        $$props.ctx.nav(`#/doc?id=${d.id}`);
      },
      300
    ));
  }
  async function rowDbl(e, d) {
    const tg = e.target;
    if (tg.closest("a, button, input, select, textarea")) return;
    if (!get(isWh)) return;
    e.preventDefault();
    timerClear(d.id);
    try {
      if (d.warehouse_status === "pending") await receive(d.id);
      else $$props.ctx.nav(`#/doc/edit?id=${d.id}`);
    } catch (err) {
      $$props.ctx.toast(err.message, true);
      await load();
    }
  }
  function timerClear(id) {
    const t = timers.get(id);
    if (t) {
      clearTimeout(t);
      timers.delete(id);
    }
  }
  user_effect(() => () => {
    timers.forEach((t) => clearTimeout(t));
    timers.clear();
  });
  var fragment = root_14();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = comment();
      var node_1 = first_child(fragment_1);
      {
        var consequent = ($$anchor3) => {
          var button = root();
          delegated("click", button, () => $$props.ctx.nav("#/doc/new?type=delivery"));
          append($$anchor3, button);
        };
        if_block(node_1, ($$render) => {
          if (get(isWh)) $$render(consequent);
        });
      }
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => get(isWh) ? "业务员提交送货单后，在这里接收、编辑、打印并完成；列表单击查看、双击编辑；也可以不接收，直接手动新建送货单" : "管理员只读查看仓库队列；单击可查看；接收、编辑、打印和完成由仓库账号操作");
    PageHead(node, {
      title: "仓库打单",
      get desc() {
        return get($0);
      },
      actions,
      $$slots: { actions: true }
    });
  }
  var node_2 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var div = root_1();
      html(div, () => $$props.ctx.quoteCard(get(quote)), true);
      append($$anchor2, div);
    };
    if_block(node_2, ($$render) => {
      if (get(quote)) $$render(consequent_1);
    });
  }
  var node_3 = sibling(node_2, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var div_1 = root_2();
      var div_2 = child(div_1);
      var text = sibling(child(div_2), 1, true);
      template_effect(() => set_text(text, get(error)));
      append($$anchor2, div_1);
    };
    var consequent_3 = ($$anchor2) => {
      var div_3 = root_3();
      append($$anchor2, div_3);
    };
    var consequent_9 = ($$anchor2) => {
      var fragment_2 = root_13();
      var div_4 = first_child(fragment_2);
      var div_5 = child(div_4);
      var div_6 = sibling(child(div_5));
      var text_1 = only_child(div_6, true);
      var div_7 = sibling(div_5, 2);
      var div_8 = sibling(child(div_7));
      var text_2 = only_child(div_8, true);
      var div_9 = sibling(div_7, 2);
      var div_10 = sibling(child(div_9));
      var text_3 = only_child(div_10, true);
      var div_11 = sibling(div_4, 2);
      var div_12 = child(div_11);
      var div_13 = child(div_12);
      each(div_13, 21, () => TABS, ([s, l]) => s, ($$anchor3, $$item) => {
        var $$array = user_derived(() => to_array(get($$item), 2));
        let s = () => get($$array)[0];
        let l = () => get($$array)[1];
        var a = root_4();
        var text_4 = only_child(a, true);
        template_effect(
          ($0) => {
            set_class(a, 1, `btn ghost ${s() === status0 ? "primary" : ""}`);
            set_attribute(a, "href", $0);
            set_text(text_4, l());
          },
          [() => tabHref(s())]
        );
        append($$anchor3, a);
      });
      var form = sibling(div_13, 4);
      var div_14 = child(form);
      var input = child(div_14);
      var div_15 = sibling(form, 2);
      var text_5 = only_child(div_15);
      var node_4 = sibling(div_15, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var a_1 = root_5();
          template_effect(($0) => set_attribute(a_1, "href", $0), [() => pageHref(page0 - 1)]);
          append($$anchor3, a_1);
        };
        if_block(node_4, ($$render) => {
          if (page0 > 1) $$render(consequent_4);
        });
      }
      var node_5 = sibling(node_4, 2);
      {
        var consequent_5 = ($$anchor3) => {
          var a_2 = root_6();
          template_effect(($0) => set_attribute(a_2, "href", $0), [() => pageHref(page0 + 1)]);
          append($$anchor3, a_2);
        };
        if_block(node_5, ($$render) => {
          if (page0 < get(pages)) $$render(consequent_5);
        });
      }
      var table = sibling(div_12, 2);
      var tbody = sibling(child(table));
      each(
        tbody,
        21,
        () => get(data).items,
        (d) => d.id,
        ($$anchor3, d) => {
          var tr = root_11();
          var td = child(tr);
          var text_6 = only_child(td, true);
          var td_1 = sibling(td);
          var b = child(td_1);
          var text_7 = only_child(b, true);
          var td_2 = sibling(td_1);
          var text_8 = only_child(td_2, true);
          var td_3 = sibling(td_2);
          var text_9 = only_child(td_3, true);
          var td_4 = sibling(td_3);
          var text_10 = only_child(td_4);
          var td_5 = sibling(td_4);
          var text_11 = only_child(td_5, true);
          var td_6 = sibling(td_5);
          var span = child(td_6);
          var text_12 = only_child(span, true);
          var td_7 = sibling(td_6);
          var node_6 = child(td_7);
          {
            var consequent_6 = ($$anchor4) => {
              var a_3 = root_7();
              template_effect(() => set_attribute(a_3, "href", `#/doc?id=${get(d).id}`));
              append($$anchor4, a_3);
            };
            var consequent_7 = ($$anchor4) => {
              var fragment_3 = root_8();
              var button_1 = first_child(fragment_3);
              var button_2 = sibling(button_1, 2);
              var a_4 = sibling(button_2, 2);
              template_effect(() => set_attribute(a_4, "href", `#/doc?id=${get(d).id}`));
              delegated("click", button_1, () => receiveAndEdit(get(d).id));
              delegated("click", button_2, () => printDoc(get(d)));
              append($$anchor4, fragment_3);
            };
            var consequent_8 = ($$anchor4) => {
              var fragment_4 = root_9();
              var a_5 = first_child(fragment_4);
              var button_3 = sibling(a_5, 2);
              var button_4 = sibling(button_3, 2);
              template_effect(() => set_attribute(a_5, "href", `#/doc/edit?id=${get(d).id}`));
              delegated("click", button_3, () => printDoc(get(d)));
              delegated("click", button_4, () => done(get(d).id));
              append($$anchor4, fragment_4);
            };
            var alternate = ($$anchor4) => {
              var fragment_5 = root_10();
              var a_6 = first_child(fragment_5);
              var button_5 = sibling(a_6, 2);
              template_effect(() => set_attribute(a_6, "href", `#/doc?id=${get(d).id}`));
              delegated("click", button_5, () => printDoc(get(d)));
              append($$anchor4, fragment_5);
            };
            if_block(node_6, ($$render) => {
              if (!get(isWh)) $$render(consequent_6);
              else if (get(d).warehouse_status === "pending") $$render(consequent_7, 1);
              else if (get(d).warehouse_status === "received") $$render(consequent_8, 2);
              else $$render(alternate, -1);
            });
          }
          template_effect(
            ($0, $1, $2) => {
              set_attribute(tr, "title", get(isWh) ? "单击查看详情，双击进入编辑" : "单击查看详情");
              set_text(text_6, get(d).doc_no);
              set_text(text_7, get(d).customer_name || get(d).title || "—");
              set_text(text_8, get(d).owner_name || get(d).owner_username || "—");
              set_text(text_9, get(d).doc_date);
              set_text(text_10, `￥${$0 ?? ""}`);
              set_text(text_11, $1);
              set_class(span, 1, `badge ${$2 ?? ""}`);
              set_text(text_12, get(labels)[get(d).warehouse_status] || get(d).warehouse_status);
            },
            [
              () => $$props.ctx.fmt(get(d).amount),
              () => get(d).warehouse_at ? $$props.ctx.dt(get(d).warehouse_at) : "—",
              () => badgeCls(get(d).warehouse_status)
            ]
          );
          delegated("click", tr, (e) => rowClick(e, get(d)));
          delegated("dblclick", tr, (e) => rowDbl(e, get(d)));
          append($$anchor3, tr);
        },
        ($$anchor3) => {
          var tr_1 = root_12();
          var td_8 = child(tr_1);
          var div_16 = child(td_8);
          var text_13 = only_child(div_16, true);
          template_effect(() => set_text(text_13, status0 === "pending" ? "没有待接收的送货单" : "这个状态下没有送货单"));
          append($$anchor3, tr_1);
        }
      );
      template_effect(() => {
        set_text(text_1, get(data).stats.pending);
        set_text(text_2, get(data).stats.received);
        set_text(text_3, get(data).stats.done);
        set_text(text_5, `第 ${get(data).page ?? ""} / ${get(pages) ?? ""} 页 · 共 ${get(data).total ?? ""} 张`);
      });
      event("submit", form, search);
      bind_value(input, () => get(kw), ($$value) => set(kw, $$value));
      append($$anchor2, fragment_2);
    };
    if_block(node_3, ($$render) => {
      if (get(error)) $$render(consequent_2);
      else if (get(loading) && !get(data)) $$render(consequent_3, 1);
      else if (get(data)) $$render(consequent_9, 2);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click", "dblclick"]);
export {
  Warehouse as default
};
