import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { get, run, tx } from '../db.js';
import { DATA_DIR } from '../config.js';
import { hashPassword } from '../password.js';
import { normalizeUsername } from '../username.js';
import { bad, forbidden, str, num, nowISO } from '../util.js';
import {
  isInstalled, saveSetting, settingOf, authMode, brandInfo, logoFile, saveLogo, clearLogo, LOGO_MAX, markOf,
} from '../settings.js';

/* 数据库配置文件：向导里选外置 MySQL 时把连接参数落盘，下一步数据层切换时直接读它 */
const DB_FILE = path.join(DATA_DIR, 'db.json');

const DB_MODES = ['internal', 'mysql'];

/* 只是探一下 host:port 通不通，不做真正的数据库登录（驱动还没接） */
function probeTcp(host, port, timeout = 4000) {
  return new Promise((resolve) => {
    const started = Date.now();
    const sock = net.connect({ host, port });
    const done = (ok, message) => {
      sock.removeAllListeners();
      sock.destroy();
      resolve({ ok, message, ms: Date.now() - started });
    };
    sock.setTimeout(timeout);
    sock.once('connect', () => done(true, '端口可访问'));
    sock.once('timeout', () => done(false, `${timeout / 1000} 秒内没连上，检查地址、端口和防火墙`));
    sock.once('error', (e) => {
      const map = { ECONNREFUSED: '端口拒绝连接，确认数据库已启动、端口正确', ENOTFOUND: '主机名解析不到，换成 IP 试试', EHOSTUNREACH: '网络不可达' };
      done(false, map[e.code] || e.message);
    });
  });
}

function assertNotInstalled() {
  if (isInstalled()) throw forbidden('系统已经安装过了，安装向导已关闭');
}

function cleanCompanies(list) {
  if (!Array.isArray(list) || !list.length) throw bad('至少要填一家公司抬头');
  const out = [];
  const codes = new Set();
  for (const raw of list) {
    const code = String((raw && raw.code) || '').trim().toUpperCase();
    const name = str(raw && raw.name, 120);
    if (!/^[A-Z]{2,6}$/.test(code)) throw bad(`公司代码「${code || '空'}」不合法：用 2–6 位大写字母，例如 AC`);
    if (codes.has(code)) throw bad(`公司代码 ${code} 重复了`);
    if (!name) throw bad('请填写公司全称');
    codes.add(code);
    out.push({
      code,
      name,
      short_name: str(raw.short_name, 40) || '',
      addr: str(raw.addr, 200) || '',
      rep: str(raw.rep, 40) || '',
      phone: str(raw.phone, 60) || '',
      fax: str(raw.fax, 60) || '',
    });
  }
  return out;
}

