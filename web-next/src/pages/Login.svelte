<script lang="ts">
  /* 登录 / 注册 / 管理员二次确认 / 游客入口 · Svelte 版
     流程和老 renderLogin 逐条对齐：第一遍登录回 needConfirm 就换成「确认」态，同一张卡接着输第二遍；
     真正进系统仍然交给老 app.ts 的 enterSystem（写 token、拉基础数据、挂外壳、路由）。 */
  import type { Ctx } from '../lib/types';
  import { untrack } from 'svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Button from '$lib/components/ui/button.svelte';

  let {
    ctx,
    mode = 'login',
    msg = '',
    confirm = null,
  }: { ctx: Ctx; mode?: string; msg?: string; confirm?: any } = $props();

  const brand = $derived((ctx.state && ctx.state.brand) || {});
  const sysName = $derived(brand.sys_name || 'CRM系统');
  const sysSub = $derived(brand.sys_sub || '报价单 · 销售合同 · 送货单 一体化管理');
  const needPwd = $derived(brand.auth_mode === 'password');
  const logoMark = $derived(brand.sys_mark || String(sysName).slice(0, 2));

  let modeSel = $state(untrack(() => (mode === 'register' ? 'register' : 'login')));
  let ticket = $state(untrack(() => (confirm && confirm.ticket ? String(confirm.ticket) : '')));
  let setPwdTicket = $state('');
  let errMsg = $state(untrack(() => msg || ''));
  let infoMsg = $state('');
  let username = $state('');
  let password = $state('');
  let pwd2 = $state('');
  let displayName = $state('');
  let phone = $state('');
  let busy = $state(false);

  const isConfirm = $derived(!!ticket);
  const isSetPwd = $derived(!!setPwdTicket);
  const reg = $derived(modeSel === 'register' && !isConfirm && !isSetPwd);

  function backToLogin() {
    setPwdTicket = '';
    password = '';
    pwd2 = '';
    errMsg = '';
    infoMsg = '';
  }

  async function submit(e: SubmitEvent) {
    e.preventDefault();
    if (busy) return;
    /* 免密模式带过来的老账号还没设过密码：先设新密码，设完自动登录 */
    if (isSetPwd) {
      if (password.length < 4) {
        errMsg = '密码至少 4 位';
        return;
      }
      if (password.length > 64) {
        errMsg = '密码不要超过 64 位';
        return;
      }
      if (password !== pwd2) {
        errMsg = '两次输入的密码不一致';
        return;
      }
      busy = true;
      errMsg = '';
      try {
        const r = await ctx.api('/auth/login/set-password', { method: 'POST', body: { ticket: setPwdTicket, password } });
        await ctx.enterSystem(r, false);
      } catch (err: any) {
        errMsg = String((err && err.message) || err || '设置密码失败');
      } finally {
        busy = false;
      }
      return;
    }
    const uname = username.trim();
    if (!uname) {
      errMsg = '请填写用户名';
      return;
    }
    busy = true;
    errMsg = '';
    try {
      if (isConfirm) {
        const r = await ctx.api('/auth/login/confirm', { method: 'POST', body: { ticket, username: uname } });
        if (r && r.needConfirm) {
          ticket = String(r.ticket || ticket);
          errMsg = '该用户不存在';
          username = '';
          return;
        }
        await ctx.enterSystem(r, false);
        return;
      }
      const body: any = { username: uname };
      if (needPwd) body.password = password;
      if (reg) {
        body.name = displayName;
        body.phone = phone;
      }
      const r = await ctx.api(reg ? '/auth/register' : '/auth/login', { method: 'POST', body });
      if (r && r.needConfirm) {
        ticket = String(r.ticket || '');
        modeSel = 'login';
        errMsg = '该用户不存在';
        username = '';
        return;
      }
      if (r && r.needSetPassword) {
        setPwdTicket = String(r.ticket || '');
        modeSel = 'login';
        password = '';
        pwd2 = '';
        errMsg = '';
        infoMsg = `账号「${r.username || uname}」还没设过登录密码，请设置一个新密码（至少 4 位），设好会自动登录`;
        return;
      }
      await ctx.enterSystem(r, reg);
    } catch (err: any) {
      errMsg = String((err && err.message) || err || '登录失败');
    } finally {
      busy = false;
    }
  }

  function toRegister() {
    errMsg = '';
    infoMsg = '';
    modeSel = 'register';
  }
  function toLogin() {
    errMsg = '';
    infoMsg = '';
    modeSel = 'login';
  }
  /* 游客入口要点两下建身份，点完先锁住，别让人连点出两个游客 */
  function guest() {
    if (busy) return;
    busy = true;
    Promise.resolve(ctx.startGuest()).finally(() => {
      busy = false;
    });
  }
