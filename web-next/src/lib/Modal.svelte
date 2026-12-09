<script lang="ts">
  /* 弹窗：复刻 core.js modal() 的 DOM（.overlay > .modal[.wide] > .m-head/.m-body/.m-foot），
     样式不用动。关闭方式：右上角 ×、点遮罩、Esc、footer 里的关闭按钮。 */
  import type { Snippet } from 'svelte';

  let {
    title = '',
    wide = false,
    onclose,
    children,
    footer,
  }: {
    title?: string;
    wide?: boolean;
    onclose: () => void;
    children: Snippet;
    footer?: Snippet;
  } = $props();

  function onKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') onclose();
  }
</script>

<svelte:window onkeydown={onKeydown} />

<div
  class="overlay"
  role="presentation"
  onclick={(e) => { if (e.target === e.currentTarget) onclose(); }}
>
  <div class="modal {wide ? 'wide' : ''}" role="dialog" aria-modal="true">
    <div class="m-head">
      <h3>{@html title}</h3>
      <div class="x" role="button" tabindex="-1" aria-label="关闭" onclick={onclose}>×</div>
    </div>
    <div class="m-body">{@render children()}</div>
    <div class="m-foot">
      {#if footer}
        {@render footer()}
      {:else}
        <button class="btn" onclick={onclose}>关闭</button>
      {/if}
    </div>
  </div>
</div>
