/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { H as prop, u as untrack, s as state, p as proxy, a as user_effect, i as if_block, b as append, c as pop, d as push, f as from_html, e as set, j as child, g as get, m as sibling, r as reset, k as delegate, C as Card, l as first_child, B as Button, w as next, J as text, y as comment, o as only_child, t as template_effect, q as set_text, n as each, h as user_derived, z as clsx, A as cn, E as set_class, F as delegated, K as event, L as Label, I as Input } from "./mount.js";
import { b as bind_this } from "./this.js";
import { P as Page_head } from "./page-head.js";
import { T as Textarea } from "./textarea.js";
import { S as Stat } from "./stat.js";
import { B as Badge } from "./badge.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, d as tdRightCls, r as rowClickCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
var root = from_html(`<span class="text-[12px] text-muted-foreground">查看成员客户时不提供新建单据入口</span>`);
var root_1 = from_html(`<!> <!>`, 1);
var root_2 = from_html(`<div class="whitespace-pre-wrap text-[13.5px] leading-[1.85] text-foreground/85"> </div>`);
var root_3 = from_html(`<div class="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2"><div class="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground"> </div> <div class="min-w-0 flex-1"><div class="truncate text-[12.5px] text-foreground"> </div> <div class="text-[11px] tabular-nums text-muted-foreground"> </div></div> <!> <!> <!></div>`);
var root_4 = from_html(`<div role="button" tabindex="0">点击或拖入文件上传（单个 ≤ 100MB）</div> <input type="file" multiple="" hidden=""/>`, 1);
var root_5 = from_html(`<div class="space-y-1.5"></div> <!>`, 1);
var root_6 = from_html(`<div class="p-4"><!></div>`);
var root_7 = from_html(`<tr><td><span> </span></td><td> </td><td> </td><td> </td><td><!></td><td> </td></tr>`);
var root_8 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>类型</th><th>编号</th><th>标题</th><th>金额</th><th>状态</th><th>日期</th></tr></thead><tbody></tbody></table></div>`);
var root_9 = from_html(`<div class="border-b border-border px-4 py-3 text-[13px] font-semibold text-foreground">往来单据</div> <!>`, 1);
var root_10 = from_html(`<!> <div class="grid grid-cols-2 gap-3 lg:grid-cols-4"><!> <!> <!> <!></div> <!> <!> <!>`, 1);
var root_11 = from_html(`客户名称 <span class="text-destructive">*</span>`, 1);
var root_12 = from_html(`<p class="text-[11.5px] text-destructive">请填写客户名称</p>`);
var root_13 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div>`);
var root_14 = from_html(`<div class="ui-v2"><!> <!></div>`);
function Customer($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const me = user_derived(() => ctx().state.user);
  const id = untrack(() => $$props.params.get("id"));
  const owner = untrack(() => ctx().state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  let d = state(null);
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
    note: ""
  }));
  let saving = state(false);
  let invalid = state(false);
  let fileInput = state(void 0);
  let dragOn = state(false);
  const canManage = user_derived(() => !!get(d) && (get(me)?.role === "admin" || Number(get(d).created_by) === Number(get(me)?.id)));
  const subLine = user_derived(() => get(d) ? [get(d).addr, get(d).contact, get(d).phone].filter(Boolean).join(" · ") : "");
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      set(d, await ctx().api("/customers/" + id), true);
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
  function openEdit() {
    set(
      cf,
      {
        name: String(get(d).name || ""),
        short_name: String(get(d).short_name || ""),
        contact: String(get(d).contact || ""),
        phone: String(get(d).phone || ""),
        fax: String(get(d).fax || ""),
        addr: String(get(d).addr || ""),
        tax_no: String(get(d).tax_no || ""),
        note: String(get(d).note || "")
      },
      true
    );
    set(invalid, false);
    set(editing, get(d), true);
  }
  async function save() {
    if (!get(cf).name.trim()) {
      set(invalid, true);
      return;
    }
    set(saving, true);
    try {
      await ctx().api("/customers/" + get(d).id, { method: "PUT", body: { ...get(cf) } });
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
  async function removeFile(f) {
    if (!await ctx().confirmBox("从客户档案移除该附件？文件仍保留在文件库。")) return;
    try {
      await ctx().api(`/customers/${get(d).id}/files/${f.id}`, { method: "DELETE" });
      ctx().toast("已移除");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function upload(files) {
    const arr = Array.from(files || []);
    if (!arr.length) return;
    const fd = new FormData();
    arr.forEach((f) => fd.append("file", f));
    try {
      await ctx().api("/customers/" + get(d).id + "/files", { method: "POST", body: fd });
      ctx().toast("已上传 " + arr.length + " 个文件");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  function onPick(e) {
    const input = e.currentTarget;
    const files = input.files;
    input.value = "";
    upload(files);
  }
  function onDrop(e) {
    e.preventDefault();
    set(dragOn, false);
    if (e.dataTransfer && e.dataTransfer.files.length) upload(e.dataTransfer.files);
  }
  function fileMark(f) {
    if (/^image\//.test(f.mime || "")) return "IMG";
    return String((f.name || "").split(".").pop() || "FILE").slice(0, 4).toUpperCase();
  }
  function stampOf(v) {
    return String(v || "").slice(0, 16).replace("T", " ");
  }
  const typeTone = {
    quote: "bg-[#2f6fd0]/10 text-[#2f6fd0]",
    contract: "bg-primary/10 text-primary",
    delivery: "bg-success/12 text-success"
  };
  function statusVariant(status) {
    const s = String(status || "");
    if (/(cancel|void)/.test(s)) return "danger";
    if (/(signed|done|completed)/.test(s)) return "success";
    if (/(pending|delivering)/.test(s)) return "warning";
    return "secondary";
  }
  const fieldCls = "space-y-1.5";
  var div = root_14();
  var node = child(div);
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
          Empty($$anchor3, { title: "正在加载客户…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_7 = ($$anchor2) => {
      var fragment_4 = root_10();
      var node_1 = first_child(fragment_4);
      {
        let $0 = user_derived(() => get(d).short_name ? `${get(d).name}（${get(d).short_name}）` : get(d).name);
        Page_head(node_1, {
          get title() {
            return get($0);
          },
          get desc() {
            return get(subLine);
          },
          children: ($$anchor3, $$slotProps) => {
            var fragment_5 = root_1();
            var node_2 = first_child(fragment_5);
            Button(node_2, {
              variant: "outline",
              onclick: openEdit,
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text$1 = text("编辑资料");
                append($$anchor4, text$1);
              },
              $$slots: { default: true }
            });
            var node_3 = sibling(node_2, 2);
            {
              var consequent_2 = ($$anchor4) => {
                var span = root();
                append($$anchor4, span);
              };
              var alternate = ($$anchor4) => {
                var fragment_6 = root_1();
                var node_4 = first_child(fragment_6);
                Button(node_4, {
                  variant: "outline",
                  onclick: () => ctx().nav("#/doc/new?type=contract"),
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_1 = text("新建合同");
                    append($$anchor5, text_1);
                  },
                  $$slots: { default: true }
                });
                var node_5 = sibling(node_4, 2);
                Button(node_5, {
                  onclick: () => ctx().nav("#/doc/new?type=quote"),
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_2 = text("给该客户报价");
                    append($$anchor5, text_2);
                  },
                  $$slots: { default: true }
                });
                append($$anchor4, fragment_6);
              };
              if_block(node_3, ($$render) => {
                if (owner) $$render(consequent_2);
                else $$render(alternate, -1);
              });
            }
            append($$anchor3, fragment_5);
          },
          $$slots: { default: true }
        });
      }
      var div_1 = sibling(node_1, 2);
      var node_6 = child(div_1);
      Stat(node_6, {
        label: "单据总数",
        get value() {
          return get(d).stats.documents;
        },
        tone: "primary"
      });
      var node_7 = sibling(node_6, 2);
      {
        let $0 = user_derived(() => `￥${ctx().fmt(get(d).stats.contract_amount)}`);
        Stat(node_7, {
          label: "合同金额",
          get value() {
            return get($0);
          }
        });
      }
      var node_8 = sibling(node_7, 2);
      Stat(node_8, {
        label: "报价单",
        get value() {
          return get(d).stats.quote_count;
        },
        tone: "muted"
      });
      var node_9 = sibling(node_8, 2);
      Stat(node_9, {
        label: "送货单",
        get value() {
          return get(d).stats.delivery_count;
        },
        tone: "success"
      });
      reset(div_1);
      var node_10 = sibling(div_1, 2);
      Card(node_10, {
        class: "mt-3.5",
        title: "客户备注",
        children: ($$anchor3, $$slotProps) => {
          var fragment_7 = comment();
          var node_11 = first_child(fragment_7);
          {
            var consequent_3 = ($$anchor4) => {
              var div_2 = root_2();
              var text_3 = only_child(div_2, true);
              template_effect(() => set_text(text_3, get(d).note));
              append($$anchor4, div_2);
            };
            var alternate_1 = ($$anchor4) => {
              Empty($$anchor4, { title: "还没有备注", desc: "点右上角“编辑资料”添加付款方式、账期、成本加点等信息" });
            };
            if_block(node_11, ($$render) => {
              if (get(d).note) $$render(consequent_3);
              else $$render(alternate_1, -1);
            });
          }
          append($$anchor3, fragment_7);
        },
        $$slots: { default: true }
      });
      var node_12 = sibling(node_10, 2);
      Card(node_12, {
        class: "mt-3.5",
        title: "客户附件",
        desc: "付款资料 / 客户信息 / 合同扫描件等",
        children: ($$anchor3, $$slotProps) => {
          var fragment_9 = root_5();
          var div_3 = first_child(fragment_9);
          each(
            div_3,
            21,
            () => get(d).files || [],
            (f) => f.id,
            ($$anchor4, f) => {
              var div_4 = root_3();
              var div_5 = child(div_4);
              var text_4 = only_child(div_5, true);
              var div_6 = sibling(div_5, 2);
              var div_7 = child(div_6);
              var text_5 = only_child(div_7, true);
              var div_8 = sibling(div_7, 2);
              var text_6 = only_child(div_8);
              reset(div_6);
              var node_13 = sibling(div_6, 2);
              {
                let $0 = user_derived(() => ctx().fileUrl(get(f).id));
                Button(node_13, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_7 = text("查看");
                    append($$anchor5, text_7);
                  },
                  $$slots: { default: true }
                });
              }
              var node_14 = sibling(node_13, 2);
              {
                let $0 = user_derived(() => `/api/files/${get(f).id}/download?token=${encodeURIComponent(ctx().state.token || "")}`);
                Button(node_14, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_8 = text("下载");
                    append($$anchor5, text_8);
                  },
                  $$slots: { default: true }
                });
              }
              var node_15 = sibling(node_14, 2);
              {
                var consequent_4 = ($$anchor5) => {
                  Button($$anchor5, {
                    variant: "ghost",
                    size: "xs",
                    class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                    onclick: () => removeFile(get(f)),
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_9 = text("移除");
                      append($$anchor6, text_9);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_15, ($$render) => {
                  if (get(canManage)) $$render(consequent_4);
                });
              }
              reset(div_4);
              template_effect(
                ($0, $1, $2) => {
                  set_text(text_4, $0);
                  set_text(text_5, get(f).name);
                  set_text(text_6, `${$1 ?? ""} KB · ${$2 ?? ""}`);
                },
                [
                  () => fileMark(get(f)),
                  () => (Number(get(f).size) / 1024).toFixed(0),
                  () => stampOf(get(f).created_at)
                ]
              );
              append($$anchor4, div_4);
            },
            ($$anchor4) => {
              var fragment_11 = comment();
              var node_16 = first_child(fragment_11);
              Empty(node_16, { title: "还没有附件" });
              append($$anchor4, fragment_11);
            }
          );
          reset(div_3);
          var node_17 = sibling(div_3, 2);
          {
            var consequent_5 = ($$anchor4) => {
              var fragment_12 = root_4();
              var div_9 = first_child(fragment_12);
              var input_1 = sibling(div_9, 2);
              bind_this(input_1, ($$value) => set(fileInput, $$value), () => get(fileInput));
              template_effect(($0) => set_class(div_9, 1, $0), [
                () => clsx(cn("mt-3 grid cursor-pointer place-items-center rounded-lg border border-dashed px-3 py-5 text-[12.5px] transition-colors", get(dragOn) ? "border-primary bg-primary/5 text-primary" : "border-border bg-muted/40 text-muted-foreground hover:border-ring/60 hover:text-foreground"))
              ]);
              delegated("click", div_9, () => get(fileInput)?.click());
              delegated("keydown", div_9, (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  get(fileInput)?.click();
                }
              });
              event("dragover", div_9, (e) => {
                e.preventDefault();
                set(dragOn, true);
              });
              event("dragleave", div_9, () => {
                set(dragOn, false);
              });
              event("drop", div_9, onDrop);
              delegated("change", input_1, onPick);
              append($$anchor4, fragment_12);
            };
            if_block(node_17, ($$render) => {
              if (get(canManage)) $$render(consequent_5);
            });
          }
          append($$anchor3, fragment_9);
        },
        $$slots: { default: true }
      });
      var node_18 = sibling(node_12, 2);
      Card(node_18, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_13 = root_9();
          var node_19 = sibling(first_child(fragment_13), 2);
          {
            var consequent_6 = ($$anchor4) => {
              var div_10 = root_6();
              var node_20 = child(div_10);
              Empty(node_20, { title: "还没有单据", icon: true });
              reset(div_10);
              append($$anchor4, div_10);
            };
            var alternate_2 = ($$anchor4) => {
              var div_11 = root_8();
              var table = child(div_11);
              var thead = child(table);
              var tr = child(thead);
              var th = child(tr);
              var th_1 = sibling(th);
              var th_2 = sibling(th_1);
              var th_3 = sibling(th_2);
              var th_4 = sibling(th_3);
              var th_5 = sibling(th_4);
              reset(tr);
              reset(thead);
              var tbody = sibling(thead);
              each(tbody, 21, () => get(d).documents, (x) => x.id, ($$anchor5, x) => {
                var tr_1 = root_7();
                var td = child(tr_1);
                var span_1 = child(td);
                var text_10 = only_child(span_1, true);
                reset(td);
                var td_1 = sibling(td);
                var text_11 = only_child(td_1, true);
                var td_2 = sibling(td_1);
                var text_12 = only_child(td_2, true);
                var td_3 = sibling(td_2);
                var text_13 = only_child(td_3);
                var td_4 = sibling(td_3);
                var node_21 = child(td_4);
                {
                  let $0 = user_derived(() => statusVariant(get(x).status));
                  Badge(node_21, {
                    get variant() {
                      return get($0);
                    },
                    dot: true,
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_14 = text();
                      template_effect(($02) => set_text(text_14, $02), [() => ctx().statusLabel(get(x).type, get(x).status)]);
                      append($$anchor6, text_14);
                    },
                    $$slots: { default: true }
                  });
                }
                reset(td_4);
                var td_5 = sibling(td_4);
                var text_15 = only_child(td_5, true);
                reset(tr_1);
                template_effect(
                  ($0, $1, $2, $3, $4, $5) => {
                    set_class(tr_1, 1, clsx(rowClickCls));
                    set_class(td, 1, clsx(tdCls));
                    set_class(span_1, 1, $0);
                    set_text(text_10, $1);
                    set_class(td_1, 1, $2);
                    set_text(text_11, get(x).doc_no);
                    set_class(td_2, 1, clsx(tdCls));
                    set_text(text_12, get(x).title);
                    set_class(td_3, 1, $3);
                    set_text(text_13, `￥${$4 ?? ""}`);
                    set_class(td_4, 1, clsx(tdCls));
                    set_class(td_5, 1, $5);
                    set_text(text_15, get(x).doc_date);
                  },
                  [
                    () => clsx(cn("inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", typeTone[get(x).type] || "bg-muted text-muted-foreground")),
                    () => ctx().typeLabel(get(x).type),
                    () => clsx(cn(tdCls, "whitespace-nowrap font-mono text-[12px] text-foreground/75")),
                    () => clsx(cn(tdRightCls, "whitespace-nowrap")),
                    () => ctx().fmt(get(x).amount),
                    () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground"))
                  ]
                );
                delegated("click", tr_1, () => ctx().nav("#/doc?id=" + get(x).id));
                append($$anchor5, tr_1);
              });
              reset(tbody);
              reset(table);
              reset(div_11);
              template_effect(() => {
                set_class(table, 1, clsx(tableCls));
                set_class(th, 1, clsx(thCls));
                set_class(th_1, 1, clsx(thCls));
                set_class(th_2, 1, clsx(thCls));
                set_class(th_3, 1, clsx(thRightCls));
                set_class(th_4, 1, clsx(thCls));
                set_class(th_5, 1, clsx(thCls));
              });
              append($$anchor4, div_11);
            };
            if_block(node_19, ($$render) => {
              if (!(get(d).documents || []).length) $$render(consequent_6);
              else $$render(alternate_2, -1);
            });
          }
          append($$anchor3, fragment_13);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_4);
    };
    if_block(node, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(d)) $$render(consequent_1, 1);
      else if (get(d)) $$render(consequent_7, 2);
    });
  }
  var node_22 = sibling(node, 2);
  {
    var consequent_9 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_16 = root_1();
          var node_23 = first_child(fragment_16);
          Button(node_23, {
            variant: "outline",
            onclick: () => set(editing, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_16 = text("取消");
              append($$anchor4, text_16);
            },
            $$slots: { default: true }
          });
          var node_24 = sibling(node_23, 2);
          Button(node_24, {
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
          append($$anchor3, fragment_16);
        };
        Dialog($$anchor2, {
          title: "编辑客户",
          desc: "名称必填，其余可后补；简称会用在导出 PDF / Word / Excel 的文件名里",
          wide: true,
          onclose: () => set(editing, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_12 = root_13();
            var div_13 = child(div_12);
            set_class(div_13, 1, clsx(fieldCls));
            var node_25 = child(div_13);
            Label(node_25, {
              for: "ec-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_18 = root_11();
                next();
                append($$anchor4, fragment_18);
              },
              $$slots: { default: true }
            });
            var node_26 = sibling(node_25, 2);
            {
              let $0 = user_derived(() => get(invalid) && !get(cf).name.trim() ? "border-destructive" : "");
              Input(node_26, {
                id: "ec-name",
                get class() {
                  return get($0);
                },
                get value() {
                  return get(cf).name;
                },
                set value($$value) {
                  get(cf).name = $$value;
                }
              });
            }
            var node_27 = sibling(node_26, 2);
            {
              var consequent_8 = ($$anchor4) => {
                var p = root_12();
                append($$anchor4, p);
              };
              var d_1 = user_derived(() => get(invalid) && !get(cf).name.trim());
              if_block(node_27, ($$render) => {
                if (get(d_1)) $$render(consequent_8);
              });
            }
            reset(div_13);
            var div_14 = sibling(div_13, 2);
            set_class(div_14, 1, clsx(fieldCls));
            var node_28 = child(div_14);
            Label(node_28, {
              for: "ec-short",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_18 = text("简称");
                append($$anchor4, text_18);
              },
              $$slots: { default: true }
            });
            var node_29 = sibling(node_28, 2);
            Input(node_29, {
              id: "ec-short",
              maxlength: 20,
              placeholder: "如「鹿鸣」，导出文件名用「简称-单据号」",
              get value() {
                return get(cf).short_name;
              },
              set value($$value) {
                get(cf).short_name = $$value;
              }
            });
            reset(div_14);
            var div_15 = sibling(div_14, 2);
            set_class(div_15, 1, clsx(fieldCls));
            var node_30 = child(div_15);
            Label(node_30, {
              for: "ec-contact",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_19 = text("联系人");
                append($$anchor4, text_19);
              },
              $$slots: { default: true }
            });
            var node_31 = sibling(node_30, 2);
            Input(node_31, {
              id: "ec-contact",
              get value() {
                return get(cf).contact;
              },
              set value($$value) {
                get(cf).contact = $$value;
              }
            });
            reset(div_15);
            var div_16 = sibling(div_15, 2);
            set_class(div_16, 1, clsx(fieldCls));
            var node_32 = child(div_16);
            Label(node_32, {
              for: "ec-phone",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_20 = text("电话");
                append($$anchor4, text_20);
              },
              $$slots: { default: true }
            });
            var node_33 = sibling(node_32, 2);
            Input(node_33, {
              id: "ec-phone",
              get value() {
                return get(cf).phone;
              },
              set value($$value) {
                get(cf).phone = $$value;
              }
            });
            reset(div_16);
            var div_17 = sibling(div_16, 2);
            set_class(div_17, 1, clsx(fieldCls));
            var node_34 = child(div_17);
            Label(node_34, {
              for: "ec-fax",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_21 = text("传真");
                append($$anchor4, text_21);
              },
              $$slots: { default: true }
            });
            var node_35 = sibling(node_34, 2);
            Input(node_35, {
              id: "ec-fax",
              get value() {
                return get(cf).fax;
              },
              set value($$value) {
                get(cf).fax = $$value;
              }
            });
            reset(div_17);
            var div_18 = sibling(div_17, 2);
            var node_36 = child(div_18);
            Label(node_36, {
              for: "ec-addr",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_22 = text("地址");
                append($$anchor4, text_22);
              },
              $$slots: { default: true }
            });
            var node_37 = sibling(node_36, 2);
            Input(node_37, {
              id: "ec-addr",
              get value() {
                return get(cf).addr;
              },
              set value($$value) {
                get(cf).addr = $$value;
              }
            });
            reset(div_18);
            var div_19 = sibling(div_18, 2);
            set_class(div_19, 1, clsx(fieldCls));
            var node_38 = child(div_19);
            Label(node_38, {
              for: "ec-tax",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_23 = text("税号");
                append($$anchor4, text_23);
              },
              $$slots: { default: true }
            });
            var node_39 = sibling(node_38, 2);
            Input(node_39, {
              id: "ec-tax",
              get value() {
                return get(cf).tax_no;
              },
              set value($$value) {
                get(cf).tax_no = $$value;
              }
            });
            reset(div_19);
            var div_20 = sibling(div_19, 2);
            var node_40 = child(div_20);
            Label(node_40, {
              for: "ec-note",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_24 = text("备注");
                append($$anchor4, text_24);
              },
              $$slots: { default: true }
            });
            var node_41 = sibling(node_40, 2);
            Textarea(node_41, {
              id: "ec-note",
              rows: 4,
              placeholder: "例如：付款方式、账期、成本加点、开票要求等",
              get value() {
                return get(cf).note;
              },
              set value($$value) {
                get(cf).note = $$value;
              }
            });
            reset(div_20);
            reset(div_12);
            template_effect(
              ($0, $1) => {
                set_class(div_18, 1, $0);
                set_class(div_20, 1, $1);
              },
              [
                () => clsx(cn(fieldCls, "sm:col-span-2")),
                () => clsx(cn(fieldCls, "sm:col-span-2"))
              ]
            );
            append($$anchor3, div_12);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_22, ($$render) => {
      if (get(editing)) $$render(consequent_9);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click", "keydown", "change"]);
export {
  Customer as default
};
