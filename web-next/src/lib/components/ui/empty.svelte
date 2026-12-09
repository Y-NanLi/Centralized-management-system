<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    title = '还没有数据',
    desc = '',
    icon = false,
    children,
    ...rest
  }: {
    class?: string;
    title?: string;
    desc?: string;
    icon?: boolean;
    children?: Snippet;
    [key: string]: any;
  } = $props();
</script>

<div
  class={cn(
    'flex flex-col items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-muted/40 px-6 py-9 text-center',
    className,
  )}
  {...rest}
>
  {#if icon}
    <svg class="mb-1 size-7 text-muted-foreground/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M8 4v5" />
    </svg>
  {/if}
  <div class="text-[13px] font-medium text-foreground/70">{title}</div>
  {#if desc}<div class="max-w-[46ch] text-[12px] leading-relaxed text-muted-foreground">{desc}</div>{/if}
  {@render children?.()}
</div>
