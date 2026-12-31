/* 应收 · 回款
   应收：该收的钱（多由合同派生，也可手工建）；回款：实际到账的一笔，可同时冲抵多张应收。
   已收 / 未收永远由 payment_allocs 汇总得到，不冗余存字段，改单删单不会留下对不上的数。 */
import { all, get, run, tx } from '../db.js';
import { audit } from '../auth.js';
import { bad, notFound, num, str, nowISO, money, today, text } from '../util.js';
import { requestedOwner, assertOwner, isAdmin } from '../scope.js';
import { softDeleteFile } from '../recycle.js';

const ROLES = ['admin', 'sales'];
export const METHOD_LABEL = {
  bank: '银行转账', cash: '现金', acceptance: '承兑汇票', wechat: '微信', alipay: '支付宝', check: '支票', other: '其他',
};
export const INVOICE_TYPE_LABEL = { general: '普票', special: '专票' };

/* 一张应收 + 已收金额 + 开票合计：LEFT JOIN 核销明细后按 r.id 聚合 */
const R_SELECT = `SELECT r.id,r.customer_id,r.source,r.document_id,r.title,r.amount,r.due_date,r.invoice_no,r.invoiced,r.note,
    r.owner_id,r.created_at,r.updated_at,
    COALESCE(c.name,'') AS customer_name, COALESCE(u.name,'') AS owner_name,
    COALESCE(d.doc_no,'') AS doc_no, COALESCE(d.type,'') AS doc_type,
    COALESCE(SUM(pa.amount),0) AS received,
    COALESCE((SELECT SUM(ri.amount) FROM receivable_invoices ri WHERE ri.receivable_id=r.id),0) AS invoice_total,
    (SELECT COUNT(*) FROM receivable_invoices ri WHERE ri.receivable_id=r.id) AS invoice_count,
    (SELECT COUNT(*) FROM receivable_invoices ri JOIN files f ON f.id=ri.invoice_file_id AND f.deleted_at IS NULL WHERE ri.receivable_id=r.id) AS invoice_file_count,
    COALESCE((SELECT GROUP_CONCAT(ri.invoice_no,'、') FROM receivable_invoices ri WHERE ri.receivable_id=r.id AND ri.invoice_no<>''),'') AS invoice_nos
  FROM receivables r
  LEFT JOIN customers c ON c.id=r.customer_id
  LEFT JOIN users u ON u.id=r.owner_id
  LEFT JOIN documents d ON d.id=r.document_id AND d.deleted_at IS NULL
  LEFT JOIN payment_allocs pa ON pa.receivable_id=r.id`;

function shapeReceivable(row) {
  const amount = money(row.amount);
  const received = money(row.received);
  const outstanding = money(Math.max(0, amount - received));
  const invoiceTotal = money(row.invoice_total);
  let invoice_status = 'none';
  if (invoiceTotal > 0.004) invoice_status = invoiceTotal >= amount - 0.004 ? 'full' : 'partial';
  let status = 'open';
  if (received > 0) status = outstanding > 0 ? 'partial' : 'paid';
  /* 已结清的不算逾期；没约定回款日的也不算 */
  const overdue = status !== 'paid' && !!row.due_date && row.due_date < today();
  const hasInvoiceFile = (Number(row.invoice_file_count) || 0) > 0;
  return {
    ...row,
    invoiced: invoice_status === 'full',
    invoice_status,
    invoice_total: invoiceTotal,
    invoice_remaining: money(Math.max(0, amount - invoiceTotal)),
    invoice_count: Number(row.invoice_count) || 0,
    has_invoice_file: hasInvoiceFile,
    /* 已结清且已上传发票：删除（应收 / 发票 / 回款）只允许管理员操作 */
    locked: status === 'paid' && hasInvoiceFile,
    amount, received, outstanding, status, overdue,
  };
}

/** 某张应收是否已结清且已上传发票（只有管理员能删除） */
function receivableLocked(receivableId) {
  const row = get(`${R_SELECT} WHERE r.id=? AND r.deleted_at IS NULL GROUP BY r.id`, receivableId);
  return !!row && shapeReceivable(row).locked;
}

function receivableInvoices(receivableId) {
  return all(`SELECT ri.*, f.name AS file_name, f.mime AS file_mime, f.size AS file_size
      FROM receivable_invoices ri LEFT JOIN files f ON f.id=ri.invoice_file_id AND f.deleted_at IS NULL
      WHERE ri.receivable_id=? ORDER BY ri.invoice_date DESC, ri.id DESC`, receivableId)
    .map((x) => {
      const hasFile = !!x.file_name;
      return {
        ...x,
        amount: money(x.amount),
        invoice_type_label: INVOICE_TYPE_LABEL[x.invoice_type] || x.invoice_type,
        file_id: hasFile ? x.invoice_file_id : null,
        file_name: x.file_name || '',
        file_mime: x.file_mime || '',
        file_size: hasFile ? Number(x.file_size) || 0 : 0,
      };
    });
}

/** 校验开票附件：必须是当前账号能用的、未删除的文件 */
function invoiceFileFor(ctx, fileId) {
  const fid = num(fileId);
  if (!fid) return null;
  const f = get('SELECT * FROM files WHERE id=? AND deleted_at IS NULL', fid);
  if (!f) return null;
  if (!isAdmin(ctx.user) && Number(f.owner_id) !== Number(ctx.user.id)) throw bad('只能使用自己上传的发票文件');
  return f;
}

function requireInvoiceFile(ctx, fileId) {
  const f = invoiceFileFor(ctx, fileId);
  if (!f) throw bad('设置已开发票需要上传发票文件');
  return f;
}

/** 开票记录删除后，把不再被引用的发票文件移入回收站 */
function recycleInvoiceFiles(fileIds, userId) {
  const seen = new Set();
  for (const raw of fileIds || []) {
    const fid = num(raw);
    if (!fid || seen.has(fid)) continue;
    seen.add(fid);
    const used = get('SELECT COUNT(*) AS c FROM receivable_invoices WHERE invoice_file_id=?', fid).c;
    if (!used) softDeleteFile(fid, userId);
  }
}

function invoiceSum(receivableId, excludeId) {
  const row = get(`SELECT COALESCE(SUM(amount),0) AS s FROM receivable_invoices WHERE receivable_id=?${excludeId ? ' AND id<>?' : ''}`,
    ...(excludeId ? [receivableId, excludeId] : [receivableId]));
  return money(row ? row.s : 0);
}

/** 老列 receivables.invoiced 保持和开票明细一致（仅作兼容，读取一律按明细汇总） */
function syncLegacyInvoiced(receivableId) {
  const r = get('SELECT amount FROM receivables WHERE id=?', receivableId);
  if (!r) return;
  const sum = invoiceSum(receivableId);
  run('UPDATE receivables SET invoiced=? WHERE id=?', sum > 0.004 && sum >= money(r.amount) - 0.004 ? 1 : 0, receivableId);
}

