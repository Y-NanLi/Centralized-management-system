/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { I as prop, u as untrack, s as state, p as proxy, a as user_effect, C as Card, i as if_block, b as append, c as pop, d as push, D as comment, l as first_child, g as get, J as Input, e as set, B as Button, H as text, K as event, m as sibling, f as from_html, h as user_derived, j as child, w as next, r as reset, n as each, o as only_child, t as template_effect, q as set_text, x as clsx, y as cn, z as set_class, G as set_attribute, F as delegated, k as delegate, L as Label } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { T as Textarea } from "./textarea.js";
import { E as Empty } from "./empty.js";
import { D as Dialog } from "./dialog.js";
import { c as tdCls, d as tdRightCls, r as rowClickCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
var root = from_html(`<span class="text-[12px] text-muted-foreground">正在查看成员客户，新增客户请切回“全部成员”</span>`);
var root_1 = from_html(`<option> </option>`);
var root_2 = from_html(`<option>全部成员</option> <!>`, 1);
var root_3 = from_html(`<div class="p-4"><!></div>`);
var root_4 = from_html(`<th>归属人</th>`);
var root_5 = from_html(`<div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div>`);
var root_6 = from_html(`<td> </td>`);
var root_7 = from_html(`<button type="button" class="ml-2 text-[12px] text-primary hover:underline">编辑</button>`);
var root_8 = from_html(`<tr><td><div class="font-medium text-foreground"> </div> <!></td><td> </td><td> </td><td> </td><!><td> </td><td> </td><td> </td><td><a class="text-[12px] text-primary hover:underline">详情</a> <!></td></tr>`);
var root_9 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>客户名称</th><th>简称</th><th>联系人</th><th>电话</th><!><th>单据数</th><th>累计金额</th><th>最近单据</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_10 = from_html(`<div class="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-2.5"><span class="text-[12px] tabular-nums text-muted-foreground"> </span> <!> <!></div>`);
var root_11 = from_html(`<form class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3"><div class="relative min-w-[220px] flex-1"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!> <!> <!></form> <!> <!>`, 1);
var root_12 = from_html(`<!> <!>`, 1);
var root_13 = from_html(`客户名称 <span class="text-destructive">*</span>`, 1);
var root_14 = from_html(`<p class="text-[11.5px] text-destructive">请填写客户名称</p>`);
var root_15 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div>`);
var root_16 = from_html(`<div class="ui-v2"><!> <!> <!></div>`);
function Customers($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const me = user_derived(() => ctx().state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const owner = untrack(() => ctx().state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  const page0 = untrack(() => Math.max(1, Number($$props.params.get("page") || 1) || 1));
  const showOwner = user_derived(() => get(isAdmin) && !owner);
  let kw = state(proxy(kw0));
  let ownerSel = state(proxy(owner));
  let list = state(proxy([]));
  let totalCount = state(0);
  let pages = state(1);
  let error = state("");
  let loading = state(true);
  let editing = state(null);
  let cf = state(proxy({
    name: "",
    short_name: "",
    contact: "",
    phone: "",
    fax: "",
    addr: "",
    tax_no: "",
    bank_name: "",
    bank_account: "",
    note: ""
  }));
  let saving = state(false);
  let invalid = state(false);
  const emptyCf = {
    name: "",
    short_name: "",
    contact: "",
    phone: "",
    fax: "",
    addr: "",
    tax_no: "",
    bank_name: "",
    bank_account: "",
    note: ""
  };
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const p = new URLSearchParams();
      if (kw0) p.set("q", kw0);
      if (owner) p.set("owner", owner);
      p.set("page", String(page0));
      p.set("page_size", "50");
      const res = await ctx().api("/customers?" + p.toString());
      set(list, Array.isArray(res) ? res : res?.items || [], true);
      set(totalCount, Array.isArray(res) ? get(list).length : Number(res?.total || 0), true);
      set(pages, Array.isArray(res) ? 1 : Number(res?.pages || 1), true);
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
  function pageHref(n) {
    const p = new URLSearchParams();
    if (kw0) p.set("q", kw0);
    if (owner) p.set("owner", owner);
    p.set("page", String(n));
    return "#/customers?" + p.toString();
  }
  function openNew() {
    set(cf, { ...emptyCf }, true);
    set(invalid, false);
    set(editing, { id: 0 }, true);
  }
  function openEdit(c) {
    set(
      cf,
      {
        name: String(c.name || ""),
        short_name: String(c.short_name || ""),
        contact: String(c.contact || ""),
        phone: String(c.phone || ""),
        fax: String(c.fax || ""),
        addr: String(c.addr || ""),
        tax_no: String(c.tax_no || ""),
        bank_name: String(c.bank_name || ""),
        bank_account: String(c.bank_account || ""),
        note: String(c.note || "")
      },
      true
    );
    set(invalid, false);
    set(editing, { id: c.id }, true);
  }
  async function save() {
    if (!get(cf).name.trim()) {
      set(invalid, true);
      return;
    }
    set(saving, true);
    try {
      if (get(editing) && get(editing).id) await ctx().api("/customers/" + get(editing).id, { method: "PUT", body: { ...get(cf) } });
      else await ctx().api("/customers", { method: "POST", body: { ...get(cf) } });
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
  const total = user_derived(() => get(list).reduce((s, c) => s + Number(c.total_amount || 0), 0));
  const fieldCls = "space-y-1.5";
  var div = root_16();
  var node = child(div);
  {
    let $0 = user_derived(() => owner ? "成员客户档案" : "客户档案");
    let $1 = user_derived(() => `共 ${get(list).length} 家 · 累计 ${ctx().fmt(get(total))} · ${owner ? "管理员查看指定成员的客户" : "每个账号只看自己的客户；开单时填客户名会自动建档"}`);
    Page_head(node, {
      get title() {
        return get($0);
      },
      get desc() {
        return get($1);
      },
      children: ($$anchor2, $$slotProps) => {
        var fragment = comment();
        var node_1 = first_child(fragment);
        {
          var consequent = ($$anchor3) => {
            var span = root();
            append($$anchor3, span);
          };
          var alternate = ($$anchor3) => {
            Button($$anchor3, {
              onclick: openNew,
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text$1 = text("+ 新增客户");
                append($$anchor4, text$1);
              },
              $$slots: { default: true }
            });
          };
          if_block(node_1, ($$render) => {
            if (owner) $$render(consequent);
            else $$render(alternate, -1);
          });
        }
        append($$anchor2, fragment);
      },
      $$slots: { default: true }
    });
  }
  var node_2 = sibling(node, 2);
  Card(node_2, {
    padded: false,
    children: ($$anchor2, $$slotProps) => {
      var fragment_2 = root_11();
      var form = first_child(fragment_2);
      var div_1 = child(form);
      var node_3 = sibling(child(div_1), 2);
      Input(node_3, {
        class: "pl-8",
        placeholder: "名称 / 联系人 / 电话 / 地址",
        get value() {
          return get(kw);
        },
        set value($$value) {
          set(kw, $$value, true);
        }
      });
      reset(div_1);
      var node_4 = sibling(div_1, 2);
      {
        var consequent_1 = ($$anchor3) => {
          Select($$anchor3, {
            class: "w-[158px]",
            get value() {
              return get(ownerSel);
            },
            set value($$value) {
              set(ownerSel, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_4 = root_2();
              var option = first_child(fragment_4);
              option.value = option.__value = "";
              var node_5 = sibling(option, 2);
              each(node_5, 17, () => ctx().state.owners, (o) => o.id, ($$anchor5, o) => {
                var option_1 = root_1();
                var text_1 = only_child(option_1);
                var option_1_value = {};
                template_effect(
                  ($0) => {
                    set_text(text_1, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                    if (option_1_value !== (option_1_value = $0)) {
                      option_1.value = (option_1.__value = option_1_value) ?? "";
                    }
                  },
                  [() => String(get(o).id)]
                );
                append($$anchor5, option_1);
              });
              append($$anchor4, fragment_4);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_4, ($$render) => {
          if (get(isAdmin)) $$render(consequent_1);
        });
      }
      var node_6 = sibling(node_4, 2);
      Button(node_6, {
        type: "submit",
        size: "sm",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_2 = text("搜索");
          append($$anchor3, text_2);
        },
        $$slots: { default: true }
      });
      var node_7 = sibling(node_6, 2);
      {
        var consequent_2 = ($$anchor3) => {
          Button($$anchor3, {
            variant: "ghost",
            size: "sm",
            href: "#/customers",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_3 = text("重置");
              append($$anchor4, text_3);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_7, ($$render) => {
          if (kw0 || owner) $$render(consequent_2);
        });
      }
      reset(form);
      var node_8 = sibling(form, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_2 = root_3();
          var node_9 = child(div_2);
          Empty(node_9, {
            title: "加载失败",
            get desc() {
              return get(error);
            },
            icon: true
          });
          reset(div_2);
          append($$anchor3, div_2);
        };
        var consequent_4 = ($$anchor3) => {
          var div_3 = root_3();
          var node_10 = child(div_3);
          Empty(node_10, { title: "正在加载客户…" });
          reset(div_3);
          append($$anchor3, div_3);
        };
        var consequent_5 = ($$anchor3) => {
          var div_4 = root_3();
          var node_11 = child(div_4);
          Empty(node_11, { title: "还没有客户", desc: "新建单据时填客户名会自动建档，也可以点右上角新增", icon: true });
          reset(div_4);
          append($$anchor3, div_4);
        };
        var alternate_1 = ($$anchor3) => {
          var div_5 = root_9();
          var table = child(div_5);
          var thead = child(table);
          var tr = child(thead);
          var th = child(tr);
          var th_1 = sibling(th);
          var th_2 = sibling(th_1);
          var th_3 = sibling(th_2);
          var node_12 = sibling(th_3);
          {
            var consequent_6 = ($$anchor4) => {
              var th_4 = root_4();
              template_effect(() => set_class(th_4, 1, clsx(thCls)));
              append($$anchor4, th_4);
            };
            if_block(node_12, ($$render) => {
              if (get(showOwner)) $$render(consequent_6);
            });
          }
          var th_5 = sibling(node_12);
          var th_6 = sibling(th_5);
          var th_7 = sibling(th_6);
          var th_8 = sibling(th_7);
          reset(tr);
          reset(thead);
          var tbody = sibling(thead);
          each(tbody, 21, () => get(list), (c) => c.id, ($$anchor4, c) => {
            var tr_1 = root_8();
            var td = child(tr_1);
            var div_6 = child(td);
            var text_4 = only_child(div_6, true);
            var node_13 = sibling(div_6, 2);
            {
              var consequent_7 = ($$anchor5) => {
                var div_7 = root_5();
                var text_5 = only_child(div_7, true);
                template_effect(() => set_text(text_5, get(c).addr));
                append($$anchor5, div_7);
              };
              if_block(node_13, ($$render) => {
                if (get(c).addr) $$render(consequent_7);
              });
            }
            reset(td);
            var td_1 = sibling(td);
            var text_6 = only_child(td_1, true);
            var td_2 = sibling(td_1);
            var text_7 = only_child(td_2, true);
            var td_3 = sibling(td_2);
            var text_8 = only_child(td_3, true);
            var node_14 = sibling(td_3);
            {
              var consequent_8 = ($$anchor5) => {
                var td_4 = root_6();
                var text_9 = only_child(td_4, true);
                template_effect(
                  ($0) => {
                    set_class(td_4, 1, $0);
                    set_text(text_9, get(c).owner_name || get(c).owner_username || "—");
                  },
                  [() => clsx(cn(tdCls, "text-[12px] text-muted-foreground"))]
                );
                append($$anchor5, td_4);
              };
              if_block(node_14, ($$render) => {
                if (get(showOwner)) $$render(consequent_8);
              });
            }
            var td_5 = sibling(node_14);
            var text_10 = only_child(td_5, true);
            var td_6 = sibling(td_5);
            var text_11 = only_child(td_6, true);
            var td_7 = sibling(td_6);
            var text_12 = only_child(td_7, true);
            var td_8 = sibling(td_7);
            var a = child(td_8);
            var node_15 = sibling(a, 2);
            {
              var consequent_9 = ($$anchor5) => {
                var button = root_7();
                delegated("click", button, (e) => {
                  e.stopPropagation();
                  openEdit(get(c));
                });
                append($$anchor5, button);
              };
              if_block(node_15, ($$render) => {
                if (!owner) $$render(consequent_9);
              });
            }
            reset(td_8);
            reset(tr_1);
            template_effect(
              ($0, $1, $2, $3, $4, $5) => {
                set_class(tr_1, 1, clsx(rowClickCls));
                set_class(td, 1, clsx(tdCls));
                set_text(text_4, get(c).name);
                set_class(td_1, 1, clsx(tdCls));
                set_text(text_6, get(c).short_name || "—");
                set_class(td_2, 1, clsx(tdCls));
                set_text(text_7, get(c).contact || "—");
                set_class(td_3, 1, $0);
                set_text(text_8, get(c).phone || "—");
                set_class(td_5, 1, $1);
                set_text(text_10, get(c).doc_count);
                set_class(td_6, 1, $2);
                set_text(text_11, $3);
                set_class(td_7, 1, $4);
                set_text(text_12, get(c).last_date || "—");
                set_class(td_8, 1, $5);
                set_attribute(a, "href", `#/customer?id=${get(c).id}${owner ? "&owner=" + owner : ""}`);
              },
              [
                () => clsx(cn(tdCls, "tabular-nums text-foreground/80")),
                () => clsx(cn(tdRightCls, "tabular-nums")),
                () => clsx(cn(tdRightCls, "tabular-nums")),
                () => ctx().fmt(get(c).total_amount),
                () => clsx(cn(tdCls, "tabular-nums text-[12px] text-muted-foreground")),
                () => clsx(cn(tdRightCls, "whitespace-nowrap"))
              ]
            );
            delegated("click", tr_1, () => openRow(get(c)));
            delegated("click", a, (e) => e.stopPropagation());
            append($$anchor4, tr_1);
          });
          reset(tbody);
          reset(table);
          reset(div_5);
          template_effect(() => {
            set_class(table, 1, clsx(tableCls));
            set_class(th, 1, clsx(thCls));
            set_class(th_1, 1, clsx(thCls));
            set_class(th_2, 1, clsx(thCls));
            set_class(th_3, 1, clsx(thCls));
            set_class(th_5, 1, clsx(thRightCls));
            set_class(th_6, 1, clsx(thRightCls));
            set_class(th_7, 1, clsx(thCls));
            set_class(th_8, 1, clsx(thRightCls));
          });
          append($$anchor3, div_5);
        };
        if_block(node_8, ($$render) => {
          if (get(error)) $$render(consequent_3);
          else if (get(loading) && !get(list).length) $$render(consequent_4, 1);
          else if (!get(list).length) $$render(consequent_5, 2);
          else $$render(alternate_1, -1);
        });
      }
      var node_16 = sibling(node_8, 2);
      {
        var consequent_12 = ($$anchor3) => {
          var div_8 = root_10();
          var span_1 = child(div_8);
          var text_13 = only_child(span_1);
          var node_17 = sibling(span_1, 2);
          {
            var consequent_10 = ($$anchor4) => {
              {
                let $0 = user_derived(() => pageHref(page0 - 1));
                Button($$anchor4, {
                  variant: "outline",
                  size: "sm",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_14 = text("上一页");
                    append($$anchor5, text_14);
                  },
                  $$slots: { default: true }
                });
              }
            };
            if_block(node_17, ($$render) => {
              if (page0 > 1) $$render(consequent_10);
            });
          }
          var node_18 = sibling(node_17, 2);
          {
            var consequent_11 = ($$anchor4) => {
              {
                let $0 = user_derived(() => pageHref(page0 + 1));
                Button($$anchor4, {
                  variant: "outline",
                  size: "sm",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_15 = text("下一页");
                    append($$anchor5, text_15);
                  },
                  $$slots: { default: true }
                });
              }
            };
            if_block(node_18, ($$render) => {
              if (page0 < get(pages)) $$render(consequent_11);
            });
          }
          reset(div_8);
          template_effect(() => set_text(text_13, `第 ${page0 ?? ""} / ${get(pages) ?? ""} 页 · 共 ${get(totalCount) ?? ""} 家`));
          append($$anchor3, div_8);
        };
        if_block(node_16, ($$render) => {
          if (get(pages) > 1) $$render(consequent_12);
        });
      }
      event("submit", form, search);
      append($$anchor2, fragment_2);
    },
    $$slots: { default: true }
  });
  var node_19 = sibling(node_2, 2);
  {
    var consequent_14 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_9 = root_12();
          var node_20 = first_child(fragment_9);
          Button(node_20, {
            variant: "outline",
            onclick: () => set(editing, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_16 = text("取消");
              append($$anchor4, text_16);
            },
            $$slots: { default: true }
          });
          var node_21 = sibling(node_20, 2);
          Button(node_21, {
            get disabled() {
              return get(saving);
            },
            onclick: save,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_17 = text();
              template_effect(() => set_text(text_17, get(saving) ? "保存中…" : "保存"));
              append($$anchor4, text_17);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_9);
        };
        let $0 = user_derived(() => get(editing).id ? "编辑客户" : "新增客户");
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          desc: "名称必填，其余可后补；简称会用在导出 PDF / Word / Excel 的文件名里",
          wide: true,
          onclose: () => set(editing, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_9 = root_15();
            var div_10 = child(div_9);
            set_class(div_10, 1, clsx(fieldCls));
            var node_22 = child(div_10);
            Label(node_22, {
              for: "cf-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_11 = root_13();
                next();
                append($$anchor4, fragment_11);
              },
              $$slots: { default: true }
            });
            var node_23 = sibling(node_22, 2);
            {
              let $02 = user_derived(() => get(invalid) && !get(cf).name.trim() ? "border-destructive" : "");
              Input(node_23, {
                id: "cf-name",
                get class() {
                  return get($02);
                },
                get value() {
                  return get(cf).name;
                },
                set value($$value) {
                  get(cf).name = $$value;
                }
              });
            }
            var node_24 = sibling(node_23, 2);
            {
              var consequent_13 = ($$anchor4) => {
                var p_1 = root_14();
                append($$anchor4, p_1);
              };
              var d = user_derived(() => get(invalid) && !get(cf).name.trim());
              if_block(node_24, ($$render) => {
                if (get(d)) $$render(consequent_13);
              });
            }
            reset(div_10);
            var div_11 = sibling(div_10, 2);
            set_class(div_11, 1, clsx(fieldCls));
            var node_25 = child(div_11);
            Label(node_25, {
              for: "cf-short",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_18 = text("简称");
                append($$anchor4, text_18);
              },
              $$slots: { default: true }
            });
            var node_26 = sibling(node_25, 2);
            Input(node_26, {
              id: "cf-short",
              maxlength: 20,
              placeholder: "如「鹿鸣」，导出文件名用「简称-单据号」",
              get value() {
                return get(cf).short_name;
              },
              set value($$value) {
                get(cf).short_name = $$value;
              }
            });
            reset(div_11);
            var div_12 = sibling(div_11, 2);
            set_class(div_12, 1, clsx(fieldCls));
            var node_27 = child(div_12);
            Label(node_27, {
              for: "cf-contact",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_19 = text("联系人");
                append($$anchor4, text_19);
              },
              $$slots: { default: true }
            });
            var node_28 = sibling(node_27, 2);
            Input(node_28, {
              id: "cf-contact",
              get value() {
                return get(cf).contact;
              },
              set value($$value) {
                get(cf).contact = $$value;
              }
            });
            reset(div_12);
            var div_13 = sibling(div_12, 2);
            set_class(div_13, 1, clsx(fieldCls));
            var node_29 = child(div_13);
            Label(node_29, {
              for: "cf-phone",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_20 = text("电话");
                append($$anchor4, text_20);
              },
              $$slots: { default: true }
            });
            var node_30 = sibling(node_29, 2);
            Input(node_30, {
              id: "cf-phone",
              get value() {
                return get(cf).phone;
              },
              set value($$value) {
                get(cf).phone = $$value;
              }
            });
            reset(div_13);
            var div_14 = sibling(div_13, 2);
            set_class(div_14, 1, clsx(fieldCls));
            var node_31 = child(div_14);
            Label(node_31, {
              for: "cf-tax",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_21 = text("税号");
                append($$anchor4, text_21);
              },
              $$slots: { default: true }
            });
            var node_32 = sibling(node_31, 2);
            Input(node_32, {
              id: "cf-tax",
              get value() {
                return get(cf).tax_no;
              },
              set value($$value) {
                get(cf).tax_no = $$value;
              }
            });
            reset(div_14);
            var div_15 = sibling(div_14, 2);
            set_class(div_15, 1, clsx(fieldCls));
            var node_33 = child(div_15);
            Label(node_33, {
              for: "cf-fax",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_22 = text("传真");
                append($$anchor4, text_22);
              },
              $$slots: { default: true }
            });
            var node_34 = sibling(node_33, 2);
            Input(node_34, {
              id: "cf-fax",
              get value() {
                return get(cf).fax;
              },
              set value($$value) {
                get(cf).fax = $$value;
              }
            });
            reset(div_15);
            var div_16 = sibling(div_15, 2);
            var node_35 = child(div_16);
            Label(node_35, {
              for: "cf-addr",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_23 = text("地址");
                append($$anchor4, text_23);
              },
              $$slots: { default: true }
            });
            var node_36 = sibling(node_35, 2);
            Input(node_36, {
              id: "cf-addr",
              get value() {
                return get(cf).addr;
              },
              set value($$value) {
                get(cf).addr = $$value;
              }
            });
            reset(div_16);
            var div_17 = sibling(div_16, 2);
            set_class(div_17, 1, clsx(fieldCls));
            var node_37 = child(div_17);
            Label(node_37, {
              for: "cf-bank",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_24 = text("开户行");
                append($$anchor4, text_24);
              },
              $$slots: { default: true }
            });
            var node_38 = sibling(node_37, 2);
            Input(node_38, {
              id: "cf-bank",
              maxlength: 100,
              placeholder: "如：中国建设银行苏州分行营业部",
              get value() {
                return get(cf).bank_name;
              },
              set value($$value) {
                get(cf).bank_name = $$value;
              }
            });
            reset(div_17);
            var div_18 = sibling(div_17, 2);
            set_class(div_18, 1, clsx(fieldCls));
            var node_39 = child(div_18);
            Label(node_39, {
              for: "cf-account",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_25 = text("对公账户");
                append($$anchor4, text_25);
              },
              $$slots: { default: true }
            });
            var node_40 = sibling(node_39, 2);
            Input(node_40, {
              id: "cf-account",
              class: "tabular-nums",
              maxlength: 60,
              placeholder: "如：3225010123456789",
              get value() {
                return get(cf).bank_account;
              },
              set value($$value) {
                get(cf).bank_account = $$value;
              }
            });
            reset(div_18);
            var div_19 = sibling(div_18, 2);
            var node_41 = child(div_19);
            Label(node_41, {
              for: "cf-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_26 = text("备注");
                append($$anchor4, text_26);
              },
              $$slots: { default: true }
            });
            var node_42 = sibling(node_41, 2);
            Textarea(node_42, {
              id: "cf-note",
              rows: 4,
              placeholder: "例如：付款方式、账期、成本加点、开票要求等",
              get value() {
                return get(cf).note;
              },
              set value($$value) {
                get(cf).note = $$value;
              }
            });
            reset(div_19);
            reset(div_9);
            template_effect(
              ($02, $1) => {
                set_class(div_16, 1, $02);
                set_class(div_19, 1, $1);
              },
              [
                () => clsx(cn(fieldCls, "sm:col-span-2")),
                () => clsx(cn(fieldCls, "sm:col-span-2"))
              ]
            );
            append($$anchor3, div_9);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_19, ($$render) => {
      if (get(editing)) $$render(consequent_14);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Customers as default
};
