<script lang="ts">
  /* 多选操作条：三个列表页共用，选中后才出现，右侧放各自的批量按钮 */
  import type { Snippet } from 'svelte';

  let {
    count = 0,
    total = 0,
    unit = '项',
    onall,
    onclear,
    children,
  }: {
    count?: number;
    total?: number;
    unit?: string;
    onall?: () => void;
    onclear?: () => void;
    children?: Snippet;
  } = $props();
</script>

{#if count > 0}
  <div
    class="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-primary/30 bg-primary/[.055] px-3 py-2 text-[12.5px]"
    role="status"
    aria-label="多选操作"
  >
    <span class="font-medium text-foreground">已选 {count} {unit}</span>
    <button
      type="button"
      class="text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline disabled:opacity-50"
      onclick={onall}
      disabled={count >= total}
    >全选 {total} {unit}</button>
    <button
      type="button"
      class="text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline"
      onclick={onclear}
    >取消选择</button>
    <div class="ml-auto flex flex-wrap items-center gap-1.5">{@render children?.()}</div>
  </div>
{/if}
