/* 离线客户端 ↔ 主站 双向同步（v2.12 起覆盖 11 张表 + 用户列表）：
   - 核心三表：customers / products / documents
   - 附件：files（元数据 + /api/offline/blob 传文件内容）、document_files / customer_files（挂接关系，软删）
   - 财务与成本：cost_sheets / receivables / payments（核销明细 payment_allocs 跟着 payment 一起传）
   - 电子章：stamps / stamp_docs
   - 用户列表：主站 → 客户端单向（只有展示字段，不给密码，离线端新建的本地账号不回传）
   规则：
   - 每行有全局唯一 uid（16 字节随机 hex），两边按 uid 认人，不按自增 id。
   - 冲突按 updated_at 新的赢（LWW），时间相同则保留服务器现有值；服务器比客户端新时把被覆盖的明细放进 overwritten 回传。
   - 离线客户端本机新建的行 id 从 10 亿起；推上服务器后由服务器返回 idmap，
     客户端把本地临时 id 改成服务器 id，并把各表里引用它的外键一起改掉。
   - 服务器上客户 (created_by,name)、货品 (name,spec)、应收关联单据、电子章章图有唯一约束，撞了就并到已有行，
     通过 merged 告诉客户端把本地重复行并掉。 */
import fs from 'node:fs';
import path from 'node:path';
import { all, get, run, tx } from '../db.js';
import { DATA_DIR, FILES_DIR } from '../config.js';
import { absFile, nextAvailableNoFrom } from '../service.js';
import { nowISO, str, extOf, sha256 } from '../util.js';

export const SYNC_TABLES = [
  'customers', 'products', 'documents', 'files', 'cost_sheets', 'receivables', 'payments', 'stamps', 'stamp_docs',
  'document_files', 'customer_files',
];

export const SYNC_COLS = {
  customers: ['uid', 'name', 'short_name', 'addr', 'contact', 'phone', 'fax', 'tax_no', 'bank_name', 'bank_account', 'note', 'created_by', 'created_at', 'updated_at'],
  products: ['uid', 'name', 'spec', 'unit', 'price', 'cost', 'note', 'owner_id', 'created_at', 'updated_at'],
  documents: ['uid', 'doc_no', 'type', 'status', 'company_id', 'customer_id', 'owner_id', 'doc_date', 'amount', 'tax_rate', 'title', 'remark', 'payload', 'parent_id', 'root_id', 'warehouse_status', 'warehouse_at', 'warehouse_by', 'warehouse_received_at', 'warehouse_received_by', 'deleted_at', 'deleted_by', 'purged_at', 'purged_by', 'created_at', 'updated_at'],
  /* files 的 stored（磁盘随机文件名）只在各自机器上有意义，不参与同步：服务器入库时按 uid 生成，客户端入库时自己生成 */
  files: ['uid', 'name', 'mime', 'size', 'sha256', 'category', 'owner_id', 'deleted_at', 'deleted_by', 'purged_at', 'purged_by', 'created_at', 'updated_at'],
  cost_sheets: ['uid', 'name', 'product_name', 'customer_id', 'customer_name', 'tax_rate', 'items', 'plans', 'field_text', 'total_net', 'total_gross', 'quote_id', 'owner_id', 'created_at', 'updated_at', 'deleted_at', 'deleted_by'],
  receivables: ['uid', 'customer_id', 'source', 'document_id', 'title', 'amount', 'due_date', 'invoice_no', 'note', 'owner_id', 'created_at', 'updated_at', 'deleted_at', 'deleted_by'],
  payments: ['uid', 'customer_id', 'pay_date', 'amount', 'method', 'account', 'ref_no', 'note', 'owner_id', 'created_at', 'updated_at', 'deleted_at', 'deleted_by'],
  stamps: ['uid', 'name', 'file_id', 'owner_id', 'created_at', 'updated_at', 'deleted_at', 'deleted_by'],
  stamp_docs: ['uid', 'title', 'file_id', 'pages', 'stamp_id', 'mode', 'result_file_id', 'result_name', 'page_from', 'page_to', 'stamped_at', 'owner_id', 'created_at', 'updated_at', 'deleted_at', 'deleted_by'],
  document_files: ['uid', 'document_id', 'file_id', 'category', 'created_at', 'updated_at', 'deleted_at'],
  customer_files: ['uid', 'customer_id', 'file_id', 'category', 'created_at', 'updated_at', 'deleted_at'],
};

/* 外键列 → 推送时附带的目标行 uid（客户端临时 id 主站不认识，按 uid 映射） */
const REF_UIDS = {
  documents: [['customer_id', 'customer_uid', 'customers'], ['parent_id', 'parent_uid', 'documents'], ['root_id', 'root_uid', 'documents']],
  cost_sheets: [['customer_id', 'customer_uid', 'customers'], ['quote_id', 'quote_uid', 'documents']],
  receivables: [['customer_id', 'customer_uid', 'customers'], ['document_id', 'document_uid', 'documents']],
  payments: [['customer_id', 'customer_uid', 'customers']],
  stamps: [['file_id', 'file_uid', 'files']],
  stamp_docs: [['file_id', 'file_uid', 'files'], ['stamp_id', 'stamp_uid', 'stamps'], ['result_file_id', 'result_file_uid', 'files']],
  document_files: [['document_id', 'document_uid', 'documents'], ['file_id', 'file_uid', 'files']],
  customer_files: [['customer_id', 'customer_uid', 'customers'], ['file_id', 'file_uid', 'files']],
};

/* 客户端改本地 id 后需要跟着改的外键：表 → [[引用表, 列]] */
const REF_UPDATE = {
  customers: [['documents', 'customer_id'], ['customer_files', 'customer_id'], ['cost_sheets', 'customer_id'], ['receivables', 'customer_id'], ['payments', 'customer_id']],
  documents: [['documents', 'parent_id'], ['documents', 'root_id'], ['document_files', 'document_id'], ['receivables', 'document_id'], ['cost_sheets', 'quote_id']],
  files: [['document_files', 'file_id'], ['customer_files', 'file_id'], ['stamps', 'file_id'], ['stamp_docs', 'file_id'], ['stamp_docs', 'result_file_id']],
  receivables: [['payment_allocs', 'receivable_id']],
  payments: [['payment_allocs', 'payment_id']],
  stamps: [['stamp_docs', 'stamp_id']],
};

