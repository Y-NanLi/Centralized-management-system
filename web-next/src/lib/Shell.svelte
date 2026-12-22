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
  let offWasOffline = false; /* 上一轮探测时服务器是否连不上：用来识别「刚刚恢复在线」 */
  let offNewTipShown = false; /* 客户端有新版本的提示每次打开只弹一次 */

  const OFF_TICK_MS = 8000; /* 在线：8 秒一轮实时同步 */
  const OFF_OFFLINE_TICK_MS = 30000; /* 离线：退避到 30 秒探一次，别每 8 秒干等超时 */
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

  async function loadOffline() {
    if (!ctx.state.user || isGuest) { off = null; return null; }
    try {
      const r = await fetch('/api/offline/status', { headers: { Authorization: 'Bearer ' + (ctx.state.token || '') } });
      if (!r.ok) { off = null; return null; }
      const j = await r.json();
      off = j && j.ok && j.data && j.data.offline ? j.data : null;
    } catch { off = null; }
    if (off && off.version && off.server_version && verNewer(off.server_version, off.version) && !offNewTipShown) {
      offNewTipShown = true;
      ctx.toast(`客户端有新版本：服务器已是 v${off.server_version}，当前客户端 v${off.version}，回网页重新点「生成客户端」即可升级`);
    }
    return off;
  }

  /* 手动同步前先快速探一下（1.2 秒超时）：连不上立刻给提示，不再干等同步请求超时 */
  async function probeQuick(): Promise<boolean> {
    try {
      const r = await fetch('/api/offline/probe', { headers: { Authorization: 'Bearer ' + (ctx.state.token || '') } });
      const j = await r.json().catch(() => null);
      return !!(r.ok && j && j.ok && j.data && j.data.reachable);
    } catch { return false; }
  }

  function softRefreshPage() {
    const y = window.scrollY;
    try { ctx.rerender(); } catch { location.reload(); return; }
    setTimeout(() => { try { window.scrollTo(0, y); } catch { /* 忽略 */ } }, 300);
  }

  /* 同步本来就是双向的：本机改动上传 + 服务器上（恢复后补录或别人改的）数据拉回。
     mode: manual = 手动点按钮（成功/失败都提示，有新数据自动刷新页面）
           auto = 在线时定时实时同步（有变化才提示，能自动刷新就刷新当前页面）
           reconnect = 服务器刚恢复在线（提示「服务器已恢复在线，已自动同步」） */
  async function syncOffline(mode: 'manual' | 'auto' | 'reconnect' = 'manual') {
    if (offSyncing) return null;
    if (mode === 'manual') {
      offSyncing = true;
      let up = false;
      try { up = await probeQuick(); } finally { offSyncing = false; }
      if (!up) {
        ctx.toast('服务器连不上，当前是离线模式；改动已保存在本机，服务器恢复在线后会自动同步');
        await loadOffline();
        return null;
      }
    }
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
      const pushed = d.pushed ? Object.values(d.pushed as Record<string, number>).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
      const pulled = d.pulled || 0;
      const badN = d.failed ? d.failed.length : 0;
      /* 两边都改了同一条：服务器上 updated_at 更新，本机那次的改动被覆盖，这里把明细捞出来提示 */
      const conflicts: any[] = Array.isArray(d.overwritten) ? d.overwritten : [];
      /* 只弹一条提示：toast 是单例，弹两次会把「恢复在线」那条立刻盖掉 */
      let tip = '';
      if (mode === 'reconnect') tip = `服务器已恢复在线，已自动同步：上传 ${pushed} 条，拉取 ${pulled} 条`;
      else if (mode === 'manual') tip = `同步完成：上传 ${pushed} 条，拉取 ${pulled} 条`;
      else if (pushed || pulled || conflicts.length) tip = `已自动同步：上传 ${pushed} 条，拉取 ${pulled} 条`;
      if (tip && conflicts.length) tip += `；${conflicts.length} 条本地改动被服务器较新版本覆盖`;
      let refreshNow = false;
      let doReload = false;
      if (pushed || pulled) {
        if (mode === 'manual') doReload = true;
        else if (canAutoRefresh()) refreshNow = true;
        else if (mode === 'auto' && tip) tip += '（刷新页面查看新数据）';
      }
      if (tip && badN) tip += `，${badN} 条失败`;
      if (tip) ctx.toast(tip);
      await loadOffline();
      if (conflicts.length && mode !== 'auto') {
        const TBL: Record<string, string> = {
          documents: '单据', customers: '客户', products: '货品', files: '附件', cost_sheets: '成本表',
          receivables: '应收', payments: '回款', stamps: '电子章', stamp_docs: '盖章记录',
          document_files: '单据附件', customer_files: '客户档案',
        };
        const names = conflicts.slice(0, 5).map((c: any) => `${TBL[c.tbl] || c.tbl}「${c.label || String(c.uid || '').slice(0, 8)}」`);
        const more = conflicts.length > 5 ? ` 等 ${conflicts.length} 条` : '';
        await ctx.confirmBox(
          `本次同步有 ${conflicts.length} 条本地改动因服务器上已有较新版本而被覆盖（以服务器为准）：${names.join('、')}${more}。如果被覆盖的内容还需要，请按服务器版本重新填写。`,
          '知道了',
        );
      }
      if (doReload) setTimeout(() => location.reload(), 900);
      if (refreshNow) setTimeout(softRefreshPage, 400);
      return d;
    } catch (e: any) {
      if (mode === 'manual') ctx.toast(String(e.message || e), true);
      await loadOffline();
      return null;
    } finally {
      offSyncing = false;
    }
  }

  /* 每 8 秒探测一次服务器：在线就实时双向同步（推本机改动 + 拉服务器新数据）；
     连不上状态条显示「离线模式」；一旦恢复在线，立刻自动补同步 */
  async function onOffTick() {
    const prevOffline = offWasOffline;
    const st = await loadOffline();
    if (!st) return;
    if (st.reachable === false) { offWasOffline = true; return; }
    offWasOffline = false;
    if (offSyncing || offEditing) return;
    const last = st.last_sync ? Date.parse(st.last_sync) : 0;
    const due = Date.now() - last >= OFF_TICK_MS - 1500;
    if (prevOffline || st.pending_total > 0 || due) syncOffline(prevOffline ? 'reconnect' : 'auto');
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
      if (j.data && j.data.offline) off = j.data;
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
    const ok = await ctx.confirmBox('退出离线客户端？未同步的改动仍保存在本机，下次双击 exe 可继续同步。', '退出客户端');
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
      `服务器已经是 v${off?.server_version}，当前客户端还是 v${off?.version}。请回到网页版（系统设置 / 仓库打单 / 工作台右上角）重新点「生成客户端（.exe）」下载新版，覆盖旧 exe 即可；本机数据不会丢，改过的服务器地址也会保留。`,
      '知道了',
    );
  }

  /* 在线时 8 秒一轮实时双向同步；离线时退避到 30 秒探一次（省得每 8 秒干等一次超时）；
     窗口重新获得焦点 / 切回页面时立刻探一次，服务器恢复能更快被感知 */
  $effect(() => {
    const who = ctx.state.user && !isGuest ? ctx.state.user.id : 0;
    if (!who) return;
    let stopped = false;
    let busy = false;
    let timer: any = null;
    const loop = async () => {
      if (stopped || busy) return;
      busy = true;
      try { await onOffTick(); } finally { busy = false; }
      if (stopped) return;
      clearTimeout(timer);
      timer = setTimeout(loop, offWasOffline ? OFF_OFFLINE_TICK_MS : OFF_TICK_MS);
    };
    const wake = () => {
      if (stopped || busy || document.visibilityState === 'hidden') return;
      clearTimeout(timer);
      loop();
    };
    loadOffline().then((s) => { if (s && s.reachable === false) offWasOffline = true; });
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
    {#if off && !offQuit}
      {#if offEditing}
        <div class="off-bar off-editing" role="dialog" aria-label="修改同步服务器地址">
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
          <button type="button" class="off-btn" disabled={offSaving} onclick={saveOffServer}>
            {offSaving ? '保存中…' : '保存'}
          </button>
          <button type="button" class="off-btn off-btn-ghost" onclick={() => (offEditing = false)}>取消</button>
        </div>
      {:else}
        <div class="off-bar" class:off-down={off.reachable === false} role="status" aria-label={off.reachable === false ? '离线模式' : '离线客户端在线，实时同步'}>
          <span class="off-dot" title={off.reachable === false ? '服务器连不上' : '服务器在线，实时同步中'}></span>
          {#if off.reachable === false}
            <span class="off-tag">离线模式</span>
            <span class="off-info">
              {#if off.pending_total > 0}<b>待同步 {off.pending_total} 条</b>{:else}待同步 0 条{/if}
              <span class="off-sep">·</span>上次同步：{off.last_sync ? ctx.dt(off.last_sync) : '从未'}
              <span class="off-sep">·</span><span class="off-warn">服务器连不上，恢复后自动同步</span>
            </span>
          {:else}
            <span class="off-tag">离线客户端</span>
            <span class="off-state">在线 · 实时同步</span>
            <span class="off-info">
              {#if off.pending_total > 0}<b>待同步 {off.pending_total} 条</b>{:else}待同步 0 条{/if}
              <span class="off-sep">·</span>上次同步：{off.last_sync ? ctx.dt(off.last_sync) : '从未'}
            </span>
          {/if}
          {#if offOutdated}
            <button type="button" class="off-new" onclick={explainNewVersion} title="服务器已是 v{off.server_version}，当前客户端 v{off.version}，建议重新生成客户端升级">有新版本</button>
          {/if}
          <button type="button" class="off-btn" disabled={offSyncing} onclick={() => syncOffline('manual')}>
            {offSyncing ? '同步中…' : '双向同步'}
          </button>
          <button type="button" class="off-btn off-btn-ghost" onclick={startEditServer} title="修改同步服务器地址">改地址</button>
          <button type="button" class="off-btn off-btn-ghost off-btn-quit" onclick={quitOffline} title="退出离线客户端">退出</button>
        </div>
      {/if}
    {/if}
  </div>
</div>
{#if offQuit}
  <div class="off-bye" role="alertdialog" aria-label="离线客户端已退出">
    <div class="off-bye-card">
      <b>离线客户端已退出</b>
      <p>可以关闭本页面了。数据仍保存在本机，未同步的改动会在下次打开后点「双向同步」传回服务器。</p>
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

  /* ---------- 离线客户端底部状态条（只有 exe 离线客户端里才会出现） ---------- */
  .shell.has-off .content {
    padding-bottom: 58px;
  }
  .off-bar {
    position: fixed;
    left: 50%;
    bottom: 14px;
    transform: translateX(-50%);
    z-index: 60;
    display: flex;
    align-items: center;
    gap: 8px;
    max-width: calc(100vw - 20px);
    padding: 7px 10px 7px 12px;
    border: 1px solid rgba(47, 111, 208, 0.28);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.94);
    -webkit-backdrop-filter: blur(12px);
    backdrop-filter: blur(12px);
    box-shadow: 0 8px 24px rgba(15, 23, 42, 0.16);
    font-size: 12px;
    color: #1f2937;
    white-space: nowrap;
  }
  .off-bar.off-down {
    border-color: rgba(220, 38, 38, 0.5);
    background: rgba(255, 247, 247, 0.96);
  }
  .off-dot {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #16a34a;
    box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.16);
  }
  .off-bar.off-down .off-dot {
    background: #dc2626;
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.16);
  }
  .off-tag {
    flex: none;
    font-weight: 600;
  }
  .off-bar.off-down .off-tag {
    color: #b91c1c;
  }
  .off-state {
    flex: none;
    padding: 1px 8px;
    border-radius: 999px;
    background: rgba(22, 163, 74, 0.12);
    color: #15803d;
    font-size: 11.5px;
    font-weight: 600;
  }
  .off-new {
    flex: none;
    padding: 2px 9px;
    border: 0;
    border-radius: 999px;
    background: #fef3c7;
    color: #b45309;
    font: inherit;
    font-size: 11.5px;
    font-weight: 600;
    cursor: pointer;
  }
  .off-new:hover {
    background: #fde68a;
  }
  .off-info {
    overflow: hidden;
    text-overflow: ellipsis;
    color: #4b5563;
  }
  .off-info b {
    color: #1f2937;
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
    height: 26px;
    padding: 0 11px;
    border: 0;
    border-radius: 999px;
    background: var(--primary, #2f6fd0);
    color: #fff;
    font: inherit;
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
  .off-bar.off-editing {
    padding-left: 14px;
  }
  .off-input {
    width: min(320px, 46vw);
    height: 26px;
    padding: 0 11px;
    border: 1px solid rgba(47, 111, 208, 0.35);
    border-radius: 999px;
    outline: 0;
    background: #fff;
    font: inherit;
    color: #1f2937;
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
  @media (max-width: 640px) {
    .off-bar {
      gap: 6px;
      padding: 6px 8px 6px 10px;
      font-size: 11.5px;
    }
    .off-info {
      max-width: 40vw;
    }
    .off-btn {
      padding: 0 9px;
    }
  }
</style>
