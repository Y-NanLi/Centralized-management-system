/* 配置成本表：整机配件成本核算，可与客户、货品库、报价单关联 */
import { all, get, run } from '../db.js';
import { audit } from '../auth.js';
import { bad, notFound, num, str, nowISO, money, today } from '../util.js';
import { requestedOwner, assertOwner, ownerCondition } from '../scope.js';
import { createDocument, defaultPayload } from '../service.js';

const COST_ROLES = ['admin', 'sales', 'guest'];

function parseJSON(text, fallback) {
  try {
    const v = JSON.parse(text || '');
    return Array.isArray(v) ? v : fallback;
  } catch { return fallback; }
}

function cleanItems(raw) {
  const list = Array.isArray(raw) ? raw.slice(0, 200) : [];
  return list.map((it) => ({
    part: str(it && it.part, 60),
    model: str(it && it.model, 120),
    qty: num(it && it.qty),
    net: money(it && it.net),
    gross: money(it && it.gross),
    /* 参考价来源：哪个货品、那个货品的价格最后更新于何时（前端用来算“N 日未更新”） */
    ref: it && it.ref && it.ref.at ? { pid: num(it.ref.pid) || 0, at: str(it.ref.at, 40) } : null,
  })).filter((it) => it.part || it.model || it.qty || it.net || it.gross);
}

function cleanPlans(raw) {
  const list = Array.isArray(raw) ? raw.slice(0, 8) : [];
  return list.map((p) => Math.max(0, num(p))).filter((p) => Number.isFinite(p));
}

function totals(items) {
  return items.reduce((acc, it) => {
    /* 参考价（未确认的灰字金额）不计入合计，前后端口径一致 */
    if (it.ref && it.ref.at) return acc;
    /* 数量留空（0）时按 1 件计，和页面口径一致 */
    const qty = it.qty || 1;
    acc.net += qty * it.net;
    acc.gross += qty * it.gross;
    return acc;
  }, { net: 0, gross: 0 });
}

function shape(row) {
  if (!row) return null;
  return {
    ...row,
    items: parseJSON(row.items, []),
    plans: parseJSON(row.plans, []),
  };
}

function one(id) {
  return get(`SELECT c.*, u.name AS owner_name, u.username AS owner_username, d.doc_no AS quote_no
    FROM cost_sheets c
    LEFT JOIN users u ON u.id=c.owner_id
    LEFT JOIN documents d ON d.id=c.quote_id AND d.deleted_at IS NULL
    WHERE c.id=?`, id);
}

