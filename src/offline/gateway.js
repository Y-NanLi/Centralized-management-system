/* 离线客户端本地服务的 API 网关：
   - /api/offline/* 永远由本机处理（状态条、改地址、退出、探测）；
   - 其它 /api/*：服务器在线（cloud）→ 原样转发到主站，用云端数据；服务器连不上（local）→ 本机离线库处理。
   转发时顺手记下主站签发 / 认可的登录 token（trust.js），这样服务器突然掉线切回本机数据后，
   当前登录态还能继续用本机库，不用重新登录。 */
import http from 'node:http';
import https from 'node:https';
import { handleApi } from '../api.js';
import { getMode, forceRefreshMode, modeInfo } from './mode.js';
import { rememberToken } from './trust.js';

function sendJson(res, status, obj) {
  if (res.headersSent) { try { res.end(); } catch { /* 已结束 */ } return; }
  const body = Buffer.from(JSON.stringify(obj));
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function bearerOf(req) {
  const h = String(req.headers.authorization || '');
  return h.startsWith('Bearer ') ? h.slice(7).trim() : '';
}

function proxyToCloud(req, res, url) {
  const base = String(modeInfo().server_url || '').replace(/\/+$/, '');
  let target = null;
  try { target = new URL(base); } catch { target = null; }
  if (!target || !/^https?:$/.test(target.protocol)) {
    sendJson(res, 502, { ok: false, error: '还没有配置同步服务器地址，当前用本机数据', code: 'no_server' });
    return;
  }
  const lib = target.protocol === 'https:' ? https : http;
  const headers = { ...req.headers };
  delete headers.host;
  delete headers.connection;
  delete headers['proxy-connection'];
  delete headers['keep-alive'];
  delete headers['transfer-encoding'];
  headers.host = target.host;

  const bearer = bearerOf(req);
  const captureBody = req.method === 'POST' && url.pathname.startsWith('/api/auth/login');

  const preq = lib.request({
    protocol: target.protocol,
    hostname: target.hostname,
    port: target.port || (target.protocol === 'https:' ? 443 : 80),
    method: req.method,
    path: url.pathname + url.search,
    headers,
  }, (pres) => {
    const status = pres.statusCode || 502;
    const okStatus = status < 400;
    if (okStatus && bearer) rememberToken(bearer);
    if (captureBody) {
      /* 登录 / 二次确认的响应很小：收下来顺手把主站签发的 token 记进可信清单，再原样回给前端 */
      const chunks = [];
      pres.on('data', (c) => chunks.push(c));
      pres.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (okStatus) {
          try {
            const j = JSON.parse(buf.toString('utf8'));
            const t = j && ((j.data && j.data.token) || j.token);
            if (t) rememberToken(t);
          } catch { /* 不是 JSON 也照样回给前端 */ }
        }
        const h = { ...pres.headers };
        delete h['transfer-encoding'];
        h['content-length'] = String(buf.length);
        res.writeHead(status, h);
        res.end(buf);
      });
      pres.on('error', () => { try { res.end(); } catch { /* 已结束 */ } });
    } else {
      res.writeHead(status, pres.headers);
      pres.pipe(res);
      pres.on('error', () => { try { res.destroy(); } catch { /* 忽略 */ } });
    }
  });
  preq.on('error', (e) => {
    /* 在线状态下主站突然挂了：立刻标记探测过期并尝试切回本机数据，让下一次轮询尽快反映出来 */
    forceRefreshMode().catch(() => {});
    sendJson(res, 502, {
      ok: false,
      error: '服务器连不上，请稍后重试（即将切换到本机离线数据）：' + (e && e.message ? e.message : e),
      code: 'server_unreachable',
    });
  });
  req.on('aborted', () => { try { preq.destroy(); } catch { /* 忽略 */ } });
  req.on('error', () => { try { preq.destroy(); } catch { /* 忽略 */ } });
  req.pipe(preq);
}

export async function handleOfflineApi(req, res, url) {
  if (url.pathname.startsWith('/api/offline/')) {
    await handleApi(req, res, url);
    return;
  }
  const mode = await getMode();
  if (mode === 'cloud') {
    proxyToCloud(req, res, url);
    return;
  }
  await handleApi(req, res, url);
}