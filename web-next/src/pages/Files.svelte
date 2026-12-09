<script lang="ts">
  /* 文件库 · Svelte 5 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');
  const isGuest = $derived(me?.role === 'guest');

  const cat = untrack(() => params.get('cat') || '');
  const kw0 = untrack(() => params.get('q') || '');
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));
  const showOwner = isAdmin && !owner;

  const CATS: [string, string][] = [
    ['', '全部'], ['attachment', '单据附件'], ['contract', '合同扫描件'], ['stamped', '已盖章文件'],
    ['invoice', '发票'], ['receipt', '送货回单'], ['stamp', '电子章'], ['logo', 'Logo'], ['other', '其他'],
  ];

  let kw = $state(kw0);
  let list = $state<any[]>([]);
  let error = $state('');
  let loading = $state(true);
  let busy = $state(false);
  let fileInput: HTMLInputElement | undefined = $state();

  const curCat = $derived(CATS.find((c) => c[0] === cat)?.[1] || '全部');

  function catHref(k: string) {
    const np = new URLSearchParams();
    if (k) np.set('cat', k);
    if (owner) np.set('owner', owner);
    return '#/files' + (np.toString() ? '?' + np.toString() : '');
  }

  async function load() {
    loading = true; error = '';
    try {
      const qs = new URLSearchParams();
      if (cat) qs.set('category', cat);
      if (kw0) qs.set('q', kw0);
      if (owner) qs.set('owner', owner);
      list = await ctx.api('/files' + (qs.toString() ? '?' + qs.toString() : ''));
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  function onOwnerChange(e: Event) {
    const v = (e.currentTarget as HTMLSelectElement).value;
    const np = new URLSearchParams();
    if (cat) np.set('cat', cat);
    if (v) np.set('owner', v);
    ctx.nav('#/files' + (np.toString() ? '?' + np.toString() : ''));
  }

  function search(e: Event) {
    e.preventDefault();
    const np = new URLSearchParams();
    if (cat) np.set('cat', cat);
    if (kw.trim()) np.set('q', kw.trim());
    if (owner) np.set('owner', owner);
    ctx.nav('#/files?' + np.toString());
  }

  function pickFile() {
    fileInput?.click();
  }

  async function onUpload(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const files = Array.from(input.files || []);
    input.value = '';
    if (!files.length) return;
    busy = true;
    const fd = new FormData();
    files.forEach((f) => fd.append('file', f));
    try {
      await ctx.api('/files?category=' + (cat || 'other'), { method: 'POST', body: fd });
      ctx.toast('已上传');
      await load();
    } catch (err: any) {
      ctx.toast(err.message, true);
    } finally {
      busy = false;
    }
  }

  function isImg(f: any) {
    return /^image\//.test(f.mime || '');
  }

  function extLabel(name: string) {
    return ((name.split('.').pop() || 'FILE')).toUpperCase().slice(0, 5);
  }

  async function toStamp(f: any) {
    if (isGuest) { ctx.needLogin('导入到章库'); return; }
    try {
      const s = await ctx.api('/stamps/from-file', { method: 'POST', body: { file_id: Number(f.id) } });
      ctx.toast(`已导入章库：${s && s.name ? s.name : '电子章'}（在「文件盖章」页可见）`);
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function del(f: any) {
    if (!(await ctx.confirmBox('删除这个文件？文件会移入回收站，30 天内可恢复。', '移入回收站'))) return;
    try {
      const r = await ctx.api('/files/' + f.id, { method: 'DELETE' });
      ctx.toast(r && r.stampdocs ? `已移入回收站，同时移出合同盖章 ${r.stampdocs} 条` : '已移入回收站，30 天内可恢复');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function mine(f: any) {
    return isAdmin || Number(f.owner_id) === Number(me?.id);
  }
</script>

<PageHead
  title={owner ? '成员文件库' : '文件库'}
  desc={owner
    ? '合同扫描件、发票、送货回单等；管理员查看指定成员的文件'
    : '合同扫描件、发票、送货回单等；每个账号只看自己的文件，公司 Logo 共用；电子章请到「文件盖章」页管理'}
  raw={!!owner}
>
  {#snippet actions()}
    {#if owner}
      <div class="tiny">正在查看成员文件，上传请切回“全部成员”</div>
    {:else}
      <button class="btn primary" disabled={busy} onclick={pickFile}>+ 上传文件</button>
    {/if}
  {/snippet}
</PageHead>

<input
  bind:this={fileInput}
  type="file"
  multiple
  hidden
  onchange={onUpload}
/>

<div class="card">
  <div class="toolbar">
    {#each CATS as [k, l] (k)}
      <a class="btn sm {k === cat ? 'primary' : ''}" href={catHref(k)}>{l}</a>
    {/each}
    <div class="spacer"></div>
    {#if isAdmin}
      <select class="input" style="width:150px" value={owner} onchange={onOwnerChange}>
        <option value="">全部成员</option>
        {#each ctx.state.owners as o (o.id)}
          <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
        {/each}
      </select>
    {/if}
    <form style="display:flex;gap:8px" onsubmit={search}>
      <div class="search"><input class="input" bind:value={kw} placeholder="文件名" /></div>
      <button class="btn">搜索</button>
    </form>
  </div>
</div>

<div style="margin-top:14px">
  {#if error}
    <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
  {:else if loading && !list.length}
    <div class="card"><div class="empty" style="padding:24px">正在加载文件…</div></div>
  {:else if list.length}
    <div class="file-grid">
      {#each list as f (f.id)}
        <div class="file-card">
          <div class="thumb" role="button" tabindex="0" title="点击预览" onclick={() => ctx.previewFile(f)}>
            {#if isImg(f)}
              <img src={ctx.fileUrl(f.id)} loading="lazy" alt="" />
            {:else}
              <span class="ft">{extLabel(f.name)}</span>
            {/if}
          </div>
          <div class="info">
            <b title={f.name}>{f.name}</b>
            <span>
              {(f.size / 1024).toFixed(0)} KB · {String(f.created_at).slice(0, 10)}
              {#if f.doc_count}· 关联 {f.doc_count}{/if}
              {#if showOwner}· {f.owner_name || f.owner_username || '—'}{/if}
            </span>
          </div>
          <div class="acts">
            <button class="btn sm" onclick={() => ctx.previewFile(f)}>预览</button>
            <a class="btn sm" href={`/api/files/${f.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</a>
            {#if isImg(f) && mine(f)}
              <button class="btn sm" onclick={() => toStamp(f)}>导入到章库</button>
            {/if}
            {#if mine(f)}
              <button class="btn sm danger" onclick={() => del(f)}>删除</button>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="card"><div class="empty"><b>没有文件</b>点右上角上传，或到单据详情里添加附件</div></div>
  {/if}
</div>
