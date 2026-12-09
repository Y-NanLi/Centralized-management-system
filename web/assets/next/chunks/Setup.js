/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set, t as text } from "./disclose-version.js";
import { o as onMount } from "./index-client.js";
import { t as template_effect, p as pop, b as push, g as get, d as delegate, e as child, f as first_child, s as sibling, h as set_text, i as delegated, o as only_child, c as user_derived } from "./mount.js";
import { e as each, i as index } from "./each.js";
import { s as set_attribute, a as set_checked } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { b as bind_value } from "./input.js";
import { i as init_select, b as bind_select_value } from "./select.js";
var root = from_html(`<img alt=""/>`);
var root_1 = from_html(`<div class="setup-logo"><!></div> <h1>装好了</h1> <p class="setup-lead"> </p> <div class="setup-summary"><div><span>管理员</span><b> </b></div> <div><span>登录方式</span> <b> </b></div> <div><span>公司抬头</span><b> </b></div> <div><span>数据库</span><b> </b></div></div> <button class="btn primary" style="padding:10px 22px">去登录</button>`, 1);
var root_2 = from_html(`<div><i> </i><span> </span></div>`);
var root_3 = from_html(`<button class="btn" type="button">去掉 Logo</button>`);
var root_4 = from_html(`<p class="setup-lead">下面这些会出现在登录页、侧栏和打印的单据上，装好后也能在「系统设置」里改。</p> <div class="setup-grid"><div class="field"><label>系统名称</label><input class="input" maxlength="40" placeholder="例如 安驰集中管理系统"/></div> <div class="field"><label>副标题（可选）</label><input class="input" maxlength="60" placeholder="例如 报价 · 合同 · 送货单"/></div></div> <div class="setup-logo-row"><div><!></div> <div><label class="btn" for="fLogo">选择系统 Logo</label> <input type="file" id="fLogo" accept="image/*" hidden=""/> <!> <div class="setup-tip">PNG / JPG 都行，最好方形；不传就用系统名称前两个字当图标。</div></div></div>`, 1);
var root_5 = from_html(`<option> </option>`);
var root_6 = from_html(`<div class="setup-sub-box"><div class="field" style="max-width:260px"><label>管理员需要连续登录几次才进得去</label> <select class="input"></select></div> <div class="setup-tip">普通用户不受影响，永远输 1 次用户名就进。</div></div>`);
var root_7 = from_html(`<p class="setup-lead">决定所有人怎么登录。这一项之后可以在「系统设置」里改。</p> <label><input type="radio" name="fAuth" value="open"/> <div><b>免密码登录（现在就在用的方式）</b> <span>只输用户名就能进，谁都不用记密码。管理员多一道保险：要连续输入几次用户名才放行，普通用户输一次就进。</span></div></label> <label><input type="radio" name="fAuth" value="password"/> <div><b>需要密码登录</b> <span>常规账号 + 密码，注册新账号也要设密码。内网多人共用、或者机器放在公共区域时用这个。</span></div></label> <!>`, 1);
var root_8 = from_html(`<div class="setup-grid"><div class="field"><label>登录密码</label><input class="input" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位"/></div> <div class="field"><label>再输一遍</label><input class="input" type="password" maxlength="64" autocomplete="new-password" placeholder="两次要一致"/></div></div>`);
var root_9 = from_html(`<div class="setup-tip">当前选的是免密码登录，这里不用设密码；以后想改成密码登录，在「系统设置」里切换时再设。</div>`);
var root_10 = from_html(`<p class="setup-lead">这是这台系统的第一个账号，角色固定为管理员，能进用户管理、系统设置和系统日志。</p> <div class="setup-grid"><div class="field"><label>登录用户名</label><input class="input" maxlength="24" placeholder="例如 admin" autocomplete="off"/></div> <div class="field"><label>显示名称</label><input class="input" maxlength="40" placeholder="例如 系统管理员"/></div></div> <!> <div class="setup-tip">用户名支持中文、字母、数字、下划线、点或短横，2–24 位。</div>`, 1);
var root_11 = from_html(`<br/><i class="mono"> </i>`, 1);
var root_12 = from_html(`<div class="setup-sub-box"><div class="setup-grid"><div class="field"><label>地址</label><input class="input" placeholder="192.168.1.10"/></div> <div class="field"><label>端口</label><input class="input" type="number" min="1" max="65535" placeholder="3306"/></div> <div class="field"><label>库名</label><input class="input" placeholder="crm"/></div> <div class="field"><label>账号</label><input class="input" placeholder="root"/></div> <div class="field"><label>密码</label><input class="input" type="password" autocomplete="new-password"/></div></div> <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><button class="btn" type="button">测试端口</button> <span class="setup-tip"> </span></div> <div class="setup-warn"><b>这一步要说明白：</b>本版向导只把 MySQL 的地址、端口和账号保存下来（存到 <i class="mono">data/db.json</i>）并校验端口通不通；数据层现在还写在内置 SQLite 里。
                真正换成 MySQL 读写要做一次底层改造（现有代码全是同步 SQL，MySQL 驱动是异步的），改造完成后改配置就能切过去，数据结构不用重来。</div></div>`);