export function register(router) {
  router.get('/api/costs', (ctx) => {
    const owner = requestedOwner(ctx.user, ctx.query);
    const oc = ownerCondition('c', owner);
    const kw = String(ctx.query.get('q') || '').trim();
    const where = ['1=1' + oc.sql];
    const params = [...oc.params];
    if (kw) { where.push('(c.name LIKE ? OR c.customer_name LIKE ?)'); params.push(`%${kw}%`, `%${kw}%`); }
    return all(`SELECT c.id,c.name,c.customer_id,c.customer_name,c.tax_rate,c.total_net,c.total_gross,
        c.quote_id,c.owner_id,c.created_at,c.updated_at,d.doc_no AS quote_no,
        u.name AS owner_name,u.username AS owner_username
      FROM cost_sheets c
      LEFT JOIN users u ON u.id=c.owner_id
      LEFT JOIN documents d ON d.id=c.quote_id AND d.deleted_at IS NULL
      WHERE ${where.join(' AND ')}
      ORDER BY c.updated_at DESC LIMIT 500`, ...params);
  }, { roles: COST_ROLES });

  router.get('/api/costs/:id', (ctx) => {
    const row = assertOwner(ctx.user, one(Number(ctx.params.id)));
    return shape(row);
  }, { roles: COST_ROLES });

  router.post('/api/costs', (ctx) => {
    const body = ctx.body || {};
    const items = cleanItems(body.items);
    const plans = cleanPlans(body.plans);
    const t = totals(items);
    const name = str(body.name, 120)
      || (items.find((it) => it.model) || {}).model
      || '未命名成本表';
    const customerId = num(body.customer_id) || null;
    const cust = customerId ? get('SELECT name FROM customers WHERE id=?', customerId) : null;
    const customerName = cust ? cust.name : str(body.customer_name, 120);
    const fieldText = str(body.field_text, 500) || items.map((it) => it.model).filter(Boolean).join('/');
    const now = nowISO();
    const id = num(body.id);
    if (id) {
      const row = assertOwner(ctx.user, get('SELECT * FROM cost_sheets WHERE id=?', id));
      run(`UPDATE cost_sheets SET name=?, customer_id=?, customer_name=?, tax_rate=?, items=?, plans=?,
          field_text=?, total_net=?, total_gross=?, updated_at=? WHERE id=?`,
        name, customerId, customerName, num(body.tax_rate), JSON.stringify(items), JSON.stringify(plans),
        fieldText, money(t.net), money(t.gross), now, row.id);
      audit(ctx.user.id, 'cost.update', String(row.id), name, ctx.req.socket.remoteAddress);
      return shape(one(row.id));
    }
    const newId = run(`INSERT INTO cost_sheets (name,customer_id,customer_name,tax_rate,items,plans,
        field_text,total_net,total_gross,quote_id,owner_id,created_at,updated_at)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      name, customerId, customerName, num(body.tax_rate), JSON.stringify(items), JSON.stringify(plans),
      fieldText, money(t.net), money(t.gross), null, ctx.user.id, now, now).lastId;
    audit(ctx.user.id, 'cost.create', String(newId), name, ctx.req.socket.remoteAddress);
    return shape(one(newId));
  }, { roles: COST_ROLES });

  router.del('/api/costs/:id', (ctx) => {
    const row = assertOwner(ctx.user, get('SELECT * FROM cost_sheets WHERE id=?', Number(ctx.params.id)));
    run('DELETE FROM cost_sheets WHERE id=?', row.id);
    audit(ctx.user.id, 'cost.delete', String(row.id), row.name, ctx.req.socket.remoteAddress);
    return { ok: true };
  }, { roles: COST_ROLES });

  /* 用成本表生成报价单：按选定加点把含税单价推高，明细与客户一并带过去；
     还是参考价的行也带过去，报价单里继续灰显提示，手动填价确认后才算正式金额 */
  router.post('/api/costs/:id/quote', (ctx) => {
    const row = assertOwner(ctx.user, one(Number(ctx.params.id)));
    const data = shape(row);
    const pct = Math.max(0, num(ctx.body.plan_pct)) / 100;
    const items = data.items
      .filter((it) => String(it.model || '').trim())
      .map((it) => {
        const out = {
          name: it.part || it.model,
          spec: it.part ? it.model : '',
          qty: it.qty || 1,
          price: money(it.gross * (1 + pct)),
        };
        if (it.ref && it.ref.at) out.ref = { pid: num(it.ref.pid) || 0, at: it.ref.at };
        return out;
      });
    if (!items.length) throw bad('明细还没填型号，先填好配件型号再生成报价单');
    if (!data.customer_name) throw bad('成本表还没选客户，生成报价单前先补上客户');
    const payload = defaultPayload('quote', { date: today() });
    payload.cust = { name: data.customer_name, contact: '', phone: '', fax: '', about: '' };
    payload.items = items;
    payload.validDays = 7;
    payload.taxRate = num(data.tax_rate);
    payload.remark = `配置：${data.name}${pct ? `（含税加点 ${(pct * 100).toFixed(1)}%）` : ''}`;
    const doc = createDocument({
      type: 'quote',
      customer_id: data.customer_id || null,
      doc_date: today(),
      status: 'draft',
      tax_rate: num(data.tax_rate),
      title: data.name,
      remark: payload.remark,
      payload,
    }, ctx.user);
    run('UPDATE cost_sheets SET quote_id=?, updated_at=? WHERE id=?', doc.id, nowISO(), data.id);
    audit(ctx.user.id, 'cost.to_quote', data.name, doc.doc_no, ctx.req.socket.remoteAddress);
    return { id: doc.id, doc_no: doc.doc_no, quote_id: doc.id };
  }, { roles: COST_ROLES });
}
