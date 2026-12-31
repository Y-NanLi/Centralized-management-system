/* 试点页与老前端之间的契约：只声明用得到的那几个函数，老 core.js / ui.js 的实现原样传进来。
   这样 web-next 不 import 老的编译产物，也不复制一份 state，两套代码共用同一个数据源。 */

export interface Ctx {
  api: (path: string, opts?: { method?: string; body?: unknown; headers?: Record<string, string>; timeout?: number }) => Promise<any>;
  state: {
    user: AppUser | null;
    token: string;
    owners: Owner[];
    meta: any;
    customers: any[];
    products: any[];
    stamps: any[];
    brand: any;
    [k: string]: any;
  };
  /** 金额：两位小数 + 千分位，和全站一致 */
  fmt: (n: unknown) => string;
  /** 数量：整数千分位，空值原样返回 */
  qtyFmt: (n: unknown) => string;
  typeLabel: (t: string) => string;
  statusLabel: (t: string, s: string) => string;
  roleLabel: (r: string) => string;
  /** 时间：把 2026-12-09T10:20:30 压成 2026-12-09 10:20 */
  dt: (v: unknown) => string;
  /** 带 token 的文件地址（<img> 发不出 Authorization 头） */
  fileUrl: (id: unknown) => string;
  avatarUrl: (id: unknown, ver?: unknown) => string;
  /** 跳转：直接改 hash，交给老路由处理，保证浏览器前进后退照常工作 */
  nav: (hash: string) => void;
  toast: (msg: string, isErr?: boolean) => void;
  confirmBox: (text: string, okText?: string) => Promise<boolean>;
  needLogin: (feature?: string) => any;
  /** 让老路由重跑当前页（必须整页重算时用） */
  rerender: () => void;
  previewFile: (f: any) => void;
  /** 金额转人民币大写 */
  cnyUpper: (n: unknown) => string;
  /** 毒鸡汤卡片 HTML（仓库页/工作台用，返回整段 HTML） */
  quoteCard: (q: any) => string;
  /** 今天（YYYY-MM-DD，服务器本地时区） */
  today: () => string;
  /** 皮肤列表 / 应用皮肤 / 应用界面偏好（字号、密度） */
  skins: any[];
  applySkin: (skin: string) => void;
  applyUi: (user: any) => void;
  /** 自定义主题：字体族清单 / 取账号里的主题 / 应用主题（remember=false 只做本地预览） */
  themeFaces: any[];
  themeOf: (user: any) => { brand: string; bg: string; face: string };
  applyTheme: (t: any, remember?: boolean) => any;
  applyAccountTheme: (user: any) => void;
  uiFonts: any[];
  uiDensities: any[];
  uiLandings: any[];
  /** 侧栏底部用户信息重画（改头像 / 改名字之后用） */
  refreshUserBox: () => void;
  /** 退出登录 */
  logout: () => void;
  /** 登录 / 注册成功后进系统（写 token、拉基础数据、挂外壳、路由） */
  enterSystem: (r: any, reg?: boolean) => Promise<void>;
  /** 进临时游客模式（弹说明卡、进工作台） */
  startGuest: () => Promise<void>;
}

export interface AppUser {
  id?: number;
  username?: string;
  name?: string;
  display_name?: string;
  role?: string;
  role_label?: string;
  avatar?: string;
  [k: string]: any;
}

export interface Owner {
  id: number;
  display_name: string;
  role?: string;
}

export interface TrendPoint {
  month: string;
  contract_amount: number;
}

export interface TaskItem {
  id: number;
  doc_no: string;
  customer_name?: string;
  doc_date: string;
  amount: number;
  /** 在抽屉里放了几天，7 天起标黄、15 天起标红 */
  days: number;
}

export interface RecentDoc {
  id: number;
  type: string;
  doc_no: string;
  customer_name?: string;
  owner_name?: string;
  owner_username?: string;
  amount: number;
  status: string;
  doc_date: string;
}

export interface DashboardData {
  month: string;
  owner_name?: string;
  counts: { quote: number; contract: number; delivery: number };
  amount: { quote: number; contract: number };
  customers: number;
  products: number;
  trend: TrendPoint[];
  tasks: { quote_no_contract: TaskItem[]; contract_no_delivery: TaskItem[] };
  finance: {
    outstanding: number;
    overdue_amount: number;
    overdue_count: number;
    invoiced_unpaid: number;
    invoiced_unpaid_count: number;
    uninvoiced_amount: number;
    count: number;
  };
  recent: RecentDoc[];
}

/** 列表页通用的接口返回形状（客户、货品、文件、日志、回收站等） */
export interface PagedList<T = any> {
  items?: T[];
  total?: number;
  page?: number;
  pages?: number;
  [k: string]: any;
}
