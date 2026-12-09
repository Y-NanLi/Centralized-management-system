<script lang="ts">
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    value = $bindable(''),
    disabled = false,
    children,
    ...rest
  }: {
    class?: string;
    value?: string | number;
    disabled?: boolean;
    children?: any;
    [key: string]: any;
  } = $props();
</script>

<div class={cn('relative inline-flex items-center', className)}>
  <select
    bind:value
    {disabled}
    class={cn(
      'h-9 w-full appearance-none rounded-[7px] border border-input bg-card pl-3 pr-8 text-[13px] text-foreground',
      'transition-[border-color,box-shadow] duration-150',
      'focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/15',
      'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70',
    )}
    {...rest}
  >
    {@render children?.()}
  </select>
  <svg
    class="pointer-events-none absolute right-2.5 size-3.5 text-muted-foreground"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
</div>
