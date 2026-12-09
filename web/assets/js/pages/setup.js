/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
// @ts-nocheck — 待类型化（本文件仍是原生写法，仅做转译）
/* 首次部署安装向导：系统信息 → 登录方式 → 管理员账户 → 数据库 → 公司抬头
   只在 app_settings.installed 不是 1 的时候出现，装完就再也不弹。 */
import { app, esc, api, toast } from '../core.js';
const STEPS = ['系统信息', '登录方式', '管理员账户', '数据库', '公司抬头'];
const draft = {
    sys_name: 'CRM系统',
    sys_sub: '报价 · 合同 · 送货单',
    logo: '',
    auth_mode: 'open',
    admin_confirm: 2,
    admin_username: 'admin',
    admin_name: '系统管理员',
    admin_password: '',
    admin_password2: '',
    db_mode: 'internal',
    db_path: '',
    db_host: '',
    db_port: 3306,
    db_user: 'root',
    db_password: '',
    db_name: 'crm',
    companies: [{ code: '', name: '', short_name: '', phone: '', addr: '' }],
};
let step = 0;
let busy = false;
let dbTest = null;
/* 和后台 markOf 一致的取字规则：英文名取前 3 个字母，中文名取前 2 个字 */
const markOf = (name) => {
    const s = String(name || '').trim();
    const latin = s.match(/^[A-Za-z]{2,}/);
    return latin ? latin[0].slice(0, 3).toUpperCase() : Array.from(s || 'C').slice(0, 2).join('');
};
const logoBlock = () => (draft.logo
    ? `<div class="setup-logo has-img"><img src="${draft.logo}" alt=""></div>`
    : `<div class="setup-logo">${esc(markOf(draft.sys_name))}</div>`);
