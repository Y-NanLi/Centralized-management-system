/* 离线客户端 ↔ 主站 双向同步（只覆盖 单据 / 客户 / 货品 三张表）。
   规则：
   - 每行有全局唯一 uid（16 字节随机 hex），两边按 uid 认人，不按自增 id。
   - 冲突按 updated_at 新的赢（LWW），时间相同则保留服务器现有值。
   - 离线客户端本机新建的行 id 从 10 亿起；推上服务器后由服务器返回 idmap，
     客户端把本地临时 id 改成服务器 id，并把单据里引用的 customer_id / parent_id / root_id 一起改掉。
   - 服务器上客户 (created_by,name)、货品 (name,spec) 有唯一索引，撞了就并到已有行，
     通过 merged 告诉客户端把本地重复行并掉。
   - 文档编号撞号时服务器换一个新号，通过 renumbered 告诉客户端改本地 doc_no 与 payload.no。 */
import { all, get, run, tx } from '../db.js';
import { DATA_DIR } from '../config.js';
import { nextAvailableNoFrom } from '../service.js';
import { nowISO, str } from '../util.js';

export const SYNC_TABLES = ['customers', 'products', 'documents'];

export const SYNC_COLS = {
  customers: ['uid', 'name', 'short_name', 'addr', 'contact', 'phone', 'fax', 'tax_no', 'bank_name', 'bank_account', 'note', 'created_by', 'created_at', 'updated_at'],
  products: ['uid', 'name', 'spec', 'unit', 'price', 'cost', 'note', 'owner_id', 'created_at', 'updated_at'],
  documents: ['uid', 'doc_no', 'type', 'status', 'company_id', 'customer_id', 'owner_id', 'doc_date', 'amount', 'tax_rate', 'title', 'remark', 'payload', 'parent_id', 'root_id', 'warehouse_status', 'warehouse_at', 'warehouse_by', 'warehouse_received_at', 'warehouse_received_by', 'deleted_at', 'deleted_by', 'purged_at', 'purged_by', 'created_at', 'updated_at'],
};

const UID_RE = /^[0-9a-f]{16,64}$/;
const cleanUid = (v) => { const s = str(v, 64).toLowerCase(); return UID_RE.test(s) ? s : ''; };
const arr = (v) => (Array.isArray(v) ? v : []);

function pickCols(table, row) {
  const out = {};
  for (const c of SYNC_COLS[table]) out[c] = row[c] === undefined ? null : row[c];
  return out;
}

function insertRow(table, obj, withId) {
  const cols = SYNC_COLS[table].slice();
  const vals = cols.map((c) => (obj[c] === undefined ? null : obj[c]));
  if (withId) { cols.unshift('id'); vals.unshift(obj.id); }
  return run(`INSERT INTO ${table} (${cols.join(',')}) VALUES (${cols.map(() => '?').join(',')})`, ...vals).lastId;
}

function updateRow(table, id, obj, skip = []) {
  const cols = SYNC_COLS[table].filter((c) => c !== 'uid' && !skip.includes(c));
  const sets = cols.map((c) => `${c}=?`).join(',');
  run(`UPDATE ${table} SET ${sets} WHERE id=?`, ...cols.map((c) => (obj[c] === undefined ? null : obj[c])), id);
}

