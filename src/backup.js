/* 每日自动备份
   - 每天先算一份业务数据指纹，和上次备份时一样就跳过，不生成重复备份
   - 数据库：VACUUM INTO 生成一致性快照（直接复制 app.db 会漏掉还在 WAL 里的最新写入），再 gzip
   - 附件：增量镜像到 backup/files，同名同大小跳过，占用只等于附件总量，不随天数翻倍
   - 保留：最近 14 天每天一份 + 最近 12 个月每月一份 + 最近 12 周每周一份
   - 目录：默认 data/backup，可用环境变量 BACKUP_DIR 指到 NAS 共享盘 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { DATA_DIR, FILES_DIR, BACKUP_DIR, BACKUP_HOUR } from './config.js';
import { db, reopenDb } from './db.js';
import { nowISO } from './util.js';

const DB_DIR = path.join(BACKUP_DIR, 'db');
const MIRROR_DIR = path.join(BACKUP_DIR, 'files');
const STATE_FILE = path.join(BACKUP_DIR, 'state.json');

export const RETENTION = { days: 14, weeks: 12, months: 12 };

fs.mkdirSync(DB_DIR, { recursive: true });
fs.mkdirSync(MIRROR_DIR, { recursive: true });

const pad2 = (n) => String(n).padStart(2, '0');
const NAME_RE = /^app-(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})\.db\.gz$/;

function stampOf(d = new Date()) {
  return `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}-`
    + `${pad2(d.getHours())}${pad2(d.getMinutes())}${pad2(d.getSeconds())}`;
}
const dayKey = (d) => `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
const monthKey = (d) => `${d.getFullYear()}${pad2(d.getMonth() + 1)}`;

function readState() {
  try { return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')); } catch { return null; }
}
function writeState(st) {
  fs.writeFileSync(STATE_FILE, JSON.stringify(st, null, 2));
}

/* ---------------- 业务数据指纹 ----------------
   只算真正需要备份的数据。审计日志、单号流水、每日毒鸡汤不算：
   它们每天都会变，但变了对恢复没有意义，不触发备份。
   users 的 last_seen_at 每次登录都会更新，也要剔掉。 */
const DATA_TABLES = [
  'companies', 'customers', 'products', 'cost_sheets', 'documents', 'files',
  'stamps', 'stamp_docs', 'document_files', 'customer_files', 'term_templates', 'quotes', 'users',
];

export function dataFingerprint() {
  const h = crypto.createHash('sha256');
  for (const t of DATA_TABLES) {
    let rows = [];
    try { rows = db.prepare(`SELECT * FROM ${t} ORDER BY rowid`).all(); } catch { continue; }
    h.update(`#${t}:${rows.length}\n`);
    for (const r of rows) {
      const o = {};
      for (const k of Object.keys(r).sort()) {
        if (k === 'last_seen_at') continue;
        o[k] = r[k];
      }
      h.update(JSON.stringify(o));
    }
  }
  return h.digest('hex');
}

/* ---------------- 数据库快照 ---------------- */

function snapshotTo(file) {
  const sqlPath = file.replace(/'/g, "''");
  fs.rmSync(file, { force: true });
  db.exec(`VACUUM INTO '${sqlPath}'`);
}

function listRaw() {
  const out = [];
  let names = [];
  try { names = fs.readdirSync(DB_DIR); } catch { return out; }
  for (const n of names) {
    const m = NAME_RE.exec(n);
    if (!m) continue;
    try {
      const size = fs.statSync(path.join(DB_DIR, n)).size;
      out.push({
        name: n,
        at: new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]),
        size,
      });
    } catch { /* 文件刚好被删 */ }
  }
  return out.sort((a, b) => b.at - a.at);
}

/** 备份文件清单（新的在前，最多 60 条） */
export function listDbBackups() {
  return listRaw().slice(0, 60).map((f) => ({
    name: f.name,
    at: f.at.toISOString(),
    size: f.size,
  }));
}

/* 恢复前自动生成的快照，独立统计，只留最近 5 份 */
function listPre() {
  const out = [];
  let names = [];
  try { names = fs.readdirSync(DB_DIR); } catch { return out; }
  for (const n of names) {
    if (!/^pre-restore-\d{8}-\d{6}\.db\.gz$/.test(n)) continue;
    try { out.push({ name: n, size: fs.statSync(path.join(DB_DIR, n)).size, at: fs.statSync(path.join(DB_DIR, n)).mtime }); } catch { /* 忽略 */ }
  }
  return out.sort((a, b) => b.at - a.at);
}

function prunePre(keep = 5) {
  const list = listPre();
  let removed = 0;
  for (const f of list.slice(keep)) {
    try { fs.rmSync(path.join(DB_DIR, f.name), { force: true }); removed++; } catch { /* 忽略 */ }
  }
  return removed;
}

