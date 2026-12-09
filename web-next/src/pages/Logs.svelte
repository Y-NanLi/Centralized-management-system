<script lang="ts">
  /* 系统日志 · Svelte 5 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const PAGE_SIZE = 50;
  const DANGER = /(delete|disable|purge|destroy)/;

  const kw0 = untrack(() => params.get('kw') || '');
  const action0 = untrack(() => params.get('action') || '');
  const userId0 = untrack(() => params.get('user_id') || '');
  const from0 = untrack(() => params.get('from') || '');
  const to0 = untrack(() => params.get('to') || '');
  const page0 = untrack(() => Math.max(1, Number(params.get('page') || 1) || 1));

  let kw = $state(kw0);
  let action = $state(action0);
  let userId = $state(userId0);
  let from = $state(from0);
  let to = $state(to0);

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
    const page = patch.page != null ? patch.page : page0;
    if (page && Number(page) > 1) p.set('page', String(page));
    return '#/logs' + (p.toString() ? '?' + p.toString() : '');
  }

  async function load() {
    loading = true; error = '';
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

  $effect(() => { load(); });

  function filter(e: Event) {
    e.preventDefault();
    ctx.nav(logHash({ kw: kw.trim(), user_id: userId, action, from, to, page: 1 }));
  }

  function cut(s: any, n = 60) {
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

<PageHead
  title="系统日志"
  desc="全系统操作轨迹：谁在什么时候新建、修改、删除或盖了什么；只有系统管理员能看到这一页"
>
  {#snippet actions()}
    <button class="btn" onclick={exportCsv}>导出 CSV</button>
  {/snippet}
</PageHead>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading && !data}
  <div class="card"><div class="empty" style="padding:24px">正在加载日志…</div></div>
{:else if data}
  <div class="stat-grid">
    <div class="stat"><div class="k">全部记录</div><div class="v">{data.summary.total}</div><div class="s">自 {String(data.summary.first_at || '').slice(0, 10) || '—'} 起累计</div><div class="bar"></div></div>
    <div class="stat alt"><div class="k">今日</div><div class="v">{data.summary.today}</div><div class="s">按服务器日期统计</div><div class="bar"></div></div>
    <div class="stat"><div class="k">近 7 天</div><div class="v">{data.summary.week}</div><div class="s">含今天</div><div class="bar"></div></div>
    <div class="stat alt"><div class="k">涉及成员</div><div class="v">{data.summary.members}</div><div class="s">产生过操作的账号</div><div class="bar"></div></div>
  </div>

  <div class="card">
    <div class="toolbar">
      <form style="display:flex;gap:8px;align-items:center;flex-wrap:wrap" onsubmit={filter}>
        <div class="search"><input class="input" bind:value={kw} placeholder="关键词：单号 / 客户 / 账号 / IP" /></div>
        <select class="input" style="width:170px" bind:value={userId}>
          <option value="">全部成员</option>
          {#each data.members as u (u.id)}
            <option value={String(u.id)}>{u.display_name}（{u.role_label}）</option>
          {/each}
        </select>
        <select class="input" style="width:190px" bind:value={action}>
          <option value="">全部操作</option>
          {#each data.actions as a (a.action)}
            <option value={a.action}>{a.label} · {a.count}</option>
          {/each}
        </select>
        <input class="input" type="date" style="width:132px" title="开始日期" bind:value={from} />
        <span class="tiny">至</span>
        <input class="input" type="date" style="width:132px" title="结束日期" bind:value={to} />
        <button class="btn primary">筛选</button>
        <a class="btn ghost sm" href="#/logs">重置</a>
      </form>
      <div class="spacer"></div>
      <div class="tiny">命中 {data.total} 条 · 第 {data.page} / {data.pages} 页</div>
      {#if data.page > 1}<a class="btn sm" href={logHash({ page: data.page - 1 })}>上一页</a>{/if}
      {#if data.page < data.pages}<a class="btn sm" href={logHash({ page: data.page + 1 })}>下一页</a>{/if}
    </div>

    <table class="tb">
      <thead><tr><th>时间</th><th>成员</th><th>操作</th><th>对象</th><th>详情</th><th>IP</th></tr></thead>
      <tbody>
        {#each data.items as r (r.id)}
          <tr>
            <td class="nowrap mono tiny">{ctx.dt(r.created_at)}</td>
            <td>
              <b>{r.user_display}</b>
              <div class="tiny">{r.username || ''}{r.role ? ' · ' + ctx.roleLabel(r.role) : ''}</div>
            </td>
            <td>
              <span class="badge" style={DANGER.test(r.action) ? 'background:#fdecea;color:#c0392b' : ''}>{r.action_label}</span>
              <div class="tiny mono">{r.action}</div>
            </td>
            <td>{r.target_display || '—'}</td>
            <td><span title={r.detail}>{cut(r.detail, 70) || '—'}</span></td>
            <td class="tiny mono">{r.ip || '—'}</td>
          </tr>
        {:else}
          <tr><td colspan="6"><div class="empty"><b>没有符合条件的日志</b>换个关键词或清掉日期范围再试</div></td></tr>
        {/each}
      </tbody>
    </table>
    <div class="tiny" style="margin-top:10px">日志由服务端在每次操作时自动写入，页面上只能查看和导出，不能修改或删除；建议定期导出存档。</div>
  </div>
{/if}
