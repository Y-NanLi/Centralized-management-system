import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR, ROOT, OFFLINE_MODE } from './config.js';
import { hashPassword } from './password.js';
import { nowISO } from './util.js';
import { guestLabel } from './guest.js';

/* 用 let 而不是 const：从备份恢复时要先关掉旧连接、替换 app.db 文件，再重新打开。
   ESM 的 let 导出是 live binding，其他模块 import 到的始终是最新连接。 */
export let db = new DatabaseSync(path.join(DATA_DIR, 'app.db'));

db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL DEFAULT '',
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'sales',
  phone TEXT DEFAULT '',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS companies (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  short_name TEXT DEFAULT '',
  addr TEXT DEFAULT '',
  rep TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  fax TEXT DEFAULT '',
  logo_file_id INTEGER,
  stamp_file_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  short_name TEXT DEFAULT '',
  addr TEXT DEFAULT '',
  contact TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  fax TEXT DEFAULT '',
  tax_no TEXT DEFAULT '',
  bank_name TEXT DEFAULT '',
  bank_account TEXT DEFAULT '',
  note TEXT DEFAULT '',
  created_by INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  spec TEXT DEFAULT '',
  unit TEXT DEFAULT '',
  price REAL DEFAULT 0,
  cost REAL DEFAULT 0,
  note TEXT DEFAULT '',
  owner_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cost_sheets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  customer_id INTEGER,
  customer_name TEXT DEFAULT '',
  tax_rate REAL DEFAULT 13,
  items TEXT NOT NULL DEFAULT '[]',
  plans TEXT NOT NULL DEFAULT '[]',
  field_text TEXT DEFAULT '',
  total_net REAL DEFAULT 0,
  total_gross REAL DEFAULT 0,
  quote_id INTEGER,
  owner_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_cost_owner ON cost_sheets(owner_id);

CREATE TABLE IF NOT EXISTS documents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  doc_no TEXT NOT NULL,
  type TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft',
  company_id INTEGER,
  customer_id INTEGER,
  owner_id INTEGER,
  doc_date TEXT NOT NULL,
  amount REAL NOT NULL DEFAULT 0,
  tax_rate REAL DEFAULT 0,
  title TEXT DEFAULT '',
  remark TEXT DEFAULT '',
  payload TEXT NOT NULL DEFAULT '{}',
  parent_id INTEGER,
  root_id INTEGER,
  warehouse_status TEXT NOT NULL DEFAULT 'none',
  warehouse_at TEXT,
  warehouse_by INTEGER,
  warehouse_received_at TEXT,
  warehouse_received_by INTEGER,
  deleted_at TEXT,
  deleted_by INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_documents_no ON documents(doc_no);
CREATE INDEX IF NOT EXISTS idx_documents_type ON documents(type, status);
CREATE INDEX IF NOT EXISTS idx_documents_customer ON documents(customer_id);
CREATE INDEX IF NOT EXISTS idx_documents_owner ON documents(owner_id);

CREATE TABLE IF NOT EXISTS files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  stored TEXT NOT NULL,
  mime TEXT DEFAULT '',
  size INTEGER NOT NULL DEFAULT 0,
  sha256 TEXT DEFAULT '',
  category TEXT DEFAULT 'other',
  owner_id INTEGER,
  deleted_at TEXT,
  deleted_by INTEGER,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_files_owner ON files(owner_id);

CREATE TABLE IF NOT EXISTS stamps (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  file_id INTEGER NOT NULL,
  owner_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  deleted_by INTEGER,
  UNIQUE(file_id)
);
CREATE INDEX IF NOT EXISTS idx_stamps_owner ON stamps(owner_id);
CREATE INDEX IF NOT EXISTS idx_stamps_deleted ON stamps(deleted_at);

/* 合同盖章：上传合同 PDF → 选章盖单章或骑缝章 → 生成新的已盖章 PDF */
CREATE TABLE IF NOT EXISTS stamp_docs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  file_id INTEGER NOT NULL,
  pages INTEGER DEFAULT 0,
  stamp_id INTEGER,
  mode TEXT,
  result_file_id INTEGER,
  result_name TEXT,
  page_from INTEGER,
  page_to INTEGER,
  stamped_at TEXT,
  owner_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  deleted_by INTEGER
);
CREATE INDEX IF NOT EXISTS idx_stamp_docs_owner ON stamp_docs(owner_id);
CREATE INDEX IF NOT EXISTS idx_stamp_docs_deleted ON stamp_docs(deleted_at);

