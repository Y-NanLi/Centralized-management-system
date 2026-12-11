<script lang="ts">
  /* 勾选框：不用原生 input，省得各浏览器外观不一，也方便在卡片上叠加定位 */
  import { cn } from '$lib/utils.js';

  let {
    checked = false,
    indeterminate = false,
    disabled = false,
    label = '选择',
    class: className = '',
    onchange,
  }: {
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    label?: string;
    class?: string;
    onchange?: (v: boolean) => void;
  } = $props();
</script>

<button
  type="button"
  role="checkbox"
  aria-checked={indeterminate ? 'mixed' : checked}
  aria-label={label}
  {disabled}
  class={cn(
    'grid size-[19px] shrink-0 place-items-center overflow-hidden p-0 rounded-[6px] border transition-[background-color,border-color,box-shadow] duration-150',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40',
    checked || indeterminate
      ? 'border-primary bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(47,111,208,.28)]'
      : 'border-[#c6ccd8] bg-card shadow-[inset_0_1px_2px_rgba(16,24,40,.06)] hover:border-primary/55 hover:bg-card',
    disabled && 'cursor-not-allowed opacity-45',
    className,
  )}
  onclick={(e) => {
    e.stopPropagation();
    if (!disabled) onchange?.(!checked);
  }}
>
  {#if indeterminate}
    <svg class="size-[11px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true">
      <path d="M6 12h12" />
    </svg>
  {:else if checked}
    <svg class="size-[11px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="m5 12.6 4.3 4.4L19 6.6" />
    </svg>
  {/if}
</button>
