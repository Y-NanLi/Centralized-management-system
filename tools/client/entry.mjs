/* 离线客户端 exe 的启动器（tools/client/build.mjs 用 esbuild 打成 web/assets/client/main.cjs，作为 node.exe 的 SEA 主脚本）。
   真正的服务端代码是另一份产物 web/assets/client/app.cjs，和前端页面一起打进 SEA 里唯一的内嵌资源包 app.pack（tar.gz）。
   启动流程：
     0. Windows 双击时先把自己以「无窗口」方式重新拉起并退出；已有同底包版本的实例在跑时直接把浏览器指向它（单实例）；
        如果运行中的是旧底包版本，结束旧实例后继续启动新版；
     1. 读自身末尾的配置区（server_url / client_key / 版本等）；
     2. 决定本机 app 目录用哪份资源：
        a) 能连上服务器且服务器版本比 exe 新 → 下载服务器的新资源包（校验 sha256），解到 app 目录（热更新，不用重新下载 exe）；
        b) 之前热更新过且 exe 没换 → 直接用磁盘上的（离线也能用）；
        c) 否则把 SEA 内嵌的 app.pack 解到 app 目录（版本不一致时先清空）；
     3. 首次启动时把数据快照（app.db + 附件）解到 data 目录；
     4. 从 app 目录加载 app.cjs 启动本地服务（127.0.0.1 高位端口），自动开浏览器。
   注意：src 里的模块必须在设完 CRM_ROOT / DATA_DIR / CRM_OFFLINE 之后再加载（app.mjs 里做），所以从磁盘 require app.cjs。 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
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

function verGt(a, b) {
  const pa = String(a || '').split('.').map((x) => parseInt(x, 10) || 0);
  const pb = String(b || '').split('.').map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < 3; i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (x !== y) return x > y;
  }
  return false;
}

/* SEA 内嵌的二进制资源（app.pack）读成 Buffer */
function seaAssetBuffer(key) {
  try {
    const v = sea.getAsset(key, 'binary');
    if (v instanceof ArrayBuffer) return Buffer.from(v);
    if (ArrayBuffer.isView(v)) return Buffer.from(v.buffer, v.byteOffset, v.byteLength);
    if (typeof v === 'string') return Buffer.from(v, 'utf8');
  } catch { /* 换一种读法 */ }
  return Buffer.from(sea.getAsset(key));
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
async function detachHidden(home, wantBase = '') {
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
  /* 旧底包版本的实例还在跑（磁盘上的前端资源已经被新版 exe 或热更新换掉，旧进程继续用会出现「组件资源没取到」）→ 结束它再启动 */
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
    /* run.base 是 exe 自带版本；热更新后 version 可能更高，但同一个 exe 重启不算换版本 */
    const runBase = String(run.base || run.version || '');
    if (wantBase && runBase && runBase !== wantBase) {
      console.log(`发现旧版本客户端在运行（v${runBase} → v${wantBase}），正在切换到新版本…`);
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

/* 把资源包（tar.gz）解到指定目录，返回解出的文件数 */
function unpackPackTo(gzBuf, destDir) {
  let n = 0;
  for (const e of unpackEntries(gzBuf)) {
    const rel = safeRel(e.name);
    if (!rel) continue;
    const dest = path.join(destDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, e.data);
    n++;
  }
  return n;
}

/* 整个替换 app 目录：先解到 app.new，再删旧的、改名过去 */
function replaceAppDir(appDir, gzBuf) {
  const staging = appDir + '.new';
  fs.rmSync(staging, { recursive: true, force: true });
  fs.mkdirSync(staging, { recursive: true });
  const n = unpackPackTo(gzBuf, staging);
  fs.rmSync(appDir, { recursive: true, force: true });
  fs.renameSync(staging, appDir);
  return n;
}

function readHot(appDir) {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(appDir, 'hot.json'), 'utf8').replace(/^\uFEFF/, '')) || null;
    return j && j.from && j.to ? j : null;
  } catch { return null; }
}

