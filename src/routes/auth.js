import { all, get, run } from '../db.js';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { AVATAR_DIR, SECRET } from '../config.js';
import {
  signToken, audit, getOrCreateGuest, guestCookieId, guestUser,
  mergeGuestData, clearGuestCookie, issueAdminConfirm, readAdminConfirm, consumeAdminConfirm,
} from '../auth.js';
import { bad, unauthorized, notFound, str, monthBounds, HttpError } from '../util.js';
import { normalizeUsername, tidyUsernameInput } from '../username.js';
import { hashPassword, verifyPassword } from '../password.js';
import { isInstalled, authMode, adminConfirmTimes } from '../settings.js';

const publicUser = (u) => ({
  id: u.id, username: u.username, name: u.name, role: u.role, phone: u.phone,
  skin: u.skin || 'blue', avatar: u.avatar || '',
  /* 开单默认值 */
  def_company: u.def_company || 0, def_addr: u.def_addr || '', def_agent: u.def_agent || '',
  /* 界面偏好 */
  ui_font: u.ui_font || 'normal', ui_density: u.ui_density || 'normal', ui_landing: u.ui_landing || '',
  /* 自定义主题：主色 / 背景色 / 字体族，空表示跟皮肤预设走 */
  ui_brand: u.ui_brand || '', ui_bg: u.ui_bg || '', ui_face: u.ui_face || '',
});

/* 主题字体白名单：'' 系统默认、yahei 微软雅黑、hei 黑体、song 宋体、kai 楷体 */
const UI_FACES = ['', 'yahei', 'hei', 'song', 'kai'];
const isHexColor = (v) => /^#[0-9a-fA-F]{6}$/.test(String(v || ''));
const hexOrEmpty = (v) => (isHexColor(v) ? String(v).toLowerCase() : '');

/* 界面偏好白名单：字号、密度、落地页，非法值一律回默认 */
const UI_FONTS = ['normal', 'large'];
const UI_DENSITIES = ['normal', 'compact'];
const UI_LANDINGS = ['', '/dashboard', '/docs', '/customers', '/files', '/warehouse'];
const pickOne = (v, list, def) => (list.includes(String(v || '')) ? String(v || '') : def);

/* 头像：只存 data/avatars 下的一张图，不进文件库；换新图时把旧图删掉 */
const AVATAR_MAX = 4 * 1024 * 1024;
const AVATAR_EXT = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };
const AVATAR_MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif' };
function avatarPath(name) {
  if (!name) return '';
  const safe = path.basename(String(name));
  return safe ? path.join(AVATAR_DIR, safe) : '';
}
function dropAvatar(name) {
  const full = avatarPath(name);
  if (!full) return;
  /* Windows 上正在被 <img> 读取的文件删不掉，等浏览器松开再重试几次 */
  let tries = 0;
  const attempt = () => {
    try {
      if (fs.existsSync(full)) fs.unlinkSync(full);
    } catch {
      if (++tries < 6) setTimeout(attempt, 1500).unref?.();
    }
  };
  attempt();
}

/* 启动时扫一遍孤儿头像：删掉没有任何账号引用的旧文件（10 分钟内的跳过，避免误删刚上传的） */
function sweepOrphanAvatars() {
  try {
    /* SQL 里空串必须用单引号：双引号会被当成列名，整段查询会报错（之前清理一直静默失败） */
    const used = new Set(all("SELECT avatar FROM users WHERE avatar IS NOT NULL AND avatar <> ''")
      .map((r) => path.basename(String(r.avatar))));
    const deadline = Date.now() - 10 * 60 * 1000;
    for (const f of fs.readdirSync(AVATAR_DIR)) {
      if (used.has(f)) continue;
      const full = path.join(AVATAR_DIR, f);
      try {
        if (fs.statSync(full).mtimeMs > deadline) continue;
        fs.unlinkSync(full);
      } catch { /* 单个文件失败不影响其它 */ }
    }
    /* 反过来的情况：库里记着头像名、文件却已经不在（手删过目录、迁移漏拷），把记录清空，避免每次请求都 404 */
    for (const r of all("SELECT id, avatar FROM users WHERE avatar IS NOT NULL AND avatar <> ''")) {
      const p = avatarPath(r.avatar);
      if (p && !fs.existsSync(p)) run("UPDATE users SET avatar='' WHERE id=?", r.id);
    }
  } catch { /* 清理失败不影响启动 */ }
}
try { sweepOrphanAvatars(); } catch { /* 同上 */ }