</script>

<div class="login-wrap">
  <Card class="login-card" padded={false}>
    <div class="login-brand">
      {#if brand.sys_logo}
        <div class="login-logo has-img"><img src={brand.sys_logo} alt="" /></div>
      {:else}
        <div class="login-logo">{logoMark}</div>
      {/if}
      <div><h1>{sysName}</h1></div>
    </div>
    <div class="sub">{sysSub}</div>

    {#if errMsg}
      <div class="login-err" role="alert">{errMsg}</div>
    {/if}
    {#if infoMsg && !errMsg}
      <div class="login-note" style="margin-top:0;margin-bottom:12px;text-align:left">{infoMsg}</div>
    {/if}

    <form onsubmit={submit} novalidate>
      <div class="field">
        <Label for="lg-user">用户名</Label>
        <Input
          id="lg-user"
          name="username"
          bind:value={username}
          disabled={isSetPwd}
          autocomplete="username"
          autocapitalize="none"
          autocorrect="off"
          spellcheck="false"
          placeholder="支持中文，2–24 位"
          autofocus
          class="bg-white/80"
        />
      </div>

      {#if needPwd && !isConfirm}
        <div class="field">
          <Label for="lg-pwd">{isSetPwd ? '新密码（至少 4 位）' : '密码'}</Label>
          <Input
            id="lg-pwd"
            name="password"
            type="password"
            bind:value={password}
            autocomplete={reg || isSetPwd ? 'new-password' : 'current-password'}
            placeholder={reg || isSetPwd ? '至少 4 位' : '登录密码'}
            class="bg-white/80"
          />
        </div>
      {/if}

      {#if isSetPwd}
        <div class="field">
          <Label for="lg-pwd2">确认新密码</Label>
          <Input
            id="lg-pwd2"
            name="password2"
            type="password"
            bind:value={pwd2}
            autocomplete="new-password"
            placeholder="再输一遍新密码"
            class="bg-white/80"
          />
        </div>
      {/if}

      {#if reg}
        <div class="field">
          <Label for="lg-name">显示名称</Label>
          <Input id="lg-name" name="name" bind:value={displayName} placeholder="留空则与用户名相同" class="bg-white/80" />
        </div>
        <div class="field">
          <Label for="lg-phone">电话（可选）</Label>
          <Input id="lg-phone" name="phone" bind:value={phone} placeholder="联系电话" class="bg-white/80" />
        </div>
      {/if}

      <Button type="submit" size="lg" class="w-full" disabled={busy}>
        {isSetPwd ? '设置密码并登录' : reg ? '注 册 并 登 录' : '登 录'}
      </Button>

      <div class="flex gap-2.5 mt-2.5">
        {#if isSetPwd}
          <Button variant="outline" class="flex-1" onclick={backToLogin}>返回登录</Button>
        {:else if reg}
          <Button variant="outline" class="flex-1" onclick={toLogin}>返回登录</Button>
        {:else}
          <Button variant="outline" class="flex-1" onclick={toRegister}>注册新账号</Button>
        {/if}
        {#if !needPwd && !isSetPwd}
          <Button variant="outline" class="flex-1" disabled={busy} onclick={guest}>临时游客模式</Button>
        {/if}
      </div>
    </form>

    {#if needPwd}
      <div class="login-note">
        用「用户名 + 密码」登录；密码忘了找管理员在用户管理里重置。<br />
        原来免密登录的账号还没设过密码，输入用户名后会提示先设一个新密码，设好即可登录。<br />
        每个人只能看到自己的工作台和单据；新注册账号默认业务员。
      </div>
    {:else}
      <div class="login-note">
        登录不需要密码，凭用户名识别身份。用户名支持中文、字母、数字、下划线、点或短横。<br />
        每个人只能看到自己的工作台和单据；注册后默认为业务员，没有系统设置和用户管理；仓库账号只进入仓库打单。
      </div>
    {/if}
  </Card>
</div>
