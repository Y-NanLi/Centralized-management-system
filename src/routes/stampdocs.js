import fs from 'node:fs';
import { all, get, run } from '../db.js';
import { audit } from '../auth.js';
import { bad, forbidden, notFound, str, num, nowISO } from '../util.js';
import { saveUpload, absFile, fileById } from '../service.js';
import { isAdmin } from '../scope.js';
import { stampPdf, pageCountOf } from '../stamp.js';

const ROLES = ['admin', 'sales', 'warehouse'];
const MAX_PDF_BYTES = 60 * 1024 * 1024;

function docRow(id) {
  return get(`SELECT d.*, f.name AS file_name, f.mime, f.size AS file_size,
      rf.name AS result_file_name, rf.size AS result_size,
      s.name AS stamp_name, s.file_id AS stamp_file_id,
      u.name AS owner_name, u.username AS owner_username
    FROM stamp_docs d
    JOIN files f ON f.id=d.file_id
    LEFT JOIN files rf ON rf.id=d.result_file_id
    LEFT JOIN stamps s ON s.id=d.stamp_id
    LEFT JOIN users u ON u.id=d.owner_id
    WHERE d.id=? AND d.deleted_at IS NULL`, Number(id)) || null;
}

function canUse(doc, user) {
  return isAdmin(user) || Number(doc.owner_id) === Number(user.id);
}

function listRows(user, q) {
  const where = ['d.deleted_at IS NULL', 'f.deleted_at IS NULL'];
  const params = [];
  if (!isAdmin(user)) { where.push('d.owner_id=?'); params.push(user.id); }
  if (q) { where.push('d.title LIKE ?'); params.push(`%${q}%`); }
  return all(`SELECT d.id,d.title,d.pages,d.mode,d.stamped_at,d.file_id,d.result_file_id,d.created_at,d.owner_id,
      f.name AS file_name, f.size AS file_size, rf.name AS result_file_name, rf.size AS result_size,
      s.name AS stamp_name, u.name AS owner_name, u.username AS owner_username
    FROM stamp_docs d
    JOIN files f ON f.id=d.file_id
    LEFT JOIN files rf ON rf.id=d.result_file_id
    LEFT JOIN stamps s ON s.id=d.stamp_id
    LEFT JOIN users u ON u.id=d.owner_id
    WHERE ${where.join(' AND ')}
    ORDER BY d.id DESC LIMIT 300`, ...params);
}

function cleanTitle(name) {
  return str(String(name || '合同').replace(/^.*[\\/]/, '').replace(/\.pdf$/i, '').trim(), 80) || '合同';
}

function assertPdf(file) {
  if (!file) throw bad('没有收到文件');
  if (file.data.length > MAX_PDF_BYTES) throw bad('单个 PDF 不能超过 60MB');
  const mime = String(file.contentType || '').toLowerCase();
  const name = String(file.filename || '').toLowerCase();
  const okMime = mime.includes('pdf');
  const okExt = /\.pdf$/.test(name);
  if (!okMime && !okExt) throw bad('只能上传 PDF；Word 请先在 Word / WPS 里另存为 PDF 再上传');
  const head = file.data.subarray(0, 5).toString('latin1');
  if (head !== '%PDF-') throw bad('这个文件不是 PDF（内容不对）');
}

function sendFile(ctx, fileId, name, inline) {
  const row = fileById(Number(fileId));
  if (!row || row.deleted_at) throw notFound('文件已丢失');
  const full = absFile(row);
  if (!fs.existsSync(full)) throw notFound('文件已丢失');
  ctx.res.writeHead(200, {
    'Content-Type': row.mime || 'application/pdf',
    'Content-Length': row.size,
    'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(name || row.name)}`,
    'Cache-Control': 'private, max-age=60',
  });
  fs.createReadStream(full).pipe(ctx.res);
}

