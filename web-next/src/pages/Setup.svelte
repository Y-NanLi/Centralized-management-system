<script lang="ts">
  /* 安装向导 · Svelte 5
     只在 app_settings.installed 不是 1 时出现（老 app.ts 判断后挂到 #app），装完就不再弹。
     五步：系统信息 → 登录方式 → 管理员账户 → 数据库 → 公司抬头，最后调 POST /api/setup。 */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';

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
</script>

<div class="setup-wrap">
  <div class="setup-card" class:done={!!done}>
    {#if done}
      <div class="setup-logo">{#if logo}<img src={logo} alt="" />{:else}{mark}{/if}</div>
      <h1>装好了</h1>
      <p class="setup-lead">{sysName} 已经可以直接用，数据写在这台机器上。</p>
      <div class="setup-summary">
        <div><span>管理员</span><b>{done.admin.username}{done.admin.name && done.admin.name !== done.admin.username ? `（${done.admin.name}）` : ''}</b></div>
        <div>
          <span>登录方式</span>
          <b>{done.admin.auth_mode === 'password' ? '登录需要密码' : `免密登录，管理员要连续输 ${done.admin.confirm_times} 次用户名`}</b>
        </div>
        <div><span>公司抬头</span><b>{done.companies.join('、')}</b></div>
        <div><span>数据库</span><b>{done.db.mode === 'mysql' ? '内置 SQLite（MySQL 参数已保存，待接入）' : '内置 SQLite'}</b></div>
      </div>
      <button class="btn primary" style="padding:10px 22px" onclick={goLogin}>去登录</button>
    {:else}
      <div class="setup-head">
        <div class="setup-logo" class:has-img={!!logo}>
          {#if logo}<img src={logo} alt="" />{:else}{mark}{/if}
        </div>
        <div>
          <h1>{sysName || '系统安装向导'}</h1>
          <div class="setup-sub">第一次部署，5 步配好就能用</div>
        </div>
      </div>

      <div class="setup-steps">
        {#each STEPS as s, i (s)}
          <div class="sstep" class:on={i === step} class:done={i < step}>
            <i>{i < step ? '✓' : i + 1}</i><span>{s}</span>
          </div>
        {/each}
      </div>

      <div class="setup-body">
        {#if step === 0}
          <p class="setup-lead">下面这些会出现在登录页、侧栏和打印的单据上，装好后也能在「系统设置」里改。</p>
          <div class="setup-grid">
            <div class="field"><label>系统名称</label><input class="input" maxlength="40" placeholder="例如 安驰集中管理系统" bind:value={sysName} /></div>
            <div class="field"><label>副标题（可选）</label><input class="input" maxlength="60" placeholder="例如 报价 · 合同 · 送货单" bind:value={sysSub} /></div>
          </div>
          <div class="setup-logo-row">
            <div class="setup-logo" class:has-img={!!logo}>
              {#if logo}<img src={logo} alt="" />{:else}{mark}{/if}
            </div>
            <div>
              <label class="btn" for="fLogo">选择系统 Logo</label>
              <input type="file" id="fLogo" accept="image/*" hidden onchange={onLogo} />
              {#if logo}<button class="btn" type="button" onclick={() => { logo = ''; }}>去掉 Logo</button>{/if}
              <div class="setup-tip">PNG / JPG 都行，最好方形；不传就用系统名称前两个字当图标。</div>
            </div>
          </div>
        {:else if step === 1}
          <p class="setup-lead">决定所有人怎么登录。这一项之后可以在「系统设置」里改。</p>
          <label class="pick" class:on={authMode === 'open'}>
            <input type="radio" name="fAuth" value="open" checked={authMode === 'open'} onchange={() => { authMode = 'open'; }} />
            <div>
              <b>免密码登录（现在就在用的方式）</b>
              <span>只输用户名就能进，谁都不用记密码。管理员多一道保险：要连续输入几次用户名才放行，普通用户输一次就进。</span>
            </div>
          </label>
          <label class="pick" class:on={authMode === 'password'}>
            <input type="radio" name="fAuth" value="password" checked={authMode === 'password'} onchange={() => { authMode = 'password'; }} />
            <div>
              <b>需要密码登录</b>
              <span>常规账号 + 密码，注册新账号也要设密码。内网多人共用、或者机器放在公共区域时用这个。</span>
            </div>
          </label>
          {#if authMode === 'open'}
            <div class="setup-sub-box">
              <div class="field" style="max-width:260px">
                <label>管理员需要连续登录几次才进得去</label>
                <select class="input" bind:value={adminConfirm}>
                  {#each [1, 2, 3, 4, 5] as n (n)}
                    <option value={n}>{n} 次{n === 1 ? '（和普通用户一样，只要 1 次）' : ''}</option>
                  {/each}
                </select>
              </div>
              <div class="setup-tip">普通用户不受影响，永远输 1 次用户名就进。</div>
            </div>
          {/if}
        {:else if step === 2}
          <p class="setup-lead">这是这台系统的第一个账号，角色固定为管理员，能进用户管理、系统设置和系统日志。</p>
          <div class="setup-grid">
            <div class="field"><label>登录用户名</label><input class="input" maxlength="24" placeholder="例如 admin" autocomplete="off" bind:value={adminUser} /></div>
            <div class="field"><label>显示名称</label><input class="input" maxlength="40" placeholder="例如 系统管理员" bind:value={adminName} /></div>
          </div>
          {#if authMode === 'password'}
            <div class="setup-grid">
              <div class="field"><label>登录密码</label><input class="input" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位" bind:value={adminPwd} /></div>
              <div class="field"><label>再输一遍</label><input class="input" type="password" maxlength="64" autocomplete="new-password" placeholder="两次要一致" bind:value={adminPwd2} /></div>
            </div>
          {:else}
            <div class="setup-tip">当前选的是免密码登录，这里不用设密码；以后想改成密码登录，在「系统设置」里切换时再设。</div>
          {/if}
          <div class="setup-tip">用户名支持中文、字母、数字、下划线、点或短横，2–24 位。</div>
        {:else if step === 3}
          <p class="setup-lead">数据放哪里。默认内置数据库，装完就能用，不用另装任何东西。</p>
          <label class="pick" class:on={dbMode === 'internal'}>
            <input type="radio" name="fDb" value="internal" checked={dbMode === 'internal'} onchange={() => { dbMode = 'internal'; }} />
            <div>
              <b>内置数据库（SQLite，推荐）</b>
              <span>数据就一个文件，跟着程序走，备份直接拷走。{#if dbPath}<br /><i class="mono">{dbPath}</i>{/if}</span>
            </div>
          </label>
          <label class="pick" class:on={dbMode === 'mysql'}>
            <input type="radio" name="fDb" value="mysql" checked={dbMode === 'mysql'} onchange={() => { dbMode = 'mysql'; }} />
            <div>
              <b>外置数据库（MySQL / MariaDB）</b>
              <span>数据放在你自己的数据库服务器上，填地址、端口、库名和账号。</span>
            </div>
          </label>
          {#if dbMode === 'mysql'}
            <div class="setup-sub-box">
              <div class="setup-grid">
                <div class="field"><label>地址</label><input class="input" placeholder="192.168.1.10" bind:value={dbHost} /></div>
                <div class="field"><label>端口</label><input class="input" type="number" min="1" max="65535" placeholder="3306" bind:value={dbPort} /></div>
                <div class="field"><label>库名</label><input class="input" placeholder="crm" bind:value={dbName} /></div>
                <div class="field"><label>账号</label><input class="input" placeholder="root" bind:value={dbUser} /></div>
                <div class="field"><label>密码</label><input class="input" type="password" autocomplete="new-password" bind:value={dbPwd} /></div>
              </div>
              <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
                <button class="btn" type="button" onclick={testDb}>测试端口</button>
                <span class="setup-tip">{dbMsg}</span>
              </div>
              <div class="setup-warn">
                <b>这一步要说明白：</b>本版向导只把 MySQL 的地址、端口和账号保存下来（存到 <i class="mono">data/db.json</i>）并校验端口通不通；数据层现在还写在内置 SQLite 里。
                真正换成 MySQL 读写要做一次底层改造（现有代码全是同步 SQL，MySQL 驱动是异步的），改造完成后改配置就能切过去，数据结构不用重来。
              </div>
            </div>
          {/if}
        {:else}
          <p class="setup-lead">
            这些就是单据上盖章的公司主体（抬头）。<b>安装时会清掉内置的「捷信通 / 悦智乐 / 安驰」，只留你在这里填的。</b>
          </p>
          {#each companies as c, i (i)}
            <div class="co-row">
              <div class="field"><label>公司代码</label><input class="input" maxlength="6" placeholder="AC" bind:value={c.code} /></div>
              <div class="field wide"><label>公司全称</label><input class="input" maxlength="120" placeholder="苏州××电子科技有限公司" bind:value={c.name} /></div>
              <div class="field"><label>简称</label><input class="input" maxlength="40" placeholder="安驰" bind:value={c.short_name} /></div>
              <div class="field"><label>电话</label><input class="input" maxlength="60" placeholder="0512-····" bind:value={c.phone} /></div>
              <div class="field widest"><label>地址</label><input class="input" maxlength="200" placeholder="选填" bind:value={c.addr} /></div>
              {#if companies.length > 1}
                <button
                  class="btn danger ghost"
                  type="button"
                  onclick={() => {
                    companies = companies.filter((_, idx) => idx !== i);
                    if (!companies.length) companies = [{ code: '', name: '', short_name: '', phone: '', addr: '' }];
                  }}
                >删掉</button>
              {/if}
            </div>
          {/each}
          <button
            class="btn"
            type="button"
            onclick={() => { companies = [...companies, { code: '', name: '', short_name: '', phone: '', addr: '' }]; }}
          >＋ 再添一家</button>
          <div class="setup-tip">公司代码是单号前缀（2–6 位大写字母，例如 AC），开单后不建议再改。</div>
        {/if}
      </div>

      <div class="setup-foot">
        <div class="setup-hint">{hintMsg}</div>
        <div class="spacer"></div>
        {#if step > 0}<button class="btn" type="button" onclick={prev}>上一步</button>{/if}
        {#if step < STEPS.length - 1}
          <button class="btn primary" type="button" onclick={next}>下一步</button>
        {:else}
          <button class="btn primary" type="button" disabled={busy} onclick={submit}>{busy ? '正在安装…' : '开始安装'}</button>
        {/if}
      </div>
    {/if}
  </div>
</div>
