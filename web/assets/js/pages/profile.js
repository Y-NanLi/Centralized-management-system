/* 个人中心：头像 + 账号信息 + 皮肤配色 */
import { state, api, esc, toast, roleLabel, avatarUrl, SKINS, applySkin, rerender } from '../core.js';
import { view, refreshAvatar } from '../shell.js';

/* 把用户选的图居中裁成方图并压到 512×512 JPEG，手机直出的大图也能一次传上去 */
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
        c.width = size; c.height = size;
        const g = c.getContext('2d');
        g.fillStyle = '#ffffff';
        g.fillRect(0, 0, size, size);
        g.drawImage(img, sx, sy, s, s, 0, 0, size, size);
        c.toBlob((b) => { URL.revokeObjectURL(url); b ? resolve(b) : reject(new Error('图片处理失败')); }, 'image/jpeg', 0.9);
      } catch (e) { URL.revokeObjectURL(url); reject(e); }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('这个文件不是能识别的图片')); };
    img.src = url;
  });
}

async function pageProfile() {
  const u = state.user || {};
  const cur = SKINS.some((s) => s.key === (u.skin || 'blue')) ? (u.skin || 'blue') : 'blue';
  const isGuest = u.role === 'guest';
  const initial = esc((u.name || u.username || '?').slice(0, 1));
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
        ${isGuest ? '<div class="profile-tip">你现在是游客身份，数据只跟这台浏览器绑定；注册后头像、皮肤和单据都会跟账号走。</div>' : ''}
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

  /* 头像：点头像或按钮都能选图，选完当场裁切压缩再上传 */
  const input = v.querySelector('#avaInput');
  const pick = v.querySelector('#btnAva');
  const openPicker = () => input.click();
  pick.onclick = openPicker;
  if (u.avatar) pick.classList.add('has-img');

  input.onchange = async () => {
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    if (!/^image\//.test(file.type)) { toast('请选择图片文件', true); return; }
    pick.classList.add('busy');
    try {
      const blob = await squareBlob(file);
      const fd = new FormData();
      fd.append('file', blob, 'avatar.jpg');
      const r = await api('/auth/avatar', { method: 'POST', body: fd });
      if (state.user) state.user.avatar = r.avatar || '';
      refreshAvatar();
      toast('头像已更新');
      rerender();
    } catch (err) {
      pick.classList.remove('busy');
      toast('头像没传上去：' + err.message, true);
    }
  };

  const del = v.querySelector('#btnAvaDel');
  if (del) del.onclick = async () => {
    del.disabled = true;
    try {
      await api('/auth/avatar', { method: 'DELETE' });
      if (state.user) state.user.avatar = '';
      refreshAvatar();
      toast('已恢复默认头像');
      rerender();
    } catch (err) {
      del.disabled = false;
      toast('移除失败：' + err.message, true);
    }
  };

  const out = v.querySelector('#btnLogoutMe');
  if (out) out.onclick = () => { if (state.onLogout) state.onLogout(); };
}

export { pageProfile };
