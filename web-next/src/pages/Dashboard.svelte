<script lang="ts">
  /* 工作台 · Svelte 5 试点
     - 数据：props 进来的 ctx.api，和老页面打同一组接口
     - 交互：切成员、新建单据、点单据进详情，全部走 ctx.nav（改 hash，老路由接管）
     - 样式：只复用 app.css 里的现成类名，不加组件私有样式，保证和 v1.79.2 的样子一模一样 */
  import { untrack } from 'svelte';
  import type { Ctx, DashboardData, TaskItem } from '../lib/types';

  let {
    ctx,
    params,
    onReady,
  }: {
    ctx: Ctx;
    params: URLSearchParams;
    onReady?: () => void;
  } = $props();

  /* props 是挂载时一次给定的，用 $derived 读，别在组件顶层直接取值（Svelte 5 会 warn） */
  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');
  const isGuest = $derived(me?.role === 'guest');
  const ownerFromUrl = $derived(isAdmin ? String(params.get('owner') || '') : '');

  let owner = $state(untrack(() => String(params.get('owner') || '')));
  let data = $state<DashboardData | null>(null);
  let quote = $state<{ text?: string } | null>(null);
  let error = $state('');
  let loading = $state(true);

  $effect(() => {
    let alive = true;
    loading = true;
    error = '';
    (async () => {
      try {
        const path = '/dashboard' + (ownerFromUrl ? '?owner=' + encodeURIComponent(ownerFromUrl) : '');
        /* 今日毒鸡汤是锦上添花，取不到就不显示那张卡，不能连累整个工作台 */
        const [d, qt] = await Promise.all([
          ctx.api(path),
          ctx.api('/daily-quote').catch(() => null),
        ]);
        if (!alive) return;
        data = d as DashboardData;
        quote = qt as { text?: string } | null;
      } catch (e: any) {
        if (!alive) return;
        error = String(e?.message || e || '加载失败');
      } finally {
        if (alive) {
          loading = false;
          onReady?.();
        }
      }
    })();
    return () => {
      alive = false;
    };
  });

  const maxAmt = $derived(data ? Math.max(...data.trend.map((t) => t.contract_amount), 1) : 1);
  const showOwnerCol = $derived(isAdmin && !ownerFromUrl);
  const taskTotal = $derived(
    data ? data.tasks.quote_no_contract.length + data.tasks.contract_no_delivery.length : 0
  );
  const title = $derived(
    ownerFromUrl ? `${data?.owner_name || '成员'}的工作台` : isAdmin ? '工作台' : '我的工作台'
  );
  const desc = $derived.by(() => {
    if (!data) return '';
    const month = data.month;
    if (isGuest) return `${month} 业务概览 · 游客数据仅属于本浏览器`;
    if (ownerFromUrl) return `${month} 业务概览 · 正在看成员 #${ownerFromUrl}`;
    if (isAdmin) return `${month} 业务概览 · 全部成员汇总，可切换成员查看`;
    return `${month} 业务概览 · 只统计你本人名下的客户、货品与单据`;
  });

  function onOwnerChange(e: Event) {
    const v = (e.currentTarget as HTMLSelectElement).value;
    owner = v;
    ctx.nav('#/dashboard' + (v ? '?owner=' + encodeURIComponent(v) : ''));
  }

  function ageTag(days: number) {
    const n = Math.max(0, Number(days) || 0);
    return { cls: n >= 15 ? 'age-tag danger' : n >= 7 ? 'age-tag warn' : 'age-tag', n };
  }

  function barHeight(amount: number) {
    return Math.max(3, Math.round((Number(amount) || 0) / maxAmt * 118));
  }

  function wan(amount: number) {
    return amount ? Math.round((amount / 10000) * 10) / 10 + '万' : '';
  }
