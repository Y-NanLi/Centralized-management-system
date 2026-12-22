import fs from 'node:fs';
import { all, get, run } from '../db.js';
import { audit } from '../auth.js';
import { bad, notFound, forbidden, str, num, nowISO } from '../util.js';
import { saveUpload, absFile, fileById, peekNextNo, STATUSES, TYPE_LABEL } from '../service.js';
import { assertOwner, requestedOwner } from '../scope.js';
import { APP_VERSION } from '../config.js';
import { brandInfo } from '../settings.js';

export function register(router) {
  /* ---------- 游客公开信息（不含电子章与文件） ---------- */
  router.get('/api/public/bootstrap', () => ({
    version: APP_VERSION,
    companies: all('SELECT id,code,name,short_name,addr,rep,phone,fax FROM companies ORDER BY id'),
    types: Object.entries(TYPE_LABEL).map(([key, label]) => ({ key, label })),
    brand: brandInfo(),
  }), { auth: false });

  /* ---------- 元数据 ---------- */
  router.get('/api/meta', () => ({
    types: Object.entries(TYPE_LABEL).map(([key, label]) => ({ key, label })),
    version: APP_VERSION,
    brand: brandInfo(),
    statuses: Object.fromEntries(Object.entries(STATUSES).map(([k, v]) => [k, v.map(([key, label]) => ({ key, label }))])),
    roles: [
      { key: 'admin', label: '管理员' },
      { key: 'sales', label: '业务员' },
      { key: 'warehouse', label: '仓库' },
    ],
  }));

  /* ---------- 公司主体（抬头）：管理员维护，含 Logo 与内置电子章 ---------- */
  function companyAssetDataUrl(fileId) {
    const row = fileById(Number(fileId));
    if (!row || row.deleted_at) return '';
    const full = absFile(row);
    if (!fs.existsSync(full)) return '';
    const mime = row.mime || 'image/png';
    return `data:${mime};base64,` + fs.readFileSync(full).toString('base64');
  }

  router.get('/api/companies', (ctx) => {
    const rows = all('SELECT * FROM companies ORDER BY id');
    /* 生成器要用到 logo 与内置章的实际图片，assets=1 时以 data URL 一并下发 */
    if (String(ctx.query.get('assets') || '') !== '1') return rows;
    return rows.map((c) => ({
      ...c,
      logo_data: c.logo_file_id ? companyAssetDataUrl(c.logo_file_id) : '',
      stamp_data: c.stamp_file_id ? companyAssetDataUrl(c.stamp_file_id) : '',
    }));
  });

  router.post('/api/companies', (ctx) => {
    const code = (str(ctx.body.code, 12) || '').trim().toUpperCase();
    if (!/^[A-Z]{2,6}$/.test(code)) throw bad('公司代码用 2–6 位大写字母，例如 AC');
    if (get('SELECT id FROM companies WHERE code=?', code)) throw bad('公司代码已存在，换一个');
    const name = (str(ctx.body.name, 120) || '').trim();
    if (!name) throw bad('请填写公司全称');
    const t = nowISO();
    run(`INSERT INTO companies (code,name,short_name,addr,rep,phone,fax,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)`,
      code, name, str(ctx.body.short_name, 40) || '', str(ctx.body.addr, 200) || '',
      str(ctx.body.rep, 40) || '', str(ctx.body.phone, 60) || '', str(ctx.body.fax, 60) || '', t, t);
    audit(ctx.user.id, 'company.create', 'company', code, ctx.req.socket.remoteAddress);
    return get('SELECT * FROM companies WHERE code=?', code);
  }, { roles: ['admin'] });

  router.put('/api/companies/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM companies WHERE id=?', id);
    if (!c) throw notFound('公司主体不存在');
    run('UPDATE companies SET name=?, short_name=?, addr=?, rep=?, phone=?, fax=?, updated_at=? WHERE id=?',
      str(ctx.body.name, 120) || c.name, str(ctx.body.short_name, 40), str(ctx.body.addr, 200),
      str(ctx.body.rep, 40), str(ctx.body.phone, 60), str(ctx.body.fax, 60), new Date().toISOString(), id);
    audit(ctx.user.id, 'company.update', 'company', c.code, ctx.req.socket.remoteAddress);
    return get('SELECT * FROM companies WHERE id=?', id);
  }, { roles: ['admin'] });

  router.del('/api/companies/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM companies WHERE id=?', id);
    if (!c) throw notFound('公司主体不存在');
    if (get('SELECT COUNT(*) AS n FROM companies').n <= 1) throw bad('至少要保留一家公司抬头');
    const used = get('SELECT id FROM documents WHERE company_id=? AND deleted_at IS NULL LIMIT 1', id);
    if (used) throw bad('这家公司下面还有单据，不能删除；可以改个名字留着');
    run('DELETE FROM companies WHERE id=?', id);
    audit(ctx.user.id, 'company.delete', 'company', c.code, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: ['admin'] });

  /* 内置电子章也可以直接从共享章库挑一枚 */
  router.post('/api/companies/:id/stamp-pick', (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM companies WHERE id=?', id);
    if (!c) throw notFound('公司主体不存在');
    const fid = Number(ctx.body.file_id) || 0;
    const f = get('SELECT * FROM files WHERE id=? AND deleted_at IS NULL', fid);
    if (!f) throw notFound('这枚章图不存在或已删除');
    run('UPDATE companies SET stamp_file_id=?, updated_at=? WHERE id=?', fid, new Date().toISOString(), id);
    audit(ctx.user.id, 'company.stamp.pick', 'company', c.code, ctx.req.socket.remoteAddress);
    return get('SELECT * FROM companies WHERE id=?', id);
  }, { roles: ['admin'] });

  router.del('/api/companies/:id/stamp', (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM companies WHERE id=?', id);
    if (!c) throw notFound('公司主体不存在');
    run('UPDATE companies SET stamp_file_id=NULL, updated_at=? WHERE id=?', new Date().toISOString(), id);
    audit(ctx.user.id, 'company.stamp.clear', 'company', c.code, ctx.req.socket.remoteAddress);
    return get('SELECT * FROM companies WHERE id=?', id);
  }, { roles: ['admin'] });

  /* 上传 Logo（kind=logo）或内置电子章（kind=stamp） */
  router.post('/api/companies/:id/:kind', async (ctx) => {
    const id = Number(ctx.params.id);
    const kind = ctx.params.kind;
    if (kind !== 'logo' && kind !== 'stamp') throw bad('只能上传 Logo 或内置电子章');
    const c = get('SELECT * FROM companies WHERE id=?', id);
    if (!c) throw notFound('公司主体不存在');
    const form = await ctx.form();
    const file = (form || []).find((p) => p.filename);
    if (!file) throw bad('没有收到文件');
    const fid = saveUpload(file, ctx.user.id, kind);
    run(`UPDATE companies SET ${kind}_file_id=?, updated_at=? WHERE id=?`, fid, new Date().toISOString(), id);
    audit(ctx.user.id, `company.${kind}`, 'company', c.code, ctx.req.socket.remoteAddress);
    return get('SELECT * FROM companies WHERE id=?', id);
  }, { roles: ['admin'] });

  /* ---------- 客户 ---------- */
  router.get('/api/customers', (ctx) => {
    const q = String(ctx.query.get('q') || '').trim();
    const owner = requestedOwner(ctx.user, ctx.query);
    const where = [];
    const params = [];
    if (owner) { where.push('c.created_by=?'); params.push(owner); }
    if (q) {
      where.push('(c.name LIKE ? OR c.short_name LIKE ? OR c.contact LIKE ? OR c.phone LIKE ? OR c.addr LIKE ?)');
      params.push(`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`);
    }
    const rowsSql = `SELECT c.*, u.name AS owner_name, u.username AS owner_username,
        (SELECT COUNT(*) FROM documents d WHERE d.customer_id=c.id AND d.deleted_at IS NULL) AS doc_count,
        (SELECT COALESCE(SUM(x.order_amount),0) FROM (
          SELECT COALESCE(MAX(CASE WHEN d.type='contract' AND d.status NOT IN ('canceled','closed') THEN d.amount END),
                          MAX(CASE WHEN d.type='quote' AND d.status NOT IN ('canceled','closed') THEN d.amount END), 0) AS order_amount
          FROM documents d
          WHERE d.customer_id=c.id AND d.deleted_at IS NULL
          GROUP BY COALESCE(NULLIF(d.root_id,0),d.id)
        ) x) AS total_amount,
        (SELECT MAX(d.doc_date) FROM documents d WHERE d.customer_id=c.id AND d.deleted_at IS NULL) AS last_date
      FROM customers c LEFT JOIN users u ON u.id=c.created_by
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`;

    /* 不带 page 仍返回数组：开单时的客户联想用的就是这一形态 */
    if (ctx.query.get('page') === null) {
      return all(`${rowsSql} ORDER BY c.updated_at DESC LIMIT 500`, ...params);
    }

    const pageSize = Math.min(200, Math.max(10, Number(ctx.query.get('page_size')) || 50));
    const total = Number(get(`SELECT COUNT(*) AS n FROM customers c ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`, ...params).n);
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(Math.max(1, Number(ctx.query.get('page')) || 1), pages);
    const items = all(`${rowsSql} ORDER BY c.updated_at DESC LIMIT ? OFFSET ?`, ...params, pageSize, (page - 1) * pageSize);
    return { items, total, page, pages, page_size: pageSize };
  });

  router.get('/api/customers/:id', (ctx) => {
    const c = get('SELECT * FROM customers WHERE id=?', Number(ctx.params.id));
    if (!c) throw notFound('客户不存在');
    assertOwner(ctx.user, c, 'created_by');
    const docs = all(`SELECT d.id,d.doc_no,d.type,d.status,d.doc_date,d.amount,d.title,u.name AS owner_name
      FROM documents d LEFT JOIN users u ON u.id=d.owner_id
      WHERE d.customer_id=? AND d.deleted_at IS NULL ORDER BY d.doc_date DESC, d.id DESC LIMIT 100`, c.id);
    const stats = {
      documents: docs.length,
      contract_amount: all(`SELECT COALESCE(SUM(x.amount),0) AS s FROM (
        SELECT MAX(d.amount) AS amount FROM documents d
        WHERE d.customer_id=? AND d.type='contract' AND d.status<>'canceled' AND d.deleted_at IS NULL
        GROUP BY COALESCE(NULLIF(d.root_id,0),d.id)
      ) x`, c.id)[0].s,
      quote_count: all("SELECT COUNT(*) AS s FROM documents WHERE customer_id=? AND type='quote' AND deleted_at IS NULL", c.id)[0].s,
      delivery_count: all("SELECT COUNT(*) AS s FROM documents WHERE customer_id=? AND type='delivery' AND deleted_at IS NULL", c.id)[0].s,
    };
    const files = all(`SELECT f.id,f.name,f.mime,f.size,f.category,cf.created_at
      FROM customer_files cf JOIN files f ON f.id=cf.file_id
      WHERE cf.customer_id=? AND cf.deleted_at IS NULL AND f.deleted_at IS NULL ORDER BY f.id DESC`, c.id);
    return { ...c, documents: docs, stats, files };
  });

  router.post('/api/customers/:id/files', async (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM customers WHERE id=?', id);
    if (!c) throw notFound('客户不存在');
    assertOwner(ctx.user, c, 'created_by');
    const form = await ctx.form();
    const files = (form || []).filter((p) => p.filename);
    if (!files.length) throw bad('没有收到文件');
    const added = [];
    for (const f of files) {
      const fid = saveUpload(f, c.created_by || ctx.user.id, 'customer');
      const now = new Date().toISOString();
      const old = get('SELECT id FROM customer_files WHERE customer_id=? AND file_id=?', id, fid);
      if (old) run('UPDATE customer_files SET deleted_at=NULL, category=?, updated_at=? WHERE id=?', 'customer', now, old.id);
      else run('INSERT INTO customer_files (customer_id,file_id,category,created_at,updated_at) VALUES (?,?,?,?,?)', id, fid, 'customer', now, now);
      added.push(fileById(fid));
    }
    audit(ctx.user.id, 'customer.file', String(id), `${files.length} 个文件`, ctx.req.socket.remoteAddress);
    return added;
  });

  router.del('/api/customers/:id/files/:fileId', (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM customers WHERE id=?', id);
    if (!c) throw notFound('客户不存在');
    assertOwner(ctx.user, c, 'created_by');
    const now = new Date().toISOString();
    /* 软删关联：离线同步要能知道「这个客户把档案去掉了」 */
    run('UPDATE customer_files SET deleted_at=?, updated_at=? WHERE customer_id=? AND file_id=? AND deleted_at IS NULL', now, now, id, Number(ctx.params.fileId));
    return { ok: true };
  });

  router.post('/api/customers', (ctx) => {
    const name = str(ctx.body.name, 100);
    if (!name) throw bad('客户名称不能为空');
    if (get('SELECT id FROM customers WHERE name=? AND created_by=?', name, ctx.user.id)) throw bad('同名客户已存在');
    const id = run('INSERT INTO customers (name,short_name,addr,contact,phone,fax,tax_no,bank_name,bank_account,note,created_by,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)',
      name, str(ctx.body.short_name, 20), str(ctx.body.addr, 200), str(ctx.body.contact, 60), str(ctx.body.phone, 60), str(ctx.body.fax, 60),
      str(ctx.body.tax_no, 60), str(ctx.body.bank_name, 100), str(ctx.body.bank_account, 60), str(ctx.body.note, 2000),
      ctx.user.id, new Date().toISOString(), new Date().toISOString()).lastId;
    audit(ctx.user.id, 'customer.create', 'customer', name, ctx.req.socket.remoteAddress);
    return get('SELECT * FROM customers WHERE id=?', id);
  });

  router.put('/api/customers/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM customers WHERE id=?', id);
    if (!c) throw notFound('客户不存在');
    assertOwner(ctx.user, c, 'created_by');
    const name = str(ctx.body.name, 100) || c.name;
    const dup = get('SELECT id FROM customers WHERE name=? AND created_by=? AND id<>?', name, c.created_by, id);
    if (dup) throw bad('已有同名客户');
    run('UPDATE customers SET name=?, short_name=?, addr=?, contact=?, phone=?, fax=?, tax_no=?, bank_name=?, bank_account=?, note=?, updated_at=? WHERE id=?',
      name, str(ctx.body.short_name, 20), str(ctx.body.addr, 200), str(ctx.body.contact, 60), str(ctx.body.phone, 60), str(ctx.body.fax, 60),
      str(ctx.body.tax_no, 60), str(ctx.body.bank_name, 100), str(ctx.body.bank_account, 60), str(ctx.body.note, 2000), new Date().toISOString(), id);
    return get('SELECT * FROM customers WHERE id=?', id);
  });

  router.del('/api/customers/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const c = get('SELECT * FROM customers WHERE id=?', id);
    if (!c) throw notFound('客户不存在');
    assertOwner(ctx.user, c, 'created_by');
    if (get('SELECT id FROM documents WHERE customer_id=? LIMIT 1', id)) throw bad('该客户已有单据，不能删除；可改为改名称');
    run('DELETE FROM customers WHERE id=?', id);
    audit(ctx.user.id, 'customer.delete', 'customer', c.name, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: ['admin'] });

  /* ---------- 货品 ---------- */
  router.get('/api/products', (ctx) => {
    const q = String(ctx.query.get('q') || '').trim();
    // 货品库全系统共享；管理员仍可按创建人筛选，普通账号始终看全量
    const owner = ctx.user.role === 'admin' ? requestedOwner(ctx.user, ctx.query) : null;
    const where = [];
    const params = [];
    if (owner) { where.push('p.owner_id=?'); params.push(owner); }
    if (q) {
      where.push('(p.name LIKE ? OR p.spec LIKE ? OR p.note LIKE ?)');
      params.push(`%${q}%`, `%${q}%`, `%${q}%`);
    }

    const select = `SELECT p.*, u.name AS owner_name, u.username AS owner_username
      FROM products p LEFT JOIN users u ON u.id=p.owner_id
      ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`;

    /* 不带 page 时保持老行为：直接给数组（开单时整库联想靠这个） */
    if (ctx.query.get('page') === null) {
      return all(`${select} ORDER BY p.updated_at DESC LIMIT 1000`, ...params);
    }

    const pageSize = Math.min(200, Math.max(10, Number(ctx.query.get('page_size')) || 50));
    const total = Number(get(`SELECT COUNT(*) AS n FROM products p ${where.length ? 'WHERE ' + where.join(' AND ') : ''}`, ...params).n);
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const page = Math.min(Math.max(1, Number(ctx.query.get('page')) || 1), pages);
    const items = all(`${select} ORDER BY p.updated_at DESC LIMIT ? OFFSET ?`, ...params, pageSize, (page - 1) * pageSize);
    return { items, total, page, pages, page_size: pageSize };
  });

  router.post('/api/products', (ctx) => {
    const name = str(ctx.body.name, 120);
    if (!name) throw bad('品名不能为空');
    const spec = str(ctx.body.spec, 120);
    if (get('SELECT id FROM products WHERE name=? AND spec=? LIMIT 1', name, spec)) throw bad('同品名同型号已存在');
    const id = run('INSERT INTO products (name,spec,unit,price,cost,note,owner_id,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)',
      name, spec, str(ctx.body.unit, 20), num(ctx.body.price), num(ctx.body.cost), str(ctx.body.note, 200),
      ctx.user.id, new Date().toISOString(), new Date().toISOString()).lastId;
    return get('SELECT * FROM products WHERE id=?', id);
  });

  /* 货品库是全系统共享的资料：任何登录账号都能改；删除只给注册账号，游客只能新增和修改 */
  const canEditProduct = () => true;

  router.put('/api/products/:id', (ctx) => {
    const id = Number(ctx.params.id);
    const p = get('SELECT * FROM products WHERE id=?', id);
    if (!p) throw notFound('货品不存在');
    if (!canEditProduct(p, ctx.user)) throw forbidden('只能修改自己创建的货品');
    const name = str(ctx.body.name, 120) || p.name;
    const spec = str(ctx.body.spec, 120);
    const dup = get('SELECT id FROM products WHERE name=? AND spec=? AND id<>?', name, spec, id);
    if (dup) throw bad('同品名同型号已存在');
    const cost = ctx.body.cost === undefined || ctx.body.cost === null ? (p.cost || 0) : num(ctx.body.cost);
    run('UPDATE products SET name=?, spec=?, unit=?, price=?, cost=?, note=?, updated_at=? WHERE id=?',
      name, spec, str(ctx.body.unit, 20), num(ctx.body.price), cost, str(ctx.body.note, 200), new Date().toISOString(), id);
    return get('SELECT * FROM products WHERE id=?', id);
  });

  /* 只改价格：成本表里确认新价时回写货品库，不用整条货品都动 */
  router.post('/api/products/:id/price', (ctx) => {
    const id = Number(ctx.params.id);
    const p = get('SELECT * FROM products WHERE id=?', id);
    if (!p) throw notFound('货品不存在');
    const price = Math.round((num(ctx.body.price) + 1e-9) * 100) / 100;
    run('UPDATE products SET price=?, updated_at=? WHERE id=?', price, new Date().toISOString(), id);
    return get('SELECT * FROM products WHERE id=?', id);
  });

  router.del('/api/products/:id', (ctx) => {
    const id = Number(ctx.params.id);
    if (ctx.user.role === 'guest') throw forbidden('游客不能删除货品，注册账号后再操作');
    const p = get('SELECT * FROM products WHERE id=?', id);
    if (!p) throw notFound('货品不存在');
    if (!canEditProduct(p, ctx.user)) throw forbidden('只能删除自己创建的货品');
    run('DELETE FROM products WHERE id=?', id);
    return { ok: true };
  });

  /* 批量删除货品：被单据引用不影响删除（货品库只是资料），逐条执行并带回失败原因 */
  router.post('/api/products/batch-delete', (ctx) => {
    if (ctx.user.role === 'guest') throw forbidden('游客不能删除货品，注册账号后再操作');
    const arr = Array.isArray(ctx.body && ctx.body.ids) ? ctx.body.ids : [];
    const ids = [];
    for (const x of arr) {
      const n = Number(x);
      if (Number.isInteger(n) && n > 0 && !ids.includes(n)) ids.push(n);
      if (ids.length >= 500) break;
    }
    if (!ids.length) throw bad('没有选择货品');
    let done = 0;
    const failed = [];
    for (const id of ids) {
      try {
        const p = get('SELECT * FROM products WHERE id=?', id);
        if (!p) throw notFound('货品不存在');
        if (!canEditProduct(p, ctx.user)) throw forbidden('只能删除自己创建的货品');
        run('DELETE FROM products WHERE id=?', id);
        audit(ctx.user.id, 'product.delete', 'product', p.name, ctx.req.socket.remoteAddress);
        done++;
      } catch (e) {
        failed.push({ id, reason: e && e.message ? e.message : '删除失败' });
      }
    }
    return { total: ids.length, done, failed };
  });

  /* ---------- 数据导出 ---------- */
  router.get('/api/export/backup', (ctx) => {
    const owner = requestedOwner(ctx.user, ctx.query);
    const ownerSql = owner ? ' AND owner_id=?' : '';
    const where = ['deleted_at IS NULL'];
    const ownerParam = [];
    if (owner) { where.push('owner_id=?'); ownerParam.push(owner); }
    const docs = all(`SELECT id,doc_no,type,status,company_id,customer_id,owner_id,doc_date,amount,tax_rate,
      title,remark,payload,parent_id,root_id,created_at,updated_at FROM documents
      WHERE ${where.join(' AND ')} ORDER BY id`, ...ownerParam);
    return {
      kind: 'jizhong-backup',
      version: 1,
      at: nowISO(),
      companies: all('SELECT * FROM companies ORDER BY id'),
      customers: all(`SELECT * FROM customers${owner ? ' WHERE created_by=?' : ''} ORDER BY id`, ...(owner ? [owner] : [])),
      products: all(`SELECT * FROM products${ownerSql} ORDER BY id`, ...ownerParam),
      documents: docs.map((d) => ({ ...d, payload: JSON.parse(d.payload || '{}') })),
      note: '本文件只含结构化数据；上传的文件实体请一并备份 data/files 目录。',
    };
  }, { roles: ['admin'] });

  /* ---------- 编号预览 ---------- */  router.get('/api/number/next', (ctx) => {
    const companyId = num(ctx.query.get('company_id'));
    const company = get('SELECT * FROM companies WHERE id=?', companyId) || get('SELECT * FROM companies ORDER BY id LIMIT 1');
    // 只预览，不落序号；正式创建时由事务分配
    return { doc_no: peekNextNo(company.code) };
  });
}
