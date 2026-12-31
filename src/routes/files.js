import fs from 'node:fs';
import { all, get, run } from '../db.js';
import { bad, notFound, str, extOf } from '../util.js';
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
  /* 被引用时不再只说「被引用了」，直接把是哪张单 / 哪个客户 / 哪个主体告诉他们 */
  const usedDoc = get(`SELECT d.doc_no, d.deleted_at FROM document_files df JOIN documents d ON d.id=df.document_id
      WHERE df.file_id=? ORDER BY (d.deleted_at IS NULL) DESC, d.id DESC LIMIT 1`, id);
  if (usedDoc) throw bad(`该文件是单据 ${usedDoc.doc_no} 的附件${usedDoc.deleted_at ? '（这张单在回收站里）' : ''}，不能删除；先到那张单里移除附件`);
  const usedCustomer = get(`SELECT c.name FROM customer_files cf JOIN customers c ON c.id=cf.customer_id
      WHERE cf.file_id=? LIMIT 1`, id);
  if (usedCustomer) throw bad(`该文件是客户「${usedCustomer.name}」的档案附件，不能删除；先到客户详情里移除`);
  const usedInvoice = get('SELECT id FROM receivable_invoices WHERE invoice_file_id=? LIMIT 1', id);
  if (usedInvoice) throw bad('该文件是应收回款的发票附件，不能直接删除；请到「应收回款」删除对应的开票记录');
  const usedCompany = get(`SELECT name, CASE WHEN logo_file_id=? THEN 'logo' ELSE 'stamp' END AS kind
      FROM companies WHERE logo_file_id=? OR stamp_file_id=? LIMIT 1`, id, id, id);
  if (usedCompany) throw bad(`该文件是公司主体「${usedCompany.name}」的${usedCompany.kind === 'logo' ? 'Logo' : '印章图'}，不能删除；先到系统设置里换掉`);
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
    if (q) {
      /* 搜文件时也能按关联单据找到：文件名、单据号、单据标题、客户名称都能命中 */
      where.push(`(files.name LIKE ? OR EXISTS (
        SELECT 1 FROM document_files df
        JOIN documents d ON d.id=df.document_id AND d.deleted_at IS NULL
        LEFT JOIN customers c ON c.id=d.customer_id
        WHERE df.file_id=files.id AND (d.doc_no LIKE ? OR d.title LIKE ? OR COALESCE(c.name,'') LIKE ?)))`);
      params.push(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`);
    }
    if (category) { where.push('files.category=?'); params.push(category); }

    const select = `SELECT files.id,files.name,files.mime,files.size,files.category,files.created_at,files.owner_id,
        u.name AS owner_name, u.username AS owner_username,
        (SELECT COUNT(*) FROM document_files df JOIN documents d ON d.id=df.document_id AND d.deleted_at IS NULL WHERE df.file_id=files.id) AS doc_count
      FROM files LEFT JOIN users u ON u.id=files.owner_id
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`;

    /* 给文件带上关联单据，前端可以直接显示并点进单据详情 */
    const withDocs = (rows) => {
      if (!rows.length) return rows;
      const ids = rows.map((r) => Number(r.id));
      const links = all(`SELECT df.file_id,d.id,d.doc_no,d.type,d.status,d.title,d.doc_date,
          COALESCE(c.name,'') AS customer_name
        FROM document_files df
        JOIN documents d ON d.id=df.document_id AND d.deleted_at IS NULL
        LEFT JOIN customers c ON c.id=d.customer_id
        WHERE df.file_id IN (${ids.map(() => '?').join(',')})
        ORDER BY d.doc_date DESC, d.id DESC`, ...ids);
      const map = new Map();
      for (const l of links) {
        const k = Number(l.file_id);
        if (!map.has(k)) map.set(k, []);
        const { file_id, ...doc } = l;
        map.get(k).push(doc);
      }
      return rows.map((r) => ({ ...r, docs: map.get(Number(r.id)) || [] }));
    };

    /* 不带 page 时保持老行为：直接给数组（开单附件联想等老调用方在用） */
    if (ctx.query.get('page') === null) {
      return withDocs(all(`${select} ORDER BY files.id DESC LIMIT 500`, ...params));
    }

    /* 带 page 走分页：返回 { items, total, page, pages, page_size } */
    const pageSize = Math.min(200, Math.max(10, Number(ctx.query.get('page_size')) || 50));
    const total = Number(get(`SELECT COUNT(*) AS n FROM files ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`, ...params).n);
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(Math.max(1, Number(ctx.query.get('page')) || 1), pages);
    const items = withDocs(all(`${select} ORDER BY files.id DESC LIMIT ? OFFSET ?`, ...params, pageSize, (page - 1) * pageSize));
    return { items, total, page, pages, page_size: pageSize };
  });

  router.get('/api/files/:id/raw', (ctx) => sendFile(ctx, false), { auth: true });
  router.get('/api/files/:id/download', (ctx) => sendFile(ctx, true), { auth: true });

  /* 重命名：上传人改自己的文件，管理员可以改所有文件；只改展示名（列表、预览、下载都跟着变），磁盘上的随机存储名不动 */
  router.put('/api/files/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const row = get('SELECT * FROM files WHERE id=?', id);
    if (!row) throw notFound('文件不存在');
    if (row.deleted_at) throw notFound('文件已删除');
    assertOwner(ctx.user, row);
    const raw = String((ctx.body && ctx.body.name) || '').replace(/[\\/\u0000-\u001f\u007f]/g, '_');
    let name = str(raw, 200);
    if (!name) throw bad('文件名不能为空');
    if (/^\.+$/.test(name)) throw bad('文件名不能只用点号');
    /* 把扩展名删掉了就按原文件补回去，免得下载下来没有类型 */
    const oldExt = extOf(row.name);
    if (oldExt && !/\.[a-z0-9]{1,8}$/i.test(name)) name = str(name + oldExt, 200);
    if (name !== row.name) {
      run('UPDATE files SET name=? WHERE id=?', name, id);
      audit(ctx.user.id, 'file.rename', row.name, `改为「${name}」`, ctx.req.socket.remoteAddress);
    }
    return { ok: true, id, name };
  });

  router.del('/api/files/:id', (ctx) => {
    const { row, stampdocs } = removeOne(ctx.user, Number(ctx.params.id));
    audit(ctx.user.id, 'file.delete', row.name, '移入回收站', ctx.req.socket.remoteAddress);
    return { ok: true, recycled: true, stampdocs };
  });

  /* 批量删除：逐个走同一套校验，能删的删，不能删的带回原因 */
  router.post('/api/files/batch-delete', (ctx) => {
    const ids = pickIds(ctx.body && ctx.body.ids);
    if (!ids.length) throw bad('没有选择文件');
    /* 先把名字查出来：失败的也要能指名道姓，前端才能逐条列清单 */
    const nameOf = new Map(
      (ids.length
        ? all(`SELECT id,name FROM files WHERE id IN (${ids.map(() => '?').join(',')})`, ...ids)
        : []).map((r) => [Number(r.id), r.name]),
    );
    const done = [];
    const failed = [];
    for (const id of ids) {
      try {
        const { row, stampdocs } = removeOne(ctx.user, id);
        audit(ctx.user.id, 'file.delete', row.name, '批量移入回收站', ctx.req.socket.remoteAddress);
        done.push({ id, name: row.name, stampdocs });
      } catch (e) {
        failed.push({ id, name: nameOf.get(id) || `文件 #${id}`, reason: e && e.message ? e.message : '删除失败' });
      }
    }
    return { total: ids.length, done: done.length, failed };
  });
}
