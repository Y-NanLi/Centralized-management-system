/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, i as if_block, b as append, c as pop, d as push, l as first_child, g as get, f as from_html, e as set, h as user_derived, j as child, m as sibling, B as Button, w as next, J as text, t as template_effect, q as set_text, r as reset, k as delegate, v as html, C as Card, I as Input, o as only_child, K as event, n as each, x as clsx, y as cn, z as set_class, G as set_attribute, F as delegated } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { B as Badge } from "./badge.js";
import { S as Stat } from "./stat.js";
import { S as Segmented } from "./segmented.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, d as tdRightCls, r as rowClickCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
var root = from_html(`<!> <!>`, 1);
var root_1 = from_html(`<div class="contents"></div>`);
var root_2 = from_html(`<div class="p-4"><!></div>`);
var root_3 = from_html(`<!> <!> <!>`, 1);
var root_4 = from_html(`<tr><td> </td><td> </td><td> </td><td> </td><td> </td><td> </td><td><!></td><td><div class="flex flex-wrap justify-end gap-1.5"><!></div></td></tr>`);
var root_5 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>送货单号</th><th>客户</th><th>制单人</th><th>送货日期</th><th>金额</th><th>提交仓库</th><th>状态</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_6 = from_html(`<div class="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3"><!> <form class="ml-auto flex items-center gap-2"><div class="relative w-[220px]"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!></form> <div class="flex items-center gap-2"><span class="text-[12px] tabular-nums text-muted-foreground"> </span> <!> <!></div></div> <!>`, 1);
var root_7 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-3"><!> <!> <!></div> <!>`, 1);
var root_8 = from_html(`<div class="ui-v2"><!> <!> <!></div>`);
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
  const tabValue = user_derived(() => status0 === "all" ? "" : status0);
  function tabHref(s) {
    const p = new URLSearchParams();
    if (s !== "all") p.set("status", s);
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
  function whVariant(s) {
    return s === "done" ? "success" : s === "received" ? "info" : "warning";
  }
  let offBusy = state(false);
  async function genClient() {
    if (get(offBusy)) return;
    set(offBusy, true);
    $$props.ctx.toast("正在生成离线客户端，首次约需 10–60 秒…");
    try {
      const res = await fetch("/api/offline/client", {
        headers: { Authorization: "Bearer " + ($$props.ctx.state.token || "") }
      });
      if (!res.ok) {
        let msg = "生成失败（HTTP " + res.status + "）";
        try {
          const j = await res.json();
          if (j && j.error) msg = j.error;
        } catch {
        }
        throw new Error(msg);
      }
      const blob = await res.blob();
      const ver = $$props.ctx.state.meta && $$props.ctx.state.meta.version || "";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `CRM离线客户端-v${ver}.exe`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 6e4);
      $$props.ctx.toast(`客户端已生成（${(blob.size / 1048576).toFixed(1)} MB），双击运行即可`);
    } catch (e) {
      $$props.ctx.toast(e.message || "生成失败", true);
    } finally {
      set(offBusy, false);
    }
  }
  var div = root_8();
  var node = child(div);
  {
    let $0 = user_derived(() => get(isWh) ? "业务员提交送货单后，在这里接收、编辑、打印并完成；列表单击查看、双击编辑；也可以不接收，直接手动新建送货单" : "管理员只读查看仓库队列；单击可查看；接收、编辑、打印和完成由仓库账号操作");
    Page_head(node, {
      title: "仓库打单",
      get desc() {
        return get($0);
      },
      children: ($$anchor2, $$slotProps) => {
        var fragment = root();
        var node_1 = first_child(fragment);
        {
          var consequent = ($$anchor3) => {
            Button($$anchor3, {
              onclick: () => $$props.ctx.nav("#/doc/new?type=delivery"),
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text$1 = text("＋ 新建送货单");
                append($$anchor4, text$1);
              },
              $$slots: { default: true }
            });
          };
          if_block(node_1, ($$render) => {
            if (get(isWh)) $$render(consequent);
          });
        }
        var node_2 = sibling(node_1, 2);
        {
          var consequent_1 = ($$anchor3) => {
            Button($$anchor3, {
              variant: "outline",
              get disabled() {
                return get(offBusy);
              },
              onclick: genClient,
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_1 = text();
                template_effect(() => set_text(text_1, get(offBusy) ? "正在生成…" : "生成客户端（.exe）"));
                append($$anchor4, text_1);
              },
              $$slots: { default: true }
            });
          };
          if_block(node_2, ($$render) => {
            if (get(isWh) || get(me)?.role === "admin") $$render(consequent_1);
          });
        }
        append($$anchor2, fragment);
      },
      $$slots: { default: true }
    });
  }
  var node_3 = sibling(node, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var div_1 = root_1();
      html(div_1, () => $$props.ctx.quoteCard(get(quote)), true);
      reset(div_1);
      append($$anchor2, div_1);
    };
    if_block(node_3, ($$render) => {
      if (get(quote)) $$render(consequent_2);
    });
  }
  var node_4 = sibling(node_3, 2);
  {
    var consequent_3 = ($$anchor2) => {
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
    var consequent_4 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在加载仓库队列…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_11 = ($$anchor2) => {
      var fragment_8 = root_7();
      var div_2 = first_child(fragment_8);
      var node_5 = child(div_2);
      Stat(node_5, {
        label: "待接收",
        get value() {
          return get(data).stats.pending;
        },
        sub: "其他用户刚提交的送货单",
        tone: "warning"
      });
      var node_6 = sibling(node_5, 2);
      Stat(node_6, {
        label: "处理中",
        get value() {
          return get(data).stats.received;
        },
        sub: "已接收，可编辑和打印",
        tone: "primary"
      });
      var node_7 = sibling(node_6, 2);
      Stat(node_7, {
        label: "已完成",
        get value() {
          return get(data).stats.done;
        },
        sub: "仓库已完成打单",
        tone: "success"
      });
      reset(div_2);
      var node_8 = sibling(div_2, 2);
      Card(node_8, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_9 = root_6();
          var div_3 = first_child(fragment_9);
          var node_9 = child(div_3);
          {
            let $0 = user_derived(() => TABS.map(([s, l]) => ({ value: s === "all" ? "" : s, label: l })));
            Segmented(node_9, {
              get value() {
                return get(tabValue);
              },
              get options() {
                return get($0);
              },
              onchange: (v) => $$props.ctx.nav(tabHref(v || "all"))
            });
          }
          var form = sibling(node_9, 2);
          var div_4 = child(form);
          var node_10 = sibling(child(div_4), 2);
          Input(node_10, {
            class: "pl-8",
            placeholder: "单号 / 客户 / 标题",
            get value() {
              return get(kw);
            },
            set value($$value) {
              set(kw, $$value, true);
            }
          });
          reset(div_4);
          var node_11 = sibling(div_4, 2);
          Button(node_11, {
            type: "submit",
            size: "sm",
            variant: "outline",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_2 = text("搜索");
              append($$anchor4, text_2);
            },
            $$slots: { default: true }
          });
          reset(form);
          var div_5 = sibling(form, 2);
          var span = child(div_5);
          var text_3 = only_child(span);
          var node_12 = sibling(span, 2);
          {
            var consequent_5 = ($$anchor4) => {
              {
                let $0 = user_derived(() => pageHref(page0 - 1));
                Button($$anchor4, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_4 = text("上一页");
                    append($$anchor5, text_4);
                  },
                  $$slots: { default: true }
                });
              }
            };
            if_block(node_12, ($$render) => {
              if (page0 > 1) $$render(consequent_5);
            });
          }
          var node_13 = sibling(node_12, 2);
          {
            var consequent_6 = ($$anchor4) => {
              {
                let $0 = user_derived(() => pageHref(page0 + 1));
                Button($$anchor4, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_5 = text("下一页");
                    append($$anchor5, text_5);
                  },
                  $$slots: { default: true }
                });
              }
            };
            if_block(node_13, ($$render) => {
              if (page0 < get(pages)) $$render(consequent_6);
            });
          }
          reset(div_5);
          reset(div_3);
          var node_14 = sibling(div_3, 2);
          {
            var consequent_7 = ($$anchor4) => {
              var div_6 = root_2();
              var node_15 = child(div_6);
              {
                let $0 = user_derived(() => status0 === "pending" ? "没有待接收的送货单" : "这个状态下没有送货单");
                Empty(node_15, {
                  get title() {
                    return get($0);
                  },
                  icon: true
                });
              }
              reset(div_6);
              append($$anchor4, div_6);
            };
            var alternate_1 = ($$anchor4) => {
              var div_7 = root_5();
              var table = child(div_7);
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
              reset(tr);
              reset(thead);
              var tbody = sibling(thead);
              each(tbody, 21, () => get(data).items, (d) => d.id, ($$anchor5, d) => {
                var tr_1 = root_4();
                var td = child(tr_1);
                var text_6 = only_child(td, true);
                var td_1 = sibling(td);
                var text_7 = only_child(td_1, true);
                var td_2 = sibling(td_1);
                var text_8 = only_child(td_2, true);
                var td_3 = sibling(td_2);
                var text_9 = only_child(td_3, true);
                var td_4 = sibling(td_3);
                var text_10 = only_child(td_4);
                var td_5 = sibling(td_4);
                var text_11 = only_child(td_5, true);
                var td_6 = sibling(td_5);
                var node_16 = child(td_6);
                {
                  let $0 = user_derived(() => whVariant(get(d).warehouse_status));
                  Badge(node_16, {
                    get variant() {
                      return get($0);
                    },
                    dot: true,
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_12 = text();
                      template_effect(() => set_text(text_12, get(labels)[get(d).warehouse_status] || get(d).warehouse_status));
                      append($$anchor6, text_12);
                    },
                    $$slots: { default: true }
                  });
                }
                reset(td_6);
                var td_7 = sibling(td_6);
                var div_8 = child(td_7);
                var node_17 = child(div_8);
                {
                  var consequent_8 = ($$anchor6) => {
                    {
                      let $0 = user_derived(() => `#/doc?id=${get(d).id}`);
                      Button($$anchor6, {
                        variant: "outline",
                        size: "xs",
                        get href() {
                          return get($0);
                        },
                        children: ($$anchor7, $$slotProps2) => {
                          next();
                          var text_13 = text("查看");
                          append($$anchor7, text_13);
                        },
                        $$slots: { default: true }
                      });
                    }
                  };
                  var consequent_9 = ($$anchor6) => {
                    var fragment_14 = root_3();
                    var node_18 = first_child(fragment_14);
                    Button(node_18, {
                      size: "xs",
                      onclick: () => receiveAndEdit(get(d).id),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_14 = text("接收并编辑");
                        append($$anchor7, text_14);
                      },
                      $$slots: { default: true }
                    });
                    var node_19 = sibling(node_18, 2);
                    Button(node_19, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => printDoc(get(d)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_15 = text("打印");
                        append($$anchor7, text_15);
                      },
                      $$slots: { default: true }
                    });
                    var node_20 = sibling(node_19, 2);
                    {
                      let $0 = user_derived(() => `#/doc?id=${get(d).id}`);
                      Button(node_20, {
                        variant: "ghost",
                        size: "xs",
                        get href() {
                          return get($0);
                        },
                        children: ($$anchor7, $$slotProps2) => {
                          next();
                          var text_16 = text("查看");
                          append($$anchor7, text_16);
                        },
                        $$slots: { default: true }
                      });
                    }
                    append($$anchor6, fragment_14);
                  };
                  var consequent_10 = ($$anchor6) => {
                    var fragment_15 = root_3();
                    var node_21 = first_child(fragment_15);
                    {
                      let $0 = user_derived(() => `#/doc/edit?id=${get(d).id}`);
                      Button(node_21, {
                        variant: "outline",
                        size: "xs",
                        get href() {
                          return get($0);
                        },
                        children: ($$anchor7, $$slotProps2) => {
                          next();
                          var text_17 = text("编辑");
                          append($$anchor7, text_17);
                        },
                        $$slots: { default: true }
                      });
                    }
                    var node_22 = sibling(node_21, 2);
                    Button(node_22, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => printDoc(get(d)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_18 = text("打印");
                        append($$anchor7, text_18);
                      },
                      $$slots: { default: true }
                    });
                    var node_23 = sibling(node_22, 2);
                    Button(node_23, {
                      size: "xs",
                      onclick: () => done(get(d).id),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_19 = text("完成");
                        append($$anchor7, text_19);
                      },
                      $$slots: { default: true }
                    });
                    append($$anchor6, fragment_15);
                  };
                  var alternate = ($$anchor6) => {
                    var fragment_16 = root();
                    var node_24 = first_child(fragment_16);
                    {
                      let $0 = user_derived(() => `#/doc?id=${get(d).id}`);
                      Button(node_24, {
                        variant: "outline",
                        size: "xs",
                        get href() {
                          return get($0);
                        },
                        children: ($$anchor7, $$slotProps2) => {
                          next();
                          var text_20 = text("查看");
                          append($$anchor7, text_20);
                        },
                        $$slots: { default: true }
                      });
                    }
                    var node_25 = sibling(node_24, 2);
                    Button(node_25, {
                      variant: "ghost",
                      size: "xs",
                      onclick: () => printDoc(get(d)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_21 = text("打印");
                        append($$anchor7, text_21);
                      },
                      $$slots: { default: true }
                    });
                    append($$anchor6, fragment_16);
                  };
                  if_block(node_17, ($$render) => {
                    if (!get(isWh)) $$render(consequent_8);
                    else if (get(d).warehouse_status === "pending") $$render(consequent_9, 1);
                    else if (get(d).warehouse_status === "received") $$render(consequent_10, 2);
                    else $$render(alternate, -1);
                  });
                }
                reset(div_8);
                reset(td_7);
                reset(tr_1);
                template_effect(
                  ($0, $1, $2, $3, $4, $5, $6, $7, $8) => {
                    set_class(tr_1, 1, clsx(rowClickCls));
                    set_attribute(tr_1, "title", get(isWh) ? "单击查看详情，双击进入编辑" : "单击查看详情");
                    set_class(td, 1, $0);
                    set_text(text_6, get(d).doc_no);
                    set_class(td_1, 1, $1);
                    set_text(text_7, get(d).customer_name || get(d).title || "—");
                    set_class(td_2, 1, $2);
                    set_text(text_8, get(d).owner_name || get(d).owner_username || "—");
                    set_class(td_3, 1, $3);
                    set_text(text_9, get(d).doc_date);
                    set_class(td_4, 1, $4);
                    set_text(text_10, `￥${$5 ?? ""}`);
                    set_class(td_5, 1, $6);
                    set_text(text_11, $7);
                    set_class(td_6, 1, clsx(tdCls));
                    set_class(td_7, 1, $8);
                  },
                  [
                    () => clsx(cn(tdCls, "whitespace-nowrap font-mono text-[12px] text-foreground/75")),
                    () => clsx(cn(tdCls, "font-medium text-foreground")),
                    () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] text-muted-foreground")),
                    () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                    () => clsx(cn(tdRightCls, "whitespace-nowrap")),
                    () => $$props.ctx.fmt(get(d).amount),
                    () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                    () => get(d).warehouse_at ? $$props.ctx.dt(get(d).warehouse_at) : "—",
                    () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                  ]
                );
                delegated("click", tr_1, (e) => rowClick(e, get(d)));
                delegated("dblclick", tr_1, (e) => rowDbl(e, get(d)));
                append($$anchor5, tr_1);
              });
              reset(tbody);
              reset(table);
              reset(div_7);
              template_effect(() => {
                set_class(table, 1, clsx(tableCls));
                set_class(th, 1, clsx(thCls));
                set_class(th_1, 1, clsx(thCls));
                set_class(th_2, 1, clsx(thCls));
                set_class(th_3, 1, clsx(thCls));
                set_class(th_4, 1, clsx(thRightCls));
                set_class(th_5, 1, clsx(thCls));
                set_class(th_6, 1, clsx(thCls));
                set_class(th_7, 1, clsx(thRightCls));
              });
              append($$anchor4, div_7);
            };
            if_block(node_14, ($$render) => {
              if (!get(data).items.length) $$render(consequent_7);
              else $$render(alternate_1, -1);
            });
          }
          template_effect(() => set_text(text_3, `第 ${get(data).page ?? ""} / ${get(pages) ?? ""} 页 · 共 ${get(data).total ?? ""} 张`));
          event("submit", form, search);
          append($$anchor3, fragment_9);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_8);
    };
    if_block(node_4, ($$render) => {
      if (get(error)) $$render(consequent_3);
      else if (get(loading) && !get(data)) $$render(consequent_4, 1);
      else if (get(data)) $$render(consequent_11, 2);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click", "dblclick"]);
export {
  Warehouse as default
};
