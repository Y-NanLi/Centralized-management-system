import fs from 'node:fs';
import { all, get, run } from '../db.js';
import { bad, notFound, str } from '../util.js';
import { saveUpload, absFile, fileById } from '../service.js';
import { assertOwner, isAdmin, isCompanyAsset, requestedOwner } from '../scope.js';
import { softDeleteFile } from '../recycle.js';
import { audit } from '../auth.js';

function sendFile(ctx, attachment) {
  const row = fileById(Number(ctx.params.id));
  if (!row) throw notFound('文件不存在');
  if (row.deleted_at) throw notFound('文件已删除');
  if (ctx.user.role === 'guest' && get('SELECT id FROM stamps WHERE file_id=? AND deleted_at IS NULL LIMIT 1', row.id)) {
    throw notFound('文件不存在');
  }
  if (!isAdmin(ctx.user) && !isCompanyAsset(row.id)) assertOwner(ctx.user, row);
  const full = absFile(row);
  if (!fs.existsSync(full)) throw notFound('文件已丢失');
  const name = encodeURIComponent(row.name);
  ctx.res.writeHead(200, {
    'Content-Type': row.mime || 'application/octet-stream',
    'Content-Length': row.size,
    'Content-Disposition': `${attachment ? 'attachment' : 'inline'}; filename*=UTF-8''${name}`,
    'Cache-Control': 'private, max-age=86400',
  });
  fs.createReadStream(full).pipe(ctx.res);
}

/* 删除单个文件的完整校验 + 入库，单条与批量共用同一套规则 */
function removeOne(user, id) {
  const row = get('SELECT * FROM files WHERE id=?', id);
  if (!row) throw notFound('文件不存在');
  if (row.deleted_at) throw notFound('文件已删除');
  if (!isAdmin(user) && !isCompanyAsset(id)) assertOwner(user, row);
  if (get('SELECT id FROM stamps WHERE file_id=? AND deleted_at IS NULL LIMIT 1', id)) {
    throw bad('该电子章在共享章库中使用，请到电子章页修改或删除');
  }
  const used = get('SELECT document_id FROM document_files WHERE file_id=? LIMIT 1', id)
    || get('SELECT customer_id FROM customer_files WHERE file_id=? LIMIT 1', id)
    || get('SELECT id FROM companies WHERE logo_file_id=? OR stamp_file_id=? LIMIT 1', id, id);
  if (used) throw bad('该文件已被单据、客户档案或公司主体引用，不能删除');
  /* 只被「合同盖章」列表引用的，连带把那些记录移出列表，避免列表里挂着已删文件 */
  const stampDocs = all('SELECT id FROM stamp_docs WHERE deleted_at IS NULL AND (file_id=? OR result_file_id=?)', id, id);
  if (stampDocs.length) {
    run('UPDATE stamp_docs SET deleted_at=?, deleted_by=?, updated_at=? WHERE deleted_at IS NULL AND (file_id=? OR result_file_id=?)',
      new Date().toISOString(), user.id, new Date().toISOString(), id, id);
  }
  softDeleteFile(id, user.id);
  return { row, stampdocs: stampDocs.length };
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

export function register(router) {
  router.post('/api/files', async (ctx) => {
    const form = await ctx.form();
    const files = (form || []).filter((p) => p.filename);
    if (!files.length) throw bad('没有收到文件');
    const category = str(ctx.query.get('category'), 30) || 'other';
    return files.map((f) => fileById(saveUpload(f, ctx.user.id, category)));
  });

  router.get('/api/files', (ctx) => {
    const q = String(ctx.query.get('q') || '').trim();
    const category = String(ctx.query.get('category') || '').trim();
    const owner = requestedOwner(ctx.user, ctx.query);
    const where = ['files.deleted_at IS NULL'];
    const params = [];
    if (owner) { where.push('files.owner_id=?'); params.push(owner); }
    if (q) { where.push('files.name LIKE ?'); params.push(`%${q}%`); }
    if (category) { where.push('files.category=?'); params.push(category); }

    const select = `SELECT files.id,files.name,files.mime,files.size,files.category,files.created_at,files.owner_id,
        u.name AS owner_name, u.username AS owner_username,
        (SELECT COUNT(*) FROM document_files df WHERE df.file_id=files.id) AS doc_count
      FROM files LEFT JOIN users u ON u.id=files.owner_id
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`;

    /* 不带 page 时保持老行为：直接给数组（开单附件联想等老调用方在用） */
    if (ctx.query.get('page') === null) {
      return all(`${select} ORDER BY files.id DESC LIMIT 500`, ...params);
    }

    /* 带 page 走分页：返回 { items, total, page, pages, page_size } */
    const pageSize = Math.min(200, Math.max(10, Number(ctx.query.get('page_size')) || 50));
    const total = Number(get(`SELECT COUNT(*) AS n FROM files ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`, ...params).n);
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(Math.max(1, Number(ctx.query.get('page')) || 1), pages);
    const items = all(`${select} ORDER BY files.id DESC LIMIT ? OFFSET ?`, ...params, pageSize, (page - 1) * pageSize);
    return { items, total, page, pages, page_size: pageSize };
  });

  router.get('/api/files/:id/raw', (ctx) => sendFile(ctx, false), { auth: true });
  router.get('/api/files/:id/download', (ctx) => sendFile(ctx, true), { auth: true });

  router.del('/api/files/:id', (ctx) => {
    const { row, stampdocs } = removeOne(ctx.user, Number(ctx.params.id));
    audit(ctx.user.id, 'file.delete', row.name, '移入回收站', ctx.req.socket.remoteAddress);
    return { ok: true, recycled: true, stampdocs };
  });

  /* 批量删除：逐个走同一套校验，能删的删，不能删的带回原因 */
  router.post('/api/files/batch-delete', (ctx) => {
    const ids = pickIds(ctx.body && ctx.body.ids);
    if (!ids.length) throw bad('没有选择文件');
    const done = [];
    const failed = [];
    for (const id of ids) {
      try {
        const { row, stampdocs } = removeOne(ctx.user, id);
        audit(ctx.user.id, 'file.delete', row.name, '批量移入回收站', ctx.req.socket.remoteAddress);
        done.push({ id, name: row.name, stampdocs });
      } catch (e) {
        failed.push({ id, reason: e && e.message ? e.message : '删除失败' });
      }
    }
    return { total: ids.length, done: done.length, failed };
  });
}
