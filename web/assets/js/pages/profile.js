/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
// @ts-nocheck — 待类型化（本文件仍是原生写法，仅做转译）
/* 个人中心：头像 / 我的本月 / 开单默认值 / 界面偏好 / 我的文件 / 皮肤配色 */
import { state, api, esc, toast, modal, fmt, roleLabel, avatarUrl, SKINS, applySkin, rerender, applyUi, UI_FONTS, UI_DENSITIES, UI_LANDINGS, } from '../core.js';
import { view, refreshUserBox } from '../shell.js';
/* 文件大小：内部统一按 1024 进位，显示一位小数，大文件用 MB */
function fmtSize(n) {
    const v = Number(n) || 0;
    if (v >= 1024 * 1024 * 1024)
        return (v / 1024 / 1024 / 1024).toFixed(1) + ' GB';
    if (v >= 1024 * 1024)
        return (v / 1024 / 1024).toFixed(1) + ' MB';
    if (v >= 1024)
        return Math.round(v / 1024) + ' KB';
    return v + ' B';
}
/* 把用户选的图居中裁成 512×512 JPEG，手机直出的大图也能一次传上去 */
function squareBlob(file, size = 512) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            try {
                const s = Math.min(img.naturalWidth, img.naturalHeight);
                const sx = (img.naturalWidth - s) / 2;
                const sy = (img.naturalHeight - s) / 2;
                const c = document.createElement('canvas');
                c.width = size;
                c.height = size;
                const g = c.getContext('2d');
                g.fillStyle = '#ffffff';
                g.fillRect(0, 0, size, size);
                g.drawImage(img, sx, sy, s, s, 0, 0, size, size);
                c.toBlob((b) => { URL.revokeObjectURL(url); b ? resolve(b) : reject(new Error('图片处理失败')); }, 'image/jpeg', 0.9);
            }
            catch (e) {
                URL.revokeObjectURL(url);
                reject(e);
            }
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('这个文件不是能识别的图片')); };
        img.src = url;
    });
}
/* 把 state.user 里的默认值整体带上，避免只改一项把别的清空 */
async function savePrefs(patch) {
    const u = state.user || {};
    const body = {
        def_company: u.def_company || 0,
        def_addr: u.def_addr || '',
        def_agent: u.def_agent || '',
        ui_font: u.ui_font || 'normal',
        ui_density: u.ui_density || 'normal',
        ui_landing: u.ui_landing || '',
        ...patch,
    };
    const r = await api('/auth/prefs', { method: 'PUT', body });
    state.user = { ...u, ...r };
    applyUi(r);
    return state.user;
}
async function pageProfile() {
    const u = state.user || {};
    const isGuest = u.role === 'guest';
    const isWarehouse = u.role === 'warehouse';
    let cur = SKINS.some((s) => s.key === (u.skin || 'blue')) ? (u.skin || 'blue') : 'blue';
    const initial = esc((u.name || u.username || '?').slice(0, 1));
    const stats = await api('/me/stats').catch(() => null);
    /* ----- 皮肤 ----- */
    const swatches = SKINS.map((s) => `
    <button type="button" class="skin-card${s.key === cur ? ' on' : ''}" data-skin="${s.key}" style="--dot:${s.dot}">
      <span class="skin-swatch"><i></i><i></i><i></i></span>
      <b>${esc(s.label)}</b>
      <em>${esc(s.desc)}</em>
      <span class="skin-check">已使用</span>
    </button>`).join('');
    /* ----- 我的本月 ----- */
    const m = stats && stats.mine ? stats.mine : { quote: {}, contract: {}, delivery: {} };
    const kpi = (label, count, amount, unit) => `
    <div class="me-kpi">
      <span>${esc(label)}</span>
      ${count == null
        ? `<b class="big">¥ ${fmt(amount || 0)}</b>`
        : `<b>${count}<i>${unit || '张'}</i></b><em>${amount == null ? '' : (amount ? '¥ ' + fmt(amount) : '¥ 0')}</em>`}
    </div>`;
    const follow = (stats && stats.follow) || { quote_no_contract: 0, contract_no_delivery: 0 };
    const wh = stats && stats.warehouse;
    const meStats = stats ? `
    <div class="me-kpis">
      ${kpi('报价单', m.quote.count, m.quote.amount)}
      ${kpi('销售合同', m.contract.count, m.contract.amount)}
      ${kpi('送货单', m.delivery.count, null)}
      ${kpi('合同累计', null, stats.contract_total, '')}
    </div>
    <div class="me-rows">
      <div><span>报价还没转合同</span><b class="${follow.quote_no_contract ? 'warn' : ''}">${follow.quote_no_contract} 张</b></div>
      <div><span>合同还没送货</span><b class="${follow.contract_no_delivery ? 'warn' : ''}">${follow.contract_no_delivery} 张</b></div>
      <div><span>我的客户 / 货品</span><b>${stats.customers} / ${stats.products}</b></div>
      ${wh ? `<div><span>仓库待接收 / 处理中</span><b class="${wh.pending ? 'warn' : ''}">${wh.pending} / ${wh.received}</b></div>` : ''}
    </div>` : '<div class="empty"><b>统计数据读取失败</b>稍后刷新页面再试</div>';
    /* ----- 开单默认值 ----- */
    const companies = state.companies || [];
    const coOpts = ['<option value="0">不指定（用第一个公司抬头）</option>']
        .concat(companies.map((c) => `<option value="${c.id}"${Number(u.def_company) === c.id ? ' selected' : ''}>${esc(c.short_name || c.name)}</option>`))
        .join('');
    /* ----- 界面偏好 ----- */
    const seg = (group, list, current) => `<div class="seg" data-group="${group}">${list.map((it) => `
      <button type="button" class="seg-btn${it.key === current ? ' on' : ''}" data-val="${esc(it.key)}" title="${esc(it.desc)}">${esc(it.label)}</button>`).join('')}</div>`;
    const landingOpts = UI_LANDINGS.map((l) => `<option value="${esc(l.key)}"${l.key === (u.ui_landing || '') ? ' selected' : ''}>${esc(l.label)}</option>`).join('');
    /* ----- 我的文件 ----- */
    const needPwd = (((state.meta && state.meta.brand) || state.brand || {}).auth_mode) === 'password';
    const f = (stats && stats.files) || { count: 0, size: 0, biggest: [] };
    const fileList = f.biggest.length
        ? f.biggest.map((x) => `<div class="me-file"><span class="nm" title="${esc(x.name)}">${esc(x.name)}</span><b>${fmtSize(x.size)}</b></div>`).join('')
        : '<div class="me-file empty-line">还没有上传过文件</div>';
    const v = view(`<div class="page-head"><div><h2>个人中心</h2><div class="desc">头像、默认值和界面偏好都是你自己的，别人登录看到的是他们自己的设置</div></div></div>
    <div class="profile-grid">
      <div class="card profile-card">
        <button type="button" class="profile-ava${u.avatar ? ' has-img' : ''}" id="btnAva" title="${u.avatar ? '点击更换头像' : '点击上传头像'}">
          ${u.avatar ? `<img src="${esc(avatarUrl(u.id, u.avatar))}" alt="${esc(u.name || u.username || '头像')}">` : initial}
          <span class="ava-mask">换头像</span>
        </button>
        <input type="file" id="avaInput" accept="image/jpeg,image/png,image/webp,image/gif" hidden>
        <div class="ava-hint">点图片换头像 · 支持 JPG / PNG / WebP / GIF，自动裁成 512×512 方图</div>
        ${u.avatar ? '<button type="button" class="ava-del" id="btnAvaDel">移除头像</button>' : ''}
        <div class="profile-who">
          <b>${esc(u.name || u.username || '')}</b>
          <span>${esc(roleLabel(u.role))}${isGuest ? ' · 临时身份' : ''}</span>
        </div>
        <div class="profile-kv">
          <div><span>用户名</span><b>${esc(u.username || '—')}</b></div>
          <div><span>身份</span><b>${esc(roleLabel(u.role))}</b></div>
          <div><span>电话</span><b>${esc(u.phone || '—')}</b></div>
        </div>
        <div class="profile-acts">
          <button type="button" class="btn sm" id="btnEditMe">编辑我的资料</button>
          ${isGuest ? '<a class="btn primary" href="#/login">注册账号，保存这些数据</a>' : '<button class="btn sm" id="btnLogoutMe">退出登录</button>'}
        </div>
        ${isGuest ? '<div class="profile-tip">你现在是游客身份，数据只跟这台浏览器绑定；注册后头像、皮肤和这些设置都会跟账号走。</div>' : ''}
      </div>

      <div class="me-right">
        <div class="card me-wide">
          <h3>我这个月</h3>
          <div class="card-sub">${stats ? esc(stats.month) : ''} · 只算我名下的单，已取消的不计入金额</div>
          ${meStats}
        </div>

        <div class="card me-wide">
          <h3>开单默认值</h3>
          <div class="card-sub">新建单据时自动带出，省得每张单都重选一遍</div>
          <div class="grid2">
            <div class="field"><label>默认公司抬头</label><select class="input" id="pfCompany">${coOpts}</select></div>
            <div class="field"><label>默认经办人</label><input class="input" id="pfAgent" maxlength="40" value="${esc(u.def_agent || '')}" placeholder="如 李楠，送货单经办人自动填这个"></div>
            <div class="field span2"><label>常用收货地址</label><input class="input" id="pfAddr" maxlength="120" value="${esc(u.def_addr || '')}" placeholder="新建合同时先垫在乙方地址，选了客户档案会自动换成客户自己的"></div>
          </div>
          <div class="me-actions"><button class="btn primary sm" id="btnSaveDocPrefs">保存默认值</button><span class="tiny">条款模板在开单页的条款面板里设默认，新建时自动套用</span></div>
        </div>

        <div class="card">
          <h3>界面偏好</h3>
          <div class="card-sub">改完立即生效，存在账号里，换电脑也是这套</div>
          <div class="ds-row"><span>字号</span>${seg('font', UI_FONTS, u.ui_font || 'normal')}</div>
          <div class="ds-row"><span>表格</span>${seg('density', UI_DENSITIES, u.ui_density || 'normal')}</div>
          ${isWarehouse ? '' : `<div class="ds-row"><span>登录后</span><select class="input ds-select" id="pfLanding">${landingOpts}</select></div>`}
        </div>

        ${needPwd ? `<div class="card">
          <h3>登录密码</h3>
          <div class="card-sub">改完下次登录就用新密码</div>
          <div class="field"><label>原密码</label><input class="input" id="pfPwdOld" type="password" autocomplete="current-password"></div>
          <div class="field"><label>新密码</label><input class="input" id="pfPwdNew" type="password" autocomplete="new-password" placeholder="至少 4 位"></div>
          <button class="btn sm primary" id="pfPwdSave">保存密码</button>
        </div>` : ''}

        <div class="card">
          <h3>我的文件</h3>
          <div class="card-sub">${f.count} 个文件 · 共 ${fmtSize(f.size)}</div>
          <div class="me-files">${fileList}</div>
          <div class="me-actions"><a class="btn sm" href="#/files">去文件库</a><span class="tiny">删除入口在文件库里</span></div>
        </div>

        <div class="card me-wide">
          <h3>皮肤配色</h3>
          <div class="card-sub">点一下立即换色，已保存到账号，换电脑登录还是这套颜色</div>
          <div class="skin-grid">${swatches}</div>
        </div>
      </div>
    </div>`, 'me', '个人中心');
    /* ----- 头像 ----- */
    const input = v.querySelector('#avaInput');
    const pick = v.querySelector('#btnAva');
    pick.onclick = () => input.click();
    input.onchange = async () => {
        const file = input.files && input.files[0];
        input.value = '';
        if (!file)
            return;
        if (!/^image\//.test(file.type)) {
            toast('请选择图片文件', true);
            return;
        }
        pick.classList.add('busy');
        try {
            const blob = await squareBlob(file);
            const fd = new FormData();
            fd.append('file', blob, 'avatar.jpg');
            const r = await api('/auth/avatar', { method: 'POST', body: fd });
            if (state.user)
                state.user.avatar = r.avatar || '';
            refreshUserBox();
            toast('头像已更新');
            rerender();
        }
        catch (err) {
            pick.classList.remove('busy');
            toast('头像没传上去：' + err.message, true);
        }
    };
    const del = v.querySelector('#btnAvaDel');
    if (del)
        del.onclick = async () => {
            del.disabled = true;
            try {
                await api('/auth/avatar', { method: 'DELETE' });
                if (state.user)
                    state.user.avatar = '';
                refreshUserBox();
                toast('已恢复默认头像');
                rerender();
            }
            catch (err) {
                del.disabled = false;
                toast('移除失败：' + err.message, true);
            }
        };
    /* ----- 编辑我的资料 ----- */
    v.querySelector('#btnEditMe').onclick = () => {
        const m2 = modal({
            title: '编辑我的资料',
            body: `<div class="field"><label>显示名称</label><input class="input" id="pfName" maxlength="40" value="${esc(u.name || '')}" placeholder="留空就显示用户名"></div>
        <div class="field" style="margin-top:10px"><label>电话</label><input class="input" id="pfPhone" maxlength="60" value="${esc(u.phone || '')}" placeholder="方便同事联系，也是开单默认联系电话"></div>
        <div class="tiny" style="margin-top:10px">用户名（${esc(u.username || '')}）是登录标识，不能在这里改。</div>`,
            footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="pfSaveMe">保存</button>',
        });
        m2.root.querySelector('#pfSaveMe').onclick = async () => {
            const name = m2.root.querySelector('#pfName').value.trim();
            const phone = m2.root.querySelector('#pfPhone').value.trim();
            try {
                const r = await api('/auth/profile', { method: 'PUT', body: { name, phone } });
                state.user = { ...state.user, ...r };
                refreshUserBox();
                m2.close();
                toast('资料已保存');
                rerender();
            }
            catch (err) {
                toast('保存失败：' + err.message, true);
            }
        };
    };
    /* ----- 保存开单默认值 ----- */
    v.querySelector('#btnSaveDocPrefs').onclick = async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        try {
            await savePrefs({
                def_company: Number(v.querySelector('#pfCompany').value) || 0,
                def_agent: v.querySelector('#pfAgent').value.trim(),
                def_addr: v.querySelector('#pfAddr').value.trim(),
            });
            toast('开单默认值已保存，下次新建单据就会带出');
        }
        catch (err) {
            toast('保存失败：' + err.message, true);
        }
        finally {
            btn.disabled = false;
        }
    };
    /* ----- 界面偏好：点一下立即生效并保存 ----- */
    const saveUi = async (patch, groupEl, val, prevVal) => {
        if (groupEl) {
            groupEl.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('on', b.dataset.val === val));
        }
        try {
            await savePrefs(patch);
            toast('已保存，下次登录也按这个来');
        }
        catch (err) {
            toast('没保存上：' + err.message, true);
            /* 回滚按钮和页面显示，保持和账号里存的一致 */
            if (groupEl) {
                groupEl.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('on', b.dataset.val === prevVal));
            }
            applyUi(state.user || {});
        }
    };
    v.querySelectorAll('.seg').forEach((groupEl) => {
        groupEl.querySelectorAll('.seg-btn').forEach((b) => {
            b.onclick = () => {
                const key = groupEl.dataset.group;
                if (b.classList.contains('on'))
                    return;
                const prev = (key === 'font' ? state.user.ui_font : state.user.ui_density) || 'normal';
                saveUi(key === 'font' ? { ui_font: b.dataset.val } : { ui_density: b.dataset.val }, groupEl, b.dataset.val, prev);
            };
        });
    });
    const landing = v.querySelector('#pfLanding');
    if (landing)
        landing.onchange = async () => {
            try {
                await savePrefs({ ui_landing: landing.value });
                toast('登录后默认打开：' + (UI_LANDINGS.find((l) => l.key === landing.value) || {}).label);
            }
            catch (err) {
                toast('没保存上：' + err.message, true);
            }
        };
    /* ----- 改密码（只有密码登录的部署才有这张卡） ----- */
    const pwdSave = v.querySelector('#pfPwdSave');
    if (pwdSave)
        pwdSave.onclick = async () => {
            const oldPwd = String((v.querySelector('#pfPwdOld') || {}).value || '');
            const newPwd = String((v.querySelector('#pfPwdNew') || {}).value || '');
            if (newPwd.length < 4) {
                toast('新密码至少 4 位', true);
                return;
            }
            try {
                await api('/auth/password', { method: 'PUT', body: { old_password: oldPwd, password: newPwd } });
                v.querySelector('#pfPwdOld').value = '';
                v.querySelector('#pfPwdNew').value = '';
                toast('密码已更新，下次登录用新密码');
            }
            catch (err) {
                toast(err.message, true);
            }
        };
    /* ----- 皮肤 ----- */
    v.querySelectorAll('[data-skin]').forEach((b) => {
        b.onclick = async () => {
            const skin = b.dataset.skin;
            const same = skin === cur;
            /* 无论点的是不是当前色，都先把选中框挪过去：
               之前这里对"点击当前色"直接 return，导致紫→蓝时蓝卡不亮、紫卡还挂着「已使用」 */
            applySkin(skin);
            v.querySelectorAll('.skin-card').forEach((c) => c.classList.toggle('on', c.dataset.skin === skin));
            if (state.user)
                state.user.skin = skin;
            cur = skin;
            if (same)
                return;
            try {
                await api('/auth/skin', { method: 'PUT', body: { skin } });
                toast('皮肤已换成' + (SKINS.find((s) => s.key === skin) || {}).label);
            }
            catch (err) {
                toast('皮肤已在本机生效，但没保存到账号：' + err.message, true);
            }
        };
    });
    const out = v.querySelector('#btnLogoutMe');
    if (out)
        out.onclick = () => { if (state.onLogout)
            state.onLogout(); };
}
export { pageProfile };
