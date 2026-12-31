<script lang="ts">
  /* 文件库 · shadcn-svelte 版 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import Check from '$lib/components/ui/check.svelte';
  import BulkBar from '$lib/components/ui/bulkbar.svelte';
  import OpsResult from '$lib/components/ui/ops-result.svelte';
  import { ICON } from '$icons';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');
  const isGuest = $derived(me?.role === 'guest');

  const cat = untrack(() => params.get('cat') || '');
  const kw0 = untrack(() => params.get('q') || '');
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));
  const page0 = untrack(() => Math.max(1, Number(params.get('page') || 1) || 1));
  const showOwner = $derived(isAdmin && !owner);

  const CATS: [string, string][] = [
    ['', '全部'], ['attachment', '单据附件'], ['contract', '合同扫描件'], ['stamped', '已盖章文件'],
    ['invoice', '发票'], ['receipt', '送货回单'], ['stamp', '电子章'], ['logo', 'Logo'], ['other', '其他'],
  ];

  let kw = $state(kw0);
  let list = $state<any[]>([]);
  let total = $state(0);
  let pages = $state(1);
  let error = $state('');
  let loading = $state(true);
  let busy = $state(false);
  let fileInput: HTMLInputElement | undefined = $state();
  /* 批量操作结果：失败项目逐条留着，直到用户点关闭 */
  let opResult = $state<{ title: string; done: number; total: number; unit: string; failed: any[] } | null>(null);

  /* 排列方式：图标（缩略图卡片，默认）/ 列表（一行一个，信息更密），记在本机 */
  const VIEW_KEY = 'crm_files_view';
  let view = $state<'grid' | 'list'>(readView());

  function readView(): 'grid' | 'list' {
    try {
      return localStorage.getItem(VIEW_KEY) === 'list' ? 'list' : 'grid';
    } catch {
      return 'grid';
    }
  }

  function setView(v: 'grid' | 'list') {
    view = v;
    try { localStorage.setItem(VIEW_KEY, v); } catch { /* 存不了就只在本页生效 */ }
  }

  function catHref(k: string) {
    const np = new URLSearchParams();
    if (k) np.set('cat', k);
    if (owner) np.set('owner', owner);
    return '#/files' + (np.toString() ? '?' + np.toString() : '');
  }

  async function load() {
    loading = true;
    error = '';
    try {
      const qs = new URLSearchParams();
      if (cat) qs.set('category', cat);
      if (kw0) qs.set('q', kw0);
      if (owner) qs.set('owner', owner);
      qs.set('page', String(page0));
      qs.set('page_size', '50');
      const res: any = await ctx.api('/files?' + qs.toString());
      /* 后端带 page 时返回 { items, total, page, pages }，老调用仍可能给数组 */
      list = Array.isArray(res) ? res : res?.items || [];
      total = Array.isArray(res) ? list.length : Number(res?.total || 0);
      pages = Array.isArray(res) ? 1 : Number(res?.pages || 1);
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      /* 列表变了（切分类、搜索、删完刷新）后，把已经不在列表里的选中项去掉 */
      sel = sel.filter((id) => list.some((f: any) => Number(f.id) === id));
      onReady?.();
    }
  }

  $effect(() => {
    load();
  });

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

  function pageHref(n: number) {
    const np = new URLSearchParams();
    if (cat) np.set('cat', cat);
    if (kw0) np.set('q', kw0);
    if (owner) np.set('owner', owner);
    np.set('page', String(n));
    return '#/files?' + np.toString();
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
    if (isGuest) {
      ctx.needLogin('导入到章库');
      return;
    }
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

  /* ---------- 重命名：上传人自己的文件 / 管理员所有文件 ---------- */
  let renameFile = $state<any>(null);
  let renameName = $state('');
  let renameBusy = $state(false);

  function askRename(f: any) {
    if (!mine(f)) return;
    renameFile = f;
    renameName = f.name || '';
  }

  async function doRename() {
    if (!renameFile || renameBusy) return;
    const name = String(renameName || '').trim();
    if (!name) {
      ctx.toast('文件名不能为空', true);
      return;
    }
    if (name === renameFile.name) {
      renameFile = null;
      return;
    }
    renameBusy = true;
    try {
      const r: any = await ctx.api('/files/' + renameFile.id, { method: 'PUT', body: { name } });
      const finalName = r && r.name ? r.name : name;
      renameFile = null;
      ctx.toast(finalName !== name ? `已重命名为「${finalName}」` : '已重命名');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      renameBusy = false;
    }
  }

  function mine(f: any) {
    return isAdmin || Number(f.owner_id) === Number(me?.id);
  }

  /* ---------- 多选 ---------- */
  let sel = $state<number[]>([]);
  const selSet = $derived(new Set(sel));
  /* 只有自己能删的文件才给勾选，避免选了半天一半删不掉 */
  const deletable = $derived(list.filter((f) => mine(f)).map((f) => Number(f.id)));

  function toggle(id: number) {
    sel = sel.includes(id) ? sel.filter((x) => x !== id) : sel.concat(id);
  }

  function selectAll() {
    sel = deletable.slice();
  }

  function clearSel() {
    sel = [];
  }

  async function bulkDel() {
    if (!sel.length) return;
    if (!(await ctx.confirmBox(`把选中的 ${sel.length} 个文件移入回收站？30 天内可恢复。`, '批量删除'))) return;
    busy = true;
    opResult = null;
    try {
      const r: any = await ctx.api('/files/batch-delete', { method: 'POST', body: { ids: sel } });
      const failed = (r && r.failed) || [];
      if (failed.length) {
        opResult = { title: '批量删除', done: Number(r.done) || 0, total: Number(r.total) || sel.length, unit: '个', failed };
      } else {
        ctx.toast(`已把 ${r.done} 个文件移入回收站，30 天内可恢复`);
      }
      sel = [];
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      busy = false;
    }
  }
</script>

<div class="ui-v2">
  <PageHead
    title={owner ? '成员文件库' : '文件库'}
    desc={owner
      ? '合同扫描件、发票、送货回单等；管理员查看指定成员的文件'
      : '合同扫描件、发票、送货回单等；每个账号只看自己的文件，公司 Logo 共用；电子章请到「文件盖章」页管理'}
  >
    {#if owner}
      <span class="text-[12px] text-muted-foreground">正在查看成员文件，上传请切回“全部成员”</span>
    {:else}
      <Button disabled={busy} onclick={pickFile}>{busy ? '上传中…' : '+ 上传文件'}</Button>
    {/if}
  </PageHead>

  <input bind:this={fileInput} type="file" multiple hidden onchange={onUpload} />

  <Card>
    <div class="flex flex-wrap items-center gap-2">
      {#each CATS as [k, l] (k)}
        <a
          class={cn(
            'inline-flex h-7 items-center rounded-full border px-3 text-[12px] transition-colors',
            k === cat
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-foreground/70 hover:bg-muted hover:text-foreground',
          )}
          href={catHref(k)}
        >{l}</a>
      {/each}
      <div class="ml-auto flex flex-wrap items-center gap-2">
        <div class="inline-flex items-center gap-0.5 rounded-[9px] border border-border bg-secondary/70 p-[3px]" role="group" aria-label="排列方式">
          <button
            type="button"
            class={cn(
              'grid size-6 place-items-center rounded-[7px] text-muted-foreground transition-colors hover:text-foreground',
              view === 'grid' && 'bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.1)]',
            )}
            title="图标"
            aria-label="图标排列"
            aria-pressed={view === 'grid'}
            onclick={() => setView('grid')}
          >{@html ICON('appstore', 14)}</button>
          <button
            type="button"
            class={cn(
              'grid size-6 place-items-center rounded-[7px] text-muted-foreground transition-colors hover:text-foreground',
              view === 'list' && 'bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.1)]',
            )}
            title="列表"
            aria-label="列表排列"
            aria-pressed={view === 'list'}
            onclick={() => setView('list')}
          >{@html ICON('unordered-list', 14)}</button>
        </div>
        {#if isAdmin}
          <Select class="w-[158px]" value={owner} onchange={onOwnerChange}>
            <option value="">全部成员</option>
            {#each ctx.state.owners as o (o.id)}
              <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
            {/each}
          </Select>
        {/if}
        <form class="flex items-center gap-2" onsubmit={search}>
          <div class="relative w-[200px]">
            <svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
            <Input class="pl-8" bind:value={kw} placeholder="文件名 / 单据号 / 客户" />
          </div>
          <Button type="submit" size="sm" variant="outline">搜索</Button>
        </form>
      </div>
    </div>
  </Card>

  <div class="mt-3.5">
    {#if opResult}
      <div class="mb-3">
        <OpsResult
          title={opResult.title}
          done={opResult.done}
          total={opResult.total}
          unit={opResult.unit}
          failed={opResult.failed}
          onclose={() => (opResult = null)}
        />
      </div>
    {/if}
    {#if sel.length}
      <div class="mb-3">
        <BulkBar count={sel.length} total={deletable.length} unit="个" onall={selectAll} onclear={clearSel}>
          <Button variant="destructive" size="xs" disabled={busy} onclick={bulkDel}>批量删除</Button>
        </BulkBar>
      </div>
    {/if}
    {#if error}
      <Card><Empty title="加载失败" desc={error} icon /></Card>
    {:else if loading && !list.length}
      <Card><Empty title="正在加载文件…" /></Card>
    {:else if !list.length}
      <Card><Empty title="没有文件" desc="点右上角上传，或到单据详情里添加附件" icon /></Card>
    {:else if view === 'list'}
      <div class="overflow-hidden rounded-xl border border-border bg-card">
        {#each list as f, i (f.id)}
          <div class={cn(
            'flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2.5 transition-colors hover:bg-muted/40',
            i ? 'border-t border-border' : '',
            selSet.has(Number(f.id)) && 'bg-primary/[.04]',
          )}>
            <div class="flex shrink-0 items-center gap-2">
              {#if mine(f)}
                <Check
                  checked={selSet.has(Number(f.id))}
                  label={'选择 ' + f.name}
                  onchange={() => toggle(Number(f.id))}
                />
              {/if}
              <button
                type="button"
                class="grid size-9 shrink-0 place-items-center overflow-hidden rounded-md border border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:10px_10px]"
                title="点击预览"
                onclick={() => ctx.previewFile(f)}
              >
                {#if isImg(f)}
                  <img class="max-h-[34px] max-w-[34px] object-contain p-0.5" src={ctx.fileUrl(f.id)} loading="lazy" alt="" />
                {:else}
                  <span class="text-[9px] font-semibold tracking-wide text-muted-foreground">{extLabel(f.name)}</span>
                {/if}
              </button>
            </div>
            <div class="min-w-0 flex-1">
              <div class="truncate text-[12.5px] font-medium text-foreground" title={f.name}>{f.name}</div>
              <div class="mt-0.5 truncate text-[11.5px] tabular-nums text-muted-foreground">
                {(f.size / 1024).toFixed(0)} KB · {String(f.created_at).slice(0, 10)}
                {#if showOwner}<span class="hidden sm:inline"> · {f.owner_name || f.owner_username || '—'}</span>{/if}
              </div>
              {#if f.docs?.length}
                <div class="mt-1 flex flex-wrap items-center gap-1">
                  <span class="text-[11px] text-muted-foreground">关联单据</span>
                  {#each f.docs as d (d.id)}
                    <a
                      href={`#/doc?id=${d.id}`}
                      class="inline-flex max-w-[190px] items-center truncate rounded-[5px] border border-primary/20 bg-primary/[.06] px-1.5 py-0.5 font-mono text-[11px] text-primary hover:bg-primary/10"
                      title={`${ctx.typeLabel(d.type)} · ${ctx.statusLabel(d.type, d.status)}${d.customer_name ? ' · ' + d.customer_name : ''}`}
                    >{d.doc_no}</a>
                  {/each}
                </div>
              {/if}
            </div>
            <div class="flex shrink-0 items-center gap-1 max-sm:w-full max-sm:justify-end">
              <Button variant="outline" size="xs" onclick={() => ctx.previewFile(f)}>预览</Button>
              <Button variant="outline" size="xs" href={`/api/files/${f.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</Button>
              {#if isImg(f) && mine(f)}
                <span class="hidden md:contents">
                  <Button variant="ghost" size="xs" onclick={() => toStamp(f)}>导入章库</Button>
                </span>
              {/if}
              {#if mine(f)}
                <Button variant="ghost" size="xs" onclick={() => askRename(f)}>重命名</Button>
                <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => del(f)}>删除</Button>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    {:else}
      <div class="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-3.5">
        {#each list as f (f.id)}
          <div class={cn(
            'group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,.04)] transition-shadow hover:shadow-[0_6px_18px_-8px_rgba(15,23,42,.22)]',
            selSet.has(Number(f.id)) && 'border-primary ring-2 ring-primary/25',
          )}>
            {#if mine(f)}
              <div class="absolute left-2 top-2 z-10">
                <Check
                  checked={selSet.has(Number(f.id))}
                  label={'选择 ' + f.name}
                  class="shadow-[0_1px_3px_rgba(16,24,40,.2)]"
                  onchange={() => toggle(Number(f.id))}
                />
              </div>
            {/if}
            <div
              class="relative grid h-[132px] cursor-pointer place-items-center overflow-hidden border-b border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:14px_14px]"
              role="button"
              tabindex="0"
              title="点击预览"
              onclick={() => ctx.previewFile(f)}
              onkeydown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  ctx.previewFile(f);
                }
              }}
            >
              {#if isImg(f)}
                <img class="max-h-[116px] max-w-full object-contain p-2" src={ctx.fileUrl(f.id)} loading="lazy" alt="" />
              {:else}
                <span class="rounded-md bg-card px-2.5 py-1 text-[12px] font-semibold tracking-wide text-muted-foreground shadow-sm">{extLabel(f.name)}</span>
              {/if}
            </div>
            <div class="min-w-0 px-3 pt-2.5">
              <div class="truncate text-[12.5px] font-medium text-foreground" title={f.name}>{f.name}</div>
              <div class="mt-1 truncate text-[11.5px] tabular-nums text-muted-foreground">
                {(f.size / 1024).toFixed(0)} KB · {String(f.created_at).slice(0, 10)}
                {#if showOwner} · {f.owner_name || f.owner_username || '—'}{/if}
              </div>
              {#if f.docs?.length}
                <div class="mt-1.5 flex flex-wrap items-center gap-1">
                  {#each f.docs.slice(0, 2) as d (d.id)}
                    <a
                      href={`#/doc?id=${d.id}`}
                      class="inline-flex max-w-[130px] items-center truncate rounded-[5px] border border-primary/20 bg-primary/[.06] px-1.5 py-0.5 font-mono text-[10.5px] text-primary hover:bg-primary/10"
                      title={`${ctx.typeLabel(d.type)} · ${ctx.statusLabel(d.type, d.status)}${d.customer_name ? ' · ' + d.customer_name : ''}`}
                    >{d.doc_no}</a>
                  {/each}
                  {#if f.docs.length > 2}
                    <span class="text-[10.5px] text-muted-foreground" title={f.docs.slice(2).map((d: any) => d.doc_no).join('、')}>+{f.docs.length - 2}</span>
                  {/if}
                </div>
              {/if}
            </div>
            <div class="mt-auto flex flex-wrap items-center gap-1 px-2.5 py-2.5">
              <Button variant="outline" size="xs" onclick={() => ctx.previewFile(f)}>预览</Button>
              <Button variant="outline" size="xs" href={`/api/files/${f.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</Button>
              {#if isImg(f) && mine(f)}
                <Button variant="ghost" size="xs" onclick={() => toStamp(f)}>导入章库</Button>
              {/if}
              {#if mine(f)}
                <Button variant="ghost" size="xs" onclick={() => askRename(f)}>重命名</Button>
                <Button variant="ghost" size="xs" class="ml-auto text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => del(f)}>删除</Button>
              {/if}
            </div>
          </div>
        {/each}
      </div>
    {/if}

    {#if pages > 1}
      <div class="mt-3 flex flex-wrap items-center justify-end gap-2">
        <span class="text-[12px] tabular-nums text-muted-foreground">第 {page0} / {pages} 页 · 共 {total} 个</span>
        {#if page0 > 1}
          <Button variant="outline" size="sm" href={pageHref(page0 - 1)}>上一页</Button>
        {/if}
        {#if page0 < pages}
          <Button variant="outline" size="sm" href={pageHref(page0 + 1)}>下一页</Button>
        {/if}
      </div>
    {/if}
  </div>

  {#if renameFile}
    <Dialog title="重命名文件" onclose={() => (renameFile = null)}>
      <div class="space-y-1.5">
        <Label for="rf-name">文件名</Label>
        <Input
          id="rf-name"
          maxlength="200"
          autocomplete="off"
          bind:value={renameName}
          onkeydown={(e: KeyboardEvent) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              doRename();
            }
          }}
        />
        <div class="text-[11.5px] text-muted-foreground">只改文件在列表、预览和下载时的名称，文件内容不变。</div>
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (renameFile = null)}>取消</Button>
        <Button disabled={renameBusy} onclick={doRename}>保存</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
