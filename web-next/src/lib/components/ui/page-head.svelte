<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    title = '',
    desc = '',
    children,
  }: { class?: string; title?: string; desc?: string; children?: Snippet } = $props();
</script>

<div class={cn('mb-4 flex flex-wrap items-start justify-between gap-3', className)}>
  <div class="min-w-0">
    <h2 class="text-[21px] font-semibold leading-tight tracking-tight text-foreground">{title}</h2>
    {#if desc}<p class="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{desc}</p>{/if}
  </div>
  {#if children}
    <div class="flex flex-wrap items-center gap-2">{@render children()}</div>
  {/if}
</div>
