/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set, e as each, g as index, t as text } from "./disclose-version.js";
import { l as component_context, a as user_effect, u as untrack, f as first_child, p as pop, b as push, s as sibling, g as get, d as delegate, c as user_derived, e as child, t as template_effect, h as set_text, o as only_child, i as delegated } from "./mount.js";
import { s as set_attribute } from "./attributes.js";
import { s as set_class } from "./class.js";
import { s as set_style } from "./style.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value } from "./select.js";
import { b as bind_this } from "./this.js";
import { p as prop } from "./props.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
function lifecycle_outside_component(name) {
  {
    throw new Error(`https://svelte.dev/e/lifecycle_outside_component`);
  }
}
function onMount(fn) {
  if (component_context === null) {
    lifecycle_outside_component();
  }
  {
    user_effect(() => {
      const cleanup = untrack(fn);
      if (typeof cleanup === "function") return (
        /** @type {() => void} */
        cleanup
      );
    });
  }
}
var root = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载…</div></div>`);
var root_1 = from_html(`<img/>`);
var root_2 = from_html(`<button type="button" class="ava-del">移除头像</button>`);
var root_3 = from_html(`<div class="tiny" style="margin-top:6px">正在上传…</div>`);
var root_4 = from_html(`<a class="btn primary" href="#/login">注册账号，保存这些数据</a>`);
var root_5 = from_html(`<button type="button" class="btn sm">退出登录</button>`);
var root_6 = from_html(`<div class="profile-tip">你现在是游客身份，数据只跟这台浏览器绑定；注册后头像、皮肤和这些设置都会跟账号走。</div>`);
var root_7 = from_html(`<div><span>仓库待接收 / 处理中</span><b> </b></div>`);
var root_8 = from_html(`<div class="me-kpis"><div class="me-kpi"><span>报价单</span><b> <i>张</i></b><em> </em></div> <div class="me-kpi"><span>销售合同</span><b> <i>张</i></b><em> </em></div> <div class="me-kpi"><span>送货单</span><b> <i>张</i></b><em></em></div> <div class="me-kpi"><span>合同累计</span><b class="big"> </b></div></div> <div class="me-rows"><div><span>报价还没转合同</span><b> </b></div> <div><span>合同还没送货</span><b> </b></div> <div><span>我的客户 / 货品</span><b> </b></div> <!></div>`, 1);
var root_9 = from_html(`<div class="empty"><b>统计数据读取失败</b>稍后刷新页面再试</div>`);
var root_10 = from_html(`<option> </option>`);
var root_11 = from_html(`<button type="button"> </button>`);
var root_12 = from_html(`<div class="ds-row"><span>登录后</span> <select class="input ds-select"></select></div>`);
var root_13 = from_html(`<div class="card"><h3>登录密码</h3> <div class="card-sub">改完下次登录就用新密码</div> <div class="field"><label>原密码</label><input class="input" type="password" autocomplete="current-password"/></div> <div class="field"><label>新密码</label><input class="input" type="password" autocomplete="new-password" placeholder="至少 4 位"/></div> <button class="btn sm primary">保存密码</button></div>`);
var root_14 = from_html(`<div class="me-file"><span class="nm"> </span><b> </b></div>`);
var root_15 = from_html(`<div class="me-file empty-line">还没有上传过文件</div>`);
var root_16 = from_html(`<button type="button"><span class="skin-swatch"><i></i><i></i><i></i></span> <b> </b> <em> </em> <span class="skin-check">已使用</span></button>`);
var root_17 = from_html(`<div class="profile-grid"><div class="card profile-card"><button type="button"><!> <span class="ava-mask">换头像</span></button> <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden=""/> <div class="ava-hint">点图片换头像 · 支持 JPG / PNG / WebP / GIF，自动裁成 512×512 方图</div> <!> <!> <div class="profile-who"><b> </b> <span> </span></div> <div class="profile-kv"><div><span>用户名</span><b> </b></div> <div><span>身份</span><b> </b></div> <div><span>电话</span><b> </b></div></div> <div class="profile-acts"><button type="button" class="btn sm">编辑我的资料</button> <!></div> <!></div> <div class="me-right"><div class="card me-wide"><h3>我这个月</h3> <div class="card-sub"> </div> <!></div> <div class="card me-wide"><h3>开单默认值</h3> <div class="card-sub">新建单据时自动带出，省得每张单都重选一遍</div> <div class="grid2"><div class="field"><label>默认公司抬头</label> <select class="input"><option>不指定（用第一个公司抬头）</option><!></select></div> <div class="field"><label>默认经办人</label> <input class="input" maxlength="40" placeholder="如 李楠，送货单经办人自动填这个"/></div> <div class="field span2"><label>常用收货地址</label> <input class="input" maxlength="120" placeholder="新建合同时先垫在乙方地址，选了客户档案会自动换成客户自己的"/></div></div> <div class="me-actions"><button class="btn primary sm">保存默认值</button> <span class="tiny">条款模板在开单页的条款面板里设默认，新建时自动套用</span></div></div> <div class="card"><h3>界面偏好</h3> <div class="card-sub">改完立即生效，存在账号里，换电脑也是这套</div> <div class="ds-row"><span>字号</span> <div class="seg"></div></div> <div class="ds-row"><span>表格</span> <div class="seg"></div></div> <!></div> <!> <div class="card"><h3>我的文件</h3> <div class="card-sub"> </div> <div class="me-files"></div> <div class="me-actions"><a class="btn sm" href="#/files">去文件库</a><span class="tiny">删除入口在文件库里</span></div></div> <div class="card me-wide"><h3>皮肤配色</h3> <div class="card-sub">点一下立即换色，已保存到账号，换电脑登录还是这套颜色</div> <div class="skin-grid"></div></div></div></div>`);
var root_18 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存</button>`, 1);
var root_19 = from_html(`<div class="field"><label>显示名称</label> <input class="input" maxlength="40" placeholder="留空就显示用户名"/></div> <div class="field" style="margin-top:10px"><label>电话</label> <input class="input" maxlength="60" placeholder="方便同事联系，也是开单默认联系电话"/></div> <div class="tiny" style="margin-top:10px"> </div>`, 1);
var root_20 = from_html(`<!> <!> <!>`, 1);
function Profile($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  let u = state(proxy({ ...ctx().state.user || {} }));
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
      set(cur, get(skins).some((s) => s.key === (get(u).skin || "blue")) ? get(u).skin || "blue" : "blue", true);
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
    try {
      await ctx().api("/auth/password", {
        method: "PUT",
        body: { old_password: get(pwdOld), password: get(pwdNew) }
      });
      set(pwdOld, "");
      set(pwdNew, "");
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
    if (same) return;
    try {
      await ctx().api("/auth/skin", { method: "PUT", body: { skin } });
      const s = get(skins).find((x) => x.key === skin);
      ctx().toast("皮肤已换成" + (s ? s.label : ""));
    } catch (err) {
      ctx().toast("皮肤已在本机生效，但没保存到账号：" + err.message, true);
    }
  }
  var fragment = root_20();
  var node = first_child(fragment);
  PageHead(node, { title: "个人中心", desc: "头像、默认值和界面偏好都是你自己的，别人登录看到的是他们自己的设置" });
  var node_1 = sibling(node, 2);
  {
    var consequent = ($$anchor2) => {
      var div = root();
      append($$anchor2, div);
    };
    var alternate_3 = ($$anchor2) => {
      var div_1 = root_17();
      var div_2 = child(div_1);
      var button = child(div_2);
      let classes;
      var node_2 = child(button);
      {
        var consequent_1 = ($$anchor3) => {
          var img_1 = root_1();
          template_effect(
            ($0) => {
              set_attribute(img_1, "src", $0);
              set_attribute(img_1, "alt", get(u).name || get(u).username || "头像");
            },
            [() => ctx().avatarUrl(get(u).id, get(u).avatar)]
          );
          append($$anchor3, img_1);
        };
        var alternate = ($$anchor3) => {
          var text$1 = text();
          template_effect(($0) => set_text(text$1, $0), [() => initial()]);
          append($$anchor3, text$1);
        };
        if_block(node_2, ($$render) => {
          if (get(u).avatar) $$render(consequent_1);
          else $$render(alternate, -1);
        });
      }
      var input_1 = sibling(button, 2);
      bind_this(input_1, ($$value) => set(avaInput, $$value), () => get(avaInput));
      var node_3 = sibling(input_1, 4);
      {
        var consequent_2 = ($$anchor3) => {
          var button_1 = root_2();
          delegated("click", button_1, delAva);
          append($$anchor3, button_1);
        };
        if_block(node_3, ($$render) => {
          if (get(u).avatar) $$render(consequent_2);
        });
      }
      var node_4 = sibling(node_3, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_3 = root_3();
          append($$anchor3, div_3);
        };
        if_block(node_4, ($$render) => {
          if (get(busyAva)) $$render(consequent_3);
        });
      }
      var div_4 = sibling(node_4, 2);
      var b_1 = child(div_4);
      var text_1 = only_child(b_1, true);
      var span = sibling(b_1, 2);
      var text_2 = only_child(span);
      var div_5 = sibling(div_4, 2);
      var div_6 = child(div_5);
      var b_2 = sibling(child(div_6));
      var text_3 = only_child(b_2, true);
      var div_7 = sibling(div_6, 2);
      var b_3 = sibling(child(div_7));
      var text_4 = only_child(b_3, true);
      var div_8 = sibling(div_7, 2);
      var b_4 = sibling(child(div_8));
      var text_5 = only_child(b_4, true);
      var div_9 = sibling(div_5, 2);
      var button_2 = child(div_9);
      var node_5 = sibling(button_2, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var a = root_4();
          append($$anchor3, a);
        };
        var alternate_1 = ($$anchor3) => {
          var button_3 = root_5();
          delegated("click", button_3, () => ctx().logout());
          append($$anchor3, button_3);
        };
        if_block(node_5, ($$render) => {
          if (get(isGuest)) $$render(consequent_4);
          else $$render(alternate_1, -1);
        });
      }
      var node_6 = sibling(div_9, 2);
      {
        var consequent_5 = ($$anchor3) => {
          var div_10 = root_6();
          append($$anchor3, div_10);
        };
        if_block(node_6, ($$render) => {
          if (get(isGuest)) $$render(consequent_5);
        });
      }
      var div_11 = sibling(div_2, 2);
      var div_12 = child(div_11);
      var div_13 = sibling(child(div_12), 2);
      var text_6 = only_child(div_13);
      var node_7 = sibling(div_13, 2);
      {
        var consequent_7 = ($$anchor3) => {
          var fragment_2 = root_8();
          var div_14 = first_child(fragment_2);
          var div_15 = child(div_14);
          var b_5 = sibling(child(div_15));
          var text_7 = child(b_5);
          var em = sibling(b_5);
          var text_8 = only_child(em, true);
          var div_16 = sibling(div_15, 2);
          var b_6 = sibling(child(div_16));
          var text_9 = child(b_6);
          var em_1 = sibling(b_6);
          var text_10 = only_child(em_1, true);
          var div_17 = sibling(div_16, 2);
          var b_7 = sibling(child(div_17));
          var text_11 = child(b_7);
          var div_18 = sibling(div_17, 2);
          var b_8 = sibling(child(div_18));
          var text_12 = only_child(b_8);
          var div_19 = sibling(div_14, 2);
          var div_20 = child(div_19);
          var b_9 = sibling(child(div_20));
          let classes_1;
          var text_13 = only_child(b_9);
          var div_21 = sibling(div_20, 2);
          var b_10 = sibling(child(div_21));
          let classes_2;
          var text_14 = only_child(b_10);
          var div_22 = sibling(div_21, 2);
          var b_11 = sibling(child(div_22));
          var text_15 = only_child(b_11);
          var node_8 = sibling(div_22, 2);
          {
            var consequent_6 = ($$anchor4) => {
              var div_23 = root_7();
              var b_12 = sibling(child(div_23));
              let classes_3;
              var text_16 = only_child(b_12);
              template_effect(() => {
                classes_3 = set_class(b_12, 1, "", null, classes_3, { warn: !!get(wh).pending });
                set_text(text_16, `${get(wh).pending ?? ""} / ${get(wh).received ?? ""}`);
              });
              append($$anchor4, div_23);
            };
            if_block(node_8, ($$render) => {
              if (get(wh)) $$render(consequent_6);
            });
          }
          template_effect(
            ($0, $1, $2) => {
              set_text(text_7, get(m).quote.count);
              set_text(text_8, $0);
              set_text(text_9, get(m).contract.count);
              set_text(text_10, $1);
              set_text(text_11, get(m).delivery.count);
              set_text(text_12, `¥ ${$2 ?? ""}`);
              classes_1 = set_class(b_9, 1, "", null, classes_1, { warn: !!get(follow).quote_no_contract });
              set_text(text_13, `${get(follow).quote_no_contract ?? ""} 张`);
              classes_2 = set_class(b_10, 1, "", null, classes_2, { warn: !!get(follow).contract_no_delivery });
              set_text(text_14, `${get(follow).contract_no_delivery ?? ""} 张`);
              set_text(text_15, `${get(stats).customers ?? ""} / ${get(stats).products ?? ""}`);
            },
            [
              () => get(m).quote.amount ? "¥ " + ctx().fmt(get(m).quote.amount) : "¥ 0",
              () => get(m).contract.amount ? "¥ " + ctx().fmt(get(m).contract.amount) : "¥ 0",
              () => ctx().fmt(get(stats).contract_total || 0)
            ]
          );
          append($$anchor3, fragment_2);
        };
        var alternate_2 = ($$anchor3) => {
          var div_24 = root_9();
          append($$anchor3, div_24);
        };
        if_block(node_7, ($$render) => {
          if (get(stats)) $$render(consequent_7);
          else $$render(alternate_2, -1);
        });
      }
      var div_25 = sibling(div_12, 2);
      var div_26 = sibling(child(div_25), 4);
      var div_27 = child(div_26);
      var select = sibling(child(div_27), 2);
      var option = child(select);
      option.value = option.__value = "0";
      var node_9 = sibling(option);
      each(node_9, 17, () => get(companies), (c) => c.id, ($$anchor3, c) => {
        var option_1 = root_10();
        var text_17 = only_child(option_1, true);
        var option_1_value = {};
        template_effect(
          ($0) => {
            set_text(text_17, get(c).short_name || get(c).name);
            if (option_1_value !== (option_1_value = $0)) {
              option_1.value = (option_1.__value = option_1_value) ?? "";
            }
          },
          [() => String(get(c).id)]
        );
        append($$anchor3, option_1);
      });
      init_select(select);
      var div_28 = sibling(div_27, 2);
      var input_2 = sibling(child(div_28), 2);
      var div_29 = sibling(div_28, 2);
      var input_3 = sibling(child(div_29), 2);
      var div_30 = sibling(div_26, 2);
      var button_4 = child(div_30);
      var div_31 = sibling(div_25, 2);
      var div_32 = sibling(child(div_31), 4);
      var div_33 = sibling(child(div_32), 2);
      each(div_33, 21, () => ctx().uiFonts, (it) => it.key, ($$anchor3, it) => {
        var button_5 = root_11();
        let classes_4;
        var text_18 = only_child(button_5, true);
        template_effect(() => {
          classes_4 = set_class(button_5, 1, "seg-btn", null, classes_4, { on: get(it).key === (get(u).ui_font || "normal") });
          set_attribute(button_5, "title", get(it).desc);
          set_text(text_18, get(it).label);
        });
        delegated("click", button_5, () => pickSeg("font", get(it).key, get(u).ui_font || "normal"));
        append($$anchor3, button_5);
      });
      var div_34 = sibling(div_32, 2);
      var div_35 = sibling(child(div_34), 2);
      each(div_35, 21, () => ctx().uiDensities, (it) => it.key, ($$anchor3, it) => {
        var button_6 = root_11();
        let classes_5;
        var text_19 = only_child(button_6, true);
        template_effect(() => {
          classes_5 = set_class(button_6, 1, "seg-btn", null, classes_5, { on: get(it).key === (get(u).ui_density || "normal") });
          set_attribute(button_6, "title", get(it).desc);
          set_text(text_19, get(it).label);
        });
        delegated("click", button_6, () => pickSeg("density", get(it).key, get(u).ui_density || "normal"));
        append($$anchor3, button_6);
      });
      var node_10 = sibling(div_34, 2);
      {
        var consequent_8 = ($$anchor3) => {
          var div_36 = root_12();
          var select_1 = sibling(child(div_36), 2);
          each(select_1, 21, () => ctx().uiLandings, (l) => l.key, ($$anchor4, l) => {
            var option_2 = root_10();
            var text_20 = only_child(option_2, true);
            var option_2_value = {};
            template_effect(() => {
              set_text(text_20, get(l).label);
              if (option_2_value !== (option_2_value = get(l).key)) {
                option_2.value = (option_2.__value = option_2_value) ?? "";
              }
            });
            append($$anchor4, option_2);
          });
          init_select(select_1);
          delegated("change", select_1, changeLanding);
          bind_select_value(select_1, () => get(landing), ($$value) => set(landing, $$value));
          append($$anchor3, div_36);
        };
        if_block(node_10, ($$render) => {
          if (!get(isWarehouse)) $$render(consequent_8);
        });
      }
      var node_11 = sibling(div_31, 2);
      {
        var consequent_9 = ($$anchor3) => {
          var div_37 = root_13();
          var div_38 = sibling(child(div_37), 4);
          var input_4 = sibling(child(div_38));
          var div_39 = sibling(div_38, 2);
          var input_5 = sibling(child(div_39));
          var button_7 = sibling(div_39, 2);
          bind_value(input_4, () => get(pwdOld), ($$value) => set(pwdOld, $$value));
          bind_value(input_5, () => get(pwdNew), ($$value) => set(pwdNew, $$value));
          delegated("click", button_7, savePwd);
          append($$anchor3, div_37);
        };
        if_block(node_11, ($$render) => {
          if (get(needPwd)) $$render(consequent_9);
        });
      }
      var div_40 = sibling(node_11, 2);
      var div_41 = sibling(child(div_40), 2);
      var text_21 = only_child(div_41);
      var div_42 = sibling(div_41, 2);
      each(
        div_42,
        21,
        () => get(f).biggest || [],
        index,
        ($$anchor3, x) => {
          var div_43 = root_14();
          var span_1 = child(div_43);
          var text_22 = only_child(span_1, true);
          var b_13 = sibling(span_1);
          var text_23 = only_child(b_13, true);
          template_effect(
            ($0) => {
              set_attribute(span_1, "title", get(x).name);
              set_text(text_22, get(x).name);
              set_text(text_23, $0);
            },
            [() => fmtSize(get(x).size)]
          );
          append($$anchor3, div_43);
        },
        ($$anchor3) => {
          var div_44 = root_15();
          append($$anchor3, div_44);
        }
      );
      var div_45 = sibling(div_40, 2);
      var div_46 = sibling(child(div_45), 4);
      each(div_46, 21, () => get(skins), (s) => s.key, ($$anchor3, s) => {
        var button_8 = root_16();
        let classes_6;
        var b_14 = sibling(child(button_8), 2);
        var text_24 = only_child(b_14, true);
        var em_2 = sibling(b_14, 2);
        var text_25 = only_child(em_2, true);
        template_effect(() => {
          classes_6 = set_class(button_8, 1, "skin-card", null, classes_6, { on: get(s).key === get(cur) });
          set_style(button_8, `--dot:${get(s).dot ?? ""}`);
          set_text(text_24, get(s).label);
          set_text(text_25, get(s).desc);
        });
        delegated("click", button_8, () => pickSkin(get(s).key));
        append($$anchor3, button_8);
      });
      template_effect(
        ($0, $1, $2) => {
          classes = set_class(button, 1, "profile-ava", null, classes, { "has-img": !!get(u).avatar });
          set_attribute(button, "title", get(u).avatar ? "点击更换头像" : "点击上传头像");
          set_text(text_1, get(u).name || get(u).username || "");
          set_text(text_2, `${$0 ?? ""}${get(isGuest) ? " · 临时身份" : ""}`);
          set_text(text_3, get(u).username || "—");
          set_text(text_4, $1);
          set_text(text_5, get(u).phone || "—");
          set_text(text_6, `${(get(stats) ? get(stats).month : "") ?? ""} · 只算我名下的单，已取消的不计入金额`);
          button_4.disabled = get(savingPrefs);
          set_text(text_21, `${get(f).count ?? ""} 个文件 · 共 ${$2 ?? ""}`);
        },
        [
          () => ctx().roleLabel(get(u).role),
          () => ctx().roleLabel(get(u).role),
          () => fmtSize(get(f).size)
        ]
      );
      delegated("click", button, pickAva);
      delegated("change", input_1, onAva);
      delegated("click", button_2, openEditMe);
      bind_select_value(select, () => get(defCompany), ($$value) => set(defCompany, $$value));
      bind_value(input_2, () => get(defAgent), ($$value) => set(defAgent, $$value));
      bind_value(input_3, () => get(defAddr), ($$value) => set(defAddr, $$value));
      delegated("click", button_4, saveDocPrefs);
      append($$anchor2, div_1);
    };
    if_block(node_1, ($$render) => {
      if (get(loading) && !get(stats)) $$render(consequent);
      else $$render(alternate_3, -1);
    });
  }
  var node_12 = sibling(node_1, 2);
  {
    var consequent_10 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_4 = root_18();
          var button_9 = first_child(fragment_4);
          var button_10 = sibling(button_9, 2);
          template_effect(() => button_10.disabled = get(savingMe));
          delegated("click", button_9, () => {
            set(editingMe, false);
          });
          delegated("click", button_10, saveMe);
          append($$anchor3, fragment_4);
        };
        Modal($$anchor2, {
          title: "编辑我的资料",
          onclose: () => {
            set(editingMe, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_5 = root_19();
            var div_47 = first_child(fragment_5);
            var input_6 = sibling(child(div_47), 2);
            var div_48 = sibling(div_47, 2);
            var input_7 = sibling(child(div_48), 2);
            var div_49 = sibling(div_48, 2);
            var text_26 = only_child(div_49);
            template_effect(() => set_text(text_26, `用户名（${(get(u).username || "") ?? ""}）是登录标识，不能在这里改。`));
            bind_value(input_6, () => get(meName), ($$value) => set(meName, $$value));
            bind_value(input_7, () => get(mePhone), ($$value) => set(mePhone, $$value));
            append($$anchor3, fragment_5);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_12, ($$render) => {
      if (get(editingMe)) $$render(consequent_10);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click", "change"]);
export {
  Profile as default
};
