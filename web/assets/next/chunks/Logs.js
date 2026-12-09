/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, p as pop, b as push, i as delegated, g as get, s as sibling, d as delegate, e as child, t as template_effect, h as set_text, o as only_child, j as event } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_style } from "./style.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value } from "./select.js";
import { P as PageHead } from "./PageHead.js";
var root = from_html(`<button class="btn">导出 CSV</button>`);
var root_1 = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_2 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载日志…</div></div>`);
var root_3 = from_html(`<option> </option>`);
var root_4 = from_html(`<a class="btn sm">上一页</a>`);
var root_5 = from_html(`<a class="btn sm">下一页</a>`);
var root_6 = from_html(`<tr><td class="nowrap mono tiny"> </td><td><b> </b> <div class="tiny"> </div></td><td><span class="badge"> </span> <div class="tiny mono"> </div></td><td> </td><td><span> </span></td><td class="tiny mono"> </td></tr>`);
var root_7 = from_html(`<tr><td colspan="6"><div class="empty"><b>没有符合条件的日志</b>换个关键词或清掉日期范围再试</div></td></tr>`);
var root_8 = from_html(`<div class="stat-grid"><div class="stat"><div class="k">全部记录</div><div class="v"> </div><div class="s"> </div><div class="bar"></div></div> <div class="stat alt"><div class="k">今日</div><div class="v"> </div><div class="s">按服务器日期统计</div><div class="bar"></div></div> <div class="stat"><div class="k">近 7 天</div><div class="v"> </div><div class="s">含今天</div><div class="bar"></div></div> <div class="stat alt"><div class="k">涉及成员</div><div class="v"> </div><div class="s">产生过操作的账号</div><div class="bar"></div></div></div> <div class="card"><div class="toolbar"><form style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><div class="search"><input class="input" placeholder="关键词：单号 / 客户 / 账号 / IP"/></div> <select class="input" style="width:170px"><option>全部成员</option><!></select> <select class="input" style="width:190px"><option>全部操作</option><!></select> <input class="input" type="date" style="width:132px" title="开始日期"/> <span class="tiny">至</span> <input class="input" type="date" style="width:132px" title="结束日期"/> <button class="btn primary">筛选</button> <a class="btn ghost sm" href="#/logs">重置</a></form> <div class="spacer"></div> <div class="tiny"> </div> <!> <!></div> <table class="tb"><thead><tr><th>时间</th><th>成员</th><th>操作</th><th>对象</th><th>详情</th><th>IP</th></tr></thead><tbody></tbody></table> <div class="tiny" style="margin-top:10px">日志由服务端在每次操作时自动写入，页面上只能查看和导出，不能修改或删除；建议定期导出存档。</div></div>`, 1);
var root_9 = from_html(`<!> <!>`, 1);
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
  function cut(s, n = 60) {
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
  var fragment = root_9();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var button = root();
      delegated("click", button, exportCsv);
      append($$anchor2, button);
    };
    PageHead(node, {
      title: "系统日志",
      desc: "全系统操作轨迹：谁在什么时候新建、修改、删除或盖了什么；只有系统管理员能看到这一页",
      actions,
      $$slots: { actions: true }
    });
  }
  var node_1 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      var div = root_1();
      var div_1 = child(div);
      var text = sibling(child(div_1), 1, true);
      template_effect(() => set_text(text, get(error)));
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_2();
      append($$anchor2, div_2);
    };
    var consequent_4 = ($$anchor2) => {
      var fragment_1 = root_8();
      var div_3 = first_child(fragment_1);
      var div_4 = child(div_3);
      var div_5 = sibling(child(div_4));
      var text_1 = only_child(div_5, true);
      var div_6 = sibling(div_5);
      var text_2 = only_child(div_6);
      var div_7 = sibling(div_4, 2);
      var div_8 = sibling(child(div_7));
      var text_3 = only_child(div_8, true);
      var div_9 = sibling(div_7, 2);
      var div_10 = sibling(child(div_9));
      var text_4 = only_child(div_10, true);
      var div_11 = sibling(div_9, 2);
      var div_12 = sibling(child(div_11));
      var text_5 = only_child(div_12, true);
      var div_13 = sibling(div_3, 2);
      var div_14 = child(div_13);
      var form = child(div_14);
      var div_15 = child(form);
      var input = child(div_15);
      var select = sibling(div_15, 2);
      var option = child(select);
      option.value = option.__value = "";
      var node_2 = sibling(option);
      each(node_2, 17, () => get(data).members, (u) => u.id, ($$anchor3, u) => {
        var option_1 = root_3();
        var text_6 = only_child(option_1);
        var option_1_value = {};
        template_effect(
          ($0) => {
            set_text(text_6, `${get(u).display_name ?? ""}（${get(u).role_label ?? ""}）`);
            if (option_1_value !== (option_1_value = $0)) {
              option_1.value = (option_1.__value = option_1_value) ?? "";
            }
          },
          [() => String(get(u).id)]
        );
        append($$anchor3, option_1);
      });
      init_select(select);
      var select_1 = sibling(select, 2);
      var option_2 = child(select_1);
      option_2.value = option_2.__value = "";
      var node_3 = sibling(option_2);
      each(node_3, 17, () => get(data).actions, (a) => a.action, ($$anchor3, a) => {
        var option_3 = root_3();
        var text_7 = only_child(option_3);
        var option_3_value = {};
        template_effect(() => {
          set_text(text_7, `${get(a).label ?? ""} · ${get(a).count ?? ""}`);
          if (option_3_value !== (option_3_value = get(a).action)) {
            option_3.value = (option_3.__value = option_3_value) ?? "";
          }
        });
        append($$anchor3, option_3);
      });
      init_select(select_1);
      var input_1 = sibling(select_1, 2);
      var input_2 = sibling(input_1, 4);
      var div_16 = sibling(form, 4);
      var text_8 = only_child(div_16);
      var node_4 = sibling(div_16, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var a_1 = root_4();
          template_effect(($0) => set_attribute(a_1, "href", $0), [() => logHash({ page: get(data).page - 1 })]);
          append($$anchor3, a_1);
        };
        if_block(node_4, ($$render) => {
          if (get(data).page > 1) $$render(consequent_2);
        });
      }
      var node_5 = sibling(node_4, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var a_2 = root_5();
          template_effect(($0) => set_attribute(a_2, "href", $0), [() => logHash({ page: get(data).page + 1 })]);
          append($$anchor3, a_2);
        };
        if_block(node_5, ($$render) => {
          if (get(data).page < get(data).pages) $$render(consequent_3);
        });
      }
      var table = sibling(div_14, 2);
      var tbody = sibling(child(table));
      each(
        tbody,
        21,
        () => get(data).items,
        (r) => r.id,
        ($$anchor3, r) => {
          var tr = root_6();
          var td = child(tr);
          var text_9 = only_child(td, true);
          var td_1 = sibling(td);
          var b = child(td_1);
          var text_10 = only_child(b, true);
          var div_17 = sibling(b, 2);
          var text_11 = only_child(div_17);
          var td_2 = sibling(td_1);
          var span = child(td_2);
          var text_12 = only_child(span, true);
          var div_18 = sibling(span, 2);
          var text_13 = only_child(div_18, true);
          var td_3 = sibling(td_2);
          var text_14 = only_child(td_3, true);
          var td_4 = sibling(td_3);
          var span_1 = child(td_4);
          var text_15 = only_child(span_1, true);
          var td_5 = sibling(td_4);
          var text_16 = only_child(td_5, true);
          template_effect(
            ($0, $1, $2, $3) => {
              set_text(text_9, $0);
              set_text(text_10, get(r).user_display);
              set_text(text_11, `${(get(r).username || "") ?? ""}${$1 ?? ""}`);
              set_style(span, $2);
              set_text(text_12, get(r).action_label);
              set_text(text_13, get(r).action);
              set_text(text_14, get(r).target_display || "—");
              set_attribute(span_1, "title", get(r).detail);
              set_text(text_15, $3);
              set_text(text_16, get(r).ip || "—");
            },
            [
              () => $$props.ctx.dt(get(r).created_at),
              () => get(r).role ? " · " + $$props.ctx.roleLabel(get(r).role) : "",
              () => DANGER.test(get(r).action) ? "background:#fdecea;color:#c0392b" : "",
              () => cut(get(r).detail, 70) || "—"
            ]
          );
          append($$anchor3, tr);
        },
        ($$anchor3) => {
          var tr_1 = root_7();
          append($$anchor3, tr_1);
        }
      );
      template_effect(
        ($0) => {
          set_text(text_1, get(data).summary.total);
          set_text(text_2, `自 ${$0 ?? ""} 起累计`);
          set_text(text_3, get(data).summary.today);
          set_text(text_4, get(data).summary.week);
          set_text(text_5, get(data).summary.members);
          set_text(text_8, `命中 ${get(data).total ?? ""} 条 · 第 ${get(data).page ?? ""} / ${get(data).pages ?? ""} 页`);
        },
        [
          () => String(get(data).summary.first_at || "").slice(0, 10) || "—"
        ]
      );
      event("submit", form, filter);
      bind_value(input, () => get(kw), ($$value) => set(kw, $$value));
      bind_select_value(select, () => get(userId), ($$value) => set(userId, $$value));
      bind_select_value(select_1, () => get(action), ($$value) => set(action, $$value));
      bind_value(input_1, () => get(from), ($$value) => set(from, $$value));
      bind_value(input_2, () => get(to), ($$value) => set(to, $$value));
      append($$anchor2, fragment_1);
    };
    if_block(node_1, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(data)) $$render(consequent_1, 1);
      else if (get(data)) $$render(consequent_4, 2);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Logs as default
};
