/* 版本更新检测：去 GitHub Release（或加速代理 / Gitee 镜像）取最新版本号，
   跟根目录 VERSION 比大小；结果缓存 10 分钟，避免每次打开设置页都打一次外网。 */
import { APP_VERSION } from './config.js';
import { settingOf, saveSetting } from './settings.js';
import { bad, str } from './util.js';

const REPO = 'Y-NanLi/Centralized-management-system';
const GITEE_REPO = 'nan-liGit/Centralized-management-system';
export const PROXIES = ['gh-proxy.com', 'gh-proxy.org', 'ghfast.top'];
const CACHE_MS = 10 * 60 * 1000;
const FETCH_MS = 9000;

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
    source,
    checked_at: new Date().toISOString(),
  };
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
}
