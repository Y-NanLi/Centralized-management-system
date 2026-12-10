import { all, get } from '../db.js';
import { requestedOwner } from '../scope.js';
import { monthBounds } from '../util.js';

function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function register(router) {
  router.get('/api/dashboard', (ctx) => {
    const owner = requestedOwner(ctx.user, ctx.query);
    const own = ' AND d.deleted_at IS NULL' + (owner ? ' AND d.owner_id=?' : '');
    const p = owner ? [owner] : [];
    const thisMonth = monthKey();
    const [mStart, mEnd] = monthBounds(thisMonth);
    /* 本月三类单据的张数一次查完（以前是三条 COUNT，每条都要扫一遍） */
    const monthRows = all(`SELECT d.type AS t, COUNT(*) AS c FROM documents d
      WHERE d.doc_date>=? AND d.doc_date<?${own} GROUP BY d.type`, mStart, mEnd, ...p);
    const counts = { quote: 0, contract: 0, delivery: 0 };
    for (const r of monthRows) counts[r.t] = r.c;
    /* 累计金额按类型一次算完（同一套条件，用 CASE 分桶） */
    const amountRow = get(`SELECT
        COALESCE(SUM(CASE WHEN d.type='quote' THEN d.amount END),0) AS quote,
        COALESCE(SUM(CASE WHEN d.type='contract' THEN d.amount END),0) AS contract,
        COALESCE(SUM(CASE WHEN d.type='delivery' THEN d.amount END),0) AS delivery
      FROM documents d WHERE d.status NOT IN ('canceled','closed')${own}`, ...p);
    const amount = { quote: amountRow.quote, contract: amountRow.contract, delivery: amountRow.delivery };

    const status = all(`SELECT d.type,d.status,COUNT(*) AS c FROM documents d WHERE 1=1${own} GROUP BY d.type,d.status`, ...p);

    const recent = all(`SELECT d.id,d.doc_no,d.type,d.status,d.doc_date,d.amount,d.title,c.name AS customer_name,
      u.name AS owner_name, u.username AS owner_username
      FROM documents d LEFT JOIN customers c ON c.id=d.customer_id LEFT JOIN users u ON u.id=d.owner_id
      WHERE 1=1${own}
      ORDER BY d.id DESC LIMIT 10`, ...p);

    /* 近 6 个月：一次 GROUP BY 拿到每月张数与合同金额（以前是循环里 12 条查询） */
    const now = new Date();
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push(monthKey(d));
    }
    const [tStart] = monthBounds(months[0]);
    const [, tEnd] = monthBounds(months[months.length - 1]);
    const trendRows = all(`SELECT substr(d.doc_date,1,7) AS m,
        COUNT(*) AS doc_count,
        COALESCE(SUM(CASE WHEN d.type='contract' AND d.status<>'canceled' THEN d.amount ELSE 0 END),0) AS contract_amount
      FROM documents d WHERE d.doc_date>=? AND d.doc_date<?${own}
      GROUP BY m`, tStart, tEnd, ...p);
    const trendMap = Object.fromEntries(trendRows.map((r) => [r.m, r]));
    const trend = months.map((key) => ({
      month: key,
      contract_amount: trendMap[key] ? trendMap[key].contract_amount : 0,
      doc_count: trendMap[key] ? trendMap[key].doc_count : 0,
    }));

    // 今天（按东八区算），用于给待跟进单据算「已放多少天」
    const todayKey = new Date(Date.now() + 8 * 3600 * 1000).toISOString().slice(0, 10);
    const todayTs = Date.parse(todayKey + 'T00:00:00Z');
    const withDays = (rows) => rows.map((r) => {
      const ts = Date.parse(String(r.doc_date || '').slice(0, 10) + 'T00:00:00Z');
      const days = Number.isFinite(ts) ? Math.max(0, Math.round((todayTs - ts) / 86400000)) : 0;
      return { ...r, days };
    });
    const tasks = {
      quote_no_contract: withDays(all(`SELECT d.id,d.doc_no,d.doc_date,d.amount,c.name AS customer_name FROM documents d
        LEFT JOIN customers c ON c.id=d.customer_id
        WHERE d.type='quote' AND d.status<>'closed'${own} AND NOT EXISTS (SELECT 1 FROM documents x WHERE x.parent_id=d.id AND x.type='contract' AND x.deleted_at IS NULL)
        ORDER BY d.id DESC LIMIT 8`, ...p)),
      /* 已完成的合同不再占待跟进位；已取消的也不列 */
      contract_no_delivery: withDays(all(`SELECT d.id,d.doc_no,d.doc_date,d.amount,c.name AS customer_name FROM documents d
        LEFT JOIN customers c ON c.id=d.customer_id
        WHERE d.type='contract' AND d.status NOT IN ('canceled','completed')${own}
        ORDER BY d.id DESC LIMIT 8`, ...p)),
    };

    const topCustomers = all(`SELECT c.id,c.name,COALESCE(SUM(d.amount),0) AS amount,COUNT(*) AS docs
      FROM documents d JOIN customers c ON c.id=d.customer_id
      WHERE d.type='contract' AND d.status<>'canceled'${own} GROUP BY c.id ORDER BY amount DESC LIMIT 5`, ...p);

    const ownerRow = owner ? get('SELECT id,name,username,role FROM users WHERE id=?', owner) : null;
    const ownerName = owner
      ? (ownerRow && (ownerRow.role === 'guest' ? (ownerRow.name || `游客 #${owner}`) : (ownerRow.name || ownerRow.username))) || `成员 #${owner}`
      : '';

    return {
      owner_id: owner,
      owner_name: ownerName,
      month: thisMonth, counts, amount, status, recent, trend, tasks, top_customers: topCustomers,
      customers: get(`SELECT COUNT(*) AS c FROM customers${owner ? ' WHERE created_by=?' : ''}`, ...(owner ? [owner] : [])).c,
      products: get(`SELECT COUNT(*) AS c FROM products${owner ? ' WHERE owner_id=?' : ''}`, ...(owner ? [owner] : [])).c,
      files: get(`SELECT COUNT(*) AS c FROM files WHERE deleted_at IS NULL${owner ? ' AND owner_id=?' : ''}`, ...(owner ? [owner] : [])).c,
    };
  });
}
