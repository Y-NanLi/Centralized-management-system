/* 离线客户端相关接口。同一份路由代码在两种模式下各注册一半：
   - 主站（默认）：发客户端（下载单文件 exe）、客户端 key 推拉数据、查看/吊销已发客户端；
   - 离线客户端（CRM_OFFLINE=1，跑在用户电脑上）：查本机离线状态、把本机改动同步回主站。 */
import fs from 'node:fs';
import path from 'node:path';
import { audit, currentUser } from '../auth.js';
import { all, get, run } from '../db.js';
import { APP_VERSION, DATA_DIR, OFFLINE_MODE } from '../config.js';
import { HttpError, notFound, nowISO } from '../util.js';
import { applyServerSync, fileRowByUid, offlineStatus, probeServer, runClientSync, writeFileBlob } from '../offline/sync.js';
import { createClientExe, publicBaseUrl, touchClientSync, userByClientKey } from '../offline/exe.js';
import { absFile } from '../service.js';

const clientCfgPath = () => path.join(DATA_DIR, 'client.json');
function readClientConfig() {
  try { return JSON.parse(fs.readFileSync(clientCfgPath(), 'utf8').replace(/^\uFEFF/, '')) || {}; } catch { return {}; }
}
function writeClientConfig(cfg) {
  fs.writeFileSync(clientCfgPath(), JSON.stringify(cfg, null, 2));
}

export function register(router) {
  if (OFFLINE_MODE) {
    /* ---------- 离线客户端本机 ---------- */
    router.get('/api/offline/ping', () => ({ offline: true, version: APP_VERSION, time: nowISO() }), { auth: false });
    router.get('/api/offline/status', async () => offlineStatus(readClientConfig()), { roles: ['admin', 'warehouse', 'sales'] });
    /* 快速探测（1.2 秒超时）：状态条/手动同步前先问一下服务器在不在，连不上就不用干等同步请求超时 */
    router.get('/api/offline/probe', async () => probeServer(readClientConfig(), 1200), { roles: ['admin', 'warehouse', 'sales'] });

    router.post('/api/offline/sync', async () => {
      const cfg = readClientConfig();
      try {
        const r = await runClientSync(cfg);
        const at = nowISO();
        Object.assign(cfg, {
          since: r.now,
          last_sync: at,
          last_result: {
            ok: true, at, pushed: r.pushed, pulled: r.pulled, failed: r.failed.length,
            overwritten: (r.overwritten || []).length, pending_total: r.pending_total,
          },
        });
        writeClientConfig(cfg);
        return { ...r, last_sync: at };
      } catch (e) {
        try {
          cfg.last_result = { ok: false, at: nowISO(), error: e.message };
          writeClientConfig(cfg);
        } catch { /* 写状态失败不影响报错 */ }
        throw new HttpError(502, '同步失败：' + e.message, 'sync_failed');
      }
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
      return await offlineStatus(cfg);
    }, { roles: ['admin', 'warehouse', 'sales'] });

    /* 退出离线客户端：exe 现在不弹黑窗口了，状态条上的「退出」走这里把本机进程关掉（未同步改动仍留在本地） */
    router.post('/api/offline/exit', (ctx) => {
      ctx.res.on('finish', () => setTimeout(() => process.exit(0), 200));
      return { bye: true };
    }, { roles: ['admin', 'warehouse', 'sales'] });

    /* 页面里「生成客户端」按钮在离线客户端里也可能被点到：给一句明确提示 */
    router.get('/api/offline/client', () => {
      throw new HttpError(400, '当前已经在离线客户端里，不需要再生成客户端；服务器恢复后在页面底部状态条点「双向同步」把改动传回去', 'already_offline');
    }, { roles: ['admin', 'warehouse', 'sales'] });
    return;
  }

  /* ---------- 主站 ---------- */
  router.get('/api/offline/ping', () => ({ offline: false, version: APP_VERSION, time: nowISO() }), { auth: false });
  /* 前端的离线状态条 / 设置页每次进入都会探测一次：主站明确回 offline:false，不报 404 */
  router.get('/api/offline/status', () => ({ offline: false, version: APP_VERSION }), { auth: false });

  /* 客户端推拉数据：优先用 x-client-key 鉴权，也允许普通管理员/仓库登录态（调试、脚本） */
  const clientUser = (ctx) => {
    const key = String(ctx.req.headers['x-client-key'] || '');
    const byKey = key ? userByClientKey(key) : null;
    if (byKey) return byKey;
    const u = currentUser(ctx.req, ctx.res, ctx.url);
    if (!u || !['admin', 'warehouse', 'sales'].includes(u.role)) throw new HttpError(401, '客户端密钥无效或已被吊销', 'unauthorized');
    return { id: u.id, username: u.username, name: u.name, role: u.role, client_id: null };
  };
  router.post('/api/offline/sync', async (ctx) => {
    const user = clientUser(ctx);
    const r = applyServerSync(ctx.body || {}, user);
    touchClientSync(user.client_id);
    return r;
  }, { auth: false });

  /* 附件文件内容通道：同步里的 files 行只传元数据，二进制走这里按 uid 上传 / 下载 */
  const canTouchFile = (user, row) => user.role !== 'sales' || Number(row.owner_id) === Number(user.id);
  router.get('/api/offline/blob', (ctx) => {
    const user = clientUser(ctx);
    const row = fileRowByUid(ctx.query.get('uid'));
    if (!row) throw notFound('文件不存在');
    if (!canTouchFile(user, row)) throw new HttpError(403, '无权读取他人的文件', 'forbidden');
    const full = absFile(row);
    if (!row.stored || !fs.existsSync(full)) throw notFound('文件内容不存在');
    ctx.res.writeHead(200, {
      'Content-Type': row.mime || 'application/octet-stream',
      'Content-Length': fs.statSync(full).size,
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(full).pipe(ctx.res);
    return undefined;
  }, { auth: false });
  router.post('/api/offline/blob', (ctx) => {
    const user = clientUser(ctx);
    const uid = String(ctx.query.get('uid') || '');
    const row = fileRowByUid(uid);
    if (!row) throw notFound('文件记录不存在，请先同步文件信息');
    if (!canTouchFile(user, row)) throw new HttpError(403, '无权上传他人的文件', 'forbidden');
    if (!Buffer.isBuffer(ctx.raw) || !ctx.raw.length) throw new HttpError(400, '没有收到文件内容', 'empty_blob');
    return writeFileBlob(row, ctx.raw);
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