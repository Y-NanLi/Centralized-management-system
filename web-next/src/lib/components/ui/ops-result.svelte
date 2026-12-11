<script lang="ts">
  /* 批量操作结果条：成功几条 + 逐条列出没成功的名称与原因
     —— 一次删 20 个、只成了 5 个时，toast 装不下，改成常驻到用户点关闭 */
  let {
    title = '批量操作',
    done = 0,
    total = 0,
    unit = '个',
    failed = [],
    onclose,
  }: {
    title?: string;
    done?: number;
    total?: number;
    unit?: string;
    failed?: { id?: number; name?: string; reason: string }[];
    onclose?: () => void;
  } = $props();

  let copied = $state(false);

  const rows = $derived(failed || []);
  const failText = $derived(
    rows.map((x, i) => `${i + 1}. ${x.name || (x.id ? '#' + x.id : '未命名')} — ${x.reason}`).join('\n'),
  );

  async function copyAll() {
    try {
      await navigator.clipboard.writeText(failText);
      copied = true;
      setTimeout(() => (copied = false), 2000);
    } catch {
      copied = false;
    }
  }
</script>

{#if rows.length}
  <div
    class="rounded-xl border border-destructive/35 bg-destructive/[.045] px-3.5 py-3 text-[12.5px]"
    role="alert"
    aria-label="批量操作结果"
  >
    <div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
      <span class="inline-flex size-[18px] shrink-0 items-center justify-center rounded-full bg-destructive/12 text-[11px] font-bold text-destructive">!</span>
      <span class="font-medium text-foreground">
        {title}：成功 {done} {unit}，{rows.length} {unit}没成功
      </span>
      {#if total > done + rows.length}
        <span class="text-muted-foreground">（另有 {total - done - rows.length} {unit}未处理）</span>
      {/if}
      <div class="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          class="rounded-[6px] border border-border bg-card px-2 py-1 text-[11.5px] text-foreground/75 transition-colors hover:text-foreground"
          onclick={copyAll}
        >{copied ? '已复制' : '复制清单'}</button>
        <button
          type="button"
          class="rounded-[6px] px-2 py-1 text-[11.5px] text-muted-foreground transition-colors hover:text-foreground"
          onclick={onclose}
        >关闭</button>
      </div>
    </div>
    <ul class="thin-scroll mt-2 max-h-[190px] space-y-1 overflow-y-auto pr-1">
      {#each rows as x, i (x.id ?? i)}
        <li class="flex items-start gap-2 rounded-md bg-card/70 px-2 py-1.5">
          <span class="mt-[1px] w-[18px] shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">{i + 1}</span>
          <span class="min-w-0 flex-1">
            <b class="block truncate font-medium text-foreground" title={x.name || ''}>{x.name || (x.id ? '#' + x.id : '未命名')}</b>
            <span class="mt-0.5 block text-[11.5px] leading-relaxed text-destructive/90">{x.reason}</span>
          </span>
        </li>
      {/each}
    </ul>
  </div>
{/if}
