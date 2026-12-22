<script lang="ts">
  /* 个人中心 · shadcn-svelte 版 */
  import { onMount, untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Segmented from '$lib/components/ui/segmented.svelte';
  import Empty from '$lib/components/ui/empty.svelte';

  let { ctx, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  type Skin = { key: string; label: string; desc: string; dot: string };

  let u = $state<any>(untrack(() => ({ ...(ctx.state.user || {}) })));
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
  let pwdNew2 = $state('');

  /* 自定义主题：主色 / 背景色 / 字体族，改完先本地预览，点保存才写进账号 */
  let thBrand = $state('');
  let thBg = $state('');
  let thFace = $state('');
  let savingTheme = $state(false);

  let avaInput: HTMLInputElement | undefined = $state();

  const skins = $derived((ctx.skins || []) as Skin[]);
  const isGuest = $derived(u.role === 'guest');
  const isWarehouse = $derived(u.role === 'warehouse');
  const needPwd = $derived(
    String(((ctx.state.meta && ctx.state.meta.brand) || ctx.state.brand || {}).auth_mode || '') === 'password',
  );
  const companies = $derived((ctx.state as any).companies || []);

  function fmtSize(n: any) {
    const v = Number(n) || 0;
    if (v >= 1024 * 1024 * 1024) return (v / 1024 / 1024 / 1024).toFixed(1) + ' GB';
    if (v >= 1024 * 1024) return (v / 1024 / 1024).toFixed(1) + ' MB';
    if (v >= 1024) return Math.round(v / 1024) + ' KB';
    return v + ' B';
  }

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
          c.width = size;
          c.height = size;
          const g = c.getContext('2d') as CanvasRenderingContext2D;
          g.fillStyle = '#ffffff';
          g.fillRect(0, 0, size, size);
          g.drawImage(img, sx, sy, s, s, 0, 0, size, size);
          c.toBlob(
            (b) => {
              URL.revokeObjectURL(url);
              b ? resolve(b) : reject(new Error('图片处理失败'));
            },
            'image/jpeg',
            0.9,
          );
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('这个文件不是能识别的图片'));
      };
      img.src = url;
    });
  }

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
      cur = u.skin === 'custom' ? 'custom' : skins.some((s) => s.key === (u.skin || 'blue')) ? u.skin || 'blue' : 'blue';
      const t = ctx.themeOf(u);
      thBrand = t.brand;
      thBg = t.bg;
      thFace = t.face;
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

  onMount(() => {
    load();
  });

  const m = $derived((stats && stats.mine) || { quote: {}, contract: {}, delivery: {} }) as any;
  const follow = $derived((stats && stats.follow) || { quote_no_contract: 0, contract_no_delivery: 0 });
  const wh = $derived(stats && stats.warehouse);
  const f = $derived((stats && stats.files) || { count: 0, size: 0, biggest: [] });

  function initial() {
    return String(u.name || u.username || '?').slice(0, 1);
  }

  async function pickAva() {
    avaInput?.click();
  }

  async function onAva(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      ctx.toast('请选择图片文件', true);
      return;
    }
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
    if (pwdNew.length < 4) {
      ctx.toast('新密码至少 4 位', true);
      return;
    }
    if (pwdNew.length > 64) {
      ctx.toast('新密码不要超过 64 位', true);
      return;
    }
    if (pwdNew !== pwdNew2) {
      ctx.toast('两次输入的新密码不一致', true);
      return;
    }
    try {
      await ctx.api('/auth/password', { method: 'PUT', body: { old_password: pwdOld, password: pwdNew } });
      pwdOld = '';
      pwdNew = '';
      pwdNew2 = '';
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
    /* 换回预设皮肤 = 不再用自定义主色 / 背景 / 字体，输入框跟着清空 */
    thBrand = '';
    thBg = '';
    thFace = '';
    if (same) return;
    try {
      await ctx.api('/auth/skin', { method: 'PUT', body: { skin, ui_brand: '', ui_bg: '', ui_face: '' } });
      const s = skins.find((x) => x.key === skin);
      ctx.toast('皮肤已换成' + (s ? s.label : ''));
    } catch (err: any) {
      ctx.toast('皮肤已在本机生效，但没保存到账号：' + err.message, true);
    }
  }

  /* 自定义主题：色板点一下先在本机预览（不写账号），保存才跟账号走 */
  function previewTheme() {
    ctx.applyTheme({ brand: thBrand, bg: thBg, face: thFace }, false);
  }
  async function saveTheme() {
    if (!thBrand && !thBg && !thFace) {
      ctx.toast('先选一个主色、背景色或字体', true);
      return;
    }
    savingTheme = true;
    try {
      const r = await ctx.api('/auth/skin', {
        method: 'PUT',
        body: { skin: 'custom', ui_brand: thBrand, ui_bg: thBg, ui_face: thFace },
      });
      ctx.state.user = { ...(ctx.state.user || {}), ...r };
      u = { ...ctx.state.user };
      cur = 'custom';
      ctx.applyTheme(ctx.themeOf(u));
      ctx.toast('自定义主题已保存到账号');
    } catch (err: any) {
      ctx.toast('预览已生效，但没保存到账号：' + err.message, true);
    } finally {
      savingTheme = false;
    }
  }
  function resetTheme() {
    pickSkin('blue');
  }

  const fieldCls = 'space-y-1.5';
