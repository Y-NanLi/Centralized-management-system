/* 试点页与老前端之间的契约：只声明用得到的那几个函数，老 core.js 的实现原样传进来。
   这样 web-next 不 import 老的编译产物，也不复制一份 state，两套代码共用同一个数据源。 */

export interface Ctx {
  api: (path: string, opts?: { method?: string; body?: unknown; headers?: Record<string, string> }) => Promise<any>;
  state: {
    user: AppUser | null;
    owners: Owner[];
    meta: any;
  };
  /** 金额：两位小数 + 千分位，和全站一致 */
  fmt: (n: unknown) => string;
  typeLabel: (t: string) => string;
  statusLabel: (t: string, s: string) => string;
  /** 跳转：直接改 hash，交给老路由处理，保证浏览器前进后退照常工作 */
  nav: (hash: string) => void;
}

export interface AppUser {
  id?: number;
  username?: string;
  name?: string;
  role?: string;
  role_label?: string;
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
  recent: RecentDoc[];
}
