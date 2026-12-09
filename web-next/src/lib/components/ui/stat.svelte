<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    label = '',
    value = '',
    sub = '',
    tone = 'primary',
    children,
  }: {
    class?: string;
    label?: string;
    value?: string | number;
    sub?: string;
    tone?: 'primary' | 'warning' | 'success' | 'muted';
    children?: Snippet;
  } = $props();

  const bar = $derived(
    tone === 'warning'
      ? 'from-warning/85 via-warning/15 to-transparent'
      : tone === 'success'
        ? 'from-success/85 via-success/15 to-transparent'
        : tone === 'muted'
          ? 'from-border via-border/40 to-transparent'
          : 'from-primary/80 via-primary/12 to-transparent',
  );
</script>

<div
  class={cn(
    'relative overflow-hidden rounded-lg border border-white/70 bg-white/62 backdrop-blur-xl shadow-[0_12px_34px_-20px_rgba(15,23,42,.3)] px-[18px] pb-4 pt-3.5',
    'shadow-[0_1px_2px_rgba(16,24,40,.04)] transition-shadow duration-150 hover:shadow-[0_4px_14px_-8px_rgba(16,24,40,.18)]',
    className,
  )}
>
  <div class="text-[12px] text-muted-foreground">{label}</div>
  <div class="mt-1.5 flex items-baseline gap-1 text-[27px] font-semibold leading-none tracking-tight text-foreground tabular-nums">
    {#if children}{@render children()}{:else}{value}{/if}
  </div>
  {#if sub}<div class="mt-1.5 text-[11.5px] text-muted-foreground">{sub}</div>{/if}
  <div class={cn('absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r', bar)}></div>
</div>
