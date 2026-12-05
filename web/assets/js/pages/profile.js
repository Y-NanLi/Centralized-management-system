/* 个人中心：账号信息 + 皮肤配色 */
import { state, api, esc, toast, roleLabel, SKINS, applySkin } from '../core.js';
import { view } from '../shell.js';

async function pageProfile() {
  const u = state.user || {};
  const cur = SKINS.some((s) => s.key === (u.skin || 'blue')) ? (u.skin || 'blue') : 'blue';
  const isGuest = u.role === 'guest';
  const swatches = SKINS.map((s) => `
    <button type="button" class="skin-card${s.key === cur ? ' on' : ''}" data-skin="${s.key}" style="--dot:${s.dot}">
      <span class="skin-swatch">
        <i></i><i></i><i></i>
      </span>
      <b>${esc(s.label)}</b>
      <em>${esc(s.desc)}</em>
      <span class="skin-check">已使用</span>
    </button>`).join('');

  const v = view(`<div class="page-head"><div><h2>个人中心</h2><div class="desc">头像和皮肤都是你自己的，别人登录看到的是他们自己的配色</div></div></div>
    <div class="profile-grid">
      <div class="card profile-card">
        <div class="profile-ava">${esc((u.name || u.username || '?').slice(0, 1))}</div>
        <div class="profile-who">
          <b>${esc(u.name || u.username || '')}</b>
          <span>${esc(roleLabel(u.role))}${isGuest ? ' · 临时身份' : ''}</span>
        </div>
        <div class="profile-kv">
          <div><span>用户名</span><b>${esc(u.username || '—')}</b></div>
          <div><span>身份</span><b>${esc(roleLabel(u.role))}</b></div>
          <div><span>电话</span><b>${esc(u.phone || '—')}</b></div>
        </div>
        ${isGuest ? '<div class="profile-tip">你现在是游客身份，数据只跟这台浏览器绑定；注册后皮肤和单据都会跟账号走。</div>' : ''}
        <div class="profile-acts">
          ${isGuest
            ? '<a class="btn primary" href="#/login">注册账号，保存这些数据</a>'
            : '<button class="btn" id="btnLogoutMe">退出登录</button>'}
        </div>
      </div>
      <div class="card">
        <h3>皮肤配色</h3>
        <div class="card-sub">点一下立即换色，已保存到账号，换电脑登录还是这套颜色</div>
        <div class="skin-grid">${swatches}</div>
      </div>
    </div>`, 'me', '个人中心');

  v.querySelectorAll('[data-skin]').forEach((b) => {
    b.onclick = async () => {
      const skin = b.dataset.skin;
      if (skin === cur) { applySkin(skin); return; }
      applySkin(skin);
      v.querySelectorAll('.skin-card').forEach((c) => c.classList.toggle('on', c.dataset.skin === skin));
      if (state.user) state.user.skin = skin;
      try {
        await api('/auth/skin', { method: 'PUT', body: { skin } });
        toast('皮肤已换成' + (SKINS.find((s) => s.key === skin) || {}).label);
      } catch (err) {
        toast('皮肤已在本机生效，但没保存到账号：' + err.message, true);
      }
    };
  });
  const out = v.querySelector('#btnLogoutMe');
  if (out) out.onclick = () => { if (state.onLogout) state.onLogout(); };
}

export { pageProfile };
