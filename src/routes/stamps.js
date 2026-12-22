import { all, get, run } from '../db.js';
import { audit } from '../auth.js';
import { bad, forbidden, notFound, str, nowISO } from '../util.js';
import { saveUpload } from '../service.js';
import { isAdmin } from '../scope.js';

const STAMP_ROLES = ['admin', 'sales', 'warehouse'];
const MAX_STAMP_BYTES = 12 * 1024 * 1024;

function canManage(stamp, user) {
  return isAdmin(user) || Number(stamp.owner_id) === Number(user.id);
}

function stampRows(where = '', ...params) {
  return all(`SELECT s.id,s.name,s.file_id,s.owner_id,s.created_at,s.updated_at,
      f.name AS file_name,f.mime,f.size,
      u.name AS owner_name,u.username AS owner_username
    FROM stamps s
    JOIN files f ON f.id=s.file_id
    LEFT JOIN users u ON u.id=s.owner_id
    WHERE s.deleted_at IS NULL AND f.deleted_at IS NULL ${where}
    ORDER BY s.id DESC`, ...params);
}

function stampOne(id) {
  return stampRows('AND s.id=?', Number(id))[0] || null;
}

function cleanStampName(filename) {
  const base = String(filename || '电子章')
    .replace(/^.*[\\/]/, '')
    .replace(/\.[^.]+$/, '')
    .trim();
  return str(base, 40) || '电子章';
}

/* 裁剪过的章，名字后面带「已裁剪」记号，下次再裁不重复加 */
function markCropped(name) {
  const now = String(name || '电子章').trim() || '电子章';
  if (now.includes('已裁剪')) return str(now, 40);
  return `${str(now, 30)}（已裁剪）`;
}

function assertStampFile(file) {
  if (!file) throw bad('没有收到章图');
  if (file.data.length > MAX_STAMP_BYTES) throw bad('单张章图不能超过 12MB');
  const mime = String(file.contentType || '').toLowerCase();
  const name = String(file.filename || '').toLowerCase();
  const okMime = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/bmp'].includes(mime);
  if (mime && !okMime) throw bad('电子章只能是 PNG / JPG / WebP / GIF / BMP 图片');
  if (!mime && !/\.(png|jpg|jpeg|webp|gif|bmp)$/.test(name)) {
    throw bad('电子章只能是图片文件（PNG / JPG / WebP）');
  }
}

