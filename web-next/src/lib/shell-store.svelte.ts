/* 外壳的跨语言小状态：老 TS（app.ts / shell.ts）改写这里，Svelte 侧只负责按值重绘。
   原来外壳是 innerHTML 拼字符串再拿 querySelector 打补丁，现在改成「一份状态 + 组件渲染」，
   老代码只调用 setShellNav / setShellTopbar / setShellUser 三个入口。 */
export const shellStore = $state({
  /** 侧栏当前高亮的导航项（已经算过仓库角色归并） */
  active: '',
  /** 顶栏面包屑文字；带 page-head 的页面会置空 */
  crumb: '',
  /** 顶栏是否收起（页面自带大标题时收起，避免重复标题） */
  topbarHidden: false,
  /** 侧栏底部用户（改头像/改名字后由 setShellUser 换掉整个对象，触发重绘） */
  user: null as any,
});

export function setShellNav(active: string, crumb: string) {
  shellStore.active = active || '';
  shellStore.crumb = crumb || '';
}

export function setShellCrumb(crumb: string) {
  shellStore.crumb = crumb || '';
}

export function setShellTopbar(hidden: boolean) {  shellStore.topbarHidden = !!hidden;
}

export function setShellUser(u: any) {
  shellStore.user = u ? { ...u } : null;
}
