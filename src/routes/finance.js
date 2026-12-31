/* 应收 · 回款
   应收：该收的钱（多由合同派生，也可手工建）；回款：实际到账的一笔，可同时冲抵多张应收。
   已收 / 未收永远由 payment_allocs 汇总得到，不冗余存字段，改单删单不会留下对不上的数。 */
import { all, get, run, tx } from '../db.js';
import { audit } from '../auth.js';
import { bad, notFound, num, str, nowISO, money, today, text } from '../util.js';
import { requestedOwner, assertOwner, isAdmin } from '../scope.js';

const ROLES = ['admin', 'sales'];
export const METHOD_LABEL = {
  bank: '银行转账', cash: '现金', acceptance: '承兑汇票', wechat: '微信', alipay: '支付宝', check: '支票', other: '其他',
};

/* 一张应收 + 已收金额：LEFT JOIN 核销明细后按 r.id 聚合 */
const R_SELECT = `SELECT r.id,r.customer_id,r.source,r.document_id,r.title,r.amount,r.due_date,r.invoice_no,r.invoiced,r.note,
    r.owner_id,r.created_at,r.updated_at,
    COALESCE(c.name,'') AS customer_name, COALESCE(u.name,'') AS owner_name,
    COALESCE(d.doc_no,'') AS doc_no, COALESCE(d.type,'') AS doc_type,
    COALESCE(SUM(pa.amount),0) AS received
  FROM receivables r
  LEFT JOIN customers c ON c.id=r.customer_id
  LEFT JOIN users u ON u.id=r.owner_id
  LEFT JOIN documents d ON d.id=r.document_id AND d.deleted_at IS NULL
  LEFT JOIN payment_allocs pa ON pa.receivable_id=r.id`;

function shapeReceivable(row) {
  const amount = money(row.amount);
  const received = money(row.received);
  const outstanding = money(Math.max(0, amount - received));
  let status = 'open';
  if (received > 0) status = outstanding > 0 ? 'partial' : 'paid';
  /* 已结清的不算逾期；没约定回款日的也不算 */
  const overdue = status !== 'paid' && !!row.due_date && row.due_date < today();
  return { ...row, invoiced: !!row.invoiced, amount, received, outstanding, status, overdue };
}

