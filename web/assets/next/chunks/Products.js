/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { H as prop, u as untrack, s as state, p as proxy, a as user_effect, C as Card, i as if_block, b as append, c as pop, d as push, y as comment, l as first_child, g as get, I as Input, e as set, B as Button, J as text, K as event, m as sibling, f as from_html, h as user_derived, j as child, w as next, r as reset, n as each, o as only_child, t as template_effect, q as set_text, z as clsx, A as cn, E as set_class, G as set_attribute, F as delegated, k as delegate, L as Label } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { B as Bulkbar, C as Check } from "./bulkbar.js";
import { e as rowCls, c as tdCls, d as tdRightCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
var root = from_html(`<span class="text-[12px] text-muted-foreground">正在查看成员货品，新增货品请切回“全部成员”</span>`);
var root_1 = from_html(`<option> </option>`);
var root_2 = from_html(`<option>全部成员</option> <!>`, 1);
var root_3 = from_html(`<div class="border-b border-border px-4 py-2.5"><!></div>`);
var root_4 = from_html(`<div class="p-4"><!></div>`);
var root_5 = from_html(`<th><!></th>`);
var root_6 = from_html(`<td><!></td>`);
var root_7 = from_html(`<tr><!><td> </td><td> </td><td> </td><td> </td><td> </td><td> </td><td> </td><td> </td><td><button type="button" class="text-[12px] text-primary hover:underline">编辑</button> <button type="button" class="ml-2.5 text-[12px] text-destructive hover:underline">删除</button></td></tr>`);
var root_8 = from_html(`<div class="overflow-x-auto"><table><thead><tr><!><th>品名</th><th>规格型号</th><th>单位</th><th>成本价</th><th>参考单价</th><th>价格更新时间</th><th>备注</th><th>创建人</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_9 = from_html(`<div class="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-2.5"><span class="text-[12px] tabular-nums text-muted-foreground"> </span> <!> <!></div>`);
var root_10 = from_html(`<form class="flex flex-wrap items-center gap-2 border-b border-border px-4 py-3"><div class="relative min-w-[220px] flex-1"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!> <!> <!></form> <!> <!> <!>`, 1);
var root_11 = from_html(`<!> <!>`, 1);
var root_12 = from_html(`品名 <span class="text-destructive">*</span>`, 1);
var root_13 = from_html(`<p class="text-[11.5px] text-destructive">请填写品名</p>`);
var root_14 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div>`);
var root_15 = from_html(`<div class="ui-v2"><!> <!> <!></div>`);
function Products($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const me = user_derived(() => ctx().state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const isGuest = user_derived(() => get(me)?.role === "guest");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const owner0 = untrack(() => ctx().state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  const page0 = untrack(() => Math.max(1, Number($$props.params.get("page") || 1) || 1));
  let kw = state(proxy(kw0));
  let ownerSel = state(proxy(owner0));
  let list = state(proxy([]));
  let total = state(0);
  let pages = state(1);
  let error = state("");
  let loading = state(true);
  let editing = state(null);
  let form = state(proxy({ name: "", spec: "", unit: "", cost: "", price: "", note: "" }));
  let saving = state(false);
  let invalid = state(false);
  const desc = user_derived(() => owner0 ? "管理员查看指定成员创建的货品" : get(isGuest) ? "全系统共享；游客可以新增和修改货品，删除需要先登录账户" : "全系统共享；所有人都可以修改或删除货品，开单时输规格即可带出品名与单价");
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const qs = new URLSearchParams();
      if (kw0) qs.set("q", kw0);
      if (owner0) qs.set("owner", owner0);
      qs.set("page", String(page0));
      qs.set("page_size", "50");
      const res = await ctx().api("/products?" + qs.toString());
      set(list, Array.isArray(res) ? res : res?.items || [], true);
      set(total, Array.isArray(res) ? get(list).length : Number(res?.total || 0), true);
      set(pages, Array.isArray(res) ? 1 : Number(res?.pages || 1), true);
    } catch (e) {
      set(error, String(e?.message || e || "加载失败"), true);
    } finally {
      set(loading, false);
      set(sel, get(sel).filter((id) => get(list).some((p) => Number(p.id) === id)), true);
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
  function pageHref(n) {
    const qs = new URLSearchParams();
    if (kw0) qs.set("q", kw0);
    if (owner0) qs.set("owner", owner0);
    qs.set("page", String(n));
    return "#/products?" + qs.toString();
  }
  function openNew() {
    set(form, { name: "", spec: "", unit: "", cost: "", price: "", note: "" }, true);
    set(invalid, false);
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
    set(invalid, false);
    set(editing, p, true);
  }
  async function save() {
    if (!get(form).name.trim()) {
      set(invalid, true);
      return;
    }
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
  const fieldCls = "space-y-1.5";
  let sel = state(proxy([]));
  const selSet = user_derived(() => new Set(get(sel)));
  const selAll = user_derived(() => get(list).length > 0 && get(list).every((p) => get(selSet).has(Number(p.id))));
  const selSome = user_derived(() => get(sel).length > 0 && !get(selAll));
  function toggle(id) {
    set(
      sel,
      get(sel).includes(id) ? get(sel).filter((x) => x !== id) : get(sel).concat(id),
      true
    );
  }
  function selectAll() {
    set(sel, get(list).map((p) => Number(p.id)), true);
  }
  function clearSel() {
    set(sel, [], true);
  }
  async function bulkDel() {
    if (!get(sel).length) return;
    if (!await ctx().confirmBox(`确定删除选中的 ${get(sel).length} 条货品？删除后不在货品库显示，历史单据里的明细不受影响。`, "批量删除")) return;
    try {
      const r = await ctx().api("/products/batch-delete", { method: "POST", body: { ids: get(sel) } });
      const failed = r && r.failed || [];
      if (failed.length) {
        const why = failed.slice(0, 2).map((x) => x.reason).join("；");
        ctx().toast(`已删除 ${r.done} 条，${failed.length} 条没删成：${why}`, true);
      } else {
        ctx().toast(`已删除 ${r.done} 条货品`);
      }
      set(sel, [], true);
      ctx().state.products = await ctx().api("/products");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  var div = root_15();
  var node = child(div);
  {
    let $0 = user_derived(() => owner0 ? "成员货品库" : "货品库");
    let $1 = user_derived(() => `共 ${get(list).length} 条 · ${get(desc)}`);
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
                var text$1 = text("+ 新增货品");
                append($$anchor4, text$1);
              },
              $$slots: { default: true }
            });
          };
          if_block(node_1, ($$render) => {
            if (owner0) $$render(consequent);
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
      var fragment_2 = root_10();
      var form_1 = first_child(fragment_2);
      var div_1 = child(form_1);
      var node_3 = sibling(child(div_1), 2);
      Input(node_3, {
        class: "pl-8",
        placeholder: "品名 / 规格",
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
            href: "#/products",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_3 = text("重置");
              append($$anchor4, text_3);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_7, ($$render) => {
          if (kw0 || owner0) $$render(consequent_2);
        });
      }
      reset(form_1);
      var node_8 = sibling(form_1, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_2 = root_3();
          var node_9 = child(div_2);
          Bulkbar(node_9, {
            get count() {
              return get(sel).length;
            },
            get total() {
              return get(list).length;
            },
            unit: "条",
            onall: selectAll,
            onclear: clearSel,
            children: ($$anchor4, $$slotProps2) => {
              Button($$anchor4, {
                variant: "destructive",
                size: "xs",
                onclick: bulkDel,
                children: ($$anchor5, $$slotProps3) => {
                  next();
                  var text_4 = text("批量删除");
                  append($$anchor5, text_4);
                },
                $$slots: { default: true }
              });
            },
            $$slots: { default: true }
          });
          reset(div_2);
          append($$anchor3, div_2);
        };
        if_block(node_8, ($$render) => {
          if (get(sel).length && !get(isGuest)) $$render(consequent_3);
        });
      }
      var node_10 = sibling(node_8, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var div_3 = root_4();
          var node_11 = child(div_3);
          Empty(node_11, {
            title: "加载失败",
            get desc() {
              return get(error);
            },
            icon: true
          });
          reset(div_3);
          append($$anchor3, div_3);
        };
        var consequent_5 = ($$anchor3) => {
          var div_4 = root_4();
          var node_12 = child(div_4);
          Empty(node_12, { title: "正在加载货品…" });
          reset(div_4);
          append($$anchor3, div_4);
        };
        var consequent_6 = ($$anchor3) => {
          var div_5 = root_4();
          var node_13 = child(div_5);
          Empty(node_13, {
            title: "货品库是空的",
            desc: "开单时明细填齐会自动入库，也可以点右上角手动添加",
            icon: true
          });
          reset(div_5);
          append($$anchor3, div_5);
        };
        var alternate_1 = ($$anchor3) => {
          var div_6 = root_8();
          var table = child(div_6);
          var thead = child(table);
          var tr = child(thead);
          var node_14 = child(tr);
          {
            var consequent_7 = ($$anchor4) => {
              var th = root_5();
              var node_15 = child(th);
              Check(node_15, {
                get checked() {
                  return get(selAll);
                },
                get indeterminate() {
                  return get(selSome);
                },
                label: "全选货品",
                onchange: (v) => v ? selectAll() : clearSel()
              });
              reset(th);
              template_effect(($0) => set_class(th, 1, $0), [() => clsx(cn(thCls, "w-[42px] pr-0"))]);
              append($$anchor4, th);
            };
            if_block(node_14, ($$render) => {
              if (!get(isGuest)) $$render(consequent_7);
            });
          }
          var th_1 = sibling(node_14);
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
          each(tbody, 21, () => get(list), (p) => p.id, ($$anchor4, p) => {
            var tr_1 = root_7();
            var node_16 = child(tr_1);
            {
              var consequent_8 = ($$anchor5) => {
                var td = root_6();
                var node_17 = child(td);
                {
                  let $0 = user_derived(() => get(selSet).has(Number(get(p).id)));
                  let $1 = user_derived(() => "选择 " + get(p).name);
                  Check(node_17, {
                    get checked() {
                      return get($0);
                    },
                    get label() {
                      return get($1);
                    },
                    onchange: () => toggle(Number(get(p).id))
                  });
                }
                reset(td);
                template_effect(($0) => set_class(td, 1, $0), [() => clsx(cn(tdCls, "w-[42px] pr-0"))]);
                append($$anchor5, td);
              };
              if_block(node_16, ($$render) => {
                if (!get(isGuest)) $$render(consequent_8);
              });
            }
            var td_1 = sibling(node_16);
            var text_5 = only_child(td_1, true);
            var td_2 = sibling(td_1);
            var text_6 = only_child(td_2, true);
            var td_3 = sibling(td_2);
            var text_7 = only_child(td_3, true);
            var td_4 = sibling(td_3);
            var text_8 = only_child(td_4, true);
            var td_5 = sibling(td_4);
            var text_9 = only_child(td_5);
            var td_6 = sibling(td_5);
            var text_10 = only_child(td_6, true);
            var td_7 = sibling(td_6);
            var text_11 = only_child(td_7, true);
            var td_8 = sibling(td_7);
            var text_12 = only_child(td_8, true);
            var td_9 = sibling(td_8);
            var button = child(td_9);
            var button_1 = sibling(button, 2);
            reset(td_9);
            reset(tr_1);
            template_effect(
              ($0, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) => {
                set_class(tr_1, 1, $0);
                set_class(td_1, 1, $1);
                set_text(text_5, get(p).name);
                set_class(td_2, 1, $2);
                set_text(text_6, get(p).spec || "—");
                set_class(td_3, 1, clsx(tdCls));
                set_text(text_7, get(p).unit || "—");
                set_class(td_4, 1, $3);
                set_text(text_8, $4);
                set_class(td_5, 1, $5);
                set_text(text_9, `￥${$6 ?? ""}`);
                set_class(td_6, 1, $7);
                set_text(text_10, $8);
                set_class(td_7, 1, $9);
                set_attribute(td_7, "title", get(p).note || "");
                set_text(text_11, get(p).note || "");
                set_class(td_8, 1, $10);
                set_text(text_12, get(p).owner_name || get(p).owner_username || "—");
                set_class(td_9, 1, $11);
              },
              [
                () => clsx(cn(rowCls, get(selSet).has(Number(get(p).id)) && "bg-primary/[.04]")),
                () => clsx(cn(tdCls, "font-medium text-foreground")),
                () => clsx(cn(tdCls, "tabular-nums text-foreground/80")),
                () => clsx(cn(tdRightCls, "text-muted-foreground")),
                () => get(p).cost > 0 ? "￥" + ctx().fmt(get(p).cost) : "—",
                () => clsx(cn(tdRightCls, "font-medium")),
                () => ctx().fmt(get(p).price),
                () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] text-muted-foreground")),
                () => ctx().dt(get(p).updated_at),
                () => clsx(cn(tdCls, "max-w-[220px] truncate text-[12px] text-muted-foreground")),
                () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] text-muted-foreground")),
                () => clsx(cn(tdRightCls, "whitespace-nowrap"))
              ]
            );
            delegated("click", button, () => openEdit(get(p)));
            delegated("click", button_1, () => del(get(p)));
            append($$anchor4, tr_1);
          });
          reset(tbody);
          reset(table);
          reset(div_6);
          template_effect(() => {
            set_class(table, 1, clsx(tableCls));
            set_class(th_1, 1, clsx(thCls));
            set_class(th_2, 1, clsx(thCls));
            set_class(th_3, 1, clsx(thCls));
            set_class(th_4, 1, clsx(thRightCls));
            set_class(th_5, 1, clsx(thRightCls));
            set_class(th_6, 1, clsx(thCls));
            set_class(th_7, 1, clsx(thCls));
            set_class(th_8, 1, clsx(thCls));
            set_class(th_9, 1, clsx(thRightCls));
          });
          append($$anchor3, div_6);
        };
        if_block(node_10, ($$render) => {
          if (get(error)) $$render(consequent_4);
          else if (get(loading) && !get(list).length) $$render(consequent_5, 1);
          else if (!get(list).length) $$render(consequent_6, 2);
          else $$render(alternate_1, -1);
        });
      }
      var node_18 = sibling(node_10, 2);
      {
        var consequent_11 = ($$anchor3) => {
          var div_7 = root_9();
          var span_1 = child(div_7);
          var text_13 = only_child(span_1);
          var node_19 = sibling(span_1, 2);
          {
            var consequent_9 = ($$anchor4) => {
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
            if_block(node_19, ($$render) => {
              if (page0 > 1) $$render(consequent_9);
            });
          }
          var node_20 = sibling(node_19, 2);
          {
            var consequent_10 = ($$anchor4) => {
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
            if_block(node_20, ($$render) => {
              if (page0 < get(pages)) $$render(consequent_10);
            });
          }
          reset(div_7);
          template_effect(() => set_text(text_13, `第 ${page0 ?? ""} / ${get(pages) ?? ""} 页 · 共 ${get(total) ?? ""} 条`));
          append($$anchor3, div_7);
        };
        if_block(node_18, ($$render) => {
          if (get(pages) > 1) $$render(consequent_11);
        });
      }
      event("submit", form_1, search);
      append($$anchor2, fragment_2);
    },
    $$slots: { default: true }
  });
  var node_21 = sibling(node_2, 2);
  {
    var consequent_13 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_10 = root_11();
          var node_22 = first_child(fragment_10);
          Button(node_22, {
            variant: "outline",
            onclick: () => set(editing, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_16 = text("取消");
              append($$anchor4, text_16);
            },
            $$slots: { default: true }
          });
          var node_23 = sibling(node_22, 2);
          Button(node_23, {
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
          append($$anchor3, fragment_10);
        };
        let $0 = user_derived(() => get(editing).id ? "编辑货品" : "新增货品");
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          desc: "成本价只有自己能看，参考单价会带进单据明细",
          onclose: () => set(editing, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_8 = root_14();
            var div_9 = child(div_8);
            set_class(div_9, 1, clsx(fieldCls));
            var node_24 = child(div_9);
            Label(node_24, {
              for: "pd-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_12 = root_12();
                next();
                append($$anchor4, fragment_12);
              },
              $$slots: { default: true }
            });
            var node_25 = sibling(node_24, 2);
            {
              let $02 = user_derived(() => get(invalid) && !get(form).name.trim() ? "border-destructive" : "");
              Input(node_25, {
                id: "pd-name",
                get class() {
                  return get($02);
                },
                get value() {
                  return get(form).name;
                },
                set value($$value) {
                  get(form).name = $$value;
                }
              });
            }
            var node_26 = sibling(node_25, 2);
            {
              var consequent_12 = ($$anchor4) => {
                var p_1 = root_13();
                append($$anchor4, p_1);
              };
              var d = user_derived(() => get(invalid) && !get(form).name.trim());
              if_block(node_26, ($$render) => {
                if (get(d)) $$render(consequent_12);
              });
            }
            reset(div_9);
            var div_10 = sibling(div_9, 2);
            set_class(div_10, 1, clsx(fieldCls));
            var node_27 = child(div_10);
            Label(node_27, {
              for: "pd-spec",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_18 = text("规格型号");
                append($$anchor4, text_18);
              },
              $$slots: { default: true }
            });
            var node_28 = sibling(node_27, 2);
            Input(node_28, {
              id: "pd-spec",
              get value() {
                return get(form).spec;
              },
              set value($$value) {
                get(form).spec = $$value;
              }
            });
            reset(div_10);
            var div_11 = sibling(div_10, 2);
            set_class(div_11, 1, clsx(fieldCls));
            var node_29 = child(div_11);
            Label(node_29, {
              for: "pd-unit",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_19 = text("单位");
                append($$anchor4, text_19);
              },
              $$slots: { default: true }
            });
            var node_30 = sibling(node_29, 2);
            Input(node_30, {
              id: "pd-unit",
              placeholder: "台 / 套 / 根",
              get value() {
                return get(form).unit;
              },
              set value($$value) {
                get(form).unit = $$value;
              }
            });
            reset(div_11);
            var div_12 = sibling(div_11, 2);
            set_class(div_12, 1, clsx(fieldCls));
            var node_31 = child(div_12);
            Label(node_31, {
              for: "pd-cost",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_20 = text("成本价");
                append($$anchor4, text_20);
              },
              $$slots: { default: true }
            });
            var node_32 = sibling(node_31, 2);
            Input(node_32, {
              id: "pd-cost",
              type: "number",
              step: "0.01",
              placeholder: "进价，可不填",
              get value() {
                return get(form).cost;
              },
              set value($$value) {
                get(form).cost = $$value;
              }
            });
            reset(div_12);
            var div_13 = sibling(div_12, 2);
            set_class(div_13, 1, clsx(fieldCls));
            var node_33 = child(div_13);
            Label(node_33, {
              for: "pd-price",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_21 = text("参考单价");
                append($$anchor4, text_21);
              },
              $$slots: { default: true }
            });
            var node_34 = sibling(node_33, 2);
            Input(node_34, {
              id: "pd-price",
              type: "number",
              step: "0.01",
              get value() {
                return get(form).price;
              },
              set value($$value) {
                get(form).price = $$value;
              }
            });
            reset(div_13);
            var div_14 = sibling(div_13, 2);
            var node_35 = child(div_14);
            Label(node_35, {
              for: "pd-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_22 = text("备注");
                append($$anchor4, text_22);
              },
              $$slots: { default: true }
            });
            var node_36 = sibling(node_35, 2);
            Input(node_36, {
              id: "pd-note",
              get value() {
                return get(form).note;
              },
              set value($$value) {
                get(form).note = $$value;
              }
            });
            reset(div_14);
            reset(div_8);
            template_effect(($02) => set_class(div_14, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
            append($$anchor3, div_8);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_21, ($$render) => {
      if (get(editing)) $$render(consequent_13);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Products as default
};