export function register(router) {
  /* ---------- 公开品牌信息 + 系统 Logo（登录页、向导页都要用） ---------- */
  router.get('/api/brand', () => brandInfo(), { auth: false });

  router.get('/api/brand/logo', (ctx) => {
    const f = logoFile();
    if (!f) throw bad('还没有设置系统 Logo');
    const buf = fs.readFileSync(f.full);
    ctx.res.writeHead(200, {
      'Content-Type': f.mime,
      'Content-Length': buf.length,
      'Cache-Control': 'public, max-age=86400',
    });
    ctx.res.end(buf);
  }, { auth: false });

  /* ---------- 向导状态：前端启动第一件事就是问它 ---------- */
  router.get('/api/setup/status', () => ({
    needed: !isInstalled(),
    brand: brandInfo(),
    defaults: {
      sys_name: 'CRM系统',
      sys_sub: '报价 · 合同 · 送货单',
      admin_username: 'admin',
      admin_name: '系统管理员',
      auth_mode: settingOf('auth_mode'),
      admin_confirm: Number(settingOf('admin_confirm')) || 2,
      db_mode: settingOf('db_mode'),
      db_path: path.join(DATA_DIR, 'app.db'),
    },
  }), { auth: false });

  /* ---------- 外置数据库：先探端口，再决定要不要保存 ---------- */
  router.post('/api/setup/test-db', async (ctx) => {
    assertNotInstalled();
    const host = str(ctx.body.host, 120);
    const port = Math.round(num(ctx.body.port)) || 3306;
    if (!host) throw bad('请填写数据库地址');
    if (!(port > 0 && port < 65536)) throw bad('端口要在 1–65535 之间');
    const r = await probeTcp(host.trim(), port);
    return { host: host.trim(), port, ...r };
  }, { auth: false });

  /* ---------- 执行安装 ---------- */
  router.post('/api/setup', async (ctx) => {
    assertNotInstalled();
    const t0 = Date.now();
    console.log(`[setup] 收到安装请求（${ctx.raw ? ctx.raw.length : 0} 字节）`);
    const b = ctx.body || {};

    const sysName = str(b.sys_name, 40).trim();
    if (!sysName) throw bad('请填写系统名称');
    const sysSub = str(b.sys_sub, 60).trim();

    const authMode = b.auth_mode === 'password' ? 'password' : 'open';
    const confirmTimes = authMode === 'open' ? Math.min(5, Math.max(1, Math.round(num(b.admin_confirm)) || 2)) : 1;

    const adminIn = b.admin || {};
    const username = normalizeUsername(adminIn.username || 'admin');
    const adminName = str(adminIn.name, 40).trim() || '系统管理员';
    const password = String(adminIn.password || '');
    if (authMode === 'password') {
      if (password.length < 4) throw bad('登录需要密码时，管理员密码至少 4 位');
      if (password.length > 64) throw bad('密码不要超过 64 位');
    }

    const companies = cleanCompanies(b.companies);

    const dbMode = DB_MODES.includes(b.db && b.db.mode) ? b.db.mode : 'internal';
    let dbConf = null;
    if (dbMode === 'mysql') {
      const d = b.db || {};
      const host = str(d.host, 120).trim();
      const port = Math.round(num(d.port)) || 3306;
      const user = str(d.user, 60).trim();
      const database = str(d.database, 60).trim();
      if (!host || !user || !database) throw bad('外置 MySQL 要填地址、账号和库名');
      if (!(port > 0 && port < 65536)) throw bad('数据库端口要在 1–65535 之间');
      dbConf = {
        mode: 'mysql', host, port, user, password: String(d.password || ''), database,
        saved_at: nowISO(),
        note: '本版只在向导里保存并校验参数，数据层仍是内置 SQLite；接入 MySQL 驱动的改造紧接着做',
      };
    }

    let logoName = '';
    const logoData = String(b.logo || '');
    if (logoData.startsWith('data:image/')) {
      const m = /^data:(image\/[a-z0-9.+-]+);base64,(.+)$/i.exec(logoData);
      if (!m) throw bad('Logo 图片格式不对，换一张 PNG / JPG');
      const buf = Buffer.from(m[2], 'base64');
      if (buf.length > LOGO_MAX) throw bad('Logo 图片请控制在 2MB 以内');
      try { logoName = saveLogo(buf, m[1]); } catch (e) { throw bad(e.message); }
    }

    if (get('SELECT id FROM users WHERE username=?', username)) throw bad('这个用户名已经存在了，换一个');

    tx(() => {
      /* 内置抬头（捷信通 / 悦智乐 / 安驰）一律清掉，改成用户在向导里填的 */
      run('DELETE FROM companies');
      const t = nowISO();
      for (const c of companies) {
        run(`INSERT INTO companies (code,name,short_name,addr,rep,phone,fax,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)`,
          c.code, c.name, c.short_name, c.addr, c.rep, c.phone, c.fax, t, t);
      }
      run('INSERT INTO users (username,name,password,role,phone,active,created_at,updated_at) VALUES (?,?,?,?,?,1,?,?)',
        username, adminName, authMode === 'password' ? hashPassword(password) : '', 'admin', '', t, t);
      saveSetting('sys_name', sysName);
      saveSetting('sys_sub', sysSub);
      saveSetting('sys_mark', markOf(sysName));
      saveSetting('auth_mode', authMode);
      saveSetting('admin_confirm', String(confirmTimes));
      saveSetting('db_mode', dbMode);
      if (dbConf) {
        saveSetting('db_host', dbConf.host);
        saveSetting('db_port', String(dbConf.port));
        saveSetting('db_name', dbConf.database);
        saveSetting('db_user', dbConf.user);
      }
      saveSetting('installed', '1');
    });

    if (dbConf) {
      try { fs.writeFileSync(DB_FILE, JSON.stringify(dbConf, null, 2), 'utf8'); } catch (e) { console.error('db.json 写入失败', e); }
    }

    console.log(`[setup] 安装完成，用时 ${Date.now() - t0}ms`);
    return {
      ok: true,
      brand: brandInfo(),
      admin: { username, name: adminName, auth_mode: authMode, confirm_times: confirmTimes },
      companies: companies.map((c) => c.code),
      db: { mode: dbMode, saved: !!dbConf, file: dbConf ? DB_FILE : '' },
      logo: logoName,
    };
  }, { auth: false });

  /* ---------- 装好之后：系统设置里改品牌 / 登录方式（只有管理员能改） ---------- */
  router.get('/api/system/settings', (ctx) => {
    const me = get('SELECT password FROM users WHERE id=?', ctx.user.id);
    const noPwd = get("SELECT COUNT(*) AS n FROM users WHERE role<>'guest' AND active=1 AND (password IS NULL OR password='')");
    return {
      ...brandInfo(),
      has_password: !!(me && me.password),
      no_password_users: Number(noPwd ? noPwd.n : 0),
      db_mode: settingOf('db_mode'),
    };
  }, { roles: ['admin'] });

  router.put('/api/system/brand', (ctx) => {
    const name = str(ctx.body.sys_name, 40).trim();
    if (!name) throw bad('系统名称不能空');
    const oldName = settingOf('sys_name');
    const oldMark = settingOf('sys_mark');
    /* 图标文字装的时候按名称取的，之后改名就跟着变；老库定过的 AC 不动 */
    if (!oldMark || oldMark === Array.from(oldName).slice(0, 2).join('') || oldMark === markOf(oldName)) {
      saveSetting('sys_mark', markOf(name));
    }
    saveSetting('sys_name', name);
    saveSetting('sys_sub', str(ctx.body.sys_sub, 60).trim());
    return brandInfo();
  }, { roles: ['admin'] });

  router.post('/api/system/logo', async (ctx) => {
    const form = await ctx.form();
    const f = (form || []).find((p) => p.filename && p.data && p.data.length);
    if (!f) throw bad('没有收到图片');
    try { saveLogo(f.data, f.contentType); } catch (e) { throw bad(e.message); }
    return brandInfo();
  }, { roles: ['admin'] });

  router.del('/api/system/logo', () => {
    clearLogo();
    return brandInfo();
  }, { roles: ['admin'] });

  /* 切换登录方式：改成密码登录时，管理员自己必须已经有密码，没有就当场设一个；
   已有密码也可以在这里填新密码重设（忘记管理员密码时不用再停服务跑脚本） */
  router.put('/api/system/auth', (ctx) => {
    const mode = ctx.body.auth_mode === 'password' ? 'password' : 'open';
    const me = get('SELECT * FROM users WHERE id=?', ctx.user.id);
    const pwd = String(ctx.body.password || '');
    if (mode === 'password') {
      if (!me.password && pwd.length < 4) throw bad('改成密码登录前，先给管理员设一个至少 4 位的密码');
      if (pwd) {
        if (pwd.length < 4) throw bad('管理员密码至少 4 位');
        if (pwd.length > 64) throw bad('密码不要超过 64 位');
        run('UPDATE users SET password=?, updated_at=? WHERE id=?', hashPassword(pwd), nowISO(), me.id);
      }
    }
    const times = mode === 'open' ? Math.min(5, Math.max(1, Math.round(num(ctx.body.admin_confirm)) || 2)) : 1;
    const wasMode = authMode();
    saveSetting('auth_mode', mode);
    /* 从免密切到密码登录：记下切换时刻，之前签发的旧登录态全部作废，必须重新输密码 */
    if (mode === 'password' && wasMode !== 'password') saveSetting('auth_switched_at', nowISO());
    saveSetting('admin_confirm', String(times));
    return brandInfo();
  }, { roles: ['admin'] });
}
