/* 离线客户端 exe 的入口（tools/client/build.mjs 用 esbuild 打成 web/assets/client/main.cjs，
   再由主站在网页「生成客户端」时注入到 node.exe 的 SEA 载荷里）。
   启动流程：
     0. Windows 上双击 exe 会先弹一个黑色控制台窗口：先把自己以「无窗口」方式重新拉起来并立刻退出，
        已经有客户端在跑时直接把浏览器指向它（单实例）；
     1. 读自身末尾的配置区（server_url / client_key / 用户信息）和快照区；
     2. 把 SEA 里内嵌的 web/ 前端资源（和每日语料）解到 %LOCALAPPDATA%\CRM离线客户端\app；
     3. 首次启动时把数据快照（app.db + 附件）解到 ...\data；
     4. 设环境变量后启动本地服务（127.0.0.1 高位端口），自动开浏览器。
   注意：src 里的模块必须在设完 CRM_ROOT / DATA_DIR / CRM_OFFLINE 之后再 import，所以用动态 import。 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import * as sea from 'node:sea';
import { unpackEntries } from '../../src/offline/pack.js';
import { readPayload, readTrailer } from '../../src/offline/trailer.js';

function openBrowser(url) {
  try {
    if (process.platform === 'win32') {
      spawn('cmd.exe', ['/c', 'start', '', url], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
    } else if (process.platform === 'darwin') {
      spawn('open', [url], { detached: true, stdio: 'ignore' }).unref();
    } else {
      spawn('xdg-open', [url], { detached: true, stdio: 'ignore' }).unref();
    }
  } catch { /* 打不开就让用户手动复制地址 */ }
}

/* 无窗口模式下没有控制台可看：把 stdout/stderr 同步追加到 home/client.log，方便排查启动失败 */
function redirectLogTo(file) {
  try {
    const fd = fs.openSync(file, 'a');
    const write = (chunk, enc, cb) => {
      try {
        fs.writeSync(fd, typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
      } catch { /* 写不进日志不影响主流程 */ }
      if (typeof enc === 'function') enc();
      else if (typeof cb === 'function') cb();
      return true;
    };
    process.stdout.write = write;
    process.stderr.write = write;
  } catch { /* 忽略 */ }
}

function safeRel(name) {
  return String(name || '')
    .replace(/\\/g, '/')
    .split('/')
    .filter((p) => p && p !== '.' && p !== '..')
    .join(path.sep);
}

/* 探测某个端口上跑的是不是本客户端 */
async function probeOffline(port) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/offline/ping`, { signal: AbortSignal.timeout(1200) });
    if (!r.ok) return false;
    const j = await r.json().catch(() => null);
    return !!(j && j.ok && j.data && j.data.offline === true);
  } catch { return false; }
}

/* Windows 双击 exe：隐藏控制台窗口重新拉起自己。
   返回 'detached'（已交给无窗口子进程，本进程应退出）/ 'running'（已有实例在跑，浏览器已打开，本进程应退出）/ false（正常继续启动）。 */
async function detachHidden(home, wantVersion = '') {
  if (process.platform !== 'win32') return false;
  if (process.env.CRM_NO_HIDE === '1') return false;
  if (process.env.CRM_CLIENT_HIDDEN === '1') return false;
  const lock = path.join(home, 'start.lock');
  const runFile = path.join(home, 'run.json');
  const readRun = () => { try { return JSON.parse(fs.readFileSync(runFile, 'utf8')) || null; } catch { return null; } };
  const waitGone = async (pid, ms = 5000) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      let alive = false;
      try { process.kill(pid, 0); alive = true; } catch { alive = false; }
      if (!alive) return true;
      await new Promise((r) => setTimeout(r, 300));
    }
    return false;
  };
  /* 旧版本实例还在跑（磁盘上的前端资源已经被新版 exe 换掉，旧进程继续用会出现「组件资源没取到」）→ 结束它再启动新版 */
  const stopOld = async (run) => {
    try { process.kill(run.pid); } catch { /* 已退出 */ }
    if (!(await waitGone(run.pid))) { try { if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(run.pid), '/T', '/F']); } catch { /* 忽略 */ } }
    try { fs.rmSync(runFile, { force: true }); } catch { /* 没有 */ }
    await new Promise((r) => setTimeout(r, 300));
  };
  const running = async () => {
    const run = readRun();
    if (!run || !run.port) return null;
    if (!(await probeOffline(run.port))) return null;
    if (wantVersion && run.version && run.version !== wantVersion) {
      console.log(`发现旧版本客户端在运行（v${run.version} → v${wantVersion}），正在切换到新版本…`);
      await stopOld(run);
      return null;
    }
    return run;
  };
  const openExisting = (run) => {
    if (process.env.CRM_NO_OPEN !== '1') openBrowser(`http://127.0.0.1:${run.port}/`);
    return 'running';
  };
  /* 已经在跑的实例（同版本）：直接把浏览器指向它，不再起第二个（否则两个进程抢同一个本地库） */
  const already = await running();
  if (already) return openExisting(already);
  for (let attempt = 0; attempt < 2; attempt++) {
    let gotLock = false;
    try {
      fs.mkdirSync(home, { recursive: true });
      fs.writeFileSync(lock, String(process.pid), { flag: 'wx' });
      gotLock = true;
    } catch { gotLock = false; }
    if (gotLock) {
      /* 拿到锁后再确认一次：防止刚好有另一个实例刚写完 run.json */
      const again = await running();
      if (again) { try { fs.rmSync(lock, { force: true }); } catch { /* 忽略 */ } return openExisting(again); }
      const child = spawn(process.execPath, [], {
        detached: true,
        stdio: 'ignore',
        windowsHide: true,
        env: { ...process.env, CRM_CLIENT_HIDDEN: '1' },
      });
      child.unref();
      return 'detached';
    }
    /* 已经有一个在启动：等它的 run.json 落盘并确认端口可访问 */
    const t0 = Date.now();
    while (Date.now() - t0 < 25000) {
      const run = await running();
      if (run) return openExisting(run);
      let hasLock = true;
      try { fs.statSync(lock); } catch { hasLock = false; }
      if (!hasLock) break; /* 锁没了：要么启动完成（上面已探测到），要么上一个没起来就退出了，重新抢锁 */
      await new Promise((r) => setTimeout(r, 400));
    }
    try { fs.rmSync(lock, { force: true }); } catch { /* 忽略 */ }
  }
  return false;
}

