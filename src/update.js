/* 版本更新检测：去 GitHub Release（或加速代理 / Gitee 镜像）取最新版本号，
   跟根目录 VERSION 比大小；结果缓存 10 分钟，避免每次打开设置页都打一次外网。
   Windows 源码部署还能「直接更新」：下载增量更新包（几 MB），覆盖 code 目录后自动重启。 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { APP_VERSION, ROOT, PORT, DATA_DIR } from './config.js';
import { settingOf, saveSetting } from './settings.js';
import { bad, str, nowISO } from './util.js';

const REPO = 'Y-NanLi/Centralized-management-system';
const GITEE_REPO = 'nan-liGit/Centralized-management-system';
export const PROXIES = ['gh-proxy.com', 'gh-proxy.org', 'ghfast.top'];
const CACHE_MS = 10 * 60 * 1000;
const FETCH_MS = 9000;
const RESULT_FILE = path.join(DATA_DIR, 'update-result.json');
let applying = false;

/* ---------- 设置项 ---------- */
export function updateSettings() {
  const channel = ['auto', 'github', 'proxy'].includes(settingOf('upd_channel')) ? settingOf('upd_channel') : 'auto';
  return {
    channel,
    proxy: proxyHost(),
    proxies: PROXIES,
    auto: settingOf('upd_auto') === '0' ? '0' : '1',
    current: APP_VERSION,
  };
}

function proxyHost() {
  const raw = String(settingOf('upd_proxy') || PROXIES[0]).trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  return raw || PROXIES[0];
}

/* ---------- 版本比较 ---------- */
function parts(v) {
  return String(v || '').trim().replace(/^v/i, '').split(/[.\-+]/).map((x) => {
    const n = parseInt(x, 10);
    return Number.isFinite(n) ? n : 0;
  });
}

export function compareVersion(a, b) {
  const x = parts(a);
  const y = parts(b);
  const len = Math.max(x.length, y.length);
  for (let i = 0; i < len; i++) {
    const p = x[i] || 0;
    const q = y[i] || 0;
    if (p !== q) return p > q ? 1 : -1;
  }
  return 0;
}

/* ---------- 取数据 ---------- */
async function fetchJson(url, ms = FETCH_MS) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, {
      signal: ac.signal,
      redirect: 'follow',
      headers: {
        'User-Agent': 'crm-update-check',
        Accept: 'application/vnd.github+json, application/json',
      },
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return await r.json();
  } catch (e) {
    if (e.name === 'AbortError') throw new Error(`超时（${Math.round(ms / 1000)} 秒没响应）`);
    throw e;
  } finally {
    clearTimeout(timer);
  }
}

function githubSources() {
  const api = `https://api.github.com/repos/${REPO}/releases/latest`;
  const list = [];
  const ch = updateSettings().channel;
  const host = proxyHost();
  if (ch === 'github') {
    list.push({ kind: 'github', label: 'GitHub', url: api });
    return list;
  }
  if (ch === 'proxy') {
    for (const p of [host, ...PROXIES.filter((x) => x !== host)]) {
      list.push({ kind: 'github', label: `加速代理 ${p}`, url: `https://${p}/${api}` });
    }
    return list;
  }
  /* auto：直连 → 代理 → Gitee 镜像 */
  list.push({ kind: 'github', label: 'GitHub', url: api });
  for (const p of [host, ...PROXIES.filter((x) => x !== host)]) {
    list.push({ kind: 'github', label: `加速代理 ${p}`, url: `https://${p}/${api}` });
  }
  list.push({ kind: 'gitee', label: 'Gitee 镜像', url: `https://gitee.com/api/v5/repos/${GITEE_REPO}/releases/latest` });
  return list;
}

function normalizeGitHub(d) {
  const tag = d.tag_name || d.name || '';
  const assets = (d.assets || []).map((a) => ({ name: a.name, size: a.size || 0, url: a.browser_download_url || '' }));
  return {
    version: String(tag).replace(/^v/i, ''),
    tag: String(tag),
    title: d.name || tag,
    notes: String(d.body || '').trim(),
    published_at: d.published_at || d.created_at || '',
    html_url: d.html_url || `https://github.com/${REPO}/releases/tag/${tag}`,
    assets,
  };
}

