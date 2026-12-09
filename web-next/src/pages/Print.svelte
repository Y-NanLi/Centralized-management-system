<script lang="ts">
  /* 打印视图 · 工具条走 shadcn 组件，A4 纸面仍由老的 print.js 生成（三套模板没动） */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import Button from '$lib/components/ui/button.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Empty from '$lib/components/ui/empty.svelte';

  let { ctx, params, onReady }: { ctx: Ctx; params?: URLSearchParams; onReady?: () => void } = $props();

  let sheet = $state('');
  let fname = $state('');
  let title = $state('打印');
  let err = $state('');
  let doc: any = null;

  let coreCache: any = null;
  let printCache: any = null;
  async function legacyCore() {
    if (!coreCache) coreCache = await import(/* @vite-ignore */ '/assets/' + 'js/core.js');
    return coreCache;
  }
  async function legacyPrint() {
    if (!printCache) printCache = await import(/* @vite-ignore */ '/assets/' + 'js/print.js');
    return printCache;
  }

  async function printNow() {
    const core = await legacyCore();
    core.withDocFileTitle(fname, () => window.print());
  }

  function back() {
    if (doc && doc.id) ctx.nav('#/doc?id=' + doc.id);
    else ctx.nav('#/docs');
  }

  onMount(async () => {
    const id = params?.get('id') || '';
    if (!id) {
      err = '缺少单据编号';
      onReady?.();
      return;
    }
    try {
      const d = await ctx.api('/documents/' + id);
      doc = d;
      const co = (ctx.state.companies || []).find((c: any) => c.id === d.company_id) || (ctx.state.companies || [])[0];
      const mod = await legacyPrint();
      sheet = mod.sheetHtml(d, co);
      const custName = (d.payload && d.payload.cust && d.payload.cust.name) || d.customer_name || '';
      const core = await legacyCore();
      fname = core.docFileName(d.type, custName, d.doc_no);
      title = (core.typeLabel ? core.typeLabel(d.type) : '单据') + ' / 打印';
      document.title = fname;
    } catch (e: any) {
      err = e.message || String(e);
    }
    onReady?.();
  });
</script>

{#if err}
  <div class="ui-v2">
    <Card><Empty title="打印页读取失败" desc={err} icon /></Card>
  </div>
{:else if !sheet}
  <div class="ui-v2">
    <Card><Empty title="正在准备打印视图…" /></Card>
  </div>
{:else}
  <div class="print-wrap">
    <div class="print-bar no-print ui-v2">
      <Button onclick={printNow}>打印 / 另存为 PDF</Button>
      <Button variant="outline" onclick={back}>返回</Button>
      <div class="spacer"></div>
      <span class="text-[11.5px] text-muted-foreground">
        纸张 A4 · 纵向 · 缩放 100% · 页边距「无」· 关闭页眉页脚 · 默认文件名 <b class="text-foreground">{fname}</b>
      </span>
    </div>
    {@html sheet}
  </div>
{/if}