CREATE TABLE IF NOT EXISTS document_files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  document_id INTEGER NOT NULL,
  file_id INTEGER NOT NULL,
  category TEXT DEFAULT 'attachment',
  created_at TEXT NOT NULL,
  UNIQUE(document_id, file_id)
);

CREATE TABLE IF NOT EXISTS customer_files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER NOT NULL,
  file_id INTEGER NOT NULL,
  category TEXT DEFAULT 'customer',
  created_at TEXT NOT NULL,
  UNIQUE(customer_id, file_id)
);
CREATE INDEX IF NOT EXISTS idx_customer_files_customer ON customer_files(customer_id);

CREATE TABLE IF NOT EXISTS number_seq (
  key TEXT PRIMARY KEY,
  n INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS audit (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  action TEXT NOT NULL,
  target TEXT DEFAULT '',
  detail TEXT DEFAULT '',
  ip TEXT DEFAULT '',
  created_at TEXT NOT NULL
);

/* 条款自定义模板：按「账号 + 单据类型」私有，不共享 */
CREATE TABLE IF NOT EXISTS term_templates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'contract',
  payload TEXT NOT NULL DEFAULT '{}',
  owner_id INTEGER,
  is_default INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_term_templates_owner ON term_templates(owner_id, type);

/* 工作台「今日毒鸡汤」：句子库 + 每人每天一条的发放记录，保证同一个人跨天不重样 */
CREATE TABLE IF NOT EXISTS quotes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  text TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS quote_daily (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  day TEXT NOT NULL,
  quote_id INTEGER NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE(user_id, day)
);
CREATE INDEX IF NOT EXISTS idx_quote_daily_user ON quote_daily(user_id);
CREATE INDEX IF NOT EXISTS idx_quote_daily_day ON quote_daily(day);
`);

/* ---------- v1.65.0 应收 / 回款 ----------
   应收台账：一张应收 = 一笔该收的钱（多来自合同，也可手工建）。
   回款记录：客户实际打进来的一笔钱，可能同时冲掉好几张应收，所以拆出 payment_allocs 核销明细。
   已收 / 未收不落库里算死，一律由核销明细汇总出来，改单或删单都不会留下脏数据。 */
db.exec(`
CREATE TABLE IF NOT EXISTS receivables (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER,
  source TEXT NOT NULL DEFAULT 'manual',
  document_id INTEGER,
  title TEXT DEFAULT '',
  amount REAL NOT NULL DEFAULT 0,
  due_date TEXT DEFAULT '',
  invoice_no TEXT DEFAULT '',
  note TEXT DEFAULT '',
  owner_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  deleted_by INTEGER
);
CREATE INDEX IF NOT EXISTS idx_receivables_customer ON receivables(customer_id);
CREATE INDEX IF NOT EXISTS idx_receivables_owner ON receivables(owner_id);
CREATE INDEX IF NOT EXISTS idx_receivables_deleted ON receivables(deleted_at);
CREATE INDEX IF NOT EXISTS idx_receivables_due ON receivables(due_date);
/* 同一张合同只能派生一张应收，避免重复点「从合同导入」生成两遍 */
CREATE UNIQUE INDEX IF NOT EXISTS idx_receivables_doc
  ON receivables(document_id) WHERE document_id IS NOT NULL AND deleted_at IS NULL;

/* v2.19.0 应收开票明细：一张应收可分多次开票（普票 / 专票），是否已开票由开票合计自动判定 */
CREATE TABLE IF NOT EXISTS receivable_invoices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  receivable_id INTEGER NOT NULL,
  invoice_no TEXT NOT NULL DEFAULT '',
  invoice_type TEXT NOT NULL DEFAULT 'general',
  amount REAL NOT NULL DEFAULT 0,
  invoice_date TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  invoice_file_id INTEGER,
  owner_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_receivable_invoices_rec ON receivable_invoices(receivable_id);
CREATE INDEX IF NOT EXISTS idx_receivable_invoices_date ON receivable_invoices(invoice_date);

CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  customer_id INTEGER,
  pay_date TEXT NOT NULL,
  amount REAL NOT NULL DEFAULT 0,
  method TEXT NOT NULL DEFAULT 'bank',
  account TEXT DEFAULT '',
  ref_no TEXT DEFAULT '',
  note TEXT DEFAULT '',
  owner_id INTEGER,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  deleted_by INTEGER
);
CREATE INDEX IF NOT EXISTS idx_payments_customer ON payments(customer_id);
CREATE INDEX IF NOT EXISTS idx_payments_owner ON payments(owner_id);
CREATE INDEX IF NOT EXISTS idx_payments_deleted ON payments(deleted_at);
CREATE INDEX IF NOT EXISTS idx_payments_date ON payments(pay_date);