function receivableOne(id) {
  const row = get(`${R_SELECT} WHERE r.id=? AND r.deleted_at IS NULL GROUP BY r.id`, id);
  if (!row) return null;
  return { ...shapeReceivable(row), invoices: receivableInvoices(row.id) };
}

/** 应收列表 / 导出共用的筛选条件（关键词含发票号、开票状态） */
function receivableFilter(q, owner) {
  const where = ['r.deleted_at IS NULL'];
  const params = [];
  if (owner) { where.push('r.owner_id=?'); params.push(owner); }
  if (q) {
    const customerId = num(q.get('customer_id'));
    if (customerId) { where.push('r.customer_id=?'); params.push(customerId); }
    const from = q.get('from');
    const to = q.get('to');
    if (from) { where.push('r.due_date>=?'); params.push(from); }
    if (to) { where.push('r.due_date<=?'); params.push(to); }
    const kw = String(q.get('q') || '').trim();
    if (kw) {
      where.push(`(c.name LIKE ? OR r.title LIKE ? OR d.doc_no LIKE ? OR r.note LIKE ? OR r.invoice_no LIKE ?
        OR EXISTS (SELECT 1 FROM receivable_invoices ri WHERE ri.receivable_id=r.id AND ri.invoice_no LIKE ?))`);
      const like = `%${kw}%`;
      params.push(like, like, like, like, like, like);
    }
  }
  return { where, params };
}

function filterReceivableList(list, q) {
  let out = list;
  if (q) {
    const st = String(q.get('st') || '');
    if (st === 'unpaid') out = out.filter((r) => r.status !== 'paid');
    else if (st === 'overdue') out = out.filter((r) => r.overdue);
    else if (st === 'paid') out = out.filter((r) => r.status === 'paid');
    const inv = String(q.get('inv') || '');
    if (inv === 'yes') out = out.filter((r) => r.invoice_status === 'full');
    else if (inv === 'partial') out = out.filter((r) => r.invoice_status === 'partial');
    else if (inv === 'no') out = out.filter((r) => r.invoice_status === 'none');
  }
  return out;
}

/** 某张应收当前还能核销多少（编辑回款时要先把它自己的旧分摊排除掉） */
function openAmount(receivableId, excludePaymentId) {
  const r = get('SELECT amount FROM receivables WHERE id=? AND deleted_at IS NULL', receivableId);
  if (!r) return null;
  const used = get(`SELECT COALESCE(SUM(amount),0) AS s FROM payment_allocs
    WHERE receivable_id=?${excludePaymentId ? ' AND payment_id<>?' : ''}`,
    ...(excludePaymentId ? [receivableId, excludePaymentId] : [receivableId]));
  return money(Math.max(0, money(r.amount) - money(used.s)));
}

/** 校验并整理核销明细；传空数组表示按到期日先后自动冲抵 */
function buildAllocs(customerId, amount, raw, excludePaymentId) {
  if (!Array.isArray(raw) || !raw.length) {
    const rows = all(`SELECT r.id,r.amount,r.due_date,COALESCE(SUM(pa.amount),0) AS received
      FROM receivables r LEFT JOIN payment_allocs pa ON pa.receivable_id=r.id
      WHERE r.deleted_at IS NULL AND r.customer_id=?
      GROUP BY r.id ORDER BY CASE WHEN r.due_date IS NULL OR r.due_date='' THEN 1 ELSE 0 END, r.due_date, r.id`, customerId);
    const out = [];
    let left = amount;
    for (const r of rows) {
      if (left <= 0.004) break;
      const open = money(money(r.amount) - money(r.received));
      if (open <= 0.004) continue;
      const take = Math.min(open, left);
      out.push({ receivable_id: r.id, amount: money(take) });
      left = money(left - take);
    }
    return out;
  }
  const out = [];
  const seen = new Set();
  let sum = 0;
  for (const it of raw.slice(0, 200)) {
    const rid = num(it && it.receivable_id);
    const amt = money(it && it.amount);
    if (!rid || !(amt > 0)) continue;
    if (seen.has(rid)) throw bad('同一张应收不能在一笔回款里出现两次');
    seen.add(rid);
    const r = get('SELECT id,customer_id FROM receivables WHERE id=? AND deleted_at IS NULL', rid);
    if (!r) throw bad('核销的应收单不存在或已删除');
    if (Number(r.customer_id) !== Number(customerId)) throw bad('核销的应收不属于所选客户');
    const open = openAmount(rid, excludePaymentId);
    if (amt > open + 0.004) throw bad(`核销金额超过未收余额（该应收还剩 ￥${open.toFixed(2)}）`);
    out.push({ receivable_id: rid, amount: amt });
    sum = money(sum + amt);
  }
  if (sum > amount + 0.004) throw bad(`核销合计 ￥${sum.toFixed(2)} 超过了回款金额 ￥${amount.toFixed(2)}`);
  return out;
}

function paymentOne(id) {
  const p = get(`SELECT p.*, COALESCE(c.name,'') AS customer_name, u.name AS owner_name
    FROM payments p LEFT JOIN customers c ON c.id=p.customer_id LEFT JOIN users u ON u.id=p.owner_id
    WHERE p.id=? AND p.deleted_at IS NULL`, id);
  if (!p) return null;
  /* 每笔核销带出对应应收的当前状态，方便编辑时一眼看到冲的是哪张 */
  p.allocs = all(`SELECT pa.id,pa.receivable_id,pa.amount AS alloc_amount,
      COALESCE(r.title,'') AS title, COALESCE(d.doc_no,'') AS doc_no, r.amount AS receivable_amount
    FROM payment_allocs pa LEFT JOIN receivables r ON r.id=pa.receivable_id
    LEFT JOIN documents d ON d.id=r.document_id AND d.deleted_at IS NULL
    WHERE pa.payment_id=? ORDER BY pa.id`, id);
  p.method_label = METHOD_LABEL[p.method] || p.method;
  return p;
}