/* ---------------- 服务器端：应用客户端推上来的改动 ---------------- */
export function applyServerSync(body, user) {
  const since = str(body?.since, 40) || '';
  const changes = body?.changes || {};
  const now = nowISO();
  const idmap = { customers: {}, products: {}, documents: {} };
  const merged = { customers: {}, products: {} };
  const renumbered = {};
  const failed = [];
  const pushedUids = { customers: [], products: [], documents: [] };

  const maps = {
    customers: new Map(all('SELECT id, uid FROM customers').map((r) => [r.uid, r.id])),
    products: new Map(all('SELECT id, uid FROM products').map((r) => [r.uid, r.id])),
    documents: new Map(all('SELECT id, uid FROM documents').map((r) => [r.uid, r.id])),
  };
  const stats = { applied: 0, skipped: 0 };

  const validUser = (id) => { const n = Number(id); return Number.isFinite(n) && n > 0 && get('SELECT id FROM users WHERE id=?', n) ? n : null; };
  /* 管理员 / 仓库：全量同步；业务员（以及其它角色）：只能动、也只能拉自己名下的行 */
  const ownOnly = !['admin', 'warehouse'].includes(user.role);
  const isOwn = (table, row) => !ownOnly || Number(table === 'customers' ? row.created_by : row.owner_id) === Number(user.id);

  tx(() => {
    /* ---- 客户 ---- */
    for (const row of arr(changes.customers)) {
      const uid = cleanUid(row && row.uid);
      if (!uid) { failed.push({ tbl: 'customers', uid: String(row && row.uid || ''), reason: 'uid 不合法' }); continue; }
      try {
        const existing = get('SELECT * FROM customers WHERE uid=?', uid);
        if (existing) {
          if (!isOwn('customers', existing)) { failed.push({ tbl: 'customers', uid, reason: '无权修改他人的客户' }); continue; }
          idmap.customers[uid] = existing.id;
          pushedUids.customers.push(uid);
          if (String(row.updated_at || '') > String(existing.updated_at || '')) {
            const next = { ...existing, ...pickCols('customers', row), uid, id: existing.id };
            next.created_by = ownOnly ? user.id : (validUser(row.created_by) || existing.created_by);
            next.name = str(row.name, 200) || existing.name;
            /* 改名后不能撞到别人 */
            const clash = get('SELECT id FROM customers WHERE name=? AND created_by=? AND id<>?', next.name, next.created_by, existing.id);
            if (clash) next.name = existing.name;
            updateRow('customers', existing.id, next);
            stats.applied++;
          } else stats.skipped++;
          continue;
        }
        const createdBy = ownOnly ? user.id : (validUser(row.created_by) || user.id);
        const name = str(row.name, 200);
        if (!name) throw new Error('客户名称为空');
        const dup = get('SELECT * FROM customers WHERE name=? AND created_by=?', name, createdBy);
        if (dup) {
          idmap.customers[uid] = dup.id;
          merged.customers[uid] = dup.uid;
          pushedUids.customers.push(uid, dup.uid);
          if (String(row.updated_at || '') > String(dup.updated_at || '')) {
            const next = { ...pickCols('customers', row), uid: dup.uid, name: dup.name, created_by: dup.created_by };
            updateRow('customers', dup.id, next);
            stats.applied++;
          } else stats.skipped++;
          continue;
        }
        const next = pickCols('customers', row);
        next.uid = uid; next.name = name; next.created_by = createdBy;
        if (!next.created_at) next.created_at = now;
        if (!next.updated_at) next.updated_at = now;
        const newId = insertRow('customers', next, false);
        idmap.customers[uid] = newId;
        maps.customers.set(uid, newId);
        pushedUids.customers.push(uid);
        stats.applied++;
      } catch (e) {
        failed.push({ tbl: 'customers', uid, reason: e.message });
      }
    }

    /* ---- 货品 ---- */
    for (const row of arr(changes.products)) {
      const uid = cleanUid(row && row.uid);
      if (!uid) { failed.push({ tbl: 'products', uid: String(row && row.uid || ''), reason: 'uid 不合法' }); continue; }
      try {
        const existing = get('SELECT * FROM products WHERE uid=?', uid);
        if (existing) {
          if (!isOwn('products', existing)) { failed.push({ tbl: 'products', uid, reason: '无权修改他人的货品' }); continue; }
          idmap.products[uid] = existing.id;
          pushedUids.products.push(uid);
          if (String(row.updated_at || '') > String(existing.updated_at || '')) {
            const next = { ...existing, ...pickCols('products', row), uid, id: existing.id };
            next.name = str(row.name, 200) || existing.name;
            next.spec = str(row.spec, 200);
            const clash = get('SELECT id FROM products WHERE name=? AND spec=? AND id<>?', next.name, next.spec, existing.id);
            if (clash) { next.name = existing.name; next.spec = existing.spec; }
            next.owner_id = ownOnly ? user.id : (validUser(row.owner_id) || existing.owner_id);
            updateRow('products', existing.id, next);
            stats.applied++;
          } else stats.skipped++;
          continue;
        }
        const name = str(row.name, 200);
        const spec = str(row.spec, 200);
        if (!name) throw new Error('货品名称为空');
        const dup = get('SELECT * FROM products WHERE name=? AND spec=?', name, spec);
        if (dup) {
          idmap.products[uid] = dup.id;
          merged.products[uid] = dup.uid;
          pushedUids.products.push(uid, dup.uid);
          if (String(row.updated_at || '') > String(dup.updated_at || '')) {
            const next = { ...pickCols('products', row), uid: dup.uid, name: dup.name, spec: dup.spec };
            if (ownOnly) next.owner_id = user.id;
            updateRow('products', dup.id, next);
            stats.applied++;
          } else stats.skipped++;
          continue;
        }
        const next = pickCols('products', row);
        next.uid = uid; next.name = name; next.spec = spec;
        next.owner_id = ownOnly ? user.id : (validUser(row.owner_id) || user.id);
        if (!next.created_at) next.created_at = now;
        if (!next.updated_at) next.updated_at = now;
        const newId = insertRow('products', next, false);
        idmap.products[uid] = newId;
        maps.products.set(uid, newId);
        pushedUids.products.push(uid);
        stats.applied++;
      } catch (e) {
        failed.push({ tbl: 'products', uid, reason: e.message });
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
        const existing = get('SELECT * FROM documents WHERE uid=?', uid);
        if (existing) {
          if (!isOwn('documents', existing)) { failed.push({ tbl: 'documents', uid, reason: '无权修改他人的单据' }); continue; }
          idmap.documents[uid] = existing.id;
          pushedUids.documents.push(uid);
          if (String(row.updated_at || '') > String(existing.updated_at || '')) {
            const next = { ...existing, ...pickCols('documents', row), uid, id: existing.id };
            next.owner_id = ownOnly ? user.id : (validUser(row.owner_id) || existing.owner_id);
            next.company_id = Number.isFinite(Number(row.company_id)) && row.company_id != null ? Number(row.company_id) : existing.company_id;
            const cu = cleanUid(row.customer_uid);
            if (cu && maps.customers.has(cu)) next.customer_id = maps.customers.get(cu);
            else if (row.customer_id != null && get('SELECT id FROM customers WHERE id=?', Number(row.customer_id))) next.customer_id = Number(row.customer_id);
            /* 编号撞上别人就换号 */
            let docNo = str(row.doc_no, 60) || existing.doc_no;
            if (docNo !== existing.doc_no) {
              const fixed = fixDocNo(docNo, next.company_id, existing.id);
              if (fixed !== docNo) {
                renumbered[uid] = { from: docNo, to: fixed };
                next.payload = renumberPayload(next.payload, docNo, fixed);
              }
              next.doc_no = fixed;
            }
            updateRow('documents', existing.id, next, ['parent_id', 'root_id']);
            stats.applied++;
          } else stats.skipped++;
          continue;
        }
        const next = pickCols('documents', row);
        next.uid = uid;
        next.owner_id = ownOnly ? user.id : (validUser(row.owner_id) || user.id);
        next.company_id = Number.isFinite(Number(row.company_id)) && row.company_id != null ? Number(row.company_id) : null;
        const cu = cleanUid(row.customer_uid);
        next.customer_id = cu && maps.customers.has(cu) ? maps.customers.get(cu) : (row.customer_id != null && get('SELECT id FROM customers WHERE id=?', Number(row.customer_id)) ? Number(row.customer_id) : null);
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
        pendingRefs.push({ id: newId, row, selfUid: uid });
        stats.applied++;
      } catch (e) {
        failed.push({ tbl: 'documents', uid, reason: e.message });
      }
    }
    for (const p of pendingRefs) {
      const pu = cleanUid(p.row.parent_uid);
      const ru = cleanUid(p.row.root_uid);
      const parentId = pu ? maps.documents.get(pu) || null : null;
      let rootId = ru ? maps.documents.get(ru) || null : null;
      if (!rootId) rootId = p.id;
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
    if (ownOnly) {
      const col = table === 'customers' ? 'created_by' : 'owner_id';
      return all(`SELECT ${selectCols(table)} FROM ${table} WHERE updated_at > ? AND ${col} = ? ORDER BY updated_at`, since, user.id);
    }
    return all(`SELECT ${selectCols(table)} FROM ${table} WHERE updated_at > ? ORDER BY updated_at`, since);
  };
  const mergeRows = (a, b) => {
    const m = new Map();
    for (const r of a) m.set(r.uid, r);
    for (const r of b) m.set(r.uid, r);
    return [...m.values()];
  };

  const outChanges = {
    customers: mergeRows(sinceRows('customers'), pushedRows('customers', pushedUids.customers)),
    products: mergeRows(sinceRows('products'), pushedRows('products', pushedUids.products)),
    documents: mergeRows(sinceRows('documents'), pushedRows('documents', pushedUids.documents)),
  };

  return { now, idmap, merged, renumbered, changes: outChanges, applied: stats.applied, skipped: stats.skipped, failed };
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
  if (table === 'customers') {
    run('UPDATE documents SET customer_id=? WHERE customer_id=?', newId, oldId);
  } else if (table === 'documents') {
    run('UPDATE documents SET parent_id=? WHERE parent_id=?', newId, oldId);
    run('UPDATE documents SET root_id=? WHERE root_id=?', newId, oldId);
  } else if (table === 'products') {
    /* 没有表引用 products.id */
  }
}

function upsertServerRow(table, r) {
  if (!r || !r.uid) return;
  const local = get(`SELECT id FROM ${table} WHERE uid=?`, r.uid);
  if (local) {
    updateRow(table, local.id, r);
  } else {
    /* 服务器分配的 id 如果被本地别的行占了（极少见），就地改成下一个可用 id 仍不可行 —— 直接跳过，等下一轮 */
    if (get(`SELECT id FROM ${table} WHERE id=?`, r.id)) return;
    insertRow(table, r, true);
  }
}

/**
 * 客户端执行一次同步：把本地脏数据推给主站，再把主站的新数据拉回来。
 * @param {{server_url:string, client_key:string, since?:string}} cfg
 */
export async function runClientSync(cfg) {
  if (!cfg || !cfg.server_url) throw new Error('客户端配置缺少服务器地址');
  const dirty = all('SELECT tbl, uid FROM sync_dirty');
  const dirtyBy = { customers: new Set(), products: new Set(), documents: new Set() };
  for (const d of dirty) {
    if (!dirtyBy[d.tbl]) continue;
    if (!d.uid) { run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', d.tbl, d.uid); continue; }
    dirtyBy[d.tbl].add(d.uid);
  }

  const push = { customers: [], products: [], documents: [] };
  const pushed = { customers: new Set(), products: new Set(), documents: new Set() };
  for (const table of SYNC_TABLES) {
    for (const uid of dirtyBy[table]) {
      const row = get(`SELECT * FROM ${table} WHERE uid=?`, uid);
      if (!row) { run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', table, uid); continue; }
      const obj = pickCols(table, row);
      if (table === 'documents') {
        obj.customer_uid = row.customer_id ? (get('SELECT uid FROM customers WHERE id=?', row.customer_id) || {}).uid || null : null;
        obj.parent_uid = row.parent_id ? (get('SELECT uid FROM documents WHERE id=?', row.parent_id) || {}).uid || null : null;
        obj.root_uid = row.root_id ? (get('SELECT uid FROM documents WHERE id=?', row.root_id) || {}).uid || null : null;
      }
      push[table].push(obj);
      pushed[table].add(uid);
    }
  }

  const url = String(cfg.server_url).replace(/\/+$/, '') + '/api/offline/sync';
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-client-key': cfg.client_key || '' },
    body: JSON.stringify({ since: cfg.since || '', changes: push }),
    signal: AbortSignal.timeout(60000),
  });
  let j;
  try { j = await res.json(); } catch { throw new Error(`服务器返回无法解析（HTTP ${res.status}）`); }
  if (!res.ok || !j.ok) throw new Error((j && j.error) || `服务器返回 HTTP ${res.status}`);
  const data = j.data || {};

  const touched = { customers: new Set(), products: new Set(), documents: new Set() };
  for (const t of SYNC_TABLES) for (const u of pushed[t]) touched[t].add(u);
  const failedSet = new Set((data.failed || []).map((f) => `${f.tbl}|${f.uid}`));
  let pulled = 0;

  tx(() => {
    /* 1. 合并：本地重复行并到服务器已有行上 */
    for (const table of ['customers', 'products']) {
      for (const [localUid, serverUid] of Object.entries((data.merged && data.merged[table]) || {})) {
        if (!localUid || !serverUid) continue;
        const keep = get(`SELECT id FROM ${table} WHERE uid=?`, serverUid);
        const dup = get(`SELECT id FROM ${table} WHERE uid=?`, localUid);
        if (keep && dup && keep.id !== dup.id) {
          if (table === 'customers') run('UPDATE documents SET customer_id=? WHERE customer_id=?', keep.id, dup.id);
          run(`DELETE FROM ${table} WHERE id=?`, dup.id);
        } else if (keep && dup && keep.id === dup.id) {
          /* 理论上不会出现，防御一下 */
        }
      }
    }
    /* 2. 按 uid 把本地临时 id 换成服务器 id（单号） */
    for (const [uid, newId] of Object.entries((data.idmap && data.idmap.customers) || {})) remapLocalId('customers', uid, Number(newId));
    for (const [uid, newId] of Object.entries((data.idmap && data.idmap.documents) || {})) remapLocalId('documents', uid, Number(newId));
    /* 3. 改号 */
    for (const [uid, ch] of Object.entries(data.renumbered || {})) {
      const row = get('SELECT id, doc_no, payload FROM documents WHERE uid=?', uid);
      if (!row || !ch || !ch.to) continue;
      run('UPDATE documents SET doc_no=?, payload=? WHERE id=?', ch.to, renumberPayload(row.payload, ch.from, ch.to), row.id);
      touched.documents.add(uid);
    }
    /* 4. 写入服务器返回的行（先客户/货品，再单据，保证引用的 id 已经就位） */
    for (const table of SYNC_TABLES) {
      for (const r of (data.changes && data.changes[table]) || []) {
        try {
          upsertServerRow(table, r);
          if (r && r.uid) { touched[table].add(r.uid); pulled++; }
        } catch (e) {
          /* 某一行写不进去不影响其它行，记录下来 */
          (data.failed = data.failed || []).push({ tbl: table, uid: r && r.uid, reason: '本地写入失败：' + e.message });
        }
      }
    }
    /* 5. 清掉已推/已拉行的脏标记（服务器拒收的保留，下次重试） */
    for (const table of SYNC_TABLES) {
      for (const uid of touched[table]) {
        if (failedSet.has(`${table}|${uid}`)) continue;
        run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', table, uid);
      }
    }
    /* 合并掉的本地 uid 也清掉 */
    for (const table of ['customers', 'products']) {
      for (const localUid of Object.keys((data.merged && data.merged[table]) || {})) {
        run('DELETE FROM sync_dirty WHERE tbl=? AND uid=?', table, localUid);
      }
    }
  });

  const pending = {
    customers: get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', 'customers').c,
    products: get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', 'products').c,
    documents: get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', 'documents').c,
  };
  const failed = data.failed || [];
  return {
    now: data.now || nowISO(),
    pushed: { customers: push.customers.length, products: push.products.length, documents: push.documents.length },
    pulled,
    applied: data.applied || 0,
    skipped: data.skipped || 0,
    failed,
    renumbered: data.renumbered || {},
    pending,
    pending_total: pending.customers + pending.products + pending.documents,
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
  const pending = {
    customers: get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', 'customers')?.c || 0,
    products: get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', 'products')?.c || 0,
    documents: get('SELECT COUNT(*) AS c FROM sync_dirty WHERE tbl=?', 'documents')?.c || 0,
  };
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
    pending_total: pending.customers + pending.products + pending.documents,
    reachable: probe.reachable,
    data_dir: DATA_DIR,
  };
}