function normalizeGitee(d) {
  const tag = d.tag_name || d.name || '';
  const assets = (d.assets || []).map((a) => ({ name: a.name, size: a.size || 0, url: a.browser_download_url || '' }));
  return {
    version: String(tag).replace(/^v/i, ''),
    tag: String(tag),
    title: d.name || tag,
    notes: String(d.body || '').trim(),
    published_at: d.created_at || '',
    html_url: d.html_url || `https://gitee.com/${GITEE_REPO}/releases/tag/${tag}`,
    assets,
  };
}

function buildResult(info, source) {
  const latest = info.version || '';
  const has = compareVersion(latest, APP_VERSION) > 0;
  const installer = info.assets.find((a) => /^CRM-Installer-.*\.exe$/i.test(a.name)) || null;
  const offline = info.assets.find((a) => /^app-.*\.tar\.gz$/i.test(a.name)) || null;
  const updateZip = info.assets.find((a) => /^CRM-Update-.*\.zip$/i.test(a.name)) || null;
  return {
    current: APP_VERSION,
    latest,
    has_update: has,
    same: !!latest && compareVersion(latest, APP_VERSION) === 0,
    tag: info.tag,
    title: info.title,
    notes: info.notes.length > 4000 ? info.notes.slice(0, 4000) + '…' : info.notes,
    published_at: info.published_at,
    html_url: info.html_url,
    installer,
    offline,
    update_asset: updateZip ? { name: updateZip.name, size: updateZip.size } : null,
    self_update: canSelfUpdate(),
    source,
    checked_at: new Date().toISOString(),
  };
}

/* Windows 源码部署（有 server.js / src / web）才能就地换代码；Docker 里换文件会被镜像覆盖 */
export function canSelfUpdate() {
  try {
    return process.platform === 'win32'
      && fs.existsSync(path.join(ROOT, 'server.js'))
      && fs.existsSync(path.join(ROOT, 'src'))
      && fs.existsSync(path.join(ROOT, 'web'));
  } catch { return false; }
}

function readCache() {
  const raw = settingOf('upd_cache');
  if (!raw) return null;
  try {
    const o = JSON.parse(raw);
    if (!o || !o.data || !o.at) return null;
    return o;
  } catch { return null; }
}

/* force=true 忽略 10 分钟缓存，手动点「检查更新」时用 */
export async function checkUpdate(force = false) {
  const cached = readCache();
  if (!force && cached && Date.now() - cached.at < CACHE_MS) {
    /* 缓存里存的是上次那台机当时的版本，升级后要按现在的 VERSION 重算，别显示错状态 */
    const d = { ...cached.data };
    d.current = APP_VERSION;
    d.has_update = compareVersion(d.latest, APP_VERSION) > 0;
    d.same = !!d.latest && compareVersion(d.latest, APP_VERSION) === 0;
    return { ...d, cached: true };
  }

  const errors = [];
  for (const s of githubSources()) {
    try {
      const d = await fetchJson(s.url);
      const info = s.kind === 'gitee' ? normalizeGitee(d) : normalizeGitHub(d);
      if (!info.version) throw new Error('没读到版本号');
      const data = buildResult(info, s.label);
      saveSetting('upd_cache', JSON.stringify({ at: Date.now(), data }));
      return { ...data, cached: false };
    } catch (e) {
      errors.push(`${s.label}：${e.message}`);
    }
  }
  const hint = updateSettings().channel === 'proxy'
    ? '所有加速代理都连不上，可到「更新设置」换一个代理，或改成「自动」。'
    : '都连不上，多半是这台机器访问不了外网；可在「更新设置」里换加速代理，或用 Gitee 镜像。';
  throw bad(`检查更新失败（${hint}）—— ${errors.join('；')}`);
}

/* ---------- 就地更新（Windows 源码部署） ---------- */
function urlsFor(rawUrl) {
  const ch = updateSettings().channel;
  const host = proxyHost();
  const via = (p) => `https://${p}/${rawUrl}`;
  if (ch === 'github') return [rawUrl];
  if (ch === 'proxy') return [host, ...PROXIES.filter((x) => x !== host)].map(via);
  return [rawUrl, ...[host, ...PROXIES.filter((x) => x !== host)].map(via)];
}