function receivableOne(id) {
  const row = get(`${R_SELECT} WHERE r.id=? AND r.deleted_at IS NULL GROUP BY r.id`, id);
  return row ? shapeReceivable(row) : null;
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

    const stat = { total: 0, received: 0, outstanding: 0, overdueAmount: 0, overdueCount: 0, count: list.length, open: 0, partial: 0, paid: 0, invoicedCount: 0, uninvoicedCount: 0 };
    const byCustomer = new Map();
    for (const r of list) {
      if (r.invoiced) stat.invoicedCount += 1; else stat.uninvoicedCount += 1;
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
    const where = ['r.deleted_at IS NULL'];
    const params = [];
    if (owner) { where.push('r.owner_id=?'); params.push(owner); }
    const customerId = num(q.get('customer_id'));
    if (customerId) { where.push('r.customer_id=?'); params.push(customerId); }
    const from = q.get('from');
    const to = q.get('to');
    if (from) { where.push('r.due_date>=?'); params.push(from); }
    if (to) { where.push('r.due_date<=?'); params.push(to); }
    const kw = String(q.get('q') || '').trim();
    if (kw) {
      where.push('(c.name LIKE ? OR r.title LIKE ? OR d.doc_no LIKE ? OR r.note LIKE ?)');
      params.push(`%${kw}%`, `%${kw}%`, `%${kw}%`, `%${kw}%`);
    }
    const rows = all(`${R_SELECT} WHERE ${where.join(' AND ')} GROUP BY r.id
      ORDER BY CASE WHEN COALESCE(SUM(pa.amount),0) >= r.amount THEN 1 ELSE 0 END,
        CASE WHEN r.due_date IS NULL OR r.due_date='' THEN 1 ELSE 0 END,
        r.due_date, r.id DESC`, ...params);
    let list = rows.map(shapeReceivable);
    const st = String(q.get('st') || '');
    if (st === 'unpaid') list = list.filter((r) => r.status !== 'paid');
    else if (st === 'overdue') list = list.filter((r) => r.overdue);
    else if (st === 'paid') list = list.filter((r) => r.status === 'paid');
    const inv = String(q.get('inv') || '');
    if (inv === 'yes') list = list.filter((r) => r.invoiced);
    else if (inv === 'no') list = list.filter((r) => !r.invoiced);
    return list;
  }, { roles: ROLES });

  /* 可导入的合同：只认「交货中 / 已完成」——签了还没交货的合同先在工作台待跟进里盯着，交货了才形成应收。
     还要求有金额、有客户、还没生成过应收。必须排在 /api/receivables/:id 前面，
     否则 contract-candidates 会被当成 id。 */
  router.get('/api/receivables/contract-candidates', (ctx) => {
    const owner = requestedOwner(ctx.user, ctx.query);
    const where = [`d.type='contract'`, 'd.deleted_at IS NULL',
      `d.status IN ('delivering','completed')`, 'd.amount>0', 'd.customer_id IS NOT NULL',
      'NOT EXISTS (SELECT 1 FROM receivables r WHERE r.document_id=d.id AND r.deleted_at IS NULL)'];
    const params = [];
    if (owner) { where.push('d.owner_id=?'); params.push(owner); }
    return all(`SELECT d.id,d.doc_no,d.title,d.amount,d.doc_date,d.status,COALESCE(c.name,'') AS customer_name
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
    const id = run(`INSERT INTO receivables (customer_id,source,document_id,title,amount,due_date,invoice_no,invoiced,note,owner_id,created_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      customerId, docId ? 'contract' : 'manual', docId, str(b.title, 120), amount, str(b.due_date, 20),
      str(b.invoice_no, 60), b.invoiced ? 1 : 0, str(b.note, 500), ctx.user.id, now, now).lastId;
    audit(ctx.user.id, 'ar.create', String(id), `客户#${customerId} ￥${amount}`, ctx.req.socket.remoteAddress);
    return receivableOne(id);
  }, { roles: ROLES });

  router.put('/api/receivables/:id', (ctx) => {
    const row = assertOwner(ctx.user, get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', Number(ctx.params.id)));
    const b = ctx.body || {};
    const current = receivableOne(row.id);
    const amount = b.amount == null ? current.amount : money(b.amount);
    if (!(amount > 0)) throw bad('应收金额要大于 0');
    if (amount < current.received) throw bad(`这张应收已经收到 ￥${current.received.toFixed(2)}，金额不能改到比已收还少`);
    run('UPDATE receivables SET title=?,amount=?,due_date=?,invoice_no=?,invoiced=?,note=?,updated_at=? WHERE id=?',
      b.title == null ? row.title : str(b.title, 120), amount,
      b.due_date == null ? row.due_date : str(b.due_date, 20),
      b.invoice_no == null ? row.invoice_no : str(b.invoice_no, 60),
      b.invoiced == null ? (row.invoiced ? 1 : 0) : (b.invoiced ? 1 : 0),
      b.note == null ? row.note : str(b.note, 500), nowISO(), row.id);
    audit(ctx.user.id, 'ar.update', String(row.id), `￥${amount}`, ctx.req.socket.remoteAddress);
    return receivableOne(row.id);
  }, { roles: ROLES });

  router.del('/api/receivables/:id', (ctx) => {
    const row = assertOwner(ctx.user, get('SELECT * FROM receivables WHERE id=? AND deleted_at IS NULL', Number(ctx.params.id)));
    const used = get('SELECT COUNT(*) AS c FROM payment_allocs WHERE receivable_id=?', row.id).c;
    if (used) throw bad('这张应收已经有回款核销，先把对应的回款记录删掉再删应收');
    run('UPDATE receivables SET deleted_at=?,deleted_by=? WHERE id=?', nowISO(), ctx.user.id, row.id);
    audit(ctx.user.id, 'ar.delete', String(row.id), row.title, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: ROLES });

  /* 从合同批量生成应收：跳过已取消、金额为 0、已生成过的 */
  router.post('/api/receivables/from-contracts', (ctx) => {
    const b = ctx.body || {};
    const ids = Array.isArray(b.ids) ? b.ids.map((x) => num(x)).filter(Boolean) : [];
    const owner = requestedOwner(ctx.user, ctx.query);
    const where = [`d.type='contract'`, 'd.deleted_at IS NULL',
      `d.status IN ('delivering','completed')`, 'd.amount>0', 'd.customer_id IS NOT NULL',
      'NOT EXISTS (SELECT 1 FROM receivables r WHERE r.document_id=d.id AND r.deleted_at IS NULL)'];
    const params = [];
    if (ids.length) { where.push(`d.id IN (${ids.map(() => '?').join(',')})`); params.push(...ids); }
    if (owner) { where.push('d.owner_id=?'); params.push(owner); }
    const rows = all(`SELECT d.id,d.doc_no,d.title,d.amount,d.doc_date,d.customer_id,d.owner_id
      FROM documents d WHERE ${where.join(' AND ')} ORDER BY d.doc_date, d.id`, ...params);
    const now = nowISO();
    tx(() => {
      for (const d of rows) {
        run(`INSERT INTO receivables (customer_id,source,document_id,title,amount,due_date,invoice_no,note,owner_id,created_at,updated_at)
          VALUES (?,?,?,?,?,'','','',?,?,?)`,
          d.customer_id, 'contract', d.id, str(d.title, 120) || `合同应收 ${d.doc_no}`, money(d.amount),
          d.owner_id || ctx.user.id, now, now);
      }
    });
    audit(ctx.user.id, 'ar.import', 'contract', `${rows.length} 张合同 → 应收`, ctx.req.socket.remoteAddress);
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
        (SELECT COUNT(*) FROM payment_allocs pa WHERE pa.payment_id=p.id) AS alloc_count
      FROM payments p LEFT JOIN customers c ON c.id=p.customer_id LEFT JOIN users u ON u.id=p.owner_id
      WHERE ${where.join(' AND ')} ORDER BY p.pay_date DESC, p.id DESC LIMIT 1000`, ...params);
    return rows.map((p) => ({ ...p, amount: money(p.amount), method_label: METHOD_LABEL[p.method] || p.method }));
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
      const where = ['r.deleted_at IS NULL'];
      const params = [];
      if (owner) { where.push('r.owner_id=?'); params.push(owner); }
      const rows = all(`${R_SELECT} WHERE ${where.join(' AND ')} GROUP BY r.id ORDER BY r.id DESC`, ...params)
        .map(shapeReceivable);
      lines.push(['客户', '摘要', '关联单号', '应收金额', '已回款', '未收', '约定回款日', '状态', '是否已开票', '发票号', '备注', '负责人'].map(cell).join(','));
      for (const r of rows) {
        lines.push([
          r.customer_name, r.title || '', r.doc_no || '', r.amount.toFixed(2), r.received.toFixed(2), r.outstanding.toFixed(2),
          r.due_date || '', r.status === 'paid' ? '已结清' : r.overdue ? '已逾期' : r.status === 'partial' ? '部分回款' : '未回款',
          r.invoiced ? '已开票' : '未开票', r.invoice_no || '', r.note || '', r.owner_name || '',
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
}
