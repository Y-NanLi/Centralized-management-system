/* 离线客户端的数据源模式：
   - cloud：服务器在线，页面 /api 请求全部转发到主站，用云端数据（本机库不读不写）；
   - local：服务器连不上，用本机离线快照数据（开单 / 客户 / 货品），改动记 sync_dirty；
   - 从 local 切回 cloud 之前，先把本机待上传改动单向推回主站（只上传，不拉取；失败就留本机继续用，下一轮再试）。 */
import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR } from '../config.js';
import { get } from '../db.js';
import { nowISO } from '../util.js';
import { probeServer, runClientSync, SYNC_TABLES } from './sync.js';

const cfgPath = () => path.join(DATA_DIR, 'client.json');

export function readCfg() {
  try { return JSON.parse(fs.readFileSync(cfgPath(), 'utf8').replace(/^\uFEFF/, '')) || {}; } catch { return {}; }
}
export function writeCfg(cfg) {
  try { fs.writeFileSync(cfgPath(), JSON.stringify(cfg, null, 2)); } catch { /* 写配置失败不影响当前请求 */ }
}

let mode = 'local';
let lastReachable = false;
let lastServerVersion = '';
let lastServerUrl = '';
let lastProbeAt = 0;
let lastError = '';
let lastUpload = null;
let probing = null;

const PROBE_TIMEOUT = 1500;
const MODE_CACHE_MS = 4000;
const WATCHDOG_MS = 5000;

export function currentMode() { return mode; }
export function modeInfo() {
  return {
    mode,
    reachable: lastReachable,
    server_version: lastServerVersion,
    server_url: lastServerUrl,
    last_error: lastError,
    last_upload: lastUpload,
    probed_at: lastProbeAt,
  };
}

export function pendingCounts() {
  const out = {};
  let total = 0;
  for (const t of SYNC_TABLES) {
    const c = get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', t)?.c || 0;
    out[t] = c;
    total += c;
  }
  out.total = total;
  return out;
}

/* 在线且本机有待上传改动：先上传；上传不干净（网络抖动 / 被服务器拒收）就继续留在本机模式，下一轮再试 */
async function uploadPending(cfg) {
  const pending = pendingCounts().total;
  if (!pending) return { ok: true, result: null };
  let r;
  try {
    r = await runClientSync(cfg);
  } catch (e) {
    lastError = '本机改动上传失败：' + (e && e.message ? e.message : String(e));
    try { cfg.last_result = { ok: false, at: nowISO(), error: lastError }; writeCfg(cfg); } catch { /* 忽略 */ }
    return { ok: false, result: null };
  }
  const at = nowISO();
  lastUpload = { at, pushed: r.pushed, failed: r.failed, renumbered: r.renumbered, pending_total: r.pending_total };
  Object.assign(cfg, {
    last_sync: at,
    last_result: { ok: true, at, pushed: r.pushed, pulled: 0, failed: r.failed.length, pending_total: r.pending_total },
  });
  writeCfg(cfg);
  if (r.pending_total > 0) {
    lastError = `有 ${r.pending_total} 条本机改动没能传上去，将在下一轮重试`;
    return { ok: false, result: r };
  }
  lastError = '';
  return { ok: true, result: r };
}

async function probeAndMaybeSwitch() {
  const cfg = readCfg();
  const probe = await probeServer(cfg, PROBE_TIMEOUT);
  lastProbeAt = Date.now();
  lastReachable = !!probe.reachable;
  lastServerVersion = probe.server_version || '';
  lastServerUrl = (cfg && cfg.server_url) || '';

  if (!probe.reachable) {
    if (mode !== 'local') {
      mode = 'local';
      console.log('[offline] 服务器连不上，切换到本机数据');
    }
    return mode;
  }
  if (mode !== 'cloud') {
    const up = await uploadPending(cfg);
    if (!up.ok) return mode;
    mode = 'cloud';
    console.log('[offline] 服务器在线，切换到云端数据');
  } else {
    lastError = '';
  }
  return mode;
}

/** 取当前数据源模式；缓存超过 4 秒才重新探测（watchdog 每 5 秒刷新一次，正常请求基本不等待探测） */
export function refreshMode(force = false) {
  if (!force && Date.now() - lastProbeAt < MODE_CACHE_MS) return Promise.resolve(mode);
  if (probing) return probing;
  probing = probeAndMaybeSwitch()
    .catch((e) => { lastError = String(e && e.message ? e.message : e); return mode; })
    .finally(() => { probing = null; });
  return probing;
}

export function getMode() { return refreshMode(false); }
/** 网络出错时立刻强制重探一次，尽快切到本机数据 */
export function forceRefreshMode() { return refreshMode(true); }

/** 后台看门狗：定期探测服务器，在线时自动上传本机改动并切到云端，断线时切回本机数据 */
export function startWatchdog() {
  const tick = () => { refreshMode(true).catch(() => {}); };
  const first = setTimeout(tick, 200);
  const timer = setInterval(tick, WATCHDOG_MS);
  if (timer.unref) timer.unref();
  return () => { clearTimeout(first); clearInterval(timer); };
}

/** 上传成功后立刻生效的提示文案要用到的数量合计 */
export function pushedTotal(pushed) {
  if (!pushed) return 0;
  return Object.values(pushed).reduce((a, b) => a + (Number(b) || 0), 0);
}