CREATE TABLE IF NOT EXISTS payment_allocs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  payment_id INTEGER NOT NULL,
  receivable_id INTEGER NOT NULL,
  amount REAL NOT NULL DEFAULT 0,
  UNIQUE(payment_id, receivable_id)
);
CREATE INDEX IF NOT EXISTS idx_alloc_payment ON payment_allocs(payment_id);
CREATE INDEX IF NOT EXISTS idx_alloc_receivable ON payment_allocs(receivable_id);
`);

/* ---------- 安装状态：首访要不要进安装向导，全看这张表 ---------- */
db.exec(`CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
)`);
const readSetting = (k) => db.prepare('SELECT value FROM app_settings WHERE key=?').get(k);
const writeSetting = (k, v) => db.prepare('INSERT OR REPLACE INTO app_settings (key,value) VALUES (?,?)').run(k, String(v ?? ''));

if (!readSetting('installed')) {
  /* 老库升级：库里已经有账号或抬头，说明是旧版本已经在用，直接算装好，不能突然弹向导 */
  const legacy = db.prepare('SELECT COUNT(*) AS c FROM users').get().c > 0
    || db.prepare('SELECT COUNT(*) AS c FROM companies').get().c > 0;
  writeSetting('installed', legacy ? '1' : '0');
  if (legacy) {
    writeSetting('auth_mode', 'open');
    writeSetting('admin_confirm', '2');
    writeSetting('sys_name', 'CRM系统');
    writeSetting('sys_sub', '报价 · 合同 · 送货单');
  }
}
/* 全新部署（installed=0）不预置任何抬头和账号：这些都在安装向导里由用户自己配 */
const installed = String((readSetting('installed') || {}).value || '') === '1';

const seeds = [
  ['jxt', '苏州捷信通信息技术有限公司', '捷信通', '', '司婷婷', '18915588129', '0512-68138215'],
  ['yzl', '苏州悦智乐智能科技有限公司', '悦智乐', '', '', '', ''],
  ['ac', '苏州安驰电子科技有限公司', '安驰', '', '', '0512-68128072', ''],
];

if (installed && db.prepare('SELECT COUNT(*) AS c FROM companies').get().c === 0) {
  const ins = db.prepare('INSERT INTO companies (code,name,short_name,addr,rep,phone,fax,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?)');
  for (const s of seeds) ins.run(...s, nowISO(), nowISO());
}

if (installed && db.prepare('SELECT COUNT(*) AS c FROM users').get().c === 0) {
  db.prepare('INSERT INTO users (username,name,password,role,phone,active,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?)')
    .run('admin', '系统管理员', hashPassword('admin123'), 'admin', '', 1, nowISO(), nowISO());
}

/* ---------- 工作台「今日毒鸡汤」：首次启动把随包的语料灌进库，之后只在库里取 ---------- */
if (db.prepare('SELECT COUNT(*) AS c FROM quotes').get().c === 0) {
  try {
    /* 用 ROOT 拼路径而不是 import.meta.url：离线客户端是 esbuild 打成的单文件 CJS，没有 import.meta.url */
    const seed = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/quotes.json'), 'utf8'));
    const ins = db.prepare('INSERT OR IGNORE INTO quotes (text, created_at) VALUES (?, ?)');
    const stamp = nowISO();
    db.exec('BEGIN');
    try {
      for (const t of seed) ins.run(String(t), stamp);
      db.exec('COMMIT');
    } catch (e) {
      db.exec('ROLLBACK');
      throw e;
    }
    console.log(`工作台毒鸡汤语料已导入 ${db.prepare('SELECT COUNT(*) AS c FROM quotes').get().c} 条`);
  } catch (e) {
    console.error('毒鸡汤语料导入失败：', e.message);
  }
}

/* ---------- v1.7 多用户隔离迁移 ---------- */
const productCols = db.prepare('PRAGMA table_info(products)').all();
if (!productCols.some((c) => c.name === 'owner_id')) {
  db.exec('ALTER TABLE products ADD COLUMN owner_id INTEGER');
}
/* v1.72.7 货品成本价：老库补列，默认 0（不填就当作没录成本） */
if (!productCols.some((c) => c.name === 'cost')) {
  db.exec('ALTER TABLE products ADD COLUMN cost REAL DEFAULT 0');
}
const fallbackOwner = db.prepare("SELECT id FROM users WHERE role='admin' ORDER BY id LIMIT 1").get();

/* 旧货品没有 owner_id：优先按历史单据明细认领给单据 owner，剩下才回填管理员 */
for (const p of db.prepare('SELECT id,name,spec FROM products WHERE owner_id IS NULL').all()) {
  let ownerId = 0;
  const docs = db.prepare('SELECT owner_id,payload FROM documents WHERE owner_id IS NOT NULL AND payload LIKE ? ORDER BY id DESC LIMIT 30').all(`%${p.name}%`);
  for (const d of docs) {
    let items = [];
    try { items = (JSON.parse(d.payload || '{}').items) || []; } catch { items = []; }
    if (items.some((it) => String(it.name || '').trim() === String(p.name || '').trim()
      && (!p.spec || String(it.spec || '').trim() === String(p.spec || '').trim()))) {
      ownerId = d.owner_id;
      break;
    }
  }
  if (ownerId) db.prepare('UPDATE products SET owner_id=? WHERE id=?').run(ownerId, p.id);
}

if (fallbackOwner) {
  db.prepare('UPDATE customers SET created_by=? WHERE created_by IS NULL').run(fallbackOwner.id);
  db.prepare('UPDATE products SET owner_id=? WHERE owner_id IS NULL').run(fallbackOwner.id);
  db.prepare('UPDATE documents SET owner_id=? WHERE owner_id IS NULL').run(fallbackOwner.id);
  db.prepare('UPDATE files SET owner_id=? WHERE owner_id IS NULL').run(fallbackOwner.id);
}

/* ---------- v1.16 电子章库：把原公司主体的单枚章迁入全系统共享章库 ---------- */
if (fallbackOwner) {
  db.prepare(`INSERT OR IGNORE INTO stamps (name,file_id,owner_id,created_at,updated_at)
    SELECT COALESCE(NULLIF(short_name,''), name) || '电子章', stamp_file_id, ?, ?, ?
    FROM companies WHERE stamp_file_id IS NOT NULL`).run(fallbackOwner.id, nowISO(), nowISO());
}
db.exec('DROP INDEX IF EXISTS idx_customers_name');
db.exec('DROP INDEX IF EXISTS idx_products_name_spec');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_customers_owner_name ON customers(created_by, name)');
db.exec('DROP INDEX IF EXISTS idx_products_owner_name_spec');
db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_products_name_spec ON products(name, spec)');
db.exec('CREATE INDEX IF NOT EXISTS idx_products_owner ON products(owner_id)');

/* ---------- v1.8 仓库流转 / 回收站迁移 ---------- */
function ensureColumn(table, column, ddl) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all();
  if (!cols.some((c) => c.name === column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${ddl}`);
}
ensureColumn('documents', 'warehouse_status', "warehouse_status TEXT NOT NULL DEFAULT 'none'");
/* v1.93.0 客户简称：导出 PDF / Word / Excel 时文件名用「简称-单据号」 */
ensureColumn('customers', 'short_name', "short_name TEXT DEFAULT ''");
/* v2.10.0 客户对公开户信息：开户行、对公账户 */
ensureColumn('customers', 'bank_name', "bank_name TEXT DEFAULT ''");
ensureColumn('customers', 'bank_account', "bank_account TEXT DEFAULT ''");
/* v1.60.0 个人中心：每个账号自己选皮肤配色（blue / pink / yellow / green / purple） */
ensureColumn('users', 'skin', "skin TEXT NOT NULL DEFAULT 'blue'");
/* v1.61.0 个人中心：自定义头像，存 data/avatars 下的文件名（空表示用姓名首字） */
ensureColumn('users', 'avatar', 'avatar TEXT');
/* v1.62.0 个人中心：开单默认值（默认公司抬头 / 常用收货地址 / 默认经办人） */
ensureColumn('users', 'def_company', 'def_company INTEGER');
ensureColumn('users', 'def_addr', 'def_addr TEXT');
ensureColumn('users', 'def_agent', 'def_agent TEXT');
/* v1.62.0 个人中心：界面偏好 —— 字号 normal/large、表格密度 normal/compact、登录后默认落地页 */
ensureColumn('users', 'ui_font', "ui_font TEXT NOT NULL DEFAULT 'normal'");
ensureColumn('users', 'ui_density', "ui_density TEXT NOT NULL DEFAULT 'normal'");
ensureColumn('users', 'ui_landing', "ui_landing TEXT NOT NULL DEFAULT ''");
/* v2.2.0 个人中心：自定义主题 —— 主色、界面背景色（#rrggbb，空表示跟皮肤走）、字体族（''/yahei/hei/song/kai） */
ensureColumn('users', 'ui_brand', "ui_brand TEXT NOT NULL DEFAULT ''");
ensureColumn('users', 'ui_bg', "ui_bg TEXT NOT NULL DEFAULT ''");
ensureColumn('users', 'ui_face', "ui_face TEXT NOT NULL DEFAULT ''");
/* v1.38.0 成本表新增「品名」：生成报价单时只带 品名 + 配置名称 + 加点后总价 */
/* v2.18.0 应收新增「是否已开发票」（0 未开 / 1 已开） */
ensureColumn('receivables', 'invoiced', 'invoiced INTEGER NOT NULL DEFAULT 0');
/* v2.19.0 把 v2.18 的「已开票 / 发票号」迁移成一条开票明细（按整张应收金额、普票、取更新日期） */
{
  const done = db.prepare("SELECT value FROM app_settings WHERE key='mig_ar_invoices_v1'").get();
  if (!done) {
    const legacy = db.prepare(`SELECT r.id,r.amount,r.invoice_no,r.owner_id,r.created_at,r.updated_at FROM receivables r
      WHERE (r.invoiced=1 OR COALESCE(r.invoice_no,'')<>'')
        AND NOT EXISTS (SELECT 1 FROM receivable_invoices ri WHERE ri.receivable_id=r.id)`).all();
    for (const r of legacy) {
      const d = String(r.updated_at || r.created_at || '').slice(0, 10) || new Date().toISOString().slice(0, 10);
      const now = new Date().toISOString();
      db.prepare(`INSERT INTO receivable_invoices (receivable_id,invoice_no,invoice_type,amount,invoice_date,note,owner_id,created_at,updated_at)
        VALUES (?,?,?,?,?,?,?,?,?)`).run(r.id, String(r.invoice_no || ''), 'general', Number(r.amount) || 0, d, '从旧版开票标记迁移', r.owner_id || null, now, now);
    }
    db.prepare("INSERT OR REPLACE INTO app_settings (key,value) VALUES ('mig_ar_invoices_v1','1')").run();
  }
}
/* v2.20.0 开票明细关联发票文件（PDF / 图片），老库补列 */
ensureColumn('receivable_invoices', 'invoice_file_id', 'invoice_file_id INTEGER');
ensureColumn('cost_sheets', 'product_name', "product_name TEXT DEFAULT ''");
/* v1.44.0 条款模板可设一个「默认」：新建单据时自动套用 */
ensureColumn('term_templates', 'is_default', 'is_default INTEGER NOT NULL DEFAULT 0');
ensureColumn('documents', 'warehouse_at', 'warehouse_at TEXT');
ensureColumn('documents', 'warehouse_by', 'warehouse_by INTEGER');
ensureColumn('documents', 'warehouse_received_at', 'warehouse_received_at TEXT');
ensureColumn('documents', 'warehouse_received_by', 'warehouse_received_by INTEGER');
ensureColumn('documents', 'deleted_at', 'deleted_at TEXT');
ensureColumn('documents', 'deleted_by', 'deleted_by INTEGER');
ensureColumn('files', 'deleted_at', 'deleted_at TEXT');
ensureColumn('files', 'deleted_by', 'deleted_by INTEGER');
/* v1.26 回收站两级保留：purged_at 表示已从回收站「永久删除」、正在管理员保管区再留 30 天 */
ensureColumn('documents', 'purged_at', 'purged_at TEXT');
ensureColumn('documents', 'purged_by', 'purged_by INTEGER');
ensureColumn('files', 'purged_at', 'purged_at TEXT');
ensureColumn('files', 'purged_by', 'purged_by INTEGER');
db.exec('CREATE INDEX IF NOT EXISTS idx_documents_purged ON documents(purged_at)');
db.exec('CREATE INDEX IF NOT EXISTS idx_files_purged ON files(purged_at)');
db.exec('CREATE INDEX IF NOT EXISTS idx_documents_warehouse ON documents(warehouse_status)');
db.exec('CREATE INDEX IF NOT EXISTS idx_documents_deleted ON documents(deleted_at)');
db.exec('CREATE INDEX IF NOT EXISTS idx_files_deleted ON files(deleted_at)');
/* 系统日志页按时间倒序翻页、按天统计，audit 会一年一年长大，给它一个时间索引 */
db.exec('CREATE INDEX IF NOT EXISTS idx_audit_created ON audit(created_at)');
/* 工作台 / 单据列表都按「月份 + 类型」汇总，doc_date 上加索引让 substr 那类条件至少能走到扫描范围 */
db.exec('CREATE INDEX IF NOT EXISTS idx_documents_date ON documents(doc_date)');
/* 最常见的组合是「某类型 + 某时间段」，复合索引一次定位 */
db.exec('CREATE INDEX IF NOT EXISTS idx_documents_type_date ON documents(type, doc_date)');

