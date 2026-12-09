<script lang="ts">
  /* 安装向导 · Svelte 5
     只在 app_settings.installed 不是 1 时出现（老 app.ts 判断后挂到 #app），装完就不再弹。
     五步：系统信息 → 登录方式 → 管理员账户 → 数据库 → 公司抬头，最后调 POST /api/setup。 */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import { cn } from '$lib/utils.js';

  let { ctx, onReady }: { ctx: Ctx; params?: URLSearchParams; onReady?: () => void } = $props();

  const STEPS = ['系统信息', '登录方式', '管理员账户', '数据库', '公司抬头'];

  type Company = { code: string; name: string; short_name: string; phone: string; addr: string };

  let step = $state(0);
  let busy = $state(false);
  let hintMsg = $state('');
  let dbMsg = $state('');
  let done = $state<any>(null);

  let sysName = $state('CRM系统');
  let sysSub = $state('报价 · 合同 · 送货单');
  let logo = $state('');
  let authMode = $state<'open' | 'password'>('open');
  let adminConfirm = $state(2);
  let adminUser = $state('admin');
  let adminName = $state('系统管理员');
  let adminPwd = $state('');
  let adminPwd2 = $state('');
  let dbMode = $state<'internal' | 'mysql'>('internal');
  let dbPath = $state('');
  let dbHost = $state('');
  let dbPort = $state('3306');
  let dbUser = $state('root');
  let dbPwd = $state('');
  let dbName = $state('crm');
  let companies = $state<Company[]>([{ code: '', name: '', short_name: '', phone: '', addr: '' }]);

  const mark = $derived.by(() => {
    const s = String(sysName || '').trim();
    const latin = s.match(/^[A-Za-z]{2,}/);
    return latin ? latin[0].slice(0, 3).toUpperCase() : Array.from(s || 'C').slice(0, 2).join('');
  });

  function pickImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      if (!file) { reject(new Error('没有选图')); return; }
      if (!/^image\//.test(file.type)) { reject(new Error('只支持图片文件')); return; }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const max = 256;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        (cv.getContext('2d') as CanvasRenderingContext2D).drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(cv.toDataURL('image/png'));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('这张图读不出来，换一张')); };
      img.src = url;
    });
  }

  async function onLogo(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    try {
      logo = await pickImage(f);
      hintMsg = '';
    } catch (err: any) {
      hintMsg = err.message;
    }
  }

  /* 与后台 markOf、老向导一致的取字规则校验 */
  function check(): string {
    if (step === 0) {
      if (!sysName.trim()) return '先填系统名称';
    } else if (step === 2) {
      const u = adminUser.trim();
      if (u.length < 2 || u.length > 24) return '用户名要 2–24 位';
      if (authMode === 'password') {
        if (adminPwd.length < 4) return '管理员密码至少 4 位';
        if (adminPwd !== adminPwd2) return '两次输入的密码不一样';
      }
    } else if (step === 3) {
      if (dbMode === 'mysql') {
        if (!dbHost.trim()) return '填一下数据库地址';
        if (!dbUser.trim()) return '填一下数据库账号';
        if (!dbName.trim()) return '填一下库名';
        const p = Number(dbPort);
        if (!(p > 0 && p < 65536)) return '端口要在 1–65535 之间';
      }
    } else if (step === 4) {
      const list = companies.filter((c) => c.code || c.name);
      if (!list.length) return '至少填一家公司抬头';
      for (const c of list) {
        if (!/^[A-Za-z]{2,6}$/.test(c.code)) return `公司代码「${c.code || '空'}」要 2–6 位字母`;
        if (!c.name) return '公司全称不能空';
      }
    }
    return '';
  }

  function next() {
    const msg = check();
    if (msg) { hintMsg = msg; return; }
    hintMsg = '';
    step = Math.min(STEPS.length - 1, step + 1);
  }

  function prev() {
    hintMsg = '';
    step = Math.max(0, step - 1);
  }

  async function testDb() {
    dbMsg = '正在连…';
    try {
      const r = await ctx.api('/setup/test-db', { method: 'POST', body: { host: dbHost.trim(), port: Number(dbPort) || 3306 } });
      dbMsg = (r.ok ? '端口通了，' : '连不上：') + r.message + `（${r.ms}ms）`;
    } catch (e: any) {
      dbMsg = e.message;
    }
  }

  async function submit() {
    if (busy) return;
    const msg = check();
    if (msg) { hintMsg = msg; return; }
    busy = true;
    hintMsg = '';
    const list = companies.filter((c) => c.code && c.name);
    try {
      const r = await ctx.api('/setup', {
        method: 'POST',
        timeout: 120000,
        body: {
          sys_name: sysName.trim(),
          sys_sub: sysSub.trim(),
          logo,
          auth_mode: authMode,
          admin_confirm: Number(adminConfirm) || 2,
          admin: { username: adminUser.trim(), name: adminName.trim(), password: adminPwd },
          db: dbMode === 'mysql'
            ? { mode: 'mysql', host: dbHost.trim(), port: Number(dbPort) || 3306, user: dbUser.trim(), password: dbPwd, database: dbName.trim() }
            : { mode: 'internal' },
          companies: list,
        },
      });
      done = r;
    } catch (e: any) {
      busy = false;
      const timedOut = e && (e.name === 'AbortError' || /abort/i.test(e.message || ''));
      hintMsg = timedOut
        ? '服务两分钟没响应：先看启动窗口是不是被鼠标选中了（点一下窗口按 Esc），窗口关了也会这样。也可以直接刷新页面，能进登录页就说明其实已经装好了'
        : e.message;
      ctx.toast(hintMsg, true);
    }
  }

  function goLogin() {
    location.hash = '#/login';
    location.reload();
  }

  onMount(async () => {
    try {
      const s = await ctx.api('/setup/status');
      const brand = (s && s.brand) || {};
      const d = (s && s.defaults) || {};
      sysName = brand.sys_name || d.sys_name || 'CRM系统';
      sysSub = brand.sys_sub || d.sys_sub || '报价 · 合同 · 送货单';
      logo = brand.sys_logo || '';
      adminUser = d.admin_username || 'admin';
      adminName = d.admin_name || '系统管理员';
      dbPath = d.db_path || '';
    } catch { /* 读不到就用默认值，向导照样能走 */ }
    onReady?.();
  });

  const fieldCls = 'space-y-1.5';
  const tipCls = 'mt-2 text-[11.5px] leading-relaxed text-muted-foreground';
  const pickCls = (on: boolean) =>
    cn(
      'flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-3 transition-colors',
      on ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/40',
    );
