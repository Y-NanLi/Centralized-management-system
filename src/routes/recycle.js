import { all, get, run } from '../db.js';
import { bad, forbidden, notFound } from '../util.js';
import { audit } from '../auth.js';
import { assertOwner, isAdmin, requestedOwner } from '../scope.js';
import {
  daysLeft, destroyDocument, destroyFile, purgeDocumentToVault, purgeFileToVault,
  purgeRecycleBin, RECYCLE_DAYS, restoreFromVault, VAULT_DAYS, vaultDaysLeft,
} from '../recycle.js';

/* 单条操作抽成函数：单条接口和批量接口共用同一套权限与状态校验 */
function doRestoreDoc(user, id) {
  const d = get('SELECT * FROM documents WHERE id=? AND deleted_at IS NOT NULL', id);
  if (!d) throw notFound('回收站里没有这张单据');
  assertOwner(user, d);
  if (d.purged_at) throw notFound('回收站里没有这张单据');
  run('UPDATE documents SET deleted_at=NULL, deleted_by=NULL, updated_at=? WHERE id=?', new Date().toISOString(), id);
  return d;
}

function doRestoreFile(user, id) {
  const f = get('SELECT * FROM files WHERE id=? AND deleted_at IS NOT NULL', id);
  if (!f) throw notFound('回收站里没有这个文件');
  assertOwner(user, f);
  if (f.purged_at) throw notFound('回收站里没有这个文件');
  run('UPDATE files SET deleted_at=NULL, deleted_by=NULL, updated_at=? WHERE id=?', new Date().toISOString(), id);
  return f;
}

function doPurgeDoc(user, id) {
  const d = get('SELECT * FROM documents WHERE id=? AND deleted_at IS NOT NULL', id);
  if (!d) throw notFound('回收站里没有这张单据');
  assertOwner(user, d);
  if (!d.purged_at) purgeDocumentToVault(id, user.id);
  return d;
}

function doPurgeFile(user, id) {
  const f = get('SELECT * FROM files WHERE id=? AND deleted_at IS NOT NULL', id);
  if (!f) throw notFound('回收站里没有这个文件');
  assertOwner(user, f);
  if (!f.purged_at) purgeFileToVault(id, user.id);
  return f;
}

function pickIds(v, max = 500) {
  const arr = Array.isArray(v) ? v : [];
  const out = [];
  for (const x of arr) {
    const n = Number(x);
    if (Number.isInteger(n) && n > 0 && !out.includes(n)) out.push(n);
    if (out.length >= max) break;
  }
  return out;
}

/* 批量：逐条执行，成功计数、失败带回名称与原因，避免一条坏数据挡住整批 */
function bulk(ctx, each, label, nameOf) {
  const ids = pickIds(ctx.body && ctx.body.ids);
  if (!ids.length) throw bad(`没有选择${label}`);
  let done = 0;
  const failed = [];
  for (const id of ids) {
    try {
      each(id);
      done++;
    } catch (e) {
      let name = '';
      if (nameOf) {
        try { name = nameOf(id) || ''; } catch { name = ''; }
      }
      failed.push({ id, name, reason: e && e.message ? e.message : '操作失败' });
    }
  }
  return { total: ids.length, done, failed };
}

/* 失败清单里给用户看的是单号 / 文件名，不是内部 id */
const docName = (id) => (get('SELECT doc_no FROM documents WHERE id=?', id) || {}).doc_no || `单据 #${id}`;
const fileName = (id) => (get('SELECT name FROM files WHERE id=?', id) || {}).name || `文件 #${id}`;

