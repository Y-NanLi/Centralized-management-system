import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

/* 试点包：Svelte 5 + Vite + TS，产出挂到 /assets/next/ 下，由老的 app.js 按名字动态 import。
   用 library 模式打包（入口 src/mount.ts，ES 输出），保证 mountPage 这个导出不会被摇掉；
   每页一个动态 import → 拆成 chunks/<页面名>.js，进哪页只下那一页；
   不压缩：产物入库后要能直接读懂，和 web/assets/js 里的风格保持一致。 */
const here = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: here,
  base: '/assets/next/',
  /* .field > label + input 是本项目既有的表单结构（label 不带 for，靠视觉分组），
     a11y 的 label/href 两类提示在这里必然刷屏，构建时过滤掉，其余警告照常输出 */
  /* tailwind-variants 里带 process.env.NODE_ENV 判断，浏览器没有 process，构建时直接定死 */
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  /* shadcn-svelte 的约定：组件里用 $lib 引公共模块 */
  resolve: {
    alias: {
      $lib: fileURLToPath(new URL('./src/lib', import.meta.url)),
      /* 图标表和老前端共用一份源码（web/assets/ts/icons.ts，tsc 也编它） */
      $icons: fileURLToPath(new URL('../web/assets/ts/icons.ts', import.meta.url)),
    },
  },
  plugins: [tailwindcss(), svelte({
    onwarn(w, handler) {
      if (String(w.code || '').startsWith('a11y')) return;
      handler(w);
    },
  })],
  build: {
    outDir: fileURLToPath(new URL('../web/assets/next', import.meta.url)),
    emptyOutDir: true,
    target: 'es2022',
    minify: false,
    sourcemap: false,
    cssCodeSplit: false,
    lib: {
      entry: fileURLToPath(new URL('./src/mount.ts', import.meta.url)),
      formats: ['es'],
      fileName: () => 'pages.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: false,
        /* 入口固定叫 pages.js；页面块放 chunks/ 下，都不带 hash（产物入库，服务端 .js 走 no-cache） */
        entryFileNames: 'pages.js',
        chunkFileNames: 'chunks/[name].js',
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
