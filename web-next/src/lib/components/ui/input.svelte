<script lang="ts">
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    value = $bindable(''),
    type = 'text',
    placeholder = '',
    disabled = false,
    ...rest
  }: {
    class?: string;
    value?: string | number;
    type?: string;
    placeholder?: string;
    disabled?: boolean;
    [key: string]: any;
  } = $props();
</script>

<input
  {type}
  {placeholder}
  {disabled}
  bind:value
  class={cn(
    'h-9 w-full rounded-[7px] border border-input bg-card px-3 text-[13px] text-foreground',
    'placeholder:text-muted-foreground/70',
    'transition-[border-color,box-shadow] duration-150',
    'focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/15',
    'disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70',
    className,
  )}
  {...rest}
/>