/* ---------- v1.9 单据编号跨类型共用流水；报价转合同/送货单继承同一编号 ---------- */
db.exec('DROP INDEX IF EXISTS idx_documents_no');
db.exec('CREATE INDEX IF NOT EXISTS idx_documents_no ON documents(doc_no)');

/* ---------- v1.15 移除主管角色：历史 manager 账号按最小权限降为业务员 ---------- */
db.exec("UPDATE users SET role='sales' WHERE role='manager'");

/* ---------- v1.19 游客最近活动时间 ---------- */
if (!db.prepare('PRAGMA table_info(users)').all().some((c) => c.name === 'last_seen_at')) {
  db.exec('ALTER TABLE users ADD COLUMN last_seen_at TEXT');
}

/* ---------- v1.18 游客带短 ID：老游客按用户名补出「游客 XXXX」，方便管理员区分 ---------- */
{
  const taken = new Set();
  const guests = db.prepare("SELECT id,username,name FROM users WHERE role='guest' ORDER BY id").all();
  for (const g of guests) {
    let label = guestLabel(g.username);
    for (let len = 6; taken.has(label) && len <= 12; len += 2) label = guestLabel(g.username, len);
    taken.add(label);
    if (label !== g.name) {
      db.prepare('UPDATE users SET name=?, updated_at=? WHERE id=?').run(label, nowISO(), g.id);
    }
  }
}