async function fetchBuffer(url, ms) {
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), ms);
  try {
    const r = await fetch(url, {
      signal: ac.signal,
      redirect: 'follow',
      headers: { 'User-Agent': 'crm-update-check' },
    });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return Buffer.from(await r.arrayBuffer());
  } catch (e) {
    if (e.name === 'AbortError') throw new Error(`超时（${Math.round(ms / 1000)} 秒）`);
    throw e;
  } finally { clearTimeout(timer); }
}

async function fetchFirstBuffer(urls, ms) {
  const errs = [];
  for (const u of urls) {
    try { return await fetchBuffer(u, ms); } catch (e) { errs.push(e.message); }
  }
  throw bad('更新包下载失败：' + errs.join('；'));
}

function readVersionFile(dir) {
  try { return fs.readFileSync(path.join(dir, 'VERSION'), 'utf8').trim(); } catch { return ''; }
}

function depJson(pkgPath) {
  try { return JSON.stringify(JSON.parse(fs.readFileSync(pkgPath, 'utf8')).dependencies || {}); } catch { return ''; }
}

function writeResult(obj) {
  try { fs.writeFileSync(RESULT_FILE, JSON.stringify(obj)); } catch { /* 下次再写 */ }
}

export function lastUpdateResult() {
  try { return JSON.parse(fs.readFileSync(RESULT_FILE, 'utf8')); } catch { return null; }
}

/* 下载 → 校验 sha256 → 解压 → 备份 → 覆盖 → 交给 restart 脚本重启（失败自动回滚） */
export /* 直接更新的步骤日志，出问题好定位 */
function applyLog(msg) {
  try {
    const dir = path.join(DATA_DIR, 'logs');
    fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, 'update-' + new Date().toISOString().slice(0, 10) + '.log');
    fs.appendFileSync(f, '[' + new Date().toISOString().slice(11, 19) + '] ' + msg + '\n');
  } catch { /* 日志失败不影响更新 */ }
}

/* 逐文件复制（fs.cpSync 在这台机器上偶发把 node 直接带崩，手写一份稳的） */
function copyTree(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const ent of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, ent.name);
    const b = path.join(to, ent.name);
    if (ent.isDirectory()) copyTree(a, b);
    else fs.copyFileSync(a, b);
  }
}

