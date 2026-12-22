import crypto from 'node:crypto';
import { all, get, run } from '../db.js';
import { audit, mergeGuestData } from '../auth.js';
import { bad, notFound, forbidden, str } from '../util.js';
import { normalizeUsername } from '../username.js';
import { hashPassword } from '../password.js';
import { authMode } from '../settings.js';

const ROLES = ['admin', 'sales', 'warehouse'];

/* 密码只在「需要密码登录」的部署里管用：新建/改密码时按 4–64 位校验 */
function passwordOf(body, required) {
  const pwd = String((body && body.password) || '');
  if (!pwd) {
    if (required) throw bad('当前是需要密码登录，新增用户必须设一个密码');
    return '';
  }
  if (pwd.length < 4) throw bad('密码至少 4 位');
  if (pwd.length > 64) throw bad('密码不要超过 64 位');
  return hashPassword(pwd);
}

export function register(router) {
  /* has_password 只告诉前端「有没有设过密码」，不把哈希带出去 */
  router.get('/api/users', () => all(
    `SELECT id,username,name,role,phone,active,created_at,updated_at,
       CASE WHEN password IS NOT NULL AND password <> '' THEN 1 ELSE 0 END AS has_password
     FROM users WHERE role<>'guest' ORDER BY id`
  ), { roles: ['admin'] });

  /* 给还没设过密码的成员批量生成初始密码（只返回一次明文，管理员复制分发；本人可登录后自行修改） */
  function randomPassword(len = 8) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
    const buf = crypto.randomBytes(len);
    let out = '';
    for (let i = 0; i < len; i++) out += chars[buf[i] % chars.length];
    return out;
  }

  router.post('/api/users/reset-missing-passwords', (ctx) => {
    const rows = all("SELECT id,username,name,role FROM users WHERE role<>'guest' AND active=1 AND (password IS NULL OR password='') ORDER BY id");
    const users = [];
    const now = new Date().toISOString();
    for (const u of rows) {
      const pwd = randomPassword(8);
      run('UPDATE users SET password=?, updated_at=? WHERE id=?', hashPassword(pwd), now, u.id);
      users.push({ id: u.id, username: u.username, name: u.name, role: u.role, password: pwd });
    }
    if (users.length) audit(ctx.user.id, 'user.reset_missing', 'user', `${users.length} 个未设密码账号`, ctx.req.socket.remoteAddress);
    return { count: users.length, users };
  }, { roles: ['admin'] });

  /* 管理员直接给任意成员改密码（不需要知道对方原密码）：留空则生成 8 位随机密码；明文只返回这一次 */
  router.post('/api/users/:id/password', (ctx) => {
    const id = Number(ctx.params.id);
    const u = get("SELECT id,username,name,role FROM users WHERE id=? AND role<>'guest'", id);
    if (!u) throw notFound('用户不存在');
    const input = String(ctx.body.password || '');
    const generated = !input;
    const pwd = generated ? randomPassword(8) : input;
    if (pwd.length < 4) throw bad('密码至少 4 位');
    if (pwd.length > 64) throw bad('密码不要超过 64 位');
    run('UPDATE users SET password=?, updated_at=? WHERE id=?', hashPassword(pwd), new Date().toISOString(), id);
    audit(ctx.user.id, 'user.reset_password', 'user', u.username, ctx.req.socket.remoteAddress);
    return { id: u.id, username: u.username, name: u.name, role: u.role, password: pwd, generated };
  }, { roles: ['admin'] });

  /* 管理员查看“所有人工作台”的成员选择器：含已有数据的游客 */
  router.get('/api/owners', () => all(`
    SELECT u.id,u.username,u.name,u.role,u.active,
      (SELECT COUNT(*) FROM documents d WHERE d.owner_id=u.id AND d.deleted_at IS NULL) AS doc_count,
      (SELECT COUNT(*) FROM customers c WHERE c.created_by=u.id) AS customer_count,
      (SELECT COUNT(*) FROM products p WHERE p.owner_id=u.id) AS product_count,
      (SELECT COUNT(*) FROM files f WHERE f.owner_id=u.id AND f.deleted_at IS NULL) AS file_count
    FROM users u
    WHERE u.role<>'guest'
       OR EXISTS (SELECT 1 FROM documents d WHERE d.owner_id=u.id AND d.deleted_at IS NULL)
       OR EXISTS (SELECT 1 FROM customers c WHERE c.created_by=u.id)
       OR EXISTS (SELECT 1 FROM products p WHERE p.owner_id=u.id)
       OR EXISTS (SELECT 1 FROM files f WHERE f.owner_id=u.id AND f.deleted_at IS NULL)
    ORDER BY CASE WHEN u.role='guest' THEN 1 ELSE 0 END, u.id
  `).map((u) => ({ ...u, display_name: u.role === 'guest' ? (u.name || `游客 #${u.id}`) : (u.name || u.username) })), { roles: ['admin'] });

  /* 临时游客总览：免登录身份不进用户列表，但管理员需要能看到有哪些游客、各自有多少数据 */
  router.get('/api/guests', () => all(`
    SELECT u.id,u.name,u.username,u.active,u.created_at,u.last_seen_at,
      (SELECT COUNT(*) FROM documents d WHERE d.owner_id=u.id AND d.deleted_at IS NULL) AS doc_count,
      (SELECT COUNT(*) FROM customers c WHERE c.created_by=u.id) AS customer_count,
      (SELECT COUNT(*) FROM products p WHERE p.owner_id=u.id) AS product_count,
      (SELECT COUNT(*) FROM files f WHERE f.owner_id=u.id AND f.deleted_at IS NULL) AS file_count,
      /* 回收站/保管区里还挂着的也算他的数据，清空游客时不能连带删掉 */
      (SELECT COUNT(*) FROM documents d WHERE d.owner_id=u.id AND d.deleted_at IS NOT NULL) AS trash_docs,
      (SELECT COUNT(*) FROM files f WHERE f.owner_id=u.id AND f.deleted_at IS NOT NULL) AS trash_files,
      COALESCE(
        u.last_seen_at,
        (SELECT MAX(d.updated_at) FROM documents d WHERE d.owner_id=u.id),
        (SELECT MAX(f.created_at) FROM files f WHERE f.owner_id=u.id),
        (SELECT MAX(c.updated_at) FROM customers c WHERE c.created_by=u.id),
        (SELECT MAX(p.updated_at) FROM products p WHERE p.owner_id=u.id),
        u.created_at
      ) AS last_active
    FROM users u
    WHERE u.role='guest'
    ORDER BY last_active DESC, u.id DESC
  `).map((u) => ({ ...u, display_name: u.name || `游客 #${u.id}` })), { roles: ['admin'] });

  /* 管理员把某个游客名下的单据/客户/货品/文件整体转移到指定账号（同名客户、同款货品自动合并） */
  router.post('/api/guests/:id/transfer', (ctx) => {
    const guestId = Number(ctx.params.id);
    const guest = get("SELECT id,name,username FROM users WHERE id=? AND role='guest'", guestId);
    if (!guest) throw notFound('游客不存在');
    const targetId = Number(ctx.body.user_id);
    const target = get("SELECT id,username,name,role,active FROM users WHERE id=? AND role<>'guest'", targetId);
    if (!target) throw bad('请选择要接收数据的账号');
    if (!target.active) throw bad('该账号已停用，不能接收数据');
    const merged = mergeGuestData(guest.id, target.id);
    audit(ctx.user.id, 'guest.transfer', 'user', `${guest.id}->${target.id}`, ctx.req.socket.remoteAddress);
    return { ok: true, guest: guest.name || `游客 #${guest.id}`, target: target.name || target.username, merged };
  }, { roles: ['admin'] });

  /* 清理空游客：只在完全没有数据、且一小时没活动过的游客里删，避免打断正在用的人。
     回归脚本刚建的游客都还在活动窗口内，带 ?force=1 才连它们一起清（只给测试用）。 */
  router.del('/api/guests/empty', (ctx) => {
    const force = String(ctx.query.get('force') || '') === '1';
    const cutoff = force ? '9999-12-31T00:00:00.000Z' : new Date(Date.now() - 3600e3).toISOString();
    const rows = all(`
      SELECT u.id, u.name FROM users u
      WHERE u.role='guest'
        AND COALESCE(u.last_seen_at, u.created_at) < ?
        AND NOT EXISTS (SELECT 1 FROM documents d WHERE d.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM customers c WHERE c.created_by=u.id)
        AND NOT EXISTS (SELECT 1 FROM products p WHERE p.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM files f WHERE f.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM stamps s WHERE s.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM stamp_docs s WHERE s.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM cost_sheets s WHERE s.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM term_templates t WHERE t.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM receivables r WHERE r.owner_id=u.id)
        AND NOT EXISTS (SELECT 1 FROM payments p WHERE p.owner_id=u.id)
    `, cutoff);
    let removed = 0;
    for (const u of rows) {
      try {
        run('DELETE FROM users WHERE id=? AND role=\'guest\'', u.id);
        removed++;
      } catch {
        /* 还有别的表挂着这个 id（外键挡着），跳过，不硬删 */
      }
    }
    if (removed) audit(ctx.user.id, 'guest.clean', 'guest', `${removed} 个空游客`, ctx.req.socket.remoteAddress);
    return { removed, checked: rows.length };
  }, { roles: ['admin'] });

  router.post('/api/users', (ctx) => {
    const username = normalizeUsername(ctx.body.username);
    const name = str(ctx.body.name, 40) || username;
    const role = ROLES.includes(ctx.body.role) ? ctx.body.role : 'sales';
    if (get('SELECT id FROM users WHERE username=?', username)) throw bad('用户名已存在');
    const pwd = passwordOf(ctx.body, authMode() === 'password');
    const now = new Date().toISOString();
    const id = run('INSERT INTO users (username,name,password,role,phone,active,created_at,updated_at) VALUES (?,?,?,?,?,1,?,?)',
      username, name, pwd, role, str(ctx.body.phone, 60), now, now).lastId;
    audit(ctx.user.id, 'user.create', 'user', `${username}/${role}`, ctx.req.socket.remoteAddress);
    return get('SELECT id,username,name,role,phone,active FROM users WHERE id=?', id);
  }, { roles: ['admin'] });

  router.put('/api/users/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const u = get('SELECT * FROM users WHERE id=?', id);
    if (!u) throw notFound('用户不存在');
    const role = ROLES.includes(ctx.body.role) ? ctx.body.role : u.role;
    if (u.role === 'admin' && role !== 'admin' && all("SELECT id FROM users WHERE role='admin' AND active=1").length <= 1) {
      throw bad('至少要保留一个管理员');
    }
    run('UPDATE users SET name=?, role=?, phone=?, active=?, updated_at=? WHERE id=?',
      str(ctx.body.name, 40) || u.name, role, str(ctx.body.phone == null ? u.phone : ctx.body.phone, 60),
      ctx.body.active == null ? u.active : (ctx.body.active ? 1 : 0), new Date().toISOString(), id);
    /* 管理员重置别人的密码：只在有密码登录时才出现这个字段 */
    const pwd = passwordOf(ctx.body, false);
    if (pwd) run('UPDATE users SET password=? WHERE id=?', pwd, id);
    audit(ctx.user.id, 'user.update', 'user', String(id), ctx.req.socket.remoteAddress);
    return get('SELECT id,username,name,role,phone,active FROM users WHERE id=?', id);
  }, { roles: ['admin'] });

  router.del('/api/users/:id', (ctx) => {
    const id = Number(ctx.params.id);
    if (id === ctx.user.id) throw forbidden('不能删除自己');
    const u = get('SELECT * FROM users WHERE id=?', id);
    if (!u) throw notFound('用户不存在');
    if (u.role === 'admin' && all("SELECT id FROM users WHERE role='admin' AND active=1").length <= 1) throw bad('至少要保留一个管理员');
    run('UPDATE users SET active=0, updated_at=? WHERE id=?', new Date().toISOString(), id);
    audit(ctx.user.id, 'user.disable', 'user', String(id), ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: ['admin'] });
}