/* 皮肤配色白名单：5 套预设 + custom（自定义主色/背景/字体） */
const SKINS = ['blue', 'pink', 'yellow', 'green', 'purple', 'custom'];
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

/* ---------- 首次设密码票据：免密模式建的老账号没设过密码，密码登录时先凭用户名签一张 10 分钟的一次性票，
   设好新密码再换正式 token；票里只带 uid，不给人绕过「原密码」去改已设过密码的账号 ---------- */
const SETPWD_TTL = 10 * 60 * 1000;
const usedSetPwdTickets = new Set();
function issueSetPwdTicket(u) {
  const payload = { uid: u.id, purpose: 'setpwd', exp: Date.now() + SETPWD_TTL };
  const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update('setpwd:' + body).digest('base64url');
  return `${body}.${sig}`;
}
function readSetPwdTicket(ticket) {
  try {
    const key = String(ticket || '');
    if (!key || usedSetPwdTickets.has(key)) return null;
    const [body, sig] = key.split('.');
    if (!body || !sig) return null;
    const expect = crypto.createHmac('sha256', SECRET).update('setpwd:' + body).digest('base64url');
    if (sig.length !== expect.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!p || p.purpose !== 'setpwd' || !p.exp || p.exp < Date.now() || !p.uid) return null;
    return p;
  } catch {
    return null;
  }
}
function consumeSetPwdTicket(ticket) {
  usedSetPwdTickets.add(String(ticket || ''));
  if (usedSetPwdTickets.size > 500) usedSetPwdTickets.clear();
}

/* ---------- 登录失败限速：同一 IP + 用户名 10 分钟内连续输错 5 次，锁 60 秒，防止 4 位短密码被暴力尝试 ---------- */
const LOGIN_FAIL_WINDOW = 10 * 60 * 1000;
const LOGIN_FAIL_MAX = 5;
const LOGIN_LOCK_MS = 60 * 1000;
const loginFails = new Map(); // key -> { n, first, until }

function loginKey(ctx, username) {
  const ip = String((ctx.req.socket && ctx.req.socket.remoteAddress) || '');
  return `${ip}|${String(username || '').trim().toLowerCase()}`;
}
function loginBlocked(key) {
  const f = loginFails.get(key);
  if (!f) return 0;
  const now = Date.now();
  if (f.until && f.until > now) return Math.ceil((f.until - now) / 1000);
  if ((f.until && f.until <= now) || now - f.first > LOGIN_FAIL_WINDOW) {
    loginFails.delete(key);
    return 0;
  }
  return 0;
}
function noteLoginFail(key) {
  const now = Date.now();
  let f = loginFails.get(key);
  if (!f || now - f.first > LOGIN_FAIL_WINDOW) f = { n: 0, first: now, until: 0 };
  f.n += 1;
  if (f.n >= LOGIN_FAIL_MAX) {
    f.until = now + LOGIN_LOCK_MS;
    f.n = 0;
    f.first = now;
  }
  loginFails.set(key, f);
  /* 只存近期失败记录，防止内存无限涨 */
  if (loginFails.size > 2000) {
    for (const [k, v] of loginFails) {
      if (!v || (v.until && v.until < now) || now - v.first > LOGIN_FAIL_WINDOW) loginFails.delete(k);
    }
    if (loginFails.size > 2000) loginFails.clear();
  }
  return f;
}
function clearLoginFail(key) {
  loginFails.delete(key);
}

function finishLogin(ctx, u, note) {
  audit(u.id, 'login', 'user', note ? `${u.username}（${note}）` : u.username, ctx.req.socket.remoteAddress);
  const merged = consumeGuest(ctx, u);
  return { token: signToken(u), user: publicUser(u), merged };
}

