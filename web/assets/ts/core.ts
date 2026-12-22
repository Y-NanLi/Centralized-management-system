/* 集中管理系统 · 核心状态与工具 */

/** 登录用户 */
export interface User {
  id?: number;
  username?: string;
  name?: string;
  display_name?: string;
  role?: string;
  role_label?: string;
  phone?: string;
  avatar?: string;
  active?: number | boolean;
  default_landing?: string;
  [k: string]: any;
}

/** 全局状态：关系统一挂在这里，页面只读不写（写入口是 setState 类函数） */
export interface AppState {
  token: string;
  user: User | null;
  meta: any;
  brand: any;
  companies: any[];
  customers: any[];
  products: any[];
  stamps: any[];
  owners: any[];
  onUnauthorized: (() => void) | null;
  onLogout: (() => void) | null;
  onRerender: (() => void) | null;
  [k: string]: any;
}

const state: AppState = {
  token: localStorage.getItem('token') || '',
  user: null,
  meta: null,
  brand: null,
  companies: [],
  customers: [],
  products: [],
  stamps: [],
  onUnauthorized: null,
  onLogout: null,
  onRerender: null,
  owners: [],
};

const app: HTMLElement = document.getElementById('app');
const esc = (s: any): string => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (n: any): string => (Number(n) || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const qtyFmt = (n: any): string => (Number.isFinite(Number(n)) ? Number(n).toLocaleString('zh-CN') : esc(n));
const today = (): string => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const typeLabel = (t: string): string => ({ quote: '报价单', contract: '销售合同', delivery: '送货单' }[t] || t);
const statusLabel = (t: string, s: string): string => {
  const list = (state.meta && state.meta.statuses && state.meta.statuses[t]) || [];
  return (list.find((x) => x.key === s) || {}).label || s;
};
const roleLabel = (r: string): string => ({ admin: '管理员', sales: '业务员', warehouse: '仓库', guest: '游客' }[r] || r);

/* 打印 / 另存 PDF / 导出 Word 的默认文件名：有简称用简称，没有用客户全称，
   后面接单据类型和单据号，如「鹿明机器人报价单YZL-20261210001」 */
const docFileShort: Record<string, string> = { quote: '报价单', contract: '合同', delivery: '送货单' };
function shortNameOf(customer: any): string {
  const n = String(customer || '').trim();
  if (!n) return '';
  const hit = (state.customers || []).find((c) => String((c && c.name) || '').trim() === n);
  return String((hit && hit.short_name) || '').trim();
}
function docFileName(type: string, customer: any, no: any, shortIn?: any): string {
  const name = String(customer || '').trim();
  const head = String(shortIn || '').trim() || shortNameOf(name) || name;
  const raw = head + (docFileShort[type] || '') + String(no || '').trim();
  const safe = raw.replace(/[\\/:*?"<>|]/g, '').trim().slice(0, 100);
  return safe || (docFileShort[type] || '单据');
}
/* 临时把页面标题换成单据文件名，打印面板的「另存为 PDF」就会默认用这个名字 */
function withDocFileTitle(name: string, fn: () => void): void {
  const old = document.title;
  const restore = () => { setTimeout(() => { document.title = old; }, 800); };
  document.title = name || old;
  window.addEventListener('afterprint', restore, { once: true });
  try { fn(); } finally { setTimeout(restore, 8000); }
}

function fileUrl(id: any): string {
  return `/api/files/${id}/raw${state.token ? '?token=' + encodeURIComponent(state.token) : ''}`;
}

/* 头像地址：带 token（<img> 发不出 Authorization 头）+ 头像文件名做版本号，换图立刻生效 */
function avatarUrl(id: any, ver?: any): string {
  if (!id) return '';
  const q = new URLSearchParams();
  if (state.token) q.set('token', state.token);
  if (ver) q.set('v', String(ver));
  return `/api/users/${id}/avatar${q.toString() ? '?' + q.toString() : ''}`;
}

async function fileDataUrl(id) {
  const res = await fetch(fileUrl(id));
  if (!res.ok) throw new Error('章图读取失败');
  const blob = await res.blob();
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result || ''));
    r.onerror = () => reject(new Error('章图读取失败'));
    r.readAsDataURL(blob);
  });
}

/** 请求选项：body 传对象会自动 JSON 化，传 FormData 则原样上传 */
export interface ApiOpts {
  method?: string;
  headers?: Record<string, string>;
  body?: any;
  timeout?: number;
}

