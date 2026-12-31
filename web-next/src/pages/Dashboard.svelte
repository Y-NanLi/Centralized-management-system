<script lang="ts">
  /* 工作台 · shadcn-svelte 版
     - 数据：props 进来的 ctx.api，和老页面打同一组接口
     - 交互：切成员、新建单据、点单据进详情，全部走 ctx.nav（改 hash，老路由接管）
     - 样式：Tailwind + src/lib/components/ui 里的组件，页面根节点带 .ui-v2 作用域 */
  import { untrack } from 'svelte';
  import type { Ctx, DashboardData, TaskItem } from '../lib/types';
  import { cn, money, dash } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Stat from '$lib/components/ui/stat.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowClickCls } from '$lib/components/ui/table.js';
  import { ICON } from '$icons';

  let {
    ctx,
    params,
    onReady,
  }: {
    ctx: Ctx;
    params: URLSearchParams;
    onReady?: () => void;
  } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');
  const isGuest = $derived(me?.role === 'guest');
  const ownerFromUrl = $derived(isAdmin ? String(params.get('owner') || '') : '');

  /* 业务员没有系统设置页：工作台右上角直接给「生成客户端（.exe）」入口（管理员在系统设置、仓库在仓库打单页） */
  let clientBusy = $state(false);
  async function genClient() {
    if (clientBusy) return;
    clientBusy = true;
    ctx.toast('正在生成离线客户端，首次约需 10–60 秒…');
    try {
      const res = await fetch('/api/offline/client', { headers: { Authorization: 'Bearer ' + (ctx.state.token || '') } });
      if (!res.ok) {
        let msg = '生成失败（HTTP ' + res.status + '）';
        try { const j = await res.json(); if (j && j.error) msg = j.error; } catch { /* 非 JSON 响应 */ }
        throw new Error(msg);
      }
      const blob = await res.blob();
      const ver = (ctx.state.meta && ctx.state.meta.version) || '';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `CRM离线客户端-v${ver}.exe`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      ctx.toast(`客户端已生成（${(blob.size / 1048576).toFixed(1)} MB），双击运行即可`);
    } catch (e: any) {
      ctx.toast(e.message || '生成失败', true);
    } finally {
      clientBusy = false;
    }
  }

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
        const [d, qt] = await Promise.all([ctx.api(path), ctx.api('/daily-quote').catch(() => null)]);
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
    data ? data.tasks.quote_no_contract.length + data.tasks.contract_no_delivery.length : 0,
  );
  const title = $derived(
    ownerFromUrl ? `${data?.owner_name || '成员'}的工作台` : isAdmin ? '工作台' : '我的工作台',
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

  function ageTone(days: number) {
    const n = Math.max(0, Number(days) || 0);
    if (n >= 15) return { cls: 'bg-destructive/10 text-destructive', n };
    if (n >= 7) return { cls: 'bg-warning/14 text-warning', n };
    return { cls: 'bg-muted text-muted-foreground', n };
  }

  function barHeight(amount: number) {
    const a = Number(amount) || 0;
    if (a <= 0) return 0;
    return Math.max(4, Math.round((a / maxAmt) * 150));
  }

  function wan(amount: number) {
    return amount ? Math.round((amount / 10000) * 10) / 10 + '万' : '';
  }

  const typeTone: Record<string, string> = {
    quote: 'border-transparent bg-[#2f6fd0]/10 text-[#2f6fd0]',
    contract: 'border-transparent bg-primary/10 text-primary',
    delivery: 'border-transparent bg-success/12 text-success',
  };

  function statusTone(type: string, status: string) {
    const s = String(status || '');
    if (/(cancel|void|作废|取消)/.test(s)) return 'border-transparent bg-destructive/10 text-destructive';
    if (/(signed|done|completed|已完成|已签订|已完成)/.test(s)) return 'border-transparent bg-success/12 text-success';
    if (/(pending|待|delivering|交货)/.test(s)) return 'border-transparent bg-warning/14 text-warning';
    return 'border-transparent bg-muted text-muted-foreground';
  }
</script>

<div class="ui-v2">
  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !data}
    <Card><Empty title="正在加载工作台…" /></Card>
  {:else if data}
    <PageHead {title} {desc}>
      {#if isAdmin}
        <Select class="w-[150px]" bind:value={owner} onchange={onOwnerChange}>
          <option value="">全部成员</option>
          {#each ctx.state.owners as o (o.id)}
            <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
          {/each}
        </Select>
      {/if}
      {#if ownerFromUrl}
        <span class="text-[12px] text-muted-foreground">查看成员工作台时不提供新建入口，切回“全部成员”再新建</span>
      {:else}
        <Button variant="outline" href="#/cost">{@html ICON('calculator')}配置成本表</Button>
        <Button onclick={() => ctx.nav('#/doc/new?type=quote')}>{@html ICON('file-text')}报价单</Button>
        <Button variant="outline" onclick={() => ctx.nav('#/doc/new?type=contract')}>{@html ICON('file-done')}合同</Button>
        <Button variant="outline" onclick={() => ctx.nav('#/doc/new?type=delivery')}>{@html ICON('printer')}送货单</Button>
        {#if me?.role === 'sales'}
          <Button variant="outline" disabled={clientBusy} onclick={genClient}>{clientBusy ? '正在生成…' : '生成客户端（.exe）'}</Button>
        {/if}
      {/if}
    </PageHead>

    {#if quote && quote.text}
      <div class="mb-3.5 rounded-lg border border-border border-l-[3px] border-l-primary/70 bg-card px-4 py-3 shadow-[0_1px_2px_rgba(16,24,40,.04)]">
        <p class="text-[13px] leading-relaxed text-foreground/75">{quote.text}</p>
      </div>
    {/if}

    <div class="mb-4 grid grid-cols-4 gap-3.5 max-[1180px]:grid-cols-2">
      <Stat
        label="本月单据"
        value={data.counts.quote + data.counts.contract + data.counts.delivery}
        sub={`报价 ${data.counts.quote} · 合同 ${data.counts.contract} · 送货 ${data.counts.delivery}`}
      />
      <Stat
        label="合同金额（累计）"
        value={money(data.amount.contract)}
        sub={`报价累计 ${money(data.amount.quote)}`}
        tone="warning"
      />
      <Stat
        label="客户 / 货品"
        value={`${data.customers} / ${data.products}`}
        sub={ownerFromUrl || !isAdmin ? '本人名下客户与货品' : '全部成员客户与货品'}
        tone="success"
      />
      <Stat
        label="待跟进"
        value={taskTotal}
        sub={`报价未转合同 ${data.tasks.quote_no_contract.length} · 合同待跟进 ${data.tasks.contract_no_delivery.length}`}
      />
    </div>

    {#if data.finance}
      <Card class="mb-4" padded={false}>
        <div class="flex flex-wrap items-center justify-between gap-2 px-[18px] pt-4">
          <div class="flex items-center gap-2">
            <span class="h-[15px] w-[3px] rounded-full bg-primary"></span>
            <h3 class="text-[14.5px] font-semibold text-foreground">应收 · 开票提醒</h3>
          </div>
          <button type="button" class="text-[12px] text-primary hover:underline" onclick={() => ctx.nav('#/finance')}>进入应收回款 →</button>
        </div>
        <div class="grid grid-cols-1 gap-3 p-[18px] pt-3 sm:grid-cols-3">
          <button
            type="button"
            class="flex items-center justify-between gap-2 rounded-[9px] border border-border/70 px-3.5 py-3 text-left transition-colors hover:border-border hover:bg-muted/60"
            onclick={() => ctx.nav('#/finance?tab=ar&st=overdue')}
          >
            <span>
              <span class="block text-[11.5px] text-muted-foreground">逾期未收</span>
              <b class={cn('mt-1 block text-[17px] tabular-nums', data.finance.overdue_count ? 'text-destructive' : 'text-foreground')}>{money(data.finance.overdue_amount)}</b>
            </span>
            <span class="shrink-0 text-[11.5px] text-muted-foreground">{data.finance.overdue_count} 笔 →</span>
          </button>
          <button
            type="button"
            class="flex items-center justify-between gap-2 rounded-[9px] border border-border/70 px-3.5 py-3 text-left transition-colors hover:border-border hover:bg-muted/60"
            onclick={() => ctx.nav('#/finance?tab=ar&inv=yes')}
          >
            <span>
              <span class="block text-[11.5px] text-muted-foreground">已开票未回款</span>
              <b class={cn('mt-1 block text-[17px] tabular-nums', data.finance.invoiced_unpaid_count ? 'text-warning' : 'text-foreground')}>{money(data.finance.invoiced_unpaid)}</b>
            </span>
            <span class="shrink-0 text-[11.5px] text-muted-foreground">{data.finance.invoiced_unpaid_count} 笔 →</span>
          </button>
          <button
            type="button"
            class="flex items-center justify-between gap-2 rounded-[9px] border border-border/70 px-3.5 py-3 text-left transition-colors hover:border-border hover:bg-muted/60"
            onclick={() => ctx.nav('#/finance?tab=ar&inv=no')}
          >
            <span>
              <span class="block text-[11.5px] text-muted-foreground">未开票余额</span>
              <b class="mt-1 block text-[17px] tabular-nums text-foreground">{money(data.finance.uninvoiced_amount)}</b>
            </span>
            <span class="shrink-0 text-[11.5px] text-muted-foreground">去看 →</span>
          </button>
        </div>
      </Card>
    {/if}

    <div class="grid grid-cols-[1.25fr_1fr] items-start gap-3.5 max-[1180px]:grid-cols-1">
      <Card>
        <div class="mb-1 flex items-center gap-2">
          <span class="h-[15px] w-[3px] rounded-full bg-primary"></span>
          <h3 class="text-[14.5px] font-semibold text-foreground">近 6 个月合同金额</h3>
        </div>
        <p class="mb-4 text-[12px] text-muted-foreground">按合同日期统计，已取消的不计；没有合同的月份留空槽</p>
        <div class="flex h-[228px] items-end gap-3 px-1">
          {#each data.trend as t, i (t.month)}
            <div class="flex flex-1 flex-col items-center gap-1.5">
              <span
                class={cn(
                  'h-[13px] text-[10.5px] tabular-nums',
                  i === data.trend.length - 1 ? 'font-medium text-foreground/70' : 'text-muted-foreground',
                )}
              >{wan(t.contract_amount) || '—'}</span>
              <div
                class={cn(
                  'relative w-full max-w-[46px] overflow-hidden rounded-[5px]',
                  i === data.trend.length - 1 ? 'bg-primary/[.13] ring-1 ring-inset ring-primary/15' : 'bg-muted/55',
                )}
                style="height:150px"
              >
                <div
                  class="absolute inset-x-0 bottom-0 rounded-t-[5px] bg-gradient-to-b from-[#5f9bf0] to-primary shadow-[0_10px_18px_-14px_rgba(30,75,143,.9)]"
                  style="height:{barHeight(t.contract_amount)}px"
                ></div>
              </div>
              <span
                class={cn(
                  'text-[10.5px]',
                  i === data.trend.length - 1 ? 'font-medium text-foreground/80' : 'text-muted-foreground',
                )}
              >{t.month.slice(5)}月</span>
            </div>
          {/each}
        </div>
      </Card>

      <Card>
        <div class="mb-1 flex items-center gap-2">
          <span class="h-[15px] w-[3px] rounded-full bg-primary"></span>
          <h3 class="text-[14.5px] font-semibold text-foreground">待跟进</h3>
        </div>
        <p class="mb-3 text-[12px] leading-relaxed text-muted-foreground">
          报价还没转合同；合同没结束的列在这里（草稿、已签订、交货中），已完成和已取消的自动收起
        </p>
        <div class="mb-1.5 flex items-center justify-between">
          <span class="text-[11.5px] font-medium text-foreground/70">报价未转合同</span>
          <span class="text-[11px] tabular-nums text-muted-foreground">{data.tasks.quote_no_contract.length} 张</span>
        </div>
        <div class="thin-scroll flex max-h-[252px] flex-col gap-2 overflow-y-auto pr-0.5">
          {#each data.tasks.quote_no_contract as x (x.id)}
            <button
              type="button"
              class="group flex w-full items-center gap-2.5 rounded-[9px] border border-border/70 px-3 py-2.5 text-left transition-colors hover:border-border hover:bg-muted/60"
              onclick={() => ctx.nav('#/doc?id=' + x.id)}
            >
              <span class="shrink-0 rounded-[5px] bg-[#2f6fd0]/10 px-1.5 py-0.5 text-[10.5px] font-semibold text-[#2f6fd0]">
                {x.doc_no.split('-')[1] || ''}
              </span>
              <span class="min-w-0 flex-1">
                <span class="flex items-center gap-2">
                  <b class="truncate text-[13px] font-medium text-foreground">{x.customer_name || '未填客户'}</b>
                  <span class={cn('shrink-0 rounded-full px-1.5 py-0.5 text-[10.5px]', ageTone(x.days).cls)}>
                    已放 {ageTone(x.days).n} 天
                  </span>
                </span>
                <span class="mt-0.5 block truncate text-[11.5px] text-muted-foreground tabular-nums">
                  {x.doc_no} · {x.doc_date} · {money(x.amount)}
                </span>
              </span>
              <span class="shrink-0 text-[11.5px] text-muted-foreground transition-colors group-hover:text-primary">查看 →</span>
            </button>
          {:else}
            <Empty class="py-5" title="没有待转合同的报价单" />
          {/each}
        </div>
        <div class="mb-1.5 mt-3 flex items-center justify-between border-t border-border/70 pt-3">
          <span class="text-[11.5px] font-medium text-foreground/70">合同待跟进</span>
          <span class="text-[11px] tabular-nums text-muted-foreground">{data.tasks.contract_no_delivery.length} 张</span>
        </div>
        <div class="thin-scroll flex max-h-[252px] flex-col gap-2 overflow-y-auto pr-0.5">
          {#each data.tasks.contract_no_delivery as x (x.id)}            <button
              type="button"
              class="group flex w-full items-center gap-2.5 rounded-[9px] border border-border/70 px-3 py-2.5 text-left transition-colors hover:border-border hover:bg-muted/60"
              onclick={() => ctx.nav('#/doc?id=' + x.id)}
            >
              <span class="shrink-0 rounded-[5px] bg-primary/10 px-1.5 py-0.5 text-[10.5px] font-semibold text-primary">
                {x.doc_no.split('-')[1] || ''}
              </span>
              <span class="min-w-0 flex-1">
                <span class="flex items-center gap-2">
                  <b class="truncate text-[13px] font-medium text-foreground">{x.customer_name || '未填客户'}</b>
                  <span class={cn('shrink-0 rounded-full px-1.5 py-0.5 text-[10.5px]', ageTone(x.days).cls)}>
                    已放 {ageTone(x.days).n} 天
                  </span>
                </span>
                <span class="mt-0.5 block truncate text-[11.5px] text-muted-foreground tabular-nums">
                  {x.doc_no} · {x.doc_date} · {money(x.amount)}
                </span>
              </span>
              <span class="shrink-0 text-[11.5px] text-muted-foreground transition-colors group-hover:text-primary">查看 →</span>
            </button>
          {:else}
            <Empty class="py-5" title="没有待跟进的合同" />
          {/each}
        </div>
      </Card>
    </div>

    <Card class="mt-4" padded={false}>
      <div class="flex items-center gap-2 px-[18px] pt-4">
        <span class="h-[15px] w-[3px] rounded-full bg-primary"></span>
        <h3 class="text-[14.5px] font-semibold text-foreground">最近单据</h3>
      </div>
      <div class="mt-3 overflow-x-auto">
        <table class={tableCls}>
          <thead>
            <tr>
              <th class={thCls}>类型</th>
              <th class={thCls}>编号</th>
              <th class={thCls}>客户</th>
              {#if showOwnerCol}<th class={thCls}>归属人</th>{/if}
              <th class={thRightCls}>金额</th>
              <th class={thCls}>状态</th>
              <th class={thCls}>日期</th>
            </tr>
          </thead>
          <tbody>
            {#if data.recent.length}
              {#each data.recent as x (x.id)}
                <tr class={rowClickCls} onclick={() => ctx.nav('#/doc?id=' + x.id)}>
                  <td class={tdCls}>
                    <span class={cn('inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', typeTone[x.type] || 'bg-muted text-muted-foreground')}>
                      {ctx.typeLabel(x.type)}
                    </span>
                  </td>
                  <td class={cn(tdCls, 'font-mono text-[12px] text-muted-foreground')}>{x.doc_no}</td>
                  <td class={tdCls}>{x.customer_name || '—'}</td>
                  {#if showOwnerCol}<td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{x.owner_name || x.owner_username || '—'}</td>{/if}
                  <td class={tdRightCls}>{money(x.amount)}</td>
                  <td class={tdCls}>
                    <span class={cn('inline-flex items-center gap-1 rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', statusTone(x.type, x.status))}>
                      <span class="size-1 rounded-full bg-current opacity-70"></span>
                      {ctx.statusLabel(x.type, x.status)}
                    </span>
                  </td>
                  <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{x.doc_date}</td>
                </tr>
              {/each}
            {:else}
              <tr>
                <td colspan={showOwnerCol ? 7 : 6} class="px-3 py-3">
                  <Empty title="还没有单据" desc="点右上角新建一张" />
                </td>
              </tr>
            {/if}
          </tbody>
        </table>
      </div>
    </Card>
  {/if}
</div>
