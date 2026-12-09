/* 试点包的出口：老 app.js 动态 import 这个文件，只拿 mountDashboard 一个函数。
   props 里的 ctx 由老前端注入（api / state / 格式化 / 跳转），Svelte 侧不自己 fetch 配置、不自己存 token。 */
import { mount, unmount } from 'svelte';
import Dashboard from './pages/Dashboard.svelte';
import type { Ctx } from './lib/types';

export function mountDashboard(
  target: HTMLElement,
  ctx: Ctx,
  params: URLSearchParams,
  onReady?: () => void,
): () => void {
  const app = mount(Dashboard, { target, props: { ctx, params, onReady } });
  /* 返回卸载函数：路由切走时由老路由调用，$effect 的清理和事件监听都能正常收尾 */
  return () => { unmount(app); };
}