/* 上传的图先压到 256px 以内再转 dataURL，手机拍的那种几 MB 的原图也能过 */
function pickImage(file) {
    return new Promise((resolve, reject) => {
        if (!file)
            return reject(new Error('没有选图'));
        if (!/^image\//.test(file.type))
            return reject(new Error('只支持图片文件'));
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const max = 256;
            const scale = Math.min(1, max / Math.max(img.width, img.height));
            const w = Math.max(1, Math.round(img.width * scale));
            const h = Math.max(1, Math.round(img.height * scale));
            const cv = document.createElement('canvas');
            cv.width = w;
            cv.height = h;
            cv.getContext('2d').drawImage(img, 0, 0, w, h);
            URL.revokeObjectURL(url);
            resolve(cv.toDataURL('image/png'));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('这张图读不出来，换一张')); };
        img.src = url;
    });
}
const bodyOf = [
    /* 1. 系统信息 */
    () => `<p class="setup-lead">下面这些会出现在登录页、侧栏和打印的单据上，装好后也能在「系统设置」里改。</p>
    <div class="setup-grid">
      <div class="field"><label>系统名称</label><input class="input" id="fSysName" maxlength="40" value="${esc(draft.sys_name)}" placeholder="例如 安驰集中管理系统"></div>
      <div class="field"><label>副标题（可选）</label><input class="input" id="fSysSub" maxlength="60" value="${esc(draft.sys_sub)}" placeholder="例如 报价 · 合同 · 送货单"></div>
    </div>
    <div class="setup-logo-row">
      ${logoBlock()}
      <div>
        <label class="btn" for="fLogo">选择系统 Logo</label>
        <input type="file" id="fLogo" accept="image/*" hidden>
        ${draft.logo ? '<button class="btn" type="button" id="fLogoClear">去掉 Logo</button>' : ''}
        <div class="setup-tip">PNG / JPG 都行，最好方形；不传就用系统名称前两个字当图标。</div>
      </div>
    </div>`,
    /* 2. 登录方式 */
    () => `<p class="setup-lead">决定所有人怎么登录。这一项之后可以在「系统设置」里改。</p>
    <label class="pick ${draft.auth_mode === 'open' ? 'on' : ''}">
      <input type="radio" name="fAuth" value="open" ${draft.auth_mode === 'open' ? 'checked' : ''}>
      <div><b>免密码登录（现在就在用的方式）</b>
        <span>只输用户名就能进，谁都不用记密码。管理员多一道保险：要连续输入几次用户名才放行，普通用户输一次就进。</span></div>
    </label>
    <label class="pick ${draft.auth_mode === 'password' ? 'on' : ''}">
      <input type="radio" name="fAuth" value="password" ${draft.auth_mode === 'password' ? 'checked' : ''}>
      <div><b>需要密码登录</b>
        <span>常规账号 + 密码，注册新账号也要设密码。内网多人共用、或者机器放在公共区域时用这个。</span></div>
    </label>
    <div id="confirmBox" class="setup-sub-box" ${draft.auth_mode === 'open' ? '' : 'hidden'}>
      <div class="field" style="max-width:260px"><label>管理员需要连续登录几次才进得去</label>
        <select class="input" id="fConfirm">
          ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}" ${Number(draft.admin_confirm) === n ? 'selected' : ''}>${n} 次${n === 1 ? '（和普通用户一样，只要 1 次）' : ''}</option>`).join('')}
        </select>
      </div>
      <div class="setup-tip">普通用户不受影响，永远输 1 次用户名就进。</div>
    </div>`,
    /* 3. 管理员账户 */
    () => `<p class="setup-lead">这是这台系统的第一个账号，角色固定为管理员，能进用户管理、系统设置和系统日志。</p>
    <div class="setup-grid">
      <div class="field"><label>登录用户名</label><input class="input" id="fAdminUser" maxlength="24" value="${esc(draft.admin_username)}" placeholder="例如 admin" autocomplete="off"></div>
      <div class="field"><label>显示名称</label><input class="input" id="fAdminName" maxlength="40" value="${esc(draft.admin_name)}" placeholder="例如 系统管理员"></div>
    </div>
    ${draft.auth_mode === 'password' ? `<div class="setup-grid">
      <div class="field"><label>登录密码</label><input class="input" id="fAdminPwd" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位"></div>
      <div class="field"><label>再输一遍</label><input class="input" id="fAdminPwd2" type="password" maxlength="64" autocomplete="new-password" placeholder="两次要一致"></div>
    </div>` : `<div class="setup-tip">当前选的是免密码登录，这里不用设密码；以后想改成密码登录，在「系统设置」里切换时再设。</div>`}
    <div class="setup-tip">用户名支持中文、字母、数字、下划线、点或短横，2–24 位。</div>`,
    /* 4. 数据库 */
    () => `<p class="setup-lead">数据放哪里。默认内置数据库，装完就能用，不用另装任何东西。</p>
    <label class="pick ${draft.db_mode === 'internal' ? 'on' : ''}">
      <input type="radio" name="fDb" value="internal" ${draft.db_mode === 'internal' ? 'checked' : ''}>
      <div><b>内置数据库（SQLite，推荐）</b>
        <span>数据就一个文件，跟着程序走，备份直接拷走。${draft.db_path ? `<br><i class="mono">${esc(draft.db_path)}</i>` : ''}</span></div>
    </label>
    <label class="pick ${draft.db_mode === 'mysql' ? 'on' : ''}">
      <input type="radio" name="fDb" value="mysql" ${draft.db_mode === 'mysql' ? 'checked' : ''}>
      <div><b>外置数据库（MySQL / MariaDB）</b>
        <span>数据放在你自己的数据库服务器上，填地址、端口、库名和账号。</span></div>
    </label>
    <div id="dbBox" class="setup-sub-box" ${draft.db_mode === 'mysql' ? '' : 'hidden'}>
      <div class="setup-grid">
        <div class="field"><label>地址</label><input class="input" id="fDbHost" value="${esc(draft.db_host)}" placeholder="192.168.1.10"></div>
        <div class="field"><label>端口</label><input class="input" id="fDbPort" type="number" min="1" max="65535" value="${esc(draft.db_port)}" placeholder="3306"></div>
        <div class="field"><label>库名</label><input class="input" id="fDbName" value="${esc(draft.db_name)}" placeholder="crm"></div>
        <div class="field"><label>账号</label><input class="input" id="fDbUser" value="${esc(draft.db_user)}" placeholder="root"></div>
        <div class="field"><label>密码</label><input class="input" id="fDbPwd" type="password" value="${esc(draft.db_password)}" autocomplete="new-password"></div>
      </div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <button class="btn" type="button" id="fDbTest">测试端口</button>
        <span id="dbTestMsg" class="setup-tip">${dbTest ? esc(dbTest.message) : ''}</span>
      </div>
      <div class="setup-warn">
        <b>这一步要说明白：</b>本版向导只把 MySQL 的地址、端口和账号保存下来（存到 <i class="mono">data/db.json</i>）并校验端口通不通；数据层现在还写在内置 SQLite 里。
        真正换成 MySQL 读写要做一次底层改造（现有代码全是同步 SQL，MySQL 驱动是异步的），改造完成后改配置就能切过去，数据结构不用重来。
      </div>
    </div>`,
    /* 5. 公司抬头 */
    () => `<p class="setup-lead">这些就是单据上盖章的公司主体（抬头）。<b>安装时会清掉内置的「捷信通 / 悦智乐 / 安驰」，只留你在这里填的。</b></p>
    <div id="coList">${draft.companies.map((c, i) => coRowHtml(c, i)).join('')}</div>
    <button class="btn" type="button" id="coAdd">＋ 再添一家</button>
    <div class="setup-tip">公司代码是单号前缀（2–6 位大写字母，例如 AC），开单后不建议再改。</div>`,
];
function coRowHtml(c, i) {
    return `<div class="co-row" data-i="${i}">
    <div class="field"><label>公司代码</label><input class="input" data-k="code" maxlength="6" value="${esc(c.code)}" placeholder="AC"></div>
    <div class="field wide"><label>公司全称</label><input class="input" data-k="name" maxlength="120" value="${esc(c.name)}" placeholder="苏州××电子科技有限公司"></div>
    <div class="field"><label>简称</label><input class="input" data-k="short_name" maxlength="40" value="${esc(c.short_name)}" placeholder="安驰"></div>
    <div class="field"><label>电话</label><input class="input" data-k="phone" maxlength="60" value="${esc(c.phone)}" placeholder="0512-····"></div>
    <div class="field widest"><label>地址</label><input class="input" data-k="addr" maxlength="200" value="${esc(c.addr)}" placeholder="选填"></div>
    ${draft.companies.length > 1 ? `<button class="btn danger ghost" type="button" data-del="${i}">删掉</button>` : ''}
  </div>`;
}
function paint() {
    app.innerHTML = `<div class="setup-wrap"><div class="setup-card">
    <div class="setup-head">
      ${logoBlock()}
      <div><h1>${esc(draft.sys_name || '系统安装向导')}</h1>
        <div class="setup-sub">第一次部署，5 步配好就能用</div></div>
    </div>
    <div class="setup-steps">${STEPS.map((s, i) => `<div class="sstep ${i === step ? 'on' : ''} ${i < step ? 'done' : ''}"><i>${i < step ? '✓' : i + 1}</i><span>${s}</span></div>`).join('')}</div>
    <div class="setup-body">${bodyOf[step]()}</div>
    <div class="setup-foot">
      <div class="setup-hint" id="suHint"></div>
      <div class="spacer"></div>
      ${step > 0 ? '<button class="btn" id="suPrev" type="button">上一步</button>' : ''}
      ${step < STEPS.length - 1
        ? '<button class="btn primary" id="suNext" type="button">下一步</button>'
        : '<button class="btn primary" id="suDone" type="button">开始安装</button>'}
    </div>
  </div></div>`;
    bind();
}
function hint(msg) {
    const el = document.getElementById('suHint');
    if (el)
        el.textContent = msg || '';
}
/* 把当前这一步输入框里的值收回 draft */
function collect() {
    const val = (id) => { const el = document.getElementById(id); return el ? el.value : ''; };
    if (step === 0) {
        draft.sys_name = val('fSysName').trim();
        draft.sys_sub = val('fSysSub').trim();
    }
    else if (step === 1) {
        const r = document.querySelector('input[name="fAuth"]:checked');
        draft.auth_mode = r ? r.value : 'open';
        draft.admin_confirm = Number(val('fConfirm')) || draft.admin_confirm || 2;
    }
    else if (step === 2) {
        draft.admin_username = val('fAdminUser').trim();
        draft.admin_name = val('fAdminName').trim();
        if (draft.auth_mode === 'password') {
            draft.admin_password = val('fAdminPwd');
            draft.admin_password2 = val('fAdminPwd2');
        }
    }
    else if (step === 3) {
        const r = document.querySelector('input[name="fDb"]:checked');
        draft.db_mode = r ? r.value : 'internal';
        draft.db_host = val('fDbHost').trim();
        draft.db_port = Number(val('fDbPort')) || 3306;
        draft.db_name = val('fDbName').trim();
        draft.db_user = val('fDbUser').trim();
        draft.db_password = val('fDbPwd');
    }
    else if (step === 4) {
        document.querySelectorAll('.co-row').forEach((row, i) => {
            const c = draft.companies[i] || {};
            row.querySelectorAll('[data-k]').forEach((inp) => { c[inp.dataset.k] = inp.value.trim(); });
            draft.companies[i] = c;
        });
    }
}
function check() {
    if (step === 0) {
        if (!draft.sys_name)
            return '先填系统名称';
    }
    else if (step === 2) {
        const u = draft.admin_username;
        if (u.length < 2 || u.length > 24)
            return '用户名要 2–24 位';
        if (draft.auth_mode === 'password') {
            if (draft.admin_password.length < 4)
                return '管理员密码至少 4 位';
            if (draft.admin_password !== draft.admin_password2)
                return '两次输入的密码不一样';
        }
    }
    else if (step === 3) {
        if (draft.db_mode === 'mysql') {
            if (!draft.db_host)
                return '填一下数据库地址';
            if (!draft.db_user)
                return '填一下数据库账号';
            if (!draft.db_name)
                return '填一下库名';
            if (!(draft.db_port > 0 && draft.db_port < 65536))
                return '端口要在 1–65535 之间';
        }
    }
    else if (step === 4) {
        const list = draft.companies.filter((c) => c.code || c.name);
        if (!list.length)
            return '至少填一家公司抬头';
        for (const c of list) {
            if (!/^[A-Za-z]{2,6}$/.test(c.code))
                return `公司代码「${c.code || '空'}」要 2–6 位字母`;
            if (!c.name)
                return '公司全称不能空';
        }
    }
    return '';
}
function bind() {
    const on = (id, ev, fn) => { const el = document.getElementById(id); if (el)
        el.addEventListener(ev, fn); };
    on('suPrev', 'click', () => { collect(); step = Math.max(0, step - 1); paint(); });
    on('suNext', 'click', () => {
        collect();
        const msg = check();
        if (msg) {
            hint(msg);
            return;
        }
        step = Math.min(STEPS.length - 1, step + 1);
        paint();
    });
    on('suDone', 'click', submit);
    if (step === 1) {
        document.querySelectorAll('input[name="fAuth"]').forEach((r) => r.addEventListener('change', () => {
            collect();
            paint();
        }));
    }
    if (step === 3) {
        document.querySelectorAll('input[name="fDb"]').forEach((r) => r.addEventListener('change', () => {
            draft.db_host = draft.db_host || '';
            collect();
            paint();
        }));
        on('fDbTest', 'click', async () => {
            collect();
            const el = document.getElementById('dbTestMsg');
            if (el)
                el.textContent = '正在连…';
            try {
                const r = await api('/setup/test-db', { method: 'POST', body: { host: draft.db_host, port: draft.db_port } });
                dbTest = r;
                if (el)
                    el.textContent = (r.ok ? '端口通了，' : '连不上：') + r.message + `（${r.ms}ms）`;
            }
            catch (e) {
                if (el)
                    el.textContent = e.message;
            }
        });
    }
    if (step === 4) {
        on('coAdd', 'click', () => {
            collect();
            draft.companies.push({ code: '', name: '', short_name: '', phone: '', addr: '' });
            paint();
        });
        document.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
            collect();
            draft.companies.splice(Number(b.dataset.del), 1);
            if (!draft.companies.length)
                draft.companies.push({ code: '', name: '', short_name: '', phone: '', addr: '' });
            paint();
        }));
    }
    if (step === 0) {
        const file = document.getElementById('fLogo');
        if (file)
            file.addEventListener('change', async () => {
                try {
                    draft.logo = await pickImage(file.files && file.files[0]);
                    paint();
                }
                catch (e) {
                    hint(e.message);
                }
            });
        on('fLogoClear', 'click', () => { draft.logo = ''; paint(); });
        const nameInp = document.getElementById('fSysName');
        if (nameInp)
            nameInp.addEventListener('input', () => {
                const lg = document.querySelector('.setup-logo');
                if (lg && !draft.logo)
                    lg.textContent = markOf(nameInp.value.trim());
            });
    }
}
function doneScreen(r) {
    const auth = r.admin.auth_mode === 'password'
        ? '登录需要密码'
        : `免密登录，管理员要连续输 ${r.admin.confirm_times} 次用户名`;
    app.innerHTML = `<div class="setup-wrap"><div class="setup-card done">
    ${logoBlock()}
    <h1>装好了</h1>
    <p class="setup-lead">${esc(draft.sys_name)} 已经可以直接用，数据写在这台机器上。</p>
    <div class="setup-summary">
      <div><span>管理员</span><b>${esc(r.admin.username)}${r.admin.name && r.admin.name !== r.admin.username ? '（' + esc(r.admin.name) + '）' : ''}</b></div>
      <div><span>登录方式</span><b>${esc(auth)}</b></div>
      <div><span>公司抬头</span><b>${esc(r.companies.join('、'))}</b></div>
      <div><span>数据库</span><b>${r.db.mode === 'mysql' ? '内置 SQLite（MySQL 参数已保存，待接入）' : '内置 SQLite'}</b></div>
    </div>
    <button class="btn primary" id="toLogin" style="padding:10px 22px">去登录</button>
  </div></div>`;
    const go = document.getElementById('toLogin');
    if (go)
        go.onclick = () => {
            location.hash = '#/login';
            location.reload();
        };
}
async function submit() {
    if (busy)
        return;
    collect();
    const msg = check();
    if (msg) {
        hint(msg);
        return;
    }
    busy = true;
    const btn = document.getElementById('suDone');
    if (btn) {
        btn.disabled = true;
        btn.textContent = '正在安装…';
    }
    const list = draft.companies.filter((c) => c.code && c.name);
    try {
        const r = await api('/setup', {
            method: 'POST',
            timeout: 120000,
            body: {
                sys_name: draft.sys_name,
                sys_sub: draft.sys_sub,
                logo: draft.logo,
                auth_mode: draft.auth_mode,
                admin_confirm: draft.admin_confirm,
                admin: { username: draft.admin_username, name: draft.admin_name, password: draft.admin_password },
                db: draft.db_mode === 'mysql' ? {
                    mode: 'mysql', host: draft.db_host, port: draft.db_port, user: draft.db_user, password: draft.db_password, database: draft.db_name,
                } : { mode: 'internal' },
                companies: list,
            },
        });
        doneScreen(r);
    }
    catch (e) {
        busy = false;
        if (btn) {
            btn.disabled = false;
            btn.textContent = '开始安装';
        }
        const timedOut = e && (e.name === 'AbortError' || /abort/i.test(e.message || ''));
        const msg = timedOut
            ? '服务两分钟没响应：先看启动窗口是不是被鼠标选中了（点一下窗口按 Esc），窗口关了也会这样。也可以直接刷新页面，能进登录页就说明其实已经装好了'
            : e.message;
        hint(msg);
        toast(msg, true);
    }
}
export function renderSetup(status) {
    const brand = (status && status.brand) || {};
    const d = (status && status.defaults) || {};
    draft.sys_name = brand.sys_name || d.sys_name || 'CRM系统';
    draft.sys_sub = brand.sys_sub || d.sys_sub || '报价 · 合同 · 送货单';
    draft.logo = brand.sys_logo || '';
    draft.admin_username = d.admin_username || 'admin';
    draft.admin_name = d.admin_name || '系统管理员';
    draft.db_path = d.db_path || '';
    step = 0;
    busy = false;
    dbTest = null;
    paint();
}
