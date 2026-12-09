/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, b as set, f as from_html, c as comment } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, j as event, g as get, p as pop, b as push, e as child, c as user_derived, s as sibling, d as delegate, i as delegated, t as template_effect, h as set_text, o as only_child } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value } from "./select.js";
import { p as prop } from "./props.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<div class="tiny">正在查看成员客户，新增客户请切回“全部成员”</div>`);
var root_1 = from_html(`<button class="btn primary">+ 新增客户</button>`);
var root_2 = from_html(`<option> </option>`);
var root_3 = from_html(`<select class="input" style="width:150px"><option>全部成员</option><!></select>`);
var root_4 = from_html(`<div class="empty"><b>加载失败</b> </div>`);
var root_5 = from_html(`<div class="empty" style="padding:24px">正在加载客户…</div>`);
var root_6 = from_html(`<colgroup><col style="width:24%"/><col style="width:12%"/><col style="width:14%"/><col style="width:11%"/><col style="width:7%"/><col style="width:10%"/><col style="width:12%"/><col style="width:10%"/></colgroup>`);
var root_7 = from_html(`<colgroup><col style="width:28%"/><col style="width:14%"/><col style="width:16%"/><col style="width:8%"/><col style="width:11%"/><col style="width:12%"/><col style="width:11%"/></colgroup>`);
var root_8 = from_html(`<th>归属人</th>`);
var root_9 = from_html(`<td class="tiny"> </td>`);
var root_10 = from_html(`<tr class="clickable"><td><b> </b><div class="tiny"> </div></td><td> </td><td class="mono"> </td><!><td class="right"> </td><td class="right"> </td><td class="tiny"> </td><td class="tiny right"><a>详情</a></td></tr>`);
var root_11 = from_html(`<tr><td><div class="empty"><b>还没有客户</b>新建单据时填客户名会自动建档</div></td></tr>`);
var root_12 = from_html(`<table class="tb" style="table-layout:fixed"><!><thead><tr><th>客户名称</th><th>联系人</th><th>电话</th><!><th class="right">单据数</th><th class="right">累计金额</th><th>最近单据</th><th class="right">操作</th></tr></thead><tbody></tbody></table>`);
var root_13 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存</button>`, 1);
var root_14 = from_html(`<div class="grid2"><div class="field"><label>客户名称 *</label><input class="input"/></div> <div class="field"><label>联系人</label><input class="input"/></div> <div class="field"><label>电话</label><input class="input"/></div> <div class="field"><label>传真</label><input class="input"/></div> <div class="field" style="grid-column:1/-1"><label>地址</label><input class="input"/></div> <div class="field"><label>税号</label><input class="input"/></div> <div class="field" style="grid-column:1/-1"><label>备注</label> <textarea class="input" rows="4" style="min-height:90px;resize:vertical" placeholder="例如：付款方式、账期、成本加点、开票要求等"></textarea></div></div>`);
var root_15 = from_html(`<!> <div class="card"><div class="toolbar"><form style="display:flex;gap:8px"><div class="search"><input class="input" placeholder="名称 / 联系人 / 电话 / 地址"/></div> <!> <button class="btn">搜索</button></form></div> <!></div> <!>`, 1);
function Customers($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const me = user_derived(() => ctx().state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const owner = untrack(() => ctx().state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  const showOwner = user_derived(() => get(isAdmin) && !owner);
  let kw = state(proxy(kw0));
  let ownerSel = state(proxy(owner));
  let list = state(proxy([]));
  let error = state("");
  let loading = state(true);
  let editing = state(null);
  let cf = state(proxy({
    name: "",
    contact: "",
    phone: "",
    fax: "",
    addr: "",
    tax_no: "",
    note: ""
  }));
  let saving = state(false);
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const p = new URLSearchParams();
      if (kw0) p.set("q", kw0);
      if (owner) p.set("owner", owner);
      set(list, await ctx().api("/customers" + (p.toString() ? "?" + p.toString() : "")), true);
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
    if (get(kw).trim()) p.set("q", get(kw).trim());
    if (get(ownerSel)) p.set("owner", get(ownerSel));
    ctx().nav("#/customers" + (p.toString() ? "?" + p.toString() : ""));
  }
  function openNew() {
    set(
      cf,
      {
        name: "",
        contact: "",
        phone: "",
        fax: "",
        addr: "",
        tax_no: "",
        note: ""
      },
      true
    );
    set(editing, { id: 0 }, true);
  }
  async function save() {
    set(saving, true);
    try {
      await ctx().api("/customers", { method: "POST", body: { ...get(cf) } });
      ctx().state.customers = await ctx().api("/customers");
      set(editing, null);
      ctx().toast("已保存");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    } finally {
      set(saving, false);
    }
  }
  function openRow(c) {
    ctx().nav("#/customer?id=" + c.id + (owner ? "&owner=" + owner : ""));
  }
  var fragment = root_15();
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
          if (owner) $$render(consequent);
          else $$render(alternate, -1);
        });
      }
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => owner ? "成员客户档案" : "客户档案");
    let $1 = user_derived(() => `共 ${get(list).length} 家 · ${owner ? "管理员查看指定成员的客户" : "每个账号只看自己的客户；开单时填客户名会自动建档"}`);
    let $2 = user_derived(() => !!owner);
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
  var form = child(div_2);
  var div_3 = child(form);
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
    var alternate_2 = ($$anchor2) => {
      var table = root_12();
      var node_5 = child(table);
      {
        var consequent_4 = ($$anchor3) => {
          var colgroup = root_6();
          append($$anchor3, colgroup);
        };
        var alternate_1 = ($$anchor3) => {
          var colgroup_1 = root_7();
          append($$anchor3, colgroup_1);
        };
        if_block(node_5, ($$render) => {
          if (get(showOwner)) $$render(consequent_4);
          else $$render(alternate_1, -1);
        });
      }
      var thead = sibling(node_5);
      var tr = child(thead);
      var node_6 = sibling(child(tr), 3);
      {
        var consequent_5 = ($$anchor3) => {
          var th = root_8();
          append($$anchor3, th);
        };
        if_block(node_6, ($$render) => {
          if (get(showOwner)) $$render(consequent_5);
        });
      }
      var tbody = sibling(thead);
      each(
        tbody,
        21,
        () => get(list),
        (c) => c.id,
        ($$anchor3, c) => {
          var tr_1 = root_10();
          var td = child(tr_1);
          var b = child(td);
          var text_2 = only_child(b, true);
          var div_6 = sibling(b);
          var text_3 = only_child(div_6, true);
          var td_1 = sibling(td);
          var text_4 = only_child(td_1, true);
          var td_2 = sibling(td_1);
          var text_5 = only_child(td_2, true);
          var node_7 = sibling(td_2);
          {
            var consequent_6 = ($$anchor4) => {
              var td_3 = root_9();
              var text_6 = only_child(td_3, true);
              template_effect(() => set_text(text_6, get(c).owner_name || get(c).owner_username || "—"));
              append($$anchor4, td_3);
            };
            if_block(node_7, ($$render) => {
              if (get(showOwner)) $$render(consequent_6);
            });
          }
          var td_4 = sibling(node_7);
          var text_7 = only_child(td_4, true);
          var td_5 = sibling(td_4);
          var text_8 = only_child(td_5);
          var td_6 = sibling(td_5);
          var text_9 = only_child(td_6, true);
          var td_7 = sibling(td_6);
          var a = only_child(td_7);
          template_effect(
            ($0) => {
              set_text(text_2, get(c).name);
              set_text(text_3, get(c).addr || "");
              set_text(text_4, get(c).contact || "—");
              set_text(text_5, get(c).phone || "—");
              set_text(text_7, get(c).doc_count);
              set_text(text_8, `￥${$0 ?? ""}`);
              set_text(text_9, get(c).last_date || "—");
              set_attribute(a, "href", `#/customer?id=${get(c).id}${owner ? "&owner=" + owner : ""}`);
            },
            [() => ctx().fmt(get(c).total_amount)]
          );
          delegated("click", tr_1, () => openRow(get(c)));
          delegated("click", a, (e) => e.stopPropagation());
          append($$anchor3, tr_1);
        },
        ($$anchor3) => {
          var tr_2 = root_11();
          var td_8 = only_child(tr_2);
          template_effect(() => set_attribute(td_8, "colspan", get(showOwner) ? 8 : 7));
          append($$anchor3, tr_2);
        }
      );
      append($$anchor2, table);
    };
    if_block(node_4, ($$render) => {
      if (get(error)) $$render(consequent_2);
      else if (get(loading) && !get(list).length) $$render(consequent_3, 1);
      else $$render(alternate_2, -1);
    });
  }
  var node_8 = sibling(div_1, 2);
  {
    var consequent_7 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_3 = root_13();
          var button_1 = first_child(fragment_3);
          var button_2 = sibling(button_1, 2);
          template_effect(() => button_2.disabled = get(saving));
          delegated("click", button_1, () => {
            set(editing, null);
          });
          delegated("click", button_2, save);
          append($$anchor3, fragment_3);
        };
        Modal($$anchor2, {
          title: "新增客户",
          wide: true,
          onclose: () => {
            set(editing, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_7 = root_14();
            var div_8 = child(div_7);
            var input_1 = sibling(child(div_8));
            var div_9 = sibling(div_8, 2);
            var input_2 = sibling(child(div_9));
            var div_10 = sibling(div_9, 2);
            var input_3 = sibling(child(div_10));
            var div_11 = sibling(div_10, 2);
            var input_4 = sibling(child(div_11));
            var div_12 = sibling(div_11, 2);
            var input_5 = sibling(child(div_12));
            var div_13 = sibling(div_12, 2);
            var input_6 = sibling(child(div_13));
            var div_14 = sibling(div_13, 2);
            var textarea = sibling(child(div_14), 2);
            bind_value(input_1, () => get(cf).name, ($$value) => get(cf).name = $$value);
            bind_value(input_2, () => get(cf).contact, ($$value) => get(cf).contact = $$value);
            bind_value(input_3, () => get(cf).phone, ($$value) => get(cf).phone = $$value);
            bind_value(input_4, () => get(cf).fax, ($$value) => get(cf).fax = $$value);
            bind_value(input_5, () => get(cf).addr, ($$value) => get(cf).addr = $$value);
            bind_value(input_6, () => get(cf).tax_no, ($$value) => get(cf).tax_no = $$value);
            bind_value(textarea, () => get(cf).note, ($$value) => get(cf).note = $$value);
            append($$anchor3, div_7);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_8, ($$render) => {
      if (get(editing)) $$render(consequent_7);
    });
  }
  event("submit", form, search);
  bind_value(input, () => get(kw), ($$value) => set(kw, $$value));
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Customers as default
};