/* 有归属人的表：归属列。关联表看父级（单据 / 客户）归属 */
const OWNER_COL = {
  customers: 'created_by', products: 'owner_id', documents: 'owner_id', files: 'owner_id',
  cost_sheets: 'owner_id', receivables: 'owner_id', payments: 'owner_id', stamps: 'owner_id', stamp_docs: 'owner_id',
};
/* 沿用原规则的公开表（管理员、仓库全量）；财务 / 成本 / 电子章只有管理员全量 */
const PUBLIC_TABLES = new Set(['customers', 'products', 'documents', 'files', 'document_files', 'customer_files']);
const ownOnlyFor = (table, role) => (PUBLIC_TABLES.has(table) ? !['admin', 'warehouse'].includes(role) : role !== 'admin');

const UID_RE = /^[0-9a-f]{16,64}$/;
const cleanUid = (v) => { const s = str(v, 64).toLowerCase(); return UID_RE.test(s) ? s : ''; };
const arr = (v) => (Array.isArray(v) ? v : []);

/* 新文件的磁盘存储名：按 uid 稳定生成，两边各自算各自的（都在各自 data/files 下） */
function storedPathFor(uid, name, createdAt) {
  const t = String(createdAt || '');
  const sub = /^\d{4}-\d{2}/.test(t) ? t.slice(0, 7) : nowISO().slice(0, 7);
  const ext = extOf(name || '') || '';
  return `${sub}/sync-${uid.slice(0, 20)}${ext}`;
}

function pickCols(table, row) {
  const out = {};
  for (const c of SYNC_COLS[table]) out[c] = row[c] === undefined ? null : row[c];
  return out;
}

function insertRow(table, obj, withId, extra = null) {
  const cols = SYNC_COLS[table].slice();
  const vals = cols.map((c) => (obj[c] === undefined ? null : obj[c]));
  if (withId) { cols.unshift('id'); vals.unshift(obj.id); }
  if (extra) for (const [k, v] of Object.entries(extra)) { cols.push(k); vals.push(v); }
  return run(`INSERT INTO ${table} (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`, ...vals).lastId;
}

function updateRow(table, id, obj, skip = []) {
  const cols = SYNC_COLS[table].filter((c) => c !== 'uid' && !skip.includes(c));
  const sets = cols.map((c) => `${c}=?`).join(',');
  run(`UPDATE ${table} SET ${sets} WHERE id=?`, ...cols.map((c) => (obj[c] === undefined ? null : obj[c])), id);
}

/* 冲突提示里给人看的名字 */
function labelOf(table, r) {
  if (!r) return '';
  if (table === 'documents') {
    const t = r.type === 'contract' ? '合同' : r.type === 'delivery' ? '送货单' : '报价单';
    return `${t} ${r.doc_no || r.title || ''}`.trim();
  }
  if (table === 'receivables') return `应收 ${r.title || ('￥' + r.amount)}`;
  if (table === 'payments') return `回款 ${r.pay_date || ''} ￥${r.amount}`;
  if (table === 'document_files') return '单据附件';
  if (table === 'customer_files') return '客户档案';
  return String(r.name || r.title || r.result_name || '');
}

function denyReason(table) {
  if (table === 'document_files') return '无权修改他人单据的附件';
  if (table === 'customer_files') return '无权修改他人客户的档案';
  if (table === 'documents') return '无权修改他人的单据';
  if (table === 'customers') return '无权修改他人的客户';
  if (table === 'products') return '无权修改他人的货品';
  return '无权修改他人的数据';
}

/* ---------------- 文件内容通道（/api/offline/blob） ---------------- */
export function fileRowByUid(uid) {
  const u = cleanUid(uid);
  return u ? get('SELECT * FROM files WHERE uid=?', u) : null;
}
export function writeFileBlob(row, buf) {
  const full = absFile(row);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, buf);
  const sha = sha256(buf);
  run('UPDATE files SET size=?, sha256=? WHERE id=?', buf.length, sha, row.id);
  return { id: row.id, uid: row.uid, size: buf.length, sha256: sha };
}