async function applyUpdate() {
  if (applying) throw bad('已经有一次更新在进行中，别重复点');
  if (!canSelfUpdate()) throw bad('只有 Windows 源码部署支持直接更新；Docker 请换镜像，或下载完整安装包');
  const info = await checkUpdate(true);
  if (!info.has_update) throw bad(`本机已经是 v${APP_VERSION}，不用更新`);
  if (!info.update_asset) throw bad(`v${info.latest} 没有发布增量更新包，请下载完整安装包升级`);

  applying = true;
  const t0 = Date.now();
  /* 清掉上一次更新留下的暂存目录 */
  try {
    const stageRoot = path.join(ROOT, '.update-staging');
    if (fs.existsSync(stageRoot)) {
      for (const d of fs.readdirSync(stageRoot)) {
        try { fs.rmSync(path.join(stageRoot, d), { recursive: true, force: true }); } catch { /* 正被占用就留着 */ }
      }
    }
  } catch { /* 忽略 */ }  applyLog(`start pid=${process.pid} from=${APP_VERSION} target=${info.latest} port=${PORT}`);
  const tmpDir = path.join(os.tmpdir(), 'crm-update-' + Date.now());
  let backup = '';
  try {
    const base = `https://github.com/${REPO}/releases/download/${info.tag}/`;
    const assetName = info.update_asset.name;
    /* 内网/离线场景可以放一份 zip 到 CRM_UPDATE_SRC 指向的目录，优先用本地文件 */
    const localSrc = String(process.env.CRM_UPDATE_SRC || '').trim();
    const assetBytes = async (name, ms) => {
      if (localSrc) {
        const f = path.join(localSrc, name);
        if (fs.existsSync(f)) { applyLog(`local asset ${name}`); return fs.readFileSync(f); }
      }
      return fetchFirstBuffer(urlsFor(base + name), ms);
    };

    /* 1. 拿 sha256 并校验，文件不对就不动本机 */
    const shaText = (await assetBytes(assetName + '.sha256', 25000)).toString('utf8');
    const expect = (shaText.trim().split(/\s+/)[0] || '').toLowerCase();
    if (!/^[0-9a-f]{64}$/.test(expect)) throw bad('读不到更新包的 sha256，已中止（本机未改动）');

    const buf = await assetBytes(assetName, 300000);
    applyLog(`download done ${Math.round(buf.length / 1024)}KB in ${Math.round((Date.now() - t0) / 1000)}s`);
    const got = crypto.createHash('sha256').update(buf).digest('hex');
    if (got !== expect) throw bad('更新包校验失败（sha256 不一致），已中止（本机未改动）');

    /* 2. 解压到临时目录（Windows 自带 Expand-Archive） */
    fs.mkdirSync(tmpDir, { recursive: true });
    const zipFile = path.join(tmpDir, 'update.zip');
    const outDir = path.join(tmpDir, 'files');
    fs.writeFileSync(zipFile, buf);
    const ps = spawnSync('powershell', [
      '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command',
      `Expand-Archive -LiteralPath '${zipFile}' -DestinationPath '${outDir}' -Force`,
    ], { windowsHide: true, timeout: 180000 });
    applyLog(' expand exit=' + ps.status);
    if (ps.status !== 0) throw bad('解压更新包失败：' + String(ps.stderr || ps.stdout || '').slice(0, 300));

    /* 3. 内容自检：版本号对得上、关键文件齐 */
    const newVer = readVersionFile(outDir);
    applyLog(' extracted ver=' + newVer);
    if (!newVer) throw bad('更新包里没有 VERSION，已中止（本机未改动）');
    if (compareVersion(newVer, info.latest) !== 0) {
      throw bad(`更新包版本 ${newVer} 和线上版本 ${info.latest} 对不上，已中止（本机未改动）`);
    }
    for (const f of ['server.js', 'package.json']) {
      if (!fs.existsSync(path.join(outDir, f))) throw bad(`更新包缺少 ${f}，已中止（本机未改动）`);
    }
    for (const d of ['src', 'web']) {
      if (!fs.existsSync(path.join(outDir, d))) throw bad(`更新包缺少 ${d}/，已中止（本机未改动）`);
    }
    /* 依赖变了就不能只换代码，得用完整安装包（node_modules 要重装） */
    if (depJson(path.join(ROOT, 'package.json')) !== depJson(path.join(outDir, 'package.json'))) {
      throw bad('这次升级改了依赖（node_modules 需要重装），请下载完整安装包覆盖安装');
    }

    /* 4. 备份当前代码，出问题由重启脚本回滚 */
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    backup = path.join(DATA_DIR, 'update-backup', `${APP_VERSION}-${stamp}`);
    fs.mkdirSync(backup, { recursive: true });
    applyLog(' backup -> ' + backup);
    for (const item of ['server.js', 'package.json', 'VERSION', 'src', 'web']) {
      const src = path.join(ROOT, item);
      if (!fs.existsSync(src)) continue;
      if (fs.statSync(src).isDirectory()) copyTree(src, path.join(backup, item));
      else fs.copyFileSync(src, path.join(backup, item));
      applyLog(' backed up ' + item);
    }

    /* 5. 新代码先落到暂存目录，等本进程退出后由重启脚本一次性覆盖（不在自己运行时改自己的文件） */
    const stage = path.join(ROOT, '.update-staging', stamp);
    fs.mkdirSync(stage, { recursive: true });
    for (const f of ['server.js', 'package.json', 'VERSION']) {
      fs.copyFileSync(path.join(outDir, f), path.join(stage, f));
    }
    for (const d of ['src', 'web']) {
      copyTree(path.join(outDir, d), path.join(stage, d));
      applyLog(' staged ' + d);
    }
    const stageRestart = path.join(outDir, 'tools', 'update-restart.ps1');
    const stageScript = path.join(stage, 'tools', 'update-restart.ps1');
    if (fs.existsSync(stageRestart)) {
      fs.mkdirSync(path.join(stage, 'tools'), { recursive: true });
      fs.copyFileSync(stageRestart, stageScript);
    }
    applyLog(' staged -> ' + stage);

    /* 6. 起独立的重启脚本：等本进程退出 → 覆盖代码 → 起新 node → 探端口 → 失败回滚 */
    try { fs.rmSync(RESULT_FILE, { force: true }); } catch { /* 没有就算了 */ }
    const runScript = fs.existsSync(path.join(stage, 'tools', 'update-restart.ps1'))
      ? path.join(stage, 'tools', 'update-restart.ps1')
      : stageScript;
    const args = [
      '-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
      '-File', runScript,
      '-Root', ROOT,
      '-ProcId', String(process.pid),
      '-Port', String(PORT),
      '-Backup', backup,
      '-Stage', stage,
      '-ResultFile', RESULT_FILE,
      '-From', APP_VERSION,
      '-To', newVer,
    ];
    const child = () => {
      applyLog(' spawning update-restart.ps1');
      try {
        /* 注意：不能用 detached:true —— 那样启出来的 powershell 会立刻退出；
           这里把子进程输出接到日志文件，父进程退出后它照常往下跑 */
        fs.mkdirSync(path.join(DATA_DIR, 'logs'), { recursive: true });
        const spawnLog = path.join(DATA_DIR, 'logs', `update-spawn-${Date.now()}.log`);
        const fd = fs.openSync(spawnLog, 'a');
        const c = spawn('powershell', args, { windowsHide: true, stdio: ['ignore', fd, fd] });
        c.on('error', (e) => applyLog(' spawn error: ' + e.message));
        c.unref();
        fs.closeSync(fd);
        applyLog(' spawn ok pid=' + c.pid);
      } catch (e) {
        applyLog(' spawn failed: ' + e.message);
        console.error('[update] 重启脚本没起来：', e.message);
      }
    };
    writeResult({ ok: null, from: APP_VERSION, to: newVer, target: newVer, backup, at: nowISO(), state: 'restarting' });
    applyLog(' result written, will spawn in 1.2s');
    applying = false;
    /* 先把本次响应发出去，再起重启脚本，免得浏览器收到「连接被重置」 */
    setTimeout(child, 1200);
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* 临时目录留着无妨 */ }
    return { ok: true, from: APP_VERSION, to: newVer, restarting: true, backup, ms: Date.now() - t0 };
  } catch (e) {
    applying = false;
    applyLog(' failed: ' + e.message);
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* 忽略 */ }
    throw e;
  }
}