/* 决定本机 app 目录用哪份资源：服务器新版（热更新）> 磁盘上已热更新的 > exe 内嵌资源包 */
async function resolveAppContent(cfg, appDir) {
  const baseVer = String(cfg.version || '');
  const hot = readHot(appDir);
  const diskHotOk = !!(hot && hot.from === baseVer && hot.to
    && fs.existsSync(path.join(appDir, 'app.cjs'))
    && fs.existsSync(path.join(appDir, 'web', 'index.html'))
    && fs.existsSync(path.join(appDir, 'VERSION')));
  const srv = String(cfg.server_url || '').replace(/\/+$/, '');
  if (srv && cfg.client_key) {
    try {
      const hdr = { 'x-client-key': String(cfg.client_key) };
      const mr = await fetch(srv + '/api/offline/hot/manifest', { headers: hdr, signal: AbortSignal.timeout(2500) });
      if (mr.ok) {
        const mj = await mr.json().catch(() => null);
        const m = mj && mj.ok ? mj.data : null;
        if (m && m.version && m.sha256 && verGt(m.version, baseVer)) {
          if (diskHotOk && hot.to === m.version) return { version: String(hot.to), via: 'hot-cache' };
          console.log(`发现服务器新版本 v${m.version}（当前 exe v${baseVer}），正在热更新…`);
          const pr = await fetch(srv + '/api/offline/hot/pack', { headers: hdr, signal: AbortSignal.timeout(180000) });
          if (pr.ok) {
            const buf = Buffer.from(await pr.arrayBuffer());
            const sha = crypto.createHash('sha256').update(buf).digest('hex');
            if (sha === String(m.sha256).toLowerCase()) {
              const n = replaceAppDir(appDir, buf);
              fs.writeFileSync(path.join(appDir, 'hot.json'), JSON.stringify({ from: baseVer, to: String(m.version), sha256: sha, at: new Date().toISOString() }));
              console.log(`热更新完成：v${baseVer} → v${m.version}（${n} 个文件）`);
              return { version: String(m.version), via: 'hot' };
            }
            console.log('热更新包校验不一致，继续用当前版本');
          } else {
            console.log('热更新包下载失败 HTTP ' + pr.status + '，继续用当前版本');
          }
        }
      }
    } catch (e) {
      console.log('检查热更新失败（不影响使用）：' + (e && e.message));
    }
  }
  if (diskHotOk) return { version: String(hot.to), via: 'hot-cache' };

  /* 用 exe 内嵌资源包：已解压版本和 exe 自带版本一致且文件齐全就复用，否则清掉重解 */
  const verFile = path.join(appDir, 'VERSION');
  let diskVer = '';
  try { diskVer = fs.readFileSync(verFile, 'utf8').trim(); } catch { diskVer = ''; }
  const complete = diskVer === baseVer
    && fs.existsSync(path.join(appDir, 'app.cjs'))
    && fs.existsSync(path.join(appDir, 'web', 'index.html'))
    && fs.existsSync(path.join(appDir, 'src', 'data', 'quotes.json'));
  if (!complete) {
    const keys = typeof sea.getAssetKeys === 'function' ? sea.getAssetKeys() : [];
    if (!keys.includes('app.pack')) {
      console.error('exe 内没有内嵌资源（app.pack），文件可能损坏。请重新生成客户端。');
      process.exit(1);
    }
    try {
      const gz = seaAssetBuffer('app.pack');
      const n = replaceAppDir(appDir, gz);
      console.log(`已解压内嵌前端与服务端资源：v${baseVer}（${n} 个文件）`);
    } catch (e) {
      console.error('解压客户端资源失败：' + (e && e.message) + '（如果客户端正在运行，请先关掉旧窗口再开）');
      process.exit(1);
    }
  }
  return { version: baseVer, via: 'embedded' };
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
  const baseVer = String(cfg.version || '');

  const det = await detachHidden(home, baseVer);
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

  /* 1. 先合并本机已有的配置（页面里改过 server_url 的优先保留；换成新生成的 exe 则用新 exe 里的地址），
        热更新用合并后的服务器地址去检查 */
  const cfgFile = path.join(dataDir, 'client.json');
  let old = {};
  try { old = JSON.parse(fs.readFileSync(cfgFile, 'utf8').replace(/^\uFEFF/, '')) || {}; } catch { old = {}; }
  const exeIsNewer = !old.generated_at || String(cfg.generated_at || '') > String(old.generated_at);
  const serverUrl = (exeIsNewer ? (cfg.server_url || old.server_url) : (old.server_url || cfg.server_url)) || '';

  /* 2. 前端资源 + 服务端 app.cjs：优先热更新到服务器版本，否则用 exe 内嵌资源包 */
  const content = await resolveAppContent({ ...cfg, server_url: serverUrl }, appDir);
  const effectiveVer = content.version || baseVer;
  const appCjs = path.join(appDir, 'app.cjs');
  if (!fs.existsSync(appCjs)) {
    console.error('客户端服务端文件缺失（app.cjs），请重新生成客户端。');
    process.exit(1);
  }

  /* 3. 首次启动：解压数据快照 */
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

  /* 4. 写回 client.json（保留本机同步游标与设置） */
  const clientCfg = {
    server_url: serverUrl,
    client_key: cfg.client_key || old.client_key || '',
    user_id: cfg.user_id || old.user_id || null,
    user_name: cfg.user_name || old.user_name || '',
    username: cfg.username || old.username || '',
    role: cfg.role || old.role || '',
    version: baseVer,
    generated_at: cfg.generated_at || '',
    since: old.since || cfg.generated_at || '',
    last_sync: old.last_sync || null,
    last_result: old.last_result || null,
  };
  fs.writeFileSync(cfgFile, JSON.stringify(clientCfg, null, 2));

  /* 4. 从 app 目录加载服务端（热更新后可立即生效），启动本地服务 */
  const req = createRequire(path.join(appDir, '_loader.cjs'));
  const app = req(appCjs);
  const started = await app.startApp({ home, dataDir, appDir, runFile, lockFile, version: effectiveVer, baseVersion: baseVer });
  const url = started.url;

  console.log('');
  console.log(`  CRM 离线客户端 v${effectiveVer} 已启动（${new Date().toLocaleString()}）${content.via === 'embedded' ? '' : `（热更新，exe 自带 v${baseVer}）`}`);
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