</script>

<div
  class="ui-v2 grid min-h-screen place-items-center bg-[radial-gradient(1200px_600px_at_50%_-10%,color-mix(in_srgb,var(--brand,#1e4b8f)_10%,transparent),transparent_60%)] bg-background px-5 py-10"
>
  <div
    class={cn(
      'w-full rounded-2xl border border-border bg-card shadow-[0_24px_60px_-28px_rgba(15,23,42,.28)]',
      done ? 'max-w-[520px] p-8' : 'max-w-[820px]',
    )}
  >
    {#if done}
      <div class="text-center">
        <div class="mx-auto grid size-16 place-items-center overflow-hidden rounded-2xl bg-primary text-[22px] font-semibold text-primary-foreground">
          {#if logo}<img src={logo} class="size-full object-cover" alt="" />{:else}{mark}{/if}
        </div>
        <h1 class="mt-4 text-[20px] font-semibold tracking-tight text-foreground">装好了</h1>
        <p class="mt-1.5 text-[13px] text-muted-foreground">{sysName} 已经可以直接用，数据写在这台机器上。</p>
      </div>

      <div class="mt-5 space-y-2 rounded-xl border border-border bg-muted/40 p-4">
        <div class="flex gap-3 text-[12.5px]">
          <span class="w-[76px] shrink-0 text-muted-foreground">管理员</span>
          <b class="text-foreground">{done.admin.username}{done.admin.name && done.admin.name !== done.admin.username ? `（${done.admin.name}）` : ''}</b>
        </div>
        <div class="flex gap-3 text-[12.5px]">
          <span class="w-[76px] shrink-0 text-muted-foreground">登录方式</span>
          <b class="text-foreground">{done.admin.auth_mode === 'password' ? '登录需要密码' : `免密登录，管理员要连续输 ${done.admin.confirm_times} 次用户名`}</b>
        </div>
        <div class="flex gap-3 text-[12.5px]">
          <span class="w-[76px] shrink-0 text-muted-foreground">公司抬头</span>
          <b class="text-foreground">{done.companies.join('、')}</b>
        </div>
        <div class="flex gap-3 text-[12.5px]">
          <span class="w-[76px] shrink-0 text-muted-foreground">数据库</span>
          <b class="text-foreground">{done.db.mode === 'mysql' ? '内置 SQLite（MySQL 参数已保存，待接入）' : '内置 SQLite'}</b>
        </div>
      </div>

      <div class="mt-6 text-center">
        <Button class="h-10 px-6" onclick={goLogin}>去登录</Button>
      </div>
    {:else}
      <div class="flex items-center gap-3.5 border-b border-border px-[26px] py-[22px]">
        <div class="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-primary text-[15px] font-semibold text-primary-foreground">
          {#if logo}<img src={logo} class="size-full object-cover" alt="" />{:else}{mark}{/if}
        </div>
        <div class="min-w-0">
          <h1 class="truncate text-[17px] font-semibold tracking-tight text-foreground">{sysName || '系统安装向导'}</h1>
          <div class="mt-0.5 text-[12px] text-muted-foreground">第一次部署，5 步配好就能用</div>
        </div>
        <Badge variant="outline" class="ml-auto shrink-0">第 {step + 1} / {STEPS.length} 步</Badge>
      </div>

      <div class="flex items-center gap-1 overflow-x-auto border-b border-border bg-muted/30 px-[26px] py-2.5">
        {#each STEPS as s, i (s)}
          <div
            class={cn(
              'flex items-center gap-1.5 rounded-md px-2 py-1 text-[12px] whitespace-nowrap',
              i === step ? 'bg-card font-medium text-primary shadow-[0_1px_2px_rgba(16,24,40,.06)]' : i < step ? 'text-foreground/70' : 'text-muted-foreground',
            )}
          >
            <i
              class={cn(
                'grid size-4.5 place-items-center rounded-full text-[10px] font-semibold not-italic',
                i === step ? 'bg-primary text-primary-foreground' : i < step ? 'bg-success/15 text-success' : 'bg-muted text-muted-foreground',
              )}>{i < step ? '✓' : i + 1}</i>
            <span>{s}</span>
          </div>
          {#if i < STEPS.length - 1}<span class="h-px w-3 shrink-0 bg-border"></span>{/if}
        {/each}
      </div>

      <div class="min-h-[300px] px-[26px] py-5">
        {#if step === 0}
          <p class="text-[12.5px] leading-relaxed text-muted-foreground">下面这些会出现在登录页、侧栏和打印的单据上，装好后也能在「系统设置」里改。</p>
          <div class="mt-4 grid gap-3.5 sm:grid-cols-2">
            <div class={fieldCls}>
              <Label for="su-name">系统名称</Label>
              <Input id="su-name" maxlength="40" placeholder="例如 安驰集中管理系统" bind:value={sysName} />
            </div>
            <div class={fieldCls}>
              <Label for="su-sub">副标题（可选）</Label>
              <Input id="su-sub" maxlength="60" placeholder="例如 报价 · 合同 · 送货单" bind:value={sysSub} />
            </div>
          </div>
          <div class="mt-5 flex items-start gap-4 rounded-lg border border-border bg-muted/30 p-3.5">
            <div class="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-card text-[16px] font-semibold text-primary ring-1 ring-border">
              {#if logo}<img src={logo} class="size-full object-cover" alt="" />{:else}{mark}{/if}
            </div>
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <Button variant="outline" size="sm" onclick={() => (document.getElementById('fLogo') as HTMLInputElement | null)?.click()}>选择系统 Logo</Button>
                <input type="file" id="fLogo" accept="image/*" hidden onchange={onLogo} />
                {#if logo}<Button variant="ghost" size="sm" onclick={() => { logo = ''; }}>去掉 Logo</Button>{/if}
              </div>
              <div class={tipCls}>PNG / JPG 都行，最好方形；不传就用系统名称前两个字当图标。</div>
            </div>
          </div>
        {:else if step === 1}
          <p class="text-[12.5px] leading-relaxed text-muted-foreground">决定所有人怎么登录。这一项之后可以在「系统设置」里改。</p>
          <div class="mt-4 space-y-2">
            <label class={pickCls(authMode === 'open')}>
              <input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fAuth" value="open" checked={authMode === 'open'} onchange={() => { authMode = 'open'; }} />
              <div class="min-w-0">
                <b class="block text-[13px] font-medium text-foreground">免密码登录（现在就在用的方式）</b>
                <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">只输用户名就能进，谁都不用记密码。管理员多一道保险：要连续输入几次用户名才放行，普通用户输一次就进。</span>
              </div>
            </label>
            <label class={pickCls(authMode === 'password')}>
              <input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fAuth" value="password" checked={authMode === 'password'} onchange={() => { authMode = 'password'; }} />
              <div class="min-w-0">
                <b class="block text-[13px] font-medium text-foreground">需要密码登录</b>
                <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">常规账号 + 密码，注册新账号也要设密码。内网多人共用、或者机器放在公共区域时用这个。</span>
              </div>
            </label>
          </div>
          {#if authMode === 'open'}
            <div class="mt-3 rounded-lg border border-border bg-muted/30 p-3.5">
              <div class="max-w-[260px] space-y-1.5">
                <Label for="su-confirm">管理员需要连续登录几次才进得去</Label>
                <Select id="su-confirm" bind:value={adminConfirm}>
                  {#each [1, 2, 3, 4, 5] as n (n)}
                    <option value={n}>{n} 次{n === 1 ? '（和普通用户一样，只要 1 次）' : ''}</option>
                  {/each}
                </Select>
              </div>
              <div class={tipCls}>普通用户不受影响，永远输 1 次用户名就进。</div>
            </div>
          {/if}
        {:else if step === 2}
          <p class="text-[12.5px] leading-relaxed text-muted-foreground">这是这台系统的第一个账号，角色固定为管理员，能进用户管理、系统设置和系统日志。</p>
          <div class="mt-4 grid gap-3.5 sm:grid-cols-2">
            <div class={fieldCls}>
              <Label for="su-user">登录用户名</Label>
              <Input id="su-user" maxlength="24" placeholder="例如 admin" autocomplete="off" bind:value={adminUser} />
            </div>
            <div class={fieldCls}>
              <Label for="su-aname">显示名称</Label>
              <Input id="su-aname" maxlength="40" placeholder="例如 系统管理员" bind:value={adminName} />
            </div>
          </div>
          {#if authMode === 'password'}
            <div class="mt-3.5 grid gap-3.5 sm:grid-cols-2">
              <div class={fieldCls}>
                <Label for="su-pwd">登录密码</Label>
                <Input id="su-pwd" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位" bind:value={adminPwd} />
              </div>
              <div class={fieldCls}>
                <Label for="su-pwd2">再输一遍</Label>
                <Input id="su-pwd2" type="password" maxlength="64" autocomplete="new-password" placeholder="两次要一致" bind:value={adminPwd2} />
              </div>
            </div>
          {:else}
            <div class="mt-3 rounded-lg border border-border bg-muted/30 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-muted-foreground">
              当前选的是免密码登录，这里不用设密码；以后想改成密码登录，在「系统设置」里切换时再设。
            </div>
          {/if}
          <div class={tipCls}>用户名支持中文、字母、数字、下划线、点或短横，2–24 位。</div>
        {:else if step === 3}
          <p class="text-[12.5px] leading-relaxed text-muted-foreground">数据放哪里。默认内置数据库，装完就能用，不用另装任何东西。</p>
          <div class="mt-4 space-y-2">
            <label class={pickCls(dbMode === 'internal')}>
              <input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fDb" value="internal" checked={dbMode === 'internal'} onchange={() => { dbMode = 'internal'; }} />
              <div class="min-w-0">
                <b class="block text-[13px] font-medium text-foreground">内置数据库（SQLite，推荐）</b>
                <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">
                  数据就一个文件，跟着程序走，备份直接拷走。{#if dbPath}<br /><i class="font-mono text-[11px]">{dbPath}</i>{/if}
                </span>
              </div>
            </label>
            <label class={pickCls(dbMode === 'mysql')}>
              <input class="mt-0.5 accent-[var(--brand,#1e4b8f)]" type="radio" name="fDb" value="mysql" checked={dbMode === 'mysql'} onchange={() => { dbMode = 'mysql'; }} />
              <div class="min-w-0">
                <b class="block text-[13px] font-medium text-foreground">外置数据库（MySQL / MariaDB）</b>
                <span class="mt-0.5 block text-[11.5px] leading-relaxed text-muted-foreground">数据放在你自己的数据库服务器上，填地址、端口、库名和账号。</span>
              </div>
            </label>
          </div>
          {#if dbMode === 'mysql'}
            <div class="mt-3 rounded-lg border border-border bg-muted/30 p-3.5">
              <div class="grid gap-3 sm:grid-cols-3">
                <div class={fieldCls}>
                  <Label for="su-host">地址</Label>
                  <Input id="su-host" placeholder="192.168.1.10" bind:value={dbHost} />
                </div>
                <div class={fieldCls}>
                  <Label for="su-port">端口</Label>
                  <Input id="su-port" type="number" min="1" max="65535" placeholder="3306" bind:value={dbPort} />
                </div>
                <div class={fieldCls}>
                  <Label for="su-db">库名</Label>
                  <Input id="su-db" placeholder="crm" bind:value={dbName} />
                </div>
                <div class={fieldCls}>
                  <Label for="su-dbu">账号</Label>
                  <Input id="su-dbu" placeholder="root" bind:value={dbUser} />
                </div>
                <div class={fieldCls}>
                  <Label for="su-dbp">密码</Label>
                  <Input id="su-dbp" type="password" autocomplete="new-password" bind:value={dbPwd} />
                </div>
              </div>
              <div class="mt-3 flex flex-wrap items-center gap-2.5">
                <Button variant="outline" size="sm" onclick={testDb}>测试端口</Button>
                <span class="text-[11.5px] text-muted-foreground">{dbMsg}</span>
              </div>
              <div class="mt-3 rounded-lg border border-warning/25 bg-warning/8 px-3 py-2.5 text-[11.5px] leading-relaxed text-foreground/80">
                <b class="text-warning">这一步要说明白：</b>本版向导只把 MySQL 的地址、端口和账号保存下来（存到 <i class="font-mono">data/db.json</i>）并校验端口通不通；数据层现在还写在内置 SQLite 里。
                真正换成 MySQL 读写要做一次底层改造（现有代码全是同步 SQL，MySQL 驱动是异步的），改造完成后改配置就能切过去，数据结构不用重来。
              </div>
            </div>
          {/if}
        {:else}
          <p class="text-[12.5px] leading-relaxed text-muted-foreground">
            这些就是单据上盖章的公司主体（抬头）。<b class="text-foreground">安装时会清掉内置的「捷信通 / 悦智乐 / 安驰」，只留你在这里填的。</b>
          </p>
          <div class="mt-4 space-y-2.5">
            {#each companies as c, i (i)}
              <div class="rounded-lg border border-border bg-muted/20 p-3">
                <div class="grid gap-2.5 sm:grid-cols-12">
                  <div class={cn(fieldCls, 'sm:col-span-2')}>
                    <Label>公司代码</Label>
                    <Input maxlength="6" placeholder="AC" bind:value={c.code} />
                  </div>
                  <div class={cn(fieldCls, 'sm:col-span-5')}>
                    <Label>公司全称</Label>
                    <Input maxlength="120" placeholder="苏州××电子科技有限公司" bind:value={c.name} />
                  </div>
                  <div class={cn(fieldCls, 'sm:col-span-2')}>
                    <Label>简称</Label>
                    <Input maxlength="40" placeholder="安驰" bind:value={c.short_name} />
                  </div>
                  <div class={cn(fieldCls, 'sm:col-span-3')}>
                    <Label>电话</Label>
                    <Input maxlength="60" placeholder="0512-····" bind:value={c.phone} />
                  </div>
                  <div class={cn(fieldCls, 'sm:col-span-10')}>
                    <Label>地址</Label>
                    <Input maxlength="200" placeholder="选填" bind:value={c.addr} />
                  </div>
                  <div class="flex items-end sm:col-span-2">
                    {#if companies.length > 1}
                      <Button
                        variant="ghost"
                        size="sm"
                        class="text-destructive hover:bg-destructive/10"
                        onclick={() => {
                          companies = companies.filter((_, idx) => idx !== i);
                          if (!companies.length) companies = [{ code: '', name: '', short_name: '', phone: '', addr: '' }];
                        }}>删掉</Button>
                    {/if}
                  </div>
                </div>
              </div>
            {/each}
          </div>
          <Button
            variant="outline"
            size="sm"
            class="mt-2.5"
            onclick={() => { companies = [...companies, { code: '', name: '', short_name: '', phone: '', addr: '' }]; }}
          >＋ 再添一家</Button>
          <div class={tipCls}>公司代码是单号前缀（2–6 位大写字母，例如 AC），开单后不建议再改。</div>
        {/if}
      </div>

      <div class="flex flex-wrap items-center gap-2.5 rounded-b-2xl border-t border-border bg-muted/40 px-[26px] py-3.5">
        <div class="min-w-0 flex-1 text-[11.5px] leading-relaxed text-destructive">{hintMsg}</div>
        {#if step > 0}<Button variant="outline" onclick={prev}>上一步</Button>{/if}
        {#if step < STEPS.length - 1}
          <Button onclick={next}>下一步</Button>
        {:else}
          <Button disabled={busy} onclick={submit}>{busy ? '正在安装…' : '开始安装'}</Button>
        {/if}
      </div>
    {/if}
  </div>
</div>
