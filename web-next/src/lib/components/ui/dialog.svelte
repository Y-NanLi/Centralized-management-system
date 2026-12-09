<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';
  import { cn } from '$lib/utils.js';

  let {
    open = true,
    title = '',
    desc = '',
    wide = false,
    onclose,
    children,
    footer,
  }: {
    open?: boolean;
    title?: string;
    desc?: string;
    wide?: boolean;
    onclose?: () => void;
    children?: Snippet;
    footer?: Snippet;
  } = $props();

  let box = $state<HTMLElement | null>(null);

  /* Esc 挂在 window 上：焦点可能还在触发按钮上，不能只靠卡片自身的 keydown */
  onMount(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onclose?.();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });
</script>

{#if open}
  <div
    class="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[#0b1220]/40 p-5 backdrop-blur-[3px]"
    role="presentation"
    onclick={(e) => {
      if (e.target === e.currentTarget) onclose?.();
    }}
  >
    <div
      class={cn(
        'my-auto w-full overflow-hidden rounded-xl border border-white/85 bg-white/82 backdrop-blur-2xl shadow-[0_30px_70px_-30px_rgba(15,23,42,.36),0_2px_6px_rgba(16,24,40,.06)]',
        wide ? 'max-w-[780px]' : 'max-w-[540px]',
      )}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      tabindex="-1"
      bind:this={box}
    >
      <div class="flex items-start gap-3 border-b border-border px-5 py-3.5">
        <div class="min-w-0 flex-1">
          <div class="text-[14.5px] font-semibold text-foreground">{title}</div>
          {#if desc}<div class="mt-0.5 text-[12px] text-muted-foreground">{desc}</div>{/if}
        </div>
        <button
          type="button"
          class="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label="关闭"
          onclick={() => onclose?.()}
        >
          <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>

      <div class="max-h-[calc(100vh-190px)] overflow-y-auto px-5 py-4 thin-scroll">
        {@render children?.()}
      </div>

      {#if footer}
        <div class="flex items-center justify-end gap-2 border-t border-border bg-muted/60 px-5 py-3">
          {@render footer()}
        </div>
      {/if}
    </div>
  </div>
{/if}
