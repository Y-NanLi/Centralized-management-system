<script lang="ts">
  /* 文件盖章 · Svelte 5（章图处理与盖章弹窗仍复用老模块，见下方 legacy()） */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, onReady }: { ctx: Ctx; params?: URLSearchParams; onReady?: () => void } = $props();

  const isAdmin = $derived(ctx.state.user?.role === 'admin');
  const canManage = (s: any) => isAdmin || Number(s.owner_id) === Number(ctx.state.user?.id);
  const canUseDoc = (d: any) => isAdmin || Number(d.owner_id) === Number(ctx.state.user?.id);
  const sizeText = (n: any) => (Number(n) >= 1048576
    ? `${(Number(n) / 1048576).toFixed(1)} MB`
    : `${Math.max(1, Math.round(Number(n) / 1024))} KB`);

  let stamps = $state<any[]>([]);
  let docs = $state<any[]>([]);
  let loading = $state(true);
  let libOpen = $state(false);
  let renameStamp = $state<any>(null);
  let renameName = $state('');
  let renameDoc = $state<any>(null);
  let renameDocTitle = $state('');

  /* 老模块：prepareStamp / uploadStamps / cropForm / stampForm 都在 web/assets/js/pages/stamps.js 里，
     和老路由用的是同一份实例（同一个 state、同一个 api）。 */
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
      name: (done ? (d.result_file_name || d.file_name) : d.file_name) || d.title || '合同.pdf',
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
    if (!name) { ctx.toast('名称不能为空', true); return; }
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
    if (!title) { ctx.toast('名称不能为空', true); return; }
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