async function api(path: string, opts: ApiOpts = {}): Promise<any> {
  const headers = { ...(opts.headers || {}) };
  if (state.token) headers.Authorization = 'Bearer ' + state.token;
  let body = opts.body;
  if (body && !(body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  /* 可选超时：服务被挂起时别让界面永远转圈 */
  let timer = null;
  let signal;
  if (opts.timeout) {
    const ctrl = new AbortController();
    signal = ctrl.signal;
    timer = setTimeout(() => ctrl.abort(), opts.timeout);
  }
  let res;
  try {
    res = await fetch('/api' + path, { method: opts.method || 'GET', headers, body, signal });
  } finally {
    if (timer) clearTimeout(timer);
  }
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('application/json')) {
    if (!res.ok) throw new Error('请求失败 ' + res.status);
    return res;
  }
  const j = await res.json();
  if (!j.ok) {
    if (res.status === 401 && !['/auth/me', '/auth/login', '/auth/login/confirm', '/auth/login/set-password', '/auth/register', '/auth/guest'].includes(path) && state.onUnauthorized) state.onUnauthorized();
    throw new Error(j.error || '请求失败');
  }
  return j.data;
}

/* ---------------- 基础 UI ---------------- */
let toastTimer = null;
function toast(msg: string, isErr = false): void {
  let el = document.querySelector<HTMLElement>('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.toggle('err', !!isErr);
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

export interface ModalOpts {
  title?: string;
  body?: string;
  footer?: string;
  wide?: boolean;
}

function modal({ title = '', body = '', footer = '', wide = false }: ModalOpts) {
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = `<div class="modal ${wide ? 'wide' : ''}">
      <div class="m-head"><h3>${esc(title)}</h3><div class="x" data-close>×</div></div>
      <div class="m-body">${body}</div>
      <div class="m-foot">${footer || '<button class="btn" data-close>关闭</button>'}</div>
    </div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.addEventListener('click', (e) => { if (e.target === ov || (e.target as HTMLElement).hasAttribute('data-close')) close(); });
  return { root: ov, close };
}

function confirmBox(text: string, okText = '确定'): Promise<boolean> {
  return new Promise((resolve) => {
    const m = modal({
      title: '请确认',
      body: `<p style="margin:6px 0 10px">${esc(text)}</p>`,
      footer: `<button class="btn" data-close>取消</button><button class="btn danger" id="okBtn">${esc(okText)}</button>`,
    });
    m.root.querySelector<HTMLElement>('#okBtn').onclick = () => { m.close(); resolve(true); };
    m.root.querySelectorAll<HTMLElement>('[data-close]').forEach((b) => b.addEventListener('click', () => resolve(false)));
  });
}

/* 游客点到「登录账号才有」的功能：统一弹这个提示，不静默失败也不直接跳走 */
function needLogin(feature?: string | null) {
  const m = modal({
    title: '需要登录账户',
    body: `<p style="margin:4px 0 10px"><b>${esc(feature || '该功能')}</b>只对登录账号开放，游客身份暂时用不了。</p>
      <p style="margin:0;color:#6b7280;line-height:1.8">工作台、单据、客户、货品和文件照常能用。登录或注册后，这台浏览器里已经做的数据会自动并进你的账号，不会丢。</p>`,
    footer: '<button class="btn" data-close>先看看别的</button><a class="btn primary" id="gotoLogin" href="#/login">去登录 / 注册</a>',
  });
  const go = m.root.querySelector<HTMLElement>('#gotoLogin');
  if (go) go.addEventListener('click', () => m.close());
  return m;
}

/* 请求序号，避免旧请求覆盖新页面 */
export let seq = 0;
export function nextSeq() { return ++seq; }

/* ---------------- 人民币大写 ---------------- */
function cnyUpper(n: any): string {
  const amount = Math.round((Number(n) || 0) * 100) / 100;
  if (!amount) return '零元整';
  const negative = amount < 0;
  let abs = Math.abs(amount);
  const fraction = ['角', '分'];
  const digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const unit = [['元', '万', '亿', '兆'], ['', '拾', '佰', '仟']];
  let s = '';
  for (let i = 0; i < fraction.length; i++) s += (digit[Math.floor(abs * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');
  s = s || '整';
  abs = Math.floor(abs);
  for (let i = 0; i < unit[0].length && abs > 0; i++) {
    let p = '';
    for (let j = 0; j < unit[1].length && abs > 0; j++) { p = digit[abs % 10] + unit[1][j] + p; abs = Math.floor(abs / 10); }
    s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s;
  }
  return (negative ? '负' : '') + s.replace(/(零.)*零元/, '元').replace(/(零.)+/g, '零').replace(/^整$/, '零元整');
}


/* ---------------- 皮肤配色 ---------------- */
/* 5 套皮肤，只换「点缀色」：主按钮、导航选中、链接、卡片标题竖条、KPI 色条、背景光斑。
   颜色值定义在 app.css 的 html[data-skin="xxx"] 里，这里只管切换和记本地缓存。 */
const SKINS: { key: string; label: string; dot: string; desc: string }[] = [
  { key: 'blue', label: '静谧蓝', dot: '#2f6fd0', desc: '默认，偏冷静的商务蓝' },
  { key: 'pink', label: '樱花粉', dot: '#e04b86', desc: '柔和一点的粉，适合日常录单' },
  { key: 'yellow', label: '暖阳金', dot: '#d99a10', desc: '偏暖的金黄，白天看屏幕更松弛' },
  { key: 'green', label: '竹青绿', dot: '#1f9c6a', desc: '清爽的绿，长时间核单不累眼' },
  { key: 'purple', label: '暮光紫', dot: '#8b5cf6', desc: '稳重的紫，偏设计感' },
];
const SKIN_KEY = 'crm_skin';
const isSkin = (v: any): boolean => SKINS.some((s) => s.key === v) || v === 'custom';
/* 切皮肤：只改根节点属性，CSS 变量会跟着变；同时写 localStorage，刷新瞬间不会先闪一下蓝。
   切回预设皮肤时把自定义主题（主色 / 背景 / 字体）的内联变量清掉。 */
function applySkin(skin?: string | null): string {
  const k = isSkin(skin) ? String(skin) : 'blue';
  if (k !== 'custom') clearThemeVars();
  document.documentElement.setAttribute('data-skin', k);
  try { localStorage.setItem(SKIN_KEY, k); } catch { /* 隐私模式忽略 */ }
  return k;
}

/* ---------------- 界面偏好：字号 / 表格密度 / 默认落地页 ---------------- */
const UI_FONTS = [
  { key: 'normal', label: '标准', desc: '默认大小' },
  { key: 'large', label: '大字', desc: '整体放大一档，投影和远看更清楚' },
];
const UI_DENSITIES = [
  { key: 'normal', label: '舒适', desc: '默认行高' },
  { key: 'compact', label: '紧凑', desc: '表格更密，一屏多看几行' },
];
const UI_LANDINGS = [
  { key: '', label: '按身份默认', desc: '仓库落仓库打单，其他落工作台' },
  { key: '/dashboard', label: '工作台', desc: '先看数据和待跟进' },
  { key: '/docs', label: '单据列表', desc: '直接进单据中心' },
  { key: '/customers', label: '客户档案', desc: '常维护客户就用这个' },
  { key: '/files', label: '文件库', desc: '常传附件就用这个' },
];
const UI_KEY = 'crm_ui';
/* 只改根节点属性，CSS 里按属性给规则；写 localStorage 让刷新瞬间就是用户选的字号 */
function applyUi(prefs?: any): { font: string; density: string } {
  const p = prefs || {};
  const font = p.ui_font === 'large' ? 'large' : 'normal';
  const density = p.ui_density === 'compact' ? 'compact' : 'normal';
  document.documentElement.setAttribute('data-font', font);
  document.documentElement.setAttribute('data-density', density);
  try { localStorage.setItem(UI_KEY, JSON.stringify({ font, density })); } catch { /* 隐私模式忽略 */ }
  return { font, density };
}
try { applyUi(JSON.parse(localStorage.getItem(UI_KEY) || '{}')); } catch { applyUi({}); }

/* ---------------- 自定义主题：主色 / 界面背景色 / 字体族 ----------------
   和 5 套预设皮肤共用一套 CSS 变量，只是改成写在根节点的内联样式上（内联优先级最高，
   不用为每种颜色再写一条 CSS）。换色时只改这几项：brand 系列 + 背景底色 + 天光； 
   表格灰调、状态色（红黄绿）不动，保证单据状态还能一眼分清。 */
const THEME_FACES = [
  { key: '', label: '系统默认', desc: '苹果 / 微软雅黑自动匹配' },
  { key: 'yahei', label: '微软雅黑', desc: '最常见的无衬线，字面干净' },
  { key: 'hei', label: '黑体', desc: '笔画粗一点，投屏和远看更清楚' },
  { key: 'song', label: '宋体', desc: '传统公文味道' },
  { key: 'kai', label: '楷体', desc: '偏手写，适合少量标题' },
];
const FACE_STACK: Record<string, string> = {
  '': '',
  yahei: '"Microsoft YaHei","PingFang SC","Hiragino Sans GB",sans-serif',
  hei: 'SimHei,"Heiti SC","Microsoft YaHei",sans-serif',
  song: 'SimSun,"Songti SC","Noto Serif CJK SC",serif',
  kai: 'KaiTi,"Kaiti SC","STKaiti",serif',
};
const THEME_KEY = 'crm_theme';
const CUSTOM_PROPS = ['--brand', '--brand-2', '--brand-deep', '--brand-soft', '--brand-rgb', '--brand2-rgb',
  '--bg', '--sky-a', '--sky-b', '--sky-c', '--warm', '--ui-face'];
const isHex = (v: any): boolean => /^#[0-9a-fA-F]{6}$/.test(String(v || ''));

function hexRgb(hex: string): string {
  const h = String(hex).replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(',');
}
/* 往白（或黑）方向混：ratio 0 = 原色，1 = 目标色 */
function mixHex(hex: string, target: string, ratio: number): string {
  const a = hexRgb(hex).split(',').map(Number);
  const b = hexRgb(target).split(',').map(Number);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * ratio));
  return '#' + c.map((v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
}
function themeOf(u: any): { brand: string; bg: string; face: string } {
  const s = u || {};
  return {
    brand: isHex(s.ui_brand) ? String(s.ui_brand).toLowerCase() : '',
    bg: isHex(s.ui_bg) ? String(s.ui_bg).toLowerCase() : '',
    face: THEME_FACES.some((f) => f.key === String(s.ui_face || '')) ? String(s.ui_face || '') : '',
  };
}
function clearThemeVars() {
  const root = document.documentElement;
  for (const p of CUSTOM_PROPS) root.style.removeProperty(p);
  try { localStorage.removeItem(THEME_KEY); } catch { /* 忽略 */ }
}
/* 应用自定义主题：remember=false 表示只是本地预览（还没存到账号） */
function applyTheme(t?: any, remember = true) {
  const th = {
    brand: isHex(t && t.brand) ? String(t.brand).toLowerCase() : '',
    bg: isHex(t && t.bg) ? String(t.bg).toLowerCase() : '',
    face: THEME_FACES.some((f) => f.key === String((t && t.face) || '')) ? String(t.face || '') : '',
  };
  const root = document.documentElement;
  if (!th.brand && !th.bg && !th.face) {
    /* 三个都空：只清掉内联变量，不擅自改成蓝——皮肤由 applySkin / data-skin 决定 */
    clearThemeVars();
    return th;
  }
  if (th.brand) {
    root.style.setProperty('--brand', th.brand);
    root.style.setProperty('--brand-2', mixHex(th.brand, '#ffffff', 0.3));
    root.style.setProperty('--brand-deep', mixHex(th.brand, '#000000', 0.22));
    root.style.setProperty('--brand-soft', mixHex(th.brand, '#ffffff', 0.92));
    root.style.setProperty('--brand-rgb', hexRgb(th.brand));
    root.style.setProperty('--brand2-rgb', hexRgb(mixHex(th.brand, '#ffffff', 0.3)));
  } else {
    for (const p of ['--brand', '--brand-2', '--brand-deep', '--brand-soft', '--brand-rgb', '--brand2-rgb']) root.style.removeProperty(p);
  }
  /* 背景色：底色直接换，顶上的天光按同一色系调成很淡的几层，不抢内容 */
  const bgBase = th.bg || '#f4f6fa';
  if (th.bg) root.style.setProperty('--bg', th.bg);
  else root.style.removeProperty('--bg');
  root.style.setProperty('--sky-a', hexRgb(mixHex(bgBase, '#ffffff', 0.35)));
  root.style.setProperty('--sky-b', hexRgb(mixHex(bgBase, '#ffffff', 0.45)));
  root.style.setProperty('--sky-c', hexRgb(mixHex(bgBase, '#ffffff', 0.6)));
  root.style.setProperty('--warm', hexRgb(mixHex(bgBase, '#ffffff', 0.7)));
  if (th.face) root.style.setProperty('--ui-face', FACE_STACK[th.face]);
  else root.style.removeProperty('--ui-face');
  document.documentElement.setAttribute('data-skin', 'custom');
  if (remember) {
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(th));
      localStorage.setItem(SKIN_KEY, 'custom');
    } catch { /* 隐私模式忽略 */ }
  }
  return th;
}

/* 首屏：先把本机记住的皮肤/主题贴上，再等账号资料回来覆盖，刷新不会闪 */
const bootSkin = applySkin(localStorage.getItem(SKIN_KEY));
if (bootSkin === 'custom') {
  try { applyTheme(JSON.parse(localStorage.getItem(THEME_KEY) || 'null') || {}, false); } catch { /* 忽略脏数据 */ }
}

/* ---------------- 路由解析 ---------------- */
function parseHash(): { path: string; q: URLSearchParams } {
  const raw = location.hash.replace(/^#/, '') || '/dashboard';
  const [path, qs] = raw.split('?');
  return { path, q: new URLSearchParams(qs || '') };
}

function rerender() {
  if (state.onRerender) state.onRerender();
  else location.reload();
}

function dt(iso: any, fallback = '—'): string {
  if (!iso) return fallback;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return fallback;
  return d.toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-');
}

/* 今日毒鸡汤卡片：工作台与仓库打单页共用，取不到句子时返回空串 */
function quoteCard(qt: any): string {
  if (!qt || !qt.text) return '';
  return `<div class="quote-card"><div class="q-mark">“</div><div class="q-body"><div class="q-text">${esc(qt.text)}</div></div></div>`;
}

/* 单据明细里“参考价”提示：从货品库带出的价格先按参考价灰显。
   单价格用一条轮播在「成本价格 / 参考价格」之间来回滚，
   金额格只留「此金额 N 日未更新」的时效提示（也就是 hover 那句）。 */
const REF_DAY = 86400000;
function refPriceTip(it: any): any {
  if (!it || !it.ref || !it.ref.at) return null;
  const days = Math.floor((Date.now() - Date.parse(it.ref.at)) / REF_DAY);
  const stale = Number.isFinite(days) && days >= 3;
  const cls = !stale ? 'grey' : days >= 15 ? 'red' : days >= 7 ? 'amber' : 'grey';
  const short = stale ? `此金额${days}日未更新` : '参考价待确认';
  const title = short + ' · 手填单价才计入合计';
  const prod = it.ref.pid ? (state.products || []).find((x) => String(x.id) === String(it.ref.pid)) : null;
  const money = (v) => Number(v).toLocaleString('zh-CN', { maximumFractionDigits: 2 });
  const cost = prod ? Number(prod.cost) : 0;
  const price = prod ? Number(prod.price) : Number(it.price);
  const lines = [
    '成本价格：' + (cost > 0 ? money(cost) : '未录'),
    '参考价格：' + (price > 0 ? money(price) : '未录'),
  ];
  return { days, stale, cls, short, title, lines };
}
function refPriceTipHtml(it: any): string | null {
  const t = refPriceTip(it);
  if (!t) return null;
  if (t.lines.length < 2) return `<span class="stale ${t.cls}" title="${esc(t.title)}">${esc(t.lines[0])}</span>`;
  return `<span class="stale tick ${t.cls}" title="${esc(t.title)}"><span class="tickIn">${t.lines.map((l) => `<i>${esc(l)}</i>`).join('')}</span></span>`;
}
/* 金额格那句「N 日未更新」 */
function refStaleTipHtml(it: any): string | null {
  const t = refPriceTip(it);
  if (!t) return null;
  return `<span class="stale ${t.cls}" title="${esc(t.title)}">${esc(t.short)}</span>`;
}

export { state, app, esc, fmt, qtyFmt, today, typeLabel, statusLabel, roleLabel, fileUrl, avatarUrl, fileDataUrl, api, toast, modal, confirmBox, needLogin, cnyUpper, parseHash, rerender, dt, docFileName, withDocFileTitle, quoteCard, refPriceTip, refPriceTipHtml, refStaleTipHtml, SKINS, applySkin, UI_FONTS, UI_DENSITIES, UI_LANDINGS, applyUi, THEME_FACES, themeOf, applyTheme };
