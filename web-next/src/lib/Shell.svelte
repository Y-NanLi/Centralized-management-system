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

  /* ---------------- 顶栏全局搜索 ----------------
     一次查单据 / 客户 / 货品 / 文件，后端按账号权限过滤，前端只负责展示与跳转。
     桌面与平板显示，手机端收起（列表页各自都有搜索框）。 */
  let kw = $state('');
  let panelOpen = $state(false);
  let searching = $state(false);
  let hits = $state<any>(null);
  let box: HTMLElement | undefined = $state();
  /* 面板用 fixed 定位，位置按输入框实时算，避免被侧栏的滚动容器裁掉 */
  let panelStyle = $state('');
  let timer: any = null;
  let askSeq = 0;

  const q0 = $derived(kw.trim());
  const hitTotal = $derived(
    hits ? hits.counts.docs + hits.counts.customers + hits.counts.products + hits.counts.files : 0,
  );

  /* 结果按渲染顺序摊平，键盘上下选中的就是这一串 */
  const hitRows = $derived.by(() => {
    const out: { kind: string; hit: any }[] = [];
    if (!hits) return out;
    for (const d of hits.docs || []) out.push({ kind: 'doc', hit: d });
    for (const c of hits.customers || []) out.push({ kind: 'customer', hit: c });
    for (const p of hits.products || []) out.push({ kind: 'product', hit: p });
    for (const f of hits.files || []) out.push({ kind: 'file', hit: f });
    return out;
  });
  let active = $state(-1);

  function rowIndex(kind: string, id: number) {
    return hitRows.findIndex((r) => r.kind === kind && Number(r.hit.id) === Number(id));
  }

  function scrollActive() {
    const rows = document.querySelectorAll('.tb-panel .tb-row');
    const el = rows[active] as HTMLElement | undefined;
    if (el) el.scrollIntoView({ block: 'nearest' });
  }

  function onKwInput() {
    clearTimeout(timer);
    if (!q0) {
      hits = null;
      panelOpen = false;
      searching = false;
      return;
    }
    placePanel();
    panelOpen = true;
    active = -1;
    timer = setTimeout(() => void runSearch(q0), 220);
  }

  /* 面板挂到 body：侧栏有毛玻璃（backdrop-filter）自成一个层叠上下文，
     留在侧栏里会被主区的毛玻璃卡片盖住，只能提升到 body 才压得住 */
  function toBody(node: HTMLElement) {
    document.body.appendChild(node);
    return {
      destroy() {
        node.remove();
      },
    };
  }

  function placePanel() {
    if (!box) return;
    const r = box.getBoundingClientRect();
    const w = Math.max(330, Math.min(430, window.innerWidth - 24));
    const left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8));
    panelStyle = `top:${Math.round(r.bottom + 6)}px;left:${Math.round(left)}px;width:${Math.round(w)}px;`;
  }

  async function runSearch(q: string) {
    const mine = ++askSeq;
    searching = true;
    try {
      const r: any = await ctx.api('/search?q=' + encodeURIComponent(q));
      if (mine !== askSeq) return;
      hits = r;
      active = -1;
    } catch {
      if (mine === askSeq) hits = null;
    } finally {
      if (mine === askSeq) searching = false;
    }
  }

  function clearKw() {
    kw = '';
    hits = null;
    panelOpen = false;
    searching = false;
  }

  /* 单据副标题：类型 · 客户（客户没填就退单据标题，别重复类型） */
  function docSub(d: any) {
    const t = ctx.typeLabel ? ctx.typeLabel(d.type) : String(d.type || '');
    const title = d.title && d.title !== t ? d.title : '';
    const who = d.customer_name || title || '';
    return who ? t + ' · ' + who : t;
  }

  function searchAll(e?: Event) {
    e?.preventDefault();
    const q = q0;
    if (!q) return;
    panelOpen = false;
    go('#/docs?q=' + encodeURIComponent(q));
  }

  function pick(hit: any, kind: string) {
    panelOpen = false;
    if (kind === 'doc') go('#/doc?id=' + hit.id);
    else if (kind === 'customer') go('#/customer?id=' + hit.id);
    else if (kind === 'product') go('#/products?q=' + encodeURIComponent(hit.spec || hit.name));
    else go('#/files?q=' + encodeURIComponent(hit.name));
  }

  /* 点空白处收起；Esc 也收起 */
  $effect(() => {
    const onDown = (e: MouseEvent) => {
      if (!panelOpen) return;
      const t = e.target as HTMLElement | null;
      if (box && box.contains(t as Node)) return;
      if (t && t.closest && t.closest('.tb-panel')) return;
      panelOpen = false;
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  });

  /* ---------------- 离线客户端状态条 ----------------
     只在单文件 exe 离线客户端里显示：本机服务 /api/offline/status 返回 offline:true 才出现；
     主站没有这个接口（404），什么都不显示，线上界面不受影响。 */
  let off = $state<any>(null);
  let offSyncing = $state(false);
  let offEditing = $state(false);
  let offUrl = $state('');
  let offSaving = $state(false);
  let offQuit = $state(false);
  let offNewTipShown = false; /* 客户端有新版本的提示每次打开只弹一次 */
  let offLastMode = ''; /* 上一轮看到的数据源模式：cloud / local，用来识别模式切换 */
  let offPendingToastShown = false; /* 模式切换前写入 sessionStorage 的提示，刷新后弹一次 */

  const OFF_TICK_MS = 4000; /* 4 秒看一次数据源模式（真正切换由本机看门狗完成） */
  /* 能自动刷新当前页面的路由（列表/看板类；单据编辑、成本编辑、打印、设置这类有未保存内容的不动） */
  const OFF_REFRESH_PATHS = ['/dashboard', '/customers', '/customer', '/docs', '/products', '/warehouse', '/files', '/recycle', '/logs', '/stamps'];

  function verNewer(a: string, b: string): boolean {
    const pa = String(a || '').split('.').map((x) => parseInt(x, 10) || 0);
    const pb = String(b || '').split('.').map((x) => parseInt(x, 10) || 0);
    for (let i = 0; i < 3; i++) {
      const x = pa[i] || 0, y = pb[i] || 0;
      if (x !== y) return x > y;
    }
    return false;
  }

  const offOutdated = $derived(!!(off && off.version && off.server_version && verNewer(off.server_version, off.version)));

  /* 拉回新数据后能不能直接刷新当前页面：弹窗开着、正在输入框里打字、或在单据编辑页就不刷 */
  function canAutoRefresh(): boolean {
    if (document.querySelector('.overlay, .off-bye, [role="dialog"]')) return false;
    const ae = document.activeElement as HTMLElement | null;
    if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.tagName === 'SELECT' || ae.isContentEditable)) return false;
    const p = location.hash.replace(/^#/, '').split('?')[0] || '/dashboard';
    return OFF_REFRESH_PATHS.includes(p);
  }

  /* 数据源切换后页面需要刷新才能读到新数据源：把提示存一下，刷新后弹出来 */
  function reloadWithToast(msg: string, isErr = false) {
    try { sessionStorage.setItem('off_mode_toast', JSON.stringify({ msg, isErr })); } catch { /* 忽略 */ }
    setTimeout(() => location.reload(), 500);
  }

  const modeOf = (d: any): 'cloud' | 'local' => (d && d.mode === 'cloud' ? 'cloud' : 'local');

  async function loadOffline() {
    if (!ctx.state.user || isGuest) { off = null; offLastMode = ''; return null; }
    let next: any = null;
    try {
      const r = await fetch('/api/offline/status', { headers: { Authorization: 'Bearer ' + (ctx.state.token || '') } });
      if (!r.ok) { off = null; return null; }
      const j = await r.json();
      next = j && j.ok && j.data && j.data.offline ? j.data : null;
    } catch { next = null; off = null; }
    if (!next) { off = null; return null; }
    const nextMode = modeOf(next);
    const prevMode = offLastMode;
    off = next;
    if (!offPendingToastShown) {
      offPendingToastShown = true;
      try {
        const raw = sessionStorage.getItem('off_mode_toast');
        if (raw) {
          sessionStorage.removeItem('off_mode_toast');
          const t = JSON.parse(raw);
          if (t && t.msg) ctx.toast(String(t.msg), !!t.isErr);
        }
      } catch { /* 忽略 */ }
    }
    if (next.version && next.server_version && verNewer(next.server_version, next.version) && !offNewTipShown) {
      offNewTipShown = true;
      ctx.toast(next.hot_capable
        ? `客户端有新版本：服务器已是 v${next.server_version}，当前客户端 v${next.version}，关闭后重新双击客户端图标会自动更新`
        : `客户端有新版本：服务器已是 v${next.server_version}，当前客户端 v${next.version}，回网页重新点「生成客户端」即可升级`);
    }
    if (!prevMode) {
      offLastMode = nextMode;
    } else if (prevMode !== nextMode) {
      offLastMode = nextMode;
      if (nextMode === 'cloud') {
        const up: any = next.last_upload || {};
        const pushed = up.pushed ? Object.values(up.pushed as Record<string, number>).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
        const recent = up.at && Date.now() - Date.parse(up.at) < 60000;
        reloadWithToast(recent && pushed ? `服务器已恢复在线，离线改动已上传 ${pushed} 条，已切回云端数据` : '服务器已恢复在线，已切回云端数据');
      } else {
        const msg = '服务器连不上，已切换到本机离线数据，照常使用；恢复在线后自动上传离线改动并切回云端';
        if (canAutoRefresh()) reloadWithToast(msg);
        else ctx.toast(msg, true);
      }
    }
    return off;
  }

  /* 离线模式下手动点「上传本机改动」：立刻探一次服务器，在线就把本机改动传上去并切回云端数据 */
  async function uploadLocal() {
    if (offSyncing) return null;
    offSyncing = true;
    try {
      const r = await fetch('/api/offline/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (ctx.state.token || '') },
        body: '{}',
      });
      const j = await r.json().catch(() => null);
      if (!r.ok || !j || !j.ok) throw new Error((j && j.error) || ('HTTP ' + r.status));
      const d = j.data || {};
      const pushed = d.pushed_total || 0;
      const badN = d.failed ? d.failed.length : 0;
      let tip = pushed > 0 ? `本机改动已上传 ${pushed} 条，已切回云端数据` : '服务器在线，已切回云端数据';
      if (badN) tip += `，${badN} 条失败`;
      offSyncing = false;
      reloadWithToast(tip);
      return d;
    } catch (e: any) {
      ctx.toast(String(e.message || e), true);
      await loadOffline();
      return null;
    } finally {
      offSyncing = false;
    }
  }

  function startEditServer() {
    offUrl = (off && off.server_url) || '';
    offEditing = true;
  }

  async function saveOffServer() {
    if (offSaving) return;
    offSaving = true;
    try {
      const r = await fetch('/api/offline/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (ctx.state.token || '') },
        body: JSON.stringify({ server_url: offUrl }),
      });
      const j = await r.json().catch(() => null);
      if (!r.ok || !j || !j.ok) throw new Error((j && j.error) || ('HTTP ' + r.status));
      offEditing = false;
      ctx.toast('同步服务器地址已改为 ' + ((j.data && j.data.server_url) || offUrl));
      await loadOffline();
    } catch (e: any) {
      ctx.toast(String(e.message || e), true);
    } finally {
      offSaving = false;
    }
  }

  async function quitOffline() {
    const ok = await ctx.confirmBox('退出离线客户端？未上传的改动仍保存在本机，下次双击 exe 会自动上传。', '退出客户端');
    if (!ok) return;
    try {
      await fetch('/api/offline/exit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (ctx.state.token || '') },
        body: '{}',
      });
      offQuit = true;
    } catch (e: any) {
      ctx.toast(String(e.message || e), true);
    }
  }

  async function explainNewVersion() {
    await ctx.confirmBox(
      off?.hot_capable
        ? `服务器已经是 v${off?.server_version}，当前客户端还是 v${off?.version}。这个客户端支持热更新：点「退出」或关闭客户端后重新双击客户端图标，会自动从服务器拉取新版代码并生效，不用重新下载 exe；本机数据不会丢，改过的服务器地址也会保留。`
        : `服务器已经是 v${off?.server_version}，当前客户端还是 v${off?.version}。请回到网页版（系统设置 / 仓库打单 / 工作台右上角）重新点「生成客户端（.exe）」下载新版，覆盖旧 exe 即可；本机数据不会丢，改过的服务器地址也会保留。`,
      '知道了',
    );
  }

  /* 数据源模式由本机看门狗切换（在线→云端数据，离线→本机数据，恢复在线前自动上传本机改动）；
     页面只负责每 4 秒看一次状态条，发现模式变了就刷新页面换数据源；窗口重新获得焦点时立刻看一次 */
  $effect(() => {
    const who = ctx.state.user && !isGuest ? ctx.state.user.id : 0;
    if (!who) return;
    let stopped = false;
    let busy = false;
    let timer: any = null;
    const loop = async () => {
      if (stopped || busy) return;
      busy = true;
      try { await loadOffline(); } finally { busy = false; }
      if (stopped) return;
      clearTimeout(timer);
      timer = setTimeout(loop, OFF_TICK_MS);
    };
    const wake = () => {
      if (stopped || busy || document.visibilityState === 'hidden') return;
      clearTimeout(timer);
      loop();
    };
    loadOffline();
    timer = setTimeout(loop, OFF_TICK_MS);
    window.addEventListener('focus', wake);
    document.addEventListener('visibilitychange', wake);
    return () => {
      stopped = true;
      clearTimeout(timer);
      window.removeEventListener('focus', wake);
      document.removeEventListener('visibilitychange', wake);
    };
  });
