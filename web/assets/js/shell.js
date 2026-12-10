/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 外壳、导航、基础数据 */
import { app, state, api, esc, roleLabel, avatarUrl } from './core.js';
import { ICON } from './icons.js';
async function loadBase() {
    /* 这几个接口互不依赖：一起发出去，别一个等一个（原来串着跑，进系统要多等好几个来回） */
    const role = state.user && state.user.role;
    const [meta, companies, customers, products, stamps, owners] = await Promise.all([
        state.meta ? Promise.resolve(state.meta) : api('/meta'),
        api('/companies'),
        role === 'warehouse' ? Promise.resolve([]) : api('/customers'),
        api('/products'),
        role && role !== 'guest' ? api('/stamps') : Promise.resolve([]),
        role === 'admin' ? api('/owners') : Promise.resolve([]),
    ]);
    state.meta = meta;
    state.companies = companies;
    state.customers = customers;
    state.products = products;
    state.stamps = stamps;
    state.owners = owners;
}
/* ---------------- 外壳 ---------------- */
const NAV = [
    { key: 'dashboard', label: '工作台', icon: ICON('dashboard'), href: '#/dashboard' },
    {
        key: 'docs', label: '单据中心', icon: ICON('profile'),
        children: [
            { key: 'cost', label: '配置成本表', href: '#/cost' },
            { key: 'docs', label: '单据列表', href: '#/docs' },
        ],
    },
    { key: 'finance', label: '应收 · 回款', icon: ICON('account-book'), href: '#/finance' },
    { key: 'warehouse', label: '仓库打单', icon: ICON('printer'), href: '#/warehouse', warehouse: true },
    { key: 'customers', label: '客户档案', icon: ICON('team'), href: '#/customers' },
    { key: 'products', label: '货品库', icon: ICON('appstore'), href: '#/products' },
    { key: 'stamps', label: '文件盖章', icon: ICON('file-protect'), href: '#/stamps' },
    { key: 'files', label: '文件库', icon: ICON('folder-open'), href: '#/files' },
    { key: 'recycle', label: '回收站', icon: ICON('delete'), href: '#/recycle' },
    { key: 'users', label: '用户管理', icon: ICON('user'), href: '#/users', admin: true },
    { key: 'logs', label: '系统日志', icon: ICON('audit'), href: '#/logs', admin: true },
    { key: 'settings', label: '系统设置', icon: ICON('setting'), href: '#/settings' },
];
/* 分组展开状态记在本机，默认展开 */
const NAV_OPEN_KEY = 'crm_nav_open_v1';
function navOpenMap() {
    try {
        return JSON.parse(localStorage.getItem(NAV_OPEN_KEY) || '{}') || {};
    }
    catch {
        return {};
    }
}
function navSaveOpen(key, open) {
    const m = navOpenMap();
    m[key] = open;
    try {
        localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(m));
    }
    catch { /* 隐私模式下忽略 */ }
}
function renderShell() {
    /* Svelte 外壳（Shell.svelte）优先：由 app.ts 注入 state.onShellRender，
       它返回 true 就表示整壳已经由组件挂好了，这里不再拼 innerHTML。 */
    if (state.onShellRender && state.onShellRender())
        return;
    const isGuest = state.user.role === 'guest';
    const isWh = state.user.role === 'warehouse';
    const hideSettings = ['guest', 'sales'].includes(state.user.role);
    const ver = state.meta && state.meta.version ? 'v' + state.meta.version : '';
    const brand = (state.meta && state.meta.brand) || state.brand || {};
    const sysName = brand.sys_name || 'CRM系统';
    const sysSub = brand.sys_sub || '报价 · 合同 · 送货单';
    const brandMark = brand.sys_logo
        ? `<div class="brand-mark has-img"><img src="${esc(brand.sys_logo)}" alt=""></div>`
        : `<div class="brand-mark">${esc(brand.sys_mark || String(sysName).slice(0, 3).toUpperCase())}</div>`;
    const nav = NAV.filter((n) => {
        if (isWh)
            return n.key === 'warehouse';
        return (!n.admin || state.user.role === 'admin')
            && (!n.warehouse || ['admin', 'warehouse'].includes(state.user.role))
            && (!hideSettings || n.key !== 'settings');
    }).map((n) => {
        if (!n.children) {
            return `<a class="nav-item" data-nav="${n.key}" href="${n.href}"><span class="ic">${n.icon}</span>${n.label}</a>`;
        }
        /* 可折叠分组：标题一行 + 缩进子项，默认展开，展开状态记在本机 */
        const kids = n.children.filter((c) => !c.admin || state.user.role === 'admin');
        if (!kids.length)
            return '';
        const open = navOpenMap()[n.key] !== false;
        return `<div class="nav-group${open ? ' open' : ''}" data-navgroup="${n.key}">
        <button class="nav-group-head" type="button" aria-expanded="${open ? 'true' : 'false'}"><span class="ic">${n.icon}</span>${n.label}<svg class="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.7 5 6.7 8 3.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <div class="nav-sub">${kids.map((c) => `<a class="nav-item sub" data-nav="${c.key}" href="${c.href}"><i class="dot"></i>${c.label}</a>`).join('')}</div>
      </div>`;
    }).join('');
    app.innerHTML = `<div class="shell">
      <aside class="sidebar">
        <button class="nav-toggle" id="btnNav" type="button" aria-label="菜单" aria-expanded="false"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><g class="ic-menu"><path d="M2 4.5h14M2 9h14M2 13.5h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></g><g class="ic-x"><path d="M4.2 4.2l9.6 9.6M13.8 4.2l-9.6 9.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></g></svg></button>
        <div class="brand">${brandMark}<div class="brand-text"><b>${esc(sysName)}</b><span>${isWh ? '仓库打单' : esc(sysSub)}</span>${ver ? `<i class="brand-ver">${esc(ver)}</i>` : ''}</div></div>
        <nav class="nav">${nav}</nav>
        <div class="userbox">
          <button class="avatar${state.user.avatar ? ' has-img' : ''}" id="btnMe" type="button" title="个人中心" aria-label="个人中心">${state.user.avatar
        ? `<img src="${esc(avatarUrl(state.user.id, state.user.avatar))}" alt="${esc(state.user.name || state.user.username)}">`
        : esc((state.user.name || state.user.username).slice(0, 1))}</button>
          <div class="who" id="whoMe" title="个人中心"><b>${esc(state.user.name || state.user.username)}</b><span>${esc(roleLabel(state.user.role))}${isGuest ? ' · 免登录' : ''}</span></div>
          ${isGuest ? '<a class="out" id="btnLogin" href="#/login">登录</a>' : '<div class="out" id="btnLogout">退出</div>'}
        </div>
      </aside>
      <div class="main">
        <div class="topbar"><div class="crumb" id="crumb">工作台</div><div class="spacer"></div>
          <div class="tiny" id="topInfo">${state.user.role === 'admin' ? '管理员：默认查看全部成员工作台，可按成员切换' : (isWh ? '仓库账号：只显示交到仓库的送货单，可接收、编辑、打印、完成' : '当前只显示你自己的客户、货品、单据和文件')}</div></div>
        <div class="content" id="view"></div>
      </div>
    </div>`;
    if (isGuest) {
        const b = document.getElementById('btnLogin');
        if (b)
            b.onclick = () => { location.hash = '#/login'; };
    }
    else {
        if (state.onLogout)
            document.getElementById('btnLogout').onclick = state.onLogout;
    }
    /* 点头像 / 名字进个人中心（仓库账号也能进，进去能改皮肤） */
    ['btnMe', 'whoMe'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
            el.onclick = () => { location.hash = '#/me'; };
            if (el.tagName !== 'BUTTON')
                el.style.cursor = 'pointer';
        }
    });
    /* 手机端：汉堡按钮收起/展开整块导航 */
    const shellEl = document.querySelector('.shell');
    const btnNav = document.getElementById('btnNav');
    if (btnNav && shellEl) {
        btnNav.onclick = () => {
            const open = shellEl.classList.toggle('nav-open');
            btnNav.setAttribute('aria-expanded', open ? 'true' : 'false');
        };
        document.querySelectorAll('.nav a.nav-item').forEach((a) => {
            a.addEventListener('click', () => {
                shellEl.classList.remove('nav-open');
                btnNav.setAttribute('aria-expanded', 'false');
            });
        });
    }
    /* 点击分组标题只折叠/展开，不跳转 */
    document.querySelectorAll('[data-navgroup]').forEach((g) => {
        const head = g.querySelector('.nav-group-head');
        if (!head)
            return;
        head.onclick = () => {
            const open = g.classList.toggle('open');
            head.setAttribute('aria-expanded', open ? 'true' : 'false');
            navSaveOpen(g.dataset.navgroup, open);
        };
    });
}
function setNav(key, crumb) {
    const k = state.user && state.user.role === 'warehouse' && ['docs', 'doc', 'doc/edit', 'print'].includes(key)
        ? 'warehouse' : key;
    if (state.onShellNav && state.onShellNav(k, crumb || ''))
        return;
    document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === k));
    /* 子项在选中时把所在分组点亮；分组没被手动收起过就自动展开 */
    document.querySelectorAll('[data-navgroup]').forEach((g) => {
        const head = g.querySelector('.nav-group-head');
        const on = !!g.querySelector('[data-nav].active');
        if (head)
            head.classList.toggle('active', on);
        const collapsedByUser = navOpenMap()[g.dataset.navgroup] === false;
        if (on && !collapsedByUser && !g.classList.contains('open')) {
            g.classList.add('open');
            if (head)
                head.setAttribute('aria-expanded', 'true');
        }
    });
    const c = document.getElementById('crumb');
    if (c)
        c.textContent = crumb || '';
}
/* 头像或名字变了：只换侧栏那两处，不整壳重绘，菜单展开状态和滚动位置都不动 */
function refreshUserBox() {
    if (!state.user)
        return;
    if (state.onShellUser && state.onShellUser())
        return;
    const el = document.getElementById('btnMe');
    if (el) {
        const has = !!state.user.avatar;
        el.classList.toggle('has-img', has);
        el.innerHTML = has
            ? `<img src="${esc(avatarUrl(state.user.id, state.user.avatar))}" alt="${esc(state.user.name || state.user.username)}">`
            : esc((state.user.name || state.user.username || '?').slice(0, 1));
    }
    const who = document.getElementById('whoMe');
    if (who) {
        const isGuest = state.user.role === 'guest';
        who.innerHTML = `<b>${esc(state.user.name || state.user.username)}</b><span>${esc(roleLabel(state.user.role))}${isGuest ? ' · 免登录' : ''}</span>`;
    }
}
function view(html, navKey, crumb) {
    const v = document.getElementById('view');
    if (v)
        v.innerHTML = html;
    /* 页面里已经有自己的大标题（.page-head）时，顶栏不再重复同一句，整条也收起来；
       单据详情这类二级页没有 page-head，仍靠顶栏显示「单据中心 / 详情」 */
    const hasPageHead = !!(v && v.querySelector('.page-head'));
    setNav(navKey, hasPageHead ? '' : crumb);
    setTopbar(hasPageHead);
    window.scrollTo({ top: 0 });
    return v;
}
/* 只换面包屑，不动高亮（游客点受限页面时老路由就是这么用的） */
function setCrumb(text) {
    if (state.onShellCrumb && state.onShellCrumb(text || ''))
        return;
    const c = document.getElementById('crumb');
    if (c)
        c.textContent = text || '';
}
/* 顶栏收起 / 展开：Svelte 外壳改状态，老外壳直接动 DOM */
function setTopbar(hidden) {
    if (state.onShellTopbar && state.onShellTopbar(!!hidden))
        return;
    const bar = document.querySelector('.topbar');
    if (bar)
        bar.hidden = !!hidden;
}
export { loadBase, NAV, renderShell, setNav, view, setCrumb, setTopbar, refreshUserBox };
