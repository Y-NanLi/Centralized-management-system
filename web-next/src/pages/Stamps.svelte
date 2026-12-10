<script lang="ts">
  /* 文件盖章 · shadcn-svelte 版（章图处理与盖章弹窗仍复用老模块 legacy()） */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import { tableCls, thCls, tdCls, rowCls } from '$lib/components/ui/table.js';

  let { ctx, onReady }: { ctx: Ctx; params?: URLSearchParams; onReady?: () => void } = $props();

  const isAdmin = $derived(ctx.state.user?.role === 'admin');
  const canManage = (s: any) => isAdmin || Number(s.owner_id) === Number(ctx.state.user?.id);
  const canUseDoc = (d: any) => isAdmin || Number(d.owner_id) === Number(ctx.state.user?.id);
  const sizeText = (n: any) =>
    Number(n) >= 1048576 ? `${(Number(n) / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(Number(n) / 1024))} KB`;

  let stamps = $state<any[]>([]);
  let docs = $state<any[]>([]);
  let loading = $state(true);
  let libOpen = $state(false);
  let renameStamp = $state<any>(null);
  let renameName = $state('');
  let renameDoc = $state<any>(null);
  let renameDocTitle = $state('');

  let stampInput: HTMLInputElement | undefined = $state();
  let pdfInput: HTMLInputElement | undefined = $state();

  let legacyCache: any = null;
  async function legacy() {
    if (!legacyCache) {
      const url = '/assets/' + 'js/pages/stamps.js';
      legacyCache = await import(/* @vite-ignore */ url);
    }
    return legacyCache;
  }

  async function reload() {
    const [l, d] = await Promise.all([ctx.api('/stamps'), ctx.api('/stampdocs')]);
    stamps = l || [];
    docs = d || [];
    ctx.state.stamps = stamps;
  }

  function toggleLib() {
    libOpen = !libOpen;
    localStorage.setItem('cms.stampLibOpen', libOpen ? '1' : '0');
  }

  async function onUploadStamps(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const files = [...(input.files || [])];
    input.value = '';
    if (!files.length) return;
    try {
      const m = await legacy();
      await m.uploadStamps(files);
      libOpen = true;
      localStorage.setItem('cms.stampLibOpen', '1');
      await reload();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  async function onUploadPdfs(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const files = [...(input.files || [])];
    input.value = '';
    if (!files.length) return;
    const fd: any = new FormData();
    files.forEach((f) => fd.append('file', f));
    try {
      const added = await ctx.api('/stampdocs', { method: 'POST', body: fd });
      ctx.toast(`已上传 ${added.length} 份合同`);
      await reload();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  function previewStamp(s: any) {
    ctx.previewFile({ id: s.file_id, name: s.name || '电子章', mime: 'image/png' });
  }

  function previewDoc(d: any) {
    const done = !!d.result_file_id;
    ctx.previewFile({
      id: done ? d.result_file_id : d.file_id,
      name: (done ? d.result_file_name || d.file_name : d.file_name) || d.title || '合同.pdf',
      mime: 'application/pdf',
      size: done ? d.result_size : d.file_size,
      created_at: d.created_at,
    });
  }

  function askRenameStamp(s: any) {
    renameStamp = s;
    renameName = s.name || '';
  }
  async function doRenameStamp() {
    const name = String(renameName || '').trim();
    if (!name) {
      ctx.toast('名称不能为空', true);
      return;
    }
    try {
      await ctx.api('/stamps/' + renameStamp.id, { method: 'PUT', body: { name } });
      renameStamp = null;
      ctx.toast('已重命名');
      await reload();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function askRenameDoc(d: any) {
    renameDoc = d;
    renameDocTitle = d.title || '';
  }
  async function doRenameDoc() {
    const title = String(renameDocTitle || '').trim();
    if (!title) {
      ctx.toast('名称不能为空', true);
      return;
    }
    try {
      await ctx.api('/stampdocs/' + renameDoc.id, { method: 'PUT', body: { title } });
      renameDoc = null;
      ctx.toast('已重命名');
      await reload();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function changeImage(s: any, e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    try {
      const m = await legacy();
      const prepared = await m.prepareStamp(f);
      const fd: any = new FormData();
      fd.append('file', prepared);
      await ctx.api(`/stamps/${s.id}/image`, { method: 'POST', body: fd });
      ctx.toast('已更换章图');
      await reload();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  async function crop(s: any) {
    const m = await legacy();
    m.cropForm(s);
  }

  async function delStamp(s: any) {
    if (!(await ctx.confirmBox('从共享章库删除这枚电子章？历史单据里已经盖好的章不受影响。', '删除'))) return;
    try {
      await ctx.api('/stamps/' + s.id, { method: 'DELETE' });
      ctx.toast('已删除');
      await reload();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function stampDoc(d: any, mode: 'single' | 'seam') {
    const m = await legacy();
    m.stampForm(d, mode, stamps);
  }

  async function delDoc(d: any) {
    if (!(await ctx.confirmBox(`移出盖章列表「${d.title}」？文件本身还留在文件库，需要的话去文件库删除。`, '移出'))) return;
    try {
      await ctx.api('/stampdocs/' + d.id, { method: 'DELETE' });
      ctx.toast('已移出');
      await reload();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  onMount(() => {
    /* 裁剪弹窗走的是经典页逻辑，裁完会发这个事件，这里跟着刷新章库 */
    const onChanged = () => { reload().catch(() => {}); };
    window.addEventListener('crm:stamps-changed', onChanged);
    return () => { window.removeEventListener('crm:stamps-changed', onChanged); };
  });

  onMount(async () => {
    libOpen = localStorage.getItem('cms.stampLibOpen') === '1';
    try {
      await reload();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
    loading = false;
    onReady?.();
  });
</script>

<div class="ui-v2">
  <PageHead title="文件盖章" desc="电子章全系统共用；客户发来的合同在这里上传后，选一枚章盖单章或骑缝章，盖完可直接下载">
    <Button onclick={() => stampInput?.click()}>+ 上传电子章（可多选）</Button>
    <input bind:this={stampInput} type="file" multiple accept="image/png,image/jpeg,image/webp" hidden onchange={onUploadStamps} />
  </PageHead>

  <Card padded={false}>
    <div
      class="flex cursor-pointer items-center gap-2 px-4 py-3 transition-colors hover:bg-muted/40"
      title="点这里展开或收起章库"
      role="presentation"
      onclick={toggleLib}
    >
      <svg
        class={cn('size-3.5 text-muted-foreground transition-transform', !libOpen && '-rotate-90')}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        ><path d="m6 9 6 6 6-6" /></svg
      >
      <span class="text-[13px] font-semibold text-foreground">电子章库</span>
      <Badge variant="secondary">{stamps.length} 枚</Badge>
      <span class="ml-auto text-[11.5px] text-muted-foreground">上传时会自动去白底、裁掉空白边，统一成透明 PNG</span>
      <span class="text-[11.5px] text-primary">{libOpen ? '收起' : '展开'}</span>
    </div>

    {#if libOpen}
      <div class="border-t border-border px-4 py-3.5">
        {#if stamps.length}
          <div class="grid grid-cols-[repeat(auto-fill,minmax(178px,1fr))] gap-3">
            {#each stamps as s (s.id)}
              <div class="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-[0_6px_18px_-10px_rgba(15,23,42,.22)]">
                <div
                  class="flex h-[104px] cursor-pointer items-center justify-center overflow-hidden border-b border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:12px_12px] p-2"
                  title="点击预览章图"
                  role="presentation"
                  onclick={() => previewStamp(s)}
                >
                  <img class="max-h-[88px] max-w-full object-contain" src={ctx.fileUrl(s.file_id)} alt={s.name} loading="lazy" />
                </div>
                <div class="min-w-0 px-2.5 pt-2">
                  <div class="truncate text-[12.5px] font-medium leading-5 text-foreground" title={s.name}>{s.name}</div>
                  <div class="mt-0.5 truncate text-[11px] leading-4 text-muted-foreground">
                    {isAdmin ? `${s.owner_name || s.owner_username || '—'} · ` : ''}{String(s.created_at || '').slice(0, 10)}
                  </div>
                </div>
                <div class="mt-auto flex min-h-[38px] flex-wrap items-center gap-1 border-t border-border/70 px-2 py-1.5">
                  {#if canManage(s)}
                    <Button variant="outline" size="xs" onclick={() => askRenameStamp(s)}>重命名</Button>
                    <Button variant="outline" size="xs" onclick={() => crop(s)}>裁剪</Button>
                    <Button variant="outline" size="xs" onclick={() => document.getElementById(`img${s.id}`)?.click()}>换图</Button>
                    <input id={`img${s.id}`} type="file" accept="image/png,image/jpeg,image/webp" hidden onchange={(e) => changeImage(s, e)} />
                    <Button variant="ghost" size="xs" class="ml-auto text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => delStamp(s)}>删除</Button>
                  {:else}
                    <span class="text-[11px] leading-5 text-muted-foreground">仅上传人和管理员可修改 / 删除</span>
                  {/if}
                </div>
              </div>
            {/each}
          </div>
        {:else}
          <Empty title="还没有共享电子章" desc="点右上角上传，报价单和合同盖章时就能选择" icon />
        {/if}
      </div>
    {/if}
  </Card>

  <Card padded={false} class="mt-4">
    <div class="flex flex-wrap items-start gap-3 border-b border-border px-4 py-3.5">
      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-2">
          <span class="text-[13px] font-semibold text-foreground">合同盖章</span>
          <Badge variant="secondary">{docs.length}</Badge>
        </div>
        <p class="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
          上传客户发来的合同 PDF → 选章 → 盖单章或骑缝章；文件保存在上传人自己的文件库里，可重命名、可下载。只支持 PDF，Word 请先另存为 PDF。
        </p>
      </div>
      <Button onclick={() => pdfInput?.click()}>+ 上传待盖章 PDF</Button>
      <input bind:this={pdfInput} type="file" multiple accept="application/pdf,.pdf" hidden onchange={onUploadPdfs} />
    </div>

    {#if !docs.length}
      <div class="p-4"><Empty title="还没有上传合同" desc="点上面「上传待盖章 PDF」，上传后就能盖单章或骑缝章" icon /></div>
    {:else}
      <div class="overflow-x-auto">
        <table class={tableCls}>
          <thead>
            <tr>
              <th class={thCls}>文件</th>
              <th class={thCls}>页数</th>
              {#if isAdmin}<th class={thCls}>上传人</th>{/if}
              <th class={thCls}>状态</th>
              <th class={thCls}>操作</th>
            </tr>
          </thead>
          <tbody>
            {#each docs as d (d.id)}
              <tr class={rowCls}>
                <td class={tdCls}>
                  <div class="font-medium text-foreground">{d.title}</div>
                  <div class="mt-0.5 text-[11.5px] text-muted-foreground">{d.file_name} · {sizeText(d.file_size)}</div>
                </td>
                <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{d.pages || '—'} 页</td>
                {#if isAdmin}<td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{d.owner_name || d.owner_username || '—'}</td>{/if}
                <td class={tdCls}>
                  {#if d.result_file_id}
                    <Badge variant="success" dot>已盖章</Badge>
                    <div class="mt-1 text-[11px] text-muted-foreground">
                      {d.stamp_name || ''} · {d.mode === 'seam' ? '骑缝章' : '单章'} · {String(d.stamped_at || '').slice(0, 16).replace('T', ' ')}
                    </div>
                  {:else}
                    <Badge variant="secondary" dot>待盖章</Badge>
                  {/if}
                </td>
                <td class={cn(tdCls, 'whitespace-nowrap')}>
                  <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]">
                    <button type="button" class="text-primary hover:underline" onclick={() => previewDoc(d)}>预览</button>
                    {#if canUseDoc(d)}
                      <button type="button" class="text-foreground/75 hover:underline" onclick={() => stampDoc(d, 'single')}>盖章</button>
                      <button type="button" class="text-foreground/75 hover:underline" onclick={() => stampDoc(d, 'seam')}>盖骑缝章</button>
                      <button type="button" class="text-foreground/75 hover:underline" onclick={() => askRenameDoc(d)}>重命名</button>
                      <a class="text-foreground/75 hover:underline" href={`/api/stampdocs/${d.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</a>
                      <button type="button" class="text-destructive hover:underline" onclick={() => delDoc(d)}>删除</button>
                    {:else}
                      <a class="text-foreground/75 hover:underline" href={`/api/stampdocs/${d.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</a>
                    {/if}
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </Card>

  {#if renameStamp}
    <Dialog title="重命名电子章" onclose={() => (renameStamp = null)}>
      <div class="space-y-1.5">
        <Label for="rs-name">名称</Label>
        <Input id="rs-name" maxlength="40" bind:value={renameName} />
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (renameStamp = null)}>取消</Button>
        <Button onclick={doRenameStamp}>保存</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if renameDoc}
    <Dialog title="重命名" onclose={() => (renameDoc = null)}>
      <div class="space-y-1.5">
        <Label for="rd-title">名称</Label>
        <Input id="rd-title" maxlength="80" bind:value={renameDocTitle} />
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (renameDoc = null)}>取消</Button>
        <Button onclick={doRenameDoc}>保存</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