async function main() {
  const exePath = process.execPath;
  const home = process.env.CRM_CLIENT_HOME
    || path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'CRM离线客户端');
  const dataDir = path.join(home, 'data');
  const appDir = path.join(home, 'app');
  fs.mkdirSync(dataDir, { recursive: true });
  fs.mkdirSync(appDir, { recursive: true });

  const tr = readTrailer(exePath);
  if (!tr || !tr.config || tr.config.kind !== 'crm-offline-client') {
    console.error('这个 exe 里没有离线客户端配置。请回到系统网页重新点「生成客户端」下载。');
    process.exit(1);
  }
  const cfg = tr.config;

  const det = await detachHidden(home, cfg.version || '');
  if (det) process.exit(0);
  const hidden = process.env.CRM_CLIENT_HIDDEN === '1';
  const lockFile = path.join(home, 'start.lock');
  const runFile = path.join(home, 'run.json');
  const cleanupRun = () => {
    try {
      const run = JSON.parse(fs.readFileSync(runFile, 'utf8'));
      if (run && run.pid === process.pid) fs.rmSync(runFile, { force: true });
    } catch { /* 没有或不是自己的 */ }
    try {
      if (fs.readFileSync(lockFile, 'utf8') === String(process.pid)) fs.rmSync(lockFile, { force: true });
    } catch { /* 没有 */ }
  };
  process.on('exit', cleanupRun);
  if (hidden) redirectLogTo(path.join(home, 'client.log'));

  /* 1. 内置前端资源（以及每日语料 src/data/quotes.json）：
        exe 版本和已解压的前端版本不一致时（比如刚覆盖了新版 exe），先把旧前端整个清掉再解，避免旧页面加载已不存在的 chunk */
  const keys = typeof sea.getAssetKeys === 'function' ? sea.getAssetKeys() : [];
  if (!keys.length) {
    console.error('exe 内没有内嵌资源，文件可能损坏。请重新生成客户端。');
    process.exit(1);
  }
  const verFile = path.join(appDir, 'VERSION');
  let oldVer = '';
  try { oldVer = fs.readFileSync(verFile, 'utf8').trim(); } catch { oldVer = ''; }
  if (oldVer !== String(cfg.version || '')) {
    try { fs.rmSync(path.join(appDir, 'web'), { recursive: true, force: true }); } catch { /* 忽略 */ }
    try { fs.rmSync(verFile, { force: true }); } catch { /* 忽略 */ }
  }
  const wantAsset = (key) => key === 'VERSION' || key.startsWith('web/') || key === 'src/data/quotes.json';
  for (const key of keys) {
    if (!wantAsset(key)) continue;
    const rel = safeRel(key);
    if (!rel) continue;
    const src = Buffer.from(sea.getAsset(key));
    const dest = path.join(appDir, rel);
    try {
      if (fs.existsSync(dest) && fs.statSync(dest).size === src.length) continue;
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, src);
    } catch (e) {
      console.error('写入 ' + dest + ' 失败：' + e.message + '（如果客户端正在运行，请先关掉旧窗口再开）');
      process.exit(1);
    }
  }

  /* 2. 首次启动：解压数据快照 */
  if (!fs.existsSync(path.join(dataDir, 'app.db'))) {
    const payload = readPayload(exePath);
    if (!payload) {
      console.error('exe 内没有数据快照，无法初始化本地数据。请重新生成客户端。');
      process.exit(1);
    }
    console.log('首次启动：正在解压内置数据快照…');
    for (const e of unpackEntries(payload)) {
      const rel = safeRel(e.name);
      if (!rel) continue;
      const dest = path.join(dataDir, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, e.data);
    }
  }

  /* 3. 合并本机已有的同步游标，写回 client.json（本机改过的 server_url 优先保留） */
  const cfgFile = path.join(dataDir, 'client.json');
  let old = {};
  try { old = JSON.parse(fs.readFileSync(cfgFile, 'utf8').replace(/^\uFEFF/, '')) || {}; } catch { old = {}; }
  /* 页面里改过 server_url 的，重启同一个 exe 要保留本机配置；换成新生成的 exe（generated_at 更新）则用新 exe 里的地址 */
  const exeIsNewer = !old.generated_at || String(cfg.generated_at || '') > String(old.generated_at);
  const clientCfg = {
    server_url: (exeIsNewer ? (cfg.server_url || old.server_url) : (old.server_url || cfg.server_url)) || '',
    client_key: cfg.client_key || old.client_key || '',
    user_id: cfg.user_id || old.user_id || null,
    user_name: cfg.user_name || old.user_name || '',
    username: cfg.username || old.username || '',
    role: cfg.role || old.role || '',
    version: cfg.version || '',
    generated_at: cfg.generated_at || '',
    since: old.since || cfg.since || cfg.generated_at || '',
    last_sync: old.last_sync || null,
    last_result: old.last_result || null,
  };
  fs.writeFileSync(cfgFile, JSON.stringify(clientCfg, null, 2));

  /* 4. 环境变量 & 启动本地服务 */
  process.env.CRM_ROOT = appDir;
  process.env.DATA_DIR = dataDir;
  process.env.CRM_OFFLINE = '1';
  process.env.HOST = '127.0.0.1';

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
    console.error('本地服务启动失败：' + (lastErr && lastErr.message));
    process.exit(1);
  }

  const url = `http://127.0.0.1:${started.port}/`;
  try {
    fs.writeFileSync(runFile, JSON.stringify({ pid: process.pid, port: started.port, version: cfg.version || '', started_at: new Date().toISOString() }));
  } catch { /* 单实例探测失败不影响使用 */ }
  try { fs.rmSync(lockFile, { force: true }); } catch { /* 没有 */ }

  console.log('');
  console.log(`  CRM 离线客户端 v${cfg.version || ''} 已启动（${new Date().toLocaleString()}）`);
  console.log(`  本机地址：${url}`);
  console.log(`  登录账号：${cfg.username || ''}（${cfg.user_name || ''}）`);
  console.log(`  数据目录：${dataDir}`);
  console.log(`  同步服务器：${clientCfg.server_url || '(未配置)'}`);
  console.log('  服务器在线时直接使用云端数据；连不上时自动切到本机数据，恢复在线后自动上传离线改动并切回云端。');
  console.log('  要退出客户端：点状态条上的「退出」，或在任务管理器里结束本进程。');
  console.log('');

  if (process.env.CRM_NO_OPEN !== '1') openBrowser(url);
}

main().catch((e) => {
  console.error('启动失败：', e);
  process.exit(1);
});