/* ---------------- 服务器端：应用客户端推上来的改动 ---------------- */
export function applyServerSync(body, user) {
  const since = str(body?.since, 40) || '';
  const changes = body?.changes || {};
  const now = nowISO();
  const idmap = {};
  const merged = {};
  const pushedUids = {};
  for (const t of SYNC_TABLES) { idmap[t] = {}; pushedUids[t] = []; merged[t] = {}; }
  const renumbered = {};
  const failed = [];
  const overwritten = [];
  const stats = { applied: 0, skipped: 0 };
  const role = user.role || 'sales';

  const maps = {};
  for (const t of SYNC_TABLES) maps[t] = new Map(all(`SELECT id, uid FROM ${t}`).map((r) => [r.uid, r.id]));

  const validUser = (id) => { const n = Number(id); return Number.isFinite(n) && n > 0 && get('SELECT id FROM users WHERE id=?', n) ? n : null; };
  const conflict = (table, ex, row) => ({
    tbl: table, uid: ex.uid, label: labelOf(table, ex),
    server_updated_at: String(ex.updated_at || ''), local_updated_at: String(row.updated_at || ''),
  });

  const docOwned = (docId) => { const d = docId ? get('SELECT owner_id FROM documents WHERE id=?', docId) : null; return !!d && Number(d.owner_id) === Number(user.id); };
  const custOwned = (cid) => { const c = cid ? get('SELECT created_by FROM customers WHERE id=?', cid) : null; return !!c && Number(c.created_by) === Number(user.id); };
  const canWrite = (table, ex) => {
    if (!ownOnlyFor(table, role)) return true;
    if (table === 'document_files') return docOwned(ex.document_id);
    if (table === 'customer_files') return custOwned(ex.customer_id);
    return Number(ex[OWNER_COL[table]]) === Number(user.id);
  };

  /* 客户端推上来的引用：优先按 uid 映射；没有 uid 时兼容老的按 id 推送（只认 10 亿以下的服务器 id） */
  const resolveRef = (refTable, col, uidKey, row, existing) => {
    const ru = cleanUid(row[uidKey]);
    if (ru) return maps[refTable].has(ru) ? maps[refTable].get(ru) : (existing ? (existing[col] ?? null) : null);
    const raw = row[col];
    if (raw != null && raw !== '') {
      const n = Number(raw);
      if (Number.isFinite(n) && n > 0 && n < 900000000 && get(`SELECT id FROM ${refTable} WHERE id=?`, n)) return n;
    }
    return existing ? (existing[col] ?? null) : null;
  };

  const ownerFor = (table, row, existing) => {
    const col = OWNER_COL[table];
    if (!col) return null;
    if (ownOnlyFor(table, role)) return user.id;
    return validUser(row[col]) || (existing && existing[col]) || user.id;
  };

  /* 更新 / 新增一行前的规范化：引用映射、归属人、必填与兜底 */
  const normalize = (table, next, row, ex) => {
    if (!next.created_at) next.created_at = now;
    if (!next.updated_at) next.updated_at = now;
    for (const [col, uidKey, refTable] of REF_UIDS[table] || []) next[col] = resolveRef(refTable, col, uidKey, row, ex);
    const ocol = OWNER_COL[table];
    if (ocol) next[ocol] = ownerFor(table, row, ex);
    switch (table) {
      case 'customers': {
        next.name = str(row.name, 200) || (ex && ex.name) || '';
        if (!next.name) throw new Error('客户名称为空');
        const clash = ex && get('SELECT id FROM customers WHERE name=? AND created_by=? AND id<>?', next.name, next.created_by, ex.id);
        if (clash) next.name = ex.name;
        break;
      }
      case 'products': {
        next.name = str(row.name, 200) || (ex && ex.name) || '';
        next.spec = str(row.spec, 200) || '';
        if (!next.name) throw new Error('货品名称为空');
        const clash = ex && get('SELECT id FROM products WHERE name=? AND spec=? AND id<>?', next.name, next.spec, ex.id);
        if (clash) { next.name = ex.name; next.spec = ex.spec; }
        break;
      }
      case 'files': {
        next.name = str(row.name, 200) || (ex && ex.name) || '未命名文件';
        next.mime = str(row.mime, 120) || (ex && ex.mime) || 'application/octet-stream';
        next.size = Number(next.size) || 0;
        if (!next.category) next.category = 'other';
        break;
      }
      case 'cost_sheets': {
        next.name = str(row.name, 120) || (ex && ex.name) || '未命名成本表';
        if (!next.items) next.items = '[]';
        if (!next.plans) next.plans = '[]';
        break;
      }
      case 'receivables': {
        next.title = str(row.title, 120);
        if (!next.source) next.source = next.document_id ? 'contract' : 'manual';
        break;
      }
      case 'payments': {
        next.pay_date = str(row.pay_date, 20) || (ex && ex.pay_date) || now.slice(0, 10);
        next.method = str(row.method, 20) || (ex && ex.method) || 'other';
        break;
      }
      case 'stamps': {
        next.name = str(row.name, 40) || (ex && ex.name) || '电子章';
        if (!next.file_id) throw new Error('缺少章图文件');
        break;
      }
      case 'stamp_docs': {
        next.title = str(row.title, 80) || (ex && ex.title) || '合同';
        if (!next.file_id) throw new Error('缺少合同文件');
        break;
      }
      case 'document_files': {
        if (!next.document_id) throw new Error('关联的单据不存在');
        if (!next.file_id) throw new Error('关联的文件不存在');
        if (!next.category) next.category = 'attachment';
        break;
      }
      case 'customer_files': {
        if (!next.customer_id) throw new Error('关联的客户不存在');
        if (!next.file_id) throw new Error('关联的文件不存在');
        if (!next.category) next.category = 'customer';
        break;
      }
      default: break;
    }
  };

  /* 回款核销明细：跟着 payment 行整组覆盖（不单给 payment_allocs 设 uid，改核销时 payment.updated_at 一定会变） */
  const replaceAllocs = (paymentId, row) => {
    if (!Array.isArray(row.allocs)) return;
    run('DELETE FROM payment_allocs WHERE payment_id=?', paymentId);
    for (const a of row.allocs.slice(0, 200)) {
      const ru = cleanUid(a && a.receivable_uid);
      let rid = ru && maps.receivables.has(ru) ? maps.receivables.get(ru) : 0;
      if (!rid && a && a.receivable_id != null) {
        const n = Number(a.receivable_id);
        if (Number.isFinite(n) && n > 0 && n < 900000000 && get('SELECT id FROM receivables WHERE id=?', n)) rid = n;
      }
      const amt = Number(a && a.amount) || 0;
      if (rid > 0 && amt > 0) run('INSERT OR REPLACE INTO payment_allocs (payment_id,receivable_id,amount) VALUES (?,?,?)', paymentId, rid, amt);
    }
  };

  /* 唯一约束撞车检测（客户同名 / 货品同规格 / 应收同合同 / 电子章同章图） */
  const findDuplicate = (table, row, uid) => {
    if (table === 'customers') {
      const name = str(row.name, 200);
      const createdBy = ownOnlyFor('customers', role) ? user.id : (validUser(row.created_by) || user.id);
      return name ? get('SELECT * FROM customers WHERE name=? AND created_by=?', name, createdBy) : null;
    }
    if (table === 'products') {
      const name = str(row.name, 200);
      const spec = str(row.spec, 200) || '';
      return name ? get('SELECT * FROM products WHERE name=? AND spec=?', name, spec) : null;
    }
    if (table === 'receivables') {
      const docId = resolveRef('documents', 'document_id', 'document_uid', row, null);
      if (!docId) return null;
      const dup = get('SELECT * FROM receivables WHERE document_id=? AND deleted_at IS NULL', docId);
      return dup && dup.uid !== uid ? dup : null;
    }
    if (table === 'stamps') {
      const fid = resolveRef('files', 'file_id', 'file_uid', row, null);
      if (!fid) return null;
      const dup = get('SELECT * FROM stamps WHERE file_id=?', fid);
      return dup && dup.uid !== uid ? dup : null;
    }
    if (table === 'document_files' || table === 'customer_files') {
      const isDoc = table === 'document_files';
      const parentCol = isDoc ? 'document_id' : 'customer_id';
      const parentTable = isDoc ? 'documents' : 'customers';
      const parentUidKey = isDoc ? 'document_uid' : 'customer_uid';
      const pid = resolveRef(parentTable, parentCol, parentUidKey, row, null);
      const fid = resolveRef('files', 'file_id', 'file_uid', row, null);
      if (!pid || !fid) return null;
      const dup = get(`SELECT * FROM ${table} WHERE ${parentCol}=? AND file_id=?`, pid, fid);
      return dup && dup.uid !== uid ? dup : null;
    }
    return null;
  };

  tx(() => {
    /* ---- 客户 / 货品 / 附件 / 成本表 / 应收回款 / 电子章 / 关联表 ---- */
    const ORDER = ['customers', 'products', 'files', 'cost_sheets', 'receivables', 'payments', 'stamps', 'stamp_docs', 'document_files', 'customer_files'];
    for (const table of ORDER) {
      for (const row of arr(changes[table])) {
        const uid = cleanUid(row && row.uid);
        if (!uid) { failed.push({ tbl: table, uid: String(row && row.uid || ''), reason: 'uid 不合法' }); continue; }
        try {
          const ex = get(`SELECT * FROM ${table} WHERE uid=?`, uid);
          if (ex) {
            if (!canWrite(table, ex)) { failed.push({ tbl: table, uid, reason: denyReason(table) }); continue; }
            idmap[table][uid] = ex.id;
            pushedUids[table].push(uid);
            const la = String(row.updated_at || '');
            const sa = String(ex.updated_at || '');
            if (la > sa) {
              const next = { ...ex, ...pickCols(table, row), uid, id: ex.id };
              normalize(table, next, row, ex);
              updateRow(table, ex.id, next);
              if (table === 'payments') replaceAllocs(ex.id, row);
              stats.applied++;
            } else {
              if (sa > la) overwritten.push(conflict(table, ex, row));
              stats.skipped++;
            }
            continue;
          }
          const dup = findDuplicate(table, row, uid);
          if (dup) {
            idmap[table][uid] = dup.id;
            maps[table].set(uid, dup.id);
            merged[table][uid] = dup.uid;
            pushedUids[table].push(uid, dup.uid);
            const la = String(row.updated_at || '');
            const sa = String(dup.updated_at || '');
            if (la > sa) {
              const next = { ...pickCols(table, row), uid: dup.uid, id: dup.id };
              normalize(table, next, row, dup);
              updateRow(table, dup.id, next);
              if (table === 'payments') replaceAllocs(dup.id, row);
              stats.applied++;
            } else {
              if (sa > la) overwritten.push(conflict(table, dup, row));
              stats.skipped++;
            }
            continue;
          }
          const next = pickCols(table, row);
          next.uid = uid;
          normalize(table, next, row, null);
          const extra = table === 'files' ? { stored: storedPathFor(uid, next.name, next.created_at) } : null;
          const newId = insertRow(table, next, false, extra);
          idmap[table][uid] = newId;
          maps[table].set(uid, newId);
          pushedUids[table].push(uid);
          if (table === 'payments') replaceAllocs(newId, row);
          stats.applied++;
        } catch (e) {
          failed.push({ tbl: table, uid, reason: e.message });
        }
      }
    }

    /* ---- 单据：先落库，父子关系第二遍再解析（父单可能排在这批后面）。
       同一张单转出来的链条（报价→合同→送货单）本来就用同一个单号，
       所以撞号判断要排除本批一起推上来的单据，只跟服务器上别人的单号比 ---- */
    const pendingRefs = [];
    const incomingDocs = arr(changes.documents);
    const batchUids = new Set(incomingDocs.map((r) => cleanUid(r && r.uid)).filter(Boolean));
    const renumberedNo = new Map(); /* 本批里 旧单号 → 新单号，同链条共用一个新号 */
    const docNoTaken = (docNo, selfId = 0) => all('SELECT id, uid FROM documents WHERE doc_no=?', docNo)
      .some((d) => d.id !== selfId && !(d.uid && batchUids.has(d.uid)));
    const fixDocNo = (want, companyId, selfId = 0) => {
      if (renumberedNo.has(want)) return renumberedNo.get(want);
      if (!docNoTaken(want, selfId)) return want;
      const fixed = nextAvailableNoFrom(want, companyCodeOf(companyId));
      renumberedNo.set(want, fixed);
      return fixed;
    };
    for (const row of incomingDocs) {
      const uid = cleanUid(row && row.uid);
      if (!uid) { failed.push({ tbl: 'documents', uid: String(row && row.uid || ''), reason: 'uid 不合法' }); continue; }
      try {
        const ex = get('SELECT * FROM documents WHERE uid=?', uid);
        if (ex) {
          if (!canWrite('documents', ex)) { failed.push({ tbl: 'documents', uid, reason: '无权修改他人的单据' }); continue; }
          idmap.documents[uid] = ex.id;
          pushedUids.documents.push(uid);
          const la = String(row.updated_at || '');
          const sa = String(ex.updated_at || '');
          if (la > sa) {
            const next = { ...ex, ...pickCols('documents', row), uid, id: ex.id };
            next.owner_id = ownerFor('documents', row, ex);
            next.company_id = Number.isFinite(Number(row.company_id)) && row.company_id != null ? Number(row.company_id) : ex.company_id;
            next.customer_id = resolveRef('customers', 'customer_id', 'customer_uid', row, ex);
            /* 编号撞上别人就换号 */
            let docNo = str(row.doc_no, 60) || ex.doc_no;
            if (docNo !== ex.doc_no) {
              const fixed = fixDocNo(docNo, next.company_id, ex.id);
              if (fixed !== docNo) {
                renumbered[uid] = { from: docNo, to: fixed };
                next.payload = renumberPayload(next.payload, docNo, fixed);
              }
              next.doc_no = fixed;
            }
            updateRow('documents', ex.id, next, ['parent_id', 'root_id']);
            stats.applied++;
          } else {
            if (sa > la) overwritten.push(conflict('documents', ex, row));
            stats.skipped++;
          }
          continue;
        }
        const next = pickCols('documents', row);
        next.uid = uid;
        next.owner_id = ownerFor('documents', row, null);
        next.company_id = Number.isFinite(Number(row.company_id)) && row.company_id != null ? Number(row.company_id) : null;
        next.customer_id = resolveRef('customers', 'customer_id', 'customer_uid', row, null);
        next.parent_id = null;
        next.root_id = null;
        const wantNo = str(row.doc_no, 60) || `OFF-${uid.slice(0, 8)}`;
        const fixedNo = fixDocNo(wantNo, next.company_id, 0);
        if (fixedNo !== wantNo) {
          renumbered[uid] = { from: wantNo, to: fixedNo };
          next.payload = renumberPayload(next.payload, wantNo, fixedNo);
        }
        next.doc_no = fixedNo;
        next.type = ['quote', 'contract', 'delivery'].includes(next.type) ? next.type : 'quote';
        next.status = str(next.status, 20) || 'draft';
        next.doc_date = str(next.doc_date, 20) || now.slice(0, 10);
        if (!next.warehouse_status) next.warehouse_status = 'none';
        if (!next.created_at) next.created_at = now;
        if (!next.updated_at) next.updated_at = now;
        const newId = insertRow('documents', next, false);
        idmap.documents[uid] = newId;
        maps.documents.set(uid, newId);
        pushedUids.documents.push(uid);
        pendingRefs.push({ id: newId, row });
        stats.applied++;
      } catch (e) {
        failed.push({ tbl: 'documents', uid, reason: e.message });
      }
    }
    for (const p of pendingRefs) {
      const parentId = resolveRef('documents', 'parent_id', 'parent_uid', p.row, null);
      const rootId = resolveRef('documents', 'root_id', 'root_uid', p.row, null) || p.id;
      run('UPDATE documents SET parent_id=?, root_id=? WHERE id=?', parentId, rootId, p.id);
    }
  });

  /* ---- 回给客户端的行：服务器自 since 之后的改动 + 本次推送 uid 的最终状态（带 id，本地按 uid 认行后改成这个 id） ---- */
  const selectCols = (table) => ['id', ...SYNC_COLS[table]].join(',');
  const pushedRows = (table, uids) => {
    const uniq = [...new Set(uids)];
    const out = [];
    for (let i = 0; i < uniq.length; i += 200) {
      const part = uniq.slice(i, i + 200);
      out.push(...all(`SELECT ${selectCols(table)} FROM ${table} WHERE uid IN (${part.map(() => '?').join(',')})`, ...part));
    }
    return out;
  };
  const sinceRows = (table) => {
    if (!since) return [];
    if (ownOnlyFor(table, role)) {
      if (table === 'document_files') {
        return all(`SELECT ${selectCols(table)} FROM document_files WHERE updated_at > ? AND document_id IN (SELECT id FROM documents WHERE owner_id=?) ORDER BY updated_at`, since, user.id);
      }
      if (table === 'customer_files') {
        return all(`SELECT ${selectCols(table)} FROM customer_files WHERE updated_at > ? AND customer_id IN (SELECT id FROM customers WHERE created_by=?) ORDER BY updated_at`, since, user.id);
      }
      return all(`SELECT ${selectCols(table)} FROM ${table} WHERE updated_at > ? AND ${OWNER_COL[table]}=? ORDER BY updated_at`, since, user.id);
    }
    return all(`SELECT ${selectCols(table)} FROM ${table} WHERE updated_at > ? ORDER BY updated_at`, since);
  };
  const mergeRows = (a, b) => {
    const m = new Map();
    for (const r of a) m.set(r.uid, r);
    for (const r of b) m.set(r.uid, r);
    return [...m.values()];
  };

  const outChanges = {};
  for (const table of SYNC_TABLES) outChanges[table] = mergeRows(sinceRows(table), pushedRows(table, pushedUids[table]));

  /* 回款带上核销明细，客户端整组替换本地 payment_allocs */
  for (const p of outChanges.payments) {
    p.allocs = all(`SELECT r.uid AS receivable_uid, pa.receivable_id, pa.amount
      FROM payment_allocs pa LEFT JOIN receivables r ON r.id=pa.receivable_id WHERE pa.payment_id=?`, p.id)
      .map((a) => ({ receivable_uid: a.receivable_uid || null, receivable_id: a.receivable_id, amount: a.amount }));
  }

  /* 本次客户端推上来的附件里，服务器磁盘上还没有内容的，让客户端补传 */
  const needBlobs = [];
  for (const uid of new Set(pushedUids.files)) {
    const f = get('SELECT * FROM files WHERE uid=?', uid);
    if (f && !f.deleted_at && !fs.existsSync(absFile(f))) needBlobs.push(uid);
  }

  /* 用户列表：主站 → 客户端单向，每次全量带上（几十条，很小，省得漏了谁改过名 / 停用） */
  const users = all("SELECT id,username,name,role,phone,active,updated_at FROM users WHERE role<>'guest' ORDER BY id");

  return { now, idmap, merged, renumbered, changes: outChanges, users, needBlobs, overwritten, applied: stats.applied, skipped: stats.skipped, failed };
}