export function register(router) {
  /* 合同盖章列表：普通账号只看自己的，管理员看全部 */
  router.get('/api/stampdocs', (ctx) => listRows(ctx.user, String(ctx.query.get('q') || '').trim()), { roles: ROLES });

  /* 上传待盖章合同 PDF；文件进上传人自己的文件库 */
  router.post('/api/stampdocs', async (ctx) => {
    const form = await ctx.form();
    const files = (form || []).filter((p) => p.filename);
    if (!files.length) throw bad('请选择要盖章的 PDF');
    const created = [];
    for (const file of files) {
      assertPdf(file);
      let pages = 0;
      try { pages = await pageCountOf(file.data); } catch (e) { throw bad(`${file.filename}：${e.message}`); }
      const fid = saveUpload(file, ctx.user.id, 'contract');
      const title = cleanTitle(file.filename);
      const id = run(`INSERT INTO stamp_docs (title,file_id,pages,owner_id,created_at,updated_at)
        VALUES (?,?,?,?,?,?)`, title, fid, pages, ctx.user.id, nowISO(), nowISO()).lastId;
      created.push(docRow(id));
    }
    audit(ctx.user.id, 'stampdoc.upload', 'stampdoc', `${created.length} 份`, ctx.req.socket.remoteAddress);
    return created.filter(Boolean);
  }, { roles: ROLES });

  /* 重命名（只改展示名，源文件不动） */
  router.put('/api/stampdocs/:id', (ctx) => {
    const doc = docRow(ctx.params.id);
    if (!doc) throw notFound('文件不存在');
    if (!canUse(doc, ctx.user)) throw forbidden('只能修改自己上传的文件');
    const title = str(ctx.body.title, 80);
    if (!title) throw bad('名称不能为空');
    run('UPDATE stamp_docs SET title=?, updated_at=? WHERE id=?', title, nowISO(), doc.id);
    return docRow(doc.id);
  }, { roles: ROLES });

  /* 盖章：mode=single 单章，mode=seam 骑缝章；每次生成一份新的已盖章 PDF，原文件保留 */
  router.post('/api/stampdocs/:id/stamp', async (ctx) => {
    const doc = docRow(ctx.params.id);
    if (!doc) throw notFound('文件不存在');
    if (!canUse(doc, ctx.user)) throw forbidden('只能给自己上传的文件盖章');
    const stamp = get(`SELECT s.*, f.mime, f.stored, f.size FROM stamps s
      JOIN files f ON f.id=s.file_id
      WHERE s.id=? AND s.deleted_at IS NULL AND f.deleted_at IS NULL`, num(ctx.body.stamp_id));
    if (!stamp) throw bad('请选择一枚电子章');
    const mode = ctx.body.mode === 'seam' ? 'seam' : 'single';
    const srcRow = fileById(doc.file_id);
    if (!srcRow || srcRow.deleted_at) throw notFound('原文件已删除');
    const pdfBuffer = fs.readFileSync(absFile(srcRow));
    const stampBuffer = fs.readFileSync(absFile(fileById(stamp.file_id)));
    if (!stampBuffer.length) throw bad('章图读不出来，换一枚电子章试试');

    const widthMm = Math.min(120, Math.max(10, Number(ctx.body.width_mm) || 40));
    const opts = {
      pdfBuffer, stampBuffer, stampMime: stamp.mime, mode,
      width: widthMm * 2.834645, // mm → pt
      rotate: Number(ctx.body.rotate) || 0,
      page: num(ctx.body.page),
      x: ctx.body.x == null ? undefined : Number(ctx.body.x),
      y: ctx.body.y == null ? undefined : Number(ctx.body.y),
      side: ctx.body.side === 'left' ? 'left' : 'right',
      overlap: ctx.body.overlap !== false,
      from: num(ctx.body.from) || 1,
      to: num(ctx.body.to) || doc.pages,
      width_mm: widthMm,
    };
    const out = await stampPdf(opts);
    const suffix = mode === 'seam' ? '骑缝章' : '盖章';
    const resultName = `${doc.title}-${suffix}.pdf`.slice(0, 120);
    const fid = saveUpload({ filename: resultName, contentType: 'application/pdf', data: out.buffer }, doc.owner_id || ctx.user.id, 'stamped');
    run(`UPDATE stamp_docs SET stamp_id=?, mode=?, result_file_id=?, result_name=?, page_from=?, page_to=?, stamped_at=?, updated_at=? WHERE id=?`,
      stamp.id, mode, fid, resultName, out.info.from || out.info.page || null, out.info.to || out.info.page || null,
      nowISO(), nowISO(), doc.id);
    audit(ctx.user.id, mode === 'seam' ? 'stampdoc.seam' : 'stampdoc.stamp', 'stampdoc',
      `${doc.title} / ${stamp.name}`, ctx.req.socket.remoteAddress);
    return docRow(doc.id);
  }, { roles: ROLES });

  /* 原文件在线预览（给盖章弹窗里的 pdf.js 用，inline 不触发下载） */
  router.get('/api/stampdocs/:id/file', (ctx) => {
    const doc = docRow(ctx.params.id);
    if (!doc) throw notFound('文件不存在');
    if (!canUse(doc, ctx.user)) throw forbidden('没有权限查看这个文件');
    return sendFile(ctx, doc.file_id, doc.file_name || `${doc.title}.pdf`, true);
  }, { roles: ROLES });

  /* 下载已盖章结果；未盖章时下载原文件 */
  router.get('/api/stampdocs/:id/download', (ctx) => {
    const doc = docRow(ctx.params.id);
    if (!doc) throw notFound('文件不存在');
    if (!canUse(doc, ctx.user)) throw forbidden('没有权限下载这个文件');
    const fid = doc.result_file_id || doc.file_id;
    const name = doc.result_file_id ? (doc.result_name || doc.result_file_name) : (doc.file_name || `${doc.title}.pdf`);
    return sendFile(ctx, fid, name);
  }, { roles: ROLES });

  /* 删除只移除盖章记录，文件实体留在文件库，可到文件库自行清理 */
  router.del('/api/stampdocs/:id', (ctx) => {
    const doc = docRow(ctx.params.id);
    if (!doc) throw notFound('文件不存在');
    if (!canUse(doc, ctx.user)) throw forbidden('只能删除自己上传的文件');
    run('UPDATE stamp_docs SET deleted_at=?, deleted_by=?, updated_at=? WHERE id=?',
      nowISO(), ctx.user.id, nowISO(), doc.id);
    audit(ctx.user.id, 'stampdoc.delete', 'stampdoc', doc.title, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: ROLES });
}
