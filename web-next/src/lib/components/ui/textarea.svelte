<script lang="ts">
  import { cn } from '$lib/utils.js';
  let {
    value = $bindable(''),
    class: cls = '',
    rows = 4,
    ...rest
  }: any = $props();
</script>

<textarea
  bind:value
  rows={rows}
  class={cn(
    'w-full resize-y rounded-lg border border-border bg-card px-2.5 py-2 text-[13px] leading-relaxed text-foreground shadow-[inset_0_1px_1px_rgba(15,23,42,.03)] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-60',
    cls,
  )}
  {...rest}
></textarea>
