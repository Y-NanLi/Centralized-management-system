/* 离线客户端「服务端主体」：被打包成 web/assets/client/app.cjs，随资源包解压到本机 app 目录后由启动器
   （web/assets/client/main.cjs，即 exe 的 SEA 主脚本）用 require 从磁盘加载。
   放磁盘的好处：服务器发新版本时，启动器把新的 app.cjs + 前端页面热更新到本机目录即可生效，不用重新下载 exe。
   这里只负责：设环境变量 → 起本地 HTTP 服务（端口被占自动往后找）→ 写 run.json；启动横幅和开浏览器由启动器负责。 */
import fs from 'node:fs';

export async function startApp(opts) {
  const { home, dataDir, appDir, runFile, lockFile, version, baseVersion } = opts || {};
  process.env.CRM_ROOT = appDir;
  process.env.DATA_DIR = dataDir;
  process.env.CRM_OFFLINE = '1';
  process.env.HOST = '127.0.0.1';
  process.env.CRM_HOT = '1';

  const { startServer } = await import('../../src/boot.js');
  const basePort = Number(process.env.CRM_CLIENT_PORT || 0) || 19000;
  let started = null;
  let lastErr = null;
  for (let i = 0; i < 30 && !started; i++) {
    try {
      started = await startServer({ port: basePort + i, host: '127.0.0.1', offline: true, quiet: true });
    } catch (e) {
      lastErr = e;
      if (!e || e.code !== 'EADDRINUSE') break;
    }
  }
  if (!started) {
    const err = new Error('本地服务启动失败：' + (lastErr && lastErr.message));
    err.code = 'START_FAILED';
    throw err;
  }
  try {
    fs.writeFileSync(runFile, JSON.stringify({
      pid: process.pid,
      port: started.port,
      version: String(version || ''),
      base: String(baseVersion || ''),
      started_at: new Date().toISOString(),
    }));
  } catch { /* 单实例探测失败不影响使用 */ }
  try { fs.rmSync(lockFile, { force: true }); } catch { /* 没有 */ }
  return { port: started.port, url: `http://127.0.0.1:${started.port}/` };
}