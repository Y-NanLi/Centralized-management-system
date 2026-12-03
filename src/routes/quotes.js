import { all, get, run } from '../db.js';

/* 服务可能跑在 UTC 的容器里，统一按北京时间算「今天」 */
const DAY_OFFSET = 8 * 60 * 60 * 1000;

function todayCN() {
  return new Date(Date.now() + DAY_OFFSET).toISOString().slice(0, 10);
}

/* 取句规则：先排除本人历史用过的，再排除今天别人已经拿走的；都不够时退一步，
   同一个人把整库轮完则清空自己的历史重新开始，保证不会连着重复。 */
function pickQuoteId(userId, day) {
  const used = new Set(all('SELECT quote_id FROM quote_daily WHERE user_id=?', userId).map((r) => r.quote_id));
  const others = new Set(all('SELECT quote_id FROM quote_daily WHERE day=? AND user_id<>?', day, userId).map((r) => r.quote_id));
  const ids = all('SELECT id FROM quotes').map((r) => r.id);
  let pool = ids.filter((id) => !used.has(id) && !others.has(id));
  if (!pool.length) pool = ids.filter((id) => !used.has(id));
  if (!pool.length) {
    run('DELETE FROM quote_daily WHERE user_id=?', userId);
    pool = ids.filter((id) => !others.has(id));
    if (!pool.length) pool = ids;
  }
  return pool[Math.floor(Math.random() * pool.length)];
}

export function register(router) {
  /* 工作台每日一句：同一个账号当天固定一条，跨天不重复；当天不同账号尽量不撞 */
  router.get('/api/daily-quote', (ctx) => {
    const day = todayCN();
    const hit = get(
      'SELECT q.text FROM quote_daily qd JOIN quotes q ON q.id=qd.quote_id WHERE qd.user_id=? AND qd.day=?',
      ctx.user.id, day,
    );
    if (hit) return { text: hit.text, day, fresh: false };

    for (let i = 0; i < 5; i++) {
      const qid = pickQuoteId(ctx.user.id, day);
      if (!qid) break;
      try {
        run('INSERT INTO quote_daily (user_id,day,quote_id,created_at) VALUES (?,?,?,?)',
          ctx.user.id, day, qid, new Date().toISOString());
        const q = get('SELECT text FROM quotes WHERE id=?', qid);
        if (q) return { text: q.text, day, fresh: true };
      } catch { /* 同一天并发插入撞了唯一键，读已有那条 */ }
      const again = get(
        'SELECT q.text FROM quote_daily qd JOIN quotes q ON q.id=qd.quote_id WHERE qd.user_id=? AND qd.day=?',
        ctx.user.id, day,
      );
      if (again) return { text: again.text, day, fresh: false };
    }
    throw new Error('今天这句没取出来，刷新一下再试');
  });
}
