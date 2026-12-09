/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as set, c as clsx, d as cn, e as set_class, B as Button, f as set_attribute, k as remove_input_defaults, l as set_checked } from "./button.js";
import { o as onMount } from "./index-client.js";
import { t as template_effect, b as append, p as pop, f as from_html, c as push, e as child, g as get, r as reset, h as delegate, i as first_child, s as sibling, o as only_child, n as next, k as text, j as set_text, m as delegated, d as user_derived, l as comment } from "./mount.js";
import { e as each, i as index } from "./each.js";
import { I as Input } from "./input.js";
import { L as Label } from "./label.js";
import { S as Select } from "./select.js";
import { B as Badge } from "./badge.js";
var root = from_html(`<img class="size-full object-cover" alt=""/>`);
var root_1 = from_html(`<div class="text-center"><div class="mx-auto grid size-16 place-items-center overflow-hidden rounded-2xl bg-primary text-[22px] font-semibold text-primary-foreground"><!></div> <h1 class="mt-4 text-[20px] font-semibold tracking-tight text-foreground">装好了</h1> <p class="mt-1.5 text-[13px] text-muted-foreground"> </p></div> <div class="mt-5 space-y-2 rounded-xl border border-border bg-muted/40 p-4"><div class="flex gap-3 text-[12.5px]"><span class="w-[76px] shrink-0 text-muted-foreground">管理员</span> <b class="text-foreground"> </b></div> <div class="flex gap-3 text-[12.5px]"><span class="w-[76px] shrink-0 text-muted-foreground">登录方式</span> <b class="text-foreground"> </b></div> <div class="flex gap-3 text-[12.5px]"><span class="w-[76px] shrink-0 text-muted-foreground">公司抬头</span> <b class="text-foreground"> </b></div> <div class="flex gap-3 text-[12.5px]"><span class="w-[76px] shrink-0 text-muted-foreground">数据库</span> <b class="text-foreground"> </b></div></div> <div class="mt-6 text-center"><!></div>`, 1);
var root_2 = from_html(`<span class="h-px w-3 shrink-0 bg-border"></span>`);
var root_3 = from_html(`<div><i> </i> <span> </span></div> <!>`, 1);
var root_4 = from_html(`<p class="text-[12.5px] leading-relaxed text-muted-foreground">下面这些会出现在登录页、侧栏和打印的单据上，装好后也能在「系统设置」里改。</p> <div class="mt-4 grid gap-3.5 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div></div> <div class="mt-5 flex items-start gap-4 rounded-lg border border-border bg-muted/30 p-3.5"><div class="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-card text-[16px] font-semibold text-primary ring-1 ring-border"><!></div> <div class="min-w-0"><div class="flex flex-wrap items-center gap-2"><!> <input type="file" id="fLogo" accept="image/*" hidden=""/> <!></div> <div>PNG / JPG 都行，最好方形；不传就用系统名称前两个字当图标。</div></div></div>`, 1);
var root_5 = from_html(`<option> </option>`);
var root_6 = from_html(`<div class="mt-3 rounded-lg border border-border bg-muted/30 p-3.5"><div class="max-w-[260px] space-y-1.5"><!> <!></div> <div>普通用户不受影响，永远输 1 次用户名就进。</div></div>`);
var root_7 = from_html(`<p class="text-[12.5px] leading-relaxed text-muted-foreground">决定所有人怎么登录。这一项之后可以在「系统设置」里改。</p> <div class="mt-4 space-y-2"><label><input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fAuth" value="open"/> <div class="min-w-0"><b class="block text-[13px] font-medium text-foreground">免密码登录（现在就在用的方式）</b> <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">只输用户名就能进，谁都不用记密码。管理员多一道保险：要连续输入几次用户名才放行，普通用户输一次就进。</span></div></label> <label><input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fAuth" value="password"/> <div class="min-w-0"><b class="block text-[13px] font-medium text-foreground">需要密码登录</b> <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">常规账号 + 密码，注册新账号也要设密码。内网多人共用、或者机器放在公共区域时用这个。</span></div></label></div> <!>`, 1);
var root_8 = from_html(`<div class="mt-3.5 grid gap-3.5 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div></div>`);
var root_9 = from_html(`<div class="mt-3 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-muted-foreground">当前选的是免密码登录，这里不用设密码；以后想改成密码登录，在「系统设置」里切换时再设。</div>`);
var root_10 = from_html(`<p class="text-[12.5px] leading-relaxed text-muted-foreground">这是这台系统的第一个账号，角色固定为管理员，能进用户管理、系统设置和系统日志。</p> <div class="mt-4 grid gap-3.5 sm:grid-cols-2"><div><!> <!></div> <div><!> <!></div></div> <!> <div>用户名支持中文、字母、数字、下划线、点或短横，2–24 位。</div>`, 1);
var root_11 = from_html(`<br/><i class="font-mono text-[11px]"> </i>`, 1);
var root_12 = from_html(`<div class="mt-3 rounded-lg border border-border bg-muted/30 p-3.5"><div class="grid gap-3 sm:grid-cols-3"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div></div> <div class="mt-3 flex flex-wrap items-center gap-2.5"><!> <span class="text-[11.5px] text-muted-foreground"> </span></div> <div class="mt-3 rounded-lg border border-warning/25 bg-warning/8 px-3 py-2.5 text-[11.5px] leading-relaxed text-foreground/80"><b class="text-warning">这一步要说明白：</b>本版向导只把 MySQL 的地址、端口和账号保存下来（存到 <i class="font-mono">data/db.json</i>）并校验端口通不通；数据层现在还写在内置 SQLite 里。
                真正换成 MySQL 读写要做一次底层改造（现有代码全是同步 SQL，MySQL 驱动是异步的），改造完成后改配置就能切过去，数据结构不用重来。</div></div>`);
