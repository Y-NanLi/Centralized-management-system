<script lang="ts">
  /* 用户管理 · shadcn-svelte 版 */
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowCls } from '$lib/components/ui/table.js';

  let { ctx, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const needPwd = $derived(
    String(((ctx.state.meta && ctx.state.meta.brand) || ctx.state.brand || {}).auth_mode || '') === 'password',
  );
  const roles = $derived(((ctx.state.meta && ctx.state.meta.roles) || []).filter((r: any) => r.key !== 'guest'));

  let list = $state<any[]>([]);
  let guests = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);

  let editing = $state<any>(null);
  let uf = $state({ username: '', name: '', role: '', phone: '', password: '', active: '1' });
  let saving = $state(false);
  let invalid = $state('');

  let transferTo = $state<any>(null);
  let tfUser = $state('');

  /* 还没设过登录密码的启用账号（免密模式带过来的老账号）；可一键批量生成初始密码 */
  const noPwdUsers = $derived(list.filter((u: any) => u.active && !Number(u.has_password)));
  let genList = $state<any[] | null>(null);
  let generating = $state(false);

  /* 管理员给任意成员直接改密码：留空则自动生成 8 位随机密码，结果只显示一次 */
  let pwdUser = $state<any>(null);
  let pwdInput = $state('');
  let pwdResult = $state<any>(null);
  let pwdSaving = $state(false);

  function openResetPwd(u: any) {
    pwdUser = u;
    pwdInput = '';
    pwdResult = null;
  }
  async function doResetPwd() {
    if (!pwdUser || pwdSaving) return;
    const v = String(pwdInput || '');
    if (v && v.length < 4) {
      ctx.toast('密码至少 4 位', true);
      return;
    }
    if (v.length > 64) {
      ctx.toast('密码不要超过 64 位', true);
      return;
    }
    pwdSaving = true;
    try {
      const r: any = await ctx.api(`/users/${pwdUser.id}/password`, { method: 'POST', body: { password: v } });
      pwdResult = r;
      await load();
    } catch (e: any) {
      ctx.toast(String(e?.message || e || '修改失败'), true);
    } finally {
      pwdSaving = false;
    }
  }
  async function copyOnePwd() {
    if (!pwdResult) return;
    try {
      await navigator.clipboard.writeText(`登录密码：${pwdResult.password}`);
      ctx.toast('已复制');
    } catch {
      ctx.toast('复制失败，请手动选中复制', true);
    }
  }

  async function genMissing() {
    if (generating || !noPwdUsers.length) return;
    if (!(await ctx.confirmBox(`给 ${noPwdUsers.length} 个还没设过登录密码的成员批量生成初始密码？生成后请把新密码分别发给本人，对方登录后可在个人中心修改。`, '生成初始密码'))) return;
    generating = true;
    try {
      const r: any = await ctx.api('/users/reset-missing-passwords', { method: 'POST' });
      const users = Array.isArray(r?.users) ? r.users : [];
      genList = users;
      if (!users.length) ctx.toast('没有需要生成密码的成员');
      await load();
    } catch (e: any) {
      ctx.toast(String(e?.message || e || '生成失败'), true);
    } finally {
      generating = false;
    }
  }
  async function copyGen() {
    if (!genList) return;
    const text = genList.map((x: any) => `${x.name}（${x.username}） 初始密码：${x.password}`).join('\n');
    try {
      await navigator.clipboard.writeText(text);
      ctx.toast('已复制，可直接粘贴发给各成员');
    } catch {
      ctx.toast('复制失败，请手动选中复制', true);
    }
  }

  /* 空游客（一点数据都没有）默认折叠：几十个测试身份会把整页占满，真正有数据的反而被埋掉 */
  let showEmpty = $state(false);
  let cleaning = $state(false);
  const busyGuests = $derived(guests.filter((g: any) => guestTotal(g) > 0));
  const emptyGuests = $derived(guests.filter((g: any) => guestTotal(g) === 0 && !g.trash_docs && !g.trash_files));
  const trashGuests = $derived(guests.filter((g: any) => guestTotal(g) === 0 && (g.trash_docs || g.trash_files)));
  const shownGuests = $derived(showEmpty ? guests : busyGuests);

  async function cleanEmpty() {
    if (cleaning) return;
    if (!(await ctx.confirmBox(`清理 ${emptyGuests.length} 个没有任何数据的游客？只会删掉从没建过单据、客户、货品、文件，且一小时没活动的身份。`, '清理空游客'))) return;
    cleaning = true;
    try {
      const r: any = await ctx.api('/guests/empty', { method: 'DELETE' });
      const rest = r.checked - r.removed;
      if (!r.removed && rest > 0) ctx.toast(`这 ${rest} 个游客最近一小时还在用系统，等它们闲下来再清`);
      else ctx.toast(`清掉 ${r.removed} 个空游客${rest > 0 ? `，${rest} 个还挂着数据没动` : ''}`);
      await load();
    } catch (e: any) {
      ctx.toast(String(e?.message || e || '清理失败'), true);
    } finally {
      cleaning = false;
    }
  }

  async function load() {
    loading = true;
    error = '';
    try {
      const [u, g] = await Promise.all([ctx.api('/users'), ctx.api('/guests')]);
      list = u;
      guests = g;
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

  function openNew() {
    uf = { username: '', name: '', role: (roles[0] && roles[0].key) || 'sales', phone: '', password: '', active: '1' };
    invalid = '';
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
    invalid = '';
    editing = u;
  }

  async function save() {
    if (!editing.id && !uf.username.trim()) {
      invalid = 'username';
      return;
    }
    if (needPwd && !editing.id && uf.password.length < 4) {
      invalid = 'password';
      return;
    }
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

  function day(v: any) {
    return String(v || '').slice(0, 10);
  }
  function minute(v: any) {
    return String(v || '').slice(0, 16).replace('T', ' ');
  }
  function guestTotal(g: any) {
    return (g.doc_count || 0) + (g.customer_count || 0) + (g.product_count || 0) + (g.file_count || 0);
  }

  const fieldCls = 'space-y-1.5';
</script>

<div class="ui-v2">
  <PageHead title="用户管理" desc="每个人只看自己的工作台，管理员可查看任意成员；免密与密码登录可在系统设置里切换">
    {#if noPwdUsers.length}
      <Button variant="outline" disabled={generating} onclick={genMissing}>
        {generating ? '生成中…' : `为 ${noPwdUsers.length} 个未设密码成员生成初始密码`}
      </Button>
    {/if}
    <Button onclick={openNew}>+ 新增用户</Button>
  </PageHead>

  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else}
    <Card padded={false}>
      {#if !list.length && !loading}
        <div class="p-4"><Empty title="还没有用户" desc="点右上角新增" icon /></div>
      {:else}
        <div class="overflow-x-auto">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>姓名 / 用户名</th>
                <th class={thCls}>角色</th>
                <th class={thCls}>电话</th>
                <th class={thCls}>状态</th>
                <th class={thCls}>创建</th>
                <th class={thRightCls}>操作</th>
              </tr>
            </thead>
            <tbody>
              {#each list as u (u.id)}
                <tr class={rowCls}>
                  <td class={tdCls}>
                    <div class="font-medium text-foreground">
                      {u.name}
                      {#if Number(u.id) === Number(me?.id)}<span class="ml-1.5 text-[11px] text-muted-foreground">（我）</span>{/if}
                      {#if u.active && !Number(u.has_password)}<Badge variant="warning" class="ml-1.5">未设密码</Badge>{/if}
                    </div>
                    <div class="mt-0.5 text-[11.5px] text-muted-foreground">{u.username}</div>
                  </td>
                  <td class={tdCls}>{ctx.roleLabel(u.role)}</td>
                  <td class={cn(tdCls, 'tabular-nums text-foreground/80')}>{u.phone || '—'}</td>
                  <td class={tdCls}>
                    <Badge variant={u.active ? 'success' : 'danger'} dot>{u.active ? '启用' : '停用'}</Badge>
                  </td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{day(u.created_at)}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                    <button type="button" class="text-[12px] text-primary hover:underline" onclick={() => openEdit(u)}>编辑</button>
                    <button type="button" class="ml-2.5 text-[12px] text-primary hover:underline" onclick={() => openResetPwd(u)}>改密码</button>
                    <a class="ml-2.5 text-[12px] text-foreground/70 hover:underline" href={`#/dashboard?owner=${u.id}`}>工作台</a>
                    {#if u.active}
                      <button type="button" class="ml-2.5 text-[12px] text-destructive hover:underline" onclick={() => disable(u)}>停用</button>
                    {/if}
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </Card>

    <Card padded={false} class="mt-3.5">
      <div class="border-b border-border px-4 py-3">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-[13px] font-semibold text-foreground">临时游客</span>
          <Badge variant="secondary">{busyGuests.length}</Badge>
          {#if emptyGuests.length}
            <Badge variant="outline" class="text-muted-foreground">{emptyGuests.length} 个空游客</Badge>
          {/if}
          {#if trashGuests.length}
            <Badge variant="outline" class="text-muted-foreground">{trashGuests.length} 个只剩回收站</Badge>
          {/if}
          <div class="ml-auto flex items-center gap-3">
            {#if emptyGuests.length || trashGuests.length}
              <button
                type="button"
                class="text-[12px] text-foreground/70 hover:underline"
                onclick={() => (showEmpty = !showEmpty)}>{showEmpty ? '收起空游客' : '显示空游客'}</button
              >
            {/if}
            {#if emptyGuests.length}
              <button
                type="button"
                class="text-[12px] text-destructive hover:underline disabled:opacity-50"
                disabled={cleaning}
                onclick={cleanEmpty}>{cleaning ? '清理中…' : '清理空游客'}</button
              >
            {/if}
          </div>
        </div>
        <p class="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          免登录身份不进账号列表；这里按最近活动排序，可看到每个游客的 ID 和数据量。游客注册或登录后，数据会自动并入账号。
          {#if emptyGuests.length}空游客是指从没建过单据、客户、货品和文件的身份，默认收起来。{/if}
        </p>
      </div>
      {#if !shownGuests.length}
        <div class="p-4">
          <Empty
            title={guests.length ? `这 ${guests.length} 个游客都没有在用的数据` : '还没有游客使用过系统'}
            desc={guests.length
              ? emptyGuests.length
                ? '点右上角「显示空游客」能看到它们，或用「清理空游客」清掉。'
                : '它们名下只剩回收站里的东西，清空回收站后就能清理。'
              : ''}
          />
        </div>
      {:else}
        <div class="overflow-x-auto">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={thCls}>游客 ID</th>
                <th class={thCls}>状态</th>
                <th class={thRightCls}>单据</th>
                <th class={thRightCls}>客户</th>
                <th class={thRightCls}>货品</th>
                <th class={thRightCls}>文件</th>
                <th class={thCls}>最近活动</th>
                <th class={thRightCls}>操作</th>
              </tr>
            </thead>
            <tbody>
              {#each shownGuests as g (g.id)}
                <tr class={rowCls}>
                  <td class={tdCls}>
                    <div class="font-medium text-foreground">{g.display_name}</div>
                    <div class="mt-0.5 font-mono text-[11px] text-muted-foreground">#{g.id}</div>
                  </td>
                  <td class={tdCls}>
                    <Badge variant={g.active ? 'success' : 'danger'} dot>{g.active ? '活跃' : '停用'}</Badge>
                  </td>
                  <td class={cn(tdRightCls, 'tabular-nums')}>{g.doc_count}</td>
                  <td class={cn(tdRightCls, 'tabular-nums')}>{g.customer_count}</td>
                  <td class={cn(tdRightCls, 'tabular-nums')}>{g.product_count}</td>
                  <td class={cn(tdRightCls, 'tabular-nums')}>{g.file_count}</td>
                  <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{minute(g.last_active || g.created_at)}</td>
                  <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                    {#if guestTotal(g)}
                      <a class="text-[12px] text-foreground/70 hover:underline" href={`#/dashboard?owner=${g.id}`}>工作台</a>
                    {/if}
                    <button type="button" class="ml-2.5 text-[12px] text-primary hover:underline" onclick={() => openTransfer(g)}>转移数据</button>
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        </div>
      {/if}
    </Card>
  {/if}

  {#if editing}
    <Dialog title={editing.id ? '编辑用户' : '新增用户'} onclose={() => (editing = null)}>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class={fieldCls}>
          <Label for="u-name">用户名{#if !editing.id} <span class="text-destructive">*</span>{/if}</Label>
          <Input
            id="u-name"
            bind:value={uf.username}
            disabled={!!editing.id}
            placeholder="支持中文，2–24 位"
            class={invalid === 'username' ? 'border-destructive' : ''}
          />
          {#if editing.id}<p class="text-[11.5px] text-muted-foreground">用户名创建后不可修改</p>{/if}
        </div>
        <div class={fieldCls}>
          <Label for="u-real">姓名</Label>
          <Input id="u-real" bind:value={uf.name} />
        </div>
        <div class={fieldCls}>
          <Label for="u-role">角色</Label>
          <Select id="u-role" bind:value={uf.role}>
            {#each roles as r (r.key)}<option value={r.key}>{r.label}</option>{/each}
          </Select>
        </div>
        <div class={fieldCls}>
          <Label for="u-phone">电话</Label>
          <Input id="u-phone" bind:value={uf.phone} />
        </div>
        {#if needPwd}
          <div class={cn(fieldCls, 'sm:col-span-2')}>
            <Label for="u-pwd">{editing.id ? '重置密码（留空则不修改）' : '登录密码 *'}</Label>
            <Input
              id="u-pwd"
              type="password"
              maxlength="64"
              autocomplete="new-password"
              placeholder="至少 4 位"
              bind:value={uf.password}
              class={invalid === 'password' ? 'border-destructive' : ''}
            />
            {#if invalid === 'password'}<p class="text-[11.5px] text-destructive">密码至少 4 位</p>{/if}
            {#if editing.id && !Number(editing.has_password)}
              <p class="text-[11.5px] text-muted-foreground">这个账号还没设过密码：密码登录时首次登录会自动提示设置，也可以在这里直接填一个重置。</p>
            {/if}
          </div>
        {/if}
        {#if editing.id}
          <div class={fieldCls}>
            <Label for="u-active">状态</Label>
            <Select id="u-active" bind:value={uf.active}>
              <option value="1">启用</option>
              <option value="0">停用</option>
            </Select>
          </div>
        {/if}
        <div class={cn(fieldCls, 'sm:col-span-2')}>
          <p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">
            {needPwd
              ? '当前是需要密码登录：新用户必须设密码，用户自己可以在个人中心改密码；忘记密码就由管理员在这里重置，也可以点列表里的「改密码」直接设定新密码。'
              : '当前是免密码登录，凭用户名识别身份。用户名可用中文、字母、数字、下划线、点或短横；管理员可以点列表里的「改密码」提前为成员设置登录密码。'}
          </p>
        </div>
      </div>

      {#snippet footer()}
        <Button variant="outline" onclick={() => (editing = null)}>取消</Button>
        <Button disabled={saving} onclick={save}>{saving ? '保存中…' : '保存'}</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if transferTo}
    <Dialog title="转移游客数据" onclose={() => (transferTo = null)}>
      <div class="space-y-3 text-[13px] leading-relaxed text-foreground/85">
        <p>
          把 <b class="text-foreground">{transferTo.display_name}</b>（#{transferTo.id}）名下的
          单据 {transferTo.doc_count} 张、客户 {transferTo.customer_count} 个、货品 {transferTo.product_count} 条、文件 {transferTo.file_count} 个，全部转移给下面这个账号。
        </p>
        <p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground">
          {guestTotal(transferTo) === 0
            ? '这个游客名下没有数据，确认后只删除这个游客身份。'
            : '同名客户和同款货品会自动合并；转移完成后这个游客身份被删除，游客本人下次访问就是一个全新的空游客。'}
        </p>
        {#if activeUsers().length}
          <div class={fieldCls}>
            <Label for="tf-user">接收数据的账号 <span class="text-destructive">*</span></Label>
            <Select id="tf-user" bind:value={tfUser}>
              {#each activeUsers() as u (u.id)}
                <option value={String(u.id)}>{u.name}（{u.username}）· {ctx.roleLabel(u.role)}</option>
              {/each}
            </Select>
          </div>
        {:else}
          <Empty title="还没有可接收数据的账号" />
        {/if}
      </div>

      {#snippet footer()}
        <Button variant="outline" onclick={() => (transferTo = null)}>取消</Button>
        {#if activeUsers().length}
          <Button onclick={doTransfer}>确认转移</Button>
        {/if}
      {/snippet}
    </Dialog>
  {/if}

  {#if genList && genList.length}
    <Dialog title="初始密码已生成" wide onclose={() => (genList = null)}>
      <p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] leading-relaxed text-muted-foreground">
        已为 {genList.length} 个未设密码的成员生成初始密码，明文只显示这一次，请复制后分发给本人；对方登录后可在「个人中心」修改密码。
      </p>
      <div class="mt-2 divide-y divide-border/70">
        {#each genList as it (it.id)}
          <div class="flex items-center gap-2.5 py-2.5">
            <div class="min-w-0 flex-1">
              <div class="text-[12.5px] font-medium text-foreground">{it.name}</div>
              <div class="mt-0.5 text-[11.5px] text-muted-foreground">{it.username} · {ctx.roleLabel(it.role)}</div>
            </div>
            <span class="rounded bg-muted px-2 py-1 font-mono text-[12.5px] text-foreground select-all">{it.password}</span>
          </div>
        {/each}
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={copyGen}>复制全部</Button>
        <Button onclick={() => (genList = null)}>完成</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if pwdUser}
    <Dialog title={`改密码 · ${pwdUser.name || pwdUser.username}`} onclose={() => (pwdUser = null)}>
      {#if pwdResult}
        <div class="space-y-3">
          <p class="text-[13px] leading-relaxed text-foreground/85">
            已为 <b class="text-foreground">{pwdResult.name}</b>（{pwdResult.username}）{pwdResult.generated ? '生成并设置' : '设置'}新密码，请复制后告知本人；对方登录后可在「个人中心」修改。
          </p>
          <div class="flex items-center gap-2 rounded-lg bg-muted/70 px-3 py-2.5">
            <span class="min-w-0 flex-1 font-mono text-[14px] text-foreground select-all">{pwdResult.password}</span>
            <Button variant="outline" size="xs" onclick={copyOnePwd}>复制</Button>
          </div>
          <p class="text-[11.5px] text-muted-foreground">新密码只显示这一次，关闭后无法再查看。</p>
        </div>
      {:else}
        <div class="space-y-3">
          <p class="text-[12.5px] leading-relaxed text-muted-foreground">
            直接为 <b class="text-foreground">{pwdUser.name}</b>（{pwdUser.username}）设置新的登录密码，不需要知道原密码；改完旧密码立即失效。
          </p>
          <div class={fieldCls}>
            <Label for="rp-pwd">新密码</Label>
            <Input
              id="rp-pwd"
              type="text"
              maxlength="64"
              autocomplete="off"
              placeholder="至少 4 位；留空则自动生成 8 位随机密码"
              bind:value={pwdInput}
            />
          </div>
        </div>
      {/if}
      {#snippet footer()}
        {#if pwdResult}
          <Button onclick={() => (pwdUser = null)}>完成</Button>
        {:else}
          <Button variant="outline" onclick={() => (pwdUser = null)}>取消</Button>
          <Button disabled={pwdSaving} onclick={doResetPwd}>{pwdSaving ? '保存中…' : '确认修改'}</Button>
        {/if}
      {/snippet}
    </Dialog>
  {/if}
</div>