<PageHead title="文件盖章" desc="电子章全系统共用；客户发来的合同在这里上传后，选一枚章盖单章或骑缝章，盖完可直接下载">
  {#snippet actions()}
    <label class="btn primary" for="upStampFile">+ 上传电子章（可多选）</label>
    <input type="file" id="upStampFile" multiple accept="image/png,image/jpeg,image/webp" hidden onchange={onUploadStamps} />
  {/snippet}
</PageHead>

<div class="card">
  <div class="toolbar stamp-lib-head" title="点这里展开或收起章库" role="presentation" onclick={toggleLib}>
    <span class="stamp-lib-caret" style:transform={libOpen ? '' : 'rotate(-90deg)'}>▾</span>
    <span>电子章库 · 共 <b>{stamps.length}</b> 枚</span>
    <div class="spacer"></div>
    <span class="tiny">上传时会自动去白底、裁掉空白边，统一成透明 PNG</span>
    <span class="stamp-lib-toggle">{libOpen ? '收起' : '展开'}</span>
  </div>
  {#if libOpen}
    <div style="padding:0 16px 16px">
      {#if stamps.length}
        <div class="stamp-grid">
          {#each stamps as s (s.id)}
            <div class="stamp-card">
              <div class="stamp-thumb" title="点击预览章图" role="presentation" onclick={() => previewStamp(s)}>
                <img src={ctx.fileUrl(s.file_id)} alt={s.name} loading="lazy" />
              </div>
              <div class="stamp-meta">
                <b title={s.name}>{s.name}</b>
                <span>
                  {isAdmin ? `上传人：${s.owner_name || s.owner_username || '—'} · ` : ''}{String(s.created_at || '').slice(0, 10)}
                </span>
              </div>
              {#if canManage(s)}
                <div class="stamp-acts">
                  <button class="btn sm" onclick={() => askRenameStamp(s)}>重命名</button>
                  <button class="btn sm" onclick={() => crop(s)}>裁剪</button>
                  <label class="btn sm" for={`img${s.id}`}>换图</label>
                  <input type="file" id={`img${s.id}`} accept="image/png,image/jpeg,image/webp" hidden onchange={(e) => changeImage(s, e)} />
                  <button class="btn sm danger" onclick={() => delStamp(s)}>删除</button>
                </div>
              {:else}
                <div class="tiny" style="margin-top:8px">仅上传人和管理员可修改 / 删除</div>
              {/if}
            </div>
          {/each}
        </div>
      {:else}
        <div class="empty"><b>还没有共享电子章</b>点右上角上传，报价单和合同盖章时就能选择</div>
      {/if}
    </div>
  {/if}
</div>

<div class="card" style="margin-top:16px">
  <div class="card-sub" style="padding:14px 16px 0">
    <b>合同盖章（{docs.length}）</b>
    <div class="tiny" style="margin-top:4px">
      上传客户发来的合同 PDF → 选章 → 盖单章或骑缝章；文件保存在上传人自己的文件库里，可重命名、可下载。只支持 PDF，Word 请先另存为 PDF。
    </div>
  </div>
  <div class="toolbar" style="padding:10px 16px">
    <label class="btn primary" for="upPdfFile">+ 上传待盖章 PDF</label>
    <input type="file" id="upPdfFile" multiple accept="application/pdf,.pdf" hidden onchange={onUploadPdfs} />
  </div>
  <table class="tb">
    <thead>
      <tr>
        <th>文件</th>
        <th>页数</th>
        {#if isAdmin}<th>上传人</th>{/if}
        <th>状态</th>
        <th>操作</th>
      </tr>
    </thead>
    <tbody>
      {#each docs as d (d.id)}
        <tr>
          <td><b>{d.title}</b><div class="tiny">{d.file_name} · {sizeText(d.file_size)}</div></td>
          <td class="tiny">{d.pages || '—'} 页</td>
          {#if isAdmin}<td class="tiny">{d.owner_name || d.owner_username || '—'}</td>{/if}
          <td class="tiny">
            {#if d.result_file_id}
              <span class="badge accepted">已盖章</span>
              <div class="tiny" style="margin-top:4px">
                {d.stamp_name || ''} · {d.mode === 'seam' ? '骑缝章' : '单章'} · {String(d.stamped_at || '').slice(0, 16).replace('T', ' ')}
              </div>
            {:else}
              <span class="badge closed">待盖章</span>
            {/if}
          </td>
          <td class="nowrap">
            <a href="#" onclick={(e) => { e.preventDefault(); previewDoc(d); }}>预览</a>
            {#if canUseDoc(d)}
              <a href="#" style="margin-left:8px" onclick={(e) => { e.preventDefault(); stampDoc(d, 'single'); }}>盖章</a>
              <a href="#" style="margin-left:8px" onclick={(e) => { e.preventDefault(); stampDoc(d, 'seam'); }}>盖骑缝章</a>
              <a href="#" style="margin-left:8px" onclick={(e) => { e.preventDefault(); askRenameDoc(d); }}>重命名</a>
              <a href={`/api/stampdocs/${d.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`} style="margin-left:8px">下载</a>
              <a href="#" style="color:#c0392b;margin-left:8px" onclick={(e) => { e.preventDefault(); delDoc(d); }}>删除</a>
            {:else}
              <a href={`/api/stampdocs/${d.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`} style="margin-left:8px">下载</a>
            {/if}
          </td>
        </tr>
      {:else}
        {#if !loading}
          <tr>
            <td colspan={isAdmin ? 5 : 4}>
              <div class="empty"><b>还没有上传合同</b>点上面「上传待盖章 PDF」，上传后就能盖单章或骑缝章</div>
            </td>
          </tr>
        {/if}
      {/each}
    </tbody>
  </table>
</div>

{#if renameStamp}
  <Modal title="重命名电子章" onclose={() => { renameStamp = null; }}>
    <div class="field" style="margin:0"><label>名称</label><input class="input" maxlength="40" bind:value={renameName} /></div>
    {#snippet footer()}
      <button class="btn" onclick={() => { renameStamp = null; }}>取消</button>
      <button class="btn primary" onclick={doRenameStamp}>保存</button>
    {/snippet}
  </Modal>
{/if}

{#if renameDoc}
  <Modal title="重命名" onclose={() => { renameDoc = null; }}>
    <div class="field" style="margin:0"><label>名称</label><input class="input" maxlength="80" bind:value={renameDocTitle} /></div>
    {#snippet footer()}
      <button class="btn" onclick={() => { renameDoc = null; }}>取消</button>
      <button class="btn primary" onclick={doRenameDoc}>保存</button>
    {/snippet}
  </Modal>
{/if}
