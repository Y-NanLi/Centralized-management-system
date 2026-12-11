<script lang="ts">
  /* 系统日志 · shadcn-svelte 版 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Segmented from '$lib/components/ui/segmented.svelte';
  import Stat from '$lib/components/ui/stat.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const PAGE_SIZE = 50;
  const DANGER = /(delete|disable|purge|destroy)/;

  const kw0 = untrack(() => params.get('kw') || '');
  const action0 = untrack(() => params.get('action') || '');
  const userId0 = untrack(() => params.get('user_id') || '');
  const from0 = untrack(() => params.get('from') || '');
  const to0 = untrack(() => params.get('to') || '');
  const page0 = untrack(() => Math.max(1, Number(params.get('page') || 1) || 1));
  const view0 = untrack(() => (params.get('view') === 'day' ? 'day' : 'list'));

  let kw = $state(kw0);
  let action = $state(action0);
  let userId = $state(userId0);
  let from = $state(from0);
  let to = $state(to0);
  let mode = $state<'list' | 'day'>(view0);

  let data = $state<any>(null);
  let error = $state('');
  let loading = $state(true);

  const cols: [string, string][] = [['kw', kw0], ['action', action0], ['user_id', userId0], ['from', from0], ['to', to0]];

  function logHash(patch: Record<string, any> = {}): string {
    const p = new URLSearchParams();
    for (const [k, v0] of cols) {
      const v = k in patch ? patch[k] : v0;
      if (v) p.set(k, v);
    }
    const view = 'view' in patch ? patch.view : mode;
    if (view === 'day') p.set('view', 'day');
    const page = 'page' in patch ? patch.page : view === 'day' ? 1 : page0;
    if (page && Number(page) > 1) p.set('page', String(page));
    return '#/logs' + (p.toString() ? '?' + p.toString() : '');
  }

  const WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  function weekday(day: string) {
    const d = new Date(day + 'T00:00:00');
    return Number.isNaN(d.getTime()) ? '' : WEEK[d.getDay()];
  }

  /* 点某一天 = 把日期范围收窄到那一天，仍留在按天视图 */
  function dayHref(day: string) {
    const p = new URLSearchParams();
    p.set('view', 'day');
    p.set('from', day);
    p.set('to', day);
    if (kw0) p.set('kw', kw0);
    if (action0) p.set('action', action0);
    if (userId0) p.set('user_id', userId0);
    return '#/logs?' + p.toString();
  }

  async function load() {
    loading = true;
    error = '';
    const qs = new URLSearchParams();
    qs.set('page', String(page0));
    qs.set('size', String(PAGE_SIZE));
    if (kw0) qs.set('kw', kw0);
    if (action0) qs.set('action', action0);
    if (userId0) qs.set('user_id', userId0);
    if (from0) qs.set('from', from0 + 'T00:00:00');
    if (to0) qs.set('to', to0 + 'T23:59:59.999');
    try {
      data = await ctx.api('/logs?' + qs.toString());
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => {
    load();
  });

  function filter(e: Event) {
    e.preventDefault();
    ctx.nav(logHash({ kw: kw.trim(), user_id: userId, action, from, to, page: 1 }));
  }

  function cut(s: any, n = 70) {
    const t = String(s == null ? '' : s);
    return t.length > n ? t.slice(0, n) + '…' : t;
  }

  async function exportCsv() {
    const qs = new URLSearchParams();
    if (kw0) qs.set('kw', kw0);
    if (action0) qs.set('action', action0);
    if (userId0) qs.set('user_id', userId0);
    if (from0) qs.set('from', from0 + 'T00:00:00');
    if (to0) qs.set('to', to0 + 'T23:59:59.999');
    try {
      const res = await fetch('/api/logs/export?' + qs.toString(), {
        headers: ctx.state.token ? { Authorization: 'Bearer ' + ctx.state.token } : {},
      });
      if (!res.ok) throw new Error('导出失败 ' + res.status);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `系统日志-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      ctx.toast(`已导出 ${data?.total ?? 0} 条日志`);
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }
</script>

<div class="ui-v2">
  <PageHead title="系统日志" desc="全系统操作轨迹：谁在什么时候新建、修改、删除或盖了什么；只有系统管理员能看到这一页">
    <Button variant="outline" onclick={exportCsv}>导出 CSV</Button>
  </PageHead>

  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !data}
    <Card><Empty title="正在加载日志…" /></Card>
  {:else if data}
    <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Stat label="全部记录" value={data.summary.total} sub={`自 ${String(data.summary.first_at || '').slice(0, 10) || '—'} 起累计`} tone="primary" />
      <Stat label="今日" value={data.summary.today} sub="按服务器日期统计" />
      <Stat label="近 7 天" value={data.summary.week} sub="含今天" tone="success" />
      <Stat label="涉及成员" value={data.summary.members} sub="产生过操作的账号" />
    </div>

    <Card padded={false} class="mt-3.5">
      <div class="flex flex-wrap items-start gap-2 border-b border-border px-4 py-3">
        <form class="flex flex-1 flex-wrap items-center gap-2" onsubmit={filter}>
          <div class="relative min-w-[220px] flex-1">
            <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            <Input class="pl-8" bind:value={kw} placeholder="关键词：单号 / 客户 / 账号 / IP" />
          </div>
          <Select class="w-[170px]" bind:value={userId}>
            <option value="">全部成员</option>
            {#each data.members as u (u.id)}
              <option value={String(u.id)}>{u.display_name}（{u.role_label}）</option>
            {/each}
          </Select>
          <Select class="w-[190px]" bind:value={action}>
            <option value="">全部操作</option>
            {#each data.actions as a (a.action)}
              <option value={a.action}>{a.label} · {a.count}</option>
            {/each}
          </Select>
          <Input class="w-[136px]" type="date" title="开始日期" bind:value={from} />
          <span class="text-[12px] text-muted-foreground">至</span>
          <Input class="w-[136px]" type="date" title="结束日期" bind:value={to} />
          <Button type="submit" size="sm">筛选</Button>
          <Button variant="ghost" size="sm" href="#/logs">重置</Button>
        </form>
        <div class="flex flex-wrap items-center gap-2">
          <Segmented
            size="sm"
            value={mode}
            options={[{ value: 'list', label: '明细' }, { value: 'day', label: '按天' }]}
            onchange={(v) => ctx.nav(logHash({ view: v, page: 1 }))}
          />
          {#if mode === 'day'}
            <span class="text-[12px] tabular-nums text-muted-foreground">{(data.days || []).length} 天有记录</span>
          {:else}
            <span class="text-[12px] tabular-nums text-muted-foreground">命中 {data.total} 条 · 第 {data.page} / {data.pages} 页</span>
            {#if data.page > 1}<Button variant="outline" size="xs" href={logHash({ page: data.page - 1 })}>上一页</Button>{/if}
            {#if data.page < data.pages}<Button variant="outline" size="xs" href={logHash({ page: data.page + 1 })}>下一页</Button>{/if}
          {/if}
        </div>
      </div>

      {#if mode === 'day'}
        {#if !(data.days || []).length}
          <div class="p-4"><Empty title="这段时间没有日志" desc="换个关键词或清掉日期范围再试" icon /></div>
        {:else}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={thCls}>日期</th>
                  <th class={thRightCls}>条数</th>
                  <th class={thRightCls}>涉及成员</th>
                  <th class={thRightCls}>删除类操作</th>
                  <th class={thRightCls}>操作</th>
                </tr>
              </thead>
              <tbody>
                {#each data.days as d (d.day)}
                  <tr class={rowCls}>
                    <td class={cn(tdCls, 'whitespace-nowrap tabular-nums text-foreground/85')}>
                      {d.day}<span class="ml-2 text-[11.5px] text-muted-foreground">{weekday(d.day)}</span>
                    </td>
                    <td class={cn(tdRightCls, 'tabular-nums')}>
                      <span class="font-medium text-foreground">{d.count}</span>
                    </td>
                    <td class={cn(tdRightCls, 'tabular-nums text-muted-foreground')}>{d.members || '—'}</td>
                    <td class={cn(tdRightCls, 'tabular-nums')}>
                      {#if d.danger}
                        <span class="inline-flex items-center rounded-[5px] bg-destructive/10 px-1.5 py-0.5 text-[11px] font-medium text-destructive">{d.danger}</span>
                      {:else}
                        <span class="text-muted-foreground">—</span>
                      {/if}
                    </td>
                    <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                      <Button variant="outline" size="xs" href={dayHref(d.day)}>看这一天</Button>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {:else if !data.items.length}
        <div class="p-4"><Empty title="没有符合条件的日志" desc="换个关键词或清掉日期范围再试" icon /></div>
      {:else}
        <div class="overflow-x-auto">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>时间</th>
                <th class={thCls}>成员</th>
                <th class={thCls}>操作</th>
                <th class={thCls}>对象</th>
                <th class={thCls}>详情</th>
                <th class={thCls}>IP</th>
              </tr>
            </thead>
            <tbody>
              {#each data.items as r (r.id)}
                <tr class={rowCls}>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{ctx.dt(r.created_at)}</td>
                  <td class={tdCls}>
                    <div class="font-medium text-foreground">{r.user_display}</div>
                    <div class="mt-0.5 text-[11.5px] text-muted-foreground">{r.username || ''}{r.role ? ' · ' + ctx.roleLabel(r.role) : ''}</div>
                  </td>
                  <td class={tdCls}>
                    <span
                      class={cn(
                        'inline-flex items-center rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium',
                        DANGER.test(r.action) ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary',
                      )}
                    >{r.action_label}</span>
                    <div class="mt-0.5 font-mono text-[11px] text-muted-foreground/80">{r.action}</div>
                  </td>
                  <td class={cn(tdCls, 'text-foreground/85')}>{r.target_display || '—'}</td>
                  <td class={cn(tdCls, 'max-w-[360px] text-[12px] text-muted-foreground')}>
                    <span title={r.detail}>{cut(r.detail) || '—'}</span>
                  </td>
                  <td class={cn(tdCls, 'whitespace-nowrap font-mono text-[11.5px] text-muted-foreground')}>{r.ip || '—'}</td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
      <div class="border-t border-border px-4 py-2.5 text-[11.5px] text-muted-foreground">
        {#if mode === 'day'}
          按天汇总：点「看这一天」把范围收窄到当天，再切回「明细」看具体操作；删除类操作单独标出来，方便回头查是哪天动的数据。
        {:else}
          日志由服务端在每次操作时自动写入，页面上只能查看和导出，不能修改或删除；建议定期导出存档。
        {/if}
      </div>
    </Card>
  {/if}
</div>
