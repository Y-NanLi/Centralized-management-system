import { all, get } from '../db.js';
import { audit } from '../auth.js';
import { str, text } from '../util.js';

/* 操作名 → 中文。日志页、CSV 导出共用；表里没有的按「前缀 · 动作」兜底 */
const LABELS = {
  login: '登录',
  register: '注册新账号',
  'doc.create': '新建单据',
  'doc.update': '修改单据',
  'doc.delete': '删除单据（进回收站）',
  'doc.convert': '单据转换',
  'doc.convert.overwrite': '转换并覆盖',
  'doc.file': '单据附件',
  'doc.export': '导出单据清单',
  'cost.create': '新建成本表',
  'cost.update': '修改成本表',
  'cost.delete': '删除成本表',
  'cost.to_quote': '成本表转报价单',
  'customer.create': '新建客户',
  'customer.update': '修改客户',
  'customer.delete': '删除客户',
  'customer.file': '客户档案附件',
  'company.create': '新建公司主体',
  'company.update': '修改公司主体',
  'company.delete': '删除公司主体',
  'company.stamp.pick': '主体选电子章',
  'company.stamp.clear': '主体清电子章',
  'stamp.upload': '上传电子章',
  'stamp.rename': '重命名电子章',
  'stamp.image': '更换章图',
  'stamp.import': '导入电子章',
  'stamp.delete': '删除电子章',
  'stampdoc.upload': '上传待盖章合同',
  'stampdoc.stamp': '盖单章',
  'stampdoc.seam': '盖骑缝章',
  'stampdoc.delete': '删除盖章记录',
  'user.create': '新增用户',
  'user.update': '修改用户',
  'user.disable': '停用用户',
  'guest.transfer': '游客数据转移',
  'warehouse.send': '提交仓库',
  'warehouse.withdraw': '撤回仓库提交',
  'warehouse.receive': '仓库接收',
  'warehouse.done': '仓库完成',
  'import.legacy': '旧数据导入',
  'file.delete': '删除文件',
  'file.rename': '重命名文件',
  'recycle.restore': '回收站恢复',
  'recycle.purge': '永久删除（转保管区）',
  'recycle.vault.restore': '保管区恢复',
  'recycle.vault.destroy': '保管区彻底删除',
  'log.export': '导出日志',
};

const PREFIX = {
  doc: '单据', cost: '成本表', customer: '客户', company: '公司主体', stamp: '电子章',
  stampdoc: '合同盖章', user: '用户', warehouse: '仓库', recycle: '回收站', file: '文件', log: '日志',
};

const ROLE_LABEL = { admin: '管理员', sales: '业务员', warehouse: '仓库', guest: '游客' };

/* 少数操作的目标是固定关键字而不是单号/名称，列表里换成中文更好读 */
const TARGET_LABEL = { user: '账号', audit: '日志', stamp: '章库', stampdoc: '盖章记录', company: '公司主体', backup: '备份包' };

function targetOf(target) {
  const t = String(target == null ? '' : target);
  return TARGET_LABEL[t] || t;
}

function labelOf(action) {
  const a = String(action || '');
  if (LABELS[a]) return LABELS[a];
  const i = a.indexOf('.');
  if (i < 0) return a;
  return `${PREFIX[a.slice(0, i)] || a.slice(0, i)} · ${a.slice(i + 1)}`;
}

const SELECT = `SELECT a.id,a.user_id,a.action,a.target,a.detail,a.ip,a.created_at,
    u.name AS user_name,u.username,u.role
  FROM audit a LEFT JOIN users u ON u.id=a.user_id`;

/* 破坏性操作：删除、停用这类点下去就收不回的动作，按天聚合时单独数一列 */
const DANGER_RE = /(delete|disable|purge|destroy)/;

const pad2 = (n) => String(n).padStart(2, '0');