export function backupFilePath(name) {
  const safe = String(name || '');
  if (!NAME_RE.test(safe)) return null;
  const full = path.join(DB_DIR, safe);
  return fs.existsSync(full) ? full : null;
}

/* ---------------- 附件镜像 ---------------- */

function walk(dir, base, out = []) {
  let ents = [];
  try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of ents) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, base, out);
    else if (e.isFile()) out.push(path.relative(base, full));
  }
  return out;
}

function mirrorFiles() {
  let copied = 0, skipped = 0, failed = 0, bytes = 0;
  for (const rel of walk(FILES_DIR, FILES_DIR)) {
    const src = path.join(FILES_DIR, rel);
    const dst = path.join(MIRROR_DIR, rel);
    try {
      const s = fs.statSync(src);
      let need = true;
      try { need = fs.statSync(dst).size !== s.size; } catch { need = true; }
      if (!need) { skipped++; continue; }
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
      copied++; bytes += s.size;
    } catch { failed++; }
  }
  return { copied, skipped, failed, bytes };
}

/* ---------------- 保留策略 ---------------- */

function pruneBackups(now = new Date()) {
  const files = listRaw();
  const keep = new Set();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const seenDay = new Set(), seenMonth = new Set(), seenWeek = new Set();
  let months = 0, weeks = 0;

  for (const f of files) {
    const d = new Date(f.at.getFullYear(), f.at.getMonth(), f.at.getDate());
    const days = Math.round((today - d) / 86400000);

    if (days < RETENTION.days) {
      if (seenDay.has(dayKey(f.at))) continue; // 同一天只留最新一份
      seenDay.add(dayKey(f.at));
      keep.add(f.name);
      continue;
    }
    const mk = monthKey(f.at);
    if (!seenMonth.has(mk) && months < RETENTION.months) {
      seenMonth.add(mk); months++; keep.add(f.name);
      continue;
    }
    const wk = Math.floor(days / 7);
    if (!seenWeek.has(wk) && weeks < RETENTION.weeks) {
      seenWeek.add(wk); weeks++; keep.add(f.name);
    }
  }

  let removed = 0;
  for (const f of files) {
    if (keep.has(f.name)) continue;
    try { fs.rmSync(path.join(DB_DIR, f.name), { force: true }); removed++; } catch { /* 忽略 */ }
  }
  const preRemoved = prunePre();
  return { removed, kept: keep.size, preRemoved };
}

/* ---------------- 执行备份 ---------------- */

/**
 * @param {'auto'|'manual'} trigger 自动备份时先比对指纹，数据没变化就跳过；手动备份永远执行
 */
export function runBackup(trigger = 'manual') {
  const t0 = Date.now();
  const now = new Date();
  let name = '', rawBytes = 0, gzBytes = 0;

  const prev = readState() || {};
  const fingerprint = dataFingerprint();

  /* 自动备份：数据、附件、账号信息一项都没变，就不生成重复文件，只记一次检查时间 */
  if (trigger === 'auto' && prev.fingerprint && prev.fingerprint === fingerprint) {
    const st = {
      ...prev,
      lastCheckAt: nowISO(),
      lastCheck: 'skipped',
      fingerprint,
    };
    writeState(st);
    return {
      skipped: true, reason: 'no-change', fingerprint,
      dir: BACKUP_DIR, ms: Date.now() - t0,
    };
  }

  try {
    const tmp = path.join(DB_DIR, `.vacuum-${process.pid}-${t0}.db`);
    snapshotTo(tmp);
    rawBytes = fs.statSync(tmp).size;
    const gz = zlib.gzipSync(fs.readFileSync(tmp), { level: 9 });
    fs.rmSync(tmp, { force: true });
    gzBytes = gz.length;
    name = `app-${stampOf(now)}.db.gz`;
    fs.writeFileSync(path.join(DB_DIR, name), gz);
  } catch (e) {
    const st = {
      ...prev,
      lastCheckAt: nowISO(), lastCheck: 'failed',
      lastAt: nowISO(), lastOk: false, trigger,
      error: String((e && e.message) || e),
      db: { name, rawBytes, gzBytes }, files: null, ms: Date.now() - t0,
    };
    writeState(st);
    throw e;
  }

  const files = mirrorFiles();
  const pruned = pruneBackups(now);
  const st = {
    lastCheckAt: nowISO(), lastCheck: 'backup',
    lastAt: nowISO(), lastOk: true, trigger, error: '',
    db: { name, rawBytes, gzBytes },
    files, pruned, ms: Date.now() - t0, dir: BACKUP_DIR,
    fingerprint,
  };
  writeState(st);
  return st;
}

/* ---------------- 状态 ---------------- */

function dirStat(dir) {
  let count = 0, bytes = 0;
  for (const rel of walk(dir, dir)) {
    try { const s = fs.statSync(path.join(dir, rel)); count++; bytes += s.size; } catch { /* 忽略 */ }
  }
  return { count, bytes };
}

