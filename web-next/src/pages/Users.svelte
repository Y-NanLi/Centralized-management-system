<script lang="ts">
  /* 用户管理 · Svelte 5 */
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const needPwd = $derived(
    String(((ctx.state.meta && ctx.state.meta.brand) || ctx.state.brand || {}).auth_mode || '') === 'password'
  );
  const roles = $derived(
    ((ctx.state.meta && ctx.state.meta.roles) || []).filter((r: any) => r.key !== 'guest')
  );

  let list = $state<any[]>([]);
  let guests = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  let editing = $state<any>(null);          // null 关闭；{} 新增；{id} 编辑
  let uf = $state({ username: '', name: '', role: '', phone: '', password: '', active: '1' });
  let saving = $state(false);

  let transferTo = $state<any>(null);       // 要转移数据的游客
  let tfUser = $state('');

  async function load() {
    loading = true; error = '';
    try {
      const [u, g] = await Promise.all([ctx.api('/users'), ctx.api('/guests')]);
      list = u; guests = g;
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  function openNew() {
    uf = { username: '', name: '', role: (roles[0] && roles[0].key) || 'sales', phone: '', password: '', active: '1' };
    editing = { id: 0 };
  }

  function openEdit(u: any) {
    uf = {
      username: String(u.username || ''),
      name: String(u.name || ''),
      role: String(u.role || 'sales'),
      phone: String(u.phone || ''),
      password: '',
      active: u.active ? '1' : '0',
    };
    editing = u;
  }

  async function save() {
    saving = true;
    const body: any = { username: uf.username, name: uf.name, role: uf.role, phone: uf.phone };
    if (needPwd) body.password = uf.password;
    if (editing && editing.id) body.active = Number(uf.active);
    try {
      if (editing && editing.id) await ctx.api('/users/' + editing.id, { method: 'PUT', body });
      else await ctx.api('/users', { method: 'POST', body });
      ctx.state.owners = await ctx.api('/owners');
      editing = null;
      ctx.toast('已保存');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      saving = false;
    }
  }

  async function disable(u: any) {
    if (!(await ctx.confirmBox('停用该账号？停用后不能登录，数据保留。'))) return;
    try {
      await ctx.api('/users/' + u.id, { method: 'DELETE' });
      ctx.toast('已停用');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function openTransfer(g: any) {
    transferTo = g;
    const first = activeUsers()[0];
    tfUser = first ? String(first.id) : '';
  }

  function activeUsers() {
    return list.filter((u) => u.active);
  }

  async function doTransfer() {
    const g = transferTo;
    const uid = Number(tfUser);
    const target = list.find((u) => Number(u.id) === uid);
    if (!g || !target) return;
    if (!(await ctx.confirmBox(`确认把「${g.display_name}」的全部数据转移给「${target.name}」？转移后游客身份会被删除。`))) return;
    try {
      const r = await ctx.api(`/guests/${g.id}/transfer`, { method: 'POST', body: { user_id: uid } });
      const mm = r.merged || {};
      ctx.state.owners = await ctx.api('/owners');
      transferTo = null;
      ctx.toast(`已转移：单据 ${mm.documents || 0}、客户 ${mm.customers || 0}、货品 ${mm.products || 0}、文件 ${mm.files || 0}`);
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function day(v: any) { return String(v || '').slice(0, 10); }
  function minute(v: any) { return String(v || '').slice(0, 16).replace('T', ' '); }
  function guestTotal(g: any) {
    return (g.doc_count || 0) + (g.customer_count || 0) + (g.product_count || 0) + (g.file_count || 0);
  }
</script>

<PageHead
  title="用户管理"
  desc="用户名支持中文，登录免密码；每个人只看自己的工作台，管理员可查看任意成员"
>
  {#snippet actions()}
    <button class="btn primary" onclick={openNew}>+ 新增用户</button>
  {/snippet}
</PageHead>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else}
  <div class="card">
    <table class="tb">
      <thead>
        <tr><th>姓名 / 用户名</th><th>角色</th><th>电话</th><th>状态</th><th>创建</th><th></th></tr>
      </thead>
      <tbody>
        {#each list as u (u.id)}
          <tr>
            <td><b>{u.name}</b><div class="tiny">{u.username}</div></td>
            <td>{ctx.roleLabel(u.role)}</td>
            <td class="mono">{u.phone || '—'}</td>
            <td><span class="badge {u.active ? 'accepted' : 'closed'}">{u.active ? '启用' : '停用'}</span></td>
            <td class="tiny">{day(u.created_at)}</td>
            <td class="nowrap">
              <a href="#" onclick={(e) => { e.preventDefault(); openEdit(u); }}>编辑</a>
              <a href={`#/dashboard?owner=${u.id}`}>查看工作台</a>
              {#if u.active}
                <a href="#" style="color:#c0392b" onclick={(e) => { e.preventDefault(); disable(u); }}>停用</a>
              {/if}
            </td>
          </tr>
        {:else}
          <tr><td colspan="6"><div class="empty"><b>还没有用户</b>点右上角新增</div></td></tr>
        {/each}
      </tbody>
    </table>
  </div>

  <div class="card" style="margin-top:14px">
    <div class="card-sub" style="padding:14px 16px 0">
      <b>临时游客（{guests.length}）</b>
      <div class="tiny" style="margin-top:4px">免登录身份不进账号列表；这里按最近活动排序，可看到每个游客的 ID 和数据量。游客注册或登录后，数据会自动并入账号。</div>
    </div>
    <table class="tb">
      <thead>
        <tr>
          <th>游客 ID</th><th>状态</th>
          <th class="right">单据</th><th class="right">客户</th><th class="right">货品</th><th class="right">文件</th>
          <th>最近活动</th><th></th>
        </tr>
      </thead>
      <tbody>
        {#each guests as g (g.id)}
          <tr>
            <td><b>{g.display_name}</b><div class="tiny mono">#{g.id}</div></td>
            <td class="tiny">{#if g.active}<span class="badge accepted">活跃</span>{:else}<span class="badge closed">停用</span>{/if}</td>
            <td class="right">{g.doc_count}</td>
            <td class="right">{g.customer_count}</td>
            <td class="right">{g.product_count}</td>
            <td class="right">{g.file_count}</td>
            <td class="tiny nowrap">{minute(g.last_active || g.created_at)}</td>
            <td class="nowrap">
              {#if guestTotal(g)}<a href={`#/dashboard?owner=${g.id}`}>查看工作台</a>{/if}
              <a href="#" onclick={(e) => { e.preventDefault(); openTransfer(g); }}>转移数据</a>
            </td>
          </tr>
        {:else}
          <tr><td colspan="8"><div class="empty">还没有游客使用过系统</div></td></tr>
        {/each}
      </tbody>
    </table>
  </div>
{/if}

{#if editing}
  <Modal title={editing.id ? '编辑用户' : '新增用户'} onclose={() => { editing = null; }}>
    <div class="grid2">
      <div class="field">
        <label>用户名 {editing.id ? '（不可改）' : '*'}</label>
        <input class="input" bind:value={uf.username} disabled={!!editing.id} placeholder="支持中文，2–24 位" />
      </div>
      <div class="field"><label>姓名</label><input class="input" bind:value={uf.name} /></div>
      <div class="field">
        <label>角色</label>
        <select class="input" bind:value={uf.role}>
          {#each roles as r (r.key)}<option value={r.key}>{r.label}</option>{/each}
        </select>
      </div>
      <div class="field"><label>电话</label><input class="input" bind:value={uf.phone} /></div>
      {#if needPwd}
        <div class="field" style="grid-column:1/-1">
          <label>{editing.id ? '重置密码（留空则不修改）' : '登录密码 *'}</label>
          <input class="input" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位" bind:value={uf.password} />
        </div>
      {/if}
      <div class="field" style="grid-column:1/-1">
        <div class="tiny" style="color:#6b7688">
          {needPwd
            ? '当前是需要密码登录：新用户必须设密码，用户自己可以在个人中心改密码；忘记密码就由管理员在这里重置。'
            : '当前是免密码登录，凭用户名识别身份。用户名可用中文、字母、数字、下划线、点或短横。'}
        </div>
      </div>
      {#if editing.id}
        <div class="field">
          <label>状态</label>
          <select class="input" bind:value={uf.active}>
            <option value="1">启用</option>
            <option value="0">停用</option>
          </select>
        </div>
      {/if}
    </div>
    {#snippet footer()}
      <button class="btn" onclick={() => { editing = null; }}>取消</button>
      <button class="btn primary" disabled={saving} onclick={save}>保存</button>
    {/snippet}
  </Modal>
{/if}

{#if transferTo}
  <Modal title="转移游客数据" onclose={() => { transferTo = null; }}>
    <div class="tiny" style="line-height:1.8;margin-bottom:10px">
      把 <b>{transferTo.display_name}</b>（#{transferTo.id}）名下的
      单据 {transferTo.doc_count} 张、客户 {transferTo.customer_count} 个、货品 {transferTo.product_count} 条、文件 {transferTo.file_count} 个，全部转移给下面这个账号。
      <br>{guestTotal(transferTo) === 0
        ? '这个游客名下没有数据，确认后只删除这个游客身份。'
        : '同名客户和同款货品会自动合并；转移完成后这个游客身份被删除，游客本人下次访问就是一个全新的空游客。'}
    </div>
    {#if activeUsers().length}
      <div class="field">
        <label>接收数据的账号 *</label>
        <select class="input" bind:value={tfUser}>
          {#each activeUsers() as u (u.id)}
            <option value={String(u.id)}>{u.name}（{u.username}）· {ctx.roleLabel(u.role)}</option>
          {/each}
        </select>
      </div>
    {:else}
      <div class="empty">还没有可接收数据的账号</div>
    {/if}
    {#snippet footer()}
      <button class="btn" onclick={() => { transferTo = null; }}>取消</button>
      {#if activeUsers().length}
        <button class="btn primary" onclick={doTransfer}>确认转移</button>
      {/if}
    {/snippet}
  </Modal>
{/if}