export function register(router) {
  /* 登录方式由安装向导决定：
     · 免密码（默认）：用户名就是身份；管理员按「确认次数」多输几遍用户名才进，普通用户一遍进。
     · 需要密码：用户名 + 密码照常规校验，管理员不再重复确认。 */
  router.post('/api/auth/login', (ctx) => {
    if (!isInstalled()) throw unauthorized('系统还没完成安装，请先走一遍安装向导');
    const { user: u, empty } = findLoginUser(ctx.body.username);
    if (empty) throw bad('请输入用户名');
    if (!u) throw unauthorized('该用户不存在');
    if (!u.active) throw unauthorized('账号已停用，请联系管理员');
    const failKey = loginKey(ctx, ctx.body.username);
    const wait = loginBlocked(failKey);
    if (wait) throw new HttpError(429, `密码连续输错次数太多，请 ${wait} 秒后再试`, 'too_many_requests');
    if (authMode() === 'password') {
      /* 免密模式带过来的老账号从没设过密码：不发 token，先让他设一个新密码再自动登录 */
      if (!u.password) return { needSetPassword: true, ticket: issueSetPwdTicket(u), username: u.username };
      if (!verifyPassword(String(ctx.body.password || ''), u.password)) {
        const f = noteLoginFail(failKey);
        if (f.until && f.until > Date.now()) {
          audit(u.id, 'login.lock', 'user', `${u.username} 连续输错密码`, ctx.req.socket.remoteAddress);
          throw new HttpError(429, `密码连续输错 ${LOGIN_FAIL_MAX} 次，请 1 分钟后再试`, 'too_many_requests');
        }
        throw unauthorized('用户名或密码不对');
      }
      clearLoginFail(failKey);
      return finishLogin(ctx, u);
    }
    const times = adminConfirmTimes();
    if (u.role === 'admin' && times > 1) {
      /* 页面不暴露「要输几遍」：第一遍照常返回，前端统一提示再确认一次 */
      return { needConfirm: true, ticket: issueAdminConfirm(u, times - 1, times), total: times, step: 1 };
    }
    return finishLogin(ctx, u);
  }, { auth: false });

  /* 老账号首次密码登录：凭一次性票据设置新密码（4–64 位），设完直接登录 */
  router.post('/api/auth/login/set-password', (ctx) => {
    if (!isInstalled()) throw unauthorized('系统还没完成安装，请先走一遍安装向导');
    const ticket = String(ctx.body.ticket || '');
    const p = readSetPwdTicket(ticket);
    if (!p) throw unauthorized('设置密码的提示已过期，请返回重新登录');
    const u = get('SELECT * FROM users WHERE id=?', p.uid);
    if (!u || u.role === 'guest') throw unauthorized('设置密码的提示已失效，请返回重新登录');
    if (!u.active) throw unauthorized('账号已停用，请联系管理员');
    if (u.password) {
      consumeSetPwdTicket(ticket);
      throw unauthorized('这个账号已经设过密码了，请直接用密码登录');
    }
    const password = String(ctx.body.password || '');
    if (password.length < 4) throw bad('密码至少 4 位');
    if (password.length > 64) throw bad('密码不要超过 64 位');
    consumeSetPwdTicket(ticket);
    clearLoginFail(loginKey(ctx, u.username));
    run('UPDATE users SET password=?, updated_at=? WHERE id=?', hashPassword(password), new Date().toISOString(), u.id);
    audit(u.id, 'update', 'user', '首次设置登录密码', ctx.req.socket.remoteAddress);
    return finishLogin(ctx, u);
  }, { auth: false });

  /* 管理员重复确认：必须与票里绑定的账号一致；还差几次就在票里减一，直到 0 才发 token */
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
      throw unauthorized('该用户不存在');
    }
    consumeAdminConfirm(ticket);
    const left = Math.max(0, Math.round(Number(p.left) || 1) - 1);
    const total = Math.max(1, Math.round(Number(p.total) || 1));
    if (left > 0) return { needConfirm: true, ticket: issueAdminConfirm(u, left, total), total, step: total - left + 1 };
    return finishLogin(ctx, u, total > 1 ? `${total} 次确认` : '');
  }, { auth: false });

  /* 公开注册：默认业务员角色，注册后直接登录；需要密码的部署里注册必须带密码 */
  router.post('/api/auth/register', (ctx) => {
    if (!isInstalled()) throw unauthorized('系统还没完成安装，请先走一遍安装向导');
    const username = normalizeUsername(ctx.body.username);
    const name = str(ctx.body.name, 40) || username;
    const phone = str(ctx.body.phone, 60);
    const needPwd = authMode() === 'password';
    const password = String(ctx.body.password || '');
    if (needPwd) {
      if (password.length < 4) throw bad('注册需要设置至少 4 位密码');
      if (password.length > 64) throw bad('密码不要超过 64 位');
    }
    if (get('SELECT id FROM users WHERE username=?', username)) throw bad('用户名已被占用，换一个');
    const now = new Date().toISOString();
    const id = run('INSERT INTO users (username,name,password,role,phone,active,created_at,updated_at) VALUES (?,?,?,?,?,1,?,?)',
      username, name, needPwd ? hashPassword(password) : '', 'sales', phone, now, now).lastId;
    const u = get('SELECT * FROM users WHERE id=?', id);
    audit(id, 'register', 'user', username, ctx.req.socket.remoteAddress);
    const merged = consumeGuest(ctx, u);
    return { token: signToken(u), user: publicUser(u), merged };
  }, { auth: false });

  /* 免登录游客：发/复用持久化 cookie，返回一个仅本浏览器可见的游客账号 */
  router.get('/api/auth/guest', (ctx) => {
    if (!isInstalled()) throw unauthorized('系统还没完成安装，请先走一遍安装向导');
    const u = getOrCreateGuest(ctx.req, ctx.res);
    return { user: publicUser(u), guest: true };
  }, { auth: false });

  router.get('/api/auth/me', (ctx) => ({ user: ctx.user, guest: ctx.user.role === 'guest' }));

  /* 个人中心改皮肤：账号维度保存，换设备登录还是这套颜色。
     skin=custom 时连同主色 / 背景色 / 字体族一起存，传空即回到「跟皮肤预设走」。 */
  router.put('/api/auth/skin', (ctx) => {
    const skin = skinOf(ctx.body.skin);
    const ui_brand = hexOrEmpty(ctx.body.ui_brand);
    const ui_bg = hexOrEmpty(ctx.body.ui_bg);
    const ui_face = UI_FACES.includes(String(ctx.body.ui_face || '')) ? String(ctx.body.ui_face || '') : '';
    run(
      'UPDATE users SET skin=?, ui_brand=?, ui_bg=?, ui_face=?, updated_at=? WHERE id=?',
      skin, ui_brand, ui_bg, ui_face, new Date().toISOString(), ctx.user.id,
    );
    const parts = [skin];
    if (ui_brand) parts.push('主色 ' + ui_brand);
    if (ui_bg) parts.push('背景 ' + ui_bg);
    if (ui_face) parts.push('字体 ' + ui_face);
    audit(ctx.user.id, 'update', 'user', `皮肤 ${parts.join(' · ')}`, ctx.req.socket.remoteAddress);
    return { skin, ui_brand, ui_bg, ui_face };
  });

  /* 个人资料：只改自己的显示名和电话，用户名是登录标识不在这里改 */
  router.put('/api/auth/profile', (ctx) => {
    const name = str(ctx.body.name, 40);
    const phone = str(ctx.body.phone, 60);
    run('UPDATE users SET name=?, phone=?, updated_at=? WHERE id=?', name, phone, new Date().toISOString(), ctx.user.id);
    audit(ctx.user.id, 'update', 'user', `资料 ${name || ctx.user.username}`, ctx.req.socket.remoteAddress);
    return publicUser(get('SELECT * FROM users WHERE id=?', ctx.user.id));
  });

  /* 开单默认值 + 界面偏好：一次保存，字段都在服务端兜底校验 */
  router.put('/api/auth/prefs', (ctx) => {
    const u = get('SELECT * FROM users WHERE id=?', ctx.user.id);
    const companyId = Number(ctx.body.def_company) || 0;
    const company = companyId ? get('SELECT id FROM companies WHERE id=?', companyId) : null;
    const def_company = company ? companyId : 0;
    const def_addr = str(ctx.body.def_addr, 120);
    const def_agent = str(ctx.body.def_agent, 40);
    const ui_font = pickOne(ctx.body.ui_font, UI_FONTS, u.ui_font || 'normal');
    const ui_density = pickOne(ctx.body.ui_density, UI_DENSITIES, u.ui_density || 'normal');
    const ui_landing = pickOne(ctx.body.ui_landing, UI_LANDINGS, u.ui_landing || '');
    run('UPDATE users SET def_company=?, def_addr=?, def_agent=?, ui_font=?, ui_density=?, ui_landing=?, updated_at=? WHERE id=?',
      def_company, def_addr, def_agent, ui_font, ui_density, ui_landing, new Date().toISOString(), ctx.user.id);
    audit(ctx.user.id, 'update', 'user', '个人默认设置', ctx.req.socket.remoteAddress);
    return publicUser(get('SELECT * FROM users WHERE id=?', ctx.user.id));
  });

  /* 个人统计：本月我的单、待跟进、仓库待处理、文件占用，个人中心一屏看完 */
  router.get('/api/me/stats', (ctx) => {
    const uid = ctx.user.id;
    const d = new Date();
    const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const [mStart, mEnd] = monthBounds(month);
    const mine = {};
    for (const t of ['quote', 'contract', 'delivery']) {
      mine[t] = {
        count: get(`SELECT COUNT(*) AS c FROM documents WHERE owner_id=? AND type=? AND deleted_at IS NULL AND doc_date>=? AND doc_date<?`, uid, t, mStart, mEnd).c,
        amount: get(`SELECT COALESCE(SUM(amount),0) AS s FROM documents WHERE owner_id=? AND type=? AND deleted_at IS NULL AND status NOT IN ('canceled','closed') AND doc_date>=? AND doc_date<?`, uid, t, mStart, mEnd).s,
      };
    }
    const contractTotal = get(`SELECT COALESCE(SUM(amount),0) AS s FROM documents WHERE owner_id=? AND type='contract' AND deleted_at IS NULL AND status NOT IN ('canceled','closed')`, uid).s;
    const follow = {
      quote_no_contract: get(`SELECT COUNT(*) AS c FROM documents d WHERE d.owner_id=? AND d.type='quote' AND d.deleted_at IS NULL AND d.status<>'closed'
        AND NOT EXISTS (SELECT 1 FROM documents x WHERE x.parent_id=d.id AND x.type='contract' AND x.deleted_at IS NULL)`, uid).c,
      contract_no_delivery: get(`SELECT COUNT(*) AS c FROM documents d WHERE d.owner_id=? AND d.type='contract' AND d.deleted_at IS NULL AND d.status IN ('signed','delivering')
        AND NOT EXISTS (SELECT 1 FROM documents x WHERE x.parent_id=d.id AND x.type='delivery' AND x.deleted_at IS NULL)`, uid).c,
    };
    /* 仓库口径和仓库打单页一致（全站送货单），管理员与仓库账号才看 */
    const canWh = ['admin', 'warehouse'].includes(ctx.user.role);
    const warehouse = canWh ? {
      pending: get("SELECT COUNT(*) AS c FROM documents WHERE type='delivery' AND deleted_at IS NULL AND warehouse_status='pending'").c,
      received: get("SELECT COUNT(*) AS c FROM documents WHERE type='delivery' AND deleted_at IS NULL AND warehouse_status='received'").c,
    } : null;
    const fileCount = get('SELECT COUNT(*) AS c FROM files WHERE owner_id=? AND deleted_at IS NULL', uid).c;
    const fileSize = get('SELECT COALESCE(SUM(size),0) AS s FROM files WHERE owner_id=? AND deleted_at IS NULL', uid).s;
    const biggest = all(`SELECT id,name,size,category,created_at FROM files
      WHERE owner_id=? AND deleted_at IS NULL ORDER BY size DESC LIMIT 5`, uid);
    return {
      month, mine, follow, warehouse, contract_total: contractTotal,
      files: { count: fileCount, size: fileSize, biggest },
      customers: get('SELECT COUNT(*) AS c FROM customers WHERE created_by=?', uid).c,
      products: get('SELECT COUNT(*) AS c FROM products WHERE owner_id=?', uid).c,
    };
  });

  /* 上传 / 更换头像：只收图片，前端已压到 512 方图，这里再兜一层大小与类型 */
  router.post('/api/auth/avatar', async (ctx) => {
    const form = await ctx.form();
    const f = (form || []).find((p) => p.filename && p.data && p.data.length);
    if (!f) throw bad('没有收到图片');
    const ext = AVATAR_EXT[String(f.contentType || '').toLowerCase()];
    if (!ext) throw bad('头像只支持 JPG / PNG / WebP / GIF 格式');
    if (f.data.length > AVATAR_MAX) throw bad('头像图片请控制在 4MB 以内');
    const name = crypto.randomBytes(12).toString('hex') + ext;
    fs.writeFileSync(path.join(AVATAR_DIR, name), f.data);
    const old = get('SELECT avatar FROM users WHERE id=?', ctx.user.id);
    run('UPDATE users SET avatar=?, updated_at=? WHERE id=?', name, new Date().toISOString(), ctx.user.id);
    if (old && old.avatar && old.avatar !== name) dropAvatar(old.avatar);
    audit(ctx.user.id, 'update', 'user', '更换头像', ctx.req.socket.remoteAddress);
    return { avatar: name };
  });

  /* 移除头像，退回姓名首字 */
  router.del('/api/auth/avatar', (ctx) => {
    const old = get('SELECT avatar FROM users WHERE id=?', ctx.user.id);
    run('UPDATE users SET avatar=NULL, updated_at=? WHERE id=?', new Date().toISOString(), ctx.user.id);
    if (old && old.avatar) dropAvatar(old.avatar);
    audit(ctx.user.id, 'update', 'user', '移除头像', ctx.req.socket.remoteAddress);
    return { avatar: '' };
  });

  /* 读头像：登录用户都能看（管理员看成员、同事看单据制单人都用得上） */
  router.get('/api/users/:id/avatar', (ctx) => {
    const u = get('SELECT id,avatar FROM users WHERE id=?', Number(ctx.params.id));
    if (!u || !u.avatar) throw notFound('没有设置头像');
    const full = avatarPath(u.avatar);
    if (!full || !fs.existsSync(full)) throw notFound('头像文件已丢失');
    const mime = AVATAR_MIME[path.extname(full).toLowerCase()] || 'image/jpeg';
    const stat = fs.statSync(full);
    ctx.res.writeHead(200, {
      'Content-Type': mime,
      'Content-Length': stat.size,
      'Content-Disposition': 'inline',
      'Cache-Control': 'private, max-age=604800',
    });
    fs.createReadStream(full).pipe(ctx.res);
  });

  /* 改自己的登录密码：只有在「需要密码」的部署里才有意义，免密部署直接拒绝 */
  router.put('/api/auth/password', (ctx) => {
    if (authMode() !== 'password') throw bad('当前是免密码登录，不需要设置密码');
    const oldPwd = String(ctx.body.old_password || '');
    const next = String(ctx.body.password || '');
    if (next.length < 4) throw bad('新密码至少 4 位');
    if (next.length > 64) throw bad('密码不要超过 64 位');
    const u = get('SELECT * FROM users WHERE id=?', ctx.user.id);
    /* 老账号还没设过密码：不用原密码，直接设第一个密码 */
    if (u.password && !verifyPassword(oldPwd, u.password)) throw bad('原密码不对');
    run('UPDATE users SET password=?, updated_at=? WHERE id=?', hashPassword(next), new Date().toISOString(), u.id);
    audit(u.id, 'update', 'user', '修改登录密码', ctx.req.socket.remoteAddress);
    return { ok: true };
  });
}
