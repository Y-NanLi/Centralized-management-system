<script lang="ts">
  /* 客户详情 · Svelte 5 */
  import { untrack } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '../lib/PageHead.svelte';
  import Modal from '../lib/Modal.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params: URLSearchParams; onReady?: () => void } = $props();

  const me = $derived(ctx.state.user);
  const id = untrack(() => params.get('id'));
  const owner = untrack(() => (ctx.state.user?.role === 'admin' ? params.get('owner') || '' : ''));

  let d = $state<any>(null);
  let error = $state('');
  let loading = $state(true);

  let editing = $state<any>(null);
  let cf = $state({ name: '', contact: '', phone: '', fax: '', addr: '', tax_no: '', note: '' });
  let saving = $state(false);

  let fileInput: HTMLInputElement | undefined = $state();
  let dragOn = $state(false);

  const canManage = $derived(!!d && (me?.role === 'admin' || Number(d.created_by) === Number(me?.id)));
  const subLine = $derived(d ? [d.addr, d.contact, d.phone].filter(Boolean).join(' · ') : '');

  async function load() {
    loading = true; error = '';
    try {
      d = await ctx.api('/customers/' + id);
    } catch (e: any) {
      error = String(e?.message || e || '加载失败');
    } finally {
      loading = false;
      onReady?.();
    }
  }

  $effect(() => { load(); });

  function openEdit() {
    cf = {
      name: String(d.name || ''), contact: String(d.contact || ''), phone: String(d.phone || ''),
      fax: String(d.fax || ''), addr: String(d.addr || ''), tax_no: String(d.tax_no || ''), note: String(d.note || ''),
    };
    editing = d;
  }

  async function save() {
    saving = true;
    try {
      await ctx.api('/customers/' + d.id, { method: 'PUT', body: { ...cf } });
      ctx.state.customers = await ctx.api('/customers');
      editing = null;
      ctx.toast('已保存');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      saving = false;
    }
  }

  async function removeFile(f: any) {
    if (!(await ctx.confirmBox('从客户档案移除该附件？文件仍保留在文件库。'))) return;
    try {
      await ctx.api(`/customers/${d.id}/files/${f.id}`, { method: 'DELETE' });
      ctx.toast('已移除');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function upload(files: FileList | File[] | null) {
    const arr = Array.from(files || []);
    if (!arr.length) return;
    const fd = new FormData();
    arr.forEach((f) => fd.append('file', f));
    try {
      await ctx.api('/customers/' + d.id + '/files', { method: 'POST', body: fd });
      ctx.toast('已上传 ' + arr.length + ' 个文件');
      await load();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  function onPick(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const files = input.files;
    input.value = '';
    upload(files);
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    dragOn = false;
    if (e.dataTransfer && e.dataTransfer.files.length) upload(e.dataTransfer.files);
  }

  function fileMark(f: any) {
    if (/^image\//.test(f.mime || '')) return 'IMG';
    return String((f.name || '').split('.').pop() || 'FILE').slice(0, 4).toUpperCase();
  }

  function stampOf(v: any) { return String(v || '').slice(0, 16).replace('T', ' '); }
</script>

{#if error}
  <div class="card"><div class="empty"><b>加载失败</b>{error}</div></div>
{:else if loading && !d}
  <div class="card"><div class="empty" style="padding:24px">正在加载客户…</div></div>
{:else if d}
  <PageHead title={d.name} desc={subLine}>
    {#snippet actions()}
      {#if owner}
        <button class="btn" onclick={openEdit}>编辑资料</button>
        <div class="tiny">查看成员客户时不提供新建单据入口</div>
      {:else}
        <button class="btn" onclick={openEdit}>编辑资料</button>
        <button class="btn primary" onclick={() => ctx.nav('#/doc/new?type=quote')}>给该客户报价</button>
        <button class="btn" onclick={() => ctx.nav('#/doc/new?type=contract')}>新建合同</button>
      {/if}
    {/snippet}
  </PageHead>

  <div class="stat-grid" style="grid-template-columns:repeat(4,1fr)">
    <div class="stat"><div class="k">单据总数</div><div class="v">{d.stats.documents}</div><div class="bar"></div></div>
    <div class="stat"><div class="k">合同金额</div><div class="v">￥{ctx.fmt(d.stats.contract_amount)}</div><div class="bar"></div></div>
    <div class="stat"><div class="k">报价单</div><div class="v">{d.stats.quote_count}</div><div class="bar"></div></div>
    <div class="stat"><div class="k">送货单</div><div class="v">{d.stats.delivery_count}</div><div class="bar"></div></div>
  </div>

  <div class="card" style="margin-top:14px">
    <h3>客户备注</h3>
    {#if d.note}
      <div style="white-space:pre-wrap;line-height:1.85;font-size:14px">{d.note}</div>
    {:else}
      <div class="empty" style="padding:16px">还没有备注，点右上角“编辑资料”添加付款方式、账期、成本加点等信息</div>
    {/if}
  </div>

  <div class="card" style="margin-top:14px">
    <h3>客户附件 <span class="tiny">付款资料 / 客户信息 / 合同扫描件等</span></h3>
    <div class="files">
      {#each d.files || [] as f (f.id)}
        <div class="file-row">
          <div class="fi">{fileMark(f)}</div>
          <div class="t"><b>{f.name}</b><span>{(Number(f.size) / 1024).toFixed(0)} KB · {stampOf(f.created_at)}</span></div>
          <a class="btn sm" href={ctx.fileUrl(f.id)} target="_blank">查看</a>
          <a class="btn sm" href={`/api/files/${f.id}/download?token=${encodeURIComponent(ctx.state.token || '')}`}>下载</a>
          {#if canManage}
            <button class="btn sm danger" onclick={() => removeFile(f)}>移除</button>
          {/if}
        </div>
      {:else}
        <div class="empty" style="padding:14px">还没有附件</div>
      {/each}
    </div>
    {#if canManage}
      <div
        class="drop"
        class:on={dragOn}
        style="margin-top:12px"
        role="button"
        tabindex="0"
        onclick={() => fileInput?.click()}
        ondragover={(e) => { e.preventDefault(); dragOn = true; }}
        ondragleave={() => { dragOn = false; }}
        ondrop={onDrop}
      >点击或拖入文件上传（单个 ≤ 100MB）</div>
      <input bind:this={fileInput} type="file" multiple hidden onchange={onPick} />
    {/if}
  </div>

  <div class="card" style="margin-top:14px">
    <h3>往来单据</h3>
    <table class="tb">
      <thead><tr><th>类型</th><th>编号</th><th>标题</th><th class="right">金额</th><th>状态</th><th>日期</th></tr></thead>
      <tbody>
        {#each d.documents as x (x.id)}
          <tr class="clickable" onclick={() => ctx.nav('#/doc?id=' + x.id)}>
            <td><span class="type-tag {x.type}">{ctx.typeLabel(x.type)}</span></td>
            <td class="mono">{x.doc_no}</td>
            <td>{x.title}</td>
            <td class="right">￥{ctx.fmt(x.amount)}</td>
            <td><span class="badge {x.status}">{ctx.statusLabel(x.type, x.status)}</span></td>
            <td class="tiny">{x.doc_date}</td>
          </tr>
        {:else}
          <tr><td colspan="6"><div class="empty">还没有单据</div></td></tr>
        {/each}
      </tbody>
    </table>
  </div>
{/if}

{#if editing}
  <Modal title="编辑客户" wide={true} onclose={() => { editing = null; }}>
    <div class="grid2">
      <div class="field"><label>客户名称 *</label><input class="input" bind:value={cf.name} /></div>
      <div class="field"><label>联系人</label><input class="input" bind:value={cf.contact} /></div>
      <div class="field"><label>电话</label><input class="input" bind:value={cf.phone} /></div>
      <div class="field"><label>传真</label><input class="input" bind:value={cf.fax} /></div>
      <div class="field" style="grid-column:1/-1"><label>地址</label><input class="input" bind:value={cf.addr} /></div>
      <div class="field"><label>税号</label><input class="input" bind:value={cf.tax_no} /></div>
      <div class="field" style="grid-column:1/-1">
        <label>备注</label>
        <textarea class="input" rows="4" style="min-height:90px;resize:vertical" placeholder="例如：付款方式、账期、成本加点、开票要求等" bind:value={cf.note}></textarea>
      </div>
    </div>
    {#snippet footer()}
      <button class="btn" onclick={() => { editing = null; }}>取消</button>
      <button class="btn primary" disabled={saving} onclick={save}>保存</button>
    {/snippet}
  </Modal>
{/if}
