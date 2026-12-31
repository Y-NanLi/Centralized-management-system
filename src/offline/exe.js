/* 网页「生成客户端」背后的工作：
   1) 用 VACUUM INTO 给数据库拍一份快照（仓库账号只留送货单视图）；
   2) 找一份干净的单文件「底包 exe」（Node 官方 node.exe 注入 SEA 载荷：服务端源码 bundle + 前端 web/ 资源），
      按需构建并缓存到 data/client/base-*.exe；
   3) 把快照 + 配置追加到底包末尾，得到这一次下载的 exe。
   客户端启动时不需要安装 Node，解压快照到 %LOCALAPPDATA%\CRM离线客户端\data 就地跑起来。 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { ROOT, DATA_DIR, AVATAR_DIR, BRAND_DIR, FILES_DIR, APP_VERSION } from '../config.js';
import { db, get, run } from '../db.js';
import { nowISO, sha256, str } from '../util.js';
import { packEntries } from './pack.js';
import { appendTrailer } from './trailer.js';

/* 注意：这里不能把哨兵字符串写成完整字面量 —— 本文件会被打进入离线客户端 bundle，
   那样 SEA blob 里就多出一份哨兵，postject 注入时会报 "Multiple occurences of sentinel" */
const SEA_FUSE = ['NODE', 'SEA', 'FUSE', 'fce680ab2cc467b6e072b8b5df1996b2'].join('_');
const clientDir = () => path.join(DATA_DIR, 'client');

/* ---------- 客户端 key ---------- */
export function createClientKey(user, name = '') {
  const key = 'crmk_' + crypto.randomBytes(24).toString('hex');
  run('INSERT INTO offline_clients (user_id, key_hash, name, created_at) VALUES (?,?,?,?)',
    user.id, sha256(key), str(name, 80), nowISO());
  return key;
}

export function userByClientKey(key) {
  const k = str(key, 100);
  if (!k) return null;
  const row = get(`SELECT c.id AS cid, c.user_id, c.revoked_at, u.username, u.name, u.role, u.active
    FROM offline_clients c JOIN users u ON u.id = c.user_id WHERE c.key_hash = ?`, sha256(k));
  if (!row || row.revoked_at || !row.active) return null;
  if (!['admin', 'warehouse', 'sales'].includes(row.role)) return null;
  return { id: row.user_id, username: row.username, name: row.name, role: row.role, client_id: row.cid };
}

export function touchClientSync(clientId) {
  if (clientId) run('UPDATE offline_clients SET last_sync_at=? WHERE id=?', nowISO(), clientId);
}

export function publicBaseUrl(req) {
  if (process.env.PUBLIC_URL) return String(process.env.PUBLIC_URL).replace(/\/+$/, '');
  const h = (req && req.headers) || {};
  const proto = String(h['x-forwarded-proto'] || '').split(',')[0].trim() || 'http';
  const host = String(h['x-forwarded-host'] || h.host || '').split(',')[0].trim();
  return host ? `${proto}://${host}` : '';
}

/* ---------- 快照 ---------- */
function trimWarehouseSnapshot(sdb, user) {
  sdb.exec('PRAGMA foreign_keys = OFF');
  sdb.exec(`
    DELETE FROM cost_sheets;
    DELETE FROM receivable_invoices;
    DELETE FROM receivables;
    DELETE FROM payment_allocs;
    DELETE FROM payments;
    DELETE FROM term_templates;
    DELETE FROM quotes;
    DELETE FROM quote_daily;
    DELETE FROM stamp_docs;
    DELETE FROM stamps;
    DELETE FROM customer_files;
    DELETE FROM audit;
    DELETE FROM offline_clients;
    DELETE FROM documents WHERE NOT (type = 'delivery' AND warehouse_status IN ('pending','received','done') AND deleted_at IS NULL);
    DELETE FROM document_files WHERE document_id NOT IN (SELECT id FROM documents);
    DELETE FROM customers WHERE id NOT IN (SELECT customer_id FROM documents WHERE customer_id IS NOT NULL);
    DELETE FROM files WHERE id NOT IN (SELECT file_id FROM document_files)
      AND id NOT IN (SELECT logo_file_id FROM companies WHERE logo_file_id IS NOT NULL)
      AND id NOT IN (SELECT stamp_file_id FROM companies WHERE stamp_file_id IS NOT NULL);
    DELETE FROM users WHERE id <> ${Number(user.id)};
  `);
}

/* 业务员：只带「自己名下」的东西 —— 自己的单据（未删）、自己的客户 / 货品 / 成本表 / 应收回款 / 章，
   别人的数据一律裁掉（与主站按账号隔离的规则一致）；公司抬头保留，打印要用 */
