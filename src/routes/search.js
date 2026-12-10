import { all, get } from '../db.js';
import { str } from '../util.js';
import { isAdmin } from '../scope.js';

/* 顶栏全局搜索：一次把单据、客户、货品、文件各取前几条，外加总数。
   权限口径和各自列表页保持一致——普通账号只搜自己名下的单据 / 客户 / 文件，货品全系统共享。 */
const LIMIT = 5;

function limitParam(raw) {
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1) return LIMIT;
  return Math.min(20, n);
}

export function register(router) {
  router.get('/api/search', (ctx) => {
    const q = str(ctx.query.get('q'), 60).trim();
    const like = `%${q}%`;
    const limit = limitParam(ctx.query.get('limit'));
    if (!q) return { q: '', docs: [], customers: [], products: [], files: [], counts: { docs: 0, customers: 0, products: 0, files: 0 } };

    const admin = isAdmin(ctx.user);
    const myId = Number(ctx.user.id);

    /* ---- 单据 ---- */
    const docWhere = ['d.deleted_at IS NULL', '(d.doc_no LIKE ? OR d.title LIKE ? OR c.name LIKE ?)'];
    const docParams = [like, like, like];
    if (!admin) { docWhere.push('d.owner_id=?'); docParams.push(myId); }
    const docSql = `FROM documents d LEFT JOIN customers c ON c.id=d.customer_id WHERE ${docWhere.join(' AND ')}`;
    const docs = all(`SELECT d.id,d.doc_no,d.type,d.status,d.doc_date,d.amount,d.title,
        c.name AS customer_name, c.short_name AS customer_short
      ${docSql} ORDER BY d.doc_date DESC, d.id DESC LIMIT ${limit}`, ...docParams);
    const docCount = Number(get(`SELECT COUNT(*) AS n ${docSql}`, ...docParams).n);

    /* ---- 客户 ---- */
    const cusWhere = ['(c.name LIKE ? OR c.short_name LIKE ? OR c.contact LIKE ? OR c.phone LIKE ? OR c.addr LIKE ?)'];
    const cusParams = [like, like, like, like, like];
    if (!admin) { cusWhere.push('c.created_by=?'); cusParams.push(myId); }
    const cusSql = `FROM customers c WHERE ${cusWhere.join(' AND ')}`;
    const customers = all(`SELECT c.id,c.name,c.short_name,c.contact,c.phone ${cusSql}
      ORDER BY c.updated_at DESC LIMIT ${limit}`, ...cusParams);
    const cusCount = Number(get(`SELECT COUNT(*) AS n ${cusSql}`, ...cusParams).n);

    /* ---- 货品（全系统共享） ---- */
    const prodWhere = ['(p.name LIKE ? OR p.spec LIKE ? OR p.note LIKE ?)'];
    const prodParams = [like, like, like];
    const prodSql = `FROM products p WHERE ${prodWhere.join(' AND ')}`;
    const products = all(`SELECT p.id,p.name,p.spec,p.unit,p.price ${prodSql}
      ORDER BY p.updated_at DESC LIMIT ${limit}`, ...prodParams);
    const prodCount = Number(get(`SELECT COUNT(*) AS n ${prodSql}`, ...prodParams).n);

    /* ---- 文件 ---- */
    const fileWhere = ['f.deleted_at IS NULL', 'f.name LIKE ?'];
    const fileParams = [like];
    if (!admin) { fileWhere.push('f.owner_id=?'); fileParams.push(myId); }
    const fileSql = `FROM files f WHERE ${fileWhere.join(' AND ')}`;
    const files = all(`SELECT f.id,f.name,f.mime,f.size,f.category ${fileSql}
      ORDER BY f.id DESC LIMIT ${limit}`, ...fileParams);
    const fileCount = Number(get(`SELECT COUNT(*) AS n ${fileSql}`, ...fileParams).n);

    return {
      q,
      docs,
      customers,
      products,
      files,
      counts: { docs: docCount, customers: cusCount, products: prodCount, files: fileCount },
    };
  });
}