var root_13 = from_html(`<p class="text-[12.5px] leading-relaxed text-muted-foreground">数据放哪里。默认内置数据库，装完就能用，不用另装任何东西。</p> <div class="mt-4 space-y-2"><label><input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fDb" value="internal"/> <div class="min-w-0"><b class="block text-[13px] font-medium text-foreground">内置数据库（SQLite，推荐）</b> <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">数据就一个文件，跟着程序走，备份直接拷走。<!></span></div></label> <label><input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fDb" value="mysql"/> <div class="min-w-0"><b class="block text-[13px] font-medium text-foreground">外置数据库（MySQL / MariaDB）</b> <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">数据放在你自己的数据库服务器上，填地址、端口、库名和账号。</span></div></label></div> <!>`, 1);
var root_14 = from_html(`<div class="rounded-lg border border-border bg-muted/20 p-3"><div class="grid gap-2.5 sm:grid-cols-12"><div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div><!> <!></div> <div class="flex items-end sm:col-span-2"><!></div></div></div>`);
var root_15 = from_html(`<p class="text-[12.5px] leading-relaxed text-muted-foreground">这些就是单据上盖章的公司主体（抬头）。<b class="text-foreground">安装时会清掉内置的「捷信通 / 悦智乐 / 安驰」，只留你在这里填的。</b></p> <div class="mt-4 space-y-2.5"></div> <!> <div>公司代码是单号前缀（2–6 位大写字母，例如 AC），开单后不建议再改。</div>`, 1);
var root_16 = from_html(`<div class="flex items-center gap-3.5 border-b border-border px-[26px] py-[22px]"><div class="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-primary text-[15px] font-semibold text-primary-foreground"><!></div> <div class="min-w-0"><h1 class="truncate text-[17px] font-semibold tracking-tight text-foreground"> </h1> <div class="mt-0.5 text-[12px] text-muted-foreground">第一次部署，5 步配好就能用</div></div> <!></div> <div class="flex items-center gap-1 overflow-x-auto border-b border-border bg-muted/30 px-[26px] py-2.5"></div> <div class="min-h-[300px] px-[26px] py-5"><!></div> <div class="flex flex-wrap items-center gap-2.5 rounded-b-2xl border-t border-border bg-muted/40 px-[26px] py-3.5"><div class="min-w-0 flex-1 text-[11.5px] leading-relaxed text-destructive"> </div> <!> <!></div>`, 1);
var root_17 = from_html(`<div class="ui-v2 grid min-h-screen place-items-center bg-[radial-gradient(1200px_600px_at_50%_-10%,color-mix(in_srgb,var(--brand,#1e4b8f)_10%,transparent),transparent_60%)] bg-background px-5 py-10"><div><!></div></div>`);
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
  function next$1() {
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
  const fieldCls = "space-y-1.5";
  const tipCls = "mt-2 text-[11.5px] leading-relaxed text-muted-foreground";
  const pickCls = (on) => cn("flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-3 transition-colors", on ? "border-primary bg-primary/5" : "border-border hover:bg-muted/40");
  var div = root_17();
  var div_1 = child(div);
  var node = child(div_1);
  {
    var consequent_1 = ($$anchor2) => {
      var fragment = root_1();
      var div_2 = first_child(fragment);
      var div_3 = child(div_2);
      var node_1 = child(div_3);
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
      reset(div_3);
      var p_1 = sibling(div_3, 4);
      var text_1 = only_child(p_1);
      reset(div_2);
      var div_4 = sibling(div_2, 2);
      var div_5 = child(div_4);
      var b = sibling(child(div_5), 2);
      var text_2 = only_child(b);
      reset(div_5);
      var div_6 = sibling(div_5, 2);
      var b_1 = sibling(child(div_6), 2);
      var text_3 = only_child(b_1, true);
      reset(div_6);
      var div_7 = sibling(div_6, 2);
      var b_2 = sibling(child(div_7), 2);
      var text_4 = only_child(b_2, true);
      reset(div_7);
      var div_8 = sibling(div_7, 2);
      var b_3 = sibling(child(div_8), 2);
      var text_5 = only_child(b_3, true);
      reset(div_8);
      reset(div_4);
      var div_9 = sibling(div_4, 2);
      var node_2 = child(div_9);
      Button(node_2, {
        class: "h-10 px-6",
        onclick: goLogin,
        children: ($$anchor3, $$slotProps) => {
          next();
          var text_6 = text("去登录");
          append($$anchor3, text_6);
        },
        $$slots: { default: true }
      });
      reset(div_9);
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
      append($$anchor2, fragment);
    };
    var alternate_6 = ($$anchor2) => {
      var fragment_2 = root_16();
      var div_10 = first_child(fragment_2);
      var div_11 = child(div_10);
      var node_3 = child(div_11);
      {
        var consequent_2 = ($$anchor3) => {
          var img_2 = root();
          template_effect(() => set_attribute(img_2, "src", get(logo)));
          append($$anchor3, img_2);
        };
        var alternate_1 = ($$anchor3) => {
          var text_7 = text();
          template_effect(() => set_text(text_7, get(mark)));
          append($$anchor3, text_7);
        };
        if_block(node_3, ($$render) => {
          if (get(logo)) $$render(consequent_2);
          else $$render(alternate_1, -1);
        });
      }
      reset(div_11);
      var div_12 = sibling(div_11, 2);
      var h1 = child(div_12);
      var text_8 = only_child(h1, true);
      next(2);
      reset(div_12);
      var node_4 = sibling(div_12, 2);
      Badge(node_4, {
        variant: "outline",
        class: "ml-auto shrink-0",
        children: ($$anchor3, $$slotProps) => {
          next();
          var text_9 = text();
          template_effect(() => set_text(text_9, `第 ${get(step) + 1} / ${STEPS.length ?? ""} 步`));
          append($$anchor3, text_9);
        },
        $$slots: { default: true }
      });
      reset(div_10);
      var div_13 = sibling(div_10, 2);
      each(div_13, 22, () => STEPS, (s) => s, ($$anchor3, s, i) => {
        var fragment_5 = root_3();
        var div_14 = first_child(fragment_5);
        var i_1 = child(div_14);
        var text_10 = only_child(i_1, true);
        var span = sibling(i_1, 2);
        var text_11 = only_child(span, true);
        reset(div_14);
        var node_5 = sibling(div_14, 2);
        {
          var consequent_3 = ($$anchor4) => {
            var span_1 = root_2();
            append($$anchor4, span_1);
          };
          if_block(node_5, ($$render) => {
            if (get(i) < STEPS.length - 1) $$render(consequent_3);
          });
        }
        template_effect(
          ($0, $1) => {
            set_class(div_14, 1, $0);
            set_class(i_1, 1, $1);
            set_text(text_10, get(i) < get(step) ? "✓" : get(i) + 1);
            set_text(text_11, s);
          },
          [
            () => clsx(cn("flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] whitespace-nowrap", get(i) === get(step) ? "bg-card font-medium text-primary shadow-[0_1px_2px_rgba(16,24,40,.06)]" : get(i) < get(step) ? "text-foreground/70" : "text-muted-foreground")),
            () => clsx(cn("grid size-4.5 place-items-center rounded-full text-[10px] font-semibold not-italic", get(i) === get(step) ? "bg-primary text-primary-foreground" : get(i) < get(step) ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"))
          ]
        );
        append($$anchor3, fragment_5);
      });
      reset(div_13);
      var div_15 = sibling(div_13, 2);
      var node_6 = child(div_15);
      {
        var consequent_6 = ($$anchor3) => {
          var fragment_6 = root_4();
          var div_16 = sibling(first_child(fragment_6), 2);
          var div_17 = child(div_16);
          set_class(div_17, 1, clsx(fieldCls));
          var node_7 = child(div_17);
          Label(node_7, {
            for: "su-name",
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_12 = text("系统名称");
              append($$anchor4, text_12);
            },
            $$slots: { default: true }
          });
          var node_8 = sibling(node_7, 2);
          Input(node_8, {
            id: "su-name",
            maxlength: "40",
            placeholder: "例如 安驰集中管理系统",
            get value() {
              return get(sysName);
            },
            set value($$value) {
              set(sysName, $$value, true);
            }
          });
          reset(div_17);
          var div_18 = sibling(div_17, 2);
          set_class(div_18, 1, clsx(fieldCls));
          var node_9 = child(div_18);
          Label(node_9, {
            for: "su-sub",
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_13 = text("副标题（可选）");
              append($$anchor4, text_13);
            },
            $$slots: { default: true }
          });
          var node_10 = sibling(node_9, 2);
          Input(node_10, {
            id: "su-sub",
            maxlength: "60",
            placeholder: "例如 报价 · 合同 · 送货单",
            get value() {
              return get(sysSub);
            },
            set value($$value) {
              set(sysSub, $$value, true);
            }
          });
          reset(div_18);
          reset(div_16);
          var div_19 = sibling(div_16, 2);
          var div_20 = child(div_19);
          var node_11 = child(div_20);
          {
            var consequent_4 = ($$anchor4) => {
              var img_3 = root();
              template_effect(() => set_attribute(img_3, "src", get(logo)));
              append($$anchor4, img_3);
            };
            var alternate_2 = ($$anchor4) => {
              var text_14 = text();
              template_effect(() => set_text(text_14, get(mark)));
              append($$anchor4, text_14);
            };
            if_block(node_11, ($$render) => {
              if (get(logo)) $$render(consequent_4);
              else $$render(alternate_2, -1);
            });
          }
          reset(div_20);
          var div_21 = sibling(div_20, 2);
          var div_22 = child(div_21);
          var node_12 = child(div_22);
          Button(node_12, {
            variant: "outline",
            size: "sm",
            onclick: () => document.getElementById("fLogo")?.click(),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_15 = text("选择系统 Logo");
              append($$anchor4, text_15);
            },
            $$slots: { default: true }
          });
          var input_1 = sibling(node_12, 2);
          var node_13 = sibling(input_1, 2);
          {
            var consequent_5 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "ghost",
                size: "sm",
                onclick: () => {
                  set(logo, "");
                },
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_16 = text("去掉 Logo");
                  append($$anchor5, text_16);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_13, ($$render) => {
              if (get(logo)) $$render(consequent_5);
            });
          }
          reset(div_22);
          var div_23 = sibling(div_22, 2);
          set_class(div_23, 1, clsx(tipCls));
          reset(div_21);
          reset(div_19);
          delegated("change", input_1, onLogo);
          append($$anchor3, fragment_6);
        };
        var consequent_8 = ($$anchor3) => {
          var fragment_9 = root_7();
          var div_24 = sibling(first_child(fragment_9), 2);
          var label = child(div_24);
          var input_2 = child(label);
          remove_input_defaults(input_2);
          next(2);
          reset(label);
          var label_1 = sibling(label, 2);
          var input_3 = child(label_1);
          remove_input_defaults(input_3);
          next(2);
          reset(label_1);
          reset(div_24);
          var node_14 = sibling(div_24, 2);
          {
            var consequent_7 = ($$anchor4) => {
              var div_25 = root_6();
              var div_26 = child(div_25);
              var node_15 = child(div_26);
              Label(node_15, {
                for: "su-confirm",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_17 = text("管理员需要连续登录几次才进得去");
                  append($$anchor5, text_17);
                },
                $$slots: { default: true }
              });
              var node_16 = sibling(node_15, 2);
              Select(node_16, {
                id: "su-confirm",
                get value() {
                  return get(adminConfirm);
                },
                set value($$value) {
                  set(adminConfirm, $$value, true);
                },
                children: ($$anchor5, $$slotProps) => {
                  var fragment_10 = comment();
                  var node_17 = first_child(fragment_10);
                  each(node_17, 16, () => [1, 2, 3, 4, 5], (n) => n, ($$anchor6, n) => {
                    var option = root_5();
                    var text_18 = only_child(option);
                    var option_value = {};
                    template_effect(() => {
                      set_text(text_18, `${n ?? ""} 次${n === 1 ? "（和普通用户一样，只要 1 次）" : ""}`);
                      if (option_value !== (option_value = n)) {
                        option.value = (option.__value = option_value) ?? "";
                      }
                    });
                    append($$anchor6, option);
                  });
                  append($$anchor5, fragment_10);
                },
                $$slots: { default: true }
              });
              reset(div_26);
              var div_27 = sibling(div_26, 2);
              set_class(div_27, 1, clsx(tipCls));
              reset(div_25);
              append($$anchor4, div_25);
            };
            if_block(node_14, ($$render) => {
              if (get(authMode) === "open") $$render(consequent_7);
            });
          }
          template_effect(
            ($0, $1) => {
              set_class(label, 1, $0);
              set_checked(input_2, get(authMode) === "open");
              set_class(label_1, 1, $1);
              set_checked(input_3, get(authMode) === "password");
            },
            [
              () => clsx(pickCls(get(authMode) === "open")),
              () => clsx(pickCls(get(authMode) === "password"))
            ]
          );
          delegated("change", input_2, () => {
            set(authMode, "open");
          });
          delegated("change", input_3, () => {
            set(authMode, "password");
          });
          append($$anchor3, fragment_9);
        };
        var consequent_10 = ($$anchor3) => {
          var fragment_11 = root_10();
          var div_28 = sibling(first_child(fragment_11), 2);
          var div_29 = child(div_28);
          set_class(div_29, 1, clsx(fieldCls));
          var node_18 = child(div_29);
          Label(node_18, {
            for: "su-user",
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_19 = text("登录用户名");
              append($$anchor4, text_19);
            },
            $$slots: { default: true }
          });
          var node_19 = sibling(node_18, 2);
          Input(node_19, {
            id: "su-user",
            maxlength: "24",
            placeholder: "例如 admin",
            autocomplete: "off",
            get value() {
              return get(adminUser);
            },
            set value($$value) {
              set(adminUser, $$value, true);
            }
          });
          reset(div_29);
          var div_30 = sibling(div_29, 2);
          set_class(div_30, 1, clsx(fieldCls));
          var node_20 = child(div_30);
          Label(node_20, {
            for: "su-aname",
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_20 = text("显示名称");
              append($$anchor4, text_20);
            },
            $$slots: { default: true }
          });
          var node_21 = sibling(node_20, 2);
          Input(node_21, {
            id: "su-aname",
            maxlength: "40",
            placeholder: "例如 系统管理员",
            get value() {
              return get(adminName);
            },
            set value($$value) {
              set(adminName, $$value, true);
            }
          });
          reset(div_30);
          reset(div_28);
          var node_22 = sibling(div_28, 2);
          {
            var consequent_9 = ($$anchor4) => {
              var div_31 = root_8();
              var div_32 = child(div_31);
              set_class(div_32, 1, clsx(fieldCls));
              var node_23 = child(div_32);
              Label(node_23, {
                for: "su-pwd",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_21 = text("登录密码");
                  append($$anchor5, text_21);
                },
                $$slots: { default: true }
              });
              var node_24 = sibling(node_23, 2);
              Input(node_24, {
                id: "su-pwd",
                type: "password",
                maxlength: "64",
                autocomplete: "new-password",
                placeholder: "至少 4 位",
                get value() {
                  return get(adminPwd);
                },
                set value($$value) {
                  set(adminPwd, $$value, true);
                }
              });
              reset(div_32);
              var div_33 = sibling(div_32, 2);
              set_class(div_33, 1, clsx(fieldCls));
              var node_25 = child(div_33);
              Label(node_25, {
                for: "su-pwd2",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_22 = text("再输一遍");
                  append($$anchor5, text_22);
                },
                $$slots: { default: true }
              });
              var node_26 = sibling(node_25, 2);
              Input(node_26, {
                id: "su-pwd2",
                type: "password",
                maxlength: "64",
                autocomplete: "new-password",
                placeholder: "两次要一致",
                get value() {
                  return get(adminPwd2);
                },
                set value($$value) {
                  set(adminPwd2, $$value, true);
                }
              });
              reset(div_33);
              reset(div_31);
              append($$anchor4, div_31);
            };
            var alternate_3 = ($$anchor4) => {
              var div_34 = root_9();
              append($$anchor4, div_34);
            };
            if_block(node_22, ($$render) => {
              if (get(authMode) === "password") $$render(consequent_9);
              else $$render(alternate_3, -1);
            });
          }
          var div_35 = sibling(node_22, 2);
          set_class(div_35, 1, clsx(tipCls));
          append($$anchor3, fragment_11);
        };
        var consequent_13 = ($$anchor3) => {
          var fragment_12 = root_13();
          var div_36 = sibling(first_child(fragment_12), 2);
          var label_2 = child(div_36);
          var input_4 = child(label_2);
          remove_input_defaults(input_4);
          var div_37 = sibling(input_4, 2);
          var span_2 = sibling(child(div_37), 2);
          var node_27 = sibling(child(span_2));
          {
            var consequent_11 = ($$anchor4) => {
              var fragment_13 = root_11();
              var i_2 = sibling(first_child(fragment_13));
              var text_23 = only_child(i_2, true);
              template_effect(() => set_text(text_23, get(dbPath)));
              append($$anchor4, fragment_13);
            };
            if_block(node_27, ($$render) => {
              if (get(dbPath)) $$render(consequent_11);
            });
          }
          reset(span_2);
          reset(div_37);
          reset(label_2);
          var label_3 = sibling(label_2, 2);
          var input_5 = child(label_3);
          remove_input_defaults(input_5);
          next(2);
          reset(label_3);
          reset(div_36);
          var node_28 = sibling(div_36, 2);
          {
            var consequent_12 = ($$anchor4) => {
              var div_38 = root_12();
              var div_39 = child(div_38);
              var div_40 = child(div_39);
              set_class(div_40, 1, clsx(fieldCls));
              var node_29 = child(div_40);
              Label(node_29, {
                for: "su-host",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_24 = text("地址");
                  append($$anchor5, text_24);
                },
                $$slots: { default: true }
              });
              var node_30 = sibling(node_29, 2);
              Input(node_30, {
                id: "su-host",
                placeholder: "192.168.1.10",
                get value() {
                  return get(dbHost);
                },
                set value($$value) {
                  set(dbHost, $$value, true);
                }
              });
              reset(div_40);
              var div_41 = sibling(div_40, 2);
              set_class(div_41, 1, clsx(fieldCls));
              var node_31 = child(div_41);
              Label(node_31, {
                for: "su-port",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_25 = text("端口");
                  append($$anchor5, text_25);
                },
                $$slots: { default: true }
              });
              var node_32 = sibling(node_31, 2);
              Input(node_32, {
                id: "su-port",
                type: "number",
                min: "1",
                max: "65535",
                placeholder: "3306",
                get value() {
                  return get(dbPort);
                },
                set value($$value) {
                  set(dbPort, $$value, true);
                }
              });
              reset(div_41);
              var div_42 = sibling(div_41, 2);
              set_class(div_42, 1, clsx(fieldCls));
              var node_33 = child(div_42);
              Label(node_33, {
                for: "su-db",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_26 = text("库名");
                  append($$anchor5, text_26);
                },
                $$slots: { default: true }
              });
              var node_34 = sibling(node_33, 2);
              Input(node_34, {
                id: "su-db",
                placeholder: "crm",
                get value() {
                  return get(dbName);
                },
                set value($$value) {
                  set(dbName, $$value, true);
                }
              });
              reset(div_42);
              var div_43 = sibling(div_42, 2);
              set_class(div_43, 1, clsx(fieldCls));
              var node_35 = child(div_43);
              Label(node_35, {
                for: "su-dbu",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_27 = text("账号");
                  append($$anchor5, text_27);
                },
                $$slots: { default: true }
              });
              var node_36 = sibling(node_35, 2);
              Input(node_36, {
                id: "su-dbu",
                placeholder: "root",
                get value() {
                  return get(dbUser);
                },
                set value($$value) {
                  set(dbUser, $$value, true);
                }
              });
              reset(div_43);
              var div_44 = sibling(div_43, 2);
              set_class(div_44, 1, clsx(fieldCls));
              var node_37 = child(div_44);
              Label(node_37, {
                for: "su-dbp",
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_28 = text("密码");
                  append($$anchor5, text_28);
                },
                $$slots: { default: true }
              });
              var node_38 = sibling(node_37, 2);
              Input(node_38, {
                id: "su-dbp",
                type: "password",
                autocomplete: "new-password",
                get value() {
                  return get(dbPwd);
                },
                set value($$value) {
                  set(dbPwd, $$value, true);
                }
              });
              reset(div_44);
              reset(div_39);
              var div_45 = sibling(div_39, 2);
              var node_39 = child(div_45);
              Button(node_39, {
                variant: "outline",
                size: "sm",
                onclick: testDb,
                children: ($$anchor5, $$slotProps) => {
                  next();
                  var text_29 = text("测试端口");
                  append($$anchor5, text_29);
                },
                $$slots: { default: true }
              });
              var span_3 = sibling(node_39, 2);
              var text_30 = only_child(span_3, true);
              reset(div_45);
              next(2);
              reset(div_38);
              template_effect(() => set_text(text_30, get(dbMsg)));
              append($$anchor4, div_38);
            };
            if_block(node_28, ($$render) => {
              if (get(dbMode) === "mysql") $$render(consequent_12);
            });
          }
          template_effect(
            ($0, $1) => {
              set_class(label_2, 1, $0);
              set_checked(input_4, get(dbMode) === "internal");
              set_class(label_3, 1, $1);
              set_checked(input_5, get(dbMode) === "mysql");
            },
            [
              () => clsx(pickCls(get(dbMode) === "internal")),
              () => clsx(pickCls(get(dbMode) === "mysql"))
            ]
          );
          delegated("change", input_4, () => {
            set(dbMode, "internal");
          });
          delegated("change", input_5, () => {
            set(dbMode, "mysql");
          });
          append($$anchor3, fragment_12);
        };
        var alternate_4 = ($$anchor3) => {
          var fragment_14 = root_15();
          var div_46 = sibling(first_child(fragment_14), 2);
          each(div_46, 21, () => get(companies), index, ($$anchor4, c, i) => {
            var div_47 = root_14();
            var div_48 = child(div_47);
            var div_49 = child(div_48);
            var node_40 = child(div_49);
            Label(node_40, {
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_31 = text("公司代码");
                append($$anchor5, text_31);
              },
              $$slots: { default: true }
            });
            var node_41 = sibling(node_40, 2);
            Input(node_41, {
              maxlength: "6",
              placeholder: "AC",
              get value() {
                return get(c).code;
              },
              set value($$value) {
                get(c).code = $$value;
              }
            });
            reset(div_49);
            var div_50 = sibling(div_49, 2);
            var node_42 = child(div_50);
            Label(node_42, {
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_32 = text("公司全称");
                append($$anchor5, text_32);
              },
              $$slots: { default: true }
            });
            var node_43 = sibling(node_42, 2);
            Input(node_43, {
              maxlength: "120",
              placeholder: "苏州××电子科技有限公司",
              get value() {
                return get(c).name;
              },
              set value($$value) {
                get(c).name = $$value;
              }
            });
            reset(div_50);
            var div_51 = sibling(div_50, 2);
            var node_44 = child(div_51);
            Label(node_44, {
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_33 = text("简称");
                append($$anchor5, text_33);
              },
              $$slots: { default: true }
            });
            var node_45 = sibling(node_44, 2);
            Input(node_45, {
              maxlength: "40",
              placeholder: "安驰",
              get value() {
                return get(c).short_name;
              },
              set value($$value) {
                get(c).short_name = $$value;
              }
            });
            reset(div_51);
            var div_52 = sibling(div_51, 2);
            var node_46 = child(div_52);
            Label(node_46, {
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_34 = text("电话");
                append($$anchor5, text_34);
              },
              $$slots: { default: true }
            });
            var node_47 = sibling(node_46, 2);
            Input(node_47, {
              maxlength: "60",
              placeholder: "0512-····",
              get value() {
                return get(c).phone;
              },
              set value($$value) {
                get(c).phone = $$value;
              }
            });
            reset(div_52);
            var div_53 = sibling(div_52, 2);
            var node_48 = child(div_53);
            Label(node_48, {
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_35 = text("地址");
                append($$anchor5, text_35);
              },
              $$slots: { default: true }
            });
            var node_49 = sibling(node_48, 2);
            Input(node_49, {
              maxlength: "200",
              placeholder: "选填",
              get value() {
                return get(c).addr;
              },
              set value($$value) {
                get(c).addr = $$value;
              }
            });
            reset(div_53);
            var div_54 = sibling(div_53, 2);
            var node_50 = child(div_54);
            {
              var consequent_14 = ($$anchor5) => {
                Button($$anchor5, {
                  variant: "ghost",
                  size: "sm",
                  class: "text-destructive hover:bg-destructive/10",
                  onclick: () => {
                    set(companies, get(companies).filter((_, idx) => idx !== i), true);
                    if (!get(companies).length) set(companies, [{ code: "", name: "", short_name: "", phone: "", addr: "" }], true);
                  },
                  children: ($$anchor6, $$slotProps) => {
                    next();
                    var text_36 = text("删掉");
                    append($$anchor6, text_36);
                  },
                  $$slots: { default: true }
                });
              };
              if_block(node_50, ($$render) => {
                if (get(companies).length > 1) $$render(consequent_14);
              });
            }
            reset(div_54);
            reset(div_48);
            reset(div_47);
            template_effect(
              ($0, $1, $2, $3, $4) => {
                set_class(div_49, 1, $0);
                set_class(div_50, 1, $1);
                set_class(div_51, 1, $2);
                set_class(div_52, 1, $3);
                set_class(div_53, 1, $4);
              },
              [
                () => clsx(cn(fieldCls, "sm:col-span-2")),
                () => clsx(cn(fieldCls, "sm:col-span-5")),
                () => clsx(cn(fieldCls, "sm:col-span-2")),
                () => clsx(cn(fieldCls, "sm:col-span-3")),
                () => clsx(cn(fieldCls, "sm:col-span-10"))
              ]
            );
            append($$anchor4, div_47);
          });
          reset(div_46);
          var node_51 = sibling(div_46, 2);
          Button(node_51, {
            variant: "outline",
            size: "sm",
            class: "mt-2.5",
            onclick: () => {
              set(
                companies,
                [
                  ...get(companies),
                  { code: "", name: "", short_name: "", phone: "", addr: "" }
                ],
                true
              );
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_37 = text("＋ 再添一家");
              append($$anchor4, text_37);
            },
            $$slots: { default: true }
          });
          var div_55 = sibling(node_51, 2);
          set_class(div_55, 1, clsx(tipCls));
          append($$anchor3, fragment_14);
        };
        if_block(node_6, ($$render) => {
          if (get(step) === 0) $$render(consequent_6);
          else if (get(step) === 1) $$render(consequent_8, 1);
          else if (get(step) === 2) $$render(consequent_10, 2);
          else if (get(step) === 3) $$render(consequent_13, 3);
          else $$render(alternate_4, -1);
        });
      }
      reset(div_15);
      var div_56 = sibling(div_15, 2);
      var div_57 = child(div_56);
      var text_38 = only_child(div_57, true);
      var node_52 = sibling(div_57, 2);
      {
        var consequent_15 = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            onclick: prev,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_39 = text("上一步");
              append($$anchor4, text_39);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_52, ($$render) => {
          if (get(step) > 0) $$render(consequent_15);
        });
      }
      var node_53 = sibling(node_52, 2);
      {
        var consequent_16 = ($$anchor3) => {
          Button($$anchor3, {
            onclick: next$1,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_40 = text("下一步");
              append($$anchor4, text_40);
            },
            $$slots: { default: true }
          });
        };
        var alternate_5 = ($$anchor3) => {
          Button($$anchor3, {
            get disabled() {
              return get(busy);
            },
            onclick: submit,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_41 = text();
              template_effect(() => set_text(text_41, get(busy) ? "正在安装…" : "开始安装"));
              append($$anchor4, text_41);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_53, ($$render) => {
          if (get(step) < STEPS.length - 1) $$render(consequent_16);
          else $$render(alternate_5, -1);
        });
      }
      reset(div_56);
      template_effect(() => {
        set_text(text_8, get(sysName) || "系统安装向导");
        set_text(text_38, get(hintMsg));
      });
      append($$anchor2, fragment_2);
    };
    if_block(node, ($$render) => {
      if (get(done)) $$render(consequent_1);
      else $$render(alternate_6, -1);
    });
  }
  reset(div_1);
  reset(div);
  template_effect(($0) => set_class(div_1, 1, $0), [
    () => clsx(cn("w-full rounded-2xl border border-border bg-card shadow-[0_24px_60px_-28px_rgba(15,23,42,.28)]", get(done) ? "max-w-[520px] p-8" : "max-w-[820px]"))
  ]);
  append($$anchor, div);
  pop();
}
delegate(["change"]);
export {
  Setup as default
};
