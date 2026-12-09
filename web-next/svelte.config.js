import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: vitePreprocess(),
  compilerOptions: {
    /* 试点包用自己的 runes 写法，保留 DOM 里的调试注释方便对照老实现 */
    dev: false,
  },
};
