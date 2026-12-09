<script lang="ts" module>
  export const badgeVariants = {
    default: 'border-transparent bg-primary/10 text-primary',
    secondary: 'border-transparent bg-secondary text-secondary-foreground',
    outline: 'border-border text-muted-foreground',
    success: 'border-transparent bg-success/12 text-success',
    warning: 'border-transparent bg-warning/14 text-warning',
    danger: 'border-transparent bg-destructive/10 text-destructive',
    info: 'border-transparent bg-[#2f6fd0]/10 text-[#2f6fd0]',
  } as const;

  export type BadgeVariant = keyof typeof badgeVariants;
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    variant = 'default' as BadgeVariant,
    dot = false,
    children,
    ...rest
  }: {
    class?: string;
    variant?: BadgeVariant;
    dot?: boolean;
    children?: Snippet;
    [key: string]: any;
  } = $props();
</script>

<span
  class={cn(
    'inline-flex items-center gap-1 whitespace-nowrap rounded-[6px] border px-2 py-0.5 text-[11.5px] font-medium leading-5 transition-colors',
    badgeVariants[variant],
    className,
  )}
  {...rest}
>
  {#if dot}<span class="size-1.5 rounded-full bg-current opacity-80"></span>{/if}
  {@render children?.()}
</span>