/* ---------- 接口 ---------- */
export function register(router) {
  router.get('/api/system/update', async (ctx) => {
    const force = String(ctx.url.searchParams.get('force') || '') === '1';
    return checkUpdate(force);
  }, { roles: ['admin'] });

  router.get('/api/system/update/settings', () => {
    const cached = readCache();
    return {
      ...updateSettings(),
      last: cached ? { at: new Date(cached.at).toISOString(), latest: cached.data.latest, has_update: cached.data.has_update } : null,
    };
  }, { roles: ['admin'] });

  router.put('/api/system/update/settings', (ctx) => {
    const channel = ['auto', 'github', 'proxy'].includes(ctx.body.channel) ? ctx.body.channel : 'auto';
    let host = str(ctx.body.proxy, 120).trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
    if (!host) host = PROXIES[0];
    if (!/^[a-z0-9.\-]+(:\d+)?$/i.test(host)) throw bad('加速代理地址只填域名（可带端口），例如 gh-proxy.com');
    const auto = ctx.body.auto === '0' || ctx.body.auto === 0 || ctx.body.auto === false ? '0' : '1';
    saveSetting('upd_channel', channel);
    saveSetting('upd_proxy', host);
    saveSetting('upd_auto', auto);
    saveSetting('upd_cache', '');
    return updateSettings();
  }, { roles: ['admin'] });

  /* 就地更新：下载增量包、校验、覆盖、自动重启；失败由重启脚本回滚 */
  router.post('/api/system/update/apply', async () => applyUpdate(), { roles: ['admin'] });

  /* 上次自动更新的结果（成功后新进程会写成功；回滚也写在这里） */
  router.get('/api/system/update/last', () => lastUpdateResult(), { roles: ['admin'] });
}