</script>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading && !data}
  <div class="card"><div class="empty">正在加载工作台…</div></div>
{:else if data}
  <div class="page-head">
    <div>
      <h2>{title}</h2>
      <div class="desc">{desc}</div>
    </div>
    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
      {#if isAdmin}
        <select class="input" style="width:150px" bind:value={owner} onchange={onOwnerChange}>
          <option value="">全部成员</option>
          {#each ctx.state.owners as o (o.id)}
            <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
          {/each}
        </select>
      {/if}
      {#if ownerFromUrl}
        <div class="tiny">查看成员工作台时不提供新建入口，切回“全部成员”再新建</div>
      {:else}
        <div class="actions">
          <a class="btn" href="#/cost">配置成本表</a>
          <button class="btn primary" onclick={() => ctx.nav('#/doc/new?type=quote')}>+ 报价单</button>
          <button class="btn" onclick={() => ctx.nav('#/doc/new?type=contract')}>+ 合同</button>
          <button class="btn" onclick={() => ctx.nav('#/doc/new?type=delivery')}>+ 送货单</button>
        </div>
      {/if}
    </div>
  </div>

  {#if quote && quote.text}
    <div class="quote-card">
      <div class="q-mark">“</div>
      <div class="q-body"><div class="q-text">{quote.text}</div></div>
    </div>
  {/if}

  <div class="stat-grid">
    <div class="stat">
      <div class="k">本月单据</div>
      <div class="v">{data.counts.quote + data.counts.contract + data.counts.delivery}</div>
      <div class="s">报价 {data.counts.quote} · 合同 {data.counts.contract} · 送货 {data.counts.delivery}</div>
      <div class="bar"></div>
    </div>
    <div class="stat alt">
      <div class="k">合同金额（累计）</div>
      <div class="v">￥{ctx.fmt(data.amount.contract)}</div>
      <div class="s">报价累计 ￥{ctx.fmt(data.amount.quote)}</div>
      <div class="bar"></div>
    </div>
    <div class="stat">
      <div class="k">客户 / 货品</div>
      <div class="v">{data.customers} / {data.products}</div>
      <div class="s">{ownerFromUrl || !isAdmin ? '本人名下客户与货品' : '全部成员客户与货品'}</div>
      <div class="bar"></div>
    </div>
    <div class="stat">
      <div class="k">待跟进</div>
      <div class="v">{taskTotal}</div>
      <div class="s">报价未转合同 {data.tasks.quote_no_contract.length} · 合同待跟进 {data.tasks.contract_no_delivery.length}</div>
      <div class="bar"></div>
    </div>
  </div>

  <div class="dash-grid">
    <div class="card">
      <h3>近 6 个月合同金额</h3>
      <div class="card-sub">按合同日期统计，已取消的不计</div>
      <div class="trend">
        {#each data.trend as t (t.month)}
          <div class="col">
            <div class="amt">{wan(t.contract_amount)}</div>
            <div class="b" style="height:{barHeight(t.contract_amount)}px"></div>
            <div class="m">{t.month.slice(5)}月</div>
          </div>
        {/each}
      </div>
    </div>
    <div class="card">
      <h3>待跟进</h3>
      <div class="card-sub">报价还没转合同；合同没结束的列在这里（草稿、已签订、交货中），已完成和已取消的自动收起</div>
      <div class="task-list">
        {#each data.tasks.quote_no_contract as x (x.id)}
          <div class="task" role="button" tabindex="0"
               onclick={() => ctx.nav('#/doc?id=' + x.id)}
               onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') ctx.nav('#/doc?id=' + x.id); }}>
            <span class="type-tag">{x.doc_no.split('-')[1] || ''}</span>
            <div class="t">
              <div class="t-row"><b>{x.customer_name || '未填客户'}</b>
                <span class={ageTag(x.days).cls}>已放 {ageTag(x.days).n} 天</span>
              </div>
              <span>{x.doc_no} · {x.doc_date} · ￥{ctx.fmt(x.amount)}</span>
            </div>
            <span class="tiny">查看 →</span>
          </div>
        {:else}
          <div class="empty" style="padding:18px">没有待转合同的报价单</div>
        {/each}
      </div>
      <div class="task-list" style="margin-top:8px">
        {#each data.tasks.contract_no_delivery as x (x.id)}
          <div class="task" role="button" tabindex="0"
               onclick={() => ctx.nav('#/doc?id=' + x.id)}
               onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') ctx.nav('#/doc?id=' + x.id); }}>
            <span class="type-tag">{x.doc_no.split('-')[1] || ''}</span>
            <div class="t">
              <div class="t-row"><b>{x.customer_name || '未填客户'}</b>
                <span class={ageTag(x.days).cls}>已放 {ageTag(x.days).n} 天</span>
              </div>
              <span>{x.doc_no} · {x.doc_date} · ￥{ctx.fmt(x.amount)}</span>
            </div>
            <span class="tiny">查看 →</span>
          </div>
        {:else}
          <div class="empty" style="padding:18px">没有待跟进的合同</div>
        {/each}
      </div>
    </div>
  </div>

  <div class="card" style="margin-top:16px">
    <h3>最近单据</h3>
    <table class="tb">
      <thead>
        <tr>
          <th>类型</th><th>编号</th><th>客户</th>
          {#if showOwnerCol}<th>归属人</th>{/if}
          <th class="right">金额</th><th>状态</th><th>日期</th>
        </tr>
      </thead>
      <tbody>
        {#if data.recent.length}
          {#each data.recent as x (x.id)}
            <tr class="clickable"
                onclick={() => ctx.nav('#/doc?id=' + x.id)}
                onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') ctx.nav('#/doc?id=' + x.id); }}>
              <td><span class="type-tag {x.type}">{ctx.typeLabel(x.type)}</span></td>
              <td class="mono">{x.doc_no}</td>
              <td>{x.customer_name || '—'}</td>
              {#if showOwnerCol}<td class="tiny">{x.owner_name || x.owner_username || '—'}</td>{/if}
              <td class="right">￥{ctx.fmt(x.amount)}</td>
              <td><span class="badge {x.status}">{ctx.statusLabel(x.type, x.status)}</span></td>
              <td class="tiny">{x.doc_date}</td>
            </tr>
          {/each}
        {:else}
          <tr><td colspan={showOwnerCol ? 7 : 6}><div class="empty">还没有单据，点右上角新建一张</div></td></tr>
        {/if}
      </tbody>
    </table>
  </div>
{/if}
