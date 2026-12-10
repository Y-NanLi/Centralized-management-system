import http from 'node:http';
import { PORT, HOST } from './src/config.js';
import { db } from './src/db.js';
import { handleApi } from './src/api.js';
import { serveStatic, warmStaticCache } from './src/static.js';
import { purgeRecycleBin } from './src/recycle.js';
import { startBackupScheduler } from './src/backup.js';

async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'same-origin');

  if (url.pathname.startsWith('/api/')) {
    await handleApi(req, res, url);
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
const server = http.createServer((req, res) => {
  handle(req, res).catch((e) => {
    console.error('[http]', req.method, req.url, e);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' }).end('服务器内部错误');
    } else {
      res.destroy();
    }
  });
});

server.on('error', (e) => console.error('[server]', e));

/* 兜底：定时任务 / 回调里漏出来的异步错误只记录，不让服务整体退出 */
process.on('uncaughtException', (e) => console.error('[uncaughtException]', e));
process.on('unhandledRejection', (e) => console.error('[unhandledRejection]', e));

server.listen(PORT, HOST, () => {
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
  console.log(`\n  ${name} 已启动：http://localhost:${PORT}\n  ${line}\n`);
  /* 后台把静态资源的 gzip 先算好：第一个打开页面的人不用等 pdf.worker 这种大文件现压 */
  warmStaticCache()
    .then((n) => { if (n) console.log(`静态资源已预热 ${n} 个（gzip 缓存）`); })
    .catch((e) => console.error('静态资源预热失败', e));
});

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

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    console.log('\n正在关闭服务…');
    server.close(() => process.exit(0));
  });
}
