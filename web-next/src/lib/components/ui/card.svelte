<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    padded = true,
    title = '',
    desc = '',
    children,
    headerAction,
    ...rest
  }: {
    class?: string;
    /** false 时自己做内边距（比如整块表格铺满卡片） */
    padded?: boolean;
    /** 卡片标题；填了之后自动带一条分隔线和标题区 */
    title?: string;
    desc?: string;
    children?: Snippet;
    headerAction?: Snippet;
    [key: string]: any;
  } = $props();
</script>

<div
  class={cn(
    'rounded-lg border border-white/70 bg-white/62 backdrop-blur-xl shadow-[0_12px_34px_-20px_rgba(15,23,42,.3),0_1px_2px_rgba(16,24,40,.04)]',
    padded && !title && !desc && 'p-[18px]',
    className,
  )}
  {...rest}
>
  {#if title || desc || headerAction}
    <div class="flex items-start gap-3 border-b border-border px-[18px] py-3.5">
      <div class="min-w-0 flex-1">
        {#if title}<div class="text-[13.5px] font-semibold text-foreground">{title}</div>{/if}
        {#if desc}<div class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">{desc}</div>{/if}
      </div>
      {@render headerAction?.()}
    </div>
    <div class="p-[18px]">{@render children?.()}</div>
  {:else}
    {@render children?.()}
  {/if}
</div>