function companyCodeOf(companyId) {
  if (companyId) {
    const c = get('SELECT code FROM companies WHERE id=?', companyId);
    if (c && c.code) return c.code;
  }
  const first = get('SELECT code FROM companies ORDER BY id LIMIT 1');
  return (first && first.code) || 'JXT';
}

/* 单据号换了以后，payload 里显示用的 no 字段跟着换（只换原来等于旧号的那处） */
function renumberPayload(payload, fromNo, toNo) {
  if (!payload || !fromNo || fromNo === toNo) return payload;
  try {
    const p = JSON.parse(payload);
    if (p && typeof p === 'object' && p.no === fromNo) {
      p.no = toNo;
      return JSON.stringify(p);
    }
  } catch { /* 非 JSON 保持原样 */ }
  return payload;
}

/* ---------------- 客户端：把服务器返回的行写回本地 ---------------- */
function remapLocalId(table, uid, newId) {
  const row = get(`SELECT id FROM ${table} WHERE uid=?`, uid);
  if (!row || row.id === newId) return;
  const clash = get(`SELECT uid FROM ${table} WHERE id=?`, newId);
  if (clash) return; /* 目标 id 已被另一条（uid 不同的）行占着，交给合并逻辑处理 */
  const oldId = row.id;
  run(`UPDATE ${table} SET id=? WHERE id=?`, newId, oldId);
  for (const [t, col] of REF_UPDATE[table] || []) {
    run(`UPDATE ${t} SET ${col}=? WHERE ${col}=?`, newId, oldId);
  }
}

