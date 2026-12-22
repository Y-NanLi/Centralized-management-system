/* 把离线客户端 exe 的服务端代码 + 入口（tools/client/entry.mjs 及其引用的 src/）打成单个 CJS 文件
   web/assets/client/main.cjs。产物入库，主站「生成客户端」时直接把它塞进 node.exe 的 SEA 载荷，
   Docker 等生产环境不用装 esbuild。改 src/ 或入口后执行 npm run build:client 重新打包。 */
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = path.join(ROOT, 'web', 'assets', 'client', 'main.cjs');
const HEAD = '/* 由 tools/client/build.mjs 从 tools/client/entry.mjs 打包生成（离线客户端的服务端 + 入口），改源码请改 src/ 或 tools/client/entry.mjs 后执行 npm run build:client，不要直接改本文件 */';

fs.mkdirSync(path.dirname(OUT), { recursive: true });
await esbuild.build({
  entryPoints: [path.join(ROOT, 'tools', 'client', 'entry.mjs')],
  outfile: OUT,
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node22',
  external: ['postject'], /* 只在主站生成 exe 时动态 import，离线客户端里用不到 */
  minify: false,
  legalComments: 'none',
  banner: { js: HEAD },
  logOverride: { 'empty-import-meta': 'silent' },
  logLevel: 'warning',
});
const size = fs.statSync(OUT).size;
console.log(`离线客户端主程序打包完成：web/assets/client/main.cjs（${(size / 1024).toFixed(1)} KB）`);