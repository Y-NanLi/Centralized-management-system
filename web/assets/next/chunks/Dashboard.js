/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, u as untrack, a as user_effect, i as if_block, b as append, c as pop, d as push, e as set, g as get, f as from_html, h as user_derived, j as child, r as reset, k as delegate, C as Card, l as first_child, m as sibling, n as each, o as only_child, t as template_effect, q as set_text, B as Button, v as html, w as next, x as clsx, y as cn, z as set_class, A as set_style, D as comment, E as money, F as delegated, G as set_attribute, H as text } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Stat } from "./stat.js";
import { E as Empty } from "./empty.js";
import { S as Select } from "./select.js";
import { t as tableCls, a as thCls, b as thRightCls, c as tdCls, r as rowClickCls, d as tdRightCls } from "./table.js";
import { I as ICON } from "./icons.js";
var root = from_html(`<option> </option>`);
var root_1 = from_html(`<option>全部成员</option> <!>`, 1);
var root_2 = from_html(`<span class="text-[12px] text-muted-foreground">查看成员工作台时不提供新建入口，切回“全部成员”再新建</span>`);
var root_3 = from_html(`<!>配置成本表`, 1);
var root_4 = from_html(`<!>报价单`, 1);
var root_5 = from_html(`<!>合同`, 1);
var root_6 = from_html(`<!>送货单`, 1);
var root_7 = from_html(`<!> <!> <!> <!> <!>`, 1);
var root_8 = from_html(`<!> <!>`, 1);
var root_9 = from_html(`<div class="mb-3.5 rounded-lg border border-border border-l-[3px] border-l-primary/70 bg-card px-4 py-3 shadow-[0_1px_2px_rgba(16,24,40,.04)]"><p class="text-[13px] leading-relaxed text-foreground/75"> </p></div>`);
var root_10 = from_html(`<div class="flex flex-wrap items-center justify-between gap-2 px-[18px] pt-4"><div class="flex items-center gap-2"><span class="h-[15px] w-[3px] rounded-full bg-primary"></span> <h3 class="text-[14.5px] font-semibold text-foreground">应收 · 开票提醒</h3></div> <button type="button" class="text-[12px] text-primary hover:underline">进入应收回款 →</button></div> <div class="grid grid-cols-1 gap-3 p-[18px] pt-3 sm:grid-cols-3"><button type="button" class="flex items-center justify-between gap-2 rounded-[9px] border border-border/70 px-3.5 py-3 text-left transition-colors hover:border-border hover:bg-muted/60"><span><span class="block text-[11.5px] text-muted-foreground">逾期未收</span> <b> </b></span> <span class="shrink-0 text-[11.5px] text-muted-foreground"> </span></button> <button type="button" class="flex items-center justify-between gap-2 rounded-[9px] border border-border/70 px-3.5 py-3 text-left transition-colors hover:border-border hover:bg-muted/60"><span><span class="block text-[11.5px] text-muted-foreground">已开票未回款</span> <b> </b></span> <span class="shrink-0 text-[11.5px] text-muted-foreground"> </span></button> <button type="button" class="flex items-center justify-between gap-2 rounded-[9px] border border-border/70 px-3.5 py-3 text-left transition-colors hover:border-border hover:bg-muted/60"><span><span class="block text-[11.5px] text-muted-foreground">未开票余额</span> <b class="mt-1 block text-[17px] tabular-nums text-foreground"> </b></span> <span class="shrink-0 text-[11.5px] text-muted-foreground">去看 →</span></button></div>`, 1);
var root_11 = from_html(`<div class="flex flex-1 flex-col items-center gap-1.5"><span> </span> <div style="height:150px"><div class="absolute inset-x-0 bottom-0 rounded-t-[5px] bg-gradient-to-b from-[#5f9bf0] to-primary shadow-[0_10px_18px_-14px_rgba(30,75,143,.9)]"></div></div> <span> </span></div>`);
var root_12 = from_html(`<div class="mb-1 flex items-center gap-2"><span class="h-[15px] w-[3px] rounded-full bg-primary"></span> <h3 class="text-[14.5px] font-semibold text-foreground">近 6 个月合同金额</h3></div> <p class="mb-4 text-[12px] text-muted-foreground">按合同日期统计，已取消的不计；没有合同的月份留空槽</p> <div class="flex h-[228px] items-end gap-3 px-1"></div>`, 1);
var root_13 = from_html(`<button type="button" class="group flex w-full items-center gap-2.5 rounded-[9px] border border-border/70 px-3 py-2.5 text-left transition-colors hover:border-border hover:bg-muted/60"><span class="shrink-0 rounded-[5px] bg-[#2f6fd0]/10 px-1.5 py-0.5 text-[10.5px] font-semibold text-[#2f6fd0]"> </span> <span class="min-w-0 flex-1"><span class="flex items-center gap-2"><b class="truncate text-[13px] font-medium text-foreground"> </b> <span> </span></span> <span class="mt-0.5 block truncate text-[11.5px] text-muted-foreground tabular-nums"> </span></span> <span class="shrink-0 text-[11.5px] text-muted-foreground transition-colors group-hover:text-primary">查看 →</span></button>`);
var root_14 = from_html(`<button type="button" class="group flex w-full items-center gap-2.5 rounded-[9px] border border-border/70 px-3 py-2.5 text-left transition-colors hover:border-border hover:bg-muted/60"><span class="shrink-0 rounded-[5px] bg-primary/10 px-1.5 py-0.5 text-[10.5px] font-semibold text-primary"> </span> <span class="min-w-0 flex-1"><span class="flex items-center gap-2"><b class="truncate text-[13px] font-medium text-foreground"> </b> <span> </span></span> <span class="mt-0.5 block truncate text-[11.5px] text-muted-foreground tabular-nums"> </span></span> <span class="shrink-0 text-[11.5px] text-muted-foreground transition-colors group-hover:text-primary">查看 →</span></button>`);
var root_15 = from_html(`<div class="mb-1 flex items-center gap-2"><span class="h-[15px] w-[3px] rounded-full bg-primary"></span> <h3 class="text-[14.5px] font-semibold text-foreground">待跟进</h3></div> <p class="mb-3 text-[12px] leading-relaxed text-muted-foreground">报价还没转合同；合同没结束的列在这里（草稿、已签订、交货中），已完成和已取消的自动收起</p> <div class="mb-1.5 flex items-center justify-between"><span class="text-[11.5px] font-medium text-foreground/70">报价未转合同</span> <span class="text-[11px] tabular-nums text-muted-foreground"> </span></div> <div class="thin-scroll flex max-h-[252px] flex-col gap-2 overflow-y-auto pr-0.5"></div> <div class="mb-1.5 mt-3 flex items-center justify-between border-t border-border/70 pt-3"><span class="text-[11.5px] font-medium text-foreground/70">合同待跟进</span> <span class="text-[11px] tabular-nums text-muted-foreground"> </span></div> <div class="thin-scroll flex max-h-[252px] flex-col gap-2 overflow-y-auto pr-0.5"></div>`, 1);
var root_16 = from_html(`<th>归属人</th>`);
var root_17 = from_html(`<td> </td>`);
var root_18 = from_html(`<tr><td><span> </span></td><td> </td><td> </td><!><td> </td><td><span><span class="size-1 rounded-full bg-current opacity-70"></span> </span></td><td> </td></tr>`);
var root_19 = from_html(`<tr><td class="px-3 py-3"><!></td></tr>`);
var root_20 = from_html(`<div class="flex items-center gap-2 px-[18px] pt-4"><span class="h-[15px] w-[3px] rounded-full bg-primary"></span> <h3 class="text-[14.5px] font-semibold text-foreground">最近单据</h3></div> <div class="mt-3 overflow-x-auto"><table><thead><tr><th>类型</th><th>编号</th><th>客户</th><!><th>金额</th><th>状态</th><th>日期</th></tr></thead><tbody><!></tbody></table></div>`, 1);
var root_21 = from_html(`<!> <!> <div class="mb-4 grid grid-cols-4 gap-3.5 max-[1180px]:grid-cols-2"><!> <!> <!> <!></div> <!> <div class="grid grid-cols-[1.25fr_1fr] items-start gap-3.5 max-[1180px]:grid-cols-1"><!> <!></div> <!>`, 1);
var root_22 = from_html(`<div class="ui-v2"><!></div>`);
function Dashboard($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const isGuest = user_derived(() => get(me)?.role === "guest");
  const ownerFromUrl = user_derived(() => get(isAdmin) ? String($$props.params.get("owner") || "") : "");
  let clientBusy = state(false);
  async function genClient() {
    if (get(clientBusy)) return;
    set(clientBusy, true);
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
      set(clientBusy, false);
    }
  }
  let owner = state(proxy(untrack(() => String($$props.params.get("owner") || ""))));
  let data = state(null);
  let quote = state(null);
  let error = state("");
  let loading = state(true);
  user_effect(() => {
    let alive = true;
    set(loading, true);
    set(error, "");
    (async () => {
      try {
        const path = "/dashboard" + (get(ownerFromUrl) ? "?owner=" + encodeURIComponent(get(ownerFromUrl)) : "");
        const [d, qt] = await Promise.all([
          $$props.ctx.api(path),
          $$props.ctx.api("/daily-quote").catch(() => null)
        ]);
        if (!alive) return;
        set(data, d, true);
        set(quote, qt, true);
      } catch (e) {
        if (!alive) return;
        set(error, String(e?.message || e || "加载失败"), true);
      } finally {
        if (alive) {
          set(loading, false);
          $$props.onReady?.();
        }
      }
    })();
    return () => {
      alive = false;
    };
  });
  const maxAmt = user_derived(() => get(data) ? Math.max(...get(data).trend.map((t) => t.contract_amount), 1) : 1);
  const showOwnerCol = user_derived(() => get(isAdmin) && !get(ownerFromUrl));
  const taskTotal = user_derived(() => get(data) ? get(data).tasks.quote_no_contract.length + get(data).tasks.contract_no_delivery.length : 0);
  const title = user_derived(() => get(ownerFromUrl) ? `${get(data)?.owner_name || "成员"}的工作台` : get(isAdmin) ? "工作台" : "我的工作台");
  const desc = user_derived(() => {
    if (!get(data)) return "";
    const month = get(data).month;
    if (get(isGuest)) return `${month} 业务概览 · 游客数据仅属于本浏览器`;
    if (get(ownerFromUrl)) return `${month} 业务概览 · 正在看成员 #${get(ownerFromUrl)}`;
    if (get(isAdmin)) return `${month} 业务概览 · 全部成员汇总，可切换成员查看`;
    return `${month} 业务概览 · 只统计你本人名下的客户、货品与单据`;
  });
  function onOwnerChange(e) {
    const v = e.currentTarget.value;
    set(owner, v, true);
    $$props.ctx.nav("#/dashboard" + (v ? "?owner=" + encodeURIComponent(v) : ""));
  }
  function ageTone(days) {
    const n = Math.max(0, Number(days) || 0);
    if (n >= 15) return { cls: "bg-destructive/10 text-destructive", n };
    if (n >= 7) return { cls: "bg-warning/14 text-warning", n };
    return { cls: "bg-muted text-muted-foreground", n };
  }
  function barHeight(amount) {
    const a = Number(amount) || 0;
    if (a <= 0) return 0;
    return Math.max(4, Math.round(a / get(maxAmt) * 150));
  }
  function wan(amount) {
    return amount ? Math.round(amount / 1e4 * 10) / 10 + "万" : "";
  }
  const typeTone = {
    quote: "border-transparent bg-[#2f6fd0]/10 text-[#2f6fd0]",
    contract: "border-transparent bg-primary/10 text-primary",
    delivery: "border-transparent bg-success/12 text-success"
  };
  function statusTone(type, status) {
    const s = String(status || "");
    if (/(cancel|void|作废|取消)/.test(s)) return "border-transparent bg-destructive/10 text-destructive";
    if (/(signed|done|completed|已完成|已签订|已完成)/.test(s)) return "border-transparent bg-success/12 text-success";
    if (/(pending|待|delivering|交货)/.test(s)) return "border-transparent bg-warning/14 text-warning";
    return "border-transparent bg-muted text-muted-foreground";
  }
  var div = root_22();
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
          Empty($$anchor3, { title: "正在加载工作台…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_10 = ($$anchor2) => {
      var fragment_4 = root_21();
      var node_1 = first_child(fragment_4);
      Page_head(node_1, {
        get title() {
          return get(title);
        },
        get desc() {
          return get(desc);
        },
        children: ($$anchor3, $$slotProps) => {
          var fragment_5 = root_8();
          var node_2 = first_child(fragment_5);
          {
            var consequent_2 = ($$anchor4) => {
              Select($$anchor4, {
                class: "w-[150px]",
                onchange: onOwnerChange,
                get value() {
                  return get(owner);
                },
                set value($$value) {
                  set(owner, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_7 = root_1();
                  var option = first_child(fragment_7);
                  option.value = option.__value = "";
                  var node_3 = sibling(option, 2);
                  each(node_3, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor6, o) => {
                    var option_1 = root();
                    var text2 = only_child(option_1);
                    var option_1_value = {};
                    template_effect(
                      ($0) => {
                        set_text(text2, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                        if (option_1_value !== (option_1_value = $0)) {
                          option_1.value = (option_1.__value = option_1_value) ?? "";
                        }
                      },
                      [() => String(get(o).id)]
                    );
                    append($$anchor6, option_1);
                  });
                  append($$anchor5, fragment_7);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_2, ($$render) => {
              if (get(isAdmin)) $$render(consequent_2);
            });
          }
          var node_4 = sibling(node_2, 2);
          {
            var consequent_3 = ($$anchor4) => {
              var span = root_2();
              append($$anchor4, span);
            };
            var alternate = ($$anchor4) => {
              var fragment_8 = root_7();
              var node_5 = first_child(fragment_8);
              Button(node_5, {
                variant: "outline",
                href: "#/cost",
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_9 = root_3();
                  var node_6 = first_child(fragment_9);
                  html(node_6, () => ICON("calculator"));
                  next();
                  append($$anchor5, fragment_9);
                },
                $$slots: { default: true }
              });
              var node_7 = sibling(node_5, 2);
              Button(node_7, {
                onclick: () => $$props.ctx.nav("#/doc/new?type=quote"),
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_10 = root_4();
                  var node_8 = first_child(fragment_10);
                  html(node_8, () => ICON("file-text"));
                  next();
                  append($$anchor5, fragment_10);
                },
                $$slots: { default: true }
              });
              var node_9 = sibling(node_7, 2);
              Button(node_9, {
                variant: "outline",
                onclick: () => $$props.ctx.nav("#/doc/new?type=contract"),
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_11 = root_5();
                  var node_10 = first_child(fragment_11);
                  html(node_10, () => ICON("file-done"));
                  next();
                  append($$anchor5, fragment_11);
                },
                $$slots: { default: true }
              });
              var node_11 = sibling(node_9, 2);
              Button(node_11, {
                variant: "outline",
                onclick: () => $$props.ctx.nav("#/doc/new?type=delivery"),
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_12 = root_6();
                  var node_12 = first_child(fragment_12);
                  html(node_12, () => ICON("printer"));
                  next();
                  append($$anchor5, fragment_12);
                },
                $$slots: { default: true }
              });
              var node_13 = sibling(node_11, 2);
              {
                var consequent_4 = ($$anchor5) => {
                  Button($$anchor5, {
                    variant: "outline",
                    get disabled() {
                      return get(clientBusy);
                    },
                    onclick: genClient,
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_1 = text();
                      template_effect(() => set_text(text_1, get(clientBusy) ? "正在生成…" : "生成客户端（.exe）"));
                      append($$anchor6, text_1);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_13, ($$render) => {
                  if (get(me)?.role === "sales") $$render(consequent_4);
                });
              }
              append($$anchor4, fragment_8);
            };
            if_block(node_4, ($$render) => {
              if (get(ownerFromUrl)) $$render(consequent_3);
              else $$render(alternate, -1);
            });
          }
          append($$anchor3, fragment_5);
        },
        $$slots: { default: true }
      });
      var node_14 = sibling(node_1, 2);
      {
        var consequent_5 = ($$anchor3) => {
          var div_1 = root_9();
          var p = child(div_1);
          var text_2 = only_child(p, true);
          reset(div_1);
          template_effect(() => set_text(text_2, get(quote).text));
          append($$anchor3, div_1);
        };
        if_block(node_14, ($$render) => {
          if (get(quote) && get(quote).text) $$render(consequent_5);
        });
      }
      var div_2 = sibling(node_14, 2);
      var node_15 = child(div_2);
      {
        let $0 = user_derived(() => get(data).counts.quote + get(data).counts.contract + get(data).counts.delivery);
        let $1 = user_derived(() => `报价 ${get(data).counts.quote} · 合同 ${get(data).counts.contract} · 送货 ${get(data).counts.delivery}`);
        Stat(node_15, {
          label: "本月单据",
          get value() {
            return get($0);
          },
          get sub() {
            return get($1);
          }
        });
      }
      var node_16 = sibling(node_15, 2);
      {
        let $0 = user_derived(() => money(get(data).amount.contract));
        let $1 = user_derived(() => `报价累计 ${money(get(data).amount.quote)}`);
        Stat(node_16, {
          label: "合同金额（累计）",
          get value() {
            return get($0);
          },
          get sub() {
            return get($1);
          },
          tone: "warning"
        });
      }
      var node_17 = sibling(node_16, 2);
      {
        let $0 = user_derived(() => `${get(data).customers} / ${get(data).products}`);
        let $1 = user_derived(() => get(ownerFromUrl) || !get(isAdmin) ? "本人名下客户与货品" : "全部成员客户与货品");
        Stat(node_17, {
          label: "客户 / 货品",
          get value() {
            return get($0);
          },
          get sub() {
            return get($1);
          },
          tone: "success"
        });
      }
      var node_18 = sibling(node_17, 2);
      {
        let $0 = user_derived(() => `报价未转合同 ${get(data).tasks.quote_no_contract.length} · 合同待跟进 ${get(data).tasks.contract_no_delivery.length}`);
        Stat(node_18, {
          label: "待跟进",
          get value() {
            return get(taskTotal);
          },
          get sub() {
            return get($0);
          }
        });
      }
      reset(div_2);
      var node_19 = sibling(div_2, 2);
      {
        var consequent_6 = ($$anchor3) => {
          Card($$anchor3, {
            class: "mb-4",
            padded: false,
            children: ($$anchor4, $$slotProps) => {
              var fragment_16 = root_10();
              var div_3 = first_child(fragment_16);
              var button = sibling(child(div_3), 2);
              reset(div_3);
              var div_4 = sibling(div_3, 2);
              var button_1 = child(div_4);
              var span_1 = child(button_1);
              var b = sibling(child(span_1), 2);
              var text_3 = only_child(b, true);
              reset(span_1);
              var span_2 = sibling(span_1, 2);
              var text_4 = only_child(span_2);
              reset(button_1);
              var button_2 = sibling(button_1, 2);
              var span_3 = child(button_2);
              var b_1 = sibling(child(span_3), 2);
              var text_5 = only_child(b_1, true);
              reset(span_3);
              var span_4 = sibling(span_3, 2);
              var text_6 = only_child(span_4);
              reset(button_2);
              var button_3 = sibling(button_2, 2);
              var span_5 = child(button_3);
              var b_2 = sibling(child(span_5), 2);
              var text_7 = only_child(b_2, true);
              reset(span_5);
              next(2);
              reset(button_3);
              reset(div_4);
              template_effect(
                ($0, $1, $2, $3, $4) => {
                  set_class(b, 1, $0);
                  set_text(text_3, $1);
                  set_text(text_4, `${get(data).finance.overdue_count ?? ""} 笔 →`);
                  set_class(b_1, 1, $2);
                  set_text(text_5, $3);
                  set_text(text_6, `${get(data).finance.invoiced_unpaid_count ?? ""} 笔 →`);
                  set_text(text_7, $4);
                },
                [
                  () => clsx(cn("mt-1 block text-[17px] tabular-nums", get(data).finance.overdue_count ? "text-destructive" : "text-foreground")),
                  () => money(get(data).finance.overdue_amount),
                  () => clsx(cn("mt-1 block text-[17px] tabular-nums", get(data).finance.invoiced_unpaid_count ? "text-warning" : "text-foreground")),
                  () => money(get(data).finance.invoiced_unpaid),
                  () => money(get(data).finance.uninvoiced_amount)
                ]
              );
              delegated("click", button, () => $$props.ctx.nav("#/finance"));
              delegated("click", button_1, () => $$props.ctx.nav("#/finance?tab=ar&st=overdue"));
              delegated("click", button_2, () => $$props.ctx.nav("#/finance?tab=ar&inv=yes"));
              delegated("click", button_3, () => $$props.ctx.nav("#/finance?tab=ar&inv=no"));
              append($$anchor4, fragment_16);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_19, ($$render) => {
          if (get(data).finance) $$render(consequent_6);
        });
      }
      var div_5 = sibling(node_19, 2);
      var node_20 = child(div_5);
      Card(node_20, {
        children: ($$anchor3, $$slotProps) => {
          var fragment_17 = root_12();
          var div_6 = sibling(first_child(fragment_17), 4);
          each(div_6, 23, () => get(data).trend, (t) => t.month, ($$anchor4, t, i) => {
            var div_7 = root_11();
            var span_6 = child(div_7);
            var text_8 = only_child(span_6, true);
            var div_8 = sibling(span_6, 2);
            var div_9 = only_child(div_8);
            var span_7 = sibling(div_8, 2);
            var text_9 = only_child(span_7);
            reset(div_7);
            template_effect(
              ($0, $1, $2, $3, $4, $5) => {
                set_class(span_6, 1, $0);
                set_text(text_8, $1);
                set_class(div_8, 1, $2);
                set_style(div_9, `height:${$3 ?? ""}px`);
                set_class(span_7, 1, $4);
                set_text(text_9, `${$5 ?? ""}月`);
              },
              [
                () => clsx(cn("h-[13px] text-[10.5px] tabular-nums", get(i) === get(data).trend.length - 1 ? "font-medium text-foreground/70" : "text-muted-foreground")),
                () => wan(get(t).contract_amount) || "—",
                () => clsx(cn("relative w-full max-w-[46px] overflow-hidden rounded-[5px]", get(i) === get(data).trend.length - 1 ? "bg-primary/[.13] ring-1 ring-inset ring-primary/15" : "bg-muted/55")),
                () => barHeight(get(t).contract_amount),
                () => clsx(cn("text-[10.5px]", get(i) === get(data).trend.length - 1 ? "font-medium text-foreground/80" : "text-muted-foreground")),
                () => get(t).month.slice(5)
              ]
            );
            append($$anchor4, div_7);
          });
          reset(div_6);
          append($$anchor3, fragment_17);
        },
        $$slots: { default: true }
      });
      var node_21 = sibling(node_20, 2);
      Card(node_21, {
        children: ($$anchor3, $$slotProps) => {
          var fragment_18 = root_15();
          var div_10 = sibling(first_child(fragment_18), 4);
          var span_8 = sibling(child(div_10), 2);
          var text_10 = only_child(span_8);
          reset(div_10);
          var div_11 = sibling(div_10, 2);
          each(
            div_11,
            21,
            () => get(data).tasks.quote_no_contract,
            (x) => x.id,
            ($$anchor4, x) => {
              var button_4 = root_13();
              var span_9 = child(button_4);
              var text_11 = only_child(span_9, true);
              var span_10 = sibling(span_9, 2);
              var span_11 = child(span_10);
              var b_3 = child(span_11);
              var text_12 = only_child(b_3, true);
              var span_12 = sibling(b_3, 2);
              var text_13 = only_child(span_12);
              reset(span_11);
              var span_13 = sibling(span_11, 2);
              var text_14 = only_child(span_13);
              reset(span_10);
              next(2);
              reset(button_4);
              template_effect(
                ($0, $1, $2, $3) => {
                  set_text(text_11, $0);
                  set_text(text_12, get(x).customer_name || "未填客户");
                  set_class(span_12, 1, $1);
                  set_text(text_13, `已放 ${$2 ?? ""} 天`);
                  set_text(text_14, `${get(x).doc_no ?? ""} · ${get(x).doc_date ?? ""} · ${$3 ?? ""}`);
                },
                [
                  () => get(x).doc_no.split("-")[1] || "",
                  () => clsx(cn("shrink-0 rounded-full px-1.5 py-0.5 text-[10.5px]", ageTone(get(x).days).cls)),
                  () => ageTone(get(x).days).n,
                  () => money(get(x).amount)
                ]
              );
              delegated("click", button_4, () => $$props.ctx.nav("#/doc?id=" + get(x).id));
              append($$anchor4, button_4);
            },
            ($$anchor4) => {
              var fragment_19 = comment();
              var node_22 = first_child(fragment_19);
              Empty(node_22, { class: "py-5", title: "没有待转合同的报价单" });
              append($$anchor4, fragment_19);
            }
          );
          reset(div_11);
          var div_12 = sibling(div_11, 2);
          var span_14 = sibling(child(div_12), 2);
          var text_15 = only_child(span_14);
          reset(div_12);
          var div_13 = sibling(div_12, 2);
          each(
            div_13,
            21,
            () => get(data).tasks.contract_no_delivery,
            (x) => x.id,
            ($$anchor4, x) => {
              var button_5 = root_14();
              var span_15 = child(button_5);
              var text_16 = only_child(span_15, true);
              var span_16 = sibling(span_15, 2);
              var span_17 = child(span_16);
              var b_4 = child(span_17);
              var text_17 = only_child(b_4, true);
              var span_18 = sibling(b_4, 2);
              var text_18 = only_child(span_18);
              reset(span_17);
              var span_19 = sibling(span_17, 2);
              var text_19 = only_child(span_19);
              reset(span_16);
              next(2);
              reset(button_5);
              template_effect(
                ($0, $1, $2, $3) => {
                  set_text(text_16, $0);
                  set_text(text_17, get(x).customer_name || "未填客户");
                  set_class(span_18, 1, $1);
                  set_text(text_18, `已放 ${$2 ?? ""} 天`);
                  set_text(text_19, `${get(x).doc_no ?? ""} · ${get(x).doc_date ?? ""} · ${$3 ?? ""}`);
                },
                [
                  () => get(x).doc_no.split("-")[1] || "",
                  () => clsx(cn("shrink-0 rounded-full px-1.5 py-0.5 text-[10.5px]", ageTone(get(x).days).cls)),
                  () => ageTone(get(x).days).n,
                  () => money(get(x).amount)
                ]
              );
              delegated("click", button_5, () => $$props.ctx.nav("#/doc?id=" + get(x).id));
              append($$anchor4, button_5);
            },
            ($$anchor4) => {
              var fragment_20 = comment();
              var node_23 = first_child(fragment_20);
              Empty(node_23, { class: "py-5", title: "没有待跟进的合同" });
              append($$anchor4, fragment_20);
            }
          );
          reset(div_13);
          template_effect(() => {
            set_text(text_10, `${get(data).tasks.quote_no_contract.length ?? ""} 张`);
            set_text(text_15, `${get(data).tasks.contract_no_delivery.length ?? ""} 张`);
          });
          append($$anchor3, fragment_18);
        },
        $$slots: { default: true }
      });
      reset(div_5);
      var node_24 = sibling(div_5, 2);
      Card(node_24, {
        class: "mt-4",
        padded: false,
        children: ($$anchor3, $$slotProps) => {
          var fragment_21 = root_20();
          var div_14 = sibling(first_child(fragment_21), 2);
          var table = child(div_14);
          var thead = child(table);
          var tr = child(thead);
          var th = child(tr);
          var th_1 = sibling(th);
          var th_2 = sibling(th_1);
          var node_25 = sibling(th_2);
          {
            var consequent_7 = ($$anchor4) => {
              var th_3 = root_16();
              template_effect(() => set_class(th_3, 1, clsx(thCls)));
              append($$anchor4, th_3);
            };
            if_block(node_25, ($$render) => {
              if (get(showOwnerCol)) $$render(consequent_7);
            });
          }
          var th_4 = sibling(node_25);
          var th_5 = sibling(th_4);
          var th_6 = sibling(th_5);
          reset(tr);
          reset(thead);
          var tbody = sibling(thead);
          var node_26 = child(tbody);
          {
            var consequent_9 = ($$anchor4) => {
              var fragment_22 = comment();
              var node_27 = first_child(fragment_22);
              each(node_27, 17, () => get(data).recent, (x) => x.id, ($$anchor5, x) => {
                var tr_1 = root_18();
                var td = child(tr_1);
                var span_20 = child(td);
                var text_20 = only_child(span_20, true);
                reset(td);
                var td_1 = sibling(td);
                var text_21 = only_child(td_1, true);
                var td_2 = sibling(td_1);
                var text_22 = only_child(td_2, true);
                var node_28 = sibling(td_2);
                {
                  var consequent_8 = ($$anchor6) => {
                    var td_3 = root_17();
                    var text_23 = only_child(td_3, true);
                    template_effect(
                      ($0) => {
                        set_class(td_3, 1, $0);
                        set_text(text_23, get(x).owner_name || get(x).owner_username || "—");
                      },
                      [() => clsx(cn(tdCls, "text-[12px] text-muted-foreground"))]
                    );
                    append($$anchor6, td_3);
                  };
                  if_block(node_28, ($$render) => {
                    if (get(showOwnerCol)) $$render(consequent_8);
                  });
                }
                var td_4 = sibling(node_28);
                var text_24 = only_child(td_4, true);
                var td_5 = sibling(td_4);
                var span_21 = child(td_5);
                var text_25 = sibling(child(span_21));
                reset(span_21);
                reset(td_5);
                var td_6 = sibling(td_5);
                var text_26 = only_child(td_6, true);
                reset(tr_1);
                template_effect(
                  ($0, $1, $2, $3, $4, $5, $6) => {
                    set_class(tr_1, 1, clsx(rowClickCls));
                    set_class(td, 1, clsx(tdCls));
                    set_class(span_20, 1, $0);
                    set_text(text_20, $1);
                    set_class(td_1, 1, $2);
                    set_text(text_21, get(x).doc_no);
                    set_class(td_2, 1, clsx(tdCls));
                    set_text(text_22, get(x).customer_name || "—");
                    set_class(td_4, 1, clsx(tdRightCls));
                    set_text(text_24, $3);
                    set_class(td_5, 1, clsx(tdCls));
                    set_class(span_21, 1, $4);
                    set_text(text_25, ` ${$5 ?? ""}`);
                    set_class(td_6, 1, $6);
                    set_text(text_26, get(x).doc_date);
                  },
                  [
                    () => clsx(cn("inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", typeTone[get(x).type] || "bg-muted text-muted-foreground")),
                    () => $$props.ctx.typeLabel(get(x).type),
                    () => clsx(cn(tdCls, "font-mono text-[12px] text-muted-foreground")),
                    () => money(get(x).amount),
                    () => clsx(cn("inline-flex items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", statusTone(get(x).type, get(x).status))),
                    () => $$props.ctx.statusLabel(get(x).type, get(x).status),
                    () => clsx(cn(tdCls, "text-[12px] text-muted-foreground"))
                  ]
                );
                delegated("click", tr_1, () => $$props.ctx.nav("#/doc?id=" + get(x).id));
                append($$anchor5, tr_1);
              });
              append($$anchor4, fragment_22);
            };
            var alternate_1 = ($$anchor4) => {
              var tr_2 = root_19();
              var td_7 = child(tr_2);
              var node_29 = child(td_7);
              Empty(node_29, { title: "还没有单据", desc: "点右上角新建一张" });
              reset(td_7);
              reset(tr_2);
              template_effect(() => set_attribute(td_7, "colspan", get(showOwnerCol) ? 7 : 6));
              append($$anchor4, tr_2);
            };
            if_block(node_26, ($$render) => {
              if (get(data).recent.length) $$render(consequent_9);
              else $$render(alternate_1, -1);
            });
          }
          reset(tbody);
          reset(table);
          reset(div_14);
          template_effect(() => {
            set_class(table, 1, clsx(tableCls));
            set_class(th, 1, clsx(thCls));
            set_class(th_1, 1, clsx(thCls));
            set_class(th_2, 1, clsx(thCls));
            set_class(th_4, 1, clsx(thRightCls));
            set_class(th_5, 1, clsx(thCls));
            set_class(th_6, 1, clsx(thCls));
          });
          append($$anchor3, fragment_21);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_4);
    };
    if_block(node, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(data)) $$render(consequent_1, 1);
      else if (get(data)) $$render(consequent_10, 2);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Dashboard as default
};