/* 本地重复行并到服务器已有行上：把指向重复行的外键改指向保留行 */
function mergeRefs(table, keepId, dupId) {
  if (table === 'customers') {
    for (const [t, col] of [['documents', 'customer_id'], ['cost_sheets', 'customer_id'], ['receivables', 'customer_id'], ['payments', 'customer_id']]) {
      run(`UPDATE ${t} SET ${col}=? WHERE ${col}=?`, keepId, dupId);
    }
    for (const a of all('SELECT id, file_id FROM customer_files WHERE customer_id=?', dupId)) {
      const clash = get('SELECT id FROM customer_files WHERE customer_id=? AND file_id=?', keepId, a.file_id);
      if (clash) run('DELETE FROM customer_files WHERE id=?', a.id);
      else run('UPDATE customer_files SET customer_id=? WHERE id=?', keepId, a.id);
    }
  } else if (table === 'receivables') {
    for (const a of all('SELECT id, payment_id FROM payment_allocs WHERE receivable_id=?', dupId)) {
      const clash = get('SELECT id FROM payment_allocs WHERE payment_id=? AND receivable_id=?', a.payment_id, keepId);
      if (clash) run('DELETE FROM payment_allocs WHERE id=?', a.id);
      else run('UPDATE payment_allocs SET receivable_id=? WHERE id=?', keepId, a.id);
    }
  } else if (table === 'stamps') {
    run('UPDATE stamp_docs SET stamp_id=? WHERE stamp_id=?', keepId, dupId);
  }
}