function trimSalesSnapshot(sdb, user) {
  const uid = Number(user.id) || 0;
  sdb.exec('PRAGMA foreign_keys = OFF');
  sdb.exec(`
    DELETE FROM documents WHERE owner_id <> ${uid} OR deleted_at IS NOT NULL;
    DELETE FROM document_files WHERE document_id NOT IN (SELECT id FROM documents);
    DELETE FROM customers WHERE created_by <> ${uid};
    DELETE FROM customer_files WHERE customer_id NOT IN (SELECT id FROM customers);
    DELETE FROM products WHERE owner_id <> ${uid};
    DELETE FROM cost_sheets WHERE owner_id <> ${uid};
    DELETE FROM receivables WHERE owner_id <> ${uid};
    DELETE FROM receivable_invoices WHERE receivable_id NOT IN (SELECT id FROM receivables);
    DELETE FROM payments WHERE owner_id <> ${uid};
    DELETE FROM payment_allocs WHERE payment_id NOT IN (SELECT id FROM payments) OR receivable_id NOT IN (SELECT id FROM receivables);
    DELETE FROM term_templates WHERE owner_id <> ${uid};
    DELETE FROM stamps WHERE owner_id <> ${uid};
    DELETE FROM stamp_docs WHERE owner_id <> ${uid};
    DELETE FROM quote_daily WHERE user_id <> ${uid};
    DELETE FROM audit;
    DELETE FROM offline_clients;
    DELETE FROM files WHERE id NOT IN (SELECT file_id FROM document_files)
      AND id NOT IN (SELECT file_id FROM customer_files)
      AND id NOT IN (SELECT file_id FROM stamps)
      AND id NOT IN (SELECT file_id FROM stamp_docs)
      AND id NOT IN (SELECT result_file_id FROM stamp_docs WHERE result_file_id IS NOT NULL)
      AND id NOT IN (SELECT logo_file_id FROM companies WHERE logo_file_id IS NOT NULL)
      AND id NOT IN (SELECT stamp_file_id FROM companies WHERE stamp_file_id IS NOT NULL);
    UPDATE documents SET parent_id = NULL WHERE parent_id IS NOT NULL AND parent_id NOT IN (SELECT id FROM documents);
    UPDATE documents SET root_id = NULL WHERE root_id IS NOT NULL AND root_id NOT IN (SELECT id FROM documents);
    DELETE FROM users WHERE id <> ${uid};
  `);
}

function snapshotDb(user) {
  const dir = clientDir();
  fs.mkdirSync(dir, { recursive: true });
  const tmp = path.join(dir, `snap-${process.pid}-${Date.now()}-${crypto.randomBytes(3).toString('hex')}.db`);
  db.exec(`VACUUM INTO '${tmp.replace(/'/g, "''")}'`);
  if (user.role === 'warehouse') {
    const sdb = new DatabaseSync(tmp);
    try { trimWarehouseSnapshot(sdb, user); } finally { sdb.close(); }
  } else if (user.role !== 'admin') {
    /* 业务员（以及其它非管理员角色）：只带本人数据 */
    const sdb = new DatabaseSync(tmp);
    try { trimSalesSnapshot(sdb, user); } finally { sdb.close(); }
  }
  return tmp;
}

function addDiskFile(entries, seen, name, full) {
  if (seen.has(name)) return;
  try {
    if (!fs.statSync(full).isFile()) return;
    seen.add(name);
    entries.push({ name, data: fs.readFileSync(full) });
  } catch { /* 文件记录还在、磁盘文件已丢：跳过 */ }
}

function collectEntries(user, tmpDb) {
  const entries = [{ name: 'app.db', data: fs.readFileSync(tmpDb) }];
  const seen = new Set(['app.db']);
  const sdb = new DatabaseSync(tmpDb);
  let files = [];
  let avatars = [];
  try {
    files = sdb.prepare('SELECT stored FROM files WHERE stored IS NOT NULL AND stored <> ?').all('');
    avatars = sdb.prepare("SELECT avatar FROM users WHERE avatar IS NOT NULL AND avatar <> ''").all();
  } finally {
    sdb.close();
  }
  for (const f of files) addDiskFile(entries, seen, `files/${String(f.stored).replace(/\\/g, '/')}`, path.join(FILES_DIR, f.stored));
  for (const a of avatars) addDiskFile(entries, seen, `avatars/${a.avatar}`, path.join(AVATAR_DIR, a.avatar));
  try {
    for (const n of fs.readdirSync(BRAND_DIR)) addDiskFile(entries, seen, `brand/${n}`, path.join(BRAND_DIR, n));
  } catch { /* 没设置过品牌图 */ }
  return entries;
}

