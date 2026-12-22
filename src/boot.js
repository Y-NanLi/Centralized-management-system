/* 服务启动逻辑从 server.js 抽出来，供两种入口复用：
   - server.js：源码 / Docker 部署，监听 PORT，带回收站定时清理 + 每日自动备份；
   - 离线客户端 exe 入口（tools/client/entry.mjs）：监听 127.0.0.1 随机高位端口，不带备份与定时任务。 */
import http from 'node:http';
import { PORT, HOST, OFFLINE_MODE } from './config.js';
import { db } from './db.js';
import { handleApi } from './api.js';
import { serveStatic, warmStaticCache } from './static.js';
import { purgeRecycleBin } from './recycle.js';
import { startBackupScheduler } from './backup.js';

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'same-origin');

  if (url.pathname.startsWith('/api/')) {
    if (OFFLINE_MODE) {
      /* 离线客户端：/api/offline/* 走本机，其它请求按数据源模式决定转发主站（云端数据）还是本机库 */
      const { handleOfflineApi } = await import('./offline/gateway.js');
      await handleOfflineApi(req, res, url);
    } else {
      await handleApi(req, res, url);
    }
    return;
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405).end('Method Not Allowed');
    return;
  }
  await serveStatic(req, res, url);
}

/* 单个请求出错只影响这一个请求：以前静态资源那条路没有兜底，
   一个畸形 URL（/%E0%A4%A）抛 URIError 就会把整个进程带走 */
function safeHandle(req, res) {
  handle(req, res).catch((e) => {
    console.error('[http]', req.method, req.url, e);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }).end('服务器内部错误');
    } else {
      res.destroy();
    }
  });
}

/* 兜底：定时任务 / 回调里漏出来的异步错误只记录，不让服务整体退出 */
process.on('uncaughtException', (e) => console.error('[uncaughtException]', e));
process.on('unhandledRejection', (e) => console.error('[unhandledRejection]', e));

function bannerLine() {
  let line = '首次部署：浏览器打开后先完成 5 步安装向导（系统名称 / 登录方式 / 管理员 / 数据库 / 公司抬头）';
  let name = 'CRM系统';
  try {
    /* 已装好的库直接给登录提示，别让人以为还要再装一遍 */
    const row = db.prepare("SELECT value FROM app_settings WHERE key='installed'").get();
    const brand = db.prepare("SELECT value FROM app_settings WHERE key='sys_name'").get();
    if (brand && brand.value) name = String(brand.value);
    if (row && String(row.value) === '1') {
      const mode = db.prepare("SELECT value FROM app_settings WHERE key='auth_mode'").get();
      line = String(mode && mode.value) === 'password'
        ? '登录需要密码：用安装时设的管理员账号进入'
        : '免密码登录：输用户名即可（管理员按系统设置里的次数连续确认）';
    }
  } catch { /* 表还没建就先给首次部署提示 */ }
  return { name, line };
}

function startHousekeeping() {
  try {
    const p = purgeRecycleBin();
    if (p.moved.documents || p.moved.files) console.log(`回收站到期条目已转入管理员保管区：单据 ${p.moved.documents} 张、文件 ${p.moved.files} 个`);
    if (p.documents || p.files) console.log(`保管区到期已彻底删除：单据 ${p.documents} 张、文件 ${p.files} 个`);
  } catch (e) { console.error('回收站清理失败', e); }
  setInterval(() => {
    try {
      const p = purgeRecycleBin();
      if (p.moved.documents || p.moved.files) console.log(`回收站到期条目已转入管理员保管区：单据 ${p.moved.documents} 张、文件 ${p.moved.files} 个`);
      if (p.documents || p.files) console.log(`保管区到期已彻底删除：单据 ${p.documents} 张、文件 ${p.files} 个`);
    } catch (e) { console.error('回收站清理失败', e); }
  }, 6 * 60 * 60 * 1000).unref();
  /* 每天凌晨自动备份数据库与附件（启动后先补一次当天漏掉的） */
  startBackupScheduler();
}

/**
 * 启动 HTTP 服务。
 * @param {{port?:number, host?:string, offline?:boolean, quiet?:boolean}} opts
 * @returns {Promise<{server:import('node:http').Server, port:number, host:string}>}
 */
export function startServer(opts = {}) {
  const wantPort = opts.port === undefined ? PORT : Number(opts.port);
  const host = opts.host || HOST;
  const offline = opts.offline === undefined ? OFFLINE_MODE : !!opts.offline;
  const quiet = !!opts.quiet;

  const server = http.createServer(safeHandle);

  return new Promise((resolve, reject) => {
    const onError = (e) => reject(e);
    server.once('error', onError);
    server.listen(wantPort, host, () => {
      server.removeListener('error', onError);
      server.on('error', (e) => console.error('[server]', e));
      const addr = server.address();
      const port = addr && typeof addr === 'object' ? addr.port : wantPort;

      if (!quiet) {
        const { name, line } = bannerLine();
        console.log(`\n  ${name} 已启动：http://localhost:${port}\n  ${line}\n`);
        /* 后台把静态资源的 gzip 先算好：第一个打开页面的人不用等 pdf.worker 这种大文件现压 */
        warmStaticCache()
          .then((n) => { if (n) console.log(`静态资源已预热 ${n} 个（gzip 缓存）`); })
          .catch((e) => console.error('静态资源预热失败', e));
      }

      if (!offline) {
        startHousekeeping();
        for (const sig of ['SIGINT', 'SIGTERM']) {
          process.on(sig, () => {
            console.log('\n正在关闭服务…');
            server.close(() => process.exit(0));
          });
        }
      } else {
        /* 离线客户端：后台看门狗定期探测服务器，在线用云端数据、离线切回本机数据并自动上传离线改动 */
        import('./offline/mode.js')
          .then((m) => m.startWatchdog())
          .catch((e) => console.error('[offline] 数据源探测启动失败', e));
      }
      resolve({ server, port, host });
    });
  });
}