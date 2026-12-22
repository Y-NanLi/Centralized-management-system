/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { I as prop, s as state, p as proxy, u as untrack, i as if_block, b as append, c as pop, d as push, f as from_html, j as child, m as sibling, g as get, r as reset, k as delegate, e as set, h as user_derived, C as Card, w as next, M as bind_this, o as only_child, n as each, t as template_effect, q as set_text, G as set_attribute, B as Button, H as text, F as delegated, N as to_array, D as comment, l as first_child, x as clsx, y as cn, z as set_class, L as Label, J as Input, O as index, A as set_style, X as remove_input_defaults, Y as set_value } from "./mount.js";
import { o as onMount } from "./index-client.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { D as Dialog } from "./dialog.js";
import { S as Segmented } from "./segmented.js";
import { E as Empty } from "./empty.js";
var root = from_html(`<img class="size-full object-cover"/>`);
var root_1 = from_html(`<p class="mt-1 text-[11.5px] text-muted-foreground">正在上传…</p>`);
var root_2 = from_html(`<div class="flex items-center justify-between gap-3"><dt class="text-muted-foreground"> </dt> <dd class="truncate font-medium text-foreground"> </dd></div>`);
var root_3 = from_html(`<p class="mt-3 rounded-lg bg-warning/10 px-3 py-2 text-[11.5px] leading-relaxed text-foreground/75">你现在是游客身份，数据只跟这台浏览器绑定；注册后头像、皮肤和这些设置都会跟账号走。</p>`);
var root_4 = from_html(`<div class="flex flex-col items-center"><button type="button" class="group relative size-[92px] overflow-hidden rounded-full border border-border bg-primary/10 text-[30px] font-semibold text-primary"><!> <span class="absolute inset-x-0 bottom-0 bg-[#0b1220]/55 py-1 text-[10.5px] font-normal text-white opacity-0 transition-opacity group-hover:opacity-100">换头像</span></button> <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden=""/> <p class="mt-2 text-center text-[11px] leading-relaxed text-muted-foreground">点图片换头像 · 支持 JPG / PNG / WebP / GIF，自动裁成 512×512 方图</p> <!> <!> <div class="mt-3.5 text-center"><div class="text-[15px] font-semibold text-foreground"> </div> <div class="mt-0.5 text-[12px] text-muted-foreground"> </div></div> <dl class="mt-3.5 w-full space-y-2 border-t border-border pt-3.5 text-[12.5px]"></dl> <div class="mt-3.5 flex w-full flex-col gap-2"><!> <!></div> <!></div>`);
var root_5 = from_html(`<div class="mt-1 text-[11.5px] tabular-nums text-muted-foreground"> </div>`);
var root_6 = from_html(`<div class="rounded-lg border border-border bg-muted/40 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground"> </div> <div class="mt-1 text-[19px] font-semibold leading-none tabular-nums text-foreground"> </div> <!></div>`);
var root_7 = from_html(`<div class="flex items-center justify-between py-2"><span class="text-muted-foreground">仓库待接收 / 处理中</span> <b> </b></div>`);
var root_8 = from_html(`<div class="grid grid-cols-2 gap-2.5 lg:grid-cols-4"><!> <div class="rounded-lg border border-primary/25 bg-primary/6 px-3 py-2.5"><div class="text-[11.5px] text-muted-foreground">合同累计</div> <div class="mt-1 text-[17px] font-semibold leading-none tabular-nums text-primary"> </div></div></div> <div class="mt-3 divide-y divide-border/70 text-[12.5px]"><div class="flex items-center justify-between py-2"><span class="text-muted-foreground">报价还没转合同</span> <b> </b></div> <div class="flex items-center justify-between py-2"><span class="text-muted-foreground">合同还没送货</span> <b> </b></div> <div class="flex items-center justify-between py-2"><span class="text-muted-foreground">我的客户 / 货品</span> <b class="tabular-nums text-foreground"> </b></div> <!></div>`, 1);
var root_9 = from_html(`<option> </option>`);
var root_10 = from_html(`<option>不指定（用第一个公司抬头）</option> <!>`, 1);
var root_11 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-3 flex flex-wrap items-center gap-3"><!> <span class="text-[11.5px] text-muted-foreground">条款模板在开单页的条款面板里设默认，新建时自动套用</span></div>`, 1);
var root_12 = from_html(`<div class="flex flex-wrap items-center gap-3"><span class="w-14 text-[12.5px] text-muted-foreground">登录后</span> <!></div>`);
var root_13 = from_html(`<div class="space-y-3"><div class="flex flex-wrap items-center gap-3"><span class="w-14 text-[12.5px] text-muted-foreground">字号</span> <!></div> <div class="flex flex-wrap items-center gap-3"><span class="w-14 text-[12.5px] text-muted-foreground">表格</span> <!></div> <!></div>`);
var root_14 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-3"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <!>`, 1);
var root_15 = from_html(`<div class="flex items-center justify-between gap-3 rounded-lg bg-muted/40 px-3 py-2 text-[12.5px]"><span class="min-w-0 flex-1 truncate text-foreground"> </span> <b class="shrink-0 tabular-nums text-muted-foreground"> </b></div>`);
var root_16 = from_html(`<div class="rounded-lg bg-muted/40 px-3 py-2 text-[12.5px] text-muted-foreground">还没有上传过文件</div>`);
var root_17 = from_html(`<div class="space-y-1.5"></div> <div class="mt-3 flex items-center gap-3"><!> <span class="text-[11.5px] text-muted-foreground">删除入口在文件库里</span></div>`, 1);
var root_18 = from_html(`<span class="absolute right-2 top-2 text-[10.5px] font-medium text-primary">已使用</span>`);
var root_19 = from_html(`<button type="button"><span class="flex items-center gap-1"><i class="block size-3.5 rounded-[3px]"></i> <i class="block size-3.5 rounded-[3px] opacity-60"></i> <i class="block size-3.5 rounded-[3px] opacity-30"></i></span> <b class="mt-1.5 block text-[12.5px] font-medium text-foreground"> </b> <em class="mt-0.5 block text-[11px] not-italic text-muted-foreground"> </em> <!></button>`);
var root_20 = from_html(`<span class="rounded-full bg-primary/10 px-2 py-0.5 text-[10.5px] font-medium text-primary">生效中</span>`);
var root_21 = from_html(`<button type="button"></button>`);
var root_22 = from_html(`<div class="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2.5"></div> <div class="mt-3 rounded-lg border border-dashed border-border px-3 py-3"><div class="flex flex-wrap items-center gap-2"><b class="text-[12.5px] font-medium text-foreground">自定义</b> <span class="text-[11px] text-muted-foreground">主色、背景、字体都能改，改完立即预览，点保存才写进账号</span> <!></div> <div class="mt-2.5 flex flex-wrap items-center gap-1.5"><span class="text-[11.5px] text-muted-foreground">常用主色</span> <!></div> <div class="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3"><div class="space-y-1.5"><!> <div class="flex items-center gap-2"><input id="th-brand" type="color" class="h-8 w-12 cursor-pointer rounded-md border border-border bg-card p-0.5"/> <span class="text-[11.5px] tabular-nums text-muted-foreground"> </span></div></div> <div class="space-y-1.5"><!> <div class="flex items-center gap-2"><input id="th-bg" type="color" class="h-8 w-12 cursor-pointer rounded-md border border-border bg-card p-0.5"/> <button type="button" class="text-[11.5px] text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">跟着主色走</button></div></div> <div class="space-y-1.5"><!> <!></div></div> <div class="mt-2.5 flex flex-wrap items-center gap-2"><!> <!> <span class="text-[11px] text-muted-foreground">背景只换界面底色和天光，单据纸面、打印、导出 PDF 一律不受影响</span></div></div>`, 1);
var root_23 = from_html(`<div class="grid grid-cols-1 items-start gap-3.5 lg:grid-cols-[300px_minmax(0,1fr)]"><!> <div class="grid min-w-0 gap-3.5"><!> <!> <!> <!> <!> <!></div></div>`);
var root_24 = from_html(`<!> <!>`, 1);
var root_25 = from_html(`<div class="space-y-3"><div><!> <!></div> <div><!> <!></div> <p class="text-[11.5px] text-muted-foreground"> </p></div>`);
var root_26 = from_html(`<div class="ui-v2"><!> <!> <!></div>`);
function Profile($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  let u = state(proxy(untrack(() => ({ ...ctx().state.user || {} }))));
  let stats = state(null);
  let loading = state(true);
  let busyAva = state(false);
  let editingMe = state(false);
  let meName = state("");
  let mePhone = state("");
  let savingMe = state(false);
  let cur = state("blue");
  let defCompany = state("0");
  let defAgent = state("");
  let defAddr = state("");
  let savingPrefs = state(false);
  let landing = state("");
  let pwdOld = state("");
  let pwdNew = state("");
  let pwdNew2 = state("");
  let thBrand = state("");
  let thBg = state("");
  let thFace = state("");
  let savingTheme = state(false);
  let avaInput = state(void 0);
  const skins = user_derived(() => ctx().skins || []);
  const isGuest = user_derived(() => get(u).role === "guest");
  const isWarehouse = user_derived(() => get(u).role === "warehouse");
  const needPwd = user_derived(() => String((ctx().state.meta && ctx().state.meta.brand || ctx().state.brand || {}).auth_mode || "") === "password");
  const companies = user_derived(() => ctx().state.companies || []);
  function fmtSize(n) {
    const v = Number(n) || 0;
    if (v >= 1024 * 1024 * 1024) return (v / 1024 / 1024 / 1024).toFixed(1) + " GB";
    if (v >= 1024 * 1024) return (v / 1024 / 1024).toFixed(1) + " MB";
    if (v >= 1024) return Math.round(v / 1024) + " KB";
    return v + " B";
  }
  function squareBlob(file, size = 512) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const s = Math.min(img.naturalWidth, img.naturalHeight);
          const sx = (img.naturalWidth - s) / 2;
          const sy = (img.naturalHeight - s) / 2;
          const c = document.createElement("canvas");
          c.width = size;
          c.height = size;
          const g = c.getContext("2d");
          g.fillStyle = "#ffffff";
          g.fillRect(0, 0, size, size);
          g.drawImage(img, sx, sy, s, s, 0, 0, size, size);
          c.toBlob(
            (b) => {
              URL.revokeObjectURL(url);
              b ? resolve(b) : reject(new Error("图片处理失败"));
            },
            "image/jpeg",
            0.9
          );
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("这个文件不是能识别的图片"));
      };
      img.src = url;
    });
  }
  async function savePrefs(patch) {
    const cur0 = ctx().state.user || {};
    const body = {
      def_company: cur0.def_company || 0,
      def_addr: cur0.def_addr || "",
      def_agent: cur0.def_agent || "",
      ui_font: cur0.ui_font || "normal",
      ui_density: cur0.ui_density || "normal",
      ui_landing: cur0.ui_landing || "",
      ...patch
    };
    const r = await ctx().api("/auth/prefs", { method: "PUT", body });
    ctx().state.user = { ...cur0, ...r };
    set(u, { ...ctx().state.user }, true);
    ctx().applyUi(r);
    return ctx().state.user;
  }
  async function load() {
    set(loading, true);
    try {
      set(u, { ...ctx().state.user || {} }, true);
      set(
        cur,
        get(u).skin === "custom" ? "custom" : get(skins).some((s) => s.key === (get(u).skin || "blue")) ? get(u).skin || "blue" : "blue",
        true
      );
      const t = ctx().themeOf(get(u));
      set(thBrand, t.brand, true);
      set(thBg, t.bg, true);
      set(thFace, t.face, true);
      set(defCompany, String(get(u).def_company || 0), true);
      set(defAgent, String(get(u).def_agent || ""), true);
      set(defAddr, String(get(u).def_addr || ""), true);
      set(landing, String(get(u).ui_landing || ""), true);
      set(stats, await ctx().api("/me/stats").catch(() => null), true);
    } finally {
      set(loading, false);
      $$props.onReady?.();
    }
  }
  onMount(() => {
    load();
  });
  const m = user_derived(() => get(stats) && get(stats).mine || { quote: {}, contract: {}, delivery: {} });
  const follow = user_derived(() => get(stats) && get(stats).follow || { quote_no_contract: 0, contract_no_delivery: 0 });
  const wh = user_derived(() => get(stats) && get(stats).warehouse);
  const f = user_derived(() => get(stats) && get(stats).files || { count: 0, size: 0, biggest: [] });
  function initial() {
    return String(get(u).name || get(u).username || "?").slice(0, 1);
  }
  async function pickAva() {
    get(avaInput)?.click();
  }
  async function onAva(e) {
    const input = e.currentTarget;
    const file = input.files && input.files[0];
    input.value = "";
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      ctx().toast("请选择图片文件", true);
      return;
    }
    set(busyAva, true);
    try {
      const blob = await squareBlob(file);
      const fd = new FormData();
      fd.append("file", blob, "avatar.jpg");
      const r = await ctx().api("/auth/avatar", { method: "POST", body: fd });
      if (ctx().state.user) ctx().state.user.avatar = r.avatar || "";
      ctx().refreshUserBox();
      ctx().toast("头像已更新");
      await load();
    } catch (err) {
      ctx().toast("头像没传上去：" + err.message, true);
    } finally {
      set(busyAva, false);
    }
  }
  async function delAva() {
    try {
      await ctx().api("/auth/avatar", { method: "DELETE" });
      if (ctx().state.user) ctx().state.user.avatar = "";
      ctx().refreshUserBox();
      ctx().toast("已恢复默认头像");
      await load();
    } catch (err) {
      ctx().toast("移除失败：" + err.message, true);
    }
  }
  function openEditMe() {
    set(meName, String(get(u).name || ""), true);
    set(mePhone, String(get(u).phone || ""), true);
    set(editingMe, true);
  }
  async function saveMe() {
    set(savingMe, true);
    try {
      const r = await ctx().api("/auth/profile", {
        method: "PUT",
        body: { name: get(meName).trim(), phone: get(mePhone).trim() }
      });
      ctx().state.user = { ...ctx().state.user, ...r };
      ctx().refreshUserBox();
      set(editingMe, false);
      ctx().toast("资料已保存");
      await load();
    } catch (err) {
      ctx().toast("保存失败：" + err.message, true);
    } finally {
      set(savingMe, false);
    }
  }
  async function saveDocPrefs() {
    set(savingPrefs, true);
    try {
      await savePrefs({
        def_company: Number(get(defCompany)) || 0,
        def_agent: get(defAgent).trim(),
        def_addr: get(defAddr).trim()
      });
      ctx().toast("开单默认值已保存，下次新建单据就会带出");
    } catch (err) {
      ctx().toast("保存失败：" + err.message, true);
    } finally {
      set(savingPrefs, false);
    }
  }
  async function pickSeg(group, val, prev) {
    if (val === prev) return;
    try {
      await savePrefs(group === "font" ? { ui_font: val } : { ui_density: val });
      ctx().toast("已保存，下次登录也按这个来");
    } catch (err) {
      ctx().toast("没保存上：" + err.message, true);
      ctx().applyUi(ctx().state.user || {});
      set(u, { ...ctx().state.user || {} }, true);
    }
  }
  async function changeLanding(e) {
    const v = e.currentTarget.value;
    try {
      await savePrefs({ ui_landing: v });
      const label = ctx().uiLandings.find((l) => l.key === v);
      ctx().toast("登录后默认打开：" + (label ? label.label : ""));
    } catch (err) {
      ctx().toast("没保存上：" + err.message, true);
    }
  }
  async function savePwd() {
    if (get(pwdNew).length < 4) {
      ctx().toast("新密码至少 4 位", true);
      return;
    }
    if (get(pwdNew).length > 64) {
      ctx().toast("新密码不要超过 64 位", true);
      return;
    }
    if (get(pwdNew) !== get(pwdNew2)) {
      ctx().toast("两次输入的新密码不一致", true);
      return;
    }
    try {
      await ctx().api("/auth/password", {
        method: "PUT",
        body: { old_password: get(pwdOld), password: get(pwdNew) }
      });
      set(pwdOld, "");
      set(pwdNew, "");
      set(pwdNew2, "");
      ctx().toast("密码已更新，下次登录用新密码");
    } catch (err) {
      ctx().toast(err.message, true);
    }
  }
  async function pickSkin(skin) {
    const same = skin === get(cur);
    ctx().applySkin(skin);
    if (ctx().state.user) ctx().state.user.skin = skin;
    set(u, { ...ctx().state.user || {} }, true);
    set(cur, skin, true);
    set(thBrand, "");
    set(thBg, "");
    set(thFace, "");
    if (same) return;
    try {
      await ctx().api("/auth/skin", {
        method: "PUT",
        body: { skin, ui_brand: "", ui_bg: "", ui_face: "" }
      });
      const s = get(skins).find((x) => x.key === skin);
      ctx().toast("皮肤已换成" + (s ? s.label : ""));
    } catch (err) {
      ctx().toast("皮肤已在本机生效，但没保存到账号：" + err.message, true);
    }
  }
  function previewTheme() {
    ctx().applyTheme({ brand: get(thBrand), bg: get(thBg), face: get(thFace) }, false);
  }
  async function saveTheme() {
    if (!get(thBrand) && !get(thBg) && !get(thFace)) {
      ctx().toast("先选一个主色、背景色或字体", true);
      return;
    }
    set(savingTheme, true);
    try {
      const r = await ctx().api("/auth/skin", {
        method: "PUT",
        body: {
          skin: "custom",
          ui_brand: get(thBrand),
          ui_bg: get(thBg),
          ui_face: get(thFace)
        }
      });
      ctx().state.user = { ...ctx().state.user || {}, ...r };
      set(u, { ...ctx().state.user }, true);
      set(cur, "custom");
      ctx().applyTheme(ctx().themeOf(get(u)));
      ctx().toast("自定义主题已保存到账号");
    } catch (err) {
      ctx().toast("预览已生效，但没保存到账号：" + err.message, true);
    } finally {
      set(savingTheme, false);
    }
  }
  function resetTheme() {
    pickSkin("blue");
  }
  const fieldCls = "space-y-1.5";
  var div = root_26();
  var node = child(div);
  Page_head(node, { title: "个人中心", desc: "头像、默认值和界面偏好都是你自己的，别人登录看到的是他们自己的设置" });
  var node_1 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在加载…" });
        },
        $$slots: { default: true }
      });
    };
    var alternate_3 = ($$anchor2) => {
      var div_1 = root_23();
      var node_2 = child(div_1);
      Card(node_2, {
        children: ($$anchor3, $$slotProps) => {
          var div_2 = root_4();
          var button = child(div_2);
          var node_3 = child(button);
          {
            var consequent_1 = ($$anchor4) => {
              var img_1 = root();
              template_effect(
                ($0) => {
                  set_attribute(img_1, "src", $0);
                  set_attribute(img_1, "alt", get(u).name || get(u).username || "头像");
                },
                [() => ctx().avatarUrl(get(u).id, get(u).avatar)]
              );
              append($$anchor4, img_1);
            };
            var alternate = ($$anchor4) => {
              var text$1 = text();
              template_effect(($0) => set_text(text$1, $0), [() => initial()]);
              append($$anchor4, text$1);
            };
            if_block(node_3, ($$render) => {
              if (get(u).avatar) $$render(consequent_1);
              else $$render(alternate, -1);
            });
          }
          next(2);
          reset(button);
          var input_1 = sibling(button, 2);
          bind_this(input_1, ($$value) => set(avaInput, $$value), () => get(avaInput));
          var node_4 = sibling(input_1, 4);
          {
            var consequent_2 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "ghost",
                size: "xs",
                class: "mt-1 text-destructive hover:bg-destructive/10 hover:text-destructive",
                onclick: delAva,
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_1 = text("移除头像");
                  append($$anchor5, text_1);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_4, ($$render) => {
              if (get(u).avatar) $$render(consequent_2);
            });
          }
          var node_5 = sibling(node_4, 2);
          {
            var consequent_3 = ($$anchor4) => {
              var p = root_1();
              append($$anchor4, p);
            };
            if_block(node_5, ($$render) => {
              if (get(busyAva)) $$render(consequent_3);
            });
          }
          var div_3 = sibling(node_5, 2);
          var div_4 = child(div_3);
          var text_2 = only_child(div_4, true);
          var div_5 = sibling(div_4, 2);
          var text_3 = only_child(div_5);
          reset(div_3);
          var dl = sibling(div_3, 2);
          each(
            dl,
            21,
            () => [
              ["用户名", get(u).username || "—"],
              ["身份", ctx().roleLabel(get(u).role)],
              ["电话", get(u).phone || "—"]
            ],
            ([k, v]) => k,
            ($$anchor4, $$item) => {
              var $$array = user_derived(() => to_array(get($$item), 2));
              let k = () => get($$array)[0];
              let v = () => get($$array)[1];
              var div_6 = root_2();
              var dt = child(div_6);
              var text_4 = only_child(dt, true);
              var dd = sibling(dt, 2);
              var text_5 = only_child(dd, true);
              reset(div_6);
              template_effect(
                ($0) => {
                  set_text(text_4, k());
                  set_attribute(dd, "title", $0);
                  set_text(text_5, v());
                },
                [() => String(v())]
              );
              append($$anchor4, div_6);
            }
          );
          reset(dl);
          var div_7 = sibling(dl, 2);
          var node_6 = child(div_7);
          Button(node_6, {
            variant: "outline",
            size: "sm",
            onclick: openEditMe,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_6 = text("编辑我的资料");
              append($$anchor4, text_6);
            },
            $$slots: { default: true }
          });
          var node_7 = sibling(node_6, 2);
          {
            var consequent_4 = ($$anchor4) => {
              Button($$anchor4, {
                href: "#/login",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_7 = text("注册账号，保存这些数据");
                  append($$anchor5, text_7);
                },
                $$slots: { default: true }
              });
            };
            var alternate_1 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "ghost",
                size: "sm",
                onclick: () => ctx().logout(),
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_8 = text("退出登录");
                  append($$anchor5, text_8);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_7, ($$render) => {
              if (get(isGuest)) $$render(consequent_4);
              else $$render(alternate_1, -1);
            });
          }
          reset(div_7);
          var node_8 = sibling(div_7, 2);
          {
            var consequent_5 = ($$anchor4) => {
              var p_1 = root_3();
              append($$anchor4, p_1);
            };
            if_block(node_8, ($$render) => {
              if (get(isGuest)) $$render(consequent_5);
            });
          }
          reset(div_2);
          template_effect(
            ($0) => {
              set_attribute(button, "title", get(u).avatar ? "点击更换头像" : "点击上传头像");
              set_text(text_2, get(u).name || get(u).username || "");
              set_text(text_3, `${$0 ?? ""}${get(isGuest) ? " · 临时身份" : ""}`);
            },
            [() => ctx().roleLabel(get(u).role)]
          );
          delegated("click", button, pickAva);
          delegated("change", input_1, onAva);
          append($$anchor3, div_2);
        },
        $$slots: { default: true }
      });
      var div_8 = sibling(node_2, 2);
      var node_9 = child(div_8);
      {
        let $0 = user_derived(() => `${get(stats) ? get(stats).month : ""} · 只算我名下的单，已取消的不计入金额`);
        Card(node_9, {
          title: "我这个月",
          get desc() {
            return get($0);
          },
          children: ($$anchor3, $$slotProps) => {
            var fragment_6 = comment();
            var node_10 = first_child(fragment_6);
            {
              var consequent_8 = ($$anchor4) => {
                var fragment_7 = root_8();
                var div_9 = first_child(fragment_7);
                var node_11 = child(div_9);
                each(
                  node_11,
                  17,
                  () => [
                    [
                      "报价单",
                      `${get(m).quote.count} 张`,
                      get(m).quote.amount ? "¥ " + ctx().fmt(get(m).quote.amount) : "¥ 0"
                    ],
                    [
                      "销售合同",
                      `${get(m).contract.count} 张`,
                      get(m).contract.amount ? "¥ " + ctx().fmt(get(m).contract.amount) : "¥ 0"
                    ],
                    ["送货单", `${get(m).delivery.count} 张`, ""]
                  ],
                  ([k, v, s]) => k,
                  ($$anchor5, $$item) => {
                    var $$array_1 = user_derived(() => to_array(get($$item), 3));
                    let k = () => get($$array_1)[0];
                    let v = () => get($$array_1)[1];
                    let s = () => get($$array_1)[2];
                    var div_10 = root_6();
                    var div_11 = child(div_10);
                    var text_9 = only_child(div_11, true);
                    var div_12 = sibling(div_11, 2);
                    var text_10 = only_child(div_12, true);
                    var node_12 = sibling(div_12, 2);
                    {
                      var consequent_6 = ($$anchor6) => {
                        var div_13 = root_5();
                        var text_11 = only_child(div_13, true);
                        template_effect(() => set_text(text_11, s()));
                        append($$anchor6, div_13);
                      };
                      if_block(node_12, ($$render) => {
                        if (s()) $$render(consequent_6);
                      });
                    }
                    reset(div_10);
                    template_effect(() => {
                      set_text(text_9, k());
                      set_text(text_10, v());
                    });
                    append($$anchor5, div_10);
                  }
                );
                var div_14 = sibling(node_11, 2);
                var div_15 = sibling(child(div_14), 2);
                var text_12 = only_child(div_15);
                reset(div_14);
                reset(div_9);
                var div_16 = sibling(div_9, 2);
                var div_17 = child(div_16);
                var b_1 = sibling(child(div_17), 2);
                var text_13 = only_child(b_1);
                reset(div_17);
                var div_18 = sibling(div_17, 2);
                var b_2 = sibling(child(div_18), 2);
                var text_14 = only_child(b_2);
                reset(div_18);
                var div_19 = sibling(div_18, 2);
                var b_3 = sibling(child(div_19), 2);
                var text_15 = only_child(b_3);
                reset(div_19);
                var node_13 = sibling(div_19, 2);
                {
                  var consequent_7 = ($$anchor5) => {
                    var div_20 = root_7();
                    var b_4 = sibling(child(div_20), 2);
                    var text_16 = only_child(b_4);
                    reset(div_20);
                    template_effect(
                      ($02) => {
                        set_class(b_4, 1, $02);
                        set_text(text_16, `${get(wh).pending ?? ""} / ${get(wh).received ?? ""}`);
                      },
                      [
                        () => clsx(cn("tabular-nums", get(wh).pending ? "text-warning" : "text-foreground"))
                      ]
                    );
                    append($$anchor5, div_20);
                  };
                  if_block(node_13, ($$render) => {
                    if (get(wh)) $$render(consequent_7);
                  });
                }
                reset(div_16);
                template_effect(
                  ($02, $1, $2) => {
                    set_text(text_12, `¥ ${$02 ?? ""}`);
                    set_class(b_1, 1, $1);
                    set_text(text_13, `${get(follow).quote_no_contract ?? ""} 张`);
                    set_class(b_2, 1, $2);
                    set_text(text_14, `${get(follow).contract_no_delivery ?? ""} 张`);
                    set_text(text_15, `${get(stats).customers ?? ""} / ${get(stats).products ?? ""}`);
                  },
                  [
                    () => ctx().fmt(get(stats).contract_total || 0),
                    () => clsx(cn("tabular-nums", get(follow).quote_no_contract ? "text-warning" : "text-foreground")),
                    () => clsx(cn("tabular-nums", get(follow).contract_no_delivery ? "text-warning" : "text-foreground"))
                  ]
                );
                append($$anchor4, fragment_7);
              };
              var alternate_2 = ($$anchor4) => {
                Empty($$anchor4, { title: "统计数据读取失败", desc: "稍后刷新页面再试" });
              };
              if_block(node_10, ($$render) => {
                if (get(stats)) $$render(consequent_8);
                else $$render(alternate_2, -1);
              });
            }
            append($$anchor3, fragment_6);
          },
          $$slots: { default: true }
        });
      }
      var node_14 = sibling(node_9, 2);
      Card(node_14, {
        title: "开单默认值",
        desc: "新建单据时自动带出，省得每张单都重选一遍",
        children: ($$anchor3, $$slotProps) => {
          var fragment_9 = root_11();
          var div_21 = first_child(fragment_9);
          var div_22 = child(div_21);
          set_class(div_22, 1, clsx(fieldCls));
          var node_15 = child(div_22);
          Label(node_15, {
            for: "pf-company",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_17 = text("默认公司抬头");
              append($$anchor4, text_17);
            },
            $$slots: { default: true }
          });
          var node_16 = sibling(node_15, 2);
          Select(node_16, {
            id: "pf-company",
            get value() {
              return get(defCompany);
            },
            set value($$value) {
              set(defCompany, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_10 = root_10();
              var option = first_child(fragment_10);
              option.value = option.__value = "0";
              var node_17 = sibling(option, 2);
              each(node_17, 17, () => get(companies), (c) => c.id, ($$anchor5, c) => {
                var option_1 = root_9();
                var text_18 = only_child(option_1, true);
                var option_1_value = {};
                template_effect(
                  ($0) => {
                    set_text(text_18, get(c).short_name || get(c).name);
                    if (option_1_value !== (option_1_value = $0)) {
                      option_1.value = (option_1.__value = option_1_value) ?? "";
                    }
                  },
                  [() => String(get(c).id)]
                );
                append($$anchor5, option_1);
              });
              append($$anchor4, fragment_10);
            },
            $$slots: { default: true }
          });
          reset(div_22);
          var div_23 = sibling(div_22, 2);
          set_class(div_23, 1, clsx(fieldCls));
          var node_18 = child(div_23);
          Label(node_18, {
            for: "pf-agent",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_19 = text("默认经办人");
              append($$anchor4, text_19);
            },
            $$slots: { default: true }
          });
          var node_19 = sibling(node_18, 2);
          Input(node_19, {
            id: "pf-agent",
            maxlength: "40",
            placeholder: "如 李楠，送货单经办人自动填这个",
            get value() {
              return get(defAgent);
            },
            set value($$value) {
              set(defAgent, $$value, true);
            }
          });
          reset(div_23);
          var div_24 = sibling(div_23, 2);
          var node_20 = child(div_24);
          Label(node_20, {
            for: "pf-addr",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_20 = text("常用收货地址");
              append($$anchor4, text_20);
            },
            $$slots: { default: true }
          });
          var node_21 = sibling(node_20, 2);
          Input(node_21, {
            id: "pf-addr",
            maxlength: "120",
            placeholder: "新建合同时先垫在乙方地址，选了客户档案会自动换成客户自己的",
            get value() {
              return get(defAddr);
            },
            set value($$value) {
              set(defAddr, $$value, true);
            }
          });
          reset(div_24);
          reset(div_21);
          var div_25 = sibling(div_21, 2);
          var node_22 = child(div_25);
          Button(node_22, {
            size: "sm",
            get disabled() {
              return get(savingPrefs);
            },
            onclick: saveDocPrefs,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_21 = text();
              template_effect(() => set_text(text_21, get(savingPrefs) ? "保存中…" : "保存默认值"));
              append($$anchor4, text_21);
            },
            $$slots: { default: true }
          });
          next(2);
          reset(div_25);
          template_effect(($0) => set_class(div_24, 1, $0), [() => clsx(cn(fieldCls, "sm:col-span-2"))]);
          append($$anchor3, fragment_9);
        },
        $$slots: { default: true }
      });
      var node_23 = sibling(node_14, 2);
      Card(node_23, {
        title: "界面偏好",
        desc: "改完立即生效，存在账号里，换电脑也是这套",
        children: ($$anchor3, $$slotProps) => {
          var div_26 = root_13();
          var div_27 = child(div_26);
          var node_24 = sibling(child(div_27), 2);
          {
            let $0 = user_derived(() => get(u).ui_font || "normal");
            let $1 = user_derived(() => ctx().uiFonts.map((it) => ({ value: it.key, label: it.label })));
            Segmented(node_24, {
              size: "sm",
              get value() {
                return get($0);
              },
              get options() {
                return get($1);
              },
              onchange: (v) => pickSeg("font", v, get(u).ui_font || "normal")
            });
          }
          reset(div_27);
          var div_28 = sibling(div_27, 2);
          var node_25 = sibling(child(div_28), 2);
          {
            let $0 = user_derived(() => get(u).ui_density || "normal");
            let $1 = user_derived(() => ctx().uiDensities.map((it) => ({ value: it.key, label: it.label })));
            Segmented(node_25, {
              size: "sm",
              get value() {
                return get($0);
              },
              get options() {
                return get($1);
              },
              onchange: (v) => pickSeg("density", v, get(u).ui_density || "normal")
            });
          }
          reset(div_28);
          var node_26 = sibling(div_28, 2);
          {
            var consequent_9 = ($$anchor4) => {
              var div_29 = root_12();
              var node_27 = sibling(child(div_29), 2);
              Select(node_27, {
                class: "w-[220px]",
                onchange: changeLanding,
                get value() {
                  return get(landing);
                },
                set value($$value) {
                  set(landing, $$value, true);
                },
                children: ($$anchor5, $$slotProps2) => {
                  var fragment_12 = comment();
                  var node_28 = first_child(fragment_12);
                  each(node_28, 17, () => ctx().uiLandings, (l) => l.key, ($$anchor6, l) => {
                    var option_2 = root_9();
                    var text_22 = only_child(option_2, true);
                    var option_2_value = {};
                    template_effect(() => {
                      set_text(text_22, get(l).label);
                      if (option_2_value !== (option_2_value = get(l).key)) {
                        option_2.value = (option_2.__value = option_2_value) ?? "";
                      }
                    });
                    append($$anchor6, option_2);
                  });
                  append($$anchor5, fragment_12);
                },
                $$slots: { default: true }
              });
              reset(div_29);
              append($$anchor4, div_29);
            };
            if_block(node_26, ($$render) => {
              if (!get(isWarehouse)) $$render(consequent_9);
            });
          }
          reset(div_26);
          append($$anchor3, div_26);
        },
        $$slots: { default: true }
      });
      var node_29 = sibling(node_23, 2);
      {
        var consequent_10 = ($$anchor3) => {
          Card($$anchor3, {
            title: "登录密码",
            desc: "改完下次登录就用新密码；还没设过密码的账号原密码留空即可",
            children: ($$anchor4, $$slotProps) => {
              var fragment_14 = root_14();
              var div_30 = first_child(fragment_14);
              var div_31 = child(div_30);
              set_class(div_31, 1, clsx(fieldCls));
              var node_30 = child(div_31);
              Label(node_30, {
                for: "pw-old",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_23 = text("原密码（没设过可留空）");
                  append($$anchor5, text_23);
                },
                $$slots: { default: true }
              });
              var node_31 = sibling(node_30, 2);
              Input(node_31, {
                id: "pw-old",
                type: "password",
                maxlength: "64",
                autocomplete: "current-password",
                get value() {
                  return get(pwdOld);
                },
                set value($$value) {
                  set(pwdOld, $$value, true);
                }
              });
              reset(div_31);
              var div_32 = sibling(div_31, 2);
              set_class(div_32, 1, clsx(fieldCls));
              var node_32 = child(div_32);
              Label(node_32, {
                for: "pw-new",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_24 = text("新密码");
                  append($$anchor5, text_24);
                },
                $$slots: { default: true }
              });
              var node_33 = sibling(node_32, 2);
              Input(node_33, {
                id: "pw-new",
                type: "password",
                maxlength: "64",
                autocomplete: "new-password",
                placeholder: "至少 4 位",
                get value() {
                  return get(pwdNew);
                },
                set value($$value) {
                  set(pwdNew, $$value, true);
                }
              });
              reset(div_32);
              var div_33 = sibling(div_32, 2);
              set_class(div_33, 1, clsx(fieldCls));
              var node_34 = child(div_33);
              Label(node_34, {
                for: "pw-new2",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_25 = text("确认新密码");
                  append($$anchor5, text_25);
                },
                $$slots: { default: true }
              });
              var node_35 = sibling(node_34, 2);
              Input(node_35, {
                id: "pw-new2",
                type: "password",
                maxlength: "64",
                autocomplete: "new-password",
                placeholder: "再输一遍新密码",
                get value() {
                  return get(pwdNew2);
                },
                set value($$value) {
                  set(pwdNew2, $$value, true);
                }
              });
              reset(div_33);
              reset(div_30);
              var node_36 = sibling(div_30, 2);
              Button(node_36, {
                size: "sm",
                class: "mt-3",
                onclick: savePwd,
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_26 = text("保存密码");
                  append($$anchor5, text_26);
                },
                $$slots: { default: true }
              });
              append($$anchor4, fragment_14);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_29, ($$render) => {
          if (get(needPwd)) $$render(consequent_10);
        });
      }
      var node_37 = sibling(node_29, 2);
      {
        let $0 = user_derived(() => `${get(f).count} 个文件 · 共 ${fmtSize(get(f).size)}`);
        Card(node_37, {
          title: "我的文件",
          get desc() {
            return get($0);
          },
          children: ($$anchor3, $$slotProps) => {
            var fragment_15 = root_17();
            var div_34 = first_child(fragment_15);
            each(
              div_34,
              21,
              () => get(f).biggest || [],
              index,
              ($$anchor4, x) => {
                var div_35 = root_15();
                var span = child(div_35);
                var text_27 = only_child(span, true);
                var b_5 = sibling(span, 2);
                var text_28 = only_child(b_5, true);
                reset(div_35);
                template_effect(
                  ($02) => {
                    set_attribute(span, "title", get(x).name);
                    set_text(text_27, get(x).name);
                    set_text(text_28, $02);
                  },
                  [() => fmtSize(get(x).size)]
                );
                append($$anchor4, div_35);
              },
              ($$anchor4) => {
                var div_36 = root_16();
                append($$anchor4, div_36);
              }
            );
            reset(div_34);
            var div_37 = sibling(div_34, 2);
            var node_38 = child(div_37);
            Button(node_38, {
              variant: "outline",
              size: "sm",
              href: "#/files",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_29 = text("去文件库");
                append($$anchor4, text_29);
              },
              $$slots: { default: true }
            });
            next(2);
            reset(div_37);
            append($$anchor3, fragment_15);
          },
          $$slots: { default: true }
        });
      }
      var node_39 = sibling(node_37, 2);
      Card(node_39, {
        title: "皮肤配色",
        desc: "点一下立即换色，已保存到账号，换电脑登录还是这套颜色",
        children: ($$anchor3, $$slotProps) => {
          var fragment_16 = root_22();
          var div_38 = first_child(fragment_16);
          each(div_38, 21, () => get(skins), (s) => s.key, ($$anchor4, s) => {
            var button_1 = root_19();
            var span_1 = child(button_1);
            var i_1 = child(span_1);
            var i_2 = sibling(i_1, 2);
            var i_3 = sibling(i_2, 2);
            reset(span_1);
            var b_6 = sibling(span_1, 2);
            var text_30 = only_child(b_6, true);
            var em = sibling(b_6, 2);
            var text_31 = only_child(em, true);
            var node_40 = sibling(em, 2);
            {
              var consequent_11 = ($$anchor5) => {
                var span_2 = root_18();
                append($$anchor5, span_2);
              };
              if_block(node_40, ($$render) => {
                if (get(s).key === get(cur)) $$render(consequent_11);
              });
            }
            reset(button_1);
            template_effect(
              ($0) => {
                set_class(button_1, 1, $0);
                set_style(i_1, `background:${get(s).dot ?? ""}`);
                set_style(i_2, `background:${get(s).dot ?? ""}`);
                set_style(i_3, `background:${get(s).dot ?? ""}`);
                set_text(text_30, get(s).label);
                set_text(text_31, get(s).desc);
              },
              [
                () => clsx(cn("relative rounded-lg border px-3 py-2.5 text-left transition-all", get(s).key === get(cur) ? "border-primary bg-primary/6 shadow-[0_0_0_1px_var(--primary)]" : "border-border bg-card hover:border-ring/50 hover:bg-muted/40"))
              ]
            );
            delegated("click", button_1, () => pickSkin(get(s).key));
            append($$anchor4, button_1);
          });
          reset(div_38);
          var div_39 = sibling(div_38, 2);
          var div_40 = child(div_39);
          var node_41 = sibling(child(div_40), 4);
          {
            var consequent_12 = ($$anchor4) => {
              var span_3 = root_20();
              append($$anchor4, span_3);
            };
            if_block(node_41, ($$render) => {
              if (get(cur) === "custom") $$render(consequent_12);
            });
          }
          reset(div_40);
          var div_41 = sibling(div_40, 2);
          var node_42 = sibling(child(div_41), 2);
          each(
            node_42,
            16,
            () => [
              "#1e4b8f",
              "#15694a",
              "#59309b",
              "#9d2357",
              "#b26a00",
              "#0f766e",
              "#334155"
            ],
            (c) => c,
            ($$anchor4, c) => {
              var button_2 = root_21();
              template_effect(
                ($0) => {
                  set_class(button_2, 1, $0);
                  set_style(button_2, `background:${c ?? ""}`);
                  set_attribute(button_2, "title", c);
                  set_attribute(button_2, "aria-label", "主色 " + c);
                },
                [
                  () => clsx(cn("size-5 rounded-full border transition-transform hover:scale-110", get(thBrand) === c ? "ring-2 ring-offset-1 ring-ring" : "border-black/10"))
                ]
              );
              delegated("click", button_2, () => {
                set(thBrand, c, true);
                previewTheme();
              });
              append($$anchor4, button_2);
            }
          );
          reset(div_41);
          var div_42 = sibling(div_41, 2);
          var div_43 = child(div_42);
          var node_43 = child(div_43);
          Label(node_43, {
            for: "th-brand",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_32 = text("主色");
              append($$anchor4, text_32);
            },
            $$slots: { default: true }
          });
          var div_44 = sibling(node_43, 2);
          var input_2 = child(div_44);
          remove_input_defaults(input_2);
          var span_4 = sibling(input_2, 2);
          var text_33 = only_child(span_4, true);
          reset(div_44);
          reset(div_43);
          var div_45 = sibling(div_43, 2);
          var node_44 = child(div_45);
          Label(node_44, {
            for: "th-bg",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_34 = text("界面背景");
              append($$anchor4, text_34);
            },
            $$slots: { default: true }
          });
          var div_46 = sibling(node_44, 2);
          var input_3 = child(div_46);
          remove_input_defaults(input_3);
          var button_3 = sibling(input_3, 2);
          reset(div_46);
          reset(div_45);
          var div_47 = sibling(div_45, 2);
          var node_45 = child(div_47);
          Label(node_45, {
            for: "th-face",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_35 = text("字体");
              append($$anchor4, text_35);
            },
            $$slots: { default: true }
          });
          var node_46 = sibling(node_45, 2);
          Select(node_46, {
            id: "th-face",
            class: "w-full",
            get value() {
              return get(thFace);
            },
            onchange: (e) => {
              set(thFace, e.currentTarget.value, true);
              previewTheme();
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_17 = comment();
              var node_47 = first_child(fragment_17);
              each(node_47, 17, () => ctx().themeFaces, (face) => face.key, ($$anchor5, face) => {
                var option_3 = root_9();
                var text_36 = only_child(option_3, true);
                var option_3_value = {};
                template_effect(() => {
                  set_text(text_36, get(face).label);
                  if (option_3_value !== (option_3_value = get(face).key)) {
                    option_3.value = (option_3.__value = option_3_value) ?? "";
                  }
                });
                append($$anchor5, option_3);
              });
              append($$anchor4, fragment_17);
            },
            $$slots: { default: true }
          });
          reset(div_47);
          reset(div_42);
          var div_48 = sibling(div_42, 2);
          var node_48 = child(div_48);
          Button(node_48, {
            size: "sm",
            get disabled() {
              return get(savingTheme);
            },
            onclick: saveTheme,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_37 = text();
              template_effect(() => set_text(text_37, get(savingTheme) ? "保存中…" : "保存主题"));
              append($$anchor4, text_37);
            },
            $$slots: { default: true }
          });
          var node_49 = sibling(node_48, 2);
          Button(node_49, {
            variant: "ghost",
            size: "sm",
            onclick: resetTheme,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_38 = text("恢复默认蓝");
              append($$anchor4, text_38);
            },
            $$slots: { default: true }
          });
          next(2);
          reset(div_48);
          reset(div_39);
          template_effect(() => {
            set_value(input_2, get(thBrand) || "#1e4b8f");
            set_text(text_33, get(thBrand) || "跟皮肤预设");
            set_value(input_3, get(thBg) || "#f4f6fa");
          });
          delegated("input", input_2, (e) => {
            set(thBrand, e.currentTarget.value, true);
            previewTheme();
          });
          delegated("input", input_3, (e) => {
            set(thBg, e.currentTarget.value, true);
            previewTheme();
          });
          delegated("click", button_3, () => {
            set(thBg, "");
            previewTheme();
          });
          append($$anchor3, fragment_16);
        },
        $$slots: { default: true }
      });
      reset(div_8);
      reset(div_1);
      append($$anchor2, div_1);
    };
    if_block(node_1, ($$render) => {
      if (get(loading) && !get(stats)) $$render(consequent);
      else $$render(alternate_3, -1);
    });
  }
  var node_50 = sibling(node_1, 2);
  {
    var consequent_13 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_20 = root_24();
          var node_51 = first_child(fragment_20);
          Button(node_51, {
            variant: "outline",
            onclick: () => set(editingMe, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_39 = text("取消");
              append($$anchor4, text_39);
            },
            $$slots: { default: true }
          });
          var node_52 = sibling(node_51, 2);
          Button(node_52, {
            get disabled() {
              return get(savingMe);
            },
            onclick: saveMe,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_40 = text();
              template_effect(() => set_text(text_40, get(savingMe) ? "保存中…" : "保存"));
              append($$anchor4, text_40);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_20);
        };
        Dialog($$anchor2, {
          title: "编辑我的资料",
          onclose: () => set(editingMe, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_49 = root_25();
            var div_50 = child(div_49);
            set_class(div_50, 1, clsx(fieldCls));
            var node_53 = child(div_50);
            Label(node_53, {
              for: "me-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_41 = text("显示名称");
                append($$anchor4, text_41);
              },
              $$slots: { default: true }
            });
            var node_54 = sibling(node_53, 2);
            Input(node_54, {
              id: "me-name",
              maxlength: "40",
              placeholder: "留空就显示用户名",
              get value() {
                return get(meName);
              },
              set value($$value) {
                set(meName, $$value, true);
              }
            });
            reset(div_50);
            var div_51 = sibling(div_50, 2);
            set_class(div_51, 1, clsx(fieldCls));
            var node_55 = child(div_51);
            Label(node_55, {
              for: "me-phone",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_42 = text("电话");
                append($$anchor4, text_42);
              },
              $$slots: { default: true }
            });
            var node_56 = sibling(node_55, 2);
            Input(node_56, {
              id: "me-phone",
              maxlength: "60",
              placeholder: "方便同事联系，也是开单默认联系电话",
              get value() {
                return get(mePhone);
              },
              set value($$value) {
                set(mePhone, $$value, true);
              }
            });
            reset(div_51);
            var p_2 = sibling(div_51, 2);
            var text_43 = only_child(p_2);
            reset(div_49);
            template_effect(() => set_text(text_43, `用户名（${(get(u).username || "") ?? ""}）是登录标识，不能在这里改。`));
            append($$anchor3, div_49);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_50, ($$render) => {
      if (get(editingMe)) $$render(consequent_13);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click", "change", "input"]);
export {
  Profile as default
};