export function register(router) {
  router.get('/api/recycle', (ctx) => {
    purgeRecycleBin();
    const owner = requestedOwner(ctx.user, ctx.query);
    const ownerSql = owner ? ' AND owner_id=?' : '';
    const ownerParams = owner ? [owner] : [];
    const docSelect = `SELECT d.id,d.doc_no,d.type,d.status,d.doc_date,d.amount,d.title,d.owner_id,
        d.warehouse_status,d.deleted_at,d.deleted_by,d.purged_at,c.name AS customer_name,
        u.name AS owner_name,u.username AS owner_username
      FROM documents d LEFT JOIN customers c ON c.id=d.customer_id LEFT JOIN users u ON u.id=d.owner_id
      WHERE d.deleted_at IS NOT NULL`;
    const fileSelect = `SELECT f.id,f.name,f.mime,f.size,f.category,f.owner_id,f.deleted_at,f.deleted_by,f.purged_at,
        u.name AS owner_name,u.username AS owner_username
      FROM files f LEFT JOIN users u ON u.id=f.owner_id
      WHERE f.deleted_at IS NOT NULL`;
    const decorate = (row) => ({ ...row, days_left: daysLeft(row.deleted_at) });
    const decorateVault = (row) => ({ ...row, days_left: vaultDaysLeft(row.purged_at) });

    const docs = all(`${docSelect} AND d.purged_at IS NULL${ownerSql.replace('owner_id', 'd.owner_id')}
      ORDER BY d.deleted_at DESC LIMIT 500`, ...ownerParams);
    const files = all(`${fileSelect} AND f.purged_at IS NULL${ownerSql.replace('owner_id', 'f.owner_id')}
      ORDER BY f.deleted_at DESC LIMIT 500`, ...ownerParams);

    /* 保管区只给管理员看：这里是「已经点过永久删除」的东西，再留 30 天才真删 */
    let vaultDocs = [];
    let vaultFiles = [];
    if (isAdmin(ctx.user)) {
      vaultDocs = all(`${docSelect} AND d.purged_at IS NOT NULL${ownerSql.replace('owner_id', 'd.owner_id')}
        ORDER BY d.purged_at DESC LIMIT 500`, ...ownerParams).map(decorateVault);
      vaultFiles = all(`${fileSelect} AND f.purged_at IS NOT NULL${ownerSql.replace('owner_id', 'f.owner_id')}
        ORDER BY f.purged_at DESC LIMIT 500`, ...ownerParams).map(decorateVault);
    }

    const base = {
      retention_days: RECYCLE_DAYS,
      documents: docs.map(decorate),
      files: files.map(decorate),
      can_filter_owner: isAdmin(ctx.user),
    };
    /* 保管区只对管理员存在，其他人的返回里干脆不带这些字段 */
    if (!isAdmin(ctx.user)) return base;
    return { ...base, vault_days: VAULT_DAYS, vault_documents: vaultDocs, vault_files: vaultFiles };
  });

  /* 回收站单据只读查看：永久删除前核对客户、明细、金额、备注和附件 */
  router.get('/api/recycle/documents/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const d = get(`SELECT d.*, c.name AS customer_name, co.code AS company_code, co.name AS company_name,
        u.name AS owner_name, u.username AS owner_username,
        du.name AS deleted_by_name, du.username AS deleted_by_username,
        pu.name AS purged_by_name
      FROM documents d
      LEFT JOIN customers c ON c.id=d.customer_id
      LEFT JOIN companies co ON co.id=d.company_id
      LEFT JOIN users u ON u.id=d.owner_id
      LEFT JOIN users du ON du.id=d.deleted_by
      LEFT JOIN users pu ON pu.id=d.purged_by
      WHERE d.id=? AND d.deleted_at IS NOT NULL`, id);
    if (!d) throw notFound('回收站里没有这张单据');
    assertOwner(ctx.user, d);
    if (d.purged_at && !isAdmin(ctx.user)) throw notFound('回收站里没有这张单据');
    let payload = {};
    try { payload = JSON.parse(d.payload || '{}'); } catch { payload = {}; }
    delete d.payload;
    const files = all(`SELECT f.id,f.name,f.mime,f.size,f.category,df.created_at
      FROM document_files df JOIN files f ON f.id=df.file_id
      WHERE df.document_id=? AND df.deleted_at IS NULL AND f.deleted_at IS NULL ORDER BY df.id DESC`, id);
    const parent = d.parent_id ? get(`SELECT id,doc_no,type,status FROM documents
      WHERE id=? AND deleted_at IS NULL`, d.parent_id) : null;
    return {
      ...d, payload, files, parent,
      days_left: d.purged_at ? vaultDaysLeft(d.purged_at) : daysLeft(d.deleted_at),
      in_vault: !!d.purged_at,
    };
  });

  router.post('/api/recycle/documents/:id/restore', (ctx) => {
    const id = Number(ctx.params.id);
    const d = doRestoreDoc(ctx.user, id);
    audit(ctx.user.id, 'recycle.restore', d.doc_no, '单据恢复到单据中心', ctx.req.socket.remoteAddress);
    return { ok: true };
  });

  /* 批量恢复单据 */
  router.post('/api/recycle/documents/batch-restore', (ctx) => bulk(ctx, (id) => {
    const d = doRestoreDoc(ctx.user, id);
    audit(ctx.user.id, 'recycle.restore', d.doc_no, '单据批量恢复', ctx.req.socket.remoteAddress);
  }, '单据', docName));

  /* 批量移出回收站（转保管区） */
  router.post('/api/recycle/documents/batch-purge', (ctx) => {
    const r = bulk(ctx, (id) => {
      const d = doPurgeDoc(ctx.user, id);
      audit(ctx.user.id, 'recycle.purge', d.doc_no, '单据批量永久删除，转入保管区', ctx.req.socket.remoteAddress);
    }, '单据', docName);
    return isAdmin(ctx.user) ? { ...r, vault_days: VAULT_DAYS } : r;
  });

  router.post('/api/recycle/files/:id/restore', (ctx) => {
    const id = Number(ctx.params.id);
    const f = doRestoreFile(ctx.user, id);
    audit(ctx.user.id, 'recycle.restore', f.name, '文件恢复到文件库', ctx.req.socket.remoteAddress);
    return { ok: true };
  });

  router.post('/api/recycle/files/batch-restore', (ctx) => bulk(ctx, (id) => {
    const f = doRestoreFile(ctx.user, id);
    audit(ctx.user.id, 'recycle.restore', f.name, '文件批量恢复', ctx.req.socket.remoteAddress);
  }, '文件', fileName));

  router.post('/api/recycle/files/batch-purge', (ctx) => {
    const r = bulk(ctx, (id) => {
      const f = doPurgeFile(ctx.user, id);
      audit(ctx.user.id, 'recycle.purge', f.name, '文件批量永久删除，转入保管区', ctx.req.socket.remoteAddress);
    }, '文件', fileName);
    return isAdmin(ctx.user) ? { ...r, vault_days: VAULT_DAYS } : r;
  });

  /* 永久删除 = 转入管理员保管区，磁盘文件再留 VAULT_DAYS 天才真正删除 */
  router.del('/api/recycle/documents/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const d = doPurgeDoc(ctx.user, id);
    audit(ctx.user.id, 'recycle.purge', d.doc_no, '单据永久删除，转入保管区', ctx.req.socket.remoteAddress);
    /* 非管理员按“彻底删除”呈现，不回传保管天数 */
    return isAdmin(ctx.user) ? { ok: true, vault_days: VAULT_DAYS } : { ok: true };
  });

  router.del('/api/recycle/files/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const f = doPurgeFile(ctx.user, id);
    audit(ctx.user.id, 'recycle.purge', f.name, '文件永久删除，转入保管区', ctx.req.socket.remoteAddress);
    return isAdmin(ctx.user) ? { ok: true, vault_days: VAULT_DAYS } : { ok: true };
  });

  /* ---------- 管理员保管区 ---------- */
  router.post('/api/recycle/vault/documents/:id/restore', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    if (!restoreFromVault('document', Number(ctx.params.id))) throw notFound('保管区里没有这张单据');
    audit(ctx.user.id, 'recycle.vault.restore', String(ctx.params.id), '保管区单据恢复', ctx.req.socket.remoteAddress);
    return { ok: true };
  });

  router.post('/api/recycle/vault/files/:id/restore', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    if (!restoreFromVault('file', Number(ctx.params.id))) throw notFound('保管区里没有这个文件');
    audit(ctx.user.id, 'recycle.vault.restore', String(ctx.params.id), '保管区文件恢复', ctx.req.socket.remoteAddress);
    return { ok: true };
  });

  /* 保管区批量恢复 / 批量彻底删除 */
  router.post('/api/recycle/vault/documents/batch-restore', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    return bulk(ctx, (id) => {
      if (!restoreFromVault('document', id)) throw notFound('保管区里没有这张单据');
      audit(ctx.user.id, 'recycle.vault.restore', String(id), '保管区单据批量恢复', ctx.req.socket.remoteAddress);
    }, '单据', docName);
  });

  router.post('/api/recycle/vault/files/batch-restore', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    return bulk(ctx, (id) => {
      if (!restoreFromVault('file', id)) throw notFound('保管区里没有这个文件');
      audit(ctx.user.id, 'recycle.vault.restore', String(id), '保管区文件批量恢复', ctx.req.socket.remoteAddress);
    }, '文件', fileName);
  });

  router.post('/api/recycle/vault/documents/batch-destroy', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    return bulk(ctx, (id) => {
      const d = get('SELECT * FROM documents WHERE id=? AND purged_at IS NOT NULL', id);
      if (!d) throw notFound('保管区里没有这张单据');
      destroyDocument(d.id);
      audit(ctx.user.id, 'recycle.vault.destroy', d.doc_no, '保管区单据批量彻底删除', ctx.req.socket.remoteAddress);
    }, '单据', docName);
  });

  router.post('/api/recycle/vault/files/batch-destroy', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    return bulk(ctx, (id) => {
      const f = get('SELECT * FROM files WHERE id=? AND purged_at IS NOT NULL', id);
      if (!f) throw notFound('保管区里没有这个文件');
      destroyFile(f);
      audit(ctx.user.id, 'recycle.vault.destroy', f.name, '保管区文件批量彻底删除', ctx.req.socket.remoteAddress);
    }, '文件', fileName);
  });

  /* 立即彻底删除：跳过剩余保管期，直接清记录 + 删磁盘文件 */
  router.del('/api/recycle/vault/documents/:id', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    const d = get('SELECT * FROM documents WHERE id=? AND purged_at IS NOT NULL', Number(ctx.params.id));
    if (!d) throw notFound('保管区里没有这张单据');
    destroyDocument(d.id);
    audit(ctx.user.id, 'recycle.vault.destroy', d.doc_no, '保管区单据彻底删除', ctx.req.socket.remoteAddress);
    return { ok: true };
  });

  router.del('/api/recycle/vault/files/:id', (ctx) => {
    if (!isAdmin(ctx.user)) throw forbidden('只有管理员能操作保管区');
    const f = get('SELECT * FROM files WHERE id=? AND purged_at IS NOT NULL', Number(ctx.params.id));
    if (!f) throw notFound('保管区里没有这个文件');
    destroyFile(f);
    audit(ctx.user.id, 'recycle.vault.destroy', f.name, '保管区文件彻底删除', ctx.req.socket.remoteAddress);
    return { ok: true };
  });
}
