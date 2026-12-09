<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '$lib/utils.js';

  let {
    class: className = '',
    for: htmlFor = '',
    children,
    ...rest
  }: {
    class?: string;
    for?: string;
    children?: Snippet;
    [key: string]: any;
  } = $props();
</script>

<label
  for={htmlFor}
  class={cn('text-[12.5px] font-medium text-foreground/80', className)}
  {...rest}
>
  {@render children?.()}
</label>
