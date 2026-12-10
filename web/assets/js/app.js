/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 集中管理系统 前端入口（零构建，原生 ES Module） */
import { app, state, api, esc, fmt, qtyFmt, typeLabel, statusLabel, roleLabel, dt, fileUrl, avatarUrl, toast, modal, confirmBox, needLogin, rerender, cnyUpper, quoteCard, today, SKINS, applySkin, applyUi, UI_FONTS, UI_DENSITIES, UI_LANDINGS, THEME_FACES, themeOf, applyTheme, parseHash, nextSeq, seq } from './core.js';
import { loadBase, NAV, renderShell, setNav, setCrumb, setTopbar, refreshUserBox } from './shell.js';
import { previewFile } from './preview.js';
/* 账号里存的自定义主题（主色 / 背景 / 字体）只有在 skin=custom 时才生效；
   预设皮肤那条路仍然走 data-skin 的 CSS 变量，互不覆盖。 */
function applyAccountTheme(u) {
    if (!u || u.skin !== 'custom')
        return;
    applyTheme(themeOf(u));
}
const lazy = (load, key) => async (q, my) => {
    const mod = await load();
    return mod[key](q, my);
};
const legacyDashboard = lazy(() => import('./pages/dashboard.js'), 'pageDashboard');
const legacyDocs = lazy(() => import('./pages/documents.js'), 'pageDocs');
const legacyDocDetail = lazy(() => import('./pages/documents.js'), 'pageDocDetail');
const legacyDocNew = lazy(() => import('./editor.js'), 'pageDocNew');
const legacyDocEdit = lazy(() => import('./editor.js'), 'pageDocEdit');
const legacyPrint = lazy(() => import('./print.js'), 'pagePrint');
const legacyCustomers = lazy(() => import('./pages/customers.js'), 'pageCustomers');
const legacyCustomer = lazy(() => import('./pages/customers.js'), 'pageCustomer');
const legacyProducts = lazy(() => import('./pages/products.js'), 'pageProducts');
const legacyStamps = lazy(() => import('./pages/stamps.js'), 'pageStamps');
const legacyFiles = lazy(() => import('./pages/files.js'), 'pageFiles');
const legacyWarehouse = lazy(() => import('./pages/warehouse.js'), 'pageWarehouse');
const legacyRecycle = lazy(() => import('./pages/recycle.js'), 'pageRecycle');
const legacyUsers = lazy(() => import('./pages/users.js'), 'pageUsers');
const legacyLogs = lazy(() => import('./pages/logs.js'), 'pageLogs');
const legacySettings = lazy(() => import('./pages/settings.js'), 'pageSettings');
const legacyCost = lazy(() => import('./pages/cost.js'), 'pageCost');
const legacyCostEdit = lazy(() => import('./pages/cost.js'), 'pageCostEdit');
const legacyFinance = lazy(() => import('./pages/finance.js'), 'pageFinance');
const legacyProfile = lazy(() => import('./pages/profile.js'), 'pageProfile');
const routes = {
    '/dashboard': nextPage('dashboard', { nav: 'dashboard', fallback: legacyDashboard }),
    '/docs': nextPage('docs', { nav: 'docs', fallback: legacyDocs }),
    '/doc/new': (q, my) => (q.get('classic')
        ? legacyDocNew(q, my)
        : nextPage('docEditor', { nav: 'docs', crumb: '生成器', head: false, fallback: legacyDocNew })(q, my)),
    '/doc': nextPage('doc', { nav: 'docs', crumb: '单据详情', head: false, fallback: legacyDocDetail }),
    '/doc/edit': (q, my) => (q.get('classic')
        ? legacyDocEdit(q, my)
        : nextPage('docEditor', { nav: 'docs', crumb: '生成器', head: false, fallback: legacyDocEdit })(q, my)),
    '/print': nextPage('print', { nav: 'docs', crumb: '打印', head: false, fallback: legacyPrint }),
    '/customers': nextPage('customers', { nav: 'customers', fallback: legacyCustomers }),
    '/customer': nextPage('customer', { nav: 'customers', crumb: '客户详情', fallback: legacyCustomer }),
    '/products': nextPage('products', { nav: 'products', fallback: legacyProducts }),
    '/stamps': nextPage('stamps', { nav: 'stamps', fallback: legacyStamps }),
    '/files': nextPage('files', { nav: 'files', fallback: legacyFiles }),
    '/warehouse': nextPage('warehouse', { nav: 'warehouse', fallback: legacyWarehouse }),
    '/recycle': nextPage('recycle', { nav: 'recycle', fallback: legacyRecycle }),
    '/users': nextPage('users', { nav: 'users', fallback: legacyUsers }),
    '/logs': nextPage('logs', { nav: 'logs', fallback: legacyLogs }),
    '/settings': nextPage('settings', { nav: 'settings', fallback: legacySettings }),
    '/cost': nextPage('cost', { nav: 'cost', fallback: legacyCost }),
    '/cost/edit': nextPage('costEdit', { nav: 'cost', fallback: legacyCostEdit }),
    '/finance': nextPage('finance', { nav: 'finance', fallback: legacyFinance }),
    '/me': nextPage('me', { nav: 'me', fallback: legacyProfile }),
};
/* 仓库账号保留仓库打单、新建送货单和送货单查看/编辑/打印，其余页面一律回到仓库打单 */
const WAREHOUSE_ROUTES = new Set(['/warehouse', '/doc/new', '/doc', '/doc/edit', '/print', '/me']);
const SALES_BLOCKED = new Set(['/settings', '/users', '/logs']);
/* 游客也看得见这些入口（和业务员同一套菜单），点进去只给一句「需要登录账户」，不偷偷跳走 */
const GUEST_BLOCKED = new Set(['/stamps', '/finance', '/settings', '/users', '/logs']);
const GUEST_BLOCKED_LABEL = { '/stamps': '文件盖章', '/finance': '应收 · 回款', '/settings': '系统设置', '/users': '用户管理', '/logs': '系统日志' };
/* 登录落到哪一页：仓库固定仓库打单；其他人有个人默认落地页就用它，没设就进工作台 */
const homeHash = (role, user) => {
    if (role === 'warehouse')
        return '#/warehouse';
    const land = user && role !== 'guest' ? String(user.ui_landing || '') : '';
    return land ? '#' + land : '#/dashboard';
};
function logout(msg) {
    localStorage.removeItem('token');
    state.token = '';
    state.user = null;
    state.owners = [];
    history.replaceState(null, '', '#/login');
    renderLogin(msg);
}
/* ---------------- 登录 / 注册 ---------------- */
/* 登录成功后的统一收尾：写 token、拉基础数据、进对应工作台 */
async function enterSystem(r, reg) {
    state.token = r.token;
    state.user = r.user;
    localStorage.setItem('token', r.token);
    applySkin(r.user && r.user.skin);
    applyUi(r.user);
    applyAccountTheme(r.user);
    await ensureShellMod();
    await loadBase();
    history.replaceState(null, '', homeHash(r.user.role, r.user));
    renderShell();
    route();
    const m = r.merged || {};
    const total = (m.documents || 0) + (m.files || 0) + (m.customers || 0) + (m.products || 0);
    if (total)
        toast(`登录成功，已把本浏览器的临时数据并入账号：${m.documents || 0} 张单据、${m.files || 0} 个文件、${m.customers || 0} 个客户、${m.products || 0} 条货品`);
    else
        toast(reg ? '注册成功' : '登录成功');
}
/* 管理员账号二次确认：界面和普通登录完全一样，第一遍通过后只回「该用户不存在」，
   再输入一遍同一个管理员用户名才真正进系统；换别的名字或超时都要从头输两遍。 */
