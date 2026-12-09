<script lang="ts">
  /* 页面头：和老 ui.js 的 pageHead() 输出逐字一致（.page-head > div + h2/desc + .actions） */
  import type { Snippet } from 'svelte';

  let {
    title = '',
    desc = '',
    actions,
    raw = false,
  }: {
    title?: string;
    desc?: string;
    /** 右侧内容；raw=true 时不再包 .actions（用于放一段提示小字） */
    actions?: Snippet;
    raw?: boolean;
  } = $props();
</script>

<div class="page-head">
  <div>
    <h2>{@html title}</h2>
    {#if desc}<div class="desc">{@html desc}</div>{/if}
  </div>
  {#if actions}
    {#if raw}
      {@render actions()}
    {:else}
      <div class="actions">{@render actions()}</div>
    {/if}
  {/if}
</div>
