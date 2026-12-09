/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, b as set, f as from_html } from "./disclose-version.js";
import { o as onMount } from "./index-client.js";
import { g as get, f as first_child, j as event, p as pop, b as push, e as child, c as user_derived, s as sibling, i as delegated, d as delegate, t as template_effect, h as set_text, o as only_child } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value } from "./select.js";
import { P as PageHead } from "./PageHead.js";
var root = from_html(`<button class="btn">返回单据中心</button> <button class="btn primary">+ 配置成本表</button>`, 1);
var root_1 = from_html(`<option> </option>`);
var root_2 = from_html(`<select class="input" name="owner" style="width:150px"><option>全部成员</option><!></select>`);
var root_3 = from_html(`<div class="empty"><b>加载失败</b> </div>`);
var root_4 = from_html(`<div class="empty" style="padding:24px">正在加载成本表…</div>`);
var root_5 = from_html(`<a> </a>`);
var root_6 = from_html(`<span class="muted">未生成</span>`);
var root_7 = from_html(`<tr class="clickable"><td><b> </b><div class="tiny"> </div></td><td> </td><td class="right"> </td><td class="right"><b> </b></td><td class="tiny"><!></td><td class="tiny"> </td><td class="tiny nowrap right"><a href="#">编辑</a> <a href="#" style="color:#c0392b;margin-left:8px">删除</a></td></tr>`);
var root_8 = from_html(`<tr><td colspan="7"><div class="empty"><b>还没有成本表</b>点右上角「配置成本表」新建，配件和单价可从货品库直接带出</div></td></tr>`);
var root_9 = from_html(`<table class="tb" style="table-layout:fixed"><colgroup><col style="width:26%"/><col style="width:16%"/><col style="width:12%"/><col style="width:12%"/><col style="width:14%"/><col style="width:12%"/><col style="width:8%"/></colgroup><thead><tr><th>配置名称</th><th>客户</th><th class="right">合计（未税）</th><th class="right">合计（含税）</th><th>关联报价单</th><th>更新时间</th><th class="right">操作</th></tr></thead><tbody></tbody></table>`);
var root_10 = from_html(`<!> <div class="card"><div class="toolbar"><form style="display:flex;gap:8px;flex-wrap:wrap"><div class="search"><input class="input" placeholder="配置名称 / 客户"/></div> <!> <button class="btn">搜索</button></form></div> <!></div>`, 1);
function Cost($$anchor, $$props) {
  push($$props, true);
  const isAdmin = user_derived(() => $$props.ctx.state.user?.role === "admin");
  const kw0 = $$props.params.get("q") || "";
  const owner0 = get(isAdmin) ? $$props.params.get("owner") || "" : "";
  let kw = state(proxy(kw0));
  let owner = state(proxy(owner0));
  let list = state(proxy([]));
  let error = state("");
  let loading = state(true);
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const p = new URLSearchParams();
      if (kw0) p.set("q", kw0);
      if (owner0) p.set("owner", owner0);
      set(list, await $$props.ctx.api("/costs" + (p.toString() ? "?" + p.toString() : "")), true);
    } catch (e) {
      set(error, String(e?.message || e || "加载失败"), true);
    } finally {
      set(loading, false);
      $$props.onReady?.();
    }
  }
  onMount(() => {
    load();
  });
  function search(e) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (get(kw).trim()) p.set("q", get(kw).trim());
    if (get(owner)) p.set("owner", get(owner));
    $$props.ctx.nav("#/cost" + (p.toString() ? "?" + p.toString() : ""));
  }
  function openEdit(id) {
    $$props.ctx.nav("#/cost/edit?id=" + id);
  }
  async function del(c, e) {
    e.preventDefault();
    e.stopPropagation();
    if (!await $$props.ctx.confirmBox(`删除成本表「${c.name}」？已生成的报价单不受影响`, "删除")) return;
    try {
      await $$props.ctx.api("/costs/" + c.id, { method: "DELETE" });
      $$props.ctx.toast("已删除");
      await load();
    } catch (err) {
      $$props.ctx.toast(err.message, true);
    }
  }
  var fragment = root_10();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = root();
      var button = first_child(fragment_1);
      var button_1 = sibling(button, 2);
      delegated("click", button, () => $$props.ctx.nav("#/docs"));
      delegated("click", button_1, () => $$props.ctx.nav("#/cost/edit"));
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => `整机配件成本核算 · 共 ${get(list).length} 张 · 客户与货品库自动带出，加点后可直接生成报价单`);
    PageHead(node, {
      title: "配置成本表",
      get desc() {
        return get($0);
      },
      actions,
      $$slots: { actions: true }
    });
  }
  var div = sibling(node, 2);
  var div_1 = child(div);
  var form = child(div_1);
  var div_2 = child(form);
  var input = child(div_2);
  var node_1 = sibling(div_2, 2);
  {
    var consequent = ($$anchor2) => {
      var select = root_2();
      var option = child(select);
      option.value = option.__value = "";
      var node_2 = sibling(option);
      each(node_2, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor3, o) => {
        var option_1 = root_1();
        var text = only_child(option_1, true);
        var option_1_value = {};
        template_effect(
          ($0) => {
            set_text(text, get(o).display_name);
            if (option_1_value !== (option_1_value = $0)) {
              option_1.value = (option_1.__value = option_1_value) ?? "";
            }
          },
          [() => String(get(o).id)]
        );
        append($$anchor3, option_1);
      });
      init_select(select);
      bind_select_value(select, () => get(owner), ($$value) => set(owner, $$value));
      append($$anchor2, select);
    };
    if_block(node_1, ($$render) => {
      if (get(isAdmin)) $$render(consequent);
    });
  }
  var node_3 = sibling(div_1, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var div_3 = root_3();
      var text_1 = sibling(child(div_3), 1, true);
      template_effect(() => set_text(text_1, get(error)));
      append($$anchor2, div_3);
    };
    var consequent_2 = ($$anchor2) => {
      var div_4 = root_4();
      append($$anchor2, div_4);
    };
    var alternate_1 = ($$anchor2) => {
      var table = root_9();
      var tbody = sibling(child(table), 2);
      each(
        tbody,
        21,
        () => get(list),
        (c) => c.id,
        ($$anchor3, c) => {
          var tr = root_7();
          var td = child(tr);
          var b = child(td);
          var text_2 = only_child(b, true);
          var div_5 = sibling(b);
          var text_3 = only_child(div_5, true);
          var td_1 = sibling(td);
          var text_4 = only_child(td_1, true);
          var td_2 = sibling(td_1);
          var text_5 = only_child(td_2, true);
          var td_3 = sibling(td_2);
          var b_1 = child(td_3);
          var text_6 = only_child(b_1, true);
          var td_4 = sibling(td_3);
          var node_4 = child(td_4);
          {
            var consequent_3 = ($$anchor4) => {
              var a = root_5();
              var text_7 = only_child(a, true);
              template_effect(() => {
                set_attribute(a, "href", `#/doc?id=${get(c).quote_id}`);
                set_text(text_7, get(c).quote_no);
              });
              delegated("click", a, (e) => e.stopPropagation());
              append($$anchor4, a);
            };
            var alternate = ($$anchor4) => {
              var span = root_6();
              append($$anchor4, span);
            };
            if_block(node_4, ($$render) => {
              if (get(c).quote_no) $$render(consequent_3);
              else $$render(alternate, -1);
            });
          }
          var td_5 = sibling(td_4);
          var text_8 = only_child(td_5, true);
          var td_6 = sibling(td_5);
          var a_1 = child(td_6);
          var a_2 = sibling(a_1, 2);
          template_effect(
            ($0, $1, $2) => {
              set_text(text_2, get(c).name);
              set_text(text_3, get(c).owner_name || get(c).owner_username || "");
              set_text(text_4, get(c).customer_name || "—");
              set_text(text_5, $0);
              set_text(text_6, $1);
              set_text(text_8, $2);
            },
            [
              () => $$props.ctx.fmt(get(c).total_net),
              () => $$props.ctx.fmt(get(c).total_gross),
              () => (get(c).updated_at || "").slice(0, 16).replace("T", " ")
            ]
          );
          delegated("click", tr, () => openEdit(get(c).id));
          delegated("click", a_1, (e) => {
            e.preventDefault();
            e.stopPropagation();
            openEdit(get(c).id);
          });
          delegated("click", a_2, (e) => del(get(c), e));
          append($$anchor3, tr);
        },
        ($$anchor3) => {
          var tr_1 = root_8();
          append($$anchor3, tr_1);
        }
      );
      append($$anchor2, table);
    };
    if_block(node_3, ($$render) => {
      if (get(error)) $$render(consequent_1);
      else if (get(loading) && !get(list).length) $$render(consequent_2, 1);
      else $$render(alternate_1, -1);
    });
  }
  event("submit", form, search);
  bind_value(input, () => get(kw), ($$value) => set(kw, $$value));
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Cost as default
};