/* 按本地时区分天：日志页显示的是本地时间，UTC 直接切字符串会在早上 8 点前算错天 */
function localDay(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function toISO(v) {
  const s = String(v || '').trim();
  if (!s) return '';
  const t = Date.parse(s);
  return Number.isNaN(t) ? '' : new Date(t).toISOString();
}

/* 关键词、成员、操作、日期范围；日期由前端按本地时区换算成 ISO 再传，避免容器时区差异 */
function filters(q) {
  const where = [];
  const params = [];
  const kw = str(q.get('kw'), 60);
  if (kw) {
    const like = `%${kw}%`;
    where.push("(a.detail LIKE ? OR a.target LIKE ? OR a.action LIKE ? OR a.ip LIKE ? OR IFNULL(u.name,'') LIKE ? OR IFNULL(u.username,'') LIKE ?)");
    params.push(like, like, like, like, like, like);
  }
  const uid = Number(q.get('user_id') || 0);
  if (uid > 0) { where.push('a.user_id=?'); params.push(uid); }
  const action = str(q.get('action'), 60);
  if (action) { where.push('a.action=?'); params.push(action); }
  const from = toISO(q.get('from'));
  if (from) { where.push('a.created_at>=?'); params.push(from); }
  const to = toISO(q.get('to'));
  if (to) { where.push('a.created_at<=?'); params.push(to); }
  return { where: where.length ? 'WHERE ' + where.join(' AND ') : '', params };
}

function startOfDayISO(daysAgo = 0) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

export function register(router) {
  /* 系统日志：只有管理员可读。数据来自各处操作时写入的 audit 表 */
  router.get('/api/logs', (ctx) => {
    const size = Math.min(200, Math.max(10, Number(ctx.query.get('size') || 50) || 50));
    const page = Math.max(1, Number(ctx.query.get('page') || 1) || 1);
    const { where, params } = filters(ctx.query);
    const total = get(`SELECT COUNT(*) AS c FROM audit a LEFT JOIN users u ON u.id=a.user_id ${where}`, ...params).c;
    const pages = Math.max(1, Math.ceil(total / size));
    const items = all(`${SELECT} ${where} ORDER BY a.id DESC LIMIT ? OFFSET ?`, ...params, size, (page - 1) * size)
      .map((r) => ({
        ...r,
        action_label: labelOf(r.action),
        target_display: targetOf(r.target),
        user_display: r.user_name || r.username || (r.user_id ? `#${r.user_id}` : '系统'),
      }));
    const span = get('SELECT MIN(created_at) AS first, MAX(created_at) AS last FROM audit');
    const summary = {
      total: get('SELECT COUNT(*) AS c FROM audit').c,
      today: get('SELECT COUNT(*) AS c FROM audit WHERE created_at>=?', startOfDayISO(0)).c,
      week: get('SELECT COUNT(*) AS c FROM audit WHERE created_at>=?', startOfDayISO(6)).c,
      members: get('SELECT COUNT(DISTINCT user_id) AS c FROM audit WHERE user_id IS NOT NULL').c,
      first_at: span ? span.first : null,
    };
    const members = all(`SELECT id,name,username,role FROM users
      ORDER BY CASE role WHEN 'admin' THEN 0 WHEN 'sales' THEN 1 WHEN 'warehouse' THEN 2 ELSE 3 END, id`)
      .map((u) => ({ ...u, display_name: u.name || u.username, role_label: ROLE_LABEL[u.role] || u.role }));
    const actions = all('SELECT action, COUNT(*) AS c FROM audit GROUP BY action ORDER BY c DESC, action')
      .map((r) => ({ action: r.action, label: labelOf(r.action), count: r.c }));
    /* 按天聚合：同一个筛选条件下每天多少条、几个成员、其中多少是删除类操作。
       日志总量在万级以内，取回来在 JS 里按本地时区分桶比 SQL 拼时间函数更稳 */
    const dayRows = all(`SELECT a.created_at, a.user_id, a.action
      FROM audit a LEFT JOIN users u ON u.id=a.user_id ${where} ORDER BY a.id DESC LIMIT 200000`, ...params);
    const buckets = new Map();
    for (const r of dayRows) {
      const day = localDay(r.created_at);
      if (!day) continue;
      let b = buckets.get(day);
      if (!b) { b = { day, count: 0, members: new Set(), danger: 0 }; buckets.set(day, b); }
      b.count++;
      if (r.user_id != null) b.members.add(r.user_id);
      if (DANGER_RE.test(String(r.action || ''))) b.danger++;
    }
    const days = [...buckets.values()]
      .map((b) => ({ day: b.day, count: b.count, members: b.members.size, danger: b.danger }))
      .sort((a, b) => (a.day < b.day ? 1 : -1))
      .slice(0, 90);
    return { items, total, page, pages, size, summary, members, actions, days };
  }, { roles: ['admin'] });

  /* 导出当前筛选条件下的日志（最多 2 万行，带 BOM，Excel 直接打开不乱码） */
  router.get('/api/logs/export', (ctx) => {
    const { where, params } = filters(ctx.query);
    const rows = all(`${SELECT} ${where} ORDER BY a.id DESC LIMIT 20000`, ...params);
    const cell = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const lines = [['时间', '成员', '账号', '角色', '操作', '对象', '详情', 'IP'].map(cell).join(',')];
    for (const r of rows) {
      lines.push([
        new Date(r.created_at).toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        r.user_name || '', r.username || '', ROLE_LABEL[r.role] || r.role || '',
        labelOf(r.action), targetOf(r.target), r.detail || '', r.ip || '',
      ].map(cell).join(','));
    }
    audit(ctx.user.id, 'log.export', 'audit', `${rows.length} 行`, ctx.req.socket.remoteAddress);
    const name = `系统日志-${new Date().toISOString().slice(0, 10)}.csv`;
    ctx.res.setHeader('Content-Disposition', `attachment; filename="logs.csv"; filename*=UTF-8''${encodeURIComponent(name)}`);
    text(ctx.res, 200, '\uFEFF' + lines.join('\r\n'), 'text/csv; charset=utf-8');
  }, { roles: ['admin'] });
}
