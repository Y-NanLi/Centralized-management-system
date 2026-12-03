import { all, get, run } from '../db.js';
import { audit } from '../auth.js';
import { bad, notFound, str } from '../util.js';

/* 报价单与销售合同都有条款面板，各自一套模板；送货单没有条款，不参与 */
const TYPES = ['quote', 'contract'];
const MAX_ONE = 50;
const MAX_PAYLOAD = 20000;

const pickType = (v, def = 'contract') => (TYPES.includes(str(v, 20)) ? str(v, 20) : def);

function packPayload(v) {
  const text = JSON.stringify(v == null ? {} : v);
  if (text.length > MAX_PAYLOAD) throw bad('条款内容太长，请精简后再保存');
  return text;
}

function unpack(row) {
  let payload = {};
  try { payload = JSON.parse(row.payload || '{}') || {}; } catch { payload = {}; }
  return {
    id: row.id, name: row.name, type: row.type, payload,
    is_default: Number(row.is_default) === 1,
    created_at: row.created_at, updated_at: row.updated_at,
  };
}

function ownTemplate(ctx, id) {
  const row = get('SELECT * FROM term_templates WHERE id=?', Number(id) || 0);
  /* 别人的模板一律当作不存在，避免试探出别人的模板 id */
  if (!row || Number(row.owner_id) !== Number(ctx.user.id)) throw notFound('模板不存在，或不属于当前账号');
  return row;
}

/* 同一个账号 + 同一种单据类型下，默认模板只能有一个 */
function markDefault(userId, row, on) {
  if (on) {
    run('UPDATE term_templates SET is_default=0 WHERE owner_id=? AND type=?', userId, row.type);
    run('UPDATE term_templates SET is_default=1 WHERE id=?', row.id);
  } else {
    run('UPDATE term_templates SET is_default=0 WHERE id=?', row.id);
  }
}

export function register(router) {
  /* 我的条款模板：只看得到自己的，按单据类型过滤，默认的排最前 */
  router.get('/api/term-templates', (ctx) => {
    const type = str(ctx.query.get('type'), 20);
    const rows = TYPES.includes(type)
      ? all('SELECT * FROM term_templates WHERE owner_id=? AND type=? ORDER BY is_default DESC, id DESC', ctx.user.id, type)
      : all('SELECT * FROM term_templates WHERE owner_id=? ORDER BY type, is_default DESC, id DESC', ctx.user.id);
    return rows.map(unpack);
  });

  router.post('/api/term-templates', (ctx) => {
    const type = pickType(ctx.body.type);
    const name = str(ctx.body.name, 40);
    if (!name) throw bad('请填写模板名称');
    const count = get('SELECT COUNT(*) AS c FROM term_templates WHERE owner_id=?', ctx.user.id).c;
    if (count >= MAX_ONE) throw bad(`最多保存 ${MAX_ONE} 个条款模板，请先删掉不用的`);
    if (get('SELECT id FROM term_templates WHERE owner_id=? AND type=? AND name=?', ctx.user.id, type, name)) {
      throw bad('同类型下已经有同名模板，换个名字或直接覆盖保存');
    }
    const now = new Date().toISOString();
    const id = run('INSERT INTO term_templates (name,type,payload,owner_id,is_default,created_at,updated_at) VALUES (?,?,?,?,0,?,?)',
      name, type, packPayload(ctx.body.payload), ctx.user.id, now, now).lastId;
    const row = get('SELECT * FROM term_templates WHERE id=?', id);
    if (ctx.body.is_default === true) markDefault(ctx.user.id, row, true);
    audit(ctx.user.id, 'terms.create', type, name, ctx.req.socket.remoteAddress);
    return unpack(get('SELECT * FROM term_templates WHERE id=?', id));
  });

  /* 改名 + 覆盖条款内容 + 设/取消默认 */
  router.put('/api/term-templates/:id', (ctx) => {
    const row = ownTemplate(ctx, ctx.params.id);
    const name = str(ctx.body.name, 40) || row.name;
    const dup = get('SELECT id FROM term_templates WHERE owner_id=? AND type=? AND name=? AND id<>?',
      ctx.user.id, row.type, name, row.id);
    if (dup) throw bad('已经有同名模板了');
    const payload = ctx.body.payload == null ? row.payload : packPayload(ctx.body.payload);
    run('UPDATE term_templates SET name=?, payload=?, updated_at=? WHERE id=?', name, payload, new Date().toISOString(), row.id);
    if (typeof ctx.body.is_default === 'boolean') {
      markDefault(ctx.user.id, row, ctx.body.is_default);
      audit(ctx.user.id, 'terms.default', row.type, name, ctx.req.socket.remoteAddress);
    }
    audit(ctx.user.id, 'terms.update', row.type, name, ctx.req.socket.remoteAddress);
    return unpack(get('SELECT * FROM term_templates WHERE id=?', row.id));
  });

  router.del('/api/term-templates/:id', (ctx) => {
    const row = ownTemplate(ctx, ctx.params.id);
    run('DELETE FROM term_templates WHERE id=?', row.id);
    audit(ctx.user.id, 'terms.delete', row.type, row.name, ctx.req.socket.remoteAddress);
    return { ok: true };
  });
}