export function register(router) {
  /* ---------------- 汇总 ---------------- */
  router.get('/api/finance/overview', (ctx) => {
    const owner = requestedOwner(ctx.user, ctx.query);
    const oc = owner ? ' AND r.owner_id=?' : '';
    const ocp = owner ? ' AND p.owner_id=?' : '';
    const rows = all(`${R_SELECT} WHERE r.deleted_at IS NULL${oc} GROUP BY r.id`, ...(owner ? [owner] : []));
    const list = rows.map(shapeReceivable);

    const stat = { total: 0, received: 0, outstanding: 0, overdueAmount: 0, overdueCount: 0, count: list.length, open: 0, partial: 0, paid: 0, invoicedCount: 0, partialInvoicedCount: 0, uninvoicedCount: 0, invoicedTotal: 0, uninvoicedAmount: 0 };
    const byCustomer = new Map();
    for (const r of list) {
      if (r.invoice_status === 'full') stat.invoicedCount += 1;
      else if (r.invoice_status === 'partial') stat.partialInvoicedCount += 1;
      else stat.uninvoicedCount += 1;
      stat.invoicedTotal = money(stat.invoicedTotal + r.invoice_total);
      stat.uninvoicedAmount = money(stat.uninvoicedAmount + r.invoice_remaining);
      stat.total = money(stat.total + r.amount);
      stat.received = money(stat.received + r.received);
      stat.outstanding = money(stat.outstanding + r.outstanding);
      if (r.status === 'paid') stat.paid += 1;
      else if (r.status === 'partial') stat.partial += 1;
      else stat.open += 1;
      if (r.overdue) {
        stat.overdueCount += 1;
        stat.overdueAmount = money(stat.overdueAmount + r.outstanding);
      }
      const key = r.customer_id || 0;
      const c = byCustomer.get(key) || { customer_id: key, customer_name: r.customer_name || '（未填客户）', total: 0, received: 0, outstanding: 0, overdue: 0, count: 0 };
      c.total = money(c.total + r.amount);
      c.received = money(c.received + r.received);
      c.outstanding = money(c.outstanding + r.outstanding);
      if (r.overdue) c.overdue = money(c.overdue + r.outstanding);
      c.count += 1;
      byCustomer.set(key, c);
    }

    /* 预收余额 = 收到的钱 − 已经核销掉的钱（多打的部分挂在客户名下，下次录回款可以直接冲） */
    const paidIn = get(`SELECT COALESCE(SUM(p.amount),0) AS s FROM payments p WHERE p.deleted_at IS NULL${ocp}`, ...(owner ? [owner] : [])).s;
    const alloced = get(`SELECT COALESCE(SUM(pa.amount),0) AS s FROM payment_allocs pa
      JOIN receivables r ON r.id=pa.receivable_id WHERE r.deleted_at IS NULL${oc}`, ...(owner ? [owner] : [])).s;
    const month = `${today().slice(0, 8)}01`;
    const monthReceived = get(`SELECT COALESCE(SUM(p.amount),0) AS s FROM payments p
      WHERE p.deleted_at IS NULL AND p.pay_date>=?${ocp}`, month, ...(owner ? [owner] : [])).s;

    return {
      ...stat,
      prepaid: money(money(paidIn) - money(alloced)),
      monthReceived: money(monthReceived),
      customers: [...byCustomer.values()].sort((a, b) => b.outstanding - a.outstanding),
    };
  }, { roles: ROLES });

  /* ---------------- 应收台账 ---------------- */
  router.get('/api/receivables', (ctx) => {
    const q = ctx.query;
    const owner = requestedOwner(ctx.user, q);
    const { where, params } = receivableFilter(q, owner);
    const rows = all(`${R_SELECT} WHERE ${where.join(' AND ')} GROUP BY r.id
      ORDER BY CASE WHEN COALESCE(SUM(pa.amount),0) >= r.amount THEN 1 ELSE 0 END,
        CASE WHEN r.due_date IS NULL OR r.due_date='' THEN 1 ELSE 0 END,
        r.due_date, r.id DESC`, ...params);
    return filterReceivableList(rows.map(shapeReceivable), q);
  }, { roles: ROLES });

  /* 可导入的应收来源：①「交货中 / 已完成」的销售合同；②「已确认」的报价单，但已经生成过销售合同的报价单不再列（统一走合同生成应收）。
     还要求有金额、有客户、还没生成过应收。必须排在 /api/receivables/:id 前面，
     否则 contract-candidates 会被当成 id。 */
  const CAND_DOC_WHERE = `((d.type='contract' AND d.status IN ('delivering','completed'))
      OR (d.type='quote' AND d.status='accepted'
        AND NOT EXISTS (SELECT 1 FROM documents ct WHERE ct.type='contract' AND ct.deleted_at IS NULL
          AND (ct.parent_id=d.id OR ct.root_id=d.id))))`;
  router.get('/api/receivables/contract-candidates', (ctx) => {
    const owner = requestedOwner(ctx.user, ctx.query);
    const where = [CAND_DOC_WHERE, 'd.deleted_at IS NULL',
      'd.amount>0', 'd.customer_id IS NOT NULL',
      'NOT EXISTS (SELECT 1 FROM receivables r WHERE r.document_id=d.id AND r.deleted_at IS NULL)'];
    const params = [];
    if (owner) { where.push('d.owner_id=?'); params.push(owner); }
    return all(`SELECT d.id,d.type,d.doc_no,d.title,d.amount,d.doc_date,d.status,COALESCE(c.name,'') AS customer_name
      FROM documents d LEFT JOIN customers c ON c.id=d.customer_id
      WHERE ${where.join(' AND ')} ORDER BY d.doc_date DESC, d.id DESC LIMIT 300`, ...params);
  }, { roles: ROLES });

  router.get('/api/receivables/:id', (ctx) => {
    const row = receivableOne(Number(ctx.params.id));
    assertOwner(ctx.user, row);
    return row;
  }, { roles: ROLES });

  router.post('/api/receivables', (ctx) => {
    const b = ctx.body || {};
    const amount = money(b.amount);
    if (!(amount > 0)) throw bad('应收金额要大于 0');
    const customerId = num(b.customer_id);
    const cust = customerId ? get('SELECT id FROM customers WHERE id=?', customerId) : null;
    if (!cust) throw bad('请选择客户');
    const docId = num(b.document_id) || null;
    if (docId) {
      const d = get('SELECT id,owner_id FROM documents WHERE id=? AND deleted_at IS NULL', docId);
      if (!d) throw bad('关联单据不存在');
      if (!isAdmin(ctx.user) && Number(d.owner_id) !== Number(ctx.user.id)) throw bad('关联单据不属于当前账号');
      if (get('SELECT id FROM receivables WHERE document_id=? AND deleted_at IS NULL', docId)) {
        throw bad('这张单据已经生成过应收了');
      }
    }
    const now = nowISO();
    /* 勾了「已开发票」就必须带一张发票文件 */
    const invFile = b.invoiced ? requireInvoiceFile(ctx, b.invoice_file_id) : null;
    const invDate = str(b.invoice_date, 20) || today();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(invDate)) throw bad('开票日期格式应为 YYYY-MM-DD');
    const invType = INVOICE_TYPE_LABEL[b.invoice_type] ? b.invoice_type : 'general';
    const id = run(`INSERT INTO receivables (customer_id,source,document_id,title,amount,due_date,invoice_no,invoiced,note,owner_id,created_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      customerId, docId ? 'contract' : 'manual', docId, str(b.title, 120), amount, str(b.due_date, 20),
      str(b.invoice_no, 60), b.invoiced ? 1 : 0, str(b.note, 500), ctx.user.id, now, now).lastId;
    /* 新建时勾了「已开票」就直接记一条整额开票明细（带发票类型、日期和上传的发票文件） */
    if (b.invoiced) {
      run(`INSERT INTO receivable_invoices (receivable_id,invoice_no,invoice_type,amount,invoice_date,note,invoice_file_id,owner_id,created_at,updated_at)
        VALUES (?,?,?,?,?,?,?,?,?,?)`, id, str(b.invoice_no, 60), invType, amount, invDate, '', invFile.id, ctx.user.id, now, now);
      syncLegacyInvoiced(id);
    }
    audit(ctx.user.id, 'ar.create', String(id), `客户#${customerId} ￥${amount}`, ctx.req.socket.remoteAddress);
    return receivableOne(id);
  }, { roles: ROLES });

  router.put('/api/receivables/:id', (ctx) => {
    const row = assertOwner(ctx.user, get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', Number(ctx.params.id)));
    const b = ctx.body || {};
    const current = receivableOne(row.id);
    if (b.invoiced === false && !isAdmin(ctx.user) && current.locked) {
      throw bad('这张应收已结清且已上传发票，开票记录只能由管理员删除');
    }
    const amount = b.amount == null ? current.amount : money(b.amount);
    if (!(amount > 0)) throw bad('应收金额要大于 0');
    if (amount < current.received) throw bad(`这张应收已经收到 ￥${current.received.toFixed(2)}，金额不能改到比已收还少`);
    const invoiceTotal = invoiceSum(row.id);
    if (invoiceTotal > amount + 0.004) throw bad(`这张应收已经开票 ￥${invoiceTotal.toFixed(2)}，金额不能改到比已开票还少`);
    /* 先校验开票附件与日期，避免应收已更新后才发现开票失败 */
    let legacyInv = null;
    if (b.invoiced === true) {
      const remain = money(amount - invoiceTotal);
      if (remain > 0.004) {
        const invFile = requireInvoiceFile(ctx, b.invoice_file_id);
        const invDate = str(b.invoice_date, 20) || today();
        if (!/^\d{4}-\d{2}-\d{2}$/.test(invDate)) throw bad('开票日期格式应为 YYYY-MM-DD');
        const invType = INVOICE_TYPE_LABEL[b.invoice_type] ? b.invoice_type : 'general';
        legacyInv = { remain, invFile, invDate, invType };
      }
    }
    run('UPDATE receivables SET title=?,amount=?,due_date=?,invoice_no=?,invoiced=?,note=?,updated_at=? WHERE id=?',
      b.title == null ? row.title : str(b.title, 120), amount,
      b.due_date == null ? row.due_date : str(b.due_date, 20),
      b.invoice_no == null ? row.invoice_no : str(b.invoice_no, 60),
      b.invoiced == null ? (row.invoiced ? 1 : 0) : (b.invoiced ? 1 : 0),
      b.note == null ? row.note : str(b.note, 500), nowISO(), row.id);
    /* 兼容旧客户端：传 invoiced=true 补一条整额开票（必须带发票文件）；false 清空开票明细 */
    if (b.invoiced != null) {
      const now = nowISO();
      if (b.invoiced) {
        if (legacyInv) {
          run(`INSERT INTO receivable_invoices (receivable_id,invoice_no,invoice_type,amount,invoice_date,note,invoice_file_id,owner_id,created_at,updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?)`, row.id, b.invoice_no != null ? str(b.invoice_no, 60) : str(row.invoice_no, 60), legacyInv.invType, legacyInv.remain, legacyInv.invDate, '', legacyInv.invFile.id, row.owner_id || ctx.user.id, now, now);
        }
      } else {
        const oldFiles = all('SELECT invoice_file_id FROM receivable_invoices WHERE receivable_id=?', row.id).map((x) => x.invoice_file_id);
        run('DELETE FROM receivable_invoices WHERE receivable_id=?', row.id);
        recycleInvoiceFiles(oldFiles, ctx.user.id);
      }
      syncLegacyInvoiced(row.id);
    }
    audit(ctx.user.id, 'ar.update', String(row.id), `￥${amount}`, ctx.req.socket.remoteAddress);
    return receivableOne(row.id);
  }, { roles: ROLES });

  router.del('/api/receivables/:id', (ctx) => {
    const row = assertOwner(ctx.user, get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', Number(ctx.params.id)));
    const current = receivableOne(row.id);
    const adminOverride = isAdmin(ctx.user) && current.locked;
    if (!isAdmin(ctx.user) && current.locked) throw bad('这张应收已结清且已上传发票，只有管理员可以删除');
    const used = get('SELECT COUNT(*) AS c FROM payment_allocs WHERE receivable_id=?', row.id).c;
    if (used && !adminOverride) throw bad('这张应收已经有回款核销，先把对应的回款记录删掉再删应收');
    const oldFiles = [];
    tx(() => {
      if (adminOverride) {
        /* 管理员删除已结清且已开票的应收：同时解除回款核销并把发票移入回收站 */
        run('DELETE FROM payment_allocs WHERE receivable_id=?', row.id);
        for (const x of all('SELECT invoice_file_id FROM receivable_invoices WHERE receivable_id=?', row.id)) {
          if (x.invoice_file_id) oldFiles.push(x.invoice_file_id);
        }
        run('DELETE FROM receivable_invoices WHERE receivable_id=?', row.id);
      }
      run('UPDATE receivables SET deleted_at=?,deleted_by=? WHERE id=?', nowISO(), ctx.user.id, row.id);
    });
    if (oldFiles.length) recycleInvoiceFiles(oldFiles, ctx.user.id);
    audit(ctx.user.id, 'ar.delete', String(row.id), adminOverride ? `${row.title}（管理员删除已结清且已开票应收，解除 ${used} 笔核销）` : row.title, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: ROLES });

  /* ---------------- 开票登记（一张应收可分多次开票） ---------------- */
  router.post('/api/receivables/:id/invoices', (ctx) => {
    const row = assertOwner(ctx.user, get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', Number(ctx.params.id)));
    const b = ctx.body || {};
    const used = invoiceSum(row.id);
    const remain = money(money(row.amount) - used);
    const amount = b.amount == null ? remain : money(b.amount);
    if (!(amount > 0.004)) throw bad('开票金额要大于 0');
    if (amount > remain + 0.004) throw bad(`开票金额超过了未开票余额（还可开 ￥${remain.toFixed(2)}）`);
    const invoiceDate = str(b.invoice_date, 20) || today();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(invoiceDate)) throw bad('开票日期格式应为 YYYY-MM-DD');
    const type = INVOICE_TYPE_LABEL[b.invoice_type] ? b.invoice_type : 'general';
    const invFile = requireInvoiceFile(ctx, b.invoice_file_id);
    const now = nowISO();
    const iid = run(`INSERT INTO receivable_invoices (receivable_id,invoice_no,invoice_type,amount,invoice_date,note,invoice_file_id,owner_id,created_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?)`,
      row.id, str(b.invoice_no, 60), type, amount, invoiceDate, str(b.note, 200), invFile.id, row.owner_id || ctx.user.id, now, now).lastId;
    syncLegacyInvoiced(row.id);
    audit(ctx.user.id, 'ar.invoice.add', String(iid), `应收#${row.id} ￥${amount} ${INVOICE_TYPE_LABEL[type]} 附件:${invFile.name}`, ctx.req.socket.remoteAddress);
    return receivableOne(row.id);
  }, { roles: ROLES });

  /* 给已有开票记录补传 / 更换发票文件（老数据或迁移记录用） */
  router.put('/api/receivable-invoices/:id/file', (ctx) => {
    const inv = get('SELECT * FROM receivable_invoices WHERE id=?', Number(ctx.params.id));
    if (!inv) throw notFound('开票记录不存在');
    const row = assertOwner(ctx.user, get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', inv.receivable_id));
    const invFile = requireInvoiceFile(ctx, (ctx.body || {}).invoice_file_id);
    run('UPDATE receivable_invoices SET invoice_file_id=?, updated_at=? WHERE id=?', invFile.id, nowISO(), inv.id);
    audit(ctx.user.id, 'ar.invoice.file', String(inv.id), `应收#${row.id} 附件:${invFile.name}`, ctx.req.socket.remoteAddress);
    return receivableOne(row.id);
  }, { roles: ROLES });

  router.del('/api/receivable-invoices/:id', (ctx) => {
    const inv = get('SELECT * FROM receivable_invoices WHERE id=?', Number(ctx.params.id));
    if (!inv) throw notFound('开票记录不存在');
    const row = assertOwner(ctx.user, get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', inv.receivable_id));
    if (!isAdmin(ctx.user) && receivableLocked(row.id)) throw bad('这张应收已结清且已上传发票，发票只能由管理员删除');
    run('DELETE FROM receivable_invoices WHERE id=?', inv.id);
    recycleInvoiceFiles([inv.invoice_file_id], ctx.user.id);
    syncLegacyInvoiced(row.id);
    audit(ctx.user.id, 'ar.invoice.del', String(inv.id), `应收#${row.id} ￥${money(inv.amount)} ${inv.invoice_no || ''}`.trim(), ctx.req.socket.remoteAddress);
    return receivableOne(row.id);
  }, { roles: ROLES });

  /* 批量操作：标为未开票（清空开票明细）/ 删除；「标为已开票」需要逐张上传发票文件，走开票登记接口 */
  router.post('/api/receivables/batch', (ctx) => {
    const b = ctx.body || {};
    const action = String(b.action || '');
    if (action === 'invoice') throw bad('标为已开票需要上传发票文件，请逐张点「开票」登记');
    if (!['uninvoice', 'delete'].includes(action)) throw bad('不支持的批量操作');
    const ids = [...new Set((Array.isArray(b.ids) ? b.ids : []).map((x) => num(x)).filter(Boolean))];
    if (!ids.length) throw bad('先勾选要操作的应收');
    const now = nowISO();
    let done = 0;
    let skipped = 0;
    let removed = 0;
    let locked = 0;
    const oldFiles = [];
    tx(() => {
      for (const id of ids) {
        const row = get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', id);
        if (!row) { skipped += 1; continue; }
        if (!isAdmin(ctx.user) && Number(row.owner_id) !== Number(ctx.user.id)) { skipped += 1; continue; }
        const isLocked = receivableLocked(row.id);
        if (!isAdmin(ctx.user) && isLocked) { skipped += 1; locked += 1; continue; }
        if (action === 'uninvoice') {
          const invs = all('SELECT id,invoice_file_id FROM receivable_invoices WHERE receivable_id=?', row.id);
          if (!invs.length) { skipped += 1; continue; }
          for (const x of invs) if (x.invoice_file_id) oldFiles.push(x.invoice_file_id);
          run('DELETE FROM receivable_invoices WHERE receivable_id=?', row.id);
          syncLegacyInvoiced(row.id);
          done += 1;
          removed += invs.length;
        } else {
          const used = get('SELECT COUNT(*) AS c FROM payment_allocs WHERE receivable_id=?', row.id).c;
          const adminOverride = isAdmin(ctx.user) && isLocked;
          if (used && !adminOverride) { skipped += 1; continue; }
          if (adminOverride) {
            run('DELETE FROM payment_allocs WHERE receivable_id=?', row.id);
            for (const x of all('SELECT invoice_file_id FROM receivable_invoices WHERE receivable_id=?', row.id)) {
              if (x.invoice_file_id) oldFiles.push(x.invoice_file_id);
            }
            run('DELETE FROM receivable_invoices WHERE receivable_id=?', row.id);
          }
          run('UPDATE receivables SET deleted_at=?, deleted_by=? WHERE id=?', now, ctx.user.id, row.id);
          done += 1;
        }
      }
    });
    recycleInvoiceFiles(oldFiles, ctx.user.id);
    const label = action === 'uninvoice' ? '批量标为未开票' : '批量删除应收';
    audit(ctx.user.id, action === 'delete' ? 'ar.batch.delete' : 'ar.batch.uninvoice', ids.join(','), `${label} 成功 ${done}，跳过 ${skipped}${locked ? `（已结清且已开票仅管理员可操作 ${locked}）` : ''}`, ctx.req.socket.remoteAddress);
    return { action, done, skipped, removed, locked };
  }, { roles: ROLES });

  /* 从销售合同 / 已确认报价单批量生成应收：跳过已取消、金额为 0、已生成过的；已生成合同的报价单不参与 */
  router.post('/api/receivables/from-contracts', (ctx) => {
    const b = ctx.body || {};
    const ids = Array.isArray(b.ids) ? b.ids.map((x) => num(x)).filter(Boolean) : [];
    const owner = requestedOwner(ctx.user, ctx.query);
    const where = [CAND_DOC_WHERE, 'd.deleted_at IS NULL',
      'd.amount>0', 'd.customer_id IS NOT NULL',
      'NOT EXISTS (SELECT 1 FROM receivables r WHERE r.document_id=d.id AND r.deleted_at IS NULL)'];
    const params = [];
    if (ids.length) { where.push(`d.id IN (${ids.map(() => '?').join(',')})`); params.push(...ids); }
    if (owner) { where.push('d.owner_id=?'); params.push(owner); }
    const rows = all(`SELECT d.id,d.type,d.doc_no,d.title,d.amount,d.doc_date,d.customer_id,d.owner_id
      FROM documents d WHERE ${where.join(' AND ')} ORDER BY d.doc_date, d.id`, ...params);
    const now = nowISO();
    tx(() => {
      for (const d of rows) {
        const isQuote = d.type === 'quote';
        run(`INSERT INTO receivables (customer_id,source,document_id,title,amount,due_date,invoice_no,note,owner_id,created_at,updated_at)
          VALUES (?,?,?,?,?,'','','',?,?,?)`,
          d.customer_id, isQuote ? 'quote' : 'contract', d.id,
          str(d.title, 120) || `${isQuote ? '报价应收' : '合同应收'} ${d.doc_no}`, money(d.amount),
          d.owner_id || ctx.user.id, now, now);
      }
    });
    audit(ctx.user.id, 'ar.import', 'document', `${rows.length} 张合同 / 已确认报价单 → 应收`, ctx.req.socket.remoteAddress);
    return { created: rows.length };
  }, { roles: ROLES });

  /* ---------------- 回款记录 ---------------- */
  router.get('/api/payments', (ctx) => {
    const q = ctx.query;
    const owner = requestedOwner(ctx.user, q);
    const where = ['p.deleted_at IS NULL'];
    const params = [];
    if (owner) { where.push('p.owner_id=?'); params.push(owner); }
    const customerId = num(q.get('customer_id'));
    if (customerId) { where.push('p.customer_id=?'); params.push(customerId); }
    const from = q.get('from');
    const to = q.get('to');
    if (from) { where.push('p.pay_date>=?'); params.push(from); }
    if (to) { where.push('p.pay_date<=?'); params.push(to); }
    const kw = String(q.get('q') || '').trim();
    if (kw) {
      where.push('(c.name LIKE ? OR p.ref_no LIKE ? OR p.account LIKE ? OR p.note LIKE ?)');
      params.push(`%${kw}%`, `%${kw}%`, `%${kw}%`, `%${kw}%`);
    }
    const rows = all(`SELECT p.id,p.customer_id,p.pay_date,p.amount,p.method,p.account,p.ref_no,p.note,p.owner_id,p.created_at,
        p.updated_at,COALESCE(c.name,'') AS customer_name,u.name AS owner_name,
        (SELECT COUNT(*) FROM payment_allocs pa WHERE pa.payment_id=p.id) AS alloc_count,
        EXISTS (SELECT 1 FROM payment_allocs pa JOIN receivables r ON r.id=pa.receivable_id AND r.deleted_at IS NULL
          WHERE pa.payment_id=p.id
            AND (SELECT COALESCE(SUM(pa2.amount),0) FROM payment_allocs pa2 WHERE pa2.receivable_id=r.id) >= r.amount - 0.004
            AND EXISTS (SELECT 1 FROM receivable_invoices ri JOIN files f ON f.id=ri.invoice_file_id AND f.deleted_at IS NULL WHERE ri.receivable_id=r.id)
        ) AS locked
      FROM payments p LEFT JOIN customers c ON c.id=p.customer_id LEFT JOIN users u ON u.id=p.owner_id
      WHERE ${where.join(' AND ')} ORDER BY p.pay_date DESC, p.id DESC LIMIT 1000`, ...params);
    return rows.map((p) => ({ ...p, locked: !!p.locked, amount: money(p.amount), method_label: METHOD_LABEL[p.method] || p.method }));
  }, { roles: ROLES });

  router.get('/api/payments/:id', (ctx) => {
    const p = paymentOne(Number(ctx.params.id));
    assertOwner(ctx.user, p);
    return p;
  }, { roles: ROLES });

  router.post('/api/payments', (ctx) => {
    const b = ctx.body || {};
    const amount = money(b.amount);
    if (!(amount > 0)) throw bad('回款金额要大于 0');
    const customerId = num(b.customer_id);
    if (!customerId || !get('SELECT id FROM customers WHERE id=?', customerId)) throw bad('请选择客户');
    const payDate = str(b.pay_date, 20) || today();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(payDate)) throw bad('回款日期格式应为 YYYY-MM-DD');
    const method = METHOD_LABEL[b.method] ? b.method : 'other';
    const now = nowISO();
    const id = tx(() => {
      const pid = run(`INSERT INTO payments (customer_id,pay_date,amount,method,account,ref_no,note,owner_id,created_at,updated_at)
        VALUES (?,?,?,?,?,?,?,?,?,?)`,
        customerId, payDate, amount, method, str(b.account, 120), str(b.ref_no, 80), str(b.note, 500),
        ctx.user.id, now, now).lastId;
      for (const a of buildAllocs(customerId, amount, b.allocs)) {
        run('INSERT INTO payment_allocs (payment_id,receivable_id,amount) VALUES (?,?,?)', pid, a.receivable_id, a.amount);
      }
      return pid;
    });
    audit(ctx.user.id, 'pay.create', String(id), `客户#${customerId} ￥${amount}`, ctx.req.socket.remoteAddress);
    return paymentOne(id);
  }, { roles: ROLES });

  router.put('/api/payments/:id', (ctx) => {
    const old = get('SELECT * FROM payments WHERE id=? AND deleted_at IS NULL', Number(ctx.params.id));
    assertOwner(ctx.user, old);
    const b = ctx.body || {};
    if (b.customer_id != null && num(b.customer_id) !== Number(old.customer_id)) {
      throw bad('回款的客户不能直接改，需要换客户请删掉这笔重录');
    }
    const amount = b.amount == null ? money(old.amount) : money(b.amount);
    if (!(amount > 0)) throw bad('回款金额要大于 0');
    const payDate = b.pay_date == null ? old.pay_date : str(b.pay_date, 20);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(payDate)) throw bad('回款日期格式应为 YYYY-MM-DD');
    const method = b.method == null ? old.method : (METHOD_LABEL[b.method] ? b.method : 'other');
    tx(() => {
      /* 先清掉旧核销再重算：buildAllocs 校验的是「除了这笔以外」的未收余额 */
      run('DELETE FROM payment_allocs WHERE payment_id=?', old.id);
      const allocs = buildAllocs(old.customer_id, amount, b.allocs, old.id);
      run(`UPDATE payments SET pay_date=?,amount=?,method=?,account=?,ref_no=?,note=?,updated_at=? WHERE id=?`,
        payDate, amount, method,
        b.account == null ? old.account : str(b.account, 120),
        b.ref_no == null ? old.ref_no : str(b.ref_no, 80),
        b.note == null ? old.note : str(b.note, 500), nowISO(), old.id);
      for (const a of allocs) {
        run('INSERT INTO payment_allocs (payment_id,receivable_id,amount) VALUES (?,?,?)', old.id, a.receivable_id, a.amount);
      }
    });
    audit(ctx.user.id, 'pay.update', String(old.id), `￥${amount}`, ctx.req.socket.remoteAddress);
    return paymentOne(old.id);
  }, { roles: ROLES });

  router.del('/api/payments/:id', (ctx) => {
    const old = assertOwner(ctx.user, get('SELECT * FROM payments WHERE id=? AND deleted_at IS NULL', Number(ctx.params.id)));
    if (!isAdmin(ctx.user)) {
      const lockedAlloc = get(`SELECT 1 AS x FROM payment_allocs pa
        JOIN receivables r ON r.id=pa.receivable_id AND r.deleted_at IS NULL
        WHERE pa.payment_id=?
          AND (SELECT COALESCE(SUM(pa2.amount),0) FROM payment_allocs pa2 WHERE pa2.receivable_id=r.id) >= r.amount - 0.004
          AND EXISTS (SELECT 1 FROM receivable_invoices ri JOIN files f ON f.id=ri.invoice_file_id AND f.deleted_at IS NULL WHERE ri.receivable_id=r.id)
        LIMIT 1`, old.id);
      if (lockedAlloc) throw bad('这笔回款冲抵的应收已结清且已上传发票，回款只能由管理员删除');
    }
    tx(() => {
      run('DELETE FROM payment_allocs WHERE payment_id=?', old.id);
      run('UPDATE payments SET deleted_at=?,deleted_by=? WHERE id=?', nowISO(), ctx.user.id, old.id);
    });
    audit(ctx.user.id, 'pay.delete', String(old.id), `￥${money(old.amount)}`, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: ROLES });

  /* ---------------- 导出 ---------------- */
  const cell = (v) => {
    const s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  router.get('/api/finance/export', (ctx) => {
    const q = ctx.query;
    const kind = q.get('kind') === 'payments' ? 'payments' : 'receivables';
    const owner = requestedOwner(ctx.user, q);
    const lines = [];
    if (kind === 'receivables') {
      const { where, params } = receivableFilter(q, owner);
      const rows = filterReceivableList(
        all(`${R_SELECT} WHERE ${where.join(' AND ')} GROUP BY r.id ORDER BY r.id DESC`, ...params).map(shapeReceivable),
        q,
      );
      lines.push(['客户', '摘要', '关联单号', '应收金额', '已回款', '未收', '约定回款日', '状态', '开票状态', '已开票金额', '开票明细', '备注', '负责人'].map(cell).join(','));
      for (const r of rows) {
        const invs = receivableInvoices(r.id);
        const invText = invs.map((x) => `${x.invoice_no || '未填票号'}(${x.invoice_type_label},${x.amount.toFixed(2)},${x.invoice_date})`).join('; ');
        const invStatus = r.invoice_status === 'full' ? '已开票' : r.invoice_status === 'partial' ? '部分开票' : '未开票';
        lines.push([
          r.customer_name, r.title || '', r.doc_no || '', r.amount.toFixed(2), r.received.toFixed(2), r.outstanding.toFixed(2),
          r.due_date || '', r.status === 'paid' ? '已结清' : r.overdue ? '已逾期' : r.status === 'partial' ? '部分回款' : '未回款',
          invStatus, r.invoice_total.toFixed(2), invText, r.note || '', r.owner_name || '',
        ].map(cell).join(','));
      }
      audit(ctx.user.id, 'ar.export', 'receivable', `${rows.length} 行`, ctx.req.socket.remoteAddress);
    } else {
      const where = ['p.deleted_at IS NULL'];
      const params = [];
      if (owner) { where.push('p.owner_id=?'); params.push(owner); }
      const rows = all(`SELECT p.*,COALESCE(c.name,'') AS customer_name,u.name AS owner_name,
          (SELECT COUNT(*) FROM payment_allocs pa WHERE pa.payment_id=p.id) AS alloc_count
        FROM payments p LEFT JOIN customers c ON c.id=p.customer_id LEFT JOIN users u ON u.id=p.owner_id
        WHERE ${where.join(' AND ')} ORDER BY p.pay_date DESC, p.id DESC`, ...params);
      lines.push(['回款日期', '客户', '回款金额', '方式', '收款账户', '凭证号', '核销笔数', '备注', '录入人'].map(cell).join(','));
      for (const p of rows) {
        lines.push([
          p.pay_date, p.customer_name, money(p.amount).toFixed(2), METHOD_LABEL[p.method] || p.method,
          p.account || '', p.ref_no || '', p.alloc_count, p.note || '', p.owner_name || '',
        ].map(cell).join(','));
      }
      audit(ctx.user.id, 'pay.export', 'payment', `${rows.length} 行`, ctx.req.socket.remoteAddress);
    }
    const name = `${kind === 'payments' ? '回款记录' : '应收台账'}-${today()}.csv`;
    ctx.res.setHeader('Content-Disposition', `attachment; filename="${kind}.csv"; filename*=UTF-8''${encodeURIComponent(name)}`);
    text(ctx.res, 200, '\uFEFF' + lines.join('\r\n'), 'text/csv; charset=utf-8');
  }, { roles: ROLES });

  /* ---------------- 开票统计（近 12 个月 + 当前未开票余额） ---------------- */
  router.get('/api/finance/invoice-stats', (ctx) => {
    const owner = requestedOwner(ctx.user, ctx.query);
    const rows = all(`${R_SELECT} WHERE r.deleted_at IS NULL${owner ? ' AND r.owner_id=?' : ''} GROUP BY r.id`, ...(owner ? [owner] : []))
      .map(shapeReceivable);
    let total_receivable = 0;
    let invoiced_total = 0;
    let uninvoiced_amount = 0;
    let invoice_count = 0;
    let invoiced_count = 0;
    let partial_count = 0;
    let uninvoiced_count = 0;
    for (const r of rows) {
      total_receivable = money(total_receivable + r.amount);
      invoiced_total = money(invoiced_total + r.invoice_total);
      uninvoiced_amount = money(uninvoiced_amount + r.invoice_remaining);
      invoice_count += r.invoice_count;
      if (r.invoice_status === 'full') invoiced_count += 1;
      else if (r.invoice_status === 'partial') partial_count += 1;
      else uninvoiced_count += 1;
    }
    const ty = Number(today().slice(0, 4));
    const tm = Number(today().slice(5, 7));
    const months = [];
    for (let i = 11; i >= 0; i--) {
      const d = new Date(ty, tm - 1 - i, 1);
      months.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    }
    const invRows = all(`SELECT substr(ri.invoice_date,1,7) AS m, COUNT(*) AS c, COALESCE(SUM(ri.amount),0) AS amt
      FROM receivable_invoices ri JOIN receivables r ON r.id=ri.receivable_id
      WHERE r.deleted_at IS NULL AND ri.invoice_date>=?${owner ? ' AND r.owner_id=?' : ''}
      GROUP BY m`, months[0] + '-01', ...(owner ? [owner] : []));
    const map = Object.fromEntries(invRows.map((x) => [x.m, x]));
    const monthList = months.map((m) => ({
      month: m,
      invoice_amount: map[m] ? money(map[m].amt) : 0,
      invoice_count: map[m] ? map[m].c : 0,
    }));
    const cur = monthList[monthList.length - 1] || { invoice_amount: 0, invoice_count: 0 };
    return {
      months: monthList,
      total_receivable, invoiced_total, uninvoiced_amount, invoice_count,
      invoiced_count, partial_count, uninvoiced_count,
      month_invoiced: cur.invoice_amount, month_invoice_count: cur.invoice_count,
    };
  }, { roles: ROLES });

  /* ---------------- 客户对账单（可打印 / 另存 PDF） ---------------- */
  router.get('/api/finance/statement', (ctx) => {
    const q = ctx.query;
    const customerId = num(q.get('customer_id'));
    if (!customerId) throw bad('请选择客户');
    const owner = requestedOwner(ctx.user, q);
    const cust = get('SELECT id,name FROM customers WHERE id=?', customerId);
    if (!cust) throw notFound('客户不存在');
    const rows = all(`${R_SELECT} WHERE r.deleted_at IS NULL AND r.customer_id=?${owner ? ' AND r.owner_id=?' : ''} GROUP BY r.id
      ORDER BY CASE WHEN r.due_date IS NULL OR r.due_date='' THEN 1 ELSE 0 END, r.due_date, r.id`, customerId, ...(owner ? [owner] : []))
      .map(shapeReceivable);
    const pays = all(`SELECT p.*,u.name AS owner_name FROM payments p LEFT JOIN users u ON u.id=p.owner_id
      WHERE p.deleted_at IS NULL AND p.customer_id=?${owner ? ' AND p.owner_id=?' : ''} ORDER BY p.pay_date DESC, p.id DESC`, customerId, ...(owner ? [owner] : []));
    let tAmt = 0; let tRecv = 0; let tOut = 0; let tInv = 0; let tRemain = 0; let tPay = 0;
    for (const r of rows) {
      tAmt = money(tAmt + r.amount); tRecv = money(tRecv + r.received); tOut = money(tOut + r.outstanding);
      tInv = money(tInv + r.invoice_total); tRemain = money(tRemain + r.invoice_remaining);
    }
    for (const p of pays) tPay = money(tPay + money(p.amount));
    const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const f2 = (n) => money(n).toFixed(2);
    const invStatusText = (r) => (r.invoice_status === 'full' ? '已开票' : r.invoice_status === 'partial' ? '部分开票' : '未开票');
    const arRows = rows.map((r) => {
      const invs = receivableInvoices(r.id);
      const invText = invs.length
        ? invs.map((x) => `${x.invoice_date} ${x.invoice_type_label} ${x.invoice_no || '未填票号'} ￥${x.amount.toFixed(2)}`).join('<br>')
        : '—';
      return `<tr>
        <td>${esc(r.due_date || '—')}</td>
        <td>${esc(r.doc_no || '—')}</td>
        <td>${esc(r.title || '—')}</td>
        <td class="r">${f2(r.amount)}</td>
        <td class="r">${f2(r.received)}</td>
        <td class="r">${f2(r.outstanding)}</td>
        <td>${invStatusText(r)}（已开 ￥${f2(r.invoice_total)}）</td>
        <td class="small">${invText}</td>
      </tr>`;
    }).join('') || '<tr><td colspan="8" class="empty">暂无应收记录</td></tr>';
    const payRows = pays.map((p) => `<tr>
        <td>${esc(p.pay_date)}</td>
        <td class="r">${f2(p.amount)}</td>
        <td>${esc(METHOD_LABEL[p.method] || p.method)}</td>
        <td>${esc(p.ref_no || '—')}</td>
        <td>${esc(p.account || '—')}</td>
        <td>${esc(p.note || '')}</td>
      </tr>`).join('') || '<tr><td colspan="6" class="empty">暂无回款记录</td></tr>';
    const invList = [];
    for (const r of rows) for (const x of receivableInvoices(r.id)) invList.push({ ...x, arTitle: r.title || r.doc_no || '应收' });
    const invRowsHtml = invList.map((x) => `<tr>
        <td>${esc(x.invoice_date)}</td>
        <td>${esc(x.invoice_no || '—')}</td>
        <td>${esc(x.invoice_type_label)}</td>
        <td class="r">${f2(x.amount)}</td>
        <td>${esc(x.arTitle)}</td>
        <td>${esc(x.note || '')}</td>
      </tr>`).join('') || '<tr><td colspan="6" class="empty">暂无开票记录</td></tr>';
    const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><title>对账单-${esc(cust.name)}-${today()}</title>
<style>
  *{box-sizing:border-box} body{font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;margin:0;padding:26px 32px;color:#1f2937;background:#fff}
  .bar{display:flex;justify-content:flex-end;margin-bottom:10px}
  .bar button{padding:7px 16px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;cursor:pointer;font-size:13px}
  h1{font-size:20px;margin:0 0 4px} .sub{color:#6b7280;font-size:12px;margin-bottom:16px}
  .kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin:14px 0 20px}
  .kpi{border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px}
  .kpi b{display:block;font-size:16px;margin-top:4px}.kpi span{font-size:11.5px;color:#6b7280}
  h2{font-size:14px;margin:20px 0 8px;padding-left:8px;border-left:3px solid #2563eb}
  table{width:100%;border-collapse:collapse;font-size:12px}
  th,td{border:1px solid #e5e7eb;padding:6px 7px;text-align:left;vertical-align:top}
  th{background:#f8fafc;font-weight:600} td.r,th.r{text-align:right;white-space:nowrap}
  td.small{font-size:11px;color:#4b5563} td.empty{text-align:center;color:#9ca3af;padding:16px}
  .foot{margin-top:18px;color:#9ca3af;font-size:11px}
  @media print{ .bar{display:none} body{padding:8mm 10mm} @page{size:A4 landscape;margin:8mm} }
</style></head><body>
  <div class="bar"><button onclick="window.print()">打印 / 另存为 PDF</button></div>
  <h1>客户对账单</h1>
  <div class="sub">客户：${esc(cust.name)} · 导出日期：${today()}${owner ? ' · 仅含指定成员名下记录' : ''}</div>
  <div class="kpis">
    <div class="kpi"><span>应收合计</span><b>￥${f2(tAmt)}</b></div>
    <div class="kpi"><span>已回款（核销）</span><b>￥${f2(tRecv)}</b></div>
    <div class="kpi"><span>未收合计</span><b>￥${f2(tOut)}</b></div>
    <div class="kpi"><span>已开票合计</span><b>￥${f2(tInv)}</b></div>
    <div class="kpi"><span>未开票余额</span><b>￥${f2(tRemain)}</b></div>
  </div>
  <h2>一、应收明细（${rows.length} 笔）</h2>
  <table><thead><tr><th>约定回款日</th><th>关联单号</th><th>摘要</th><th class="r">应收</th><th class="r">已回款</th><th class="r">未收</th><th>开票状态</th><th>开票明细</th></tr></thead><tbody>${arRows}</tbody></table>
  <h2>二、开票明细（${invList.length} 张，合计 ￥${f2(tInv)}）</h2>
  <table><thead><tr><th>开票日期</th><th>发票号</th><th>类型</th><th class="r">金额</th><th>对应应收</th><th>备注</th></tr></thead><tbody>${invRowsHtml}</tbody></table>
  <h2>三、回款记录（${pays.length} 笔，合计 ￥${f2(tPay)}）</h2>
  <table><thead><tr><th>回款日期</th><th class="r">金额</th><th>方式</th><th>凭证号</th><th>账户</th><th>备注</th></tr></thead><tbody>${payRows}</tbody></table>
  <div class="foot">说明：已回款（核销）指已冲抵应收的金额；实际回款合计 ￥${f2(tPay)}，差额为预收或跨期核销。</div>
</body></html>`;
    audit(ctx.user.id, 'ar.statement', String(customerId), cust.name, ctx.req.socket.remoteAddress);
    text(ctx.res, 200, html, 'text/html; charset=utf-8');
  }, { roles: ROLES });
}