export function register(router) {
  /* 全系统共用的电子章列表；登录用户都能查看（游客除外） */
  router.get('/api/stamps', () => stampRows(), { roles: STAMP_ROLES });

  /* 上传可以一次多张，文件名作为默认章名 */
  router.post('/api/stamps', async (ctx) => {
    const form = await ctx.form();
    const files = (form || []).filter((p) => p.filename);
    if (!files.length) throw bad('请选择要上传的电子章图片');
    const created = [];
    for (const file of files) {
      assertStampFile(file);
      const fid = saveUpload(file, ctx.user.id, 'stamp');
      const id = run(`INSERT INTO stamps (name,file_id,owner_id,created_at,updated_at)
        VALUES (?,?,?,?,?)`, cleanStampName(file.filename), fid, ctx.user.id, nowISO(), nowISO()).lastId;
      created.push(id);
    }
    audit(ctx.user.id, 'stamp.upload', 'stamp', `${created.length} 张`, ctx.req.socket.remoteAddress);
    return created.map((id) => stampOne(id)).filter(Boolean);
  }, { roles: STAMP_ROLES });

  /* 重命名：仅上传人 / 管理员 */
  router.put('/api/stamps/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const stamp = get('SELECT * FROM stamps WHERE id=? AND deleted_at IS NULL', id);
    if (!stamp) throw notFound('电子章不存在');
    if (!canManage(stamp, ctx.user)) throw forbidden('只有上传人和管理员可以修改这张电子章');
    const name = str(ctx.body.name, 40);
    if (!name) throw bad('电子章名称不能为空');
    run('UPDATE stamps SET name=?, updated_at=? WHERE id=?', name, nowISO(), id);
    audit(ctx.user.id, 'stamp.rename', 'stamp', name, ctx.req.socket.remoteAddress);
    return stampOne(id);
  }, { roles: STAMP_ROLES });

  /* 更换章图：仅上传人 / 管理员；旧图保留，避免历史单据或旧公司主体引用断链 */
  router.post('/api/stamps/:id/image', async (ctx) => {
    const id = Number(ctx.params.id);
    const stamp = get('SELECT * FROM stamps WHERE id=? AND deleted_at IS NULL', id);
    if (!stamp) throw notFound('电子章不存在');
    if (!canManage(stamp, ctx.user)) throw forbidden('只有上传人和管理员可以替换这张电子章');
    const form = await ctx.form();
    const file = (form || []).find((p) => p.filename);
    assertStampFile(file);
    /* 裁剪按钮走这里：cropped=1，章名和文件名都补「已裁剪」，一眼能看出这枚章动过 */
    const cropped = (form || []).some((p) => p.name === 'cropped' && String(p.data || '').trim() === '1');
    const fid = saveUpload(file, ctx.user.id, 'stamp');
    if (cropped) {
      const marked = markCropped(stamp.name);
      run('UPDATE files SET name=?, updated_at=? WHERE id=?', `${marked}.png`, nowISO(), fid);
      run('UPDATE stamps SET file_id=?, name=?, updated_at=? WHERE id=?', fid, marked, nowISO(), id);
      audit(ctx.user.id, 'stamp.crop', 'stamp', marked, ctx.req.socket.remoteAddress);
    } else {
      run('UPDATE stamps SET file_id=?, updated_at=? WHERE id=?', fid, nowISO(), id);
      audit(ctx.user.id, 'stamp.image', 'stamp', String(id), ctx.req.socket.remoteAddress);
    }
    return stampOne(id);
  }, { roles: STAMP_ROLES });

  /* 从文件库导入一枚已有的图片当电子章：章库里删掉的章，文件还在文件库里，可以这样找回 */
  router.post('/api/stamps/from-file', (ctx) => {
    const fileId = Number(ctx.body && ctx.body.file_id);
    if (!fileId) throw bad('请选择一个文件');
    const f = get('SELECT * FROM files WHERE id=? AND deleted_at IS NULL', fileId);
    if (!f) throw notFound('文件库里没有这个文件，可能已删除');
    if (!isAdmin(ctx.user) && Number(f.owner_id) !== Number(ctx.user.id)) throw forbidden('只能导入自己文件库里的图片');
    if (!/^image\//.test(String(f.mime || ''))) throw bad('只有图片可以当电子章');
    const dup = get('SELECT id,name FROM stamps WHERE file_id=? AND deleted_at IS NULL LIMIT 1', fileId);
    if (dup) throw bad(`这张图已经是章库里的「${dup.name}」`);
    const name = str(ctx.body && ctx.body.name, 40) || cleanStampName(f.name);
    const id = run(`INSERT INTO stamps (name,file_id,owner_id,created_at,updated_at)
      VALUES (?,?,?,?,?)`, name, fileId, ctx.user.id, nowISO(), nowISO()).lastId;
    audit(ctx.user.id, 'stamp.import', 'stamp', name, ctx.req.socket.remoteAddress);
    return stampOne(id);
  }, { roles: STAMP_ROLES });

  /* 删除只从共享章库移除，不删图片实体；历史单据里已嵌入的章照常打印 */
  router.del('/api/stamps/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const stamp = get('SELECT * FROM stamps WHERE id=? AND deleted_at IS NULL', id);
    if (!stamp) throw notFound('电子章不存在');
    if (!canManage(stamp, ctx.user)) throw forbidden('只有上传人和管理员可以删除这张电子章');
    run('UPDATE stamps SET deleted_at=?, deleted_by=?, updated_at=? WHERE id=?',
      nowISO(), ctx.user.id, nowISO(), id);
    audit(ctx.user.id, 'stamp.delete', 'stamp', stamp.name, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: STAMP_ROLES });
}