function upsertServerRow(table, r) {
  if (!r || !r.uid) return;
  const local = get(`SELECT id FROM ${table} WHERE uid=?`, r.uid);
  if (local) {
    updateRow(table, local.id, r);
  } else {
    /* 服务器分配的 id 如果被本地别的行占了（极少见），就地跳过，等下一轮 */
    if (r.id != null && get(`SELECT id FROM ${table} WHERE id=?`, r.id)) return;
    const extra = table === 'files' ? { stored: storedPathFor(r.uid, r.name, r.created_at) } : null;
    insertRow(table, r, true, extra);
  }
  if (table === 'payments' && Array.isArray(r.allocs)) {
    const p = get('SELECT id FROM payments WHERE uid=?', r.uid);
    if (!p) return;
    run('DELETE FROM payment_allocs WHERE payment_id=?', p.id);
    for (const a of r.allocs) {
      const rec = a && a.receivable_uid ? get('SELECT id FROM receivables WHERE uid=?', a.receivable_uid) : null;
      let rid = rec ? rec.id : 0;
      if (!rid && a && a.receivable_id != null && get('SELECT id FROM receivables WHERE id=?', a.receivable_id)) rid = Number(a.receivable_id);
      const amt = Number(a && a.amount) || 0;
      if (rid > 0 && amt > 0) run('INSERT OR REPLACE INTO payment_allocs (payment_id,receivable_id,amount) VALUES (?,?,?)', p.id, rid, amt);
    }
  }
}

function localBlobOk(row) {
  if (!row || !row.stored) return false;
  const full = path.join(FILES_DIR, row.stored);
  try {
    const st = fs.statSync(full);
    if (!st.isFile()) return false;
    if (row.size && Number(row.size) !== st.size) return false;
    if (row.sha256) return sha256(fs.readFileSync(full)) === row.sha256;
    return true;
  } catch { return false; }
}

/**
 * 客户端执行一次同步：把本地脏数据推给主站，再把主站的新数据拉回来。
 * @param {{server_url:string, client_key:string, since?:string}} cfg
 */
