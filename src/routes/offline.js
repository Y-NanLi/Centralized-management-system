/* 离线客户端相关接口。同一份路由代码在两种模式下各注册一半：
   - 主站（默认）：发客户端（下载单文件 exe）、客户端 key 推拉数据、查看/吊销已发客户端；
   - 离线客户端（CRM_OFFLINE=1，跑在用户电脑上）：查本机离线状态、把本机改动同步回主站。 */
import fs from 'node:fs';
import path from 'node:path';
import { audit, currentUser } from '../auth.js';
import { all, get, run } from '../db.js';
import { APP_VERSION, DATA_DIR, OFFLINE_MODE } from '../config.js';
import { HttpError, notFound, nowISO } from '../util.js';
import { applyServerSync } from '../offline/sync.js';
import { modeInfo, pendingCounts, pushedTotal, refreshMode } from '../offline/mode.js';
import { createClientExe, ensureAppPack, publicBaseUrl, touchClientSync, userByClientKey } from '../offline/exe.js';

/* 热更新元信息：本机 app 目录里 hot.json 记录的「从 exe 自带版本 from 热更新到 to」 */
function hotMeta(cfg) {
  try {
    const p = path.join(process.env.CRM_ROOT || '', 'hot.json');
    if (!process.env.CRM_ROOT) return null;
    const j = JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '')) || null;
    if (j && j.to && j.from === String((cfg && cfg.version) || '')) return j;
  } catch { /* 没热更新过 */ }
  return null;
}

const clientCfgPath = () => path.join(DATA_DIR, 'client.json');
function readClientConfig() {
  try { return JSON.parse(fs.readFileSync(clientCfgPath(), 'utf8').replace(/^\uFEFF/, '')) || {}; } catch { return {}; }
}
function writeClientConfig(cfg) {
  fs.writeFileSync(clientCfgPath(), JSON.stringify(cfg, null, 2));
}
/* 离线客户端状态条数据：mode=cloud 在线用云端数据 / mode=local 离线用本机数据 */
function localStatus(cfg, info) {
  const p = pendingCounts();
  const hm = hotMeta(cfg);
  return {
    offline: true,
    mode: info.mode,
    reachable: info.reachable,
    /* 实际在跑的版本：热更新过就是热更新到的版本，否则是 exe 自带版本 */
    version: (hm && hm.to) || (cfg && cfg.version) || APP_VERSION,
    exe_version: (cfg && cfg.version) || APP_VERSION,
    hot: !!(hm && hm.to),
    hot_capable: process.env.CRM_HOT === '1',
    server_version: info.server_version || '',
    server_url: (cfg && cfg.server_url) || '',
    user_id: (cfg && cfg.user_id) || null,
    user_name: (cfg && cfg.user_name) || '',
    username: (cfg && cfg.username) || '',
    role: (cfg && cfg.role) || '',
    last_sync: (cfg && cfg.last_sync) || null,
    last_result: (cfg && cfg.last_result) || null,
    last_upload: info.last_upload || null,
    pending: { customers: p.customers, products: p.products, documents: p.documents },
    pending_total: p.total,
    last_error: info.last_error || '',
    data_dir: DATA_DIR,
  };
}

