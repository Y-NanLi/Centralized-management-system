/* 离线客户端 exe 的入口（tools/client/build.mjs 用 esbuild 打成 web/assets/client/main.cjs，
   再由主站在网页「生成客户端」时注入到 node.exe 的 SEA 载荷里）。
   启动流程：
     1. 读自身末尾的配置区（server_url / client_key / 用户信息）和快照区；
     2. 把 SEA 里内嵌的 web/ 前端资源解到 %LOCALAPPDATA%\CRM离线客户端\app；
     3. 首次启动时把数据快照（app.db + 附件）解到 ...\data；
     4. 设环境变量后启动本地服务（127.0.0.1 高位端口），自动开浏览器。
   注意：src 里的模块必须在设完 CRM_ROOT / DATA_DIR / CRM_OFFLINE 之后再 import，所以用动态 import。 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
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

function safeRel(name) {
  return String(name || '')
    .replace(/\\/g, '/')
    .split('/')
    .filter((p) => p && p !== '.' && p !== '..')
    .join(path.sep);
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

  /* 1. 内置前端资源 */
  const keys = typeof sea.getAssetKeys === 'function' ? sea.getAssetKeys() : [];
  if (!keys.length) {
    console.error('exe 内没有内嵌资源，文件可能损坏。请重新生成客户端。');
    process.exit(1);
  }
  for (const key of keys) {
    if (key !== 'VERSION' && !key.startsWith('web/')) continue;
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

  /* 3. 合并本机已有的同步游标，写回 client.json */
  const cfgFile = path.join(dataDir, 'client.json');
  let old = {};
  try { old = JSON.parse(fs.readFileSync(cfgFile, 'utf8')) || {}; } catch { old = {}; }
  const clientCfg = {
    server_url: cfg.server_url || old.server_url || '',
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
  console.log('');
  console.log(`  CRM 离线客户端 v${cfg.version || ''} 已启动`);
  console.log(`  本机地址：${url}`);
  console.log(`  登录账号：${cfg.username || ''}（${cfg.user_name || ''}）`);
  console.log(`  数据目录：${dataDir}`);
  console.log(`  同步服务器：${cfg.server_url || '(未配置)'}`);
  console.log('  服务器连不上时照常使用；恢复后在页面底部点「同步到服务器」把离线期间的改动传回去。');
  console.log('  关闭这个窗口即退出客户端。');
  console.log('');

  if (process.env.CRM_NO_OPEN !== '1') openBrowser(url);
}

main().catch((e) => {
  console.error('启动失败：', e);
  process.exit(1);
});