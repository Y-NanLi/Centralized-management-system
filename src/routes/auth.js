import { get, run } from '../db.js';
import {
  signToken, audit, getOrCreateGuest, guestCookieId, guestUser,
  mergeGuestData, clearGuestCookie, issueAdminConfirm, readAdminConfirm, consumeAdminConfirm,
} from '../auth.js';
import { bad, unauthorized, str } from '../util.js';
import { normalizeUsername, tidyUsernameInput } from '../username.js';

const publicUser = (u) => ({ id: u.id, username: u.username, name: u.name, role: u.role, phone: u.phone, skin: u.skin || 'blue' });

/* 皮肤配色白名单：只认这几套，别的一律回默认蓝 */
const SKINS = ['blue', 'pink', 'yellow', 'green', 'purple'];
const skinOf = (v) => (SKINS.includes(String(v || '')) ? String(v) : 'blue');

function consumeGuest(ctx, user) {
  const gid = guestCookieId(ctx.req);
  const guest = gid ? guestUser(gid) : null;
  if (!guest || guest.id === user.id) return { documents: 0, files: 0, customers: 0, products: 0 };
  const merged = mergeGuestData(guest.id, user.id);
  if (merged.documents || merged.files || merged.customers || merged.products) clearGuestCookie(ctx.res);
  return merged;
}

/* 手机键盘自动大写、输入法带出全角字母、粘贴带零宽字符或多余空格，都会让「admin」变成
   「Admin」「ａｄｍｉｎ」「admin 」。统一归一化后再按大小写不敏感兜底一轮。 */
function findLoginUser(input) {
  const raw = String(input == null ? '' : input).trim();
  const tidy = tidyUsernameInput(raw);
  if (!tidy) return { user: null, empty: true };
  const cands = [...new Set([tidy, raw].filter(Boolean))];
  let u = null;
  for (const c of cands) {
    u = get("SELECT * FROM users WHERE username=? AND role<>'guest'", c);
    if (u) break;
  }
  if (!u) {
    for (const c of cands) {
      u = get("SELECT * FROM users WHERE lower(username)=lower(?) AND role<>'guest' ORDER BY id LIMIT 1", c);
      if (u) break;
    }
  }
  return { user: u, empty: false };
}

function finishLogin(ctx, u, note) {
  audit(u.id, 'login', 'user', note ? `${u.username}（${note}）` : u.username, ctx.req.socket.remoteAddress);
  const merged = consumeGuest(ctx, u);
  return { token: signToken(u), user: publicUser(u), merged };
}

export function register(router) {
  /* 免密码登录：用户名就是身份。
     管理员账号多一道保险：第一遍只发一张 5 分钟、一次性的确认票，必须再输入一遍同一个用户名才换正式 token。 */
  router.post('/api/auth/login', (ctx) => {
    const { user: u, empty } = findLoginUser(ctx.body.username);
    if (empty) throw bad('请输入用户名');
    if (!u) throw unauthorized('用户名不存在，请先注册');
    if (!u.active) throw unauthorized('账号已停用，请联系管理员');
    if (u.role === 'admin') {
      /* 页面不暴露「要输两遍」：第一遍照常返回，前端统一显示「用户名不存在」，再输一遍同一用户名才进 */
      return { needConfirm: true, ticket: issueAdminConfirm(u) };
    }
    return finishLogin(ctx, u);
  }, { auth: false });

  /* 管理员第二遍用户名：必须与票里绑定的账号一致，一致才发 token；输错一次票作废，从头再来两遍 */
  router.post('/api/auth/login/confirm', (ctx) => {
    const ticket = String(ctx.body.ticket || '');
    const p = readAdminConfirm(ticket);
    if (!p) throw unauthorized('登录状态已失效，请重新登录');
    const u = get('SELECT * FROM users WHERE id=?', p.uid);
    if (!u || u.role !== 'admin') throw unauthorized('登录状态已失效，请重新登录');
    if (!u.active) throw unauthorized('账号已停用，请联系管理员');
    const again = tidyUsernameInput(ctx.body.username);
    if (!again) throw bad('请输入用户名');
    const target = tidyUsernameInput(u.username);
    if (again.toLowerCase() !== target.toLowerCase()) {
      consumeAdminConfirm(ticket);
      throw unauthorized('用户名不存在，请先注册');
    }
    consumeAdminConfirm(ticket);
    return finishLogin(ctx, u, '二次确认');
  }, { auth: false });

  /* 公开注册：默认业务员角色，注册后直接登录 */
  router.post('/api/auth/register', (ctx) => {
    const username = normalizeUsername(ctx.body.username);
    const name = str(ctx.body.name, 40) || username;
    const phone = str(ctx.body.phone, 60);
    if (get('SELECT id FROM users WHERE username=?', username)) throw bad('用户名已被占用，换一个');
    const now = new Date().toISOString();
    const id = run('INSERT INTO users (username,name,password,role,phone,active,created_at,updated_at) VALUES (?,?,?,?,?,1,?,?)',
      username, name, '', 'sales', phone, now, now).lastId;
    const u = get('SELECT * FROM users WHERE id=?', id);
    audit(id, 'register', 'user', username, ctx.req.socket.remoteAddress);
    const merged = consumeGuest(ctx, u);
    return { token: signToken(u), user: publicUser(u), merged };
  }, { auth: false });

  /* 免登录游客：发/复用持久化 cookie，返回一个仅本浏览器可见的游客账号 */
  router.get('/api/auth/guest', (ctx) => {
    const u = getOrCreateGuest(ctx.req, ctx.res);
    return { user: publicUser(u), guest: true };
  }, { auth: false });

  router.get('/api/auth/me', (ctx) => ({ user: ctx.user, guest: ctx.user.role === 'guest' }));

  /* 个人中心改皮肤：账号维度保存，换设备登录还是这套颜色 */
  router.put('/api/auth/skin', (ctx) => {
    const skin = skinOf(ctx.body.skin);
    run('UPDATE users SET skin=?, updated_at=? WHERE id=?', skin, new Date().toISOString(), ctx.user.id);
    audit(ctx.user.id, 'update', 'user', `皮肤 ${skin}`, ctx.req.socket.remoteAddress);
    return { skin };
  });

  router.put('/api/auth/password', () => {
    throw bad('系统已改为免密码登录，不需要设置密码');
  });
}
