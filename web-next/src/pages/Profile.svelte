<script lang="ts">
  /* 个人中心 · Svelte 5 */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  type Skin = { key: string; label: string; desc: string; dot: string };

  let u = $state<any>({ ...(ctx.state.user || {}) });
  let stats = $state<any>(null);
  let loading = $state(true);
  let busyAva = $state(false);
  let editingMe = $state(false);
  let meName = $state('');
  let mePhone = $state('');
  let savingMe = $state(false);
  let cur = $state('blue');

  let defCompany = $state('0');
  let defAgent = $state('');
  let defAddr = $state('');
  let savingPrefs = $state(false);

  let landing = $state('');
  let pwdOld = $state('');
  let pwdNew = $state('');

  let avaInput: HTMLInputElement | undefined = $state();

  const skins = $derived((ctx.skins || []) as Skin[]);
  const isGuest = $derived(u.role === 'guest');
  const isWarehouse = $derived(u.role === 'warehouse');
  const needPwd = $derived(
    String(((ctx.state.meta && ctx.state.meta.brand) || ctx.state.brand || {}).auth_mode || '') === 'password'
  );
  const companies = $derived((ctx.state as any).companies || []);

  function fmtSize(n: any) {
    const v = Number(n) || 0;
    if (v >= 1024 * 1024 * 1024) return (v / 1024 / 1024 / 1024).toFixed(1) + ' GB';
    if (v >= 1024 * 1024) return (v / 1024 / 1024).toFixed(1) + ' MB';
    if (v >= 1024) return Math.round(v / 1024) + ' KB';
    return v + ' B';
  }

  /* 把用户选的图居中裁成 512×512 JPEG，手机直出的大图也能一次传上去 */
  function squareBlob(file: File, size = 512): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        try {
          const s = Math.min(img.naturalWidth, img.naturalHeight);
          const sx = (img.naturalWidth - s) / 2;
          const sy = (img.naturalHeight - s) / 2;
          const c = document.createElement('canvas');
          c.width = size; c.height = size;
          const g = c.getContext('2d') as CanvasRenderingContext2D;
          g.fillStyle = '#ffffff';
          g.fillRect(0, 0, size, size);
          g.drawImage(img, sx, sy, s, s, 0, 0, size, size);
          c.toBlob((b) => { URL.revokeObjectURL(url); b ? resolve(b) : reject(new Error('图片处理失败')); }, 'image/jpeg', 0.9);
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('这个文件不是能识别的图片')); };
      img.src = url;
    });
  }

  /* 把 state.user 里的默认值整体带上，避免只改一项把别的清空 */
  async function savePrefs(patch: Record<string, any>) {
    const cur0 = ctx.state.user || {};
    const body = {
      def_company: cur0.def_company || 0,
      def_addr: cur0.def_addr || '',
      def_agent: cur0.def_agent || '',
      ui_font: cur0.ui_font || 'normal',
      ui_density: cur0.ui_density || 'normal',
      ui_landing: cur0.ui_landing || '',
      ...patch,
    };
    const r = await ctx.api('/auth/prefs', { method: 'PUT', body });
    ctx.state.user = { ...cur0, ...r };
    u = { ...ctx.state.user };
    ctx.applyUi(r);
    return ctx.state.user;
  }

  async function load() {
    loading = true;
    try {
      u = { ...(ctx.state.user || {}) };
      cur = skins.some((s) => s.key === (u.skin || 'blue')) ? (u.skin || 'blue') : 'blue';
      defCompany = String(u.def_company || 0);
      defAgent = String(u.def_agent || '');
      defAddr = String(u.def_addr || '');
      landing = String(u.ui_landing || '');
      stats = await ctx.api('/me/stats').catch(() => null);
    } finally {
      loading = false;
      onReady?.();
    }
  }

  onMount(() => { load(); });

  const m = $derived((stats && stats.mine) || { quote: {}, contract: {}, delivery: {} });
  const follow = $derived((stats && stats.follow) || { quote_no_contract: 0, contract_no_delivery: 0 });
  const wh = $derived(stats && stats.warehouse);
  const f = $derived((stats && stats.files) || { count: 0, size: 0, biggest: [] });

  function initial() { return String(u.name || u.username || '?').slice(0, 1); }

  async function pickAva() {
    avaInput?.click();
  }

  async function onAva(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    if (!/^image\//.test(file.type)) { ctx.toast('请选择图片文件', true); return; }
    busyAva = true;
    try {
      const blob = await squareBlob(file);
      const fd = new FormData();
      fd.append('file', blob, 'avatar.jpg');
      const r = await ctx.api('/auth/avatar', { method: 'POST', body: fd });
      if (ctx.state.user) ctx.state.user.avatar = r.avatar || '';
      ctx.refreshUserBox();
      ctx.toast('头像已更新');
      await load();
    } catch (err: any) {
      ctx.toast('头像没传上去：' + err.message, true);
    } finally {
      busyAva = false;
    }
  }

  async function delAva() {
    try {
      await ctx.api('/auth/avatar', { method: 'DELETE' });
      if (ctx.state.user) ctx.state.user.avatar = '';
      ctx.refreshUserBox();
      ctx.toast('已恢复默认头像');
      await load();
    } catch (err: any) {
      ctx.toast('移除失败：' + err.message, true);
    }
  }

  function openEditMe() {
    meName = String(u.name || '');
    mePhone = String(u.phone || '');
    editingMe = true;
  }

  async function saveMe() {
    savingMe = true;
    try {
      const r = await ctx.api('/auth/profile', { method: 'PUT', body: { name: meName.trim(), phone: mePhone.trim() } });
      ctx.state.user = { ...ctx.state.user, ...r };
      ctx.refreshUserBox();
      editingMe = false;
      ctx.toast('资料已保存');
      await load();
    } catch (err: any) {
      ctx.toast('保存失败：' + err.message, true);
    } finally {
      savingMe = false;
    }
  }

  async function saveDocPrefs() {
    savingPrefs = true;
    try {
      await savePrefs({
        def_company: Number(defCompany) || 0,
        def_agent: defAgent.trim(),
        def_addr: defAddr.trim(),
      });
      ctx.toast('开单默认值已保存，下次新建单据就会带出');
    } catch (err: any) {
      ctx.toast('保存失败：' + err.message, true);
    } finally {
      savingPrefs = false;
    }
  }

  async function pickSeg(group: string, val: string, prev: string) {
    if (val === prev) return;
    try {
      await savePrefs(group === 'font' ? { ui_font: val } : { ui_density: val });
      ctx.toast('已保存，下次登录也按这个来');
    } catch (err: any) {
      ctx.toast('没保存上：' + err.message, true);
      ctx.applyUi(ctx.state.user || {});
      u = { ...(ctx.state.user || {}) };
    }
  }

  async function changeLanding(e: Event) {
    const v = (e.currentTarget as HTMLSelectElement).value;
    try {
      await savePrefs({ ui_landing: v });
      const label = (ctx.uiLandings as any[]).find((l: any) => l.key === v);
      ctx.toast('登录后默认打开：' + (label ? label.label : ''));
    } catch (err: any) {
      ctx.toast('没保存上：' + err.message, true);
    }
  }

  async function savePwd() {
    if (pwdNew.length < 4) { ctx.toast('新密码至少 4 位', true); return; }
    try {
      await ctx.api('/auth/password', { method: 'PUT', body: { old_password: pwdOld, password: pwdNew } });
      pwdOld = ''; pwdNew = '';
      ctx.toast('密码已更新，下次登录用新密码');
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  async function pickSkin(skin: string) {
    const same = skin === cur;
    ctx.applySkin(skin);
    if (ctx.state.user) ctx.state.user.skin = skin;
    u = { ...(ctx.state.user || {}) };
    cur = skin;
    if (same) return;
    try {
      await ctx.api('/auth/skin', { method: 'PUT', body: { skin } });
      const s = skins.find((x) => x.key === skin);
      ctx.toast('皮肤已换成' + (s ? s.label : ''));
    } catch (err: any) {
      ctx.toast('皮肤已在本机生效，但没保存到账号：' + err.message, true);
    }
  }
</script>

<PageHead title="个人中心" desc="头像、默认值和界面偏好都是你自己的，别人登录看到的是他们自己的设置" />

{#if loading && !stats}
  <div class="card"><div class="empty" style="padding:24px">正在加载…</div></div>
{:else}
  <div class="profile-grid">
    <div class="card profile-card">
      <button type="button" class="profile-ava" class:has-img={!!u.avatar} title={u.avatar ? '点击更换头像' : '点击上传头像'} onclick={pickAva}>
        {#if u.avatar}
          <img src={ctx.avatarUrl(u.id, u.avatar)} alt={u.name || u.username || '头像'} />
        {:else}
          {initial()}
        {/if}
        <span class="ava-mask">换头像</span>
      </button>
      <input
        bind:this={avaInput}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        hidden
        onchange={onAva}
      />
      <div class="ava-hint">点图片换头像 · 支持 JPG / PNG / WebP / GIF，自动裁成 512×512 方图</div>
      {#if u.avatar}
        <button type="button" class="ava-del" onclick={delAva}>移除头像</button>
      {/if}
      {#if busyAva}<div class="tiny" style="margin-top:6px">正在上传…</div>{/if}

      <div class="profile-who">
        <b>{u.name || u.username || ''}</b>
        <span>{ctx.roleLabel(u.role)}{isGuest ? ' · 临时身份' : ''}</span>
      </div>
      <div class="profile-kv">
        <div><span>用户名</span><b>{u.username || '—'}</b></div>
        <div><span>身份</span><b>{ctx.roleLabel(u.role)}</b></div>
        <div><span>电话</span><b>{u.phone || '—'}</b></div>
      </div>
      <div class="profile-acts">
        <button type="button" class="btn sm" onclick={openEditMe}>编辑我的资料</button>
        {#if isGuest}
          <a class="btn primary" href="#/login">注册账号，保存这些数据</a>
        {:else}
          <button type="button" class="btn sm" onclick={() => ctx.logout()}>退出登录</button>
        {/if}
      </div>
      {#if isGuest}
        <div class="profile-tip">你现在是游客身份，数据只跟这台浏览器绑定；注册后头像、皮肤和这些设置都会跟账号走。</div>
      {/if}
    </div>

    <div class="me-right">
      <div class="card me-wide">
        <h3>我这个月</h3>
        <div class="card-sub">{stats ? stats.month : ''} · 只算我名下的单，已取消的不计入金额</div>
        {#if stats}
          <div class="me-kpis">
            <div class="me-kpi"><span>报价单</span><b>{m.quote.count}<i>张</i></b><em>{m.quote.amount ? '¥ ' + ctx.fmt(m.quote.amount) : '¥ 0'}</em></div>
            <div class="me-kpi"><span>销售合同</span><b>{m.contract.count}<i>张</i></b><em>{m.contract.amount ? '¥ ' + ctx.fmt(m.contract.amount) : '¥ 0'}</em></div>
            <div class="me-kpi"><span>送货单</span><b>{m.delivery.count}<i>张</i></b><em></em></div>
            <div class="me-kpi"><span>合同累计</span><b class="big">¥ {ctx.fmt(stats.contract_total || 0)}</b></div>
          </div>
          <div class="me-rows">
            <div><span>报价还没转合同</span><b class:warn={!!follow.quote_no_contract}>{follow.quote_no_contract} 张</b></div>
            <div><span>合同还没送货</span><b class:warn={!!follow.contract_no_delivery}>{follow.contract_no_delivery} 张</b></div>
            <div><span>我的客户 / 货品</span><b>{stats.customers} / {stats.products}</b></div>
            {#if wh}
              <div><span>仓库待接收 / 处理中</span><b class:warn={!!wh.pending}>{wh.pending} / {wh.received}</b></div>
            {/if}
          </div>
        {:else}
          <div class="empty"><b>统计数据读取失败</b>稍后刷新页面再试</div>
        {/if}
      </div>

      <div class="card me-wide">
        <h3>开单默认值</h3>
        <div class="card-sub">新建单据时自动带出，省得每张单都重选一遍</div>
        <div class="grid2">
          <div class="field">
            <label>默认公司抬头</label>
            <select class="input" bind:value={defCompany}>
              <option value="0">不指定（用第一个公司抬头）</option>
              {#each companies as c (c.id)}
                <option value={String(c.id)}>{c.short_name || c.name}</option>
              {/each}
            </select>
          </div>
          <div class="field">
            <label>默认经办人</label>
            <input class="input" maxlength="40" placeholder="如 李楠，送货单经办人自动填这个" bind:value={defAgent} />
          </div>
          <div class="field span2">
            <label>常用收货地址</label>
            <input class="input" maxlength="120" placeholder="新建合同时先垫在乙方地址，选了客户档案会自动换成客户自己的" bind:value={defAddr} />
          </div>
        </div>
        <div class="me-actions">
          <button class="btn primary sm" disabled={savingPrefs} onclick={saveDocPrefs}>保存默认值</button>
          <span class="tiny">条款模板在开单页的条款面板里设默认，新建时自动套用</span>
        </div>
      </div>

      <div class="card">
        <h3>界面偏好</h3>
        <div class="card-sub">改完立即生效，存在账号里，换电脑也是这套</div>
        <div class="ds-row">
          <span>字号</span>
          <div class="seg">
            {#each ctx.uiFonts as it (it.key)}
              <button
                type="button"
                class="seg-btn"
                class:on={it.key === (u.ui_font || 'normal')}
                title={it.desc}
                onclick={() => pickSeg('font', it.key, u.ui_font || 'normal')}
              >{it.label}</button>
            {/each}
          </div>
        </div>
        <div class="ds-row">
          <span>表格</span>
          <div class="seg">
            {#each ctx.uiDensities as it (it.key)}
              <button
                type="button"
                class="seg-btn"
                class:on={it.key === (u.ui_density || 'normal')}
                title={it.desc}
                onclick={() => pickSeg('density', it.key, u.ui_density || 'normal')}
              >{it.label}</button>
            {/each}
          </div>
        </div>
        {#if !isWarehouse}
          <div class="ds-row">
            <span>登录后</span>
            <select class="input ds-select" bind:value={landing} onchange={changeLanding}>
              {#each ctx.uiLandings as l (l.key)}
                <option value={l.key}>{l.label}</option>
              {/each}
            </select>
          </div>
        {/if}
      </div>

      {#if needPwd}
        <div class="card">
          <h3>登录密码</h3>
          <div class="card-sub">改完下次登录就用新密码</div>
          <div class="field"><label>原密码</label><input class="input" type="password" autocomplete="current-password" bind:value={pwdOld} /></div>
          <div class="field"><label>新密码</label><input class="input" type="password" autocomplete="new-password" placeholder="至少 4 位" bind:value={pwdNew} /></div>
          <button class="btn sm primary" onclick={savePwd}>保存密码</button>
        </div>
      {/if}

      <div class="card">
        <h3>我的文件</h3>
        <div class="card-sub">{f.count} 个文件 · 共 {fmtSize(f.size)}</div>
        <div class="me-files">
          {#each f.biggest || [] as x, i (i)}
            <div class="me-file"><span class="nm" title={x.name}>{x.name}</span><b>{fmtSize(x.size)}</b></div>
          {:else}
            <div class="me-file empty-line">还没有上传过文件</div>
          {/each}
        </div>
        <div class="me-actions"><a class="btn sm" href="#/files">去文件库</a><span class="tiny">删除入口在文件库里</span></div>
      </div>

      <div class="card me-wide">
        <h3>皮肤配色</h3>
        <div class="card-sub">点一下立即换色，已保存到账号，换电脑登录还是这套颜色</div>
        <div class="skin-grid">
          {#each skins as s (s.key)}
            <button
              type="button"
              class="skin-card"
              class:on={s.key === cur}
              style="--dot:{s.dot}"
              onclick={() => pickSkin(s.key)}
            >
              <span class="skin-swatch"><i></i><i></i><i></i></span>
              <b>{s.label}</b>
              <em>{s.desc}</em>
              <span class="skin-check">已使用</span>
            </button>
          {/each}
        </div>
      </div>
    </div>
  </div>
{/if}

{#if editingMe}
  <Modal title="编辑我的资料" onclose={() => { editingMe = false; }}>
    <div class="field">
      <label>显示名称</label>
      <input class="input" maxlength="40" placeholder="留空就显示用户名" bind:value={meName} />
    </div>
    <div class="field" style="margin-top:10px">
      <label>电话</label>
      <input class="input" maxlength="60" placeholder="方便同事联系，也是开单默认联系电话" bind:value={mePhone} />
    </div>
    <div class="tiny" style="margin-top:10px">用户名（{u.username || ''}）是登录标识，不能在这里改。</div>
    {#snippet footer()}
      <button class="btn" onclick={() => { editingMe = false; }}>取消</button>
      <button class="btn primary" disabled={savingMe} onclick={saveMe}>保存</button>
    {/snippet}
  </Modal>
{/if}