export function register(router) {
  if (OFFLINE_MODE) {
    /* ---------- 离线客户端本机 ---------- */
    router.get('/api/offline/ping', () => ({ offline: true, version: APP_VERSION, time: nowISO() }), { auth: false });
    router.get('/api/offline/status', async () => {
      await refreshMode(false);
      return localStatus(readClientConfig(), modeInfo());
    }, { roles: ['admin', 'warehouse', 'sales'] });
    /* 立刻探一次服务器（不等缓存 / 看门狗），状态条和手动按钮用 */
    router.get('/api/offline/probe', async () => {
      await refreshMode(true);
      const info = modeInfo();
      return { reachable: info.reachable, server_version: info.server_version, mode: info.mode };
    }, { roles: ['admin', 'warehouse', 'sales'] });

    /* 手动「上传本机改动」：立刻探一次服务器；在线且有本机改动就上传，上传干净后切到云端数据 */
    router.post('/api/offline/sync', async () => {
      const before = pendingCounts().total;
      await refreshMode(true);
      const info = modeInfo();
      const cfg = readClientConfig();
      const p = pendingCounts();
      if (!info.reachable) {
        throw new HttpError(502, '服务器连不上，当前使用本机数据；改动保存在本机，服务器恢复在线后会自动上传', 'offline_keep_local');
      }
      if (info.mode !== 'cloud') {
        throw new HttpError(502, info.last_error || '本机改动上传失败，请稍后重试', 'upload_failed');
      }
      const up = info.last_upload || {};
      const pushed = before > 0 ? (up.pushed || {}) : {};
      return {
        mode: 'cloud',
        pushed,
        pushed_total: before > 0 ? pushedTotal(pushed) : 0,
        uploaded: before,
        failed: before > 0 ? (up.failed || []) : [],
        pending: { customers: p.customers, products: p.products, documents: p.documents },
        pending_total: p.total,
        last_sync: cfg.last_sync || up.at || null,
      };
    }, { roles: ['admin', 'warehouse', 'sales'] });

    /* 在状态条上直接改同步服务器地址（服务器 IP 换了、或者从局域网切到外网时不用重新生成客户端） */
    router.post('/api/offline/config', async (ctx) => {
      const raw = String((ctx.body && ctx.body.server_url) || '').trim();
      let u = null;
      try { u = new URL(raw); } catch { u = null; }
      if (!u || !/^https?:$/.test(u.protocol) || !u.hostname) {
        throw new HttpError(400, '服务器地址格式不对，请填 http:// 或 https:// 开头的完整地址，例如 http://192.168.1.10:9000', 'bad_server_url');
      }
      const clean = (u.origin + (u.pathname === '/' ? '' : u.pathname)).replace(/\/+$/, '');
      const cfg = readClientConfig();
      cfg.server_url = clean;
      writeClientConfig(cfg);
      await refreshMode(true);
      return localStatus(cfg, modeInfo());
    }, { roles: ['admin', 'warehouse', 'sales'] });

    /* 退出离线客户端：状态条上的「退出」走这里把本机进程关掉（未上传改动仍留在本地，下次打开会自动上传） */
    router.post('/api/offline/exit', (ctx) => {
      ctx.res.on('finish', () => setTimeout(() => process.exit(0), 200));
      return { bye: true };
    }, { roles: ['admin', 'warehouse', 'sales'] });

    /* 页面里「生成客户端」按钮在离线客户端里也可能被点到：给一句明确提示 */
    router.get('/api/offline/client', () => {
      throw new HttpError(400, '当前已经在离线客户端里，不需要再生成客户端；服务器在线时自动用云端数据，离线时用本机数据', 'already_offline');
    }, { roles: ['admin', 'warehouse', 'sales'] });
    return;
  }

  /* ---------- 主站 ---------- */
  router.get('/api/offline/ping', () => ({ offline: false, version: APP_VERSION, time: nowISO() }), { auth: false });
  /* 前端的离线状态条 / 设置页每次进入都会探测一次：主站明确回 offline:false，不报 404 */
  router.get('/api/offline/status', () => ({ offline: false, version: APP_VERSION }), { auth: false });

  /* 客户端推拉数据：优先用 x-client-key 鉴权，也允许普通管理员/仓库登录态（调试、脚本） */
  router.post('/api/offline/sync', async (ctx) => {
    const key = String(ctx.req.headers['x-client-key'] || '');
    let user = key ? userByClientKey(key) : null;
    if (!user) {
      const u = currentUser(ctx.req, ctx.res, ctx.url);
      if (!u || !['admin', 'warehouse', 'sales'].includes(u.role)) throw new HttpError(401, '客户端密钥无效或已被吊销', 'unauthorized');
      user = { id: u.id, username: u.username, name: u.name, role: u.role, client_id: null };
    }
    const r = applyServerSync(ctx.body || {}, user);
    touchClientSync(user.client_id);
    return r;
  }, { auth: false });

  /* 网页「生成客户端」：现场拍快照 + 底包 exe 追加尾部，流式返回单个 exe */
  router.get('/api/offline/client', async (ctx) => {
    const t0 = Date.now();
    let file = null;
    try {
      const r = await createClientExe({
        user: ctx.user,
        serverUrl: publicBaseUrl(ctx.req),
        log: (m) => console.log(`[offline] ${m}`),
      });
      file = r.file;
      const stat = fs.statSync(file);
      const ascii = `CRM-Offline-Client-v${APP_VERSION}.exe`;
      const pretty = `CRM离线客户端-v${APP_VERSION}.exe`;
      ctx.res.writeHead(200, {
        'Content-Type': 'application/vnd.microsoft.portable-executable',
        'Content-Length': stat.size,
        'Content-Disposition': `attachment; filename="${ascii}"; filename*=UTF-8''${encodeURIComponent(pretty)}`,
        'Cache-Control': 'no-store',
      });
      audit(ctx.user.id, 'offline.client', '生成离线客户端',
        `${pretty} ${(stat.size / 1048576).toFixed(1)}MB ${((Date.now() - t0) / 1000).toFixed(1)}s`);
      const stream = fs.createReadStream(file);
      const cleanup = () => { try { fs.rmSync(file, { force: true }); } catch { /* 已删 */ } };
      stream.on('close', cleanup);
      stream.on('error', cleanup);
      ctx.res.on('close', () => { try { stream.destroy(); } catch { /* 已结束 */ } });
      stream.pipe(ctx.res);
      return undefined;
    } catch (e) {
      if (file) { try { fs.rmSync(file, { force: true }); } catch { /* 已删 */ } }
      if (!ctx.res.headersSent) throw new HttpError(500, '生成客户端失败：' + e.message, 'client_build_failed');
      return undefined;
    }
  }, { roles: ['admin', 'warehouse', 'sales'] });

  /* 客户端启动时检查热更新：服务器版本比 exe 新就下发新的资源包（app.cjs + 前端页面），不用重新下载 exe */
  const hotClient = (ctx) => {
    const key = String(ctx.req.headers['x-client-key'] || '');
    const user = key ? userByClientKey(key) : null;
    if (!user) throw new HttpError(401, '客户端密钥无效或已被吊销', 'unauthorized');
    return user;
  };
  router.get('/api/offline/hot/manifest', async (ctx) => {
    hotClient(ctx);
    const p = await ensureAppPack((m) => console.log(`[offline] ${m}`));
    return { version: p.version, sha256: p.sha256, size: p.size };
  }, { auth: false });
  router.get('/api/offline/hot/pack', async (ctx) => {
    hotClient(ctx);
    const p = await ensureAppPack();
    const stat = fs.statSync(p.file);
    ctx.res.writeHead(200, {
      'Content-Type': 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-store',
    });
    const stream = fs.createReadStream(p.file);
    stream.on('error', () => { try { ctx.res.destroy(); } catch { /* 已结束 */ } });
    ctx.res.on('close', () => { try { stream.destroy(); } catch { /* 已结束 */ } });
    stream.pipe(ctx.res);
    return undefined;
  }, { auth: false });

  router.get('/api/offline/clients', () => ({
    items: all(`SELECT c.id, c.name, c.created_at, c.last_sync_at, c.revoked_at,
        u.username, u.name AS user_name, u.role
      FROM offline_clients c LEFT JOIN users u ON u.id = c.user_id ORDER BY c.id DESC LIMIT 200`),
  }), { roles: ['admin'] });

  router.del('/api/offline/clients/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const row = get('SELECT * FROM offline_clients WHERE id=?', id);
    if (!row) throw notFound('客户端不存在');
    if (!row.revoked_at) {
      run('UPDATE offline_clients SET revoked_at=? WHERE id=?', nowISO(), id);
      audit(ctx.user.id, 'offline.revoke', '吊销离线客户端', row.name || String(id));
    }
    return { id, revoked_at: row.revoked_at || nowISO() };
  }, { roles: ['admin'] });
}