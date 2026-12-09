/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, c as comment, i as if_block, a as append, b as set, f as from_html } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, p as pop, b as push, g as get, c as user_derived, d as delegate, s as sibling, e as child, t as template_effect, h as set_text, o as only_child, i as delegated } from "./mount.js";
import { c as clsx } from "./attributes.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { s as set_style } from "./style.js";
import { i as init_select, b as bind_select_value } from "./select.js";
var root = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_1 = from_html(`<div class="card"><div class="empty">正在加载工作台…</div></div>`);
var root_2 = from_html(`<option> </option>`);
var root_3 = from_html(`<select class="input" style="width:150px"><option>全部成员</option><!></select>`);
var root_4 = from_html(`<div class="tiny">查看成员工作台时不提供新建入口，切回“全部成员”再新建</div>`);
var root_5 = from_html(`<div class="actions"><a class="btn" href="#/cost">配置成本表</a> <button class="btn primary">+ 报价单</button> <button class="btn">+ 合同</button> <button class="btn">+ 送货单</button></div>`);
var root_6 = from_html(`<div class="quote-card"><div class="q-mark">“</div> <div class="q-body"><div class="q-text"> </div></div></div>`);
var root_7 = from_html(`<div class="col"><div class="amt"> </div> <div class="b"></div> <div class="m"> </div></div>`);
var root_8 = from_html(`<div class="task" role="button" tabindex="0"><span class="type-tag"> </span> <div class="t"><div class="t-row"><b> </b> <span> </span></div> <span> </span></div> <span class="tiny">查看 →</span></div>`);
var root_9 = from_html(`<div class="empty" style="padding:18px">没有待转合同的报价单</div>`);
var root_10 = from_html(`<div class="empty" style="padding:18px">没有待跟进的合同</div>`);
var root_11 = from_html(`<th>归属人</th>`);
var root_12 = from_html(`<td class="tiny"> </td>`);
var root_13 = from_html(`<tr class="clickable"><td><span> </span></td><td class="mono"> </td><td> </td><!><td class="right"> </td><td><span> </span></td><td class="tiny"> </td></tr>`);
var root_14 = from_html(`<tr><td><div class="empty">还没有单据，点右上角新建一张</div></td></tr>`);
var root_15 = from_html(`<div class="page-head"><div><h2> </h2> <div class="desc"> </div></div> <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><!> <!></div></div> <!> <div class="stat-grid"><div class="stat"><div class="k">本月单据</div> <div class="v"> </div> <div class="s"> </div> <div class="bar"></div></div> <div class="stat alt"><div class="k">合同金额（累计）</div> <div class="v"> </div> <div class="s"> </div> <div class="bar"></div></div> <div class="stat"><div class="k">客户 / 货品</div> <div class="v"> </div> <div class="s"> </div> <div class="bar"></div></div> <div class="stat"><div class="k">待跟进</div> <div class="v"> </div> <div class="s"> </div> <div class="bar"></div></div></div> <div class="dash-grid"><div class="card"><h3>近 6 个月合同金额</h3> <div class="card-sub">按合同日期统计，已取消的不计</div> <div class="trend"></div></div> <div class="card"><h3>待跟进</h3> <div class="card-sub">报价还没转合同；合同没结束的列在这里（草稿、已签订、交货中），已完成和已取消的自动收起</div> <div class="task-list"></div> <div class="task-list" style="margin-top:8px"></div></div></div> <div class="card" style="margin-top:16px"><h3>最近单据</h3> <table class="tb"><thead><tr><th>类型</th><th>编号</th><th>客户</th><!><th class="right">金额</th><th>状态</th><th>日期</th></tr></thead><tbody><!></tbody></table></div>`, 1);
function Dashboard($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const isGuest = user_derived(() => get(me)?.role === "guest");
  const ownerFromUrl = user_derived(() => get(isAdmin) ? String($$props.params.get("owner") || "") : "");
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
  function ageTag(days) {
    const n = Math.max(0, Number(days) || 0);
    return {
      cls: n >= 15 ? "age-tag danger" : n >= 7 ? "age-tag warn" : "age-tag",
      n
    };
  }
  function barHeight(amount) {
    return Math.max(3, Math.round((Number(amount) || 0) / get(maxAmt) * 118));
  }
  function wan(amount) {
    return amount ? Math.round(amount / 1e4 * 10) / 10 + "万" : "";
  }
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var div = root();
      var div_1 = child(div);
      var text = sibling(child(div_1), 1, true);
      template_effect(() => set_text(text, get(error)));
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_1();
      append($$anchor2, div_2);
    };
    var consequent_8 = ($$anchor2) => {
      var fragment_1 = root_15();
      var div_3 = first_child(fragment_1);
      var div_4 = child(div_3);
      var h2 = child(div_4);
      var text_1 = only_child(h2, true);
      var div_5 = sibling(h2, 2);
      var text_2 = only_child(div_5, true);
      var div_6 = sibling(div_4, 2);
      var node_1 = child(div_6);
      {
        var consequent_2 = ($$anchor3) => {
          var select = root_3();
          var option = child(select);
          option.value = option.__value = "";
          var node_2 = sibling(option);
          each(node_2, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor4, o) => {
            var option_1 = root_2();
            var text_3 = only_child(option_1);
            var option_1_value = {};
            template_effect(
              ($0) => {
                set_text(text_3, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                if (option_1_value !== (option_1_value = $0)) {
                  option_1.value = (option_1.__value = option_1_value) ?? "";
                }
              },
              [() => String(get(o).id)]
            );
            append($$anchor4, option_1);
          });
          init_select(select);
          delegated("change", select, onOwnerChange);
          bind_select_value(select, () => get(owner), ($$value) => set(owner, $$value));
          append($$anchor3, select);
        };
        if_block(node_1, ($$render) => {
          if (get(isAdmin)) $$render(consequent_2);
        });
      }
      var node_3 = sibling(node_1, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_7 = root_4();
          append($$anchor3, div_7);
        };
        var alternate = ($$anchor3) => {
          var div_8 = root_5();
          var button = sibling(child(div_8), 2);
          var button_1 = sibling(button, 2);
          var button_2 = sibling(button_1, 2);
          delegated("click", button, () => $$props.ctx.nav("#/doc/new?type=quote"));
          delegated("click", button_1, () => $$props.ctx.nav("#/doc/new?type=contract"));
          delegated("click", button_2, () => $$props.ctx.nav("#/doc/new?type=delivery"));
          append($$anchor3, div_8);
        };
        if_block(node_3, ($$render) => {
          if (get(ownerFromUrl)) $$render(consequent_3);
          else $$render(alternate, -1);
        });
      }
      var node_4 = sibling(div_3, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var div_9 = root_6();
          var div_10 = sibling(child(div_9), 2);
          var div_11 = child(div_10);
          var text_4 = only_child(div_11, true);
          template_effect(() => set_text(text_4, get(quote).text));
          append($$anchor3, div_9);
        };
        if_block(node_4, ($$render) => {
          if (get(quote) && get(quote).text) $$render(consequent_4);
        });
      }
      var div_12 = sibling(node_4, 2);
      var div_13 = child(div_12);
      var div_14 = sibling(child(div_13), 2);
      var text_5 = only_child(div_14, true);
      var div_15 = sibling(div_14, 2);
      var text_6 = only_child(div_15);
      var div_16 = sibling(div_13, 2);
      var div_17 = sibling(child(div_16), 2);
      var text_7 = only_child(div_17);
      var div_18 = sibling(div_17, 2);
      var text_8 = only_child(div_18);
      var div_19 = sibling(div_16, 2);
      var div_20 = sibling(child(div_19), 2);
      var text_9 = only_child(div_20);
      var div_21 = sibling(div_20, 2);
      var text_10 = only_child(div_21, true);
      var div_22 = sibling(div_19, 2);
      var div_23 = sibling(child(div_22), 2);
      var text_11 = only_child(div_23, true);
      var div_24 = sibling(div_23, 2);
      var text_12 = only_child(div_24);
      var div_25 = sibling(div_12, 2);
      var div_26 = child(div_25);
      var div_27 = sibling(child(div_26), 4);
      each(div_27, 21, () => get(data).trend, (t) => t.month, ($$anchor3, t) => {
        var div_28 = root_7();
        var div_29 = child(div_28);
        var text_13 = only_child(div_29, true);
        var div_30 = sibling(div_29, 2);
        var div_31 = sibling(div_30, 2);
        var text_14 = only_child(div_31);
        template_effect(
          ($0, $1, $2) => {
            set_text(text_13, $0);
            set_style(div_30, `height:${$1 ?? ""}px`);
            set_text(text_14, `${$2 ?? ""}月`);
          },
          [
            () => wan(get(t).contract_amount),
            () => barHeight(get(t).contract_amount),
            () => get(t).month.slice(5)
          ]
        );
        append($$anchor3, div_28);
      });
      var div_32 = sibling(div_26, 2);
      var div_33 = sibling(child(div_32), 4);
      each(
        div_33,
        21,
        () => get(data).tasks.quote_no_contract,
        (x) => x.id,
        ($$anchor3, x) => {
          var div_34 = root_8();
          var span = child(div_34);
          var text_15 = only_child(span, true);
          var div_35 = sibling(span, 2);
          var div_36 = child(div_35);
          var b = child(div_36);
          var text_16 = only_child(b, true);
          var span_1 = sibling(b, 2);
          var text_17 = only_child(span_1);
          var span_2 = sibling(div_36, 2);
          var text_18 = only_child(span_2);
          template_effect(
            ($0, $1, $2, $3) => {
              set_text(text_15, $0);
              set_text(text_16, get(x).customer_name || "未填客户");
              set_class(span_1, 1, $1);
              set_text(text_17, `已放 ${$2 ?? ""} 天`);
              set_text(text_18, `${get(x).doc_no ?? ""} · ${get(x).doc_date ?? ""} · ￥${$3 ?? ""}`);
            },
            [
              () => get(x).doc_no.split("-")[1] || "",
              () => clsx(ageTag(get(x).days).cls),
              () => ageTag(get(x).days).n,
              () => $$props.ctx.fmt(get(x).amount)
            ]
          );
          delegated("click", div_34, () => $$props.ctx.nav("#/doc?id=" + get(x).id));
          delegated("keydown", div_34, (e) => {
            if (e.key === "Enter" || e.key === " ") $$props.ctx.nav("#/doc?id=" + get(x).id);
          });
          append($$anchor3, div_34);
        },
        ($$anchor3) => {
          var div_37 = root_9();
          append($$anchor3, div_37);
        }
      );
      var div_38 = sibling(div_33, 2);
      each(
        div_38,
        21,
        () => get(data).tasks.contract_no_delivery,
        (x) => x.id,
        ($$anchor3, x) => {
          var div_39 = root_8();
          var span_3 = child(div_39);
          var text_19 = only_child(span_3, true);
          var div_40 = sibling(span_3, 2);
          var div_41 = child(div_40);
          var b_1 = child(div_41);
          var text_20 = only_child(b_1, true);
          var span_4 = sibling(b_1, 2);
          var text_21 = only_child(span_4);
          var span_5 = sibling(div_41, 2);
          var text_22 = only_child(span_5);
          template_effect(
            ($0, $1, $2, $3) => {
              set_text(text_19, $0);
              set_text(text_20, get(x).customer_name || "未填客户");
              set_class(span_4, 1, $1);
              set_text(text_21, `已放 ${$2 ?? ""} 天`);
              set_text(text_22, `${get(x).doc_no ?? ""} · ${get(x).doc_date ?? ""} · ￥${$3 ?? ""}`);
            },
            [
              () => get(x).doc_no.split("-")[1] || "",
              () => clsx(ageTag(get(x).days).cls),
              () => ageTag(get(x).days).n,
              () => $$props.ctx.fmt(get(x).amount)
            ]
          );
          delegated("click", div_39, () => $$props.ctx.nav("#/doc?id=" + get(x).id));
          delegated("keydown", div_39, (e) => {
            if (e.key === "Enter" || e.key === " ") $$props.ctx.nav("#/doc?id=" + get(x).id);
          });
          append($$anchor3, div_39);
        },
        ($$anchor3) => {
          var div_42 = root_10();
          append($$anchor3, div_42);
        }
      );
      var div_43 = sibling(div_25, 2);
      var table = sibling(child(div_43), 2);
      var thead = child(table);
      var tr = child(thead);
      var node_5 = sibling(child(tr), 3);
      {
        var consequent_5 = ($$anchor3) => {
          var th = root_11();
          append($$anchor3, th);
        };
        if_block(node_5, ($$render) => {
          if (get(showOwnerCol)) $$render(consequent_5);
        });
      }
      var tbody = sibling(thead);
      var node_6 = child(tbody);
      {
        var consequent_7 = ($$anchor3) => {
          var fragment_2 = comment();
          var node_7 = first_child(fragment_2);
          each(node_7, 17, () => get(data).recent, (x) => x.id, ($$anchor4, x) => {
            var tr_1 = root_13();
            var td = child(tr_1);
            var span_6 = child(td);
            var text_23 = only_child(span_6, true);
            var td_1 = sibling(td);
            var text_24 = only_child(td_1, true);
            var td_2 = sibling(td_1);
            var text_25 = only_child(td_2, true);
            var node_8 = sibling(td_2);
            {
              var consequent_6 = ($$anchor5) => {
                var td_3 = root_12();
                var text_26 = only_child(td_3, true);
                template_effect(() => set_text(text_26, get(x).owner_name || get(x).owner_username || "—"));
                append($$anchor5, td_3);
              };
              if_block(node_8, ($$render) => {
                if (get(showOwnerCol)) $$render(consequent_6);
              });
            }
            var td_4 = sibling(node_8);
            var text_27 = only_child(td_4);
            var td_5 = sibling(td_4);
            var span_7 = child(td_5);
            var text_28 = only_child(span_7, true);
            var td_6 = sibling(td_5);
            var text_29 = only_child(td_6, true);
            template_effect(
              ($0, $1, $2) => {
                set_class(span_6, 1, `type-tag ${get(x).type ?? ""}`);
                set_text(text_23, $0);
                set_text(text_24, get(x).doc_no);
                set_text(text_25, get(x).customer_name || "—");
                set_text(text_27, `￥${$1 ?? ""}`);
                set_class(span_7, 1, `badge ${get(x).status ?? ""}`);
                set_text(text_28, $2);
                set_text(text_29, get(x).doc_date);
              },
              [
                () => $$props.ctx.typeLabel(get(x).type),
                () => $$props.ctx.fmt(get(x).amount),
                () => $$props.ctx.statusLabel(get(x).type, get(x).status)
              ]
            );
            delegated("click", tr_1, () => $$props.ctx.nav("#/doc?id=" + get(x).id));
            delegated("keydown", tr_1, (e) => {
              if (e.key === "Enter" || e.key === " ") $$props.ctx.nav("#/doc?id=" + get(x).id);
            });
            append($$anchor4, tr_1);
          });
          append($$anchor3, fragment_2);
        };
        var alternate_1 = ($$anchor3) => {
          var tr_2 = root_14();
          var td_7 = only_child(tr_2);
          template_effect(() => set_attribute(td_7, "colspan", get(showOwnerCol) ? 7 : 6));
          append($$anchor3, tr_2);
        };
        if_block(node_6, ($$render) => {
          if (get(data).recent.length) $$render(consequent_7);
          else $$render(alternate_1, -1);
        });
      }
      template_effect(
        ($0, $1) => {
          set_text(text_1, get(title));
          set_text(text_2, get(desc));
          set_text(text_5, get(data).counts.quote + get(data).counts.contract + get(data).counts.delivery);
          set_text(text_6, `报价 ${get(data).counts.quote ?? ""} · 合同 ${get(data).counts.contract ?? ""} · 送货 ${get(data).counts.delivery ?? ""}`);
          set_text(text_7, `￥${$0 ?? ""}`);
          set_text(text_8, `报价累计 ￥${$1 ?? ""}`);
          set_text(text_9, `${get(data).customers ?? ""} / ${get(data).products ?? ""}`);
          set_text(text_10, get(ownerFromUrl) || !get(isAdmin) ? "本人名下客户与货品" : "全部成员客户与货品");
          set_text(text_11, get(taskTotal));
          set_text(text_12, `报价未转合同 ${get(data).tasks.quote_no_contract.length ?? ""} · 合同待跟进 ${get(data).tasks.contract_no_delivery.length ?? ""}`);
        },
        [
          () => $$props.ctx.fmt(get(data).amount.contract),
          () => $$props.ctx.fmt(get(data).amount.quote)
        ]
      );
      append($$anchor2, fragment_1);
    };
    if_block(node, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(data)) $$render(consequent_1, 1);
      else if (get(data)) $$render(consequent_8, 2);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["change", "click", "keydown"]);
export {
  Dashboard as default
};
