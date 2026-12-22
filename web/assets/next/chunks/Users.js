/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { I as prop, s as state, p as proxy, a as user_effect, i as if_block, b as append, c as pop, d as push, l as first_child, B as Button, H as text, m as sibling, f as from_html, e as set, g as get, j as child, h as user_derived, w as next, t as template_effect, q as set_text, r as reset, k as delegate, C as Card, D as comment, n as each, o as only_child, x as clsx, y as cn, z as set_class, G as set_attribute, F as delegated, L as Label, J as Input } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { B as Badge } from "./badge.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, d as tdRightCls, e as rowCls, t as tableCls, a as thCls, b as thRightCls } from "./table.js";
var root = from_html(`<!> <!>`, 1);
var root_1 = from_html(`<div class="p-4"><!></div>`);
var root_2 = from_html(`<span class="ml-1.5 text-[11px] text-muted-foreground">（我）</span>`);
var root_3 = from_html(`<button type="button" class="ml-2.5 text-[12px] text-destructive hover:underline">停用</button>`);
var root_4 = from_html(`<tr><td><div class="font-medium text-foreground"> <!> <!></div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></td><td> </td><td> </td><td><!></td><td> </td><td><button type="button" class="text-[12px] text-primary hover:underline">编辑</button> <button type="button" class="ml-2.5 text-[12px] text-primary hover:underline">改密码</button> <a class="ml-2.5 text-[12px] text-foreground/70 hover:underline">工作台</a> <!></td></tr>`);
var root_5 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>姓名 / 用户名</th><th>角色</th><th>电话</th><th>状态</th><th>创建</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_6 = from_html(`<button type="button" class="text-[12px] text-foreground/70 hover:underline"> </button>`);
var root_7 = from_html(`<button type="button" class="text-[12px] text-destructive hover:underline disabled:opacity-50"> </button>`);
var root_8 = from_html(`<a class="text-[12px] text-foreground/70 hover:underline">工作台</a>`);
var root_9 = from_html(`<tr><td><div class="font-medium text-foreground"> </div> <div class="mt-0.5 font-mono text-[11px] text-muted-foreground"> </div></td><td><!></td><td> </td><td> </td><td> </td><td> </td><td> </td><td><!> <button type="button" class="ml-2.5 text-[12px] text-primary hover:underline">转移数据</button></td></tr>`);
var root_10 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>游客 ID</th><th>状态</th><th>单据</th><th>客户</th><th>货品</th><th>文件</th><th>最近活动</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_11 = from_html(`<div class="border-b border-border px-4 py-3"><div class="flex flex-wrap items-center gap-2"><span class="text-[13px] font-semibold text-foreground">临时游客</span> <!> <!> <!> <div class="ml-auto flex items-center gap-3"><!> <!></div></div> <p class="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">免登录身份不进账号列表；这里按最近活动排序，可看到每个游客的 ID 和数据量。游客注册或登录后，数据会自动并入账号。 <!></p></div> <!>`, 1);
var root_12 = from_html(`<span class="text-destructive">*</span>`);
var root_13 = from_html(`用户名<!>`, 1);
var root_14 = from_html(`<p class="text-[11.5px] text-muted-foreground">用户名创建后不可修改</p>`);
var root_15 = from_html(`<option> </option>`);
var root_16 = from_html(`<p class="text-[11.5px] text-destructive">密码至少 4 位</p>`);
var root_17 = from_html(`<p class="text-[11.5px] text-muted-foreground">这个账号还没设过密码：密码登录时首次登录会自动提示设置，也可以在这里直接填一个重置。</p>`);
var root_18 = from_html(`<div><!> <!> <!> <!></div>`);
var root_19 = from_html(`<option>启用</option> <option>停用</option>`, 1);
var root_20 = from_html(`<div><!> <!></div>`);
var root_21 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <!> <!> <div><p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground"> </p></div></div>`);
var root_22 = from_html(`接收数据的账号 <span class="text-destructive">*</span>`, 1);
var root_23 = from_html(`<div class="space-y-3 text-[13px] leading-relaxed text-foreground/85"><p>把 <b class="text-foreground"> </b> </p> <p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground"> </p> <!></div>`);
var root_24 = from_html(`<div class="flex items-center gap-2.5 py-2.5"><div class="min-w-0 flex-1"><div class="text-[12.5px] font-medium text-foreground"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></div> <span class="rounded bg-muted px-2 py-1 font-mono text-[12.5px] text-foreground select-all"> </span></div>`);
var root_25 = from_html(`<p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground"> </p> <div class="mt-2 divide-y divide-border/70"></div>`, 1);
var root_26 = from_html(`<div class="space-y-3"><p class="text-[13px] leading-relaxed text-foreground/85">已为 <b class="text-foreground"> </b> </p> <div class="flex items-center gap-2 rounded-lg bg-muted/70 px-3 py-2.5"><span class="min-w-0 flex-1 font-mono text-[14px] text-foreground select-all"> </span> <!></div> <p class="text-[11.5px] text-muted-foreground">新密码只显示这一次，关闭后无法再查看。</p></div>`);
var root_27 = from_html(`<div class="space-y-3"><p class="text-[12.5px] leading-relaxed text-muted-foreground">直接为 <b class="text-foreground"> </b> </p> <div><!> <!></div></div>`);
var root_28 = from_html(`<div class="ui-v2"><!> <!> <!> <!> <!> <!></div>`);
function Users($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const me = user_derived(() => ctx().state.user);
  const needPwd = user_derived(() => String((ctx().state.meta && ctx().state.meta.brand || ctx().state.brand || {}).auth_mode || "") === "password");
  const roles = user_derived(() => (ctx().state.meta && ctx().state.meta.roles || []).filter((r) => r.key !== "guest"));
  let list = state(proxy([]));
  let guests = state(proxy([]));
  let error = state("");
  let loading = state(true);
  let editing = state(null);
  let uf = state(proxy({
    username: "",
    name: "",
    role: "",
    phone: "",
    password: "",
    active: "1"
  }));
  let saving = state(false);
  let invalid = state("");
  let transferTo = state(null);
  let tfUser = state("");
  const noPwdUsers = user_derived(() => get(list).filter((u) => u.active && !Number(u.has_password)));
  let genList = state(null);
  let generating = state(false);
  let pwdUser = state(null);
  let pwdInput = state("");
  let pwdResult = state(null);
  let pwdSaving = state(false);
  function openResetPwd(u) {
    set(pwdUser, u, true);
    set(pwdInput, "");
    set(pwdResult, null);
  }
  async function doResetPwd() {
    if (!get(pwdUser) || get(pwdSaving)) return;
    const v = String(get(pwdInput) || "");
    if (v && v.length < 4) {
      ctx().toast("密码至少 4 位", true);
      return;
    }
    if (v.length > 64) {
      ctx().toast("密码不要超过 64 位", true);
      return;
    }
    set(pwdSaving, true);
    try {
      const r = await ctx().api(`/users/${get(pwdUser).id}/password`, { method: "POST", body: { password: v } });
      set(pwdResult, r, true);
      await load();
    } catch (e) {
      ctx().toast(String(e?.message || e || "修改失败"), true);
    } finally {
      set(pwdSaving, false);
    }
  }
  async function copyOnePwd() {
    if (!get(pwdResult)) return;
    try {
      await navigator.clipboard.writeText(`登录密码：${get(pwdResult).password}`);
      ctx().toast("已复制");
    } catch {
      ctx().toast("复制失败，请手动选中复制", true);
    }
  }
  async function genMissing() {
    if (get(generating) || !get(noPwdUsers).length) return;
    if (!await ctx().confirmBox(`给 ${get(noPwdUsers).length} 个还没设过登录密码的成员批量生成初始密码？生成后请把新密码分别发给本人，对方登录后可在个人中心修改。`, "生成初始密码")) return;
    set(generating, true);
    try {
      const r = await ctx().api("/users/reset-missing-passwords", { method: "POST" });
      const users = Array.isArray(r?.users) ? r.users : [];
      set(genList, users, true);
      if (!users.length) ctx().toast("没有需要生成密码的成员");
      await load();
    } catch (e) {
      ctx().toast(String(e?.message || e || "生成失败"), true);
    } finally {
      set(generating, false);
    }
  }
  async function copyGen() {
    if (!get(genList)) return;
    const text2 = get(genList).map((x) => `${x.name}（${x.username}） 初始密码：${x.password}`).join("\n");
    try {
      await navigator.clipboard.writeText(text2);
      ctx().toast("已复制，可直接粘贴发给各成员");
    } catch {
      ctx().toast("复制失败，请手动选中复制", true);
    }
  }
  let showEmpty = state(false);
  let cleaning = state(false);
  const busyGuests = user_derived(() => get(guests).filter((g) => guestTotal(g) > 0));
  const emptyGuests = user_derived(() => get(guests).filter((g) => guestTotal(g) === 0 && !g.trash_docs && !g.trash_files));
  const trashGuests = user_derived(() => get(guests).filter((g) => guestTotal(g) === 0 && (g.trash_docs || g.trash_files)));
  const shownGuests = user_derived(() => get(showEmpty) ? get(guests) : get(busyGuests));
  async function cleanEmpty() {
    if (get(cleaning)) return;
    if (!await ctx().confirmBox(`清理 ${get(emptyGuests).length} 个没有任何数据的游客？只会删掉从没建过单据、客户、货品、文件，且一小时没活动的身份。`, "清理空游客")) return;
    set(cleaning, true);
    try {
      const r = await ctx().api("/guests/empty", { method: "DELETE" });
      const rest = r.checked - r.removed;
      if (!r.removed && rest > 0) ctx().toast(`这 ${rest} 个游客最近一小时还在用系统，等它们闲下来再清`);
      else ctx().toast(`清掉 ${r.removed} 个空游客${rest > 0 ? `，${rest} 个还挂着数据没动` : ""}`);
      await load();
    } catch (e) {
      ctx().toast(String(e?.message || e || "清理失败"), true);
    } finally {
      set(cleaning, false);
    }
  }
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
    set(invalid, "");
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
    set(invalid, "");
    set(editing, u, true);
  }
  async function save() {
    if (!get(editing).id && !get(uf).username.trim()) {
      set(invalid, "username");
      return;
    }
    if (get(needPwd) && !get(editing).id && get(uf).password.length < 4) {
      set(invalid, "password");
      return;
    }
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
  const fieldCls = "space-y-1.5";
  var div = root_28();
  var node = child(div);
  Page_head(node, {
    title: "用户管理",
    desc: "每个人只看自己的工作台，管理员可查看任意成员；免密与密码登录可在系统设置里切换",
    children: ($$anchor2, $$slotProps) => {
      var fragment = root();
      var node_1 = first_child(fragment);
      {
        var consequent = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            get disabled() {
              return get(generating);
            },
            onclick: genMissing,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_1 = text();
              template_effect(() => set_text(text_1, get(generating) ? "生成中…" : `为 ${get(noPwdUsers).length} 个未设密码成员生成初始密码`));
              append($$anchor4, text_1);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_1, ($$render) => {
          if (get(noPwdUsers).length) $$render(consequent);
        });
      }
      var node_2 = sibling(node_1, 2);
      Button(node_2, {
        onclick: openNew,
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_2 = text("+ 新增用户");
          append($$anchor3, text_2);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment);
    },
    $$slots: { default: true }
  });
  var node_3 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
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
    var alternate_2 = ($$anchor2) => {
      var fragment_5 = root();
      var node_4 = first_child(fragment_5);
      Card(node_4, {
        padded: false,
        children: ($$anchor3, $$slotProps) => {
          var fragment_6 = comment();
          var node_5 = first_child(fragment_6);
          {
            var consequent_2 = ($$anchor4) => {
              var div_1 = root_1();
              var node_6 = child(div_1);
              Empty(node_6, { title: "还没有用户", desc: "点右上角新增", icon: true });
              reset(div_1);
              append($$anchor4, div_1);
            };
            var alternate = ($$anchor4) => {
              var div_2 = root_5();
              var table = child(div_2);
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
              each(tbody, 21, () => get(list), (u) => u.id, ($$anchor5, u) => {
                var tr_1 = root_4();
                var td = child(tr_1);
                var div_3 = child(td);
                var text_3 = child(div_3);
                var node_7 = sibling(text_3);
                {
                  var consequent_3 = ($$anchor6) => {
                    var span = root_2();
                    append($$anchor6, span);
                  };
                  var d = user_derived(() => Number(get(u).id) === Number(get(me)?.id));
                  if_block(node_7, ($$render) => {
                    if (get(d)) $$render(consequent_3);
                  });
                }
                var node_8 = sibling(node_7, 2);
                {
                  var consequent_4 = ($$anchor6) => {
                    Badge($$anchor6, {
                      variant: "warning",
                      class: "ml-1.5",
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_4 = text("未设密码");
                        append($$anchor7, text_4);
                      },
                      $$slots: { default: true }
                    });
                  };
                  var d_1 = user_derived(() => get(u).active && !Number(get(u).has_password));
                  if_block(node_8, ($$render) => {
                    if (get(d_1)) $$render(consequent_4);
                  });
                }
                reset(div_3);
                var div_4 = sibling(div_3, 2);
                var text_5 = only_child(div_4, true);
                reset(td);
                var td_1 = sibling(td);
                var text_6 = only_child(td_1, true);
                var td_2 = sibling(td_1);
                var text_7 = only_child(td_2, true);
                var td_3 = sibling(td_2);
                var node_9 = child(td_3);
                {
                  let $0 = user_derived(() => get(u).active ? "success" : "danger");
                  Badge(node_9, {
                    get variant() {
                      return get($0);
                    },
                    dot: true,
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_8 = text();
                      template_effect(() => set_text(text_8, get(u).active ? "启用" : "停用"));
                      append($$anchor6, text_8);
                    },
                    $$slots: { default: true }
                  });
                }
                reset(td_3);
                var td_4 = sibling(td_3);
                var text_9 = only_child(td_4, true);
                var td_5 = sibling(td_4);
                var button = child(td_5);
                var button_1 = sibling(button, 2);
                var a = sibling(button_1, 2);
                var node_10 = sibling(a, 2);
                {
                  var consequent_5 = ($$anchor6) => {
                    var button_2 = root_3();
                    delegated("click", button_2, () => disable(get(u)));
                    append($$anchor6, button_2);
                  };
                  if_block(node_10, ($$render) => {
                    if (get(u).active) $$render(consequent_5);
                  });
                }
                reset(td_5);
                reset(tr_1);
                template_effect(
                  ($0, $1, $2, $3, $4) => {
                    set_class(tr_1, 1, clsx(rowCls));
                    set_class(td, 1, clsx(tdCls));
                    set_text(text_3, `${get(u).name ?? ""} `);
                    set_text(text_5, get(u).username);
                    set_class(td_1, 1, clsx(tdCls));
                    set_text(text_6, $0);
                    set_class(td_2, 1, $1);
                    set_text(text_7, get(u).phone || "—");
                    set_class(td_3, 1, clsx(tdCls));
                    set_class(td_4, 1, $2);
                    set_text(text_9, $3);
                    set_class(td_5, 1, $4);
                    set_attribute(a, "href", `#/dashboard?owner=${get(u).id}`);
                  },
                  [
                    () => ctx().roleLabel(get(u).role),
                    () => clsx(cn(tdCls, "tabular-nums text-foreground/80")),
                    () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                    () => day(get(u).created_at),
                    () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                  ]
                );
                delegated("click", button, () => openEdit(get(u)));
                delegated("click", button_1, () => openResetPwd(get(u)));
                append($$anchor5, tr_1);
              });
              reset(tbody);
              reset(table);
              reset(div_2);
              template_effect(() => {
                set_class(table, 1, clsx(tableCls));
                set_class(th, 1, clsx(thCls));
                set_class(th_1, 1, clsx(thCls));
                set_class(th_2, 1, clsx(thCls));
                set_class(th_3, 1, clsx(thCls));
                set_class(th_4, 1, clsx(thCls));
                set_class(th_5, 1, clsx(thRightCls));
              });
              append($$anchor4, div_2);
            };
            if_block(node_5, ($$render) => {
              if (!get(list).length && !get(loading)) $$render(consequent_2);
              else $$render(alternate, -1);
            });
          }
          append($$anchor3, fragment_6);
        },
        $$slots: { default: true }
      });
      var node_11 = sibling(node_4, 2);
      Card(node_11, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_9 = root_11();
          var div_5 = first_child(fragment_9);
          var div_6 = child(div_5);
          var node_12 = sibling(child(div_6), 2);
          Badge(node_12, {
            variant: "secondary",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_10 = text();
              template_effect(() => set_text(text_10, get(busyGuests).length));
              append($$anchor4, text_10);
            },
            $$slots: { default: true }
          });
          var node_13 = sibling(node_12, 2);
          {
            var consequent_6 = ($$anchor4) => {
              Badge($$anchor4, {
                variant: "outline",
                class: "text-muted-foreground",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_11 = text();
                  template_effect(() => set_text(text_11, `${get(emptyGuests).length ?? ""} 个空游客`));
                  append($$anchor5, text_11);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_13, ($$render) => {
              if (get(emptyGuests).length) $$render(consequent_6);
            });
          }
          var node_14 = sibling(node_13, 2);
          {
            var consequent_7 = ($$anchor4) => {
              Badge($$anchor4, {
                variant: "outline",
                class: "text-muted-foreground",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_12 = text();
                  template_effect(() => set_text(text_12, `${get(trashGuests).length ?? ""} 个只剩回收站`));
                  append($$anchor5, text_12);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_14, ($$render) => {
              if (get(trashGuests).length) $$render(consequent_7);
            });
          }
          var div_7 = sibling(node_14, 2);
          var node_15 = child(div_7);
          {
            var consequent_8 = ($$anchor4) => {
              var button_3 = root_6();
              var text_13 = only_child(button_3, true);
              template_effect(() => set_text(text_13, get(showEmpty) ? "收起空游客" : "显示空游客"));
              delegated("click", button_3, () => set(showEmpty, !get(showEmpty)));
              append($$anchor4, button_3);
            };
            if_block(node_15, ($$render) => {
              if (get(emptyGuests).length || get(trashGuests).length) $$render(consequent_8);
            });
          }
          var node_16 = sibling(node_15, 2);
          {
            var consequent_9 = ($$anchor4) => {
              var button_4 = root_7();
              var text_14 = only_child(button_4, true);
              template_effect(() => {
                button_4.disabled = get(cleaning);
                set_text(text_14, get(cleaning) ? "清理中…" : "清理空游客");
              });
              delegated("click", button_4, cleanEmpty);
              append($$anchor4, button_4);
            };
            if_block(node_16, ($$render) => {
              if (get(emptyGuests).length) $$render(consequent_9);
            });
          }
          reset(div_7);
          reset(div_6);
          var p = sibling(div_6, 2);
          var node_17 = sibling(child(p));
          {
            var consequent_10 = ($$anchor4) => {
              var text_15 = text("空游客是指从没建过单据、客户、货品和文件的身份，默认收起来。");
              append($$anchor4, text_15);
            };
            if_block(node_17, ($$render) => {
              if (get(emptyGuests).length) $$render(consequent_10);
            });
          }
          reset(p);
          reset(div_5);
          var node_18 = sibling(div_5, 2);
          {
            var consequent_11 = ($$anchor4) => {
              var div_8 = root_1();
              var node_19 = child(div_8);
              {
                let $0 = user_derived(() => get(guests).length ? `这 ${get(guests).length} 个游客都没有在用的数据` : "还没有游客使用过系统");
                let $1 = user_derived(() => get(guests).length ? get(emptyGuests).length ? "点右上角「显示空游客」能看到它们，或用「清理空游客」清掉。" : "它们名下只剩回收站里的东西，清空回收站后就能清理。" : "");
                Empty(node_19, {
                  get title() {
                    return get($0);
                  },
                  get desc() {
                    return get($1);
                  }
                });
              }
              reset(div_8);
              append($$anchor4, div_8);
            };
            var alternate_1 = ($$anchor4) => {
              var div_9 = root_10();
              var table_1 = child(div_9);
              var thead_1 = child(table_1);
              var tr_2 = child(thead_1);
              var th_6 = child(tr_2);
              var th_7 = sibling(th_6);
              var th_8 = sibling(th_7);
              var th_9 = sibling(th_8);
              var th_10 = sibling(th_9);
              var th_11 = sibling(th_10);
              var th_12 = sibling(th_11);
              var th_13 = sibling(th_12);
              reset(tr_2);
              reset(thead_1);
              var tbody_1 = sibling(thead_1);
              each(tbody_1, 21, () => get(shownGuests), (g) => g.id, ($$anchor5, g) => {
                var tr_3 = root_9();
                var td_6 = child(tr_3);
                var div_10 = child(td_6);
                var text_16 = only_child(div_10, true);
                var div_11 = sibling(div_10, 2);
                var text_17 = only_child(div_11);
                reset(td_6);
                var td_7 = sibling(td_6);
                var node_20 = child(td_7);
                {
                  let $0 = user_derived(() => get(g).active ? "success" : "danger");
                  Badge(node_20, {
                    get variant() {
                      return get($0);
                    },
                    dot: true,
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_18 = text();
                      template_effect(() => set_text(text_18, get(g).active ? "活跃" : "停用"));
                      append($$anchor6, text_18);
                    },
                    $$slots: { default: true }
                  });
                }
                reset(td_7);
                var td_8 = sibling(td_7);
                var text_19 = only_child(td_8, true);
                var td_9 = sibling(td_8);
                var text_20 = only_child(td_9, true);
                var td_10 = sibling(td_9);
                var text_21 = only_child(td_10, true);
                var td_11 = sibling(td_10);
                var text_22 = only_child(td_11, true);
                var td_12 = sibling(td_11);
                var text_23 = only_child(td_12, true);
                var td_13 = sibling(td_12);
                var node_21 = child(td_13);
                {
                  var consequent_12 = ($$anchor6) => {
                    var a_1 = root_8();
                    template_effect(() => set_attribute(a_1, "href", `#/dashboard?owner=${get(g).id}`));
                    append($$anchor6, a_1);
                  };
                  var d_2 = user_derived(() => guestTotal(get(g)));
                  if_block(node_21, ($$render) => {
                    if (get(d_2)) $$render(consequent_12);
                  });
                }
                var button_5 = sibling(node_21, 2);
                reset(td_13);
                reset(tr_3);
                template_effect(
                  ($0, $1, $2, $3, $4, $5, $6) => {
                    set_class(tr_3, 1, clsx(rowCls));
                    set_class(td_6, 1, clsx(tdCls));
                    set_text(text_16, get(g).display_name);
                    set_text(text_17, `#${get(g).id ?? ""}`);
                    set_class(td_7, 1, clsx(tdCls));
                    set_class(td_8, 1, $0);
                    set_text(text_19, get(g).doc_count);
                    set_class(td_9, 1, $1);
                    set_text(text_20, get(g).customer_count);
                    set_class(td_10, 1, $2);
                    set_text(text_21, get(g).product_count);
                    set_class(td_11, 1, $3);
                    set_text(text_22, get(g).file_count);
                    set_class(td_12, 1, $4);
                    set_text(text_23, $5);
                    set_class(td_13, 1, $6);
                  },
                  [
                    () => clsx(cn(tdRightCls, "tabular-nums")),
                    () => clsx(cn(tdRightCls, "tabular-nums")),
                    () => clsx(cn(tdRightCls, "tabular-nums")),
                    () => clsx(cn(tdRightCls, "tabular-nums")),
                    () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                    () => minute(get(g).last_active || get(g).created_at),
                    () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                  ]
                );
                delegated("click", button_5, () => openTransfer(get(g)));
                append($$anchor5, tr_3);
              });
              reset(tbody_1);
              reset(table_1);
              reset(div_9);
              template_effect(() => {
                set_class(table_1, 1, clsx(tableCls));
                set_class(th_6, 1, clsx(thCls));
                set_class(th_7, 1, clsx(thCls));
                set_class(th_8, 1, clsx(thRightCls));
                set_class(th_9, 1, clsx(thRightCls));
                set_class(th_10, 1, clsx(thRightCls));
                set_class(th_11, 1, clsx(thRightCls));
                set_class(th_12, 1, clsx(thCls));
                set_class(th_13, 1, clsx(thRightCls));
              });
              append($$anchor4, div_9);
            };
            if_block(node_18, ($$render) => {
              if (!get(shownGuests).length) $$render(consequent_11);
              else $$render(alternate_1, -1);
            });
          }
          append($$anchor3, fragment_9);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_5);
    };
    if_block(node_3, ($$render) => {
      if (get(error)) $$render(consequent_1);
      else $$render(alternate_2, -1);
    });
  }
  var node_22 = sibling(node_3, 2);
  {
    var consequent_19 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_17 = root();
          var node_23 = first_child(fragment_17);
          Button(node_23, {
            variant: "outline",
            onclick: () => set(editing, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_24 = text("取消");
              append($$anchor4, text_24);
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
              var text_25 = text();
              template_effect(() => set_text(text_25, get(saving) ? "保存中…" : "保存"));
              append($$anchor4, text_25);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_17);
        };
        let $0 = user_derived(() => get(editing).id ? "编辑用户" : "新增用户");
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          onclose: () => set(editing, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_12 = root_21();
            var div_13 = child(div_12);
            set_class(div_13, 1, clsx(fieldCls));
            var node_25 = child(div_13);
            Label(node_25, {
              for: "u-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var fragment_19 = root_13();
                var node_26 = sibling(first_child(fragment_19));
                {
                  var consequent_13 = ($$anchor5) => {
                    var span_1 = root_12();
                    append($$anchor5, span_1);
                  };
                  if_block(node_26, ($$render) => {
                    if (!get(editing).id) $$render(consequent_13);
                  });
                }
                append($$anchor4, fragment_19);
              },
              $$slots: { default: true }
            });
            var node_27 = sibling(node_25, 2);
            {
              let $02 = user_derived(() => !!get(editing).id);
              let $1 = user_derived(() => get(invalid) === "username" ? "border-destructive" : "");
              Input(node_27, {
                id: "u-name",
                get disabled() {
                  return get($02);
                },
                placeholder: "支持中文，2–24 位",
                get class() {
                  return get($1);
                },
                get value() {
                  return get(uf).username;
                },
                set value($$value) {
                  get(uf).username = $$value;
                }
              });
            }
            var node_28 = sibling(node_27, 2);
            {
              var consequent_14 = ($$anchor4) => {
                var p_1 = root_14();
                append($$anchor4, p_1);
              };
              if_block(node_28, ($$render) => {
                if (get(editing).id) $$render(consequent_14);
              });
            }
            reset(div_13);
            var div_14 = sibling(div_13, 2);
            set_class(div_14, 1, clsx(fieldCls));
            var node_29 = child(div_14);
            Label(node_29, {
              for: "u-real",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_26 = text("姓名");
                append($$anchor4, text_26);
              },
              $$slots: { default: true }
            });
            var node_30 = sibling(node_29, 2);
            Input(node_30, {
              id: "u-real",
              get value() {
                return get(uf).name;
              },
              set value($$value) {
                get(uf).name = $$value;
              }
            });
            reset(div_14);
            var div_15 = sibling(div_14, 2);
            set_class(div_15, 1, clsx(fieldCls));
            var node_31 = child(div_15);
            Label(node_31, {
              for: "u-role",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_27 = text("角色");
                append($$anchor4, text_27);
              },
              $$slots: { default: true }
            });
            var node_32 = sibling(node_31, 2);
            Select(node_32, {
              id: "u-role",
              get value() {
                return get(uf).role;
              },
              set value($$value) {
                get(uf).role = $$value;
              },
              children: ($$anchor4, $$slotProps2) => {
                var fragment_20 = comment();
                var node_33 = first_child(fragment_20);
                each(node_33, 17, () => get(roles), (r) => r.key, ($$anchor5, r) => {
                  var option = root_15();
                  var text_28 = only_child(option, true);
                  var option_value = {};
                  template_effect(() => {
                    set_text(text_28, get(r).label);
                    if (option_value !== (option_value = get(r).key)) {
                      option.value = (option.__value = option_value) ?? "";
                    }
                  });
                  append($$anchor5, option);
                });
                append($$anchor4, fragment_20);
              },
              $$slots: { default: true }
            });
            reset(div_15);
            var div_16 = sibling(div_15, 2);
            set_class(div_16, 1, clsx(fieldCls));
            var node_34 = child(div_16);
            Label(node_34, {
              for: "u-phone",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_29 = text("电话");
                append($$anchor4, text_29);
              },
              $$slots: { default: true }
            });
            var node_35 = sibling(node_34, 2);
            Input(node_35, {
              id: "u-phone",
              get value() {
                return get(uf).phone;
              },
              set value($$value) {
                get(uf).phone = $$value;
              }
            });
            reset(div_16);
            var node_36 = sibling(div_16, 2);
            {
              var consequent_17 = ($$anchor4) => {
                var div_17 = root_18();
                var node_37 = child(div_17);
                Label(node_37, {
                  for: "u-pwd",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_30 = text();
                    template_effect(() => set_text(text_30, get(editing).id ? "重置密码（留空则不修改）" : "登录密码 *"));
                    append($$anchor5, text_30);
                  },
                  $$slots: { default: true }
                });
                var node_38 = sibling(node_37, 2);
                {
                  let $02 = user_derived(() => get(invalid) === "password" ? "border-destructive" : "");
                  Input(node_38, {
                    id: "u-pwd",
                    type: "password",
                    maxlength: "64",
                    autocomplete: "new-password",
                    placeholder: "至少 4 位",
                    get class() {
                      return get($02);
                    },
                    get value() {
                      return get(uf).password;
                    },
                    set value($$value) {
                      get(uf).password = $$value;
                    }
                  });
                }
                var node_39 = sibling(node_38, 2);
                {
                  var consequent_15 = ($$anchor5) => {
                    var p_2 = root_16();
                    append($$anchor5, p_2);
                  };
                  if_block(node_39, ($$render) => {
                    if (get(invalid) === "password") $$render(consequent_15);
                  });
                }
                var node_40 = sibling(node_39, 2);
                {
                  var consequent_16 = ($$anchor5) => {
                    var p_3 = root_17();
                    append($$anchor5, p_3);
                  };
                  var d_3 = user_derived(() => get(editing).id && !Number(get(editing).has_password));
                  if_block(node_40, ($$render) => {
                    if (get(d_3)) $$render(consequent_16);
                  });
                }
                reset(div_17);
                template_effect(($02) => set_class(div_17, 1, $02), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
                append($$anchor4, div_17);
              };
              if_block(node_36, ($$render) => {
                if (get(needPwd)) $$render(consequent_17);
              });
            }
            var node_41 = sibling(node_36, 2);
            {
              var consequent_18 = ($$anchor4) => {
                var div_18 = root_20();
                set_class(div_18, 1, clsx(fieldCls));
                var node_42 = child(div_18);
                Label(node_42, {
                  for: "u-active",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_31 = text("状态");
                    append($$anchor5, text_31);
                  },
                  $$slots: { default: true }
                });
                var node_43 = sibling(node_42, 2);
                Select(node_43, {
                  id: "u-active",
                  get value() {
                    return get(uf).active;
                  },
                  set value($$value) {
                    get(uf).active = $$value;
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    var fragment_22 = root_19();
                    var option_1 = first_child(fragment_22);
                    option_1.value = option_1.__value = "1";
                    var option_2 = sibling(option_1, 2);
                    option_2.value = option_2.__value = "0";
                    append($$anchor5, fragment_22);
                  },
                  $$slots: { default: true }
                });
                reset(div_18);
                append($$anchor4, div_18);
              };
              if_block(node_41, ($$render) => {
                if (get(editing).id) $$render(consequent_18);
              });
            }
            var div_19 = sibling(node_41, 2);
            var p_4 = child(div_19);
            var text_32 = only_child(p_4, true);
            reset(div_19);
            reset(div_12);
            template_effect(
              ($02) => {
                set_class(div_19, 1, $02);
                set_text(text_32, get(needPwd) ? "当前是需要密码登录：新用户必须设密码，用户自己可以在个人中心改密码；忘记密码就由管理员在这里重置，也可以点列表里的「改密码」直接设定新密码。" : "当前是免密码登录，凭用户名识别身份。用户名可用中文、字母、数字、下划线、点或短横；管理员可以点列表里的「改密码」提前为成员设置登录密码。");
              },
              [() => clsx(cn(fieldCls, "sm:col-span-2"))]
            );
            append($$anchor3, div_12);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_22, ($$render) => {
      if (get(editing)) $$render(consequent_19);
    });
  }
  var node_44 = sibling(node_22, 2);
  {
    var consequent_22 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_24 = root();
          var node_45 = first_child(fragment_24);
          Button(node_45, {
            variant: "outline",
            onclick: () => set(transferTo, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_33 = text("取消");
              append($$anchor4, text_33);
            },
            $$slots: { default: true }
          });
          var node_46 = sibling(node_45, 2);
          {
            var consequent_20 = ($$anchor4) => {
              Button($$anchor4, {
                onclick: doTransfer,
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_34 = text("确认转移");
                  append($$anchor5, text_34);
                },
                $$slots: { default: true }
              });
            };
            var d_4 = user_derived(() => activeUsers().length);
            if_block(node_46, ($$render) => {
              if (get(d_4)) $$render(consequent_20);
            });
          }
          append($$anchor3, fragment_24);
        };
        Dialog($$anchor2, {
          title: "转移游客数据",
          onclose: () => set(transferTo, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_20 = root_23();
            var p_5 = child(div_20);
            var b = sibling(child(p_5));
            var text_35 = only_child(b, true);
            var text_36 = sibling(b);
            reset(p_5);
            var p_6 = sibling(p_5, 2);
            var text_37 = only_child(p_6, true);
            var node_47 = sibling(p_6, 2);
            {
              var consequent_21 = ($$anchor4) => {
                var div_21 = root_20();
                set_class(div_21, 1, clsx(fieldCls));
                var node_48 = child(div_21);
                Label(node_48, {
                  for: "tf-user",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var fragment_26 = root_22();
                    next();
                    append($$anchor5, fragment_26);
                  },
                  $$slots: { default: true }
                });
                var node_49 = sibling(node_48, 2);
                Select(node_49, {
                  id: "tf-user",
                  get value() {
                    return get(tfUser);
                  },
                  set value($$value) {
                    set(tfUser, $$value, true);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    var fragment_27 = comment();
                    var node_50 = first_child(fragment_27);
                    each(node_50, 17, activeUsers, (u) => u.id, ($$anchor6, u) => {
                      var option_3 = root_15();
                      var text_38 = only_child(option_3);
                      var option_3_value = {};
                      template_effect(
                        ($0, $1) => {
                          set_text(text_38, `${get(u).name ?? ""}（${get(u).username ?? ""}）· ${$0 ?? ""}`);
                          if (option_3_value !== (option_3_value = $1)) {
                            option_3.value = (option_3.__value = option_3_value) ?? "";
                          }
                        },
                        [
                          () => ctx().roleLabel(get(u).role),
                          () => String(get(u).id)
                        ]
                      );
                      append($$anchor6, option_3);
                    });
                    append($$anchor5, fragment_27);
                  },
                  $$slots: { default: true }
                });
                reset(div_21);
                append($$anchor4, div_21);
              };
              var d_5 = user_derived(() => activeUsers().length);
              var alternate_3 = ($$anchor4) => {
                Empty($$anchor4, { title: "还没有可接收数据的账号" });
              };
              if_block(node_47, ($$render) => {
                if (get(d_5)) $$render(consequent_21);
                else $$render(alternate_3, -1);
              });
            }
            reset(div_20);
            template_effect(
              ($0) => {
                set_text(text_35, get(transferTo).display_name);
                set_text(text_36, `（#${get(transferTo).id ?? ""}）名下的
          单据 ${get(transferTo).doc_count ?? ""} 张、客户 ${get(transferTo).customer_count ?? ""} 个、货品 ${get(transferTo).product_count ?? ""} 条、文件 ${get(transferTo).file_count ?? ""} 个，全部转移给下面这个账号。`);
                set_text(text_37, $0);
              },
              [
                () => guestTotal(get(transferTo)) === 0 ? "这个游客名下没有数据，确认后只删除这个游客身份。" : "同名客户和同款货品会自动合并；转移完成后这个游客身份被删除，游客本人下次访问就是一个全新的空游客。"
              ]
            );
            append($$anchor3, div_20);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_44, ($$render) => {
      if (get(transferTo)) $$render(consequent_22);
    });
  }
  var node_51 = sibling(node_44, 2);
  {
    var consequent_23 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_30 = root();
          var node_52 = first_child(fragment_30);
          Button(node_52, {
            variant: "outline",
            onclick: copyGen,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_39 = text("复制全部");
              append($$anchor4, text_39);
            },
            $$slots: { default: true }
          });
          var node_53 = sibling(node_52, 2);
          Button(node_53, {
            onclick: () => set(genList, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_40 = text("完成");
              append($$anchor4, text_40);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_30);
        };
        Dialog($$anchor2, {
          title: "初始密码已生成",
          wide: true,
          onclose: () => set(genList, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_31 = root_25();
            var p_7 = first_child(fragment_31);
            var text_41 = only_child(p_7);
            var div_22 = sibling(p_7, 2);
            each(div_22, 21, () => get(genList), (it) => it.id, ($$anchor4, it) => {
              var div_23 = root_24();
              var div_24 = child(div_23);
              var div_25 = child(div_24);
              var text_42 = only_child(div_25, true);
              var div_26 = sibling(div_25, 2);
              var text_43 = only_child(div_26);
              reset(div_24);
              var span_2 = sibling(div_24, 2);
              var text_44 = only_child(span_2, true);
              reset(div_23);
              template_effect(
                ($0) => {
                  set_text(text_42, get(it).name);
                  set_text(text_43, `${get(it).username ?? ""} · ${$0 ?? ""}`);
                  set_text(text_44, get(it).password);
                },
                [() => ctx().roleLabel(get(it).role)]
              );
              append($$anchor4, div_23);
            });
            reset(div_22);
            template_effect(() => set_text(text_41, `已为 ${get(genList).length ?? ""} 个未设密码的成员生成初始密码，明文只显示这一次，请复制后分发给本人；对方登录后可在「个人中心」修改密码。`));
            append($$anchor3, fragment_31);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_51, ($$render) => {
      if (get(genList) && get(genList).length) $$render(consequent_23);
    });
  }
  var node_54 = sibling(node_51, 2);
  {
    var consequent_26 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_33 = comment();
          var node_55 = first_child(fragment_33);
          {
            var consequent_24 = ($$anchor4) => {
              Button($$anchor4, {
                onclick: () => set(pwdUser, null),
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_45 = text("完成");
                  append($$anchor5, text_45);
                },
                $$slots: { default: true }
              });
            };
            var alternate_4 = ($$anchor4) => {
              var fragment_35 = root();
              var node_56 = first_child(fragment_35);
              Button(node_56, {
                variant: "outline",
                onclick: () => set(pwdUser, null),
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_46 = text("取消");
                  append($$anchor5, text_46);
                },
                $$slots: { default: true }
              });
              var node_57 = sibling(node_56, 2);
              Button(node_57, {
                get disabled() {
                  return get(pwdSaving);
                },
                onclick: doResetPwd,
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_47 = text();
                  template_effect(() => set_text(text_47, get(pwdSaving) ? "保存中…" : "确认修改"));
                  append($$anchor5, text_47);
                },
                $$slots: { default: true }
              });
              append($$anchor4, fragment_35);
            };
            if_block(node_55, ($$render) => {
              if (get(pwdResult)) $$render(consequent_24);
              else $$render(alternate_4, -1);
            });
          }
          append($$anchor3, fragment_33);
        };
        let $0 = user_derived(() => `改密码 · ${get(pwdUser).name || get(pwdUser).username}`);
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          onclose: () => set(pwdUser, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_37 = comment();
            var node_58 = first_child(fragment_37);
            {
              var consequent_25 = ($$anchor4) => {
                var div_27 = root_26();
                var p_8 = child(div_27);
                var b_1 = sibling(child(p_8));
                var text_48 = only_child(b_1, true);
                var text_49 = sibling(b_1);
                reset(p_8);
                var div_28 = sibling(p_8, 2);
                var span_3 = child(div_28);
                var text_50 = only_child(span_3, true);
                var node_59 = sibling(span_3, 2);
                Button(node_59, {
                  variant: "outline",
                  size: "xs",
                  onclick: copyOnePwd,
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_51 = text("复制");
                    append($$anchor5, text_51);
                  },
                  $$slots: { default: true }
                });
                reset(div_28);
                next(2);
                reset(div_27);
                template_effect(() => {
                  set_text(text_48, get(pwdResult).name);
                  set_text(text_49, `（${get(pwdResult).username ?? ""}）${get(pwdResult).generated ? "生成并设置" : "设置"}新密码，请复制后告知本人；对方登录后可在「个人中心」修改。`);
                  set_text(text_50, get(pwdResult).password);
                });
                append($$anchor4, div_27);
              };
              var alternate_5 = ($$anchor4) => {
                var div_29 = root_27();
                var p_9 = child(div_29);
                var b_2 = sibling(child(p_9));
                var text_52 = only_child(b_2, true);
                var text_53 = sibling(b_2);
                reset(p_9);
                var div_30 = sibling(p_9, 2);
                set_class(div_30, 1, clsx(fieldCls));
                var node_60 = child(div_30);
                Label(node_60, {
                  for: "rp-pwd",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_54 = text("新密码");
                    append($$anchor5, text_54);
                  },
                  $$slots: { default: true }
                });
                var node_61 = sibling(node_60, 2);
                Input(node_61, {
                  id: "rp-pwd",
                  type: "text",
                  maxlength: "64",
                  autocomplete: "off",
                  placeholder: "至少 4 位；留空则自动生成 8 位随机密码",
                  get value() {
                    return get(pwdInput);
                  },
                  set value($$value) {
                    set(pwdInput, $$value, true);
                  }
                });
                reset(div_30);
                reset(div_29);
                template_effect(() => {
                  set_text(text_52, get(pwdUser).name);
                  set_text(text_53, `（${get(pwdUser).username ?? ""}）设置新的登录密码，不需要知道原密码；改完旧密码立即失效。`);
                });
                append($$anchor4, div_29);
              };
              if_block(node_58, ($$render) => {
                if (get(pwdResult)) $$render(consequent_25);
                else $$render(alternate_5, -1);
              });
            }
            append($$anchor3, fragment_37);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_54, ($$render) => {
      if (get(pwdUser)) $$render(consequent_26);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Users as default
};