var root_13 = from_html(`<p class="setup-lead">数据放哪里。默认内置数据库，装完就能用，不用另装任何东西。</p> <label><input type="radio" name="fDb" value="internal"/> <div><b>内置数据库（SQLite，推荐）</b> <span>数据就一个文件，跟着程序走，备份直接拷走。<!></span></div></label> <label><input type="radio" name="fDb" value="mysql"/> <div><b>外置数据库（MySQL / MariaDB）</b> <span>数据放在你自己的数据库服务器上，填地址、端口、库名和账号。</span></div></label> <!>`, 1);
var root_14 = from_html(`<button class="btn danger ghost" type="button">删掉</button>`);
var root_15 = from_html(`<div class="co-row"><div class="field"><label>公司代码</label><input class="input" maxlength="6" placeholder="AC"/></div> <div class="field wide"><label>公司全称</label><input class="input" maxlength="120" placeholder="苏州××电子科技有限公司"/></div> <div class="field"><label>简称</label><input class="input" maxlength="40" placeholder="安驰"/></div> <div class="field"><label>电话</label><input class="input" maxlength="60" placeholder="0512-····"/></div> <div class="field widest"><label>地址</label><input class="input" maxlength="200" placeholder="选填"/></div> <!></div>`);
var root_16 = from_html(`<p class="setup-lead">这些就是单据上盖章的公司主体（抬头）。<b>安装时会清掉内置的「捷信通 / 悦智乐 / 安驰」，只留你在这里填的。</b></p> <!> <button class="btn" type="button">＋ 再添一家</button> <div class="setup-tip">公司代码是单号前缀（2–6 位大写字母，例如 AC），开单后不建议再改。</div>`, 1);
var root_17 = from_html(`<button class="btn" type="button">上一步</button>`);
var root_18 = from_html(`<button class="btn primary" type="button">下一步</button>`);
var root_19 = from_html(`<button class="btn primary" type="button"> </button>`);
var root_20 = from_html(`<div class="setup-head"><div><!></div> <div><h1> </h1> <div class="setup-sub">第一次部署，5 步配好就能用</div></div></div> <div class="setup-steps"></div> <div class="setup-body"><!></div> <div class="setup-foot"><div class="setup-hint"> </div> <div class="spacer"></div> <!> <!></div>`, 1);
var root_21 = from_html(`<div class="setup-wrap"><div><!></div></div>`);
function Setup($$anchor, $$props) {
  push($$props, true);
  const STEPS = ["系统信息", "登录方式", "管理员账户", "数据库", "公司抬头"];
  let step = state(0);
  let busy = state(false);
  let hintMsg = state("");
  let dbMsg = state("");
  let done = state(null);
  let sysName = state("CRM系统");
  let sysSub = state("报价 · 合同 · 送货单");
  let logo = state("");
  let authMode = state("open");
  let adminConfirm = state(2);
  let adminUser = state("admin");
  let adminName = state("系统管理员");
  let adminPwd = state("");
  let adminPwd2 = state("");
  let dbMode = state("internal");
  let dbPath = state("");
  let dbHost = state("");
  let dbPort = state("3306");
  let dbUser = state("root");
  let dbPwd = state("");
  let dbName = state("crm");
  let companies = state(proxy([{ code: "", name: "", short_name: "", phone: "", addr: "" }]));
  const mark = user_derived(() => {
    const s = String(get(sysName) || "").trim();
    const latin = s.match(/^[A-Za-z]{2,}/);
    return latin ? latin[0].slice(0, 3).toUpperCase() : Array.from(s || "C").slice(0, 2).join("");
  });
  function pickImage(file) {
    return new Promise((resolve, reject) => {
      if (!file) {
        reject(new Error("没有选图"));
        return;
      }
      if (!/^image\//.test(file.type)) {
        reject(new Error("只支持图片文件"));
        return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const max = 256;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const cv = document.createElement("canvas");
        cv.width = w;
        cv.height = h;
        cv.getContext("2d").drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL("image/png"));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("这张图读不出来，换一张"));
      };
      img.src = url;
    });
  }
  async function onLogo(e) {
    const input = e.currentTarget;
    const f = input.files && input.files[0];
    input.value = "";
    if (!f) return;
    try {
      set(logo, await pickImage(f), true);
      set(hintMsg, "");
    } catch (err) {
      set(hintMsg, err.message, true);
    }
  }
  function check() {
    if (get(step) === 0) {
      if (!get(sysName).trim()) return "先填系统名称";
    } else if (get(step) === 2) {
      const u = get(adminUser).trim();
      if (u.length < 2 || u.length > 24) return "用户名要 2–24 位";
      if (get(authMode) === "password") {
        if (get(adminPwd).length < 4) return "管理员密码至少 4 位";
        if (get(adminPwd) !== get(adminPwd2)) return "两次输入的密码不一样";
      }
    } else if (get(step) === 3) {
      if (get(dbMode) === "mysql") {
        if (!get(dbHost).trim()) return "填一下数据库地址";
        if (!get(dbUser).trim()) return "填一下数据库账号";
        if (!get(dbName).trim()) return "填一下库名";
        const p = Number(get(dbPort));
        if (!(p > 0 && p < 65536)) return "端口要在 1–65535 之间";
      }
    } else if (get(step) === 4) {
      const list = get(companies).filter((c) => c.code || c.name);
      if (!list.length) return "至少填一家公司抬头";
      for (const c of list) {
        if (!/^[A-Za-z]{2,6}$/.test(c.code)) return `公司代码「${c.code || "空"}」要 2–6 位字母`;
        if (!c.name) return "公司全称不能空";
      }
    }
    return "";
  }
  function next() {
    const msg = check();
    if (msg) {
      set(hintMsg, msg, true);
      return;
    }
    set(hintMsg, "");
    set(step, Math.min(STEPS.length - 1, get(step) + 1), true);
  }
  function prev() {
    set(hintMsg, "");
    set(step, Math.max(0, get(step) - 1), true);
  }
  async function testDb() {
    set(dbMsg, "正在连…");
    try {
      const r = await $$props.ctx.api("/setup/test-db", {
        method: "POST",
        body: {
          host: get(dbHost).trim(),
          port: Number(get(dbPort)) || 3306
        }
      });
      set(dbMsg, (r.ok ? "端口通了，" : "连不上：") + r.message + `（${r.ms}ms）`);
    } catch (e) {
      set(dbMsg, e.message, true);
    }
  }
  async function submit() {
    if (get(busy)) return;
    const msg = check();
    if (msg) {
      set(hintMsg, msg, true);
      return;
    }
    set(busy, true);
    set(hintMsg, "");
    const list = get(companies).filter((c) => c.code && c.name);
    try {
      const r = await $$props.ctx.api("/setup", {
        method: "POST",
        timeout: 12e4,
        body: {
          sys_name: get(sysName).trim(),
          sys_sub: get(sysSub).trim(),
          logo: get(logo),
          auth_mode: get(authMode),
          admin_confirm: Number(get(adminConfirm)) || 2,
          admin: {
            username: get(adminUser).trim(),
            name: get(adminName).trim(),
            password: get(adminPwd)
          },
          db: get(dbMode) === "mysql" ? {
            mode: "mysql",
            host: get(dbHost).trim(),
            port: Number(get(dbPort)) || 3306,
            user: get(dbUser).trim(),
            password: get(dbPwd),
            database: get(dbName).trim()
          } : { mode: "internal" },
          companies: list
        }
      });
      set(done, r, true);
    } catch (e) {
      set(busy, false);
      const timedOut = e && (e.name === "AbortError" || /abort/i.test(e.message || ""));
      set(
        hintMsg,
        timedOut ? "服务两分钟没响应：先看启动窗口是不是被鼠标选中了（点一下窗口按 Esc），窗口关了也会这样。也可以直接刷新页面，能进登录页就说明其实已经装好了" : e.message,
        true
      );
      $$props.ctx.toast(get(hintMsg), true);
    }
  }
  function goLogin() {
    location.hash = "#/login";
    location.reload();
  }
  onMount(async () => {
    try {
      const s = await $$props.ctx.api("/setup/status");
      const brand = s && s.brand || {};
      const d = s && s.defaults || {};
      set(sysName, brand.sys_name || d.sys_name || "CRM系统", true);
      set(sysSub, brand.sys_sub || d.sys_sub || "报价 · 合同 · 送货单", true);
      set(logo, brand.sys_logo || "", true);
      set(adminUser, d.admin_username || "admin", true);
      set(adminName, d.admin_name || "系统管理员", true);
      set(dbPath, d.db_path || "", true);
    } catch {
    }
    $$props.onReady?.();
  });
  var div = root_21();
  var div_1 = child(div);
  let classes;
  var node = child(div_1);
  {
    var consequent_1 = ($$anchor2) => {
      var fragment = root_1();
      var div_2 = first_child(fragment);
      var node_1 = child(div_2);
      {
        var consequent = ($$anchor3) => {
          var img_1 = root();
          template_effect(() => set_attribute(img_1, "src", get(logo)));
          append($$anchor3, img_1);
        };
        var alternate = ($$anchor3) => {
          var text$1 = text();
          template_effect(() => set_text(text$1, get(mark)));
          append($$anchor3, text$1);
        };
        if_block(node_1, ($$render) => {
          if (get(logo)) $$render(consequent);
          else $$render(alternate, -1);
        });
      }
      var p_1 = sibling(div_2, 4);
      var text_1 = only_child(p_1);
      var div_3 = sibling(p_1, 2);
      var div_4 = child(div_3);
      var b = sibling(child(div_4));
      var text_2 = only_child(b);
      var div_5 = sibling(div_4, 2);
      var b_1 = sibling(child(div_5), 2);
      var text_3 = only_child(b_1, true);
      var div_6 = sibling(div_5, 2);
      var b_2 = sibling(child(div_6));
      var text_4 = only_child(b_2, true);
      var div_7 = sibling(div_6, 2);
      var b_3 = sibling(child(div_7));
      var text_5 = only_child(b_3, true);
      var button = sibling(div_3, 2);
      template_effect(
        ($0) => {
          set_text(text_1, `${get(sysName) ?? ""} 已经可以直接用，数据写在这台机器上。`);
          set_text(text_2, `${get(done).admin.username ?? ""}${get(done).admin.name && get(done).admin.name !== get(done).admin.username ? `（${get(done).admin.name}）` : ""}`);
          set_text(text_3, get(done).admin.auth_mode === "password" ? "登录需要密码" : `免密登录，管理员要连续输 ${get(done).admin.confirm_times} 次用户名`);
          set_text(text_4, $0);
          set_text(text_5, get(done).db.mode === "mysql" ? "内置 SQLite（MySQL 参数已保存，待接入）" : "内置 SQLite");
        },
        [() => get(done).companies.join("、")]
      );
      delegated("click", button, goLogin);
      append($$anchor2, fragment);
    };
    var alternate_6 = ($$anchor2) => {
      var fragment_2 = root_20();
      var div_8 = first_child(fragment_2);
      var div_9 = child(div_8);
      let classes_1;
      var node_2 = child(div_9);
      {
        var consequent_2 = ($$anchor3) => {
          var img_2 = root();
          template_effect(() => set_attribute(img_2, "src", get(logo)));
          append($$anchor3, img_2);
        };
        var alternate_1 = ($$anchor3) => {
          var text_6 = text();
          template_effect(() => set_text(text_6, get(mark)));
          append($$anchor3, text_6);
        };
        if_block(node_2, ($$render) => {
          if (get(logo)) $$render(consequent_2);
          else $$render(alternate_1, -1);
        });
      }
      var div_10 = sibling(div_9, 2);
      var h1 = child(div_10);
      var text_7 = only_child(h1, true);
      var div_11 = sibling(div_8, 2);
      each(div_11, 22, () => STEPS, (s) => s, ($$anchor3, s, i) => {
        var div_12 = root_2();
        let classes_2;
        var i_1 = child(div_12);
        var text_8 = only_child(i_1, true);
        var span = sibling(i_1);
        var text_9 = only_child(span, true);
        template_effect(() => {
          classes_2 = set_class(div_12, 1, "sstep", null, classes_2, { on: get(i) === get(step), done: get(i) < get(step) });
          set_text(text_8, get(i) < get(step) ? "✓" : get(i) + 1);
          set_text(text_9, s);
        });
        append($$anchor3, div_12);
      });
      var div_13 = sibling(div_11, 2);
      var node_3 = child(div_13);
      {
        var consequent_5 = ($$anchor3) => {
          var fragment_4 = root_4();
          var div_14 = sibling(first_child(fragment_4), 2);
          var div_15 = child(div_14);
          var input_1 = sibling(child(div_15));
          var div_16 = sibling(div_15, 2);
          var input_2 = sibling(child(div_16));
          var div_17 = sibling(div_14, 2);
          var div_18 = child(div_17);
          let classes_3;
          var node_4 = child(div_18);
          {
            var consequent_3 = ($$anchor4) => {
              var img_3 = root();
              template_effect(() => set_attribute(img_3, "src", get(logo)));
              append($$anchor4, img_3);
            };
            var alternate_2 = ($$anchor4) => {
              var text_10 = text();
              template_effect(() => set_text(text_10, get(mark)));
              append($$anchor4, text_10);
            };
            if_block(node_4, ($$render) => {
              if (get(logo)) $$render(consequent_3);
              else $$render(alternate_2, -1);
            });
          }
          var div_19 = sibling(div_18, 2);
          var input_3 = sibling(child(div_19), 2);
          var node_5 = sibling(input_3, 2);
          {
            var consequent_4 = ($$anchor4) => {
              var button_1 = root_3();
              delegated("click", button_1, () => {
                set(logo, "");
              });
              append($$anchor4, button_1);
            };
            if_block(node_5, ($$render) => {
              if (get(logo)) $$render(consequent_4);
            });
          }
          template_effect(() => classes_3 = set_class(div_18, 1, "setup-logo", null, classes_3, { "has-img": !!get(logo) }));
          bind_value(input_1, () => get(sysName), ($$value) => set(sysName, $$value));
          bind_value(input_2, () => get(sysSub), ($$value) => set(sysSub, $$value));
          delegated("change", input_3, onLogo);
          append($$anchor3, fragment_4);
        };
        var consequent_7 = ($$anchor3) => {
          var fragment_6 = root_7();
          var label = sibling(first_child(fragment_6), 2);
          let classes_4;
          var input_4 = child(label);
          var label_1 = sibling(label, 2);
          let classes_5;
          var input_5 = child(label_1);
          var node_6 = sibling(label_1, 2);
          {
            var consequent_6 = ($$anchor4) => {
              var div_20 = root_6();
              var div_21 = child(div_20);
              var select = sibling(child(div_21), 2);
              each(select, 20, () => [1, 2, 3, 4, 5], (n) => n, ($$anchor5, n) => {
                var option = root_5();
                var text_11 = only_child(option);
                var option_value = {};
                template_effect(() => {
                  set_text(text_11, `${n ?? ""} 次${n === 1 ? "（和普通用户一样，只要 1 次）" : ""}`);
                  if (option_value !== (option_value = n)) {
                    option.value = (option.__value = option_value) ?? "";
                  }
                });
                append($$anchor5, option);
              });
              init_select(select);
              bind_select_value(select, () => get(adminConfirm), ($$value) => set(adminConfirm, $$value));
              append($$anchor4, div_20);
            };
            if_block(node_6, ($$render) => {
              if (get(authMode) === "open") $$render(consequent_6);
            });
          }
          template_effect(() => {
            classes_4 = set_class(label, 1, "pick", null, classes_4, { on: get(authMode) === "open" });
            set_checked(input_4, get(authMode) === "open");
            classes_5 = set_class(label_1, 1, "pick", null, classes_5, { on: get(authMode) === "password" });
            set_checked(input_5, get(authMode) === "password");
          });
          delegated("change", input_4, () => {
            set(authMode, "open");
          });
          delegated("change", input_5, () => {
            set(authMode, "password");
          });
          append($$anchor3, fragment_6);
        };
        var consequent_9 = ($$anchor3) => {
          var fragment_7 = root_10();
          var div_22 = sibling(first_child(fragment_7), 2);
          var div_23 = child(div_22);
          var input_6 = sibling(child(div_23));
          var div_24 = sibling(div_23, 2);
          var input_7 = sibling(child(div_24));
          var node_7 = sibling(div_22, 2);
          {
            var consequent_8 = ($$anchor4) => {
              var div_25 = root_8();
              var div_26 = child(div_25);
              var input_8 = sibling(child(div_26));
              var div_27 = sibling(div_26, 2);
              var input_9 = sibling(child(div_27));
              bind_value(input_8, () => get(adminPwd), ($$value) => set(adminPwd, $$value));
              bind_value(input_9, () => get(adminPwd2), ($$value) => set(adminPwd2, $$value));
              append($$anchor4, div_25);
            };
            var alternate_3 = ($$anchor4) => {
              var div_28 = root_9();
              append($$anchor4, div_28);
            };
            if_block(node_7, ($$render) => {
              if (get(authMode) === "password") $$render(consequent_8);
              else $$render(alternate_3, -1);
            });
          }
          bind_value(input_6, () => get(adminUser), ($$value) => set(adminUser, $$value));
          bind_value(input_7, () => get(adminName), ($$value) => set(adminName, $$value));
          append($$anchor3, fragment_7);
        };
        var consequent_12 = ($$anchor3) => {
          var fragment_8 = root_13();
          var label_2 = sibling(first_child(fragment_8), 2);
          let classes_6;
          var input_10 = child(label_2);
          var div_29 = sibling(input_10, 2);
          var span_1 = sibling(child(div_29), 2);
          var node_8 = sibling(child(span_1));
          {
            var consequent_10 = ($$anchor4) => {
              var fragment_9 = root_11();
              var i_2 = sibling(first_child(fragment_9));
              var text_12 = only_child(i_2, true);
              template_effect(() => set_text(text_12, get(dbPath)));
              append($$anchor4, fragment_9);
            };
            if_block(node_8, ($$render) => {
              if (get(dbPath)) $$render(consequent_10);
            });
          }
          var label_3 = sibling(label_2, 2);
          let classes_7;
          var input_11 = child(label_3);
          var node_9 = sibling(label_3, 2);
          {
            var consequent_11 = ($$anchor4) => {
              var div_30 = root_12();
              var div_31 = child(div_30);
              var div_32 = child(div_31);
              var input_12 = sibling(child(div_32));
              var div_33 = sibling(div_32, 2);
              var input_13 = sibling(child(div_33));
              var div_34 = sibling(div_33, 2);
              var input_14 = sibling(child(div_34));
              var div_35 = sibling(div_34, 2);
              var input_15 = sibling(child(div_35));
              var div_36 = sibling(div_35, 2);
              var input_16 = sibling(child(div_36));
              var div_37 = sibling(div_31, 2);
              var button_2 = child(div_37);
              var span_2 = sibling(button_2, 2);
              var text_13 = only_child(span_2, true);
              template_effect(() => set_text(text_13, get(dbMsg)));
              bind_value(input_12, () => get(dbHost), ($$value) => set(dbHost, $$value));
              bind_value(input_13, () => get(dbPort), ($$value) => set(dbPort, $$value));
              bind_value(input_14, () => get(dbName), ($$value) => set(dbName, $$value));
              bind_value(input_15, () => get(dbUser), ($$value) => set(dbUser, $$value));
              bind_value(input_16, () => get(dbPwd), ($$value) => set(dbPwd, $$value));
              delegated("click", button_2, testDb);
              append($$anchor4, div_30);
            };
            if_block(node_9, ($$render) => {
              if (get(dbMode) === "mysql") $$render(consequent_11);
            });
          }
          template_effect(() => {
            classes_6 = set_class(label_2, 1, "pick", null, classes_6, { on: get(dbMode) === "internal" });
            set_checked(input_10, get(dbMode) === "internal");
            classes_7 = set_class(label_3, 1, "pick", null, classes_7, { on: get(dbMode) === "mysql" });
            set_checked(input_11, get(dbMode) === "mysql");
          });
          delegated("change", input_10, () => {
            set(dbMode, "internal");
          });
          delegated("change", input_11, () => {
            set(dbMode, "mysql");
          });
          append($$anchor3, fragment_8);
        };
        var alternate_4 = ($$anchor3) => {
          var fragment_10 = root_16();
          var node_10 = sibling(first_child(fragment_10), 2);
          each(node_10, 17, () => get(companies), index, ($$anchor4, c, i) => {
            var div_38 = root_15();
            var div_39 = child(div_38);
            var input_17 = sibling(child(div_39));
            var div_40 = sibling(div_39, 2);
            var input_18 = sibling(child(div_40));
            var div_41 = sibling(div_40, 2);
            var input_19 = sibling(child(div_41));
            var div_42 = sibling(div_41, 2);
            var input_20 = sibling(child(div_42));
            var div_43 = sibling(div_42, 2);
            var input_21 = sibling(child(div_43));
            var node_11 = sibling(div_43, 2);
            {
              var consequent_13 = ($$anchor5) => {
                var button_3 = root_14();
                delegated("click", button_3, () => {
                  set(companies, get(companies).filter((_, idx) => idx !== i), true);
                  if (!get(companies).length) set(companies, [{ code: "", name: "", short_name: "", phone: "", addr: "" }], true);
                });
                append($$anchor5, button_3);
              };
              if_block(node_11, ($$render) => {
                if (get(companies).length > 1) $$render(consequent_13);
              });
            }
            bind_value(input_17, () => get(c).code, ($$value) => get(c).code = $$value);
            bind_value(input_18, () => get(c).name, ($$value) => get(c).name = $$value);
            bind_value(input_19, () => get(c).short_name, ($$value) => get(c).short_name = $$value);
            bind_value(input_20, () => get(c).phone, ($$value) => get(c).phone = $$value);
            bind_value(input_21, () => get(c).addr, ($$value) => get(c).addr = $$value);
            append($$anchor4, div_38);
          });
          var button_4 = sibling(node_10, 2);
          delegated("click", button_4, () => {
            set(
              companies,
              [
                ...get(companies),
                { code: "", name: "", short_name: "", phone: "", addr: "" }
              ],
              true
            );
          });
          append($$anchor3, fragment_10);
        };
        if_block(node_3, ($$render) => {
          if (get(step) === 0) $$render(consequent_5);
          else if (get(step) === 1) $$render(consequent_7, 1);
          else if (get(step) === 2) $$render(consequent_9, 2);
          else if (get(step) === 3) $$render(consequent_12, 3);
          else $$render(alternate_4, -1);
        });
      }
      var div_44 = sibling(div_13, 2);
      var div_45 = child(div_44);
      var text_14 = only_child(div_45, true);
      var node_12 = sibling(div_45, 4);
      {
        var consequent_14 = ($$anchor3) => {
          var button_5 = root_17();
          delegated("click", button_5, prev);
          append($$anchor3, button_5);
        };
        if_block(node_12, ($$render) => {
          if (get(step) > 0) $$render(consequent_14);
        });
      }
      var node_13 = sibling(node_12, 2);
      {
        var consequent_15 = ($$anchor3) => {
          var button_6 = root_18();
          delegated("click", button_6, next);
          append($$anchor3, button_6);
        };
        var alternate_5 = ($$anchor3) => {
          var button_7 = root_19();
          var text_15 = only_child(button_7, true);
          template_effect(() => {
            button_7.disabled = get(busy);
            set_text(text_15, get(busy) ? "正在安装…" : "开始安装");
          });
          delegated("click", button_7, submit);
          append($$anchor3, button_7);
        };
        if_block(node_13, ($$render) => {
          if (get(step) < STEPS.length - 1) $$render(consequent_15);
          else $$render(alternate_5, -1);
        });
      }
      template_effect(() => {
        classes_1 = set_class(div_9, 1, "setup-logo", null, classes_1, { "has-img": !!get(logo) });
        set_text(text_7, get(sysName) || "系统安装向导");
        set_text(text_14, get(hintMsg));
      });
      append($$anchor2, fragment_2);
    };
    if_block(node, ($$render) => {
      if (get(done)) $$render(consequent_1);
      else $$render(alternate_6, -1);
    });
  }
  template_effect(() => classes = set_class(div_1, 1, "setup-card", null, classes, { done: !!get(done) }));
  append($$anchor, div);
  pop();
}
delegate(["click", "change"]);
export {
  Setup as default
};