export async function runClientSync(cfg) {
  if (!cfg || !cfg.server_url) throw new Error('客户端配置缺少服务器地址');
  const base = String(cfg.server_url).replace(/\/+$/, '');
  const key = cfg.client_key || '';
  const dirty = all('SELECT tbl, uid FROM sync_dirty');
  const preDirty = new Set(dirty.map((d) => `${d.tbl}|${d.uid}`));
  const dirtyBy = {};
  for (const t of SYNC_TABLES) dirtyBy[t] = new Set();
  for (const d of dirty) {
    if (!dirtyBy[d.tbl]) continue;
    if (!d.uid) { run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', d.tbl, d.uid); continue; }
    dirtyBy[d.tbl].add(d.uid);
  }

  const push = {};
  const pushed = {};
  for (const t of SYNC_TABLES) { push[t] = []; pushed[t] = new Set(); }
  for (const table of SYNC_TABLES) {
    for (const uid of dirtyBy[table]) {
      const row = get(`SELECT * FROM ${table} WHERE uid=?`, uid);
      if (!row) { run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', table, uid); continue; }
      const obj = pickCols(table, row);
      for (const [col, uidKey, refTable] of REF_UIDS[table] || []) {
        const refId = row[col];
        obj[uidKey] = refId ? (((get(`SELECT uid FROM ${refTable} WHERE id=?`, refId) || {}).uid) || null) : null;
      }
      if (table === 'payments') {
        obj.allocs = all(`SELECT r.uid AS receivable_uid, pa.amount FROM payment_allocs pa
          LEFT JOIN receivables r ON r.id=pa.receivable_id WHERE pa.payment_id=?`, row.id)
          .map((a) => ({ receivable_uid: a.receivable_uid || null, amount: Number(a.amount) || 0 }));
      }
      push[table].push(obj);
      pushed[table].add(uid);
    }
  }

  const url = base + '/api/offline/sync';
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-client-key': key },
    body: JSON.stringify({ since: cfg.since || '', changes: push }),
    signal: AbortSignal.timeout(90000),
  });
  let j;
  try { j = await res.json(); } catch { throw new Error(`服务器返回无法解析（HTTP ${res.status}）`); }
  if (!res.ok || !j.ok) throw new Error((j && j.error) || `服务器返回 HTTP ${res.status}`);
  const data = j.data || {};

  const touched = {};
  for (const t of SYNC_TABLES) touched[t] = new Set();
  for (const t of SYNC_TABLES) for (const u of pushed[t]) touched[t].add(u);
  const failed = Array.isArray(data.failed) ? data.failed.slice() : [];
  const failedSet = new Set(failed.map((f) => `${f.tbl}|${f.uid}`));
  /* 文件内容下载失败的要留脏标记，下一轮继续重试（其余同步过程中内部改写的脏标记都清掉） */
  const keepDirty = new Set();
  let pulled = 0;

  const APPLY_ORDER = ['customers', 'products', 'documents', 'files', 'cost_sheets', 'receivables', 'payments', 'stamps', 'stamp_docs', 'document_files', 'customer_files'];
  const REMAP_ORDER = ['customers', 'documents', 'files', 'products', 'receivables', 'payments', 'stamps', 'cost_sheets', 'stamp_docs', 'document_files', 'customer_files'];

  tx(() => {
    /* 1. 合并：本地重复行并到服务器已有行上 */
    for (const table of SYNC_TABLES) {
      for (const [localUid, serverUid] of Object.entries((data.merged && data.merged[table]) || {})) {
        if (!localUid || !serverUid || localUid === serverUid) continue;
        const keep = get(`SELECT id FROM ${table} WHERE uid=?`, serverUid);
        const dup = get(`SELECT id FROM ${table} WHERE uid=?`, localUid);
        if (!keep || !dup || keep.id === dup.id) continue;
        mergeRefs(table, keep.id, dup.id);
        run(`DELETE FROM ${table} WHERE id=?`, dup.id);
        run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', table, localUid);
      }
    }
    /* 2. 按 uid 把本地临时 id 换成服务器 id（单号），各表外键一起改 */
    for (const table of REMAP_ORDER) {
      for (const [uid, newId] of Object.entries((data.idmap && data.idmap[table]) || {})) {
        remapLocalId(table, uid, Number(newId));
      }
    }
    /* 3. 改号 */
    for (const [uid, ch] of Object.entries(data.renumbered || {})) {
      const row = get('SELECT id, doc_no, payload FROM documents WHERE uid=?', uid);
      if (!row || !ch || !ch.to) continue;
      run('UPDATE documents SET doc_no=?, payload=? WHERE id=?', ch.to, renumberPayload(row.payload, ch.from, ch.to), row.id);
      touched.documents.add(uid);
    }
    /* 4. 写入服务器返回的行（按依赖顺序：客户/货品/单据/附件在前，财务与关联表在后） */
    for (const table of APPLY_ORDER) {
      for (const r of (data.changes && data.changes[table]) || []) {
        try {
          upsertServerRow(table, r);
          if (r && r.uid) { touched[table].add(r.uid); pulled++; }
        } catch (e) {
          /* 某一行写不进去不影响其它行，记录下来 */
          failed.push({ tbl: table, uid: r && r.uid, reason: '本地写入失败：' + e.message });
        }
      }
    }
    /* 5. 用户列表：主站 → 本机单向。只更新展示 / 角色字段，密码不动；
          主站新加的人在本机是「不可登录」状态（离线客户端固定用生成时那个账号） */
    for (const u of arr(data.users)) {
      if (!u || !u.id) continue;
      const local = get('SELECT id, username, name, role, phone, active FROM users WHERE id=?', u.id);
      if (local) {
        if (local.username !== u.username || local.name !== (u.name || '') || local.role !== u.role
          || (local.phone || '') !== (u.phone || '') || Number(local.active) !== Number(u.active)) {
          try {
            run('UPDATE users SET username=?, name=?, role=?, phone=?, active=?, updated_at=? WHERE id=?',
              u.username, u.name || '', u.role, u.phone || '', Number(u.active) ? 1 : 0, u.updated_at || nowISO(), u.id);
          } catch { /* 用户名跟本机某账号撞了：跳过 */ }
        }
      } else if (!get('SELECT id FROM users WHERE username=?', u.username)) {
        try {
          run(`INSERT INTO users (id,username,name,password,role,phone,active,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)`,
            u.id, u.username, u.name || u.username, '!offline-synced', u.role, u.phone || '', Number(u.active) ? 1 : 0,
            u.updated_at || nowISO(), u.updated_at || nowISO());
        } catch { /* 主站用户和本机冲突：跳过 */ }
      }
    }
  });

  /* ---------- 附件文件内容：先补传本机新上传的，再下载本机还没有的 ---------- */
  let blobUp = 0;
  let blobDown = 0;
  for (const uid of arr(data.needBlobs)) {
    const row = get('SELECT * FROM files WHERE uid=?', uid);
    if (!row) continue;
    if (row.deleted_at) { run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', 'files', uid); continue; }
    const full = row.stored ? path.join(FILES_DIR, row.stored) : '';
    let buf = null;
    try { buf = full ? fs.readFileSync(full) : null; } catch { buf = null; }
    if (!buf) {
      failed.push({ tbl: 'files', uid, reason: '本机找不到文件内容' });
      failedSet.add(`files|${uid}`);
      continue;
    }
    try {
      const r = await fetch(`${base}/api/offline/blob?uid=${encodeURIComponent(uid)}`, {
        method: 'POST',
        headers: { 'Content-Type': row.mime || 'application/octet-stream', 'x-client-key': key },
        body: buf,
        signal: AbortSignal.timeout(180000),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      blobUp++;
    } catch (e) {
      failed.push({ tbl: 'files', uid, reason: '文件内容上传失败：' + (e && e.message ? e.message : e) });
      failedSet.add(`files|${uid}`);
    }
  }
  for (const r of arr(data.changes && data.changes.files)) {
    if (!r || !r.uid || r.deleted_at) continue;
    const local = get('SELECT * FROM files WHERE uid=?', r.uid);
    if (!local) continue;
    if (localBlobOk(local)) continue;
    try {
      const res2 = await fetch(`${base}/api/offline/blob?uid=${encodeURIComponent(r.uid)}`, {
        headers: { 'x-client-key': key },
        signal: AbortSignal.timeout(180000),
      });
      if (!res2.ok) throw new Error('HTTP ' + res2.status);
      const buf = Buffer.from(await res2.arrayBuffer());
      const full = path.join(FILES_DIR, local.stored || '');
      if (!local.stored) throw new Error('本地没有存储路径');
      fs.mkdirSync(path.dirname(full), { recursive: true });
      fs.writeFileSync(full, buf);
      blobDown++;
    } catch (e) {
      failed.push({ tbl: 'files', uid: r.uid, reason: '文件内容下载失败：' + (e && e.message ? e.message : e) });
      /* 标脏让下一轮同步把这条文件再带回来（服务器时间相等会原样返回），继续重试下载 */
      run('INSERT OR IGNORE INTO sync_dirty(tbl,uid) VALUES (?,?)', 'files', r.uid);
      keepDirty.add(`files|${r.uid}`);
    }
  }

  /* ---------- 清理脏标记：推送成功 / 拉取落地 / 同步过程中内部改写（改 id、改外键、写拉取行）的都清掉；
       推失败的、文件内容没传上去 / 没下载下来的留在 sync_dirty 等下一轮 ---------- */
  for (const d of all('SELECT tbl, uid FROM sync_dirty')) {
    const k = `${d.tbl}|${d.uid}`;
    if (keepDirty.has(k)) continue;
    const exists = SYNC_TABLES.includes(d.tbl) && get(`SELECT id FROM ${d.tbl} WHERE uid=?`, d.uid);
    if (!exists || !preDirty.has(k)) {
      run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', d.tbl, d.uid);
      continue;
    }
    if (failedSet.has(k)) continue;
    run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', d.tbl, d.uid);
  }

  const pending = {};
  let pendingTotal = 0;
  for (const t of SYNC_TABLES) {
    const c = get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', t)?.c || 0;
    pending[t] = c;
    pendingTotal += c;
  }
  const pushedCount = {};
  for (const t of SYNC_TABLES) pushedCount[t] = push[t].length;

  return {
    now: data.now || nowISO(),
    pushed: pushedCount,
    pulled,
    applied: data.applied || 0,
    skipped: data.skipped || 0,
    failed,
    renumbered: data.renumbered || {},
    overwritten: arr(data.overwritten),
    blobs: { up: blobUp, down: blobDown },
    pending,
    pending_total: pendingTotal,
  };
}

/* ---------------- 本地离线状态（给离线客户端的网页显示状态条用） ---------------- */
/* 快速探测同步服务器是否在线，顺手取服务器版本号（用来提示客户端该重新生成升级了） */
export async function probeServer(cfg, timeoutMs = 1200) {
  if (!cfg || !cfg.server_url) return { reachable: false, server_version: '' };
  try {
    /* 公开接口（无需登录），老服务器没有 version 字段也不影响在线判断 */
    const r = await fetch(String(cfg.server_url).replace(/\/+$/, '') + '/api/public/bootstrap', { signal: AbortSignal.timeout(timeoutMs) });
    if (r.status >= 500) return { reachable: false, server_version: '' };
    let server_version = '';
    try {
      const j = await r.json();
      /* 兼容两种返回形态：{ok,data:{version}} 信封 / 裸 {version} */
      const ver = j && ((j.data && j.data.version) || j.version);
      if (typeof ver === 'string') server_version = ver;
    } catch { /* 老服务器没有版本字段也不影响在线判断 */ }
    return { reachable: true, server_version };
  } catch {
    return { reachable: false, server_version: '' };
  }
}

export async function offlineStatus(cfg) {
  const pending = {};
  let pendingTotal = 0;
  for (const t of SYNC_TABLES) {
    const c = get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', t)?.c || 0;
    pending[t] = c;
    pendingTotal += c;
  }
  const probe = await probeServer(cfg, 3500);
  return {
    offline: true,
    version: (cfg && cfg.version) || '',
    server_version: probe.server_version,
    server_url: (cfg && cfg.server_url) || '',
    user_id: (cfg && cfg.user_id) || null,
    user_name: (cfg && cfg.user_name) || '',
    username: (cfg && cfg.username) || '',
    role: (cfg && cfg.role) || '',
    last_sync: (cfg && cfg.last_sync) || null,
    last_result: (cfg && cfg.last_result) || null,
    since: (cfg && cfg.since) || '',
    pending,
    pending_total: pendingTotal,
    reachable: probe.reachable,
    data_dir: DATA_DIR,
  };
}