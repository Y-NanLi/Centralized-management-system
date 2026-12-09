/* 试点包的出口：老 app.js 先加载这个很小的入口，再按页面名动态加载对应组件的 chunk。
   props 里的 ctx 由老前端注入（api / state / 格式化 / 弹窗 / 跳转），组件不自己拿 token、不自己拉基础数据。 */
import { mount, unmount } from 'svelte';
import type { Ctx } from './lib/types';
/* shadcn-svelte 主题层（Tailwind v4）：构建时时输出到 assets/next/assets/style.css，由 index.html 引入 */
import './app.css';

/* 每个页面一个动态 import：vite 会拆成独立 chunk，进哪页只下那一页的代码 */
const loaders: Record<string, () => Promise<any>> = {
  dashboard: () => import('./pages/Dashboard.svelte'),
  products: () => import('./pages/Products.svelte'),
  files: () => import('./pages/Files.svelte'),
  users: () => import('./pages/Users.svelte'),
  logs: () => import('./pages/Logs.svelte'),
  recycle: () => import('./pages/Recycle.svelte'),
  warehouse: () => import('./pages/Warehouse.svelte'),
  docs: () => import('./pages/Docs.svelte'),
  doc: () => import('./pages/Doc.svelte'),
  customers: () => import('./pages/Customers.svelte'),
  customer: () => import('./pages/Customer.svelte'),
  me: () => import('./pages/Profile.svelte'),
  finance: () => import('./pages/Finance.svelte'),
  cost: () => import('./pages/Cost.svelte'),
  costEdit: () => import('./pages/CostEdit.svelte'),
  settings: () => import('./pages/Settings.svelte'),
  stamps: () => import('./pages/Stamps.svelte'),
  print: () => import('./pages/Print.svelte'),
  docEditor: () => import('./pages/DocEditor.svelte'),
  setup: () => import('./pages/Setup.svelte'),
};

export function hasPage(name: string): boolean {
  return Object.prototype.hasOwnProperty.call(loaders, name);
}

export function pageNames(): string[] {
  return Object.keys(loaders);
}

/**
 * 挂载一个试点页。
 * @returns 卸载函数：路由切走时由老路由调用，$effect 清理与事件监听都会正常收尾。
 */
export async function mountPage(
  name: string,
  target: HTMLElement,
  ctx: Ctx,
  params: URLSearchParams,
  onReady?: () => void,
): Promise<() => void> {
  const loader = loaders[name];
  if (!loader) throw new Error('试点包没有这个页面：' + name);
  const mod = await loader();
  const Comp = mod.default;
  const app = mount(Comp, { target, props: { ctx, params, onReady } });
  return () => { unmount(app); };
}
