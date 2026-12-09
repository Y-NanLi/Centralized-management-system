/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set } from "./disclose-version.js";
import { a as user_effect, f as first_child, p as pop, b as push, i as delegated, g as get, c as user_derived, s as sibling, d as delegate, e as child, t as template_effect, h as set_text, o as only_child } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value } from "./select.js";
import { p as prop } from "./props.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<button class="btn primary">+ 新增用户</button>`);
var root_1 = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_2 = from_html(`<a href="#" style="color:#c0392b">停用</a>`);
var root_3 = from_html(`<tr><td><b> </b><div class="tiny"> </div></td><td> </td><td class="mono"> </td><td><span> </span></td><td class="tiny"> </td><td class="nowrap"><a href="#">编辑</a> <a>查看工作台</a> <!></td></tr>`);
var root_4 = from_html(`<tr><td colspan="6"><div class="empty"><b>还没有用户</b>点右上角新增</div></td></tr>`);
var root_5 = from_html(`<span class="badge accepted">活跃</span>`);
var root_6 = from_html(`<span class="badge closed">停用</span>`);
var root_7 = from_html(`<a>查看工作台</a>`);
var root_8 = from_html(`<tr><td><b> </b><div class="tiny mono"> </div></td><td class="tiny"><!></td><td class="right"> </td><td class="right"> </td><td class="right"> </td><td class="right"> </td><td class="tiny nowrap"> </td><td class="nowrap"><!> <a href="#">转移数据</a></td></tr>`);
var root_9 = from_html(`<tr><td colspan="8"><div class="empty">还没有游客使用过系统</div></td></tr>`);
var root_10 = from_html(`<div class="card"><table class="tb"><thead><tr><th>姓名 / 用户名</th><th>角色</th><th>电话</th><th>状态</th><th>创建</th><th></th></tr></thead><tbody></tbody></table></div> <div class="card" style="margin-top:14px"><div class="card-sub" style="padding:14px 16px 0"><b> </b> <div class="tiny" style="margin-top:4px">免登录身份不进账号列表；这里按最近活动排序，可看到每个游客的 ID 和数据量。游客注册或登录后，数据会自动并入账号。</div></div> <table class="tb"><thead><tr><th>游客 ID</th><th>状态</th><th class="right">单据</th><th class="right">客户</th><th class="right">货品</th><th class="right">文件</th><th>最近活动</th><th></th></tr></thead><tbody></tbody></table></div>`, 1);
var root_11 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存</button>`, 1);
var root_12 = from_html(`<option> </option>`);
var root_13 = from_html(`<div class="field" style="grid-column:1/-1"><label> </label> <input class="input" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位"/></div>`);
var root_14 = from_html(`<div class="field"><label>状态</label> <select class="input"><option>启用</option><option>停用</option></select></div>`);
var root_15 = from_html(`<div class="grid2"><div class="field"><label> </label> <input class="input" placeholder="支持中文，2–24 位"/></div> <div class="field"><label>姓名</label><input class="input"/></div> <div class="field"><label>角色</label> <select class="input"></select></div> <div class="field"><label>电话</label><input class="input"/></div> <!> <div class="field" style="grid-column:1/-1"><div class="tiny" style="color:#6b7688"> </div></div> <!></div>`);
var root_16 = from_html(`<button class="btn primary">确认转移</button>`);
var root_17 = from_html(`<button class="btn">取消</button> <!>`, 1);
var root_18 = from_html(`<div class="field"><label>接收数据的账号 *</label> <select class="input"></select></div>`);
var root_19 = from_html(`<div class="empty">还没有可接收数据的账号</div>`);
var root_20 = from_html(`<div class="tiny" style="line-height:1.8;margin-bottom:10px">把 <b> </b> <br/> </div> <!>`, 1);
var root_21 = from_html(`<!> <!> <!> <!>`, 1);
function Users($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const needPwd = user_derived(() => String((ctx().state.meta && ctx().state.meta.brand || ctx().state.brand || {}).auth_mode || "") === "password");
  const roles = user_derived(() => (ctx().state.meta && ctx().state.meta.roles || []).filter((r) => r.key !== "guest"));
  let list = state(proxy([]));
  let guests = state(proxy([]));
  let error = state("");
  let loading = state(true);
  let editing = state(
    null
    // null 关闭；{} 新增；{id} 编辑
  );
  let uf = state(proxy({
    username: "",
    name: "",
    role: "",
    phone: "",
    password: "",
    active: "1"
  }));
  let saving = state(false);
  let transferTo = state(
    null
    // 要转移数据的游客
  );
  let tfUser = state("");
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const [u, g] = await Promise.all([ctx().api("/users"), ctx().api("/guests")]);
      set(list, u, true);
      set(guests, g, true);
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
  function openNew() {
    set(
      uf,
      {
        username: "",
        name: "",
        role: get(roles)[0] && get(roles)[0].key || "sales",
        phone: "",
        password: "",
        active: "1"
      },
      true
    );
    set(editing, { id: 0 }, true);
  }
  function openEdit(u) {
    set(
      uf,
      {
        username: String(u.username || ""),
        name: String(u.name || ""),
        role: String(u.role || "sales"),
        phone: String(u.phone || ""),
        password: "",
        active: u.active ? "1" : "0"
      },
      true
    );
    set(editing, u, true);
  }
  async function save() {
    set(saving, true);
    const body = {
      username: get(uf).username,
      name: get(uf).name,
      role: get(uf).role,
      phone: get(uf).phone
    };
    if (get(needPwd)) body.password = get(uf).password;
    if (get(editing) && get(editing).id) body.active = Number(get(uf).active);
    try {
      if (get(editing) && get(editing).id) await ctx().api("/users/" + get(editing).id, { method: "PUT", body });
      else await ctx().api("/users", { method: "POST", body });
      ctx().state.owners = await ctx().api("/owners");
      set(editing, null);
      ctx().toast("已保存");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    } finally {
      set(saving, false);
    }
  }
  async function disable(u) {
    if (!await ctx().confirmBox("停用该账号？停用后不能登录，数据保留。")) return;
    try {
      await ctx().api("/users/" + u.id, { method: "DELETE" });
      ctx().toast("已停用");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  function openTransfer(g) {
    set(transferTo, g, true);
    const first = activeUsers()[0];
    set(tfUser, first ? String(first.id) : "", true);
  }
  function activeUsers() {
    return get(list).filter((u) => u.active);
  }
  async function doTransfer() {
    const g = get(transferTo);
    const uid = Number(get(tfUser));
    const target = get(list).find((u) => Number(u.id) === uid);
    if (!g || !target) return;
    if (!await ctx().confirmBox(`确认把「${g.display_name}」的全部数据转移给「${target.name}」？转移后游客身份会被删除。`)) return;
    try {
      const r = await ctx().api(`/guests/${g.id}/transfer`, { method: "POST", body: { user_id: uid } });
      const mm = r.merged || {};
      ctx().state.owners = await ctx().api("/owners");
      set(transferTo, null);
      ctx().toast(`已转移：单据 ${mm.documents || 0}、客户 ${mm.customers || 0}、货品 ${mm.products || 0}、文件 ${mm.files || 0}`);
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  function day(v) {
    return String(v || "").slice(0, 10);
  }
  function minute(v) {
    return String(v || "").slice(0, 16).replace("T", " ");
  }
  function guestTotal(g) {
    return (g.doc_count || 0) + (g.customer_count || 0) + (g.product_count || 0) + (g.file_count || 0);
  }
  var fragment = root_21();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var button = root();
      delegated("click", button, openNew);
      append($$anchor2, button);
    };
    PageHead(node, {
      title: "用户管理",
      desc: "用户名支持中文，登录免密码；每个人只看自己的工作台，管理员可查看任意成员",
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
    var alternate_1 = ($$anchor2) => {
      var fragment_1 = root_10();
      var div_2 = first_child(fragment_1);
      var table = child(div_2);
      var tbody = sibling(child(table));
      each(
        tbody,
        21,
        () => get(list),
        (u) => u.id,
        ($$anchor3, u) => {
          var tr = root_3();
          var td = child(tr);
          var b = child(td);
          var text_1 = only_child(b, true);
          var div_3 = sibling(b);
          var text_2 = only_child(div_3, true);
          var td_1 = sibling(td);
          var text_3 = only_child(td_1, true);
          var td_2 = sibling(td_1);
          var text_4 = only_child(td_2, true);
          var td_3 = sibling(td_2);
          var span = child(td_3);
          var text_5 = only_child(span, true);
          var td_4 = sibling(td_3);
          var text_6 = only_child(td_4, true);
          var td_5 = sibling(td_4);
          var a = child(td_5);
          var a_1 = sibling(a, 2);
          var node_2 = sibling(a_1, 2);
          {
            var consequent_1 = ($$anchor4) => {
              var a_2 = root_2();
              delegated("click", a_2, (e) => {
                e.preventDefault();
                disable(get(u));
              });
              append($$anchor4, a_2);
            };
            if_block(node_2, ($$render) => {
              if (get(u).active) $$render(consequent_1);
            });
          }
          template_effect(
            ($0, $1) => {
              set_text(text_1, get(u).name);
              set_text(text_2, get(u).username);
              set_text(text_3, $0);
              set_text(text_4, get(u).phone || "—");
              set_class(span, 1, `badge ${get(u).active ? "accepted" : "closed"}`);
              set_text(text_5, get(u).active ? "启用" : "停用");
              set_text(text_6, $1);
              set_attribute(a_1, "href", `#/dashboard?owner=${get(u).id}`);
            },
            [
              () => ctx().roleLabel(get(u).role),
              () => day(get(u).created_at)
            ]
          );
          delegated("click", a, (e) => {
            e.preventDefault();
            openEdit(get(u));
          });
          append($$anchor3, tr);
        },
        ($$anchor3) => {
          var tr_1 = root_4();
          append($$anchor3, tr_1);
        }
      );
      var div_4 = sibling(div_2, 2);
      var div_5 = child(div_4);
      var b_1 = child(div_5);
      var text_7 = only_child(b_1);
      var table_1 = sibling(div_5, 2);
      var tbody_1 = sibling(child(table_1));
      each(
        tbody_1,
        21,
        () => get(guests),
        (g) => g.id,
        ($$anchor3, g) => {
          var tr_2 = root_8();
          var td_6 = child(tr_2);
          var b_2 = child(td_6);
          var text_8 = only_child(b_2, true);
          var div_6 = sibling(b_2);
          var text_9 = only_child(div_6);
          var td_7 = sibling(td_6);
          var node_3 = child(td_7);
          {
            var consequent_2 = ($$anchor4) => {
              var span_1 = root_5();
              append($$anchor4, span_1);
            };
            var alternate = ($$anchor4) => {
              var span_2 = root_6();
              append($$anchor4, span_2);
            };
            if_block(node_3, ($$render) => {
              if (get(g).active) $$render(consequent_2);
              else $$render(alternate, -1);
            });
          }
          var td_8 = sibling(td_7);
          var text_10 = only_child(td_8, true);
          var td_9 = sibling(td_8);
          var text_11 = only_child(td_9, true);
          var td_10 = sibling(td_9);
          var text_12 = only_child(td_10, true);
          var td_11 = sibling(td_10);
          var text_13 = only_child(td_11, true);
          var td_12 = sibling(td_11);
          var text_14 = only_child(td_12, true);
          var td_13 = sibling(td_12);
          var node_4 = child(td_13);
          {
            var consequent_3 = ($$anchor4) => {
              var a_3 = root_7();
              template_effect(() => set_attribute(a_3, "href", `#/dashboard?owner=${get(g).id}`));
              append($$anchor4, a_3);
            };
            var d = user_derived(() => guestTotal(get(g)));
            if_block(node_4, ($$render) => {
              if (get(d)) $$render(consequent_3);
            });
          }
          var a_4 = sibling(node_4, 2);
          template_effect(
            ($0) => {
              set_text(text_8, get(g).display_name);
              set_text(text_9, `#${get(g).id ?? ""}`);
              set_text(text_10, get(g).doc_count);
              set_text(text_11, get(g).customer_count);
              set_text(text_12, get(g).product_count);
              set_text(text_13, get(g).file_count);
              set_text(text_14, $0);
            },
            [() => minute(get(g).last_active || get(g).created_at)]
          );
          delegated("click", a_4, (e) => {
            e.preventDefault();
            openTransfer(get(g));
          });
          append($$anchor3, tr_2);
        },
        ($$anchor3) => {
          var tr_3 = root_9();
          append($$anchor3, tr_3);
        }
      );
      template_effect(() => set_text(text_7, `临时游客（${get(guests).length ?? ""}）`));
      append($$anchor2, fragment_1);
    };
    if_block(node_1, ($$render) => {
      if (get(error)) $$render(consequent);
      else $$render(alternate_1, -1);
    });
  }
  var node_5 = sibling(node_1, 2);
  {
    var consequent_6 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_3 = root_11();
          var button_1 = first_child(fragment_3);
          var button_2 = sibling(button_1, 2);
          template_effect(() => button_2.disabled = get(saving));
          delegated("click", button_1, () => {
            set(editing, null);
          });
          delegated("click", button_2, save);
          append($$anchor3, fragment_3);
        };
        let $0 = user_derived(() => get(editing).id ? "编辑用户" : "新增用户");
        Modal($$anchor2, {
          get title() {
            return get($0);
          },
          onclose: () => {
            set(editing, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_7 = root_15();
            var div_8 = child(div_7);
            var label = child(div_8);
            var text_15 = only_child(label);
            var input = sibling(label, 2);
            var div_9 = sibling(div_8, 2);
            var input_1 = sibling(child(div_9));
            var div_10 = sibling(div_9, 2);
            var select = sibling(child(div_10), 2);
            each(select, 21, () => get(roles), (r) => r.key, ($$anchor4, r) => {
              var option = root_12();
              var text_16 = only_child(option, true);
              var option_value = {};
              template_effect(() => {
                set_text(text_16, get(r).label);
                if (option_value !== (option_value = get(r).key)) {
                  option.value = (option.__value = option_value) ?? "";
                }
              });
              append($$anchor4, option);
            });
            init_select(select);
            var div_11 = sibling(div_10, 2);
            var input_2 = sibling(child(div_11));
            var node_6 = sibling(div_11, 2);
            {
              var consequent_4 = ($$anchor4) => {
                var div_12 = root_13();
                var label_1 = child(div_12);
                var text_17 = only_child(label_1, true);
                var input_3 = sibling(label_1, 2);
                template_effect(() => set_text(text_17, get(editing).id ? "重置密码（留空则不修改）" : "登录密码 *"));
                bind_value(input_3, () => get(uf).password, ($$value) => get(uf).password = $$value);
                append($$anchor4, div_12);
              };
              if_block(node_6, ($$render) => {
                if (get(needPwd)) $$render(consequent_4);
              });
            }
            var div_13 = sibling(node_6, 2);
            var div_14 = child(div_13);
            var text_18 = only_child(div_14, true);
            var node_7 = sibling(div_13, 2);
            {
              var consequent_5 = ($$anchor4) => {
                var div_15 = root_14();
                var select_1 = sibling(child(div_15), 2);
                var option_1 = child(select_1);
                option_1.value = option_1.__value = "1";
                var option_2 = sibling(option_1);
                option_2.value = option_2.__value = "0";
                init_select(select_1);
                bind_select_value(select_1, () => get(uf).active, ($$value) => get(uf).active = $$value);
                append($$anchor4, div_15);
              };
              if_block(node_7, ($$render) => {
                if (get(editing).id) $$render(consequent_5);
              });
            }
            template_effect(() => {
              set_text(text_15, `用户名 ${get(editing).id ? "（不可改）" : "*"}`);
              input.disabled = !!get(editing).id;
              set_text(text_18, get(needPwd) ? "当前是需要密码登录：新用户必须设密码，用户自己可以在个人中心改密码；忘记密码就由管理员在这里重置。" : "当前是免密码登录，凭用户名识别身份。用户名可用中文、字母、数字、下划线、点或短横。");
            });
            bind_value(input, () => get(uf).username, ($$value) => get(uf).username = $$value);
            bind_value(input_1, () => get(uf).name, ($$value) => get(uf).name = $$value);
            bind_select_value(select, () => get(uf).role, ($$value) => get(uf).role = $$value);
            bind_value(input_2, () => get(uf).phone, ($$value) => get(uf).phone = $$value);
            append($$anchor3, div_7);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_5, ($$render) => {
      if (get(editing)) $$render(consequent_6);
    });
  }
  var node_8 = sibling(node_5, 2);
  {
    var consequent_9 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_5 = root_17();
          var button_3 = first_child(fragment_5);
          var node_9 = sibling(button_3, 2);
          {
            var consequent_7 = ($$anchor4) => {
              var button_4 = root_16();
              delegated("click", button_4, doTransfer);
              append($$anchor4, button_4);
            };
            var d_1 = user_derived(() => activeUsers().length);
            if_block(node_9, ($$render) => {
              if (get(d_1)) $$render(consequent_7);
            });
          }
          delegated("click", button_3, () => {
            set(transferTo, null);
          });
          append($$anchor3, fragment_5);
        };
        Modal($$anchor2, {
          title: "转移游客数据",
          onclose: () => {
            set(transferTo, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_6 = root_20();
            var div_16 = first_child(fragment_6);
            var b_3 = sibling(child(div_16));
            var text_19 = only_child(b_3, true);
            var text_20 = sibling(b_3);
            var text_21 = sibling(text_20, 2, true);
            var node_10 = sibling(div_16, 2);
            {
              var consequent_8 = ($$anchor4) => {
                var div_17 = root_18();
                var select_2 = sibling(child(div_17), 2);
                each(select_2, 21, activeUsers, (u) => u.id, ($$anchor5, u) => {
                  var option_3 = root_12();
                  var text_22 = only_child(option_3);
                  var option_3_value = {};
                  template_effect(
                    ($0, $1) => {
                      set_text(text_22, `${get(u).name ?? ""}（${get(u).username ?? ""}）· ${$0 ?? ""}`);
                      if (option_3_value !== (option_3_value = $1)) {
                        option_3.value = (option_3.__value = option_3_value) ?? "";
                      }
                    },
                    [
                      () => ctx().roleLabel(get(u).role),
                      () => String(get(u).id)
                    ]
                  );
                  append($$anchor5, option_3);
                });
                init_select(select_2);
                bind_select_value(select_2, () => get(tfUser), ($$value) => set(tfUser, $$value));
                append($$anchor4, div_17);
              };
              var d_2 = user_derived(() => activeUsers().length);
              var alternate_2 = ($$anchor4) => {
                var div_18 = root_19();
                append($$anchor4, div_18);
              };
              if_block(node_10, ($$render) => {
                if (get(d_2)) $$render(consequent_8);
                else $$render(alternate_2, -1);
              });
            }
            template_effect(
              ($0) => {
                set_text(text_19, get(transferTo).display_name);
                set_text(text_20, `（#${get(transferTo).id ?? ""}）名下的
      单据 ${get(transferTo).doc_count ?? ""} 张、客户 ${get(transferTo).customer_count ?? ""} 个、货品 ${get(transferTo).product_count ?? ""} 条、文件 ${get(transferTo).file_count ?? ""} 个，全部转移给下面这个账号。 `);
                set_text(text_21, $0);
              },
              [
                () => guestTotal(get(transferTo)) === 0 ? "这个游客名下没有数据，确认后只删除这个游客身份。" : "同名客户和同款货品会自动合并；转移完成后这个游客身份被删除，游客本人下次访问就是一个全新的空游客。"
              ]
            );
            append($$anchor3, fragment_6);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_8, ($$render) => {
      if (get(transferTo)) $$render(consequent_9);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Users as default
};
