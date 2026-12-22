import crypto from 'node:crypto';
import { SECRET, TOKEN_TTL } from './config.js';
import { all, get, run, tx } from './db.js';
import { hashPassword } from './password.js';
import { nowISO, unauthorized, forbidden } from './util.js';
import { guestLabel } from './guest.js';
import { trustedTokenPayload } from './offline/trust.js';

const b64u = (buf) => Buffer.from(buf).toString('base64url');

const GUEST_COOKIE = 'gid';
const GUEST_MAX_AGE = 60 * 60 * 24 * 365; // 一年，浏览器重启后仍是同一个游客
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

function readCookie(req, name) {
  const raw = String(req.headers.cookie || '');
  const m = raw.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : '';
}

function appendSetCookie(res, value) {
  const prev = res.getHeader('Set-Cookie');
  const list = prev ? (Array.isArray(prev) ? prev : [prev]) : [];
  list.push(value);
  res.setHeader('Set-Cookie', list);
}

export function guestCookieId(req) {
  const id = readCookie(req, GUEST_COOKIE);
  return UUID_RE.test(id) ? id : '';
}

export function setGuestCookie(res, id, clear = false) {
  appendSetCookie(res, `${GUEST_COOKIE}=${id}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${clear ? 0 : GUEST_MAX_AGE}`);
}

export function guestUser(id) {
  if (!UUID_RE.test(String(id || ''))) return null;
  const u = get("SELECT id,username,name,role,phone,active,skin,avatar,def_company,def_addr,def_agent,ui_font,ui_density,ui_landing,ui_brand,ui_bg,ui_face,last_seen_at FROM users WHERE username=? AND role='guest'", 'guest:' + id);
  return u && u.active ? u : null;
}

/** 游客每次访问最多每 5 分钟落一次 last_seen_at，用来给管理员看「最近活动」 */
export function touchGuest(u) {
  if (!u || u.role !== 'guest') return;
  const prev = u.last_seen_at ? Date.parse(u.last_seen_at) : 0;
  if (Date.now() - prev < 5 * 60 * 1000) return;
  try { run('UPDATE users SET last_seen_at=? WHERE id=?', nowISO(), u.id); } catch { /* 只用于展示，失败无影响 */ }
}

/** 无 token 时按持久化 cookie 分配/复用游客身份（服务端有独立用户行，数据落在库里） */
export function getOrCreateGuest(req, res) {
  const old = guestCookieId(req);
  if (old) {
    const u = guestUser(old);
    if (u) return u;
  }
  const id = old || crypto.randomUUID();
  const username = 'guest:' + id;
  let existing = get("SELECT id,username,name,role,phone,active,skin,avatar,def_company,def_addr,def_agent,ui_font,ui_density,ui_landing,ui_brand,ui_bg,ui_face FROM users WHERE username=?", username);
  if (!existing) {
    /* 名称里带短码，管理员在成员列表/单据制单人里能区分不同游客；短码重复时加长 */
    let name = guestLabel(username);
    if (get("SELECT id FROM users WHERE role='guest' AND name=? AND username<>?", name, username)) {
      name = guestLabel(username, 6);
    }
    try {
      run('INSERT INTO users (username,name,password,role,phone,active,created_at,updated_at,last_seen_at) VALUES (?,?,?,?,?,1,?,?,?)',
        username, name, hashPassword(crypto.randomUUID()), 'guest', '', nowISO(), nowISO(), nowISO());
    } catch { /* 并发下重查 */ }
    existing = get("SELECT id,username,name,role,phone,active,skin,avatar,def_company,def_addr,def_agent,ui_font,ui_density,ui_landing,ui_brand,ui_bg,ui_face FROM users WHERE username=?", username);
  }
  setGuestCookie(res, id);
  return existing;
}

export function clearGuestCookie(res) {
  setGuestCookie(res, '', true);
}

/** 登录/注册时把该浏览器游客名下的单据、文件、客户、货品合并到账号 */
export function mergeGuestData(guestUserId, userId) {
  const docs = get('SELECT COUNT(*) AS c FROM documents WHERE owner_id=?', guestUserId).c;
  const files = get('SELECT COUNT(*) AS c FROM files WHERE owner_id=?', guestUserId).c;
  const customers = get('SELECT COUNT(*) AS c FROM customers WHERE created_by=?', guestUserId).c;
  const products = get('SELECT COUNT(*) AS c FROM products WHERE owner_id=?', guestUserId).c;
  if (!docs && !files && !customers && !products) return { documents: 0, files: 0, customers: 0, products: 0 };
  tx(() => {
    run('UPDATE documents SET owner_id=? WHERE owner_id=?', userId, guestUserId);
    run('UPDATE files SET owner_id=? WHERE owner_id=?', userId, guestUserId);

    /* 客户按「名称 + 归属人」唯一；同名客户合并，并把单据改挂到账号的客户 */
    for (const c of all('SELECT id,name FROM customers WHERE created_by=?', guestUserId)) {
      const target = get('SELECT id FROM customers WHERE created_by=? AND name=?', userId, c.name);
      if (target) {
        run('UPDATE documents SET customer_id=? WHERE customer_id=?', target.id, c.id);
        run('DELETE FROM customers WHERE id=?', c.id);
      } else {
        run('UPDATE customers SET created_by=? WHERE id=?', userId, c.id);
      }
    }

    /* 货品按「品名 + 规格 + 归属人」唯一；同款只保留账号已有的一条 */
    for (const p of all('SELECT id,name,spec FROM products WHERE owner_id=?', guestUserId)) {
      const target = get('SELECT id FROM products WHERE owner_id=? AND name=? AND spec=?', userId, p.name, p.spec);
      if (target) run('DELETE FROM products WHERE id=?', p.id);
      else run('UPDATE products SET owner_id=? WHERE id=?', userId, p.id);
    }

    run("DELETE FROM users WHERE id=? AND role='guest'", guestUserId);
  });
  return { documents: docs, files, customers, products };
}

