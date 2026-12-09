<script lang="ts">
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    value = $bindable(''),
    options = [] as { value: string; label: string }[],
    size = 'default',
    onchange,
  }: {
    class?: string;
    value?: string;
    options?: { value: string; label: string }[];
    size?: 'default' | 'sm';
    onchange?: (v: string) => void;
  } = $props();
</script>

<div
  class={cn(
    'inline-flex items-center gap-0.5 rounded-[9px] border border-border bg-secondary/70 p-[3px]',
    className,
  )}
>
  {#each options as it (it.value)}
    <button
      type="button"
      class={cn(
        'rounded-[7px] font-medium text-muted-foreground transition-colors',
        size === 'sm' ? 'h-6 px-2.5 text-[12px]' : 'h-7 px-3 text-[12.5px]',
        'hover:text-foreground',
        value === it.value && 'bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.1)]',
      )}
      onclick={() => {
        value = it.value;
        onchange?.(it.value);
      }}
    >
      {it.label}
    </button>
  {/each}
</div>
