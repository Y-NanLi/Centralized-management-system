/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, B as Button, a as set, c as clsx, d as cn, e as set_class, f as set_attribute } from "./button.js";
import { u as untrack, a as user_effect, b as append, p as pop, c as push, k as text, f as from_html, g as get, e as child, n as next, s as sibling, r as reset, i as first_child, o as only_child, t as template_effect, j as set_text, q as event, d as user_derived } from "./mount.js";
import { e as each } from "./each.js";
import { P as Page_head } from "./page-head.js";
import { C as Card } from "./card.js";
import { I as Input } from "./input.js";
import { S as Select } from "./select.js";
import { S as Stat } from "./stat.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, e as rowCls, t as tableCls, a as thCls } from "./table.js";
var root = from_html(`<option> </option>`);
var root_1 = from_html(`<option>全部成员</option> <!>`, 1);
var root_2 = from_html(`<option>全部操作</option> <!>`, 1);
var root_3 = from_html(`<div class="p-4"><!></div>`);
var root_4 = from_html(`<tr><td> </td><td><div class="font-medium text-foreground"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></td><td><span> </span> <div class="mt-0.5 font-mono text-[11px] text-muted-foreground/80"> </div></td><td> </td><td><span> </span></td><td> </td></tr>`);
var root_5 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>时间</th><th>成员</th><th>操作</th><th>对象</th><th>详情</th><th>IP</th></tr></thead><tbody></tbody></table></div>`);
var root_6 = from_html(`<div class="flex flex-wrap items-start gap-2 border-b border-border px-4 py-3"><form class="flex flex-1 flex-wrap items-center gap-2"><div class="relative min-w-[220px] flex-1"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!> <!> <!> <span class="text-[12px] text-muted-foreground">至</span> <!> <!> <!></form> <div class="flex items-center gap-2"><span class="text-[12px] tabular-nums text-muted-foreground"> </span> <!> <!></div></div> <!> <div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground">日志由服务端在每次操作时自动写入，页面上只能查看和导出，不能修改或删除；建议定期导出存档。</div>`, 1);
var root_7 = from_html(`<div class="grid grid-cols-2 gap-3 lg:grid-cols-4"><!> <!> <!> <!></div> <!>`, 1);
var root_8 = from_html(`<div class="ui-v2"><!> <!></div>`);
function Logs($$anchor, $$props) {
  push($$props, true);
  const PAGE_SIZE = 50;
  const DANGER = /(delete|disable|purge|destroy)/;
  const kw0 = untrack(() => $$props.params.get("kw") || "");
  const action0 = untrack(() => $$props.params.get("action") || "");
  const userId0 = untrack(() => $$props.params.get("user_id") || "");
  const from0 = untrack(() => $$props.params.get("from") || "");
  const to0 = untrack(() => $$props.params.get("to") || "");
  const page0 = untrack(() => Math.max(1, Number($$props.params.get("page") || 1) || 1));
  let kw = state(proxy(kw0));
  let action = state(proxy(action0));
  let userId = state(proxy(userId0));
  let from = state(proxy(from0));
  let to = state(proxy(to0));
  let data = state(null);
  let error = state("");
  let loading = state(true);
  const cols = [
    ["kw", kw0],
    ["action", action0],
    ["user_id", userId0],
    ["from", from0],
    ["to", to0]
  ];
  function logHash(patch = {}) {
    const p = new URLSearchParams();
    for (const [k, v0] of cols) {
      const v = k in patch ? patch[k] : v0;
      if (v) p.set(k, v);
    }
    const page = patch.page != null ? patch.page : page0;
    if (page && Number(page) > 1) p.set("page", String(page));
    return "#/logs" + (p.toString() ? "?" + p.toString() : "");
  }
  async function load() {
    set(loading, true);
    set(error, "");
    const qs = new URLSearchParams();
    qs.set("page", String(page0));
    qs.set("size", String(PAGE_SIZE));
    if (kw0) qs.set("kw", kw0);
    if (action0) qs.set("action", action0);
    if (userId0) qs.set("user_id", userId0);
    if (from0) qs.set("from", from0 + "T00:00:00");
    if (to0) qs.set("to", to0 + "T23:59:59.999");
    try {
      set(data, await $$props.ctx.api("/logs?" + qs.toString()), true);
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
  function filter(e) {
    e.preventDefault();
    $$props.ctx.nav(logHash({
      kw: get(kw).trim(),
      user_id: get(userId),
      action: get(action),
      from: get(from),
      to: get(to),
      page: 1
    }));
  }
  function cut(s, n = 70) {
    const t = String(s == null ? "" : s);
    return t.length > n ? t.slice(0, n) + "…" : t;
  }
  async function exportCsv() {
    const qs = new URLSearchParams();
    if (kw0) qs.set("kw", kw0);
    if (action0) qs.set("action", action0);
    if (userId0) qs.set("user_id", userId0);
    if (from0) qs.set("from", from0 + "T00:00:00");
    if (to0) qs.set("to", to0 + "T23:59:59.999");
    try {
      const res = await fetch("/api/logs/export?" + qs.toString(), {
        headers: $$props.ctx.state.token ? { Authorization: "Bearer " + $$props.ctx.state.token } : {}
      });
      if (!res.ok) throw new Error("导出失败 " + res.status);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `系统日志-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5e3);
      $$props.ctx.toast(`已导出 ${get(data)?.total ?? 0} 条日志`);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  var div = root_8();
  var node = child(div);
  Page_head(node, {
    title: "系统日志",
    desc: "全系统操作轨迹：谁在什么时候新建、修改、删除或盖了什么；只有系统管理员能看到这一页",
    children: ($$anchor2, $$slotProps) => {
      Button($$anchor2, {
        variant: "outline",
        onclick: exportCsv,
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text$1 = text("导出 CSV");
          append($$anchor3, text$1);
        },
        $$slots: { default: true }
      });
    },
    $$slots: { default: true }
  });
  var node_1 = sibling(node, 2);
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
          Empty($$anchor3, { title: "正在加载日志…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_5 = ($$anchor2) => {
      var fragment_5 = root_7();
      var div_1 = first_child(fragment_5);
      var node_2 = child(div_1);
      {
        let $0 = user_derived(() => `自 ${String(get(data).summary.first_at || "").slice(0, 10) || "—"} 起累计`);
        Stat(node_2, {
          label: "全部记录",
          get value() {
            return get(data).summary.total;
          },
          get sub() {
            return get($0);
          },
          tone: "primary"
        });
      }
      var node_3 = sibling(node_2, 2);
      Stat(node_3, {
        label: "今日",
        get value() {
          return get(data).summary.today;
        },
        sub: "按服务器日期统计"
      });
      var node_4 = sibling(node_3, 2);
      Stat(node_4, {
        label: "近 7 天",
        get value() {
          return get(data).summary.week;
        },
        sub: "含今天",
        tone: "success"
      });
      var node_5 = sibling(node_4, 2);
      Stat(node_5, {
        label: "涉及成员",
        get value() {
          return get(data).summary.members;
        },
        sub: "产生过操作的账号"
      });
      reset(div_1);
      var node_6 = sibling(div_1, 2);
      Card(node_6, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_6 = root_6();
          var div_2 = first_child(fragment_6);
          var form = child(div_2);
          var div_3 = child(form);
          var node_7 = sibling(child(div_3), 2);
          Input(node_7, {
            class: "pl-8",
            placeholder: "关键词：单号 / 客户 / 账号 / IP",
            get value() {
              return get(kw);
            },
            set value($$value) {
              set(kw, $$value, true);
            }
          });
          reset(div_3);
          var node_8 = sibling(div_3, 2);
          Select(node_8, {
            class: "w-[170px]",
            get value() {
              return get(userId);
            },
            set value($$value) {
              set(userId, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_7 = root_1();
              var option = first_child(fragment_7);
              option.value = option.__value = "";
              var node_9 = sibling(option, 2);
              each(node_9, 17, () => get(data).members, (u) => u.id, ($$anchor5, u) => {
                var option_1 = root();
                var text_1 = only_child(option_1);
                var option_1_value = {};
                template_effect(
                  ($0) => {
                    set_text(text_1, `${get(u).display_name ?? ""}（${get(u).role_label ?? ""}）`);
                    if (option_1_value !== (option_1_value = $0)) {
                      option_1.value = (option_1.__value = option_1_value) ?? "";
                    }
                  },
                  [() => String(get(u).id)]
                );
                append($$anchor5, option_1);
              });
              append($$anchor4, fragment_7);
            },
            $$slots: { default: true }
          });
          var node_10 = sibling(node_8, 2);
          Select(node_10, {
            class: "w-[190px]",
            get value() {
              return get(action);
            },
            set value($$value) {
              set(action, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_8 = root_2();
              var option_2 = first_child(fragment_8);
              option_2.value = option_2.__value = "";
              var node_11 = sibling(option_2, 2);
              each(node_11, 17, () => get(data).actions, (a) => a.action, ($$anchor5, a) => {
                var option_3 = root();
                var text_2 = only_child(option_3);
                var option_3_value = {};
                template_effect(() => {
                  set_text(text_2, `${get(a).label ?? ""} · ${get(a).count ?? ""}`);
                  if (option_3_value !== (option_3_value = get(a).action)) {
                    option_3.value = (option_3.__value = option_3_value) ?? "";
                  }
                });
                append($$anchor5, option_3);
              });
              append($$anchor4, fragment_8);
            },
            $$slots: { default: true }
          });
          var node_12 = sibling(node_10, 2);
          Input(node_12, {
            class: "w-[136px]",
            type: "date",
            title: "开始日期",
            get value() {
              return get(from);
            },
            set value($$value) {
              set(from, $$value, true);
            }
          });
          var node_13 = sibling(node_12, 4);
          Input(node_13, {
            class: "w-[136px]",
            type: "date",
            title: "结束日期",
            get value() {
              return get(to);
            },
            set value($$value) {
              set(to, $$value, true);
            }
          });
          var node_14 = sibling(node_13, 2);
          Button(node_14, {
            type: "submit",
            size: "sm",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_3 = text("筛选");
              append($$anchor4, text_3);
            },
            $$slots: { default: true }
          });
          var node_15 = sibling(node_14, 2);
          Button(node_15, {
            variant: "ghost",
            size: "sm",
            href: "#/logs",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_4 = text("重置");
              append($$anchor4, text_4);
            },
            $$slots: { default: true }
          });
          reset(form);
          var div_4 = sibling(form, 2);
          var span = child(div_4);
          var text_5 = only_child(span);
          var node_16 = sibling(span, 2);
          {
            var consequent_2 = ($$anchor4) => {
              {
                let $0 = user_derived(() => logHash({ page: get(data).page - 1 }));
                Button($$anchor4, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_6 = text("上一页");
                    append($$anchor5, text_6);
                  },
                  $$slots: { default: true }
                });
              }
            };
            if_block(node_16, ($$render) => {
              if (get(data).page > 1) $$render(consequent_2);
            });
          }
          var node_17 = sibling(node_16, 2);
          {
            var consequent_3 = ($$anchor4) => {
              {
                let $0 = user_derived(() => logHash({ page: get(data).page + 1 }));
                Button($$anchor4, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_7 = text("下一页");
                    append($$anchor5, text_7);
                  },
                  $$slots: { default: true }
                });
              }
            };
            if_block(node_17, ($$render) => {
              if (get(data).page < get(data).pages) $$render(consequent_3);
            });
          }
          reset(div_4);
          reset(div_2);
          var node_18 = sibling(div_2, 2);
          {
            var consequent_4 = ($$anchor4) => {
              var div_5 = root_3();
              var node_19 = child(div_5);
              Empty(node_19, { title: "没有符合条件的日志", desc: "换个关键词或清掉日期范围再试", icon: true });
              reset(div_5);
              append($$anchor4, div_5);
            };
            var alternate = ($$anchor4) => {
              var div_6 = root_5();
              var table = child(div_6);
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
              each(tbody, 21, () => get(data).items, (r) => r.id, ($$anchor5, r) => {
                var tr_1 = root_4();
                var td = child(tr_1);
                var text_8 = only_child(td, true);
                var td_1 = sibling(td);
                var div_7 = child(td_1);
                var text_9 = only_child(div_7, true);
                var div_8 = sibling(div_7, 2);
                var text_10 = only_child(div_8);
                reset(td_1);
                var td_2 = sibling(td_1);
                var span_1 = child(td_2);
                var text_11 = only_child(span_1, true);
                var div_9 = sibling(span_1, 2);
                var text_12 = only_child(div_9, true);
                reset(td_2);
                var td_3 = sibling(td_2);
                var text_13 = only_child(td_3, true);
                var td_4 = sibling(td_3);
                var span_2 = child(td_4);
                var text_14 = only_child(span_2, true);
                reset(td_4);
                var td_5 = sibling(td_4);
                var text_15 = only_child(td_5, true);
                reset(tr_1);
                template_effect(
                  ($0, $1, $2, $3, $4, $5, $6, $7) => {
                    set_class(tr_1, 1, clsx(rowCls));
                    set_class(td, 1, $0);
                    set_text(text_8, $1);
                    set_class(td_1, 1, clsx(tdCls));
                    set_text(text_9, get(r).user_display);
                    set_text(text_10, `${(get(r).username || "") ?? ""}${$2 ?? ""}`);
                    set_class(td_2, 1, clsx(tdCls));
                    set_class(span_1, 1, $3);
                    set_text(text_11, get(r).action_label);
                    set_text(text_12, get(r).action);
                    set_class(td_3, 1, $4);
                    set_text(text_13, get(r).target_display || "—");
                    set_class(td_4, 1, $5);
                    set_attribute(span_2, "title", get(r).detail);
                    set_text(text_14, $6);
                    set_class(td_5, 1, $7);
                    set_text(text_15, get(r).ip || "—");
                  },
                  [
                    () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                    () => $$props.ctx.dt(get(r).created_at),
                    () => get(r).role ? " · " + $$props.ctx.roleLabel(get(r).role) : "",
                    () => clsx(cn("inline-flex items-center rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", DANGER.test(get(r).action) ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary")),
                    () => clsx(cn(tdCls, "text-foreground/85")),
                    () => clsx(cn(tdCls, "max-w-[360px] text-[12px] text-muted-foreground")),
                    () => cut(get(r).detail) || "—",
                    () => clsx(cn(tdCls, "whitespace-nowrap font-mono text-[11.5px] text-muted-foreground"))
                  ]
                );
                append($$anchor5, tr_1);
              });
              reset(tbody);
              reset(table);
              reset(div_6);
              template_effect(() => {
                set_class(table, 1, clsx(tableCls));
                set_class(th, 1, clsx(thCls));
                set_class(th_1, 1, clsx(thCls));
                set_class(th_2, 1, clsx(thCls));
                set_class(th_3, 1, clsx(thCls));
                set_class(th_4, 1, clsx(thCls));
                set_class(th_5, 1, clsx(thCls));
              });
              append($$anchor4, div_6);
            };
            if_block(node_18, ($$render) => {
              if (!get(data).items.length) $$render(consequent_4);
              else $$render(alternate, -1);
            });
          }
          next(2);
          template_effect(() => set_text(text_5, `命中 ${get(data).total ?? ""} 条 · 第 ${get(data).page ?? ""} / ${get(data).pages ?? ""} 页`));
          event("submit", form, filter);
          append($$anchor3, fragment_6);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_5);
    };
    if_block(node_1, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(data)) $$render(consequent_1, 1);
      else if (get(data)) $$render(consequent_5, 2);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
export {
  Logs as default
};