export function buildSnapshotGz(user) {
  const tmp = snapshotDb(user);
  try {
    return packEntries(collectEntries(user, tmp));
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

/* ---------- 底包 exe（SEA） ---------- */
function walkFiles(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walkFiles(full, out);
    else if (ent.isFile()) out.push(full);
  }
  return out;
}

function cleanupOldBases(dir, keep) {
  try {
    for (const n of fs.readdirSync(dir)) {
      if (/^base-.*\.exe$/i.test(n) && path.join(dir, n) !== keep) fs.rmSync(path.join(dir, n), { force: true });
    }
  } catch { /* 清理失败不影响生成 */ }
}

/* ---------- 内嵌资源包 app.pack（给 exe 内嵌，同时作为热更新包发给客户端） ----------
   内容：web/**（不含 web/assets/client）+ app.cjs + VERSION + src/data/quotes.json，打成一份 tar.gz。
   以前几百个前端文件原样塞进 SEA 资源（约 11 MB 不压缩），现在只内嵌这一份压缩包（约 4~5 MB），exe 底包更小。 */
function collectAppEntries() {
  const webDir = path.join(ROOT, 'web');
  const webFiles = walkFiles(webDir).filter((f) => !path.relative(ROOT, f).replace(/\\/g, '/').startsWith('web/assets/client/'));
  const appPath = path.join(ROOT, 'web', 'assets', 'client', 'app.cjs');
  if (!fs.existsSync(appPath)) throw new Error('缺少 web/assets/client/app.cjs，请先在项目里执行 npm run build:client');
  const entries = [];
  for (const f of webFiles) entries.push({ name: 'web/' + path.relative(webDir, f).replace(/\\/g, '/'), data: fs.readFileSync(f) });
  entries.push({ name: 'app.cjs', data: fs.readFileSync(appPath) });
  entries.push({ name: 'VERSION', data: Buffer.from(APP_VERSION + '\n') });
  const quotesPath = path.join(ROOT, 'src', 'data', 'quotes.json');
  if (fs.existsSync(quotesPath)) entries.push({ name: 'src/data/quotes.json', data: fs.readFileSync(quotesPath) });
  return entries;
}

function cleanupOldPacks(dir, keep) {
  try {
    for (const n of fs.readdirSync(dir)) {
      if (/^hot-.*\.pack$/i.test(n) && path.join(dir, n) !== keep) fs.rmSync(path.join(dir, n), { force: true });
    }
  } catch { /* 忽略 */ }
}

let packCache = null;
/** 当前版本的内嵌/热更新资源包（按版本+内容哈希缓存在 data/client/hot-*.pack）。
    同一进程内只构建一次并记住结果：资源包 tar 头里带当前时间戳，重复构建哈希会变，
    manifest 给的 sha256 和随后 /hot/pack 下载的内容就对不上了。 */
export function ensureAppPack(log = () => {}) {
  if (!packCache) {
    packCache = doBuildAppPack(log);
    packCache.catch(() => { packCache = null; });
  }
  return packCache;
}

async function doBuildAppPack(log) {
  const dir = clientDir();
  fs.mkdirSync(dir, { recursive: true });
  const buf = packEntries(collectAppEntries());
  const sha256 = sha256Hex(buf);
  const out = path.join(dir, `hot-${APP_VERSION}-${sha256.slice(0, 12)}.pack`);
  if (!fs.existsSync(out) || fs.statSync(out).size !== buf.length) {
    const tmp = out + '.part';
    fs.writeFileSync(tmp, buf);
    fs.renameSync(tmp, out);
    log(`资源包已生成（${(buf.length / 1048576).toFixed(1)} MB）`);
  }
  cleanupOldPacks(dir, out);
  return { file: out, sha256, size: buf.length, version: APP_VERSION };
}
function sha256Hex(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

async function windowsNodeSource(log) {
  const ver = process.versions.node;
  const dir = clientDir();
  fs.mkdirSync(dir, { recursive: true });
  const cached = path.join(dir, `node-win-x64-${ver}.exe`);
  const looksExe = (f) => { try { const st = fs.statSync(f); return st.size > 40e6; } catch { return false; } };
  if (looksExe(cached)) return cached;
  if (process.platform === 'win32') {
    const local = process.execPath;
    const v = spawnSync(local, ['-v'], { encoding: 'utf8', timeout: 20000 });
    if (v.status === 0 && String(v.stdout || '').trim() === 'v' + ver && looksExe(local)) return local;
  }
  const urls = [
    `https://npmmirror.com/mirrors/node/v${ver}/win-x64/node.exe`,
    `https://cdn.npmmirror.com/binaries/node/v${ver}/win-x64/node.exe`,
    `https://nodejs.org/dist/v${ver}/win-x64/node.exe`,
  ];
  let last = null;
  for (const u of urls) {
    try {
      log(`下载 Node v${ver} win-x64 运行时：${u}`);
      const res = await fetch(u, { signal: AbortSignal.timeout(240000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 40e6 || buf[0] !== 0x4d || buf[1] !== 0x5a) throw new Error('下载内容不是 Windows 可执行文件');
      fs.writeFileSync(cached, buf);
      return cached;
    } catch (e) { last = e; }
  }
  throw new Error('下载 Windows Node 运行时失败：' + (last && last.message));
}

let buildingBase = null;
export function ensureBaseExe(log = () => {}) {
  if (!buildingBase) buildingBase = doBuildBaseExe(log).finally(() => { buildingBase = null; });
  return buildingBase;
}

async function doBuildBaseExe(log) {
  const mainPath = path.join(ROOT, 'web', 'assets', 'client', 'main.cjs');
  if (!fs.existsSync(mainPath)) throw new Error('缺少 web/assets/client/main.cjs，请先在项目里执行 npm run build:client');
  const dir = clientDir();
  fs.mkdirSync(dir, { recursive: true });
  /* SEA 里只内嵌一份压缩好的资源包（前端页面 + app.cjs + 语料 + VERSION），不再逐个塞入未压缩的前端文件 */
  const pack = await ensureAppPack(log);
  const mainHash = crypto.createHash('sha256').update(fs.readFileSync(mainPath)).digest('hex').slice(0, 8);
  const sig = `${pack.sha256.slice(0, 8)}-${mainHash}`;
  const out = path.join(dir, `base-${APP_VERSION}-${process.versions.node}-${sig}.exe`);
  if (fs.existsSync(out) && fs.statSync(out).size > 40e6) {
    cleanupOldBases(dir, out);
    return out;
  }

  const t0 = Date.now();
  const work = fs.mkdtempSync(path.join(dir, 'build-'));
  try {
    const assets = { 'app.pack': pack.file };

    const blob = path.join(work, 'sea-prep.blob');
    const cfgPath = path.join(work, 'sea-config.json');
    fs.writeFileSync(cfgPath, JSON.stringify({ main: mainPath, output: blob, disableExperimentalSEAWarning: true, assets }));
    log('打包 SEA blob…');
    const r = spawnSync(process.execPath, ['--experimental-sea-config', cfgPath], { cwd: ROOT, encoding: 'utf8', timeout: 240000, maxBuffer: 32 * 1024 * 1024 });
    if (r.status !== 0 || !fs.existsSync(blob)) throw new Error('SEA 打包失败：' + String((r.stderr || r.stdout || '').slice(-1500)));

    const nodeSrc = await windowsNodeSource(log);
    const workExe = path.join(work, 'app.exe');
    fs.copyFileSync(nodeSrc, workExe);

    log('注入 SEA 载荷到 node.exe…');
    const pj = await import('postject');
    const inject = pj.inject || (pj.default && pj.default.inject);
    if (!inject) throw new Error('postject 依赖不可用（请确认已安装 postject）');
    await inject(workExe, 'NODE_SEA_BLOB', fs.readFileSync(blob), { sentinelFuse: SEA_FUSE });

    const tmpOut = out + '.part';
    fs.copyFileSync(workExe, tmpOut);
    fs.renameSync(tmpOut, out);
    cleanupOldBases(dir, out);
    log(`底包 exe 构建完成（${(fs.statSync(out).size / 1048576).toFixed(1)} MB，${((Date.now() - t0) / 1000).toFixed(1)}s）`);
    return out;
  } finally {
    fs.rmSync(work, { recursive: true, force: true });
  }
}

/** 生成一个可下载的客户端 exe 文件（临时文件，调用方发完删掉） */
export async function createClientExe({ user, serverUrl, log = () => {} }) {
  const base = await ensureBaseExe(log);
  log('生成数据库快照…');
  const payload = buildSnapshotGz(user);
  const key = createClientKey(user, `网页生成 ${nowISO().slice(0, 16).replace('T', ' ')}`);
  const config = {
    kind: 'crm-offline-client',
    version: APP_VERSION,
    server_url: serverUrl,
    client_key: key,
    user_id: user.id,
    user_name: user.name || '',
    username: user.username || '',
    role: user.role || '',
    generated_at: nowISO(),
    since: nowISO(),
  };
  const dir = clientDir();
  const out = path.join(dir, `dl-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.exe`);
  appendTrailer(out, base, payload, config);
  log(`客户端 exe 生成完成（${(fs.statSync(out).size / 1048576).toFixed(1)} MB）`);
  return { file: out, size: fs.statSync(out).size, key };
}