</script>

{#snippet offStatusCard()}
  {#if offEditing}
    <div class="off-side off-editing" role="dialog" aria-label="修改同步服务器地址">
      <span class="off-tag">同步服务器</span>
      <input
        class="off-input"
        type="url"
        bind:value={offUrl}
        placeholder="http://192.168.1.10:9000"
        spellcheck="false"
        onkeydown={(e) => {
          if (e.key === 'Enter') saveOffServer();
          if (e.key === 'Escape') offEditing = false;
        }}
      />
      <div class="off-side-actions">
        <button type="button" class="off-btn" disabled={offSaving} onclick={saveOffServer}>
          {offSaving ? '保存中…' : '保存'}
        </button>
        <button type="button" class="off-btn off-btn-ghost" onclick={() => (offEditing = false)}>取消</button>
      </div>
    </div>
  {:else}
    <div class="off-side" class:off-down={off.mode === 'local'} role="status" aria-label={off.mode === 'local' ? '离线模式，使用本机数据' : '在线，使用云端数据'}>
      <div class="off-side-row">
        <span class="off-dot" title={off.mode === 'local' ? '服务器连不上' : '服务器在线'}></span>
        {#if off.mode === 'local'}
          <span class="off-tag">离线模式</span>
          <span class="off-state">使用本机数据</span>
        {:else}
          <span class="off-tag">离线客户端</span>
          <span class="off-state">在线 · 云端数据</span>
        {/if}
        {#if offOutdated}
          <button type="button" class="off-new" onclick={explainNewVersion} title="服务器已是 v{off.server_version}，当前客户端 v{off.version}，建议重新生成客户端升级">有新版本</button>
        {/if}
      </div>
      <div class="off-side-info">
        {#if off.mode === 'local'}
          {#if off.pending_total > 0}<b>待上传 {off.pending_total} 条</b>{:else}本机改动已全部上传{/if}
          <span class="off-sep">·</span>上次上传：{off.last_sync ? ctx.dt(off.last_sync) : '从未'}
          <div class="off-warn">服务器恢复后自动上传并切回云端</div>
        {:else}
          上次上传：{off.last_sync ? ctx.dt(off.last_sync) : '从未'}
          <span class="off-sep">·</span>使用云端数据
        {/if}
      </div>
      <div class="off-side-actions">
        {#if off.mode === 'local'}
          <button type="button" class="off-btn" disabled={offSyncing} onclick={uploadLocal}>
            {offSyncing ? '上传中…' : (off.pending_total > 0 ? '上传本机改动' : '重试连接')}
          </button>
        {/if}
        <button type="button" class="off-btn off-btn-ghost" onclick={startEditServer} title="修改同步服务器地址">改地址</button>
        <button type="button" class="off-btn off-btn-ghost off-btn-quit" onclick={quitOffline} title="退出离线客户端">退出</button>
      </div>
    </div>
  {/if}
{/snippet}

<div class="shell" class:nav-open={mobileOpen} class:has-off={!!off}>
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
    <div class="tb-search" bind:this={box}>
      <form class="tb-input" onsubmit={searchAll}>
        <svg class="tb-glass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="M15.5 15.5 21 21" />
        </svg>
        <input
          bind:value={kw}
          oninput={onKwInput}
          onfocus={() => {
            if (q0) {
              placePanel();
              panelOpen = true;
            }
          }}
          onkeydown={(e) => {
            if (e.key === 'Escape') {
              panelOpen = false;
              (e.currentTarget as HTMLInputElement).blur();
              return;
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              if (!hitRows.length) return;
              e.preventDefault();
              const n = hitRows.length;
              active = e.key === 'ArrowDown' ? (active + 1) % n : (active <= 0 ? n - 1 : active - 1);
              scrollActive();
              return;
            }
            if (e.key === 'Enter' && active >= 0 && hitRows[active]) {
              const r = hitRows[active];
              e.preventDefault();
              pick(r.hit, r.kind);
            }
          }}
          placeholder="搜单号 / 客户 / 货品 / 文件"
          aria-label="全局搜索"
          autocomplete="off"
          spellcheck="false"
        />
        {#if kw}
          <button type="button" class="tb-clear" onclick={clearKw} aria-label="清空搜索" title="清空">×</button>
        {/if}
      </form>

      {#if panelOpen && q0}
        <div class="tb-panel" style={panelStyle} use:toBody role="listbox" aria-label="搜索结果">
          {#if searching && !hits}
            <div class="tb-empty">搜索中…</div>
          {:else if !hits}
            <div class="tb-empty">搜索失败，稍后再试</div>
          {:else if hitTotal === 0}
            <div class="tb-empty">没有匹配「{q0}」的内容</div>
          {:else}
            <div class="tb-list">
            {#if hits.docs.length}
              <div class="tb-grp">单据 <span>{hits.counts.docs}</span></div>
              {#each hits.docs as d (d.id)}
                <button
                  type="button"
                  class="tb-row"
                  class:on={active === rowIndex('doc', d.id)}
                  onmouseenter={() => (active = rowIndex('doc', d.id))}
                  onclick={() => pick(d, 'doc')}
                >
                  <b>{d.doc_no}</b>
                  <span class="tb-sub">{docSub(d)}</span>
                </button>
              {/each}
            {/if}
            {#if hits.customers.length}
              <div class="tb-grp">客户 <span>{hits.counts.customers}</span></div>
              {#each hits.customers as c (c.id)}
                <button
                  type="button"
                  class="tb-row"
                  class:on={active === rowIndex('customer', c.id)}
                  onmouseenter={() => (active = rowIndex('customer', c.id))}
                  onclick={() => pick(c, 'customer')}
                >
                  <b>{c.name}</b>
                  <span class="tb-sub">{c.contact || c.phone || c.short_name || '—'}</span>
                </button>
              {/each}
            {/if}
            {#if hits.products.length}
              <div class="tb-grp">货品 <span>{hits.counts.products}</span></div>
              {#each hits.products as p (p.id)}
                <button
                  type="button"
                  class="tb-row"
                  class:on={active === rowIndex('product', p.id)}
                  onmouseenter={() => (active = rowIndex('product', p.id))}
                  onclick={() => pick(p, 'product')}
                >
                  <b>{p.name}</b>
                  <span class="tb-sub">{p.spec || '—'} · ￥{ctx.fmt ? ctx.fmt(p.price) : p.price}</span>
                </button>
              {/each}
            {/if}
            {#if hits.files.length}
              <div class="tb-grp">文件 <span>{hits.counts.files}</span></div>
              {#each hits.files as f (f.id)}
                <button
                  type="button"
                  class="tb-row"
                  class:on={active === rowIndex('file', f.id)}
                  onmouseenter={() => (active = rowIndex('file', f.id))}
                  onclick={() => pick(f, 'file')}
                >
                  <b>{f.name}</b>
                  <span class="tb-sub">{Math.max(1, Math.round((f.size || 0) / 1024))} KB</span>
                </button>
              {/each}
            {/if}
            </div>
            <div class="tb-foot">
              <button type="button" onclick={searchAll}>在单据里查看「{q0}」的全部结果</button>
            </div>
          {/if}
        </div>
      {/if}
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
    {#if off && !offQuit}
      <div class="off-inbar">{@render offStatusCard()}</div>
    {/if}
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
  {#if off && !offQuit}
    <div class="off-mobile">{@render offStatusCard()}</div>
  {/if}
  <div class="main">
    <div class="topbar" hidden={shellStore.topbarHidden}>
      <div class="crumb">{shellStore.crumb || '工作台'}</div>
      <div class="spacer"></div>
      <div class="tiny">{topInfo}</div>
    </div>
    <div class="content" id="view"></div>
  </div>
</div>
{#if offQuit}
  <div class="off-bye" role="alertdialog" aria-label="离线客户端已退出">
    <div class="off-bye-card">
      <b>离线客户端已退出</b>
      <p>可以关闭本页面了。数据仍保存在本机，未上传的改动会在下次打开后自动上传。</p>
    </div>
  </div>
{/if}

<style>
  .tb-search {
    position: relative;
    margin: 2px 12px 10px;
  }
  .tb-input {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 30px;
    padding: 0 8px;
    border: 1px solid var(--ui-border, #e2e8f0);
    border-radius: 9px;
    background: rgba(255, 255, 255, 0.72);
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .tb-input:focus-within {
    border-color: var(--primary, #2f6fd0);
    box-shadow: 0 0 0 3px rgba(47, 111, 208, 0.12);
    background: #fff;
  }
  .tb-glass {
    width: 14px;
    height: 14px;
    flex: 0 0 14px;
    color: #8b97a8;
  }
  .tb-input input {
    flex: 1;
    min-width: 0;
    border: 0;
    outline: 0;
    background: transparent;
    font: inherit;
    font-size: 12.5px;
    color: inherit;
  }
  .tb-input input::placeholder {
    color: #9aa5b5;
  }
  .tb-clear {
    flex: 0 0 auto;
    border: 0;
    background: transparent;
    color: #94a0b0;
    font-size: 15px;
    line-height: 1;
    cursor: pointer;
    padding: 0 2px;
  }
  .tb-clear:hover {
    color: #475467;
  }
  .tb-panel {
    position: fixed;
    z-index: 120;
    overflow: visible;
    padding: 4px 0 0;
    border: 1px solid var(--ui-border, #e2e8f0);
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 14px 34px -12px rgba(15, 23, 42, 0.28);
  }
  .tb-list {
    max-height: min(52vh, 420px);
    overflow-y: auto;
    overflow-x: hidden;
  }
  .tb-grp {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 7px 12px 3px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: #98a2b3;
  }
  .tb-grp span {
    font-weight: 500;
    color: #c3cbd8;
  }
  .tb-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    width: 100%;
    padding: 6px 12px;
    border: 0;
    background: transparent;
    text-align: left;
    cursor: pointer;
    font: inherit;
  }
  .tb-row:hover,
  .tb-row.on,
  .tb-row:focus-visible {
    background: rgba(47, 111, 208, 0.07);
    outline: 0;
  }
  .tb-row.on {
    background: rgba(47, 111, 208, 0.13);
    box-shadow: inset 2px 0 0 var(--primary, #2f6fd0);
  }
  .tb-row b {
    flex: 0 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 12.5px;
    font-weight: 600;
    color: #1b2432;
    white-space: nowrap;
  }
  .tb-sub {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 11.5px;
    color: #7f8ba0;
    text-align: right;
  }
  .tb-empty {
    padding: 14px 12px;
    font-size: 12px;
    color: #8b97a8;
    text-align: center;
  }
  .tb-foot {
    margin-top: 4px;
    border-top: 1px solid #f0f3f8;
  }
  .tb-foot button {
    display: block;
    width: 100%;
    padding: 7px 12px 8px;
    border: 0;
    background: transparent;
    font: inherit;
    font-size: 12px;
    line-height: 1.5;
    color: var(--primary, #2f6fd0);
    cursor: pointer;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tb-foot button:hover {
    background: rgba(47, 111, 208, 0.06);
  }
  /* 手机 / 平板：侧栏是抽屉，展开后同样能用搜索，不额外收起 */

  /* ---------- 离线客户端状态卡（只有 exe 离线客户端里才会出现，贴在侧栏底部用户区上方） ---------- */
  .off-inbar {
    flex: none;
  }
  .off-mobile {
    display: none;
  }
  .off-side {
    flex: none;
    margin: 0 10px 8px;
    padding: 9px 10px;
    border: 1px solid rgba(47, 111, 208, 0.26);
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.86);
    box-shadow: 0 8px 20px -16px rgba(15, 23, 42, 0.45);
    font-size: 11.5px;
    line-height: 1.5;
    color: #1f2937;
  }
  .off-side.off-down {
    border-color: rgba(220, 38, 38, 0.45);
    background: rgba(255, 247, 247, 0.92);
  }
  .off-side-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
  }
  .off-side-info {
    margin-top: 4px;
    color: #4b5563;
    word-break: break-all;
  }
  .off-side-info b {
    color: #1f2937;
  }
  .off-side-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 7px;
  }
  .off-dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #16a34a;
    box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.16);
  }
  .off-side.off-down .off-dot {
    background: #dc2626;
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.16);
  }
  .off-tag {
    flex: none;
    font-weight: 600;
  }
  .off-side.off-down .off-tag {
    color: #b91c1c;
  }
  .off-state {
    flex: none;
    padding: 0 6px;
    border-radius: 999px;
    background: rgba(22, 163, 74, 0.12);
    color: #15803d;
    font-size: 11px;
    font-weight: 600;
  }
  .off-new {
    flex: none;
    padding: 1px 7px;
    border: 0;
    border-radius: 999px;
    background: #fef3c7;
    color: #b45309;
    font: inherit;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .off-new:hover {
    background: #fde68a;
  }
  .off-sep {
    margin: 0 3px;
    color: #9ca3af;
  }
  .off-warn {
    color: #dc2626;
    font-weight: 600;
  }
  .off-btn {
    flex: none;
    height: 24px;
    padding: 0 9px;
    border: 0;
    border-radius: 999px;
    background: var(--primary, #2f6fd0);
    color: #fff;
    font: inherit;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
  }
  .off-btn:hover {
    filter: brightness(1.06);
  }
  .off-btn:disabled {
    opacity: 0.6;
    cursor: default;
  }
  .off-btn-ghost {
    background: rgba(47, 111, 208, 0.1);
    color: var(--primary, #2f6fd0);
  }
  .off-btn-ghost:hover {
    filter: none;
    background: rgba(47, 111, 208, 0.18);
  }
  .off-btn-quit {
    background: transparent;
    color: #6b7280;
    box-shadow: inset 0 0 0 1px rgba(107, 114, 128, 0.35);
  }
  .off-btn-quit:hover {
    background: rgba(107, 114, 128, 0.1);
  }
  .off-input {
    width: 100%;
    height: 26px;
    margin-top: 5px;
    padding: 0 9px;
    border: 1px solid rgba(47, 111, 208, 0.35);
    border-radius: 8px;
    outline: 0;
    background: #fff;
    font: inherit;
    color: #1f2937;
    box-sizing: border-box;
  }
  .off-input:focus {
    border-color: var(--primary, #2f6fd0);
    box-shadow: 0 0 0 3px rgba(47, 111, 208, 0.14);
  }
  .off-bye {
    position: fixed;
    inset: 0;
    z-index: 200;
    display: grid;
    place-items: center;
    padding: 20px;
    background: rgba(15, 23, 42, 0.55);
    -webkit-backdrop-filter: blur(4px);
    backdrop-filter: blur(4px);
  }
  .off-bye-card {
    max-width: 360px;
    padding: 22px 24px;
    border-radius: 14px;
    background: #fff;
    box-shadow: 0 20px 50px rgba(15, 23, 42, 0.3);
    font-size: 13px;
    color: #374151;
    text-align: center;
  }
  .off-bye-card b {
    display: block;
    margin-bottom: 8px;
    font-size: 16px;
    color: #111827;
  }
  .off-bye-card p {
    margin: 0;
    line-height: 1.7;
  }
  /* 手机 / 平板：侧栏收成顶部抽屉（带毛玻璃，fixed 子元素会被困在侧栏里），
     改用侧栏外的独立节点固定到页面左下角，不占侧栏网格 */
  @media (max-width: 900px) {
    .shell.has-off .content {
      padding-bottom: 86px;
    }
    .off-inbar {
      display: none;
    }
    .off-mobile {
      display: block;
    }
    .off-mobile .off-side {
      position: fixed;
      left: 8px;
      bottom: 8px;
      z-index: 60;
      width: min(300px, calc(100vw - 16px));
      margin: 0;
      background: rgba(255, 255, 255, 0.95);
      -webkit-backdrop-filter: blur(12px);
      backdrop-filter: blur(12px);
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.18);
    }
    .off-mobile .off-side.off-down {
      background: rgba(255, 247, 247, 0.96);
    }
    /* 手机端离线客户端有底部状态卡时，提示条抬到卡片上方，别把按钮盖住 */
    :global(body:has(.shell.has-off) .toast) {
      bottom: 154px;
    }
  }
</style>