/* ---------- v2.11 离线客户端：三张可同步表加全局唯一 uid，新行由触发器补 ---------- */
for (const t of ['customers', 'products', 'documents']) {
  ensureColumn(t, 'uid', 'uid TEXT');
  /* 老数据回填一次，之后 WHERE 条件扫不到行，几乎不花时间 */
  db.exec(`UPDATE ${t} SET uid = lower(hex(randomblob(16))) WHERE uid IS NULL OR uid = ''`);
  db.exec(`CREATE UNIQUE INDEX IF NOT EXISTS idx_${t}_uid ON ${t}(uid)`);
}
/* 离线客户端登记表：网页上每下载一次单文件 exe 就发一把 key，库里只存 sha256 */
db.exec(`CREATE TABLE IF NOT EXISTS offline_clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  key_hash TEXT NOT NULL UNIQUE,
  name TEXT DEFAULT '',
  created_at TEXT,
  last_sync_at TEXT,
  revoked_at TEXT
)`);

if (OFFLINE_MODE) {
  /* 离线模式：本机改动记进 sync_dirty，等「同步到服务器」时推上去。
     触发器合并成一个：补 uid + 记脏，替代普通模式下的 trg_<t>_uid */
  db.exec('CREATE TABLE IF NOT EXISTS sync_dirty (tbl TEXT NOT NULL, uid TEXT NOT NULL, PRIMARY KEY (tbl, uid))');
  for (const t of ['customers', 'products', 'documents']) {
    db.exec(`DROP TRIGGER IF EXISTS trg_${t}_uid`);
    db.exec(`DROP TRIGGER IF EXISTS trg_${t}_offline_ins`);
    db.exec(`DROP TRIGGER IF EXISTS trg_${t}_offline_upd`);
    db.exec(`CREATE TRIGGER trg_${t}_offline_ins AFTER INSERT ON ${t} BEGIN
      UPDATE ${t} SET uid = lower(hex(randomblob(16))) WHERE id = NEW.id AND (uid IS NULL OR uid = '');
      INSERT OR IGNORE INTO sync_dirty(tbl, uid) SELECT '${t}', uid FROM ${t} WHERE id = NEW.id AND uid IS NOT NULL AND uid <> '';
    END`);
    db.exec(`CREATE TRIGGER trg_${t}_offline_upd AFTER UPDATE ON ${t} BEGIN
      INSERT OR IGNORE INTO sync_dirty(tbl, uid) SELECT '${t}', NEW.uid WHERE NEW.uid IS NOT NULL AND NEW.uid <> '';
    END`);
  }
  /* 本机新建的行 id 从 10 亿起：快照里的服务器行 id 都在 10 亿以内，两边同时新增也不会撞 id。
     有单据引用时，同步后客户端按服务端返回的 idmap 把引用一起改掉 */
  for (const t of ['customers', 'products', 'documents']) {
    const seq = db.prepare('SELECT seq FROM sqlite_sequence WHERE name = ?').get(t);
    if (seq && Number(seq.seq) < 900000000) db.prepare('UPDATE sqlite_sequence SET seq = 900000000 WHERE name = ?').run(t);
    if (!seq) db.prepare('INSERT INTO sqlite_sequence(name, seq) SELECT ?, 900000000 WHERE EXISTS (SELECT 1 FROM sqlite_master WHERE type = ? AND name = ?)').run(t, 'table', t);
  }
} else {
  for (const t of ['customers', 'products', 'documents']) {
    db.exec(`CREATE TRIGGER IF NOT EXISTS trg_${t}_uid AFTER INSERT ON ${t} WHEN NEW.uid IS NULL OR NEW.uid = '' BEGIN
      UPDATE ${t} SET uid = lower(hex(randomblob(16))) WHERE id = NEW.id;
    END`);
  }
}

/** 从备份恢复时用：关闭当前连接并重新打开 app.db（表结构已存在，不用重跑建表） */
export function reopenDb() {
  try { db.close(); } catch { /* 已关闭 */ }
  db = new DatabaseSync(path.join(DATA_DIR, 'app.db'));
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  return db;
}

export function all(sql, ...params) {
  return db.prepare(sql).all(...params).map((r) => ({ ...r }));
}

export function get(sql, ...params) {
  const r = db.prepare(sql).get(...params);
  return r ? { ...r } : null;
}

export function run(sql, ...params) {
  const r = db.prepare(sql).run(...params);
  return { changes: Number(r.changes), lastId: Number(r.lastInsertRowid) };
}

export function tx(fn) {
  db.exec('BEGIN');
  try {
    const out = fn();
    db.exec('COMMIT');
    return out;
  } catch (e) {
    db.exec('ROLLBACK');
    throw e;
  }
}
