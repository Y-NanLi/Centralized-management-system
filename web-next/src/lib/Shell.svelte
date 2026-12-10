<script lang="ts">
  /* 外壳（侧栏 + 顶栏 + 内容容器）· Svelte 版
     渲染结果和老 shell.ts 拼出来的 DOM 完全一致（class / id / data-nav 都不变），
     毛玻璃样式仍由 design-v3.css 的 .sidebar / .topbar 负责；
     差别在状态：高亮项、面包屑、顶栏收起、用户区都来自 shell-store，由老代码写、这里读。 */
  import type { Ctx } from './types';
  import { shellStore } from './shell-store.svelte';

  let { ctx, nav = [] as any[] }: { ctx: Ctx; nav?: any[] } = $props();

  const NAV_OPEN_KEY = 'crm_nav_open_v1';
  function navOpenMap(): Record<string, any> {
    try {
      return JSON.parse(localStorage.getItem(NAV_OPEN_KEY) || '{}') || {};
    } catch {
      return {};
    }
  }
  function navSaveOpen(key: string, open: boolean) {
    const m = navOpenMap();
    m[key] = open;
    try {
      localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(m));
    } catch {
      /* 隐私模式下忽略 */
    }
  }

  /* 分组展开状态记在本机，默认展开（和老实现同一套 key） */
  let openMap = $state<Record<string, any>>(navOpenMap());
  /* 手机端汉堡展开的整块导航 */
  let mobileOpen = $state(false);

  const me = $derived(shellStore.user || ctx.state.user);
  const role = $derived((me && me.role) || '');
  const isGuest = $derived(role === 'guest');
  const isWh = $derived(role === 'warehouse');
  const hideSettings = $derived(['guest', 'sales'].includes(role));

  const brand = $derived((ctx.state.meta && ctx.state.meta.brand) || ctx.state.brand || {});
  const sysName = $derived(brand.sys_name || 'CRM系统');
  const sysSub = $derived(brand.sys_sub || '报价 · 合同 · 送货单');
  const brandMark = $derived(brand.sys_mark || String(sysName).slice(0, 3).toUpperCase());
  const ver = $derived(ctx.state.meta && ctx.state.meta.version ? 'v' + ctx.state.meta.version : '');

  const userName = $derived((me && (me.name || me.username)) || '');
  const userInitial = $derived(String(userName || '?').slice(0, 1));

  const topInfo = $derived(
    role === 'admin'
      ? '管理员：默认查看全部成员工作台，可按成员切换'
      : isWh
        ? '仓库账号：只显示交到仓库的送货单，可接收、编辑、打印、完成'
        : '当前只显示你自己的客户、货品、单据和文件',
  );

  /* 导航：仓库账号只留仓库打单；admin 项只给管理员；settings 对游客/业务员隐藏 */
  const items = $derived.by(() => {
    const src = (nav || []).filter((n: any) => {
      if (isWh) return n.key === 'warehouse';
      return (
        (!n.admin || role === 'admin') &&
        (!n.warehouse || ['admin', 'warehouse'].includes(role)) &&
        (!hideSettings || n.key !== 'settings')
      );
    });
    return src
      .map((n: any) => (n.children ? { ...n, kids: n.children.filter((c: any) => !c.admin || role === 'admin') } : n))
      .filter((n: any) => !n.children || n.kids.length > 0);
  });

  const isOpen = (key: string) => openMap[key] !== false;
  const kidsActive = (n: any) => !!(n.kids && n.kids.some((c: any) => c.key === shellStore.active));

  function toggleGroup(key: string) {
    const next = !isOpen(key);
    openMap[key] = next;
    navSaveOpen(key, next);
  }

  function go(hash: string) {
    mobileOpen = false;
    ctx.nav(hash);
  }

  /* 手机端：不管是从菜单点、点头像，还是浏览器前进后退换了页，都把展开的导航收回去 */
  $effect(() => {
    const close = () => {
      mobileOpen = false;
    };
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  });
</script>

<div class="shell" class:nav-open={mobileOpen}>
  <aside class="sidebar">
    <button
      class="nav-toggle"
      type="button"
      aria-label="菜单"
      aria-expanded={mobileOpen}
      onclick={() => (mobileOpen = !mobileOpen)}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <g class="ic-menu"
          ><path
            d="M2 4.5h14M2 9h14M2 13.5h14"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          /></g
        >
        <g class="ic-x"
          ><path
            d="M4.2 4.2l9.6 9.6M13.8 4.2l-9.6 9.6"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          /></g
        >
      </svg>
    </button>
    <div class="brand">
      {#if brand.sys_logo}
        <div class="brand-mark has-img"><img src={brand.sys_logo} alt="" /></div>
      {:else}
        <div class="brand-mark">{brandMark}</div>
      {/if}
      <div class="brand-text">
        <b>{sysName}</b>
        <span>{isWh ? '仓库打单' : sysSub}</span>
        {#if ver}<i class="brand-ver">{ver}</i>{/if}
      </div>
    </div>
    <nav class="nav">
      {#each items as n (n.key)}
        {#if !n.children}
          <a
            class="nav-item"
            class:active={shellStore.active === n.key}
            data-nav={n.key}
            href={n.href}
            onclick={() => (mobileOpen = false)}><span class="ic">{@html n.icon}</span>{n.label}</a
          >
        {:else}
          <div class="nav-group" class:open={isOpen(n.key)} data-navgroup={n.key}>
            <button
              class="nav-group-head"
              class:active={kidsActive(n)}
              type="button"
              aria-expanded={isOpen(n.key)}
              onclick={() => toggleGroup(n.key)}
            >
              <span class="ic">{@html n.icon}</span>{n.label}
              <svg class="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"
                ><path
                  d="M2 3.7 5 6.7 8 3.7"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg
              >
            </button>
            <div class="nav-sub">
              {#each n.kids as c (c.key)}
                <a
                  class="nav-item sub"
                  class:active={shellStore.active === c.key}
                  data-nav={c.key}
                  href={c.href}
                  onclick={() => (mobileOpen = false)}><i class="dot"></i>{c.label}</a
                >
              {/each}
            </div>
          </div>
        {/if}
      {/each}
    </nav>
    <div class="userbox">
      <button
        class="avatar"
        class:has-img={!!(me && me.avatar)}
        type="button"
        title="个人中心"
        aria-label="个人中心"
        onclick={() => go('#/me')}
      >
        {#if me && me.avatar}
          <img src={ctx.avatarUrl(me.id, me.avatar)} alt={userName} />
        {:else}
          {userInitial}
        {/if}
      </button>
      <a class="who" href="#/me" title="个人中心" style="color:inherit;text-decoration:none">
        <b>{userName}</b>
        <span>{ctx.roleLabel(role)}{isGuest ? ' · 免登录' : ''}</span>
      </a>
      {#if isGuest}
        <a class="out" href="#/login">登录</a>
      {:else}
        <button class="out" type="button" style="background:none;border:0;padding:0;font:inherit;color:inherit" onclick={() => ctx.logout()}>
          退出
        </button>
      {/if}
    </div>
  </aside>
  <div class="main">
    <div class="topbar" hidden={shellStore.topbarHidden}>
      <div class="crumb">{shellStore.crumb || '工作台'}</div>
      <div class="spacer"></div>
      <div class="tiny">{topInfo}</div>
    </div>
    <div class="content" id="view"></div>
  </div>
</div>
