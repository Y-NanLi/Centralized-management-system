/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, B as Button, a as set, i as if_block, c as clsx, d as cn, e as set_class, f as set_attribute } from "./button.js";
import { o as onMount } from "./index-client.js";
import { g as get, b as append, p as pop, c as push, i as first_child, k as text, s as sibling, q as event, f as from_html, e as child, d as user_derived, n as next, r as reset, o as only_child, t as template_effect, j as set_text, m as delegated, h as delegate } from "./mount.js";
import { e as each } from "./each.js";
import { P as Page_head } from "./page-head.js";
import { C as Card } from "./card.js";
import { I as Input } from "./input.js";
import { S as Select } from "./select.js";
import { E as Empty } from "./empty.js";
import { d as tdRightCls, c as tdCls, r as rowClickCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
var root = from_html(`<!> <!>`, 1);
var root_1 = from_html(`<option> </option>`);
var root_2 = from_html(`<option>全部成员</option> <!>`, 1);
var root_3 = from_html(`<div class="p-4"><!></div>`);
var root_4 = from_html(`<a class="font-mono text-primary hover:underline"> </a>`);
var root_5 = from_html(`<span class="text-muted-foreground">未生成</span>`);
var root_6 = from_html(`<tr><td><div class="font-medium text-foreground"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></td><td> </td><td> </td><td> </td><td><!></td><td> </td><td><button type="button" class="text-[12px] text-primary hover:underline">编辑</button> <button type="button" class="ml-2.5 text-[12px] text-destructive hover:underline">删除</button></td></tr>`);
var root_7 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>配置名称</th><th>客户</th><th>合计（未税）</th><th>合计（含税）</th><th>关联报价单</th><th>更新时间</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_8 = from_html(`<form class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3"><div class="relative min-w-[220px] flex-1"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!> <!> <!></form> <!>`, 1);
var root_9 = from_html(`<div class="ui-v2"><!> <!></div>`);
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
  var div = root_9();
  var node = child(div);
  {
    let $0 = user_derived(() => `整机配件成本核算 · 共 ${get(list).length} 张 · 客户与货品库自动带出，加点后可直接生成报价单`);
    Page_head(node, {
      title: "配置成本表",
      get desc() {
        return get($0);
      },
      children: ($$anchor2, $$slotProps) => {
        var fragment = root();
        var node_1 = first_child(fragment);
        Button(node_1, {
          variant: "outline",
          href: "#/docs",
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text$1 = text("返回单据中心");
            append($$anchor3, text$1);
          },
          $$slots: { default: true }
        });
        var node_2 = sibling(node_1, 2);
        Button(node_2, {
          onclick: () => $$props.ctx.nav("#/cost/edit"),
          children: ($$anchor3, $$slotProps2) => {
            next();
            var text_1 = text("+ 配置成本表");
            append($$anchor3, text_1);
          },
          $$slots: { default: true }
        });
        append($$anchor2, fragment);
      },
      $$slots: { default: true }
    });
  }
  var node_3 = sibling(node, 2);
  Card(node_3, {
    padded: false,
    children: ($$anchor2, $$slotProps) => {
      var fragment_1 = root_8();
      var form = first_child(fragment_1);
      var div_1 = child(form);
      var node_4 = sibling(child(div_1), 2);
      Input(node_4, {
        class: "pl-8",
        placeholder: "配置名称 / 客户",
        get value() {
          return get(kw);
        },
        set value($$value) {
          set(kw, $$value, true);
        }
      });
      reset(div_1);
      var node_5 = sibling(div_1, 2);
      {
        var consequent = ($$anchor3) => {
          Select($$anchor3, {
            class: "w-[158px]",
            name: "owner",
            get value() {
              return get(owner);
            },
            set value($$value) {
              set(owner, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_3 = root_2();
              var option = first_child(fragment_3);
              option.value = option.__value = "";
              var node_6 = sibling(option, 2);
              each(node_6, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor5, o) => {
                var option_1 = root_1();
                var text_2 = only_child(option_1, true);
                var option_1_value = {};
                template_effect(
                  ($0) => {
                    set_text(text_2, get(o).display_name);
                    if (option_1_value !== (option_1_value = $0)) {
                      option_1.value = (option_1.__value = option_1_value) ?? "";
                    }
                  },
                  [() => String(get(o).id)]
                );
                append($$anchor5, option_1);
              });
              append($$anchor4, fragment_3);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_5, ($$render) => {
          if (get(isAdmin)) $$render(consequent);
        });
      }
      var node_7 = sibling(node_5, 2);
      Button(node_7, {
        type: "submit",
        size: "sm",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_3 = text("搜索");
          append($$anchor3, text_3);
        },
        $$slots: { default: true }
      });
      var node_8 = sibling(node_7, 2);
      {
        var consequent_1 = ($$anchor3) => {
          Button($$anchor3, {
            variant: "ghost",
            size: "sm",
            href: "#/cost",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_4 = text("重置");
              append($$anchor4, text_4);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_8, ($$render) => {
          if (kw0 || owner0) $$render(consequent_1);
        });
      }
      reset(form);
      var node_9 = sibling(form, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var div_2 = root_3();
          var node_10 = child(div_2);
          Empty(node_10, {
            title: "加载失败",
            get desc() {
              return get(error);
            },
            icon: true
          });
          reset(div_2);
          append($$anchor3, div_2);
        };
        var consequent_3 = ($$anchor3) => {
          var div_3 = root_3();
          var node_11 = child(div_3);
          Empty(node_11, { title: "正在加载成本表…" });
          reset(div_3);
          append($$anchor3, div_3);
        };
        var consequent_4 = ($$anchor3) => {
          var div_4 = root_3();
          var node_12 = child(div_4);
          Empty(node_12, {
            title: "还没有成本表",
            desc: "点右上角「配置成本表」新建，配件和单价可从货品库直接带出",
            icon: true
          });
          reset(div_4);
          append($$anchor3, div_4);
        };
        var alternate_1 = ($$anchor3) => {
          var div_5 = root_7();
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
          reset(tr);
          reset(thead);
          var tbody = sibling(thead);
          each(tbody, 21, () => get(list), (c) => c.id, ($$anchor4, c) => {
            var tr_1 = root_6();
            var td = child(tr_1);
            var div_6 = child(td);
            var text_5 = only_child(div_6, true);
            var div_7 = sibling(div_6, 2);
            var text_6 = only_child(div_7, true);
            reset(td);
            var td_1 = sibling(td);
            var text_7 = only_child(td_1, true);
            var td_2 = sibling(td_1);
            var text_8 = only_child(td_2, true);
            var td_3 = sibling(td_2);
            var text_9 = only_child(td_3, true);
            var td_4 = sibling(td_3);
            var node_13 = child(td_4);
            {
              var consequent_5 = ($$anchor5) => {
                var a = root_4();
                var text_10 = only_child(a, true);
                template_effect(() => {
                  set_attribute(a, "href", `#/doc?id=${get(c).quote_id}`);
                  set_text(text_10, get(c).quote_no);
                });
                delegated("click", a, (e) => e.stopPropagation());
                append($$anchor5, a);
              };
              var alternate = ($$anchor5) => {
                var span = root_5();
                append($$anchor5, span);
              };
              if_block(node_13, ($$render) => {
                if (get(c).quote_no) $$render(consequent_5);
                else $$render(alternate, -1);
              });
            }
            reset(td_4);
            var td_5 = sibling(td_4);
            var text_11 = only_child(td_5, true);
            var td_6 = sibling(td_5);
            var button = child(td_6);
            var button_1 = sibling(button, 2);
            reset(td_6);
            reset(tr_1);
            template_effect(
              ($0, $1, $2, $3, $4, $5, $6, $7) => {
                set_class(tr_1, 1, clsx(rowClickCls));
                set_class(td, 1, clsx(tdCls));
                set_text(text_5, get(c).name);
                set_text(text_6, get(c).owner_name || get(c).owner_username || "");
                set_class(td_1, 1, clsx(tdCls));
                set_text(text_7, get(c).customer_name || "—");
                set_class(td_2, 1, $0);
                set_text(text_8, $1);
                set_class(td_3, 1, $2);
                set_text(text_9, $3);
                set_class(td_4, 1, $4);
                set_class(td_5, 1, $5);
                set_text(text_11, $6);
                set_class(td_6, 1, $7);
              },
              [
                () => clsx(cn(tdRightCls, "text-foreground/75")),
                () => $$props.ctx.fmt(get(c).total_net),
                () => clsx(cn(tdRightCls, "font-semibold")),
                () => $$props.ctx.fmt(get(c).total_gross),
                () => clsx(cn(tdCls, "whitespace-nowrap text-[12px]")),
                () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                () => (get(c).updated_at || "").slice(0, 16).replace("T", " "),
                () => clsx(cn(tdRightCls, "whitespace-nowrap"))
              ]
            );
            delegated("click", tr_1, () => openEdit(get(c).id));
            delegated("click", button, (e) => {
              e.preventDefault();
              e.stopPropagation();
              openEdit(get(c).id);
            });
            delegated("click", button_1, (e) => del(get(c), e));
            append($$anchor4, tr_1);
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
            set_class(th_4, 1, clsx(thCls));
            set_class(th_5, 1, clsx(thCls));
            set_class(th_6, 1, clsx(thRightCls));
          });
          append($$anchor3, div_5);
        };
        if_block(node_9, ($$render) => {
          if (get(error)) $$render(consequent_2);
          else if (get(loading) && !get(list).length) $$render(consequent_3, 1);
          else if (!get(list).length) $$render(consequent_4, 2);
          else $$render(alternate_1, -1);
        });
      }
      event("submit", form, search);
      append($$anchor2, fragment_1);
    },
    $$slots: { default: true }
  });
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Cost as default
};
