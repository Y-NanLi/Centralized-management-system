/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, b as set, f as from_html, c as comment } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, j as event, g as get, p as pop, b as push, e as child, c as user_derived, s as sibling, d as delegate, i as delegated, t as template_effect, h as set_text, o as only_child } from "./mount.js";
import { e as each } from "./each.js";
import { i as init_select, b as bind_select_value } from "./select.js";
import { b as bind_value } from "./input.js";
import { p as prop } from "./props.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<div class="tiny">正在查看成员货品，新增货品请切回“全部成员”</div>`);
var root_1 = from_html(`<button class="btn primary">+ 新增货品</button>`);
var root_2 = from_html(`<option> </option>`);
var root_3 = from_html(`<select class="input" style="width:150px"><option>全部成员</option><!></select>`);
var root_4 = from_html(`<div class="empty"><b>加载失败</b> </div>`);
var root_5 = from_html(`<div class="empty" style="padding:24px">正在加载货品…</div>`);
var root_6 = from_html(`<tr><td><b> </b></td><td class="mono"> </td><td> </td><td class="right"> </td><td class="right"> </td><td class="tiny"> </td><td class="tiny"> </td><td class="tiny"> </td><td class="tiny nowrap right"><a href="#">编辑</a> <a href="#" style="color:#c0392b;margin-left:8px">删除</a></td></tr>`);
var root_7 = from_html(`<tr><td colspan="9"><div class="empty"><b>货品库是空的</b>开单时明细填齐会自动入库，也可以在这里手动添加</div></td></tr>`);
var root_8 = from_html(`<table class="tb" style="table-layout:fixed"><colgroup><col style="width:18%"/><col style="width:13%"/><col style="width:5%"/><col style="width:9%"/><col style="width:10%"/><col style="width:13%"/><col style="width:14%"/><col style="width:8%"/><col style="width:10%"/></colgroup><thead><tr><th>品名</th><th>规格型号</th><th>单位</th><th class="right">成本价</th><th class="right">参考单价</th><th>价格更新时间</th><th>备注</th><th>创建人</th><th class="right">操作</th></tr></thead><tbody></tbody></table>`);
var root_9 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存</button>`, 1);
var root_10 = from_html(`<div class="grid2"><div class="field"><label>品名 *</label><input class="input"/></div> <div class="field"><label>规格型号</label><input class="input"/></div> <div class="field"><label>单位</label><input class="input"/></div> <div class="field"><label>成本价</label><input class="input" type="number" step="0.01" placeholder="进价，可不填"/></div> <div class="field"><label>参考单价</label><input class="input" type="number" step="0.01"/></div> <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input"/></div></div>`);
var root_11 = from_html(`<!> <div class="card"><div class="toolbar"><form style="display:flex;gap:8px"><div class="search"><input class="input" placeholder="品名 / 规格"/></div> <!> <button class="btn">搜索</button></form></div> <!></div> <!>`, 1);
function Products($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const me = user_derived(() => ctx().state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const isGuest = user_derived(() => get(me)?.role === "guest");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const owner0 = untrack(() => ctx().state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  let kw = state(proxy(kw0));
  let ownerSel = state(proxy(owner0));
  let list = state(proxy([]));
  let error = state("");
  let loading = state(true);
  let editing = state(null);
  let form = state(proxy({ name: "", spec: "", unit: "", cost: "", price: "", note: "" }));
  let saving = state(false);
  const desc = user_derived(() => owner0 ? "管理员查看指定成员创建的货品" : get(isGuest) ? "全系统共享；游客可以新增和修改货品，删除需要先登录账户" : "全系统共享；所有人都可以修改或删除货品，开单时输规格即可带出品名与单价");
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const qs = new URLSearchParams();
      if (kw0) qs.set("q", kw0);
      if (owner0) qs.set("owner", owner0);
      set(list, await ctx().api("/products" + (qs.toString() ? "?" + qs.toString() : "")), true);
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
    const qs = new URLSearchParams();
    if (get(kw).trim()) qs.set("q", get(kw).trim());
    if (get(ownerSel)) qs.set("owner", get(ownerSel));
    ctx().nav("#/products" + (qs.toString() ? "?" + qs.toString() : ""));
  }
  function openNew() {
    set(form, { name: "", spec: "", unit: "", cost: "", price: "", note: "" }, true);
    set(editing, { id: 0 }, true);
  }
  function openEdit(p) {
    set(
      form,
      {
        name: String(p.name || ""),
        spec: String(p.spec || ""),
        unit: String(p.unit || ""),
        cost: p.cost ? String(p.cost) : "",
        price: String(p.price || ""),
        note: String(p.note || "")
      },
      true
    );
    set(editing, p, true);
  }
  async function save() {
    set(saving, true);
    const body = {
      name: get(form).name,
      spec: get(form).spec,
      unit: get(form).unit,
      price: Number(get(form).price) || 0,
      cost: Number(get(form).cost) || 0,
      note: get(form).note
    };
    try {
      if (get(editing)?.id) await ctx().api("/products/" + get(editing).id, { method: "PUT", body });
      else await ctx().api("/products", { method: "POST", body });
      ctx().state.products = await ctx().api("/products");
      set(editing, null);
      ctx().toast("已保存");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    } finally {
      set(saving, false);
    }
  }
  async function del(p) {
    if (get(isGuest)) {
      ctx().needLogin("删除货品");
      return;
    }
    if (!await ctx().confirmBox("删除货品「" + p.name + "」？")) return;
    try {
      await ctx().api("/products/" + p.id, { method: "DELETE" });
      ctx().state.products = await ctx().api("/products");
      ctx().toast("已删除");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  var fragment = root_11();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = comment();
      var node_1 = first_child(fragment_1);
      {
        var consequent = ($$anchor3) => {
          var div = root();
          append($$anchor3, div);
        };
        var alternate = ($$anchor3) => {
          var button = root_1();
          delegated("click", button, openNew);
          append($$anchor3, button);
        };
        if_block(node_1, ($$render) => {
          if (owner0) $$render(consequent);
          else $$render(alternate, -1);
        });
      }
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => owner0 ? "成员货品库" : "货品库");
    let $1 = user_derived(() => `共 ${get(list).length} 条 · ${get(desc)}`);
    let $2 = user_derived(() => !!owner0);
    PageHead(node, {
      get title() {
        return get($0);
      },
      get desc() {
        return get($1);
      },
      get raw() {
        return get($2);
      },
      actions,
      $$slots: { actions: true }
    });
  }
  var div_1 = sibling(node, 2);
  var div_2 = child(div_1);
  var form_1 = child(div_2);
  var div_3 = child(form_1);
  var input = child(div_3);
  var node_2 = sibling(div_3, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var select = root_3();
      var option = child(select);
      option.value = option.__value = "";
      var node_3 = sibling(option);
      each(node_3, 17, () => ctx().state.owners, (o) => o.id, ($$anchor3, o) => {
        var option_1 = root_2();
        var text = only_child(option_1);
        var option_1_value = {};
        template_effect(
          ($0) => {
            set_text(text, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
            if (option_1_value !== (option_1_value = $0)) {
              option_1.value = (option_1.__value = option_1_value) ?? "";
            }
          },
          [() => String(get(o).id)]
        );
        append($$anchor3, option_1);
      });
      init_select(select);
      bind_select_value(select, () => get(ownerSel), ($$value) => set(ownerSel, $$value));
      append($$anchor2, select);
    };
    if_block(node_2, ($$render) => {
      if (get(isAdmin)) $$render(consequent_1);
    });
  }
  var node_4 = sibling(div_2, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var div_4 = root_4();
      var text_1 = sibling(child(div_4), 1, true);
      template_effect(() => set_text(text_1, get(error)));
      append($$anchor2, div_4);
    };
    var consequent_3 = ($$anchor2) => {
      var div_5 = root_5();
      append($$anchor2, div_5);
    };
    var alternate_1 = ($$anchor2) => {
      var table = root_8();
      var tbody = sibling(child(table), 2);
      each(
        tbody,
        21,
        () => get(list),
        (p) => p.id,
        ($$anchor3, p) => {
          var tr = root_6();
          var td = child(tr);
          var b = child(td);
          var text_2 = only_child(b, true);
          var td_1 = sibling(td);
          var text_3 = only_child(td_1, true);
          var td_2 = sibling(td_1);
          var text_4 = only_child(td_2, true);
          var td_3 = sibling(td_2);
          var text_5 = only_child(td_3, true);
          var td_4 = sibling(td_3);
          var text_6 = only_child(td_4);
          var td_5 = sibling(td_4);
          var text_7 = only_child(td_5, true);
          var td_6 = sibling(td_5);
          var text_8 = only_child(td_6, true);
          var td_7 = sibling(td_6);
          var text_9 = only_child(td_7, true);
          var td_8 = sibling(td_7);
          var a = child(td_8);
          var a_1 = sibling(a, 2);
          template_effect(
            ($0, $1, $2) => {
              set_text(text_2, get(p).name);
              set_text(text_3, get(p).spec || "—");
              set_text(text_4, get(p).unit || "—");
              set_text(text_5, $0);
              set_text(text_6, `￥${$1 ?? ""}`);
              set_text(text_7, $2);
              set_text(text_8, get(p).note || "");
              set_text(text_9, get(p).owner_name || get(p).owner_username || "—");
            },
            [
              () => get(p).cost > 0 ? "￥" + ctx().fmt(get(p).cost) : "—",
              () => ctx().fmt(get(p).price),
              () => ctx().dt(get(p).updated_at)
            ]
          );
          delegated("click", a, (e) => {
            e.preventDefault();
            openEdit(get(p));
          });
          delegated("click", a_1, (e) => {
            e.preventDefault();
            del(get(p));
          });
          append($$anchor3, tr);
        },
        ($$anchor3) => {
          var tr_1 = root_7();
          append($$anchor3, tr_1);
        }
      );
      append($$anchor2, table);
    };
    if_block(node_4, ($$render) => {
      if (get(error)) $$render(consequent_2);
      else if (get(loading) && !get(list).length) $$render(consequent_3, 1);
      else $$render(alternate_1, -1);
    });
  }
  var node_5 = sibling(div_1, 2);
  {
    var consequent_4 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_3 = root_9();
          var button_1 = first_child(fragment_3);
          var button_2 = sibling(button_1, 2);
          template_effect(() => button_2.disabled = get(saving));
          delegated("click", button_1, () => {
            set(editing, null);
          });
          delegated("click", button_2, save);
          append($$anchor3, fragment_3);
        };
        let $0 = user_derived(() => get(editing).id ? "编辑货品" : "新增货品");
        Modal($$anchor2, {
          get title() {
            return get($0);
          },
          onclose: () => {
            set(editing, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_6 = root_10();
            var div_7 = child(div_6);
            var input_1 = sibling(child(div_7));
            var div_8 = sibling(div_7, 2);
            var input_2 = sibling(child(div_8));
            var div_9 = sibling(div_8, 2);
            var input_3 = sibling(child(div_9));
            var div_10 = sibling(div_9, 2);
            var input_4 = sibling(child(div_10));
            var div_11 = sibling(div_10, 2);
            var input_5 = sibling(child(div_11));
            var div_12 = sibling(div_11, 2);
            var input_6 = sibling(child(div_12));
            bind_value(input_1, () => get(form).name, ($$value) => get(form).name = $$value);
            bind_value(input_2, () => get(form).spec, ($$value) => get(form).spec = $$value);
            bind_value(input_3, () => get(form).unit, ($$value) => get(form).unit = $$value);
            bind_value(input_4, () => get(form).cost, ($$value) => get(form).cost = $$value);
            bind_value(input_5, () => get(form).price, ($$value) => get(form).price = $$value);
            bind_value(input_6, () => get(form).note, ($$value) => get(form).note = $$value);
            append($$anchor3, div_6);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_5, ($$render) => {
      if (get(editing)) $$render(consequent_4);
    });
  }
  event("submit", form_1, search);
  bind_value(input, () => get(kw), ($$value) => set(kw, $$value));
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Products as default
};