function renderLogin(msg = '', mode = 'login', confirm = null) {
    document.body.classList.remove('printing');
    unmountLogin();
    unmountShell();
    /* 优先挂 Svelte 版（Login.svelte）：错误提示、确认态都交给组件内部状态，这里只负责给初值 */
    if (loginReady) {
        app.innerHTML = '';
        try {
            loginDispose = shellMod.mountLogin(app, nextCtx(), { mode, msg, confirm });
            return;
        }
        catch (e) {
            console.warn('[login] 组件挂载失败，回退老登录页', e);
            app.innerHTML = '';
            loginDispose = null;
        }
    }
    const isConfirm = !!confirm;
    const reg = mode === 'register' && !isConfirm;
    const b = state.brand || {};
    const sysName = b.sys_name || 'CRM系统';
    const sysSub = b.sys_sub || '报价单 · 销售合同 · 送货单 一体化管理';
    const needPwd = b.auth_mode === 'password';
    const logo = b.sys_logo
        ? `<div class="login-logo has-img"><img src="${esc(b.sys_logo)}" alt=""></div>`
        : `<div class="login-logo">${esc(b.sys_mark || String(sysName).slice(0, 2))}</div>`;
    app.innerHTML = `<div class="login-wrap"><form class="login-card" id="loginForm">
      <div class="login-brand">${logo}<div><h1>${esc(sysName)}</h1></div></div>
      <div class="sub">${esc(sysSub)}</div>
      ${msg ? `<div class="login-err">${esc(msg)}</div>` : ''}
      <div class="field"><label>用户名</label><input class="input" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="支持中文，2–24 位" autofocus></div>
      ${needPwd && !isConfirm ? `<div class="field"><label>密码</label><input class="input" type="password" name="password" autocomplete="${reg ? 'new-password' : 'current-password'}" placeholder="${reg ? '至少 4 位' : '登录密码'}"></div>` : ''}
      ${reg ? `<div class="field"><label>显示名称</label><input class="input" name="name" placeholder="留空则与用户名相同"></div>
      <div class="field"><label>电话（可选）</label><input class="input" name="phone" placeholder="联系电话"></div>` : ''}
      <button class="btn primary" style="width:100%;justify-content:center;padding:10px" type="submit">${reg ? '注 册 并 登 录' : '登 录'}</button>
      <div class="login-alt">
        ${reg
        ? '<button class="btn" type="button" id="toLogin">返回登录</button>'
        : '<button class="btn" type="button" id="toRegister">注册新账号</button>'}
        ${needPwd ? '' : '<button class="btn" type="button" id="toGuest">临时游客模式</button>'}
      </div>
      ${needPwd
        ? '<div class="login-note">用「用户名 + 密码」登录；密码忘了找管理员在用户管理里重置。<br>每个人只能看到自己的工作台和单据；新注册账号默认业务员。</div>'
        : `<div class="login-note">登录不需要密码，凭用户名识别身份。用户名支持中文、字母、数字、下划线、点或短横。<br>
      每个人只能看到自己的工作台和单据；注册后默认为业务员，没有系统设置和用户管理；仓库账号只进入仓库打单。</div>`}
    </form></div>`;
    const form = document.getElementById('loginForm');
    form.onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const uname = String(fd.get('username') || '').trim();
        try {
            if (isConfirm) {
                const r = await api('/auth/login/confirm', { method: 'POST', body: { ticket: confirm.ticket, username: uname } });
                if (r && r.needConfirm) {
                    renderLogin('该用户不存在', 'login', { ticket: r.ticket });
                    return;
                }
                await enterSystem(r, false);
                return;
            }
            const path = reg ? '/auth/register' : '/auth/login';
            const body = { username: uname };
            if (needPwd)
                body.password = String(fd.get('password') || '');
            if (reg) {
                body.name = fd.get('name');
                body.phone = fd.get('phone');
            }
            const r = await api(path, { method: 'POST', body });
            if (r && r.needConfirm) {
                renderLogin('该用户不存在', 'login', { ticket: r.ticket });
                return;
            }
            await enterSystem(r, reg);
        }
        catch (err) {
            renderLogin(err.message, isConfirm ? 'login' : mode);
        }
    };
    const toRegister = document.getElementById('toRegister');
    if (toRegister)
        toRegister.onclick = (e) => { e.preventDefault(); renderLogin('', 'register'); };
    const toLogin = document.getElementById('toLogin');
    if (toLogin)
        toLogin.onclick = (e) => { e.preventDefault(); renderLogin(); };
    const toGuest = document.getElementById('toGuest');
    if (toGuest)
        toGuest.onclick = (e) => { e.preventDefault(); startGuest(); };
    form.username && form.username.focus();
}
/* ---------------- 游客身份 ---------------- */
/* 进游客模式先弹一次说明：讲清游客和注册账号（业务员）的差别，把注册这条路摆明白 */
function showGuestTip(user) {
    const name = (user && (user.name || user.username)) || '游客';
    const cell = 'padding:8px 10px;border-top:1px solid #eef2f7;vertical-align:top';
    const m = modal({
        title: '你正在使用临时游客模式',
        wide: true,
        body: `<p style="margin:0 0 10px;line-height:1.8">不用注册就能开单、打印、导出，当前身份是 <b>${esc(name)}</b>。
        但游客是<b>临时身份</b>，数据跟着这台浏览器走，建议先注册一个账号再用。</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;border:1px solid #e5eaf1;border-radius:8px;overflow:hidden">
        <thead><tr style="background:#f5f8fc;color:#54637a">
          <th style="text-align:left;padding:8px 10px;font-weight:600">对比项</th>
          <th style="text-align:left;padding:8px 10px;font-weight:600">游客模式（你现在）</th>
          <th style="text-align:left;padding:8px 10px;font-weight:600">注册账号（默认业务员）</th>
        </tr></thead>
        <tbody>
          <tr><td style="${cell};color:#54637a">数据存在哪</td><td style="${cell}">只跟<b>这台浏览器的游客身份</b>绑定</td><td style="${cell}">跟<b>账号</b>绑定，存在服务器上</td></tr>
          <tr><td style="${cell};color:#54637a">换电脑 / 换浏览器 / 清缓存</td><td style="${cell};color:#b45309">找不到，等于丢失</td><td style="${cell}">任何设备输用户名就能看到全部</td></tr>
          <tr><td style="${cell};color:#54637a">能做的事</td><td style="${cell}">开单、打印、导出、客户、货品、文件、条款模板</td><td style="${cell}">和游客<b>完全一样</b>，另外数据可长期保留</td></tr>
          <tr><td style="${cell};color:#54637a">系统设置 / 用户管理 / 系统日志</td><td style="${cell}">不能</td><td style="${cell}">不能（这三项只有管理员有）</td></tr>
          <tr><td style="${cell};color:#54637a">电子章、仓库打单</td><td style="${cell}">不能</td><td style="${cell}">电子章可上传自己的章；仓库打单只归仓库账号，业务员也进不去</td></tr>
          <tr><td style="${cell};color:#54637a">成员身份</td><td style="${cell}">临时，管理员在「用户管理 → 临时游客」里能看到这个 ID 和数据量</td><td style="${cell}">正式成员，出现在成员列表里</td></tr>
        </tbody>
      </table>
      <p style="margin:12px 0 0;line-height:1.8;color:#3d4a5c">注册只要填一个用户名，<b>不用密码</b>。注册后，这台浏览器里已经录好的单据、客户、货品、文件会<b>自动并入新账号</b>，一条都不会丢。</p>`,
        footer: `<button class="btn" data-close>先随便看看</button><button class="btn primary" id="tipRegister">注册账号，保存这些数据</button>`,
    });
    /* 5 秒后自动收起，不挡着录单；鼠标停在卡上就暂停，移开接着倒数；点按钮立刻收。
       暂停最多累计 15 秒，防止鼠标正好停在卡上时一直不关。 */
    const HOLD_MS = 5000, MAX_HOLD = 15000;
    let timer = null, left = HOLD_MS, startedAt = 0, holdTimer = null;
    const arm = () => { startedAt = Date.now(); timer = setTimeout(() => m.close(), left); };
    const resume = () => { clearTimeout(holdTimer); holdTimer = null; if (timer)
        return; if (left <= 0) {
        m.close();
        return;
    } arm(); };
    const pause = () => {
        if (!timer)
            return;
        clearTimeout(timer);
        timer = null;
        left = Math.max(0, left - (Date.now() - startedAt));
        clearTimeout(holdTimer);
        holdTimer = setTimeout(resume, MAX_HOLD);
    };
    const stop = () => { clearTimeout(holdTimer); holdTimer = null; if (timer) {
        clearTimeout(timer);
        timer = null;
    } };
    arm();
    /* 鼠标停在卡片上暂停，移到卡片外（含灰色遮罩）接着倒数；手机上按住也暂停 */
    const card = m.root.querySelector('.modal');
    if (card) {
        card.addEventListener('mouseenter', pause);
        card.addEventListener('mouseleave', resume);
        card.addEventListener('touchstart', pause, { passive: true });
        card.addEventListener('touchend', resume);
    }
    m.root.querySelectorAll('[data-close]').forEach((btn) => btn.addEventListener('click', stop));
    const go = m.root.querySelector('#tipRegister');
    if (go)
        go.onclick = () => {
            stop();
            m.close();
            state.token = '';
            state.user = null;
            state.owners = [];
            localStorage.removeItem('token');
            history.replaceState(null, '', '#/login');
            renderLogin('', 'register');
        };
}
async function startGuest() {
    try {
        const r = await api('/auth/guest');
        state.token = '';
        state.user = r.user;
        localStorage.removeItem('token');
        applySkin(r.user && r.user.skin);
        applyUi(r.user);
        applyAccountTheme(r.user);
        await ensureShellMod();
        await loadBase();
        renderShell();
        history.replaceState(null, '', '#/dashboard');
        route();
        toast(`已进入临时游客模式，游客 ID：${r.user.name}`);
        showGuestTip(r.user);
    }
    catch (err) {
        app.innerHTML = `<div class="login-wrap"><div class="login-card">
      <div class="login-brand"><div class="login-logo">${esc(String((state.brand && state.brand.sys_name) || 'CRM系统').slice(0, 2).toUpperCase())}</div><div><h1>${esc((state.brand && state.brand.sys_name) || 'CRM系统')}</h1></div></div>
      <div class="sub">无法连接服务器</div>
      <div class="login-err">${esc(err.message)}</div>
    </div></div>`;
    }
}
/* ---------------- Svelte 试点包（按页动态挂载） ---------------- */
/* 产物在 /assets/next/pages.js（入口）+ /assets/next/chunks/*.js（每页一块），
   由 vite 构建、入库，部署时不需要 node 构建链。
   任一环失败（没构建、文件坏了、这页没迁、浏览器太老）就退回老页面，功能不受影响。 */