/* ---------- 管理员二次确认票据：第一遍用户名通过后签一张 5 分钟、一次的票，第二遍凭票换正式 token ---------- */
const ADMIN_CONFIRM_TTL = 5 * 60 * 1000;
const usedConfirmTickets = new Set();

export function issueAdminConfirm(user, left = 1, total = null) {
  const l = Math.max(1, Math.round(Number(left) || 1));
  const t = Math.max(l, Math.round(Number(total) || l));
  const payload = { uid: user.id, u: String(user.username || ''), left: l, total: t, exp: Date.now() + ADMIN_CONFIRM_TTL };
  const body = b64u(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', SECRET).update('admin-confirm:' + body).digest('base64url');
  return `${body}.${sig}`;
}

export function readAdminConfirm(ticket) {
  try {
    const key = String(ticket || '');
    if (!key || usedConfirmTickets.has(key)) return null;
    const [body, sig] = key.split('.');
    if (!body || !sig) return null;
    const expect = crypto.createHmac('sha256', SECRET).update('admin-confirm:' + body).digest('base64url');
    if (sig.length !== expect.length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) return null;
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!p || !p.exp || p.exp < Date.now() || !p.uid) return null;
    return p;
  } catch {
    return null;
  }
}

export function consumeAdminConfirm(ticket) {
  usedConfirmTickets.add(String(ticket || ''));
  /* 票只有 5 分钟寿命；超过 500 条（几乎不可能）时整体清空，防止内存无限增长 */
  if (usedConfirmTickets.size > 500) {
    usedConfirmTickets.clear();
    usedConfirmTickets.add(String(ticket || ''));
  }
}

export function signToken(user) {
  const now = Date.now();
  const payload = { uid: user.id, role: user.role, iat: now, exp: now + TOKEN_TTL };
  const body = b64u(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
  return `${body}.${sig}`;
}

/* 切到「需要密码登录」时会记下切换时刻（app_settings.auth_switched_at）：
   在那之前签发的旧登录态一律作废，必须重新输入密码，避免共用电脑上的旧会话继续有效 */
function staleAfterAuthSwitch(p) {
  if (!p || !p.uid) return false;
  try {
    const row = get("SELECT value FROM app_settings WHERE key='auth_switched_at'");
    const sw = row && row.value ? Date.parse(String(row.value)) : 0;
    if (!sw) return false;
    return !p.iat || Number(p.iat) < sw;
  } catch {
    return false;
  }
}

export function verifyToken(token) {
  let p = null;
  try {
    const [body, sig] = String(token || '').split('.');
    if (body && sig) {
      const expect = crypto.createHmac('sha256', SECRET).update(body).digest('base64url');
      if (sig.length === expect.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expect))) {
        const d = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
        if (d && d.exp && d.exp >= Date.now()) p = d;
      }
    }
  } catch { p = null; }
  if (p) return p;
  /* 不是本机签的（离线客户端在线时用的是主站签发的 token）→ 看可信清单里有没有 */
  return trustedTokenPayload(token);
}

function tokenFrom(req, url) {
  const h = req.headers.authorization || '';
  if (h.startsWith('Bearer ')) return h.slice(7).trim();
  if (url && url.searchParams.get('token')) return url.searchParams.get('token');
  const cookie = req.headers.cookie || '';
  const m = cookie.match(/(?:^|;\s*)sid=([^;]+)/);
  if (m) return decodeURIComponent(m[1]);
  return '';
}

export function currentUser(req, res, url) {
  const p = verifyToken(tokenFrom(req, url));
  if (p && !staleAfterAuthSwitch(p)) {
    const u = get('SELECT id,username,name,role,phone,active,skin,avatar,def_company,def_addr,def_agent,ui_font,ui_density,ui_landing,ui_brand,ui_bg,ui_face FROM users WHERE id=?', p.uid);
    if (u && u.active && u.role !== 'guest') return u;
  }
  const gid = guestCookieId(req);
  if (gid) {
    const u = guestUser(gid);
    if (u) { touchGuest(u); return u; }
  }
  return null;
}

export function requireUser(req, res, url) {
  const u = currentUser(req, res, url);
  if (!u) throw unauthorized();
  return u;
}

export function requireRole(user, roles) {
  if (!roles || !roles.length) return;
  if (!roles.includes(user.role)) throw forbidden();
}


export function audit(userId, action, target, detail, ip) {
  try {
    run('INSERT INTO audit (user_id,action,target,detail,ip,created_at) VALUES (?,?,?,?,?,?)',
      userId || null, action, String(target || '').slice(0, 80), String(detail || '').slice(0, 500), String(ip || '').slice(0, 60), nowISO());
  } catch { /* 审计失败不影响业务 */ }
}
