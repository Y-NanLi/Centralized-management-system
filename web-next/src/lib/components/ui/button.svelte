<script lang="ts" module>
  /* 变体表手写，不引 tailwind-variants：那套运行时会跟着每个页面 chunk 走一遍，
     产物从 240KB 掉到几十 KB，样式效果完全一样。 */
  const base =
    'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-[13px] font-medium ' +
    'transition-[color,background-color,border-color,box-shadow] duration-150 ' +
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-1 ' +
    'disabled:pointer-events-none disabled:opacity-50 select-none';

  export const buttonVariants = {
    default: 'bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(16,24,40,.08)] hover:bg-primary/92',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
    outline: 'border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.04)] hover:bg-muted',
    ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
    destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
    link: 'text-primary underline-offset-4 hover:underline',
  } as const;

  export const buttonSizes = {
    default: 'h-9 px-3.5',
    sm: 'h-8 rounded-[7px] px-2.5 text-[12.5px]',
    xs: 'h-7 rounded-[6px] px-2 text-[12px]',
    lg: 'h-10 rounded-[10px] px-5 text-[13.5px]',
    icon: 'h-9 w-9',
    'icon-sm': 'h-7 w-7 rounded-[6px]',
  } as const;

  export type ButtonVariant = keyof typeof buttonVariants;
  export type ButtonSize = keyof typeof buttonSizes;

  export function buttonClass(variant: ButtonVariant | undefined, size: ButtonSize | undefined, extra = '') {
    return [base, buttonVariants[variant || 'default'], buttonSizes[size || 'default'], extra]
      .filter(Boolean)
      .join(' ');
  }
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    class: className = '',
    variant = 'default' as ButtonVariant,
    size = 'default' as ButtonSize,
    href = '',
    type = 'button',
    disabled = false,
    children,
    onclick,
    ...rest
  }: {
    class?: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    href?: string;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    children?: Snippet;
    onclick?: (e: MouseEvent) => void;
    [key: string]: any;
  } = $props();

  const cls = $derived(buttonClass(variant, size, className));
</script>

{#if href}
  <a {href} class={cls} {...rest}>{@render children?.()}</a>
{:else}
  <button {type} {disabled} class={cls} {onclick} {...rest}>{@render children?.()}</button>
{/if}
