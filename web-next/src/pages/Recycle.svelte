<script lang="ts">
  /* 回收站 · shadcn-svelte 版（单据 / 文件 / 管理员保管区） */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import { cn } from '$lib/utils.js';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import Segmented from '$lib/components/ui/segmented.svelte';
  import Check from '$lib/components/ui/check.svelte';
  import BulkBar from '$lib/components/ui/bulkbar.svelte';
  import OpsResult from '$lib/components/ui/ops-result.svelte';
  import { tableCls, thCls, thRightCls, tdCls, tdRightCls, rowCls } from '$lib/components/ui/table.js';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const isAdmin = $derived(me?.role === 'admin');

  const rawKind = untrack(() => params.get('kind'));
  const kind = untrack(() => (rawKind === 'file' ? 'file' : rawKind === 'vault' ? 'vault' : 'doc'));
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));

  let data = $state<any>(null);
  let error = $state('');
  let loading = $state(true);
  let preview = $state<any>(null);
  let previewLoading = $state(false);
  /* 批量操作结果：有失败就常驻列清单，直到用户关掉 */
  let opResult = $state<{ title: string; done: number; total: number; unit: string; failed: any[] } | null>(null);

  const purgeLabel = $derived(isAdmin ? '移出回收站' : '永久删除');
  const purgeAskDoc = $derived(
    isAdmin
      ? `移出回收站后，这张单据会转给管理员再保管 ${data?.vault_days ?? 30} 天，期间只有管理员能恢复，${data?.vault_days ?? 30} 天后才彻底删除。确定继续？`
      : '立即永久删除这张单据？删除后不可恢复，建议先点「查看」核对内容。',
  );
  const purgeAskFile = $derived(
    isAdmin
      ? `移出回收站后，这个文件会转给管理员再保管 ${data?.vault_days ?? 30} 天，期间只有管理员能恢复，${data?.vault_days ?? 30} 天后才彻底删除。确定继续？`
      : '立即永久删除这个文件？删除后不可恢复。',
  );
  const purgeDone = $derived(isAdmin ? `已移出回收站，转管理员保管 ${data?.vault_days ?? 30} 天` : '已永久删除');
  const vaultCount = $derived((data?.vault_documents || []).length + (data?.vault_files || []).length);

  async function load() {
    loading = true;
    error = '';
    try {
      const p = new URLSearchParams();
      if (owner) p.set('owner', owner);
      data = await ctx.api('/recycle' + (p.toString() ? '?' + p.toString() : ''));
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      /* 重新拉取后把已经不存在的选中项丢掉（比如刚恢复/删掉的那几条） */
      if (data) {
        const keep = (ids: number[], rows: any[]) => ids.filter((id) => (rows || []).some((r: any) => Number(r.id) === id));
        selDocs = keep(selDocs, data.documents);
        selFiles = keep(selFiles, data.files);
        selVDocs = keep(selVDocs, data.vault_documents || []);
        selVFiles = keep(selVFiles, data.vault_files || []);
      }
      onReady?.();
    }
  }

  $effect(() => {
    load();
  });

  /* ---------- 多选：单据 / 文件 / 保管区单据 / 保管区文件 各选各地 ---------- */
  let selDocs = $state<number[]>([]);
  let selFiles = $state<number[]>([]);
  let selVDocs = $state<number[]>([]);
  let selVFiles = $state<number[]>([]);
  const setDocs = $derived(new Set(selDocs));
  const setFiles = $derived(new Set(selFiles));
  const setVDocs = $derived(new Set(selVDocs));
  const setVFiles = $derived(new Set(selVFiles));

  const allDocs = $derived(!!data && data.documents.length > 0 && data.documents.every((d: any) => setDocs.has(Number(d.id))));
  const allFiles = $derived(!!data && data.files.length > 0 && data.files.every((f: any) => setFiles.has(Number(f.id))));
  const allVDocs = $derived(!!data && (data.vault_documents || []).length > 0 && data.vault_documents.every((d: any) => setVDocs.has(Number(d.id))));
  const allVFiles = $derived(!!data && (data.vault_files || []).length > 0 && data.vault_files.every((f: any) => setVFiles.has(Number(f.id))));

  const askBulkDoc = $derived(isAdmin
    ? `确定把选中的 ${selDocs.length} 张单据移出回收站？会转入管理员保管区，${data?.vault_days ?? 30} 天后彻底删除。`
    : `确定永久删除选中的 ${selDocs.length} 张单据？删除后不可恢复，建议先逐条「查看」核对。`);
  const askBulkFile = $derived(isAdmin
    ? `确定把选中的 ${selFiles.length} 个文件移出回收站？会转入管理员保管区，${data?.vault_days ?? 30} 天后彻底删除。`
    : `确定永久删除选中的 ${selFiles.length} 个文件？删除后不可恢复。`);

  function toggleIn(which: 'doc' | 'file' | 'vdoc' | 'vfile', id: number) {
    const cur = which === 'doc' ? selDocs : which === 'file' ? selFiles : which === 'vdoc' ? selVDocs : selVFiles;
    const next = cur.includes(id) ? cur.filter((x) => x !== id) : cur.concat(id);
    if (which === 'doc') selDocs = next;
    else if (which === 'file') selFiles = next;
    else if (which === 'vdoc') selVDocs = next;
    else selVFiles = next;
  }

  function setSel(which: 'doc' | 'file' | 'vdoc' | 'vfile', ids: number[]) {
    if (which === 'doc') selDocs = ids;
    else if (which === 'file') selFiles = ids;
    else if (which === 'vdoc') selVDocs = ids;
    else selVFiles = ids;
  }

  function clearSel() {
    selDocs = [];
    selFiles = [];
    selVDocs = [];
    selVFiles = [];
  }

  function idsOf(rows: any[] | undefined) {
    return (rows || []).map((r: any) => Number(r.id));
  }

  /* 批量操作：逐个执行，失败的带名称与原因列成清单；成功后清空选择并重新加载 */
  async function bulkAct(
    path: string,
    ids: number[],
    doneText: (r: any) => string,
    opts: { title?: string; unit?: string; ask?: string } = {},
  ) {
    if (!ids.length) return;
    const unit = opts.unit || '个';
    if (opts.ask && !(await ctx.confirmBox(opts.ask, purgeLabel))) return;
    opResult = null;
    try {
      const r: any = await ctx.api(path, { method: 'POST', body: { ids } });
      const failed = (r && r.failed) || [];
      if (failed.length) {
        opResult = {
          title: opts.title || '批量操作',
          done: Number(r.done) || 0,
          total: Number(r.total) || ids.length,
          unit,
          failed,
        };
        ctx.toast(`成功 ${r.done} ${unit}，${failed.length} ${unit}没处理成`, true);
      } else {
        ctx.toast(doneText(r));
      }
      clearSel();
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function tabHref(k: string) {
    const p = new URLSearchParams();
    if (k === 'file') p.set('kind', 'file');
    if (k === 'vault') p.set('kind', 'vault');
    if (owner) p.set('owner', owner);
    return '#/recycle' + (p.toString() ? '?' + p.toString() : '');
  }

  function onOwnerChange(e: Event) {
    const v = (e.currentTarget as HTMLSelectElement).value;
    const p = new URLSearchParams();
    if (kind === 'file') p.set('kind', 'file');
    else if (kind === 'vault') p.set('kind', 'vault');
    if (v) p.set('owner', v);
    ctx.nav('#/recycle' + (p.toString() ? '?' + p.toString() : ''));
  }

  function kb(n: any) {
    return (Number(n) / 1024).toFixed(0) + ' KB';
  }

  function fileMark(f: any) {
    if (/^image\//.test(f.mime || '')) return 'IMG';
    return String((f.name || '').split('.').pop() || 'FILE').slice(0, 4).toUpperCase();
  }

  async function viewDoc(d: any) {
    previewLoading = true;
    preview = { doc_no: d.doc_no };
    try {
      preview = await ctx.api('/recycle/documents/' + d.id);
    } catch (e: any) {
      preview = null;
      ctx.toast(e.message, true);
    } finally {
      previewLoading = false;
    }
  }

  async function act(path: string, method: string, done: string, ask?: string) {
    if (ask && !(await ctx.confirmBox(ask, purgeLabel))) return;
    try {
      await ctx.api(path, { method });
      ctx.toast(done);
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  const pv = $derived(preview || {}) as any;
  const pvPayload = $derived((pv as any).payload || {});
  const pvItems = $derived(
    (Array.isArray(pvPayload.items) ? pvPayload.items : []).filter((it: any) => it && (it.name || it.spec)),
  );

  const typeTone: Record<string, string> = {
    quote: 'bg-[#2f6fd0]/10 text-[#2f6fd0]',
    contract: 'bg-primary/10 text-primary',
    delivery: 'bg-success/12 text-success',
  };
  const kindValue = $derived(kind);
</script>

<div class="ui-v2">
  <PageHead title="回收站" desc="删除的单据和文件会先进这里，到期由系统每 6 小时自动处理一次">
    {#if isAdmin}
      <Select class="w-[158px]" value={owner} onchange={onOwnerChange}>
        <option value="">全部成员</option>
        {#each ctx.state.owners as o (o.id)}
          <option value={String(o.id)}>{o.display_name}{o.role === 'guest' ? '（游客）' : ''}</option>
        {/each}
      </Select>
    {/if}
  </PageHead>

  {#if error}
    <Card><Empty title="加载失败" desc={error} icon /></Card>
  {:else if loading && !data}
    <Card><Empty title="正在加载回收站…" /></Card>
  {:else if data}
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
    <Card padded={false}>
      <div class="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
        <Segmented
          value={kindValue}
          options={[
            { value: 'doc', label: `单据 ${data.documents.length}` },
            { value: 'file', label: `文件 ${data.files.length}` },
            ...(isAdmin ? [{ value: 'vault', label: `管理员保管区 ${vaultCount}` }] : []),
          ]}
          onchange={(v) => ctx.nav(tabHref(v || 'doc'))}
        />
        <span class="ml-auto text-[11.5px] text-muted-foreground">
          {isAdmin ? `${purgeLabel}后转管理员保管 ${data.vault_days} 天` : '删除后不可恢复，建议先查看再删'}
        </span>
      </div>

      {#if kind === 'vault'}
        <div class="border-b border-border bg-muted/50 px-4 py-2.5 text-[11.5px] leading-relaxed text-muted-foreground">
          这里的条目已经从回收站「永久删除」，磁盘文件仍在服务器上再保留 {data.vault_days} 天，只有管理员能看到和恢复，到期后自动彻底删除。
        </div>

        <div class="flex items-center gap-2 px-4 pb-2 pt-3">
          <span class="text-[13px] font-semibold text-foreground">单据</span>
          <Badge variant="secondary">{data.vault_documents.length} 张</Badge>
        </div>
        {#if !data.vault_documents.length}
          <div class="px-4 pb-3"><Empty title="保管区里没有单据" /></div>
        {:else}
          {#if selVDocs.length}
            <div class="border-b border-border px-4 py-2.5">
              <BulkBar count={selVDocs.length} total={data.vault_documents.length} unit="张"
                onall={() => setSel('vdoc', idsOf(data.vault_documents))} onclear={() => setSel('vdoc', [])}>
                <Button variant="outline" size="xs"
                  onclick={() => bulkAct('/recycle/vault/documents/batch-restore', selVDocs, (r) => `已恢复 ${r.done} 张单据回正常列表`, { title: '批量恢复单据', unit: '张' })}>批量恢复</Button>
                <button type="button"
                  class="inline-flex h-7 items-center rounded-[6px] border border-destructive/35 bg-card px-2 text-[12px] font-medium text-destructive transition-colors hover:bg-destructive/10"
                  onclick={() => bulkAct('/recycle/vault/documents/batch-destroy', selVDocs, (r) => `已彻底删除 ${r.done} 张单据`, { title: '彻底删除单据', unit: '张', ask: `跳过剩余保管期，立刻彻底删除选中的 ${selVDocs.length} 张单据和它们的附件？删除后无法恢复。` })}>彻底删除</button>
              </BulkBar>
            </div>
          {/if}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={cn(thCls, 'w-[42px] pr-0')}>
                    <Check checked={allVDocs} indeterminate={selVDocs.length > 0 && !allVDocs} label="全选保管区单据"
                      onchange={(v) => setSel('vdoc', v ? idsOf(data.vault_documents) : [])} />
                  </th>
                  <th class={thCls}>类型</th><th class={thCls}>编号</th><th class={thCls}>客户 / 标题</th>
                  <th class={thCls}>制单人</th><th class={thCls}>删除时间</th>
                  <th class={thCls}>保管</th><th class={thRightCls}>操作</th>
                </tr>
              </thead>
              <tbody>
                {#each data.vault_documents as d (d.id)}
                  <tr class={cn(rowCls, setVDocs.has(Number(d.id)) && 'bg-primary/[.04]')}>
                    <td class={cn(tdCls, 'w-[42px] pr-0')}>
                      <Check checked={setVDocs.has(Number(d.id))} label={'选择 ' + d.doc_no}
                        onchange={() => toggleIn('vdoc', Number(d.id))} />
                    </td>
                    <td class={tdCls}>
                      <span class={cn('inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', typeTone[d.type] || 'bg-muted text-muted-foreground')}>{ctx.typeLabel(d.type)}</span>
                    </td>
                    <td class={cn(tdCls, 'whitespace-nowrap font-mono text-[12px] text-foreground/75')}>{d.doc_no}</td>
                    <td class={tdCls}>{d.customer_name || d.title || '—'}</td>
                    <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{d.owner_name || d.owner_username || '—'}</td>
                    <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{ctx.dt(d.deleted_at)}</td>
                    <td class={tdCls}><Badge variant="danger">剩 {d.days_left} 天</Badge></td>
                    <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                      <div class="flex justify-end gap-1.5">
                        <Button variant="outline" size="xs" onclick={() => viewDoc(d)}>查看</Button>
                        <Button variant="outline" size="xs" onclick={() => act('/recycle/vault/documents/' + d.id + '/restore', 'POST', '单据已恢复回正常列表')}>恢复</Button>
                        <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => act('/recycle/vault/documents/' + d.id, 'DELETE', '已彻底删除', '跳过剩余保管期，立刻彻底删除这张单据和它的明细？删除后无法恢复。')}>彻底删除</Button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}

        <div class="flex items-center gap-2 px-4 pb-2 pt-4">
          <span class="text-[13px] font-semibold text-foreground">文件</span>
          <Badge variant="secondary">{data.vault_files.length} 个</Badge>
        </div>
        {#if !data.vault_files.length}
          <div class="px-4 pb-3"><Empty title="保管区里没有文件" /></div>
        {:else}
          {#if selVFiles.length}
            <div class="border-b border-border px-4 py-2.5">
              <BulkBar count={selVFiles.length} total={data.vault_files.length} unit="个"
                onall={() => setSel('vfile', idsOf(data.vault_files))} onclear={() => setSel('vfile', [])}>
                <Button variant="outline" size="xs"
                  onclick={() => bulkAct('/recycle/vault/files/batch-restore', selVFiles, (r) => `已恢复 ${r.done} 个文件回文件库`, { title: '批量恢复文件', unit: '个' })}>批量恢复</Button>
                <button type="button"
                  class="inline-flex h-7 items-center rounded-[6px] border border-destructive/35 bg-card px-2 text-[12px] font-medium text-destructive transition-colors hover:bg-destructive/10"
                  onclick={() => bulkAct('/recycle/vault/files/batch-destroy', selVFiles, (r) => `已彻底删除 ${r.done} 个文件`, { title: '彻底删除文件', unit: '个', ask: `跳过剩余保管期，立刻彻底删除选中的 ${selVFiles.length} 个文件和磁盘实体？删除后无法恢复。` })}>彻底删除</button>
              </BulkBar>
            </div>
          {/if}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={cn(thCls, 'w-[42px] pr-0')}>
                    <Check checked={allVFiles} indeterminate={selVFiles.length > 0 && !allVFiles} label="全选保管区文件"
                      onchange={(v) => setSel('vfile', v ? idsOf(data.vault_files) : [])} />
                  </th>
                  <th class={thCls}>文件名</th><th class={thCls}>大小</th><th class={thCls}>类别</th>
                  <th class={thCls}>归属人</th><th class={thCls}>删除时间</th>
                  <th class={thCls}>保管</th><th class={thRightCls}>操作</th>
                </tr>
              </thead>
              <tbody>
                {#each data.vault_files as f (f.id)}
                  <tr class={cn(rowCls, setVFiles.has(Number(f.id)) && 'bg-primary/[.04]')}>
                    <td class={cn(tdCls, 'w-[42px] pr-0')}>
                      <Check checked={setVFiles.has(Number(f.id))} label={'选择 ' + f.name}
                        onchange={() => toggleIn('vfile', Number(f.id))} />
                    </td>
                    <td class={cn(tdCls, 'font-medium text-foreground')}>{f.name}</td>
                    <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{kb(f.size)}</td>
                    <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{f.category || 'other'}</td>
                    <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{f.owner_name || f.owner_username || '—'}</td>
                    <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{ctx.dt(f.deleted_at)}</td>
                    <td class={tdCls}><Badge variant="danger">剩 {f.days_left} 天</Badge></td>
                    <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                      <div class="flex justify-end gap-1.5">
                        <Button variant="outline" size="xs" onclick={() => act('/recycle/vault/files/' + f.id + '/restore', 'POST', '文件已恢复回文件库')}>恢复</Button>
                        <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => act('/recycle/vault/files/' + f.id, 'DELETE', '已彻底删除', '跳过剩余保管期，立刻彻底删除这个文件和磁盘上的实体？删除后无法恢复。')}>彻底删除</Button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {:else if kind === 'doc'}
        {#if !data.documents.length}
          <div class="p-4"><Empty title="回收站里没有单据" desc="删除的单据会先在这里保留一段时间，可随时恢复" icon /></div>
        {:else}
          {#if selDocs.length}
            <div class="border-b border-border px-4 py-2.5">
              <BulkBar count={selDocs.length} total={data.documents.length} unit="张"
                onall={() => setSel('doc', idsOf(data.documents))} onclear={() => setSel('doc', [])}>
                <Button variant="outline" size="xs"
                  onclick={() => bulkAct('/recycle/documents/batch-restore', selDocs, (r) => `已恢复 ${r.done} 张单据`, { title: '批量恢复单据', unit: '张' })}>批量恢复</Button>
                <button type="button"
                  class="inline-flex h-7 items-center rounded-[6px] border border-destructive/35 bg-card px-2 text-[12px] font-medium text-destructive transition-colors hover:bg-destructive/10"
                  onclick={() => bulkAct('/recycle/documents/batch-purge', selDocs, (r) => `已${purgeLabel} ${r.done} 张单据`, { title: `${purgeLabel}单据`, unit: '张', ask: askBulkDoc })}>{purgeLabel}</button>
              </BulkBar>
            </div>
          {/if}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={cn(thCls, 'w-[42px] pr-0')}>
                    <Check checked={allDocs} indeterminate={selDocs.length > 0 && !allDocs} label="全选单据"
                      onchange={(v) => setSel('doc', v ? idsOf(data.documents) : [])} />
                  </th>
                  <th class={thCls}>类型</th><th class={thCls}>编号</th><th class={thCls}>客户 / 标题</th>
                  <th class={thCls}>制单人</th><th class={thCls}>删除时间</th>
                  <th class={thCls}>保留</th><th class={thRightCls}>操作</th>
                </tr>
              </thead>
              <tbody>
                {#each data.documents as d (d.id)}
                  <tr class={cn(rowCls, setDocs.has(Number(d.id)) && 'bg-primary/[.04]')}>
                    <td class={cn(tdCls, 'w-[42px] pr-0')}>
                      <Check checked={setDocs.has(Number(d.id))} label={'选择 ' + d.doc_no}
                        onchange={() => toggleIn('doc', Number(d.id))} />
                    </td>
                    <td class={tdCls}>
                      <span class={cn('inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', typeTone[d.type] || 'bg-muted text-muted-foreground')}>{ctx.typeLabel(d.type)}</span>
                    </td>
                    <td class={cn(tdCls, 'whitespace-nowrap font-mono text-[12px] text-foreground/75')}>{d.doc_no}</td>
                    <td class={tdCls}>{d.customer_name || d.title || '—'}</td>
                    <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{d.owner_name || d.owner_username || '—'}</td>
                    <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{ctx.dt(d.deleted_at)}</td>
                    <td class={tdCls}><Badge variant="warning">剩 {d.days_left} 天</Badge></td>
                    <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                      <div class="flex justify-end gap-1.5">
                        <Button variant="outline" size="xs" onclick={() => viewDoc(d)}>查看</Button>
                        <Button variant="outline" size="xs" onclick={() => act('/recycle/documents/' + d.id + '/restore', 'POST', '单据已恢复')}>恢复</Button>
                        <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => act('/recycle/documents/' + d.id, 'DELETE', purgeDone, purgeAskDoc)}>{purgeLabel}</Button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {:else}
        {#if !data.files.length}
          <div class="p-4"><Empty title="回收站里没有文件" icon /></div>
        {:else}
          {#if selFiles.length}
            <div class="border-b border-border px-4 py-2.5">
              <BulkBar count={selFiles.length} total={data.files.length} unit="个"
                onall={() => setSel('file', idsOf(data.files))} onclear={() => setSel('file', [])}>
                <Button variant="outline" size="xs"
                  onclick={() => bulkAct('/recycle/files/batch-restore', selFiles, (r) => `已恢复 ${r.done} 个文件`, { title: '批量恢复文件', unit: '个' })}>批量恢复</Button>
                <button type="button"
                  class="inline-flex h-7 items-center rounded-[6px] border border-destructive/35 bg-card px-2 text-[12px] font-medium text-destructive transition-colors hover:bg-destructive/10"
                  onclick={() => bulkAct('/recycle/files/batch-purge', selFiles, (r) => `已${purgeLabel} ${r.done} 个文件`, { title: `${purgeLabel}文件`, unit: '个', ask: askBulkFile })}>{purgeLabel}</button>
              </BulkBar>
            </div>
          {/if}
          <div class="overflow-x-auto">
            <table class={tableCls}>
              <thead>
                <tr>
                  <th class={cn(thCls, 'w-[42px] pr-0')}>
                    <Check checked={allFiles} indeterminate={selFiles.length > 0 && !allFiles} label="全选文件"
                      onchange={(v) => setSel('file', v ? idsOf(data.files) : [])} />
                  </th>
                  <th class={thCls}>文件名</th><th class={thCls}>大小</th><th class={thCls}>类别</th>
                  <th class={thCls}>归属人</th><th class={thCls}>删除时间</th>
                  <th class={thCls}>保留</th><th class={thRightCls}>操作</th>
                </tr>
              </thead>
              <tbody>
                {#each data.files as f (f.id)}
                  <tr class={cn(rowCls, setFiles.has(Number(f.id)) && 'bg-primary/[.04]')}>
                    <td class={cn(tdCls, 'w-[42px] pr-0')}>
                      <Check checked={setFiles.has(Number(f.id))} label={'选择 ' + f.name}
                        onchange={() => toggleIn('file', Number(f.id))} />
                    </td>
                    <td class={cn(tdCls, 'font-medium text-foreground')}>{f.name}</td>
                    <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{kb(f.size)}</td>
                    <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{f.category || 'other'}</td>
                    <td class={cn(tdCls, 'text-[12px] text-muted-foreground')}>{f.owner_name || f.owner_username || '—'}</td>
                    <td class={cn(tdCls, 'whitespace-nowrap text-[12px] tabular-nums text-muted-foreground')}>{ctx.dt(f.deleted_at)}</td>
                    <td class={tdCls}><Badge variant="warning">剩 {f.days_left} 天</Badge></td>
                    <td class={cn(tdRightCls, 'whitespace-nowrap')}>
                      <div class="flex justify-end gap-1.5">
                        <Button variant="outline" size="xs" onclick={() => act('/recycle/files/' + f.id + '/restore', 'POST', '文件已恢复')}>恢复</Button>
                        <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => act('/recycle/files/' + f.id, 'DELETE', purgeDone, purgeAskFile)}>{purgeLabel}</Button>
                      </div>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        {/if}
      {/if}
    </Card>
  {/if}

  {#if preview}
    <Dialog title={'回收站单据 · ' + (pv.doc_no || '查看')} wide onclose={() => (preview = null)}>
      {#if previewLoading}
        <Empty title="正在读取…" />
      {:else}
        <div class="rounded-lg border border-warning/30 bg-warning/8 px-3.5 py-2.5 text-[12px] leading-relaxed">
          <b class="text-foreground">{pv.in_vault ? '已移出回收站 · 管理员保管中' : '已删除 · 只读查看'}</b>
          <p class="mt-1 text-muted-foreground">
            删除于 {ctx.dt(pv.deleted_at)}，操作人 {pv.deleted_by_name || pv.deleted_by_username || '—'}；{pv.in_vault
              ? `保管区剩 ${pv.days_left} 天，到期彻底删除。`
              : `剩 ${pv.days_left} 天到期自动永久删除。`}恢复后才能编辑或继续流转。
          </p>
        </div>

        <div class="mt-3.5 flex items-start gap-4">
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class={cn('inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium', typeTone[pv.type] || 'bg-muted text-muted-foreground')}>{ctx.typeLabel(pv.type)}</span>
              <b class="font-mono text-[16px] text-foreground">{pv.doc_no}</b>
              <Badge variant="secondary">{ctx.statusLabel(pv.type, pv.status)}</Badge>
            </div>
            <div class="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">
              {pv.customer_name || pvPayload.customer || '未填客户'} · {pv.doc_date} · 制单 {pv.owner_name || pv.owner_username || '—'} · 主体 {pv.company_name || '—'}
            </div>
            {#if pv.parent}
              <div class="mt-0.5 text-[12px] text-muted-foreground">上游单据：{ctx.typeLabel(pv.parent.type)} {pv.parent.doc_no}</div>
            {/if}
          </div>
          <div class="shrink-0 text-right">
            <div class="text-[11.5px] text-muted-foreground">金额</div>
            <div class="text-[20px] font-bold tabular-nums text-foreground">￥{ctx.fmt(pv.amount)}</div>
          </div>
        </div>

        <div class="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-lg border border-border bg-muted/40 px-3.5 py-3 sm:grid-cols-3">
          {#each [
            ['客户', pv.customer_name || pvPayload.customer || '未填客户'],
            ['联系人', (pvPayload.cust && (pvPayload.cust.contact || pvPayload.cust.rep)) || pv.customer_contact || '—'],
            ['电话', (pvPayload.cust && pvPayload.cust.phone) || pv.customer_phone || '—'],
            ['地址', (pvPayload.cust && pvPayload.cust.addr) || pv.customer_addr || '—'],
            ['交货 / 有效期', (pvPayload.terms && (pvPayload.terms.delivery || pvPayload.terms.validDays)) || (pvPayload.validDays ? pvPayload.validDays + ' 天' : '—')],
            ['税率', pvPayload.taxRate != null ? pvPayload.taxRate + '%' : '—'],
          ] as [k, v] (k)}
            <div class="min-w-0">
              <div class="text-[11px] text-muted-foreground">{k}</div>
              <div class="truncate text-[12.5px] text-foreground" title={String(v)}>{v}</div>
            </div>
          {/each}
        </div>

        <div class="mt-4 flex items-center gap-2">
          <span class="text-[13px] font-semibold text-foreground">明细</span>
          <Badge variant="secondary">{pvItems.length} 行</Badge>
        </div>
        <div class="mt-2 overflow-hidden rounded-lg border border-border">
          <table class={tableCls}>
            <thead>
              <tr>
                <th class={cn(thCls, 'w-10 text-center')}>#</th>
                <th class={thCls}>品名</th>
                <th class={thCls}>规格型号</th>
                <th class={cn(thCls, 'w-[70px] text-center')}>数量</th>
                {#if pv.type === 'delivery'}
                  <th class={cn(thCls, 'w-[70px] text-center')}>单位</th>
                {:else}
                  <th class={cn(thRightCls, 'w-[100px]')}>单价</th>
                  <th class={cn(thRightCls, 'w-[110px]')}>金额</th>
                {/if}
              </tr>
            </thead>
            <tbody>
              {#each pvItems as it, i}
                <tr>
                  <td class={cn(tdCls, 'text-center tabular-nums text-muted-foreground')}>{i + 1}</td>
                  <td class={tdCls}>{it.name}</td>
                  <td class={cn(tdCls, 'text-foreground/80')}>{it.spec}</td>
                  <td class={cn(tdCls, 'text-center tabular-nums')}>{it.qty}</td>
                  {#if pv.type === 'delivery'}
                    <td class={cn(tdCls, 'text-center')}>{it.unit || ''}</td>
                  {:else}
                    <td class={tdRightCls}>￥{ctx.fmt(it.price)}</td>
                    <td class={tdRightCls}>￥{ctx.fmt((Number(it.qty) || 0) * (Number(it.price) || 0))}</td>
                  {/if}
                </tr>
              {:else}
                <tr><td colspan="6" class="p-3"><Empty title="没有明细" /></td></tr>
              {/each}
            </tbody>
          </table>
        </div>

        {#if pv.type !== 'delivery'}
          <div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span class="text-muted-foreground">大写：{ctx.cnyUpper(pv.amount)}</span>
            <span class="text-foreground/80">合计 <span class="ml-1 text-[15px] font-bold tabular-nums text-foreground">￥{ctx.fmt(pv.amount)}</span></span>
          </div>
        {/if}
        {#if pv.remark || pvPayload.remark}
          <p class="mt-2 text-[12px] text-muted-foreground">备注：{pv.remark || pvPayload.remark}</p>
        {/if}

        <div class="mt-4 flex items-center gap-2">
          <span class="text-[13px] font-semibold text-foreground">附件</span>
          <Badge variant="secondary">{(pv.files || []).length} 个</Badge>
        </div>
        <div class="mt-2 space-y-1.5">
          {#each pv.files || [] as f (f.id)}
            <div class="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2">
              <div class="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground">{fileMark(f)}</div>
              <div class="min-w-0 flex-1">
                <div class="truncate text-[12.5px] text-foreground">{f.name}</div>
                <div class="text-[11px] tabular-nums text-muted-foreground">{kb(f.size)}</div>
              </div>
              <Button variant="outline" size="xs" href={ctx.fileUrl(f.id)}>查看</Button>
            </div>
          {:else}
            <div class="text-[12px] text-muted-foreground">没有附件</div>
          {/each}
        </div>
      {/if}

      {#snippet footer()}
        <Button onclick={() => (preview = null)}>关闭</Button>
      {/snippet}
    </Dialog>
  {/if}
</div>