const nextMods = {};
function loadNext(name) {
    if (!nextMods[name]) {
        const url = '/assets/next/' + name + '.js';
        nextMods[name] = import(/* @vite-ignore */ url).catch((e) => { delete nextMods[name]; throw e; });
    }
    return nextMods[name];
}
/* ---------------- Svelte 外壳 / 登录页 ---------------- */
/* 外壳（侧栏 + 顶栏）和登录页都搬进试点包了，但老代码还认 #view 和那几个函数：
   所以这里只做一件事——把 mount 出来的组件包成老接口（onShellRender / onShellNav ...），
   组件不可用（没构建、加载失败）时钩子统统返回 false，shell.ts 自动退回原来的 innerHTML 实现。 */
let shellMod = null;
let shellReady = false;
let loginReady = false;
let shellDispose = null;
let loginDispose = null;
function unmountShell() {
    if (shellDispose) {
        try {
            shellDispose();
        }
        catch { /* 已经卸载过 */ }
        shellDispose = null;
    }
}
function unmountLogin() {
    if (loginDispose) {
        try {
            loginDispose();
        }
        catch { /* 已经卸载过 */ }
        loginDispose = null;
    }
}
function mountShellSvelte() {
    if (!shellReady)
        return false;
    unmountShell();
    app.innerHTML = '';
    try {
        shellDispose = shellMod.mountShell(app, nextCtx(), NAV);
        shellMod.setShellUser(state.user);
        return true;
    }
    catch (e) {
        console.warn('[shell] 组件挂载失败，回退老外壳', e);
        app.innerHTML = '';
        shellDispose = null;
        return false;
    }
}
async function ensureShellMod() {
    if (shellMod)
        return shellMod;
    const mod = await loadNext('pages').catch(() => null);
    shellMod = mod || {};
    shellReady = !!(mod && typeof mod.mountShell === 'function' && typeof mod.setShellNav === 'function');
    loginReady = !!(mod && typeof mod.mountLogin === 'function');
    if (shellReady) {
        state.onShellRender = () => mountShellSvelte();
        state.onShellNav = (k, crumb) => {
            if (!shellDispose)
                return false;
            shellMod.setShellNav(k, crumb);
            return true;
        };
        state.onShellCrumb = (text) => {
            if (!shellDispose)
                return false;
            shellMod.setShellCrumb(text || '');
            return true;
        };
        state.onShellTopbar = (hidden) => {
            if (!shellDispose)
                return false;
            shellMod.setShellTopbar(!!hidden);
            return true;
        };
        state.onShellUser = () => {
            if (!shellDispose)
                return false;
            shellMod.setShellUser(state.user);
            return true;
        };
    }
    return shellMod;
}
/* 试点页共用的 ctx：老前端的函数原样传进去，Svelte 侧不重复实现 */
function nextCtx() {
    return {
        api, state, fmt, qtyFmt, typeLabel, statusLabel, roleLabel, dt,
        fileUrl, avatarUrl, toast, confirmBox, needLogin,
        rerender,
        previewFile,
        cnyUpper,
        quoteCard,
        today,
        skins: SKINS,
        applySkin,
        applyUi,
        themeFaces: THEME_FACES,
        themeOf,
        applyTheme,
        applyAccountTheme,
        uiFonts: UI_FONTS,
        uiDensities: UI_DENSITIES,
        uiLandings: UI_LANDINGS,
        refreshUserBox,
        logout: () => { if (state.onLogout)
            state.onLogout(); },
        enterSystem: (r, reg) => enterSystem(r, reg),
        startGuest: () => startGuest(),
        nav: (h) => { location.hash = h; },
    };
}
/* 把任意一页包成「Svelte 版优先、失败回退老页面」的路由处理函数 */
function nextPage(name, opt) {
    return async function (q, my) {
        const host = document.getElementById('view');
        if (!host) {
            await opt.fallback(q, my);
            return;
        }
        const mod = await loadNext('pages').catch(() => null);
        if (my !== seq)
            return;
        if (!mod || typeof mod.mountPage !== 'function' || !mod.hasPage(name)) {
            await opt.fallback(q, my);
            return;
        }
        setNav(opt.nav || name, opt.crumb || '');
        setTopbar(opt.head !== false);
        /* 老的 DOM 先留在原位只是藏起来，新页面渲染完再撤掉，切换过程不闪白 */
        const old = [];
        Array.from(host.children).forEach((c) => {
            const h = c;
            if (h.style.display !== 'none') {
                h.style.display = 'none';
                old.push(h);
            }
        });
        const box = document.createElement('div');
        box.className = 'next-host';
        host.appendChild(box);
        window.scrollTo({ top: 0 });
        let dispose = null;
        try {
            dispose = await mod.mountPage(name, box, nextCtx(), q, () => {
                /* 新页面已经在 DOM 上了：把上一页留下的节点真删掉，别让隐藏的旧 id 干扰全局选择器 */
                requestAnimationFrame(() => requestAnimationFrame(() => {
                    old.forEach((h) => h.remove());
                    old.length = 0;
                }));
            });
        }
        catch (err) {
            console.error('[next] 挂载失败，回退老页面', name, err);
            box.remove();
            old.forEach((h) => { h.style.display = ''; });
            await opt.fallback(q, my);
            return;
        }
        return () => {
            try {
                if (dispose)
                    dispose();
            }
            catch { /* 组件已经卸载过 */ }
            if (document.body.contains(box)) {
                box.remove();
                old.forEach((h) => { h.style.display = ''; });
            }
        };
    };
}
/* ---------------- 路由 ---------------- */
/* 页面自己的收尾函数（目前只有 Svelte 试点页需要）：切走之前先卸载组件、监听都解掉 */
let disposeView = null;
async function route() {
    if (!state.user)
        return;
    if (disposeView) {
        try {
            disposeView();
        }
        catch { /* 页面已经被换掉，忽略 */ }
        disposeView = null;
    }
    const r = parseHash();
    if (state.user.role === 'warehouse' && !WAREHOUSE_ROUTES.has(r.path)) {
        if (location.hash !== '#/warehouse')
            location.hash = '#/warehouse';
        return;
    }
    if (state.user.role === 'sales' && SALES_BLOCKED.has(r.path)) {
        location.hash = '#/dashboard';
        return;
    }
    if (state.user.role === 'guest' && GUEST_BLOCKED.has(r.path)) {
        if (!document.getElementById('view'))
            renderShell();
        const label = GUEST_BLOCKED_LABEL[r.path] || '该功能';
        const v = document.getElementById('view');
        setCrumb(label);
        if (v) {
            v.innerHTML = `<div class="page-head"><div><h2>${esc(label)}</h2><div class="desc">需要登录账户才能使用</div></div></div>
        <div class="card"><div class="empty" style="padding:44px 16px">
          <b style="font-size:16px">需要登录账户才能使用该功能</b>
          <div class="tiny" style="margin:10px 0 18px;line-height:1.9;max-width:460px;margin-left:auto;margin-right:auto">「${esc(label)}」只对登录账号开放，游客身份暂时用不了。<br>注册或登录后，这台浏览器里已经开的单据、客户、货品和文件会自动并进你的账号，不会丢。</div>
          <div style="display:flex;gap:10px;justify-content:center"><a class="btn primary" href="#/login">去登录 / 注册</a><a class="btn" href="#/dashboard">返回工作台</a></div>
        </div></div>`;
        }
        return;
    }
    if (r.path === '/login') {
        if (state.user.role === 'guest') {
            renderLogin();
            return;
        }
        location.hash = homeHash(state.user.role, state.user);
        return;
    }
    if (!document.getElementById('view'))
        renderShell();
    const my = nextSeq();
    try {
        const fn = routes[r.path] || legacyDashboard;
        const ret = await fn(r.q, my);
        if (typeof ret === 'function')
            disposeView = ret;
    }
    catch (err) {
        const v = document.getElementById('view');
        if (v)
            v.innerHTML = `<div class="card"><div class="empty"><b>加载失败</b>${esc(err.message)}</div></div>`;
    }
}
window.addEventListener('hashchange', () => {
    if (state.user)
        route();
    else if (parseHash().path === '/login')
        renderLogin();
});
state.onUnauthorized = () => logout('登录已失效，请重新登录');
state.onLogout = () => logout('已退出登录');
state.onRerender = route;
/* 首启安装向导：优先用试点包的 Svelte 版，失败返回 false 让调用方退回老 renderSetup */
async function mountNextSetup(status) {
    const mod = await loadNext('pages').catch(() => null);
    if (!mod || typeof mod.mountPage !== 'function' || typeof mod.hasPage !== 'function' || !mod.hasPage('setup'))
        return false;
    try {
        app.innerHTML = '';
        document.body.classList.remove('printing');
        await mod.mountPage('setup', app, nextCtx(), new URLSearchParams(), null);
        return true;
    }
    catch (e) {
        console.warn('[setup] 试点包挂载失败，回退老向导', e);
        app.innerHTML = '';
        return false;
    }
}
/* ---------------- 启动 ---------------- */
async function boot() {
    /* 先问一句是不是还没装：没装就直接进安装向导，连登录页都不给 */
    let setup = null;
    try {
        setup = await api('/setup/status');
        state.brand = (setup && setup.brand) || {};
    }
    catch (err) {
        app.innerHTML = `<div class="login-wrap"><div class="login-card">
      <div class="login-brand"><div class="login-logo">!</div><div><h1>连不上服务</h1></div></div>
      <div class="sub">确认服务已经启动（默认 9000 端口）</div>
      <div class="login-err">${esc(err.message)}</div>
    </div></div>`;
        return;
    }
    if (setup && setup.needed) {
        /* 安装向导也走试点包（Svelte）；拿不到就退回老 setup.ts 的直绘实现 */
        const okNext = await mountNextSetup(setup);
        if (!okNext) {
            /* 老向导也改成用到才加载：正常路径根本走不到这里 */
            const legacy = await import('./pages/setup.js').catch(() => null);
            if (legacy && legacy.renderSetup)
                legacy.renderSetup(setup);
        }
        return;
    }
    /* 外壳 / 登录页的组件包先备好：拿不到就一路走老实现，不影响打开 */
    await ensureShellMod();
    if (!state.token) {
        renderLogin();
        return;
    }
    try {
        const r = await api('/auth/me');
        state.user = r.user;
        applySkin(r.user && r.user.skin);
        applyUi(r.user);
        applyAccountTheme(r.user);
        await ensureShellMod();
        await loadBase();
        renderShell();
        if (!location.hash || location.hash === '#/login')
            history.replaceState(null, '', homeHash(r.user.role, r.user));
        route();
    }
    catch {
        state.token = '';
        localStorage.removeItem('token');
        renderLogin();
    }
}
boot();