</script>

<div class="ui-v2">
  <PageHead title="个人中心" desc="头像、默认值和界面偏好都是你自己的，别人登录看到的是他们自己的设置" />

  {#if loading && !stats}
    <Card><Empty title="正在加载…" /></Card>
  {:else}
    <div class="grid grid-cols-1 items-start gap-3.5 lg:grid-cols-[300px_minmax(0,1fr)]">
      <!-- 左：头像与身份 -->
      <Card>
        <div class="flex flex-col items-center">
          <button
            type="button"
            class="group relative size-[92px] overflow-hidden rounded-full border border-border bg-primary/10 text-[30px] font-semibold text-primary"
            title={u.avatar ? '点击更换头像' : '点击上传头像'}
            onclick={pickAva}
          >
            {#if u.avatar}
              <img class="size-full object-cover" src={ctx.avatarUrl(u.id, u.avatar)} alt={u.name || u.username || '头像'} />
            {:else}
              {initial()}
            {/if}
            <span class="absolute inset-x-0 bottom-0 bg-[#0b1220]/55 py-1 text-[10.5px] font-normal text-white opacity-0 transition-opacity group-hover:opacity-100">换头像</span>
          </button>
          <input bind:this={avaInput} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onchange={onAva} />
          <p class="mt-2 text-center text-[11px] leading-relaxed text-muted-foreground">点图片换头像 · 支持 JPG / PNG / WebP / GIF，自动裁成 512×512 方图</p>
          {#if u.avatar}
            <Button variant="ghost" size="xs" class="mt-1 text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={delAva}>移除头像</Button>
          {/if}
          {#if busyAva}<p class="mt-1 text-[11.5px] text-muted-foreground">正在上传…</p>{/if}

          <div class="mt-3.5 text-center">
            <div class="text-[15px] font-semibold text-foreground">{u.name || u.username || ''}</div>
            <div class="mt-0.5 text-[12px] text-muted-foreground">{ctx.roleLabel(u.role)}{isGuest ? ' · 临时身份' : ''}</div>
          </div>

          <dl class="mt-3.5 w-full space-y-2 border-t border-border pt-3.5 text-[12.5px]">
            {#each [['用户名', u.username || '—'], ['身份', ctx.roleLabel(u.role)], ['电话', u.phone || '—']] as [k, v] (k)}
              <div class="flex items-center justify-between gap-3">
                <dt class="text-muted-foreground">{k}</dt>
                <dd class="truncate font-medium text-foreground" title={String(v)}>{v}</dd>
              </div>
            {/each}
          </dl>

          <div class="mt-3.5 flex w-full flex-col gap-2">
            <Button variant="outline" size="sm" onclick={openEditMe}>编辑我的资料</Button>
            {#if isGuest}
              <Button href="#/login">注册账号，保存这些数据</Button>
            {:else}
              <Button variant="ghost" size="sm" onclick={() => ctx.logout()}>退出登录</Button>
            {/if}
          </div>

          {#if isGuest}
            <p class="mt-3 rounded-lg bg-warning/10 px-3 py-2 text-[11.5px] leading-relaxed text-foreground/75">
              你现在是游客身份，数据只跟这台浏览器绑定；注册后头像、皮肤和这些设置都会跟账号走。
            </p>
          {/if}
        </div>
      </Card>

      <!-- 右：统计与各项设置 -->
      <div class="grid min-w-0 gap-3.5">
        <Card title="我这个月" desc={`${stats ? stats.month : ''} · 只算我名下的单，已取消的不计入金额`}>
          {#if stats}
            <div class="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {#each [
                ['报价单', `${m.quote.count} 张`, m.quote.amount ? '¥ ' + ctx.fmt(m.quote.amount) : '¥ 0'],
                ['销售合同', `${m.contract.count} 张`, m.contract.amount ? '¥ ' + ctx.fmt(m.contract.amount) : '¥ 0'],
                ['送货单', `${m.delivery.count} 张`, ''],
              ] as [k, v, s] (k)}
                <div class="rounded-lg border border-border bg-muted/40 px-3 py-2.5">
                  <div class="text-[11.5px] text-muted-foreground">{k}</div>
                  <div class="mt-1 text-[19px] font-semibold leading-none tabular-nums text-foreground">{v}</div>
                  {#if s}<div class="mt-1 text-[11.5px] tabular-nums text-muted-foreground">{s}</div>{/if}
                </div>
              {/each}
              <div class="rounded-lg border border-primary/25 bg-primary/6 px-3 py-2.5">
                <div class="text-[11.5px] text-muted-foreground">合同累计</div>
                <div class="mt-1 text-[17px] font-semibold leading-none tabular-nums text-primary">¥ {ctx.fmt(stats.contract_total || 0)}</div>
              </div>
            </div>

            <div class="mt-3 divide-y divide-border/70 text-[12.5px]">
              <div class="flex items-center justify-between py-2">
                <span class="text-muted-foreground">报价还没转合同</span>
                <b class={cn('tabular-nums', follow.quote_no_contract ? 'text-warning' : 'text-foreground')}>{follow.quote_no_contract} 张</b>
              </div>
              <div class="flex items-center justify-between py-2">
                <span class="text-muted-foreground">合同还没送货</span>
                <b class={cn('tabular-nums', follow.contract_no_delivery ? 'text-warning' : 'text-foreground')}>{follow.contract_no_delivery} 张</b>
              </div>
              <div class="flex items-center justify-between py-2">
                <span class="text-muted-foreground">我的客户 / 货品</span>
                <b class="tabular-nums text-foreground">{stats.customers} / {stats.products}</b>
              </div>
              {#if wh}
                <div class="flex items-center justify-between py-2">
                  <span class="text-muted-foreground">仓库待接收 / 处理中</span>
                  <b class={cn('tabular-nums', wh.pending ? 'text-warning' : 'text-foreground')}>{wh.pending} / {wh.received}</b>
                </div>
              {/if}
            </div>
          {:else}
            <Empty title="统计数据读取失败" desc="稍后刷新页面再试" />
          {/if}
        </Card>

        <Card title="开单默认值" desc="新建单据时自动带出，省得每张单都重选一遍">
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class={fieldCls}>
              <Label for="pf-company">默认公司抬头</Label>
              <Select id="pf-company" bind:value={defCompany}>
                <option value="0">不指定（用第一个公司抬头）</option>
                {#each companies as c (c.id)}
                  <option value={String(c.id)}>{c.short_name || c.name}</option>
                {/each}
              </Select>
            </div>
            <div class={fieldCls}>
              <Label for="pf-agent">默认经办人</Label>
              <Input id="pf-agent" maxlength="40" placeholder="如 李楠，送货单经办人自动填这个" bind:value={defAgent} />
            </div>
            <div class={cn(fieldCls, 'sm:col-span-2')}>
              <Label for="pf-addr">常用收货地址</Label>
              <Input id="pf-addr" maxlength="120" placeholder="新建合同时先垫在乙方地址，选了客户档案会自动换成客户自己的" bind:value={defAddr} />
            </div>
          </div>
          <div class="mt-3 flex flex-wrap items-center gap-3">
            <Button size="sm" disabled={savingPrefs} onclick={saveDocPrefs}>{savingPrefs ? '保存中…' : '保存默认值'}</Button>
            <span class="text-[11.5px] text-muted-foreground">条款模板在开单页的条款面板里设默认，新建时自动套用</span>
          </div>
        </Card>

        <Card title="界面偏好" desc="改完立即生效，存在账号里，换电脑也是这套">
          <div class="space-y-3">
            <div class="flex flex-wrap items-center gap-3">
              <span class="w-14 text-[12.5px] text-muted-foreground">字号</span>
              <Segmented
                size="sm"
                value={u.ui_font || 'normal'}
                options={ctx.uiFonts.map((it: any) => ({ value: it.key, label: it.label }))}
                onchange={(v) => pickSeg('font', v, u.ui_font || 'normal')}
              />
            </div>
            <div class="flex flex-wrap items-center gap-3">
              <span class="w-14 text-[12.5px] text-muted-foreground">表格</span>
              <Segmented
                size="sm"
                value={u.ui_density || 'normal'}
                options={ctx.uiDensities.map((it: any) => ({ value: it.key, label: it.label }))}
                onchange={(v) => pickSeg('density', v, u.ui_density || 'normal')}
              />
            </div>
            {#if !isWarehouse}
              <div class="flex flex-wrap items-center gap-3">
                <span class="w-14 text-[12.5px] text-muted-foreground">登录后</span>
                <Select class="w-[220px]" bind:value={landing} onchange={changeLanding}>
                  {#each ctx.uiLandings as l (l.key)}
                    <option value={l.key}>{l.label}</option>
                  {/each}
                </Select>
              </div>
            {/if}
          </div>
        </Card>

        {#if needPwd}
          <Card title="登录密码" desc="改完下次登录就用新密码；还没设过密码的账号原密码留空即可">
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div class={fieldCls}>
                <Label for="pw-old">原密码（没设过可留空）</Label>
                <Input id="pw-old" type="password" maxlength="64" autocomplete="current-password" bind:value={pwdOld} />
              </div>
              <div class={fieldCls}>
                <Label for="pw-new">新密码</Label>
                <Input id="pw-new" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位" bind:value={pwdNew} />
              </div>
              <div class={fieldCls}>
                <Label for="pw-new2">确认新密码</Label>
                <Input id="pw-new2" type="password" maxlength="64" autocomplete="new-password" placeholder="再输一遍新密码" bind:value={pwdNew2} />
              </div>
            </div>
            <Button size="sm" class="mt-3" onclick={savePwd}>保存密码</Button>
          </Card>
        {/if}

        <Card title="我的文件" desc={`${f.count} 个文件 · 共 ${fmtSize(f.size)}`}>
          <div class="space-y-1.5">
            {#each f.biggest || [] as x, i (i)}
              <div class="flex items-center justify-between gap-3 rounded-lg bg-muted/40 px-3 py-2 text-[12.5px]">
                <span class="min-w-0 flex-1 truncate text-foreground" title={x.name}>{x.name}</span>
                <b class="shrink-0 tabular-nums text-muted-foreground">{fmtSize(x.size)}</b>
              </div>
            {:else}
              <div class="rounded-lg bg-muted/40 px-3 py-2 text-[12.5px] text-muted-foreground">还没有上传过文件</div>
            {/each}
          </div>
          <div class="mt-3 flex items-center gap-3">
            <Button variant="outline" size="sm" href="#/files">去文件库</Button>
            <span class="text-[11.5px] text-muted-foreground">删除入口在文件库里</span>
          </div>
        </Card>

        <Card title="皮肤配色" desc="点一下立即换色，已保存到账号，换电脑登录还是这套颜色">
          <div class="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-2.5">
            {#each skins as s (s.key)}
              <button
                type="button"
                class={cn(
                  'relative rounded-lg border px-3 py-2.5 text-left transition-all',
                  s.key === cur
                    ? 'border-primary bg-primary/6 shadow-[0_0_0_1px_var(--primary)]'
                    : 'border-border bg-card hover:border-ring/50 hover:bg-muted/40',
                )}
                onclick={() => pickSkin(s.key)}
              >
                <span class="flex items-center gap-1">
                  <i class="block size-3.5 rounded-[3px]" style="background:{s.dot}"></i>
                  <i class="block size-3.5 rounded-[3px] opacity-60" style="background:{s.dot}"></i>
                  <i class="block size-3.5 rounded-[3px] opacity-30" style="background:{s.dot}"></i>
                </span>
                <b class="mt-1.5 block text-[12.5px] font-medium text-foreground">{s.label}</b>
                <em class="mt-0.5 block text-[11px] not-italic text-muted-foreground">{s.desc}</em>
                {#if s.key === cur}
                  <span class="absolute right-2 top-2 text-[10.5px] font-medium text-primary">已使用</span>
                {/if}
              </button>
            {/each}
          </div>

          <div class="mt-3 rounded-lg border border-dashed border-border px-3 py-3">
            <div class="flex flex-wrap items-center gap-2">
              <b class="text-[12.5px] font-medium text-foreground">自定义</b>
              <span class="text-[11px] text-muted-foreground">主色、背景、字体都能改，改完立即预览，点保存才写进账号</span>
              {#if cur === 'custom'}
                <span class="rounded-full bg-primary/10 px-2 py-0.5 text-[10.5px] font-medium text-primary">生效中</span>
              {/if}
            </div>

            <div class="mt-2.5 flex flex-wrap items-center gap-1.5">
              <span class="text-[11.5px] text-muted-foreground">常用主色</span>
              {#each ['#1e4b8f', '#15694a', '#59309b', '#9d2357', '#b26a00', '#0f766e', '#334155'] as c (c)}
                <button
                  type="button"
                  class={cn('size-5 rounded-full border transition-transform hover:scale-110', thBrand === c ? 'ring-2 ring-offset-1 ring-ring' : 'border-black/10')}
                  style="background:{c}"
                  title={c}
                  aria-label={'主色 ' + c}
                  onclick={() => {
                    thBrand = c;
                    previewTheme();
                  }}
                ></button>
              {/each}
            </div>

            <div class="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div class="space-y-1.5">
                <Label for="th-brand">主色</Label>
                <div class="flex items-center gap-2">
                  <input
                    id="th-brand"
                    type="color"
                    class="h-8 w-12 cursor-pointer rounded-md border border-border bg-card p-0.5"
                    value={thBrand || '#1e4b8f'}
                    oninput={(e) => {
                      thBrand = (e.currentTarget as HTMLInputElement).value;
                      previewTheme();
                    }}
                  />
                  <span class="text-[11.5px] tabular-nums text-muted-foreground">{thBrand || '跟皮肤预设'}</span>
                </div>
              </div>
              <div class="space-y-1.5">
                <Label for="th-bg">界面背景</Label>
                <div class="flex items-center gap-2">
                  <input
                    id="th-bg"
                    type="color"
                    class="h-8 w-12 cursor-pointer rounded-md border border-border bg-card p-0.5"
                    value={thBg || '#f4f6fa'}
                    oninput={(e) => {
                      thBg = (e.currentTarget as HTMLInputElement).value;
                      previewTheme();
                    }}
                  />
                  <button
                    type="button"
                    class="text-[11.5px] text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                    onclick={() => {
                      thBg = '';
                      previewTheme();
                    }}>跟着主色走</button
                  >
                </div>
              </div>
              <div class="space-y-1.5">
                <Label for="th-face">字体</Label>
                <Select
                  id="th-face"
                  class="w-full"
                  value={thFace}
                  onchange={(e: Event) => {
                    thFace = (e.currentTarget as HTMLSelectElement).value;
                    previewTheme();
                  }}
                >
                  {#each ctx.themeFaces as face (face.key)}<option value={face.key}>{face.label}</option>{/each}
                </Select>
              </div>
            </div>

            <div class="mt-2.5 flex flex-wrap items-center gap-2">
              <Button size="sm" disabled={savingTheme} onclick={saveTheme}>{savingTheme ? '保存中…' : '保存主题'}</Button>
              <Button variant="ghost" size="sm" onclick={resetTheme}>恢复默认蓝</Button>
              <span class="text-[11px] text-muted-foreground">背景只换界面底色和天光，单据纸面、打印、导出 PDF 一律不受影响</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  {/if}

  {#if editingMe}
    <Dialog title="编辑我的资料" onclose={() => (editingMe = false)}>
      <div class="space-y-3">
        <div class={fieldCls}>
          <Label for="me-name">显示名称</Label>
          <Input id="me-name" maxlength="40" placeholder="留空就显示用户名" bind:value={meName} />
        </div>
        <div class={fieldCls}>
          <Label for="me-phone">电话</Label>
          <Input id="me-phone" maxlength="60" placeholder="方便同事联系，也是开单默认联系电话" bind:value={mePhone} />
        </div>
        <p class="text-[11.5px] text-muted-foreground">用户名（{u.username || ''}）是登录标识，不能在这里改。</p>
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (editingMe = false)}>取消</Button>
        <Button disabled={savingMe} onclick={saveMe}>{savingMe ? '保存中…' : '保存'}</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