export function backupStatus() {
  const st = readState();
  const list = listRaw();
  const newest = list[0] || null;
  const mirror = dirStat(MIRROR_DIR);
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate(), BACKUP_HOUR, 0, 0);
  if (next <= now) next.setDate(next.getDate() + 1);

  const pre = listPre();
  return {
    dir: BACKUP_DIR,
    dbDir: DB_DIR,
    mirrorDir: MIRROR_DIR,
    hour: BACKUP_HOUR,
    retention: RETENTION,
    last: st,
    db: {
      count: list.length,
      bytes: list.reduce((s, f) => s + f.size, 0),
      newest: newest ? { name: newest.name, at: newest.at.toISOString(), size: newest.size } : null,
    },
    pre: { count: pre.length, bytes: pre.reduce((s, f) => s + f.size, 0) },
    mirror,
    nextRun: next.toISOString(),
  };
}

/* ---------------- 恢复 ---------------- */

function restoreFiles() {
  let restored = 0, skipped = 0, failed = 0;
  for (const rel of walk(MIRROR_DIR, MIRROR_DIR)) {
    const src = path.join(MIRROR_DIR, rel);
    const dst = path.join(FILES_DIR, rel);
    try {
      let same = false;
      try { same = fs.statSync(dst).size === fs.statSync(src).size; } catch { same = false; }
      if (same) { skipped++; continue; }
      fs.mkdirSync(path.dirname(dst), { recursive: true });
      fs.copyFileSync(src, dst);
      restored++;
    } catch { failed++; }
  }
  return { restored, skipped, failed };
}

/**
 * 用某份数据库备份覆盖当前库，并把备份目录里缺失的附件补回 data/files。
 * 恢复前会先给当前库做一份 pre-restore 快照，恢复错了还能再换回来。
 */
export function restoreBackup(name) {
  const safe = String(name || '');
  if (!NAME_RE.test(safe)) throw new Error('备份文件名不合法');
  const src = path.join(DB_DIR, safe);
  if (!fs.existsSync(src)) throw new Error('备份文件不存在');

  const dbPath = path.join(DATA_DIR, 'app.db');

  // 1. 先给当前库留一份
  const preName = `pre-restore-${stampOf()}.db.gz`;
  const tmpPre = path.join(DB_DIR, `.pre-${process.pid}-${Date.now()}.db`);
  snapshotTo(tmpPre);
  fs.writeFileSync(path.join(DB_DIR, preName), zlib.gzipSync(fs.readFileSync(tmpPre), { level: 9 }));
  fs.rmSync(tmpPre, { force: true });

  // 2. 先解压到临时文件，解压失败时数据库保持原样
  const tmp = dbPath + '.restoring';
  fs.writeFileSync(tmp, zlib.gunzipSync(fs.readFileSync(src)));

  // 3. 关闭连接 → 替换文件 → 重新打开
  try { db.close(); } catch { /* 已关闭 */ }
  for (const suf of ['', '-wal', '-shm']) {
    try { fs.rmSync(dbPath + suf, { force: true }); } catch { /* 忽略 */ }
  }
  fs.renameSync(tmp, dbPath);
  reopenDb();

  const files = restoreFiles();
  const old = readState() || {};
  writeState({ ...old, lastRestore: { at: nowISO(), from: safe, pre: preName, files } });
  return { from: safe, preBackup: preName, files };
}

/* ---------------- 定时调度 ---------------- */

let timer = null;

function autoCheck() {
  const now = new Date();
  const st = readState();
  const checkedAt = st && (st.lastCheckAt || st.lastAt);
  const first = !checkedAt; // 刚部署、还没检查过：立刻检查一次，不用等到凌晨
  if (!first && now.getHours() < BACKUP_HOUR) return;

  if (checkedAt) {
    const last = new Date(checkedAt);
    if (!Number.isNaN(last.getTime()) && dayKey(last) === dayKey(now)) return; // 今天已经检查过
  }

  console.log('[backup] 开始每日自动备份检查');
  try {
    const r = runBackup('auto');
    if (r.skipped) {
      console.log('[backup] 数据没有变化，今天不生成新备份');
    } else {
      console.log(`[backup] 完成：${r.db.name}（${(r.db.gzBytes / 1024 / 1024).toFixed(2)}MB），附件新增 ${r.files.copied} 个，清理旧份 ${r.pruned.removed} 个，用时 ${r.ms}ms`);
    }
  } catch (e) {
    console.error('[backup] 自动备份失败：', (e && e.message) || e);
  }
}

export function startBackupScheduler() {
  if (timer) return;
  /* 启动 20 秒后先补一次：关机错过了 2 点，开机当天也会补上 */
  setTimeout(autoCheck, 20 * 1000).unref?.();
  timer = setInterval(autoCheck, 10 * 60 * 1000);
  timer.unref?.();
}
