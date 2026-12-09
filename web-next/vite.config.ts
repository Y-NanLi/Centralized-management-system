import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

/* 试点包：Svelte 5 + Vite + TS，产出挂到 /assets/next/ 下，由老的 app.js 按需动态 import。
   用 library 模式打包（入口 src/mount.ts，ES 输出），保证 mountDashboard 这个导出不会被摇掉；
   不压缩、不拆 chunk：产物入库后要能直接读懂，和 web/assets/js 里的风格保持一致。 */
const here = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root: here,
  base: '/assets/next/',
  plugins: [svelte()],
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
      fileName: () => 'dashboard.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
        assetFileNames: 'assets/[name][extname]',
      },
    },
  },
});
