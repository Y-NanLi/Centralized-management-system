/* 离线客户端的两份服务端产物（都入库，主站「生成客户端」时直接用，Docker 等生产环境不用装 esbuild）：
   1) web/assets/client/main.cjs —— 启动器：作为 node.exe 的 SEA 主脚本（拆 exe 尾部快照、解/热更新资源包、拉起本地服务）；
   2) web/assets/client/app.cjs  —— 服务端主体：和前端页面一起打进 SEA 内嵌资源包 app.pack，解压到本机 app 目录后由启动器从磁盘加载。
   这样服务器发新版本时客户端启动只要热更新资源包即可，不用重新下载 exe。改 src/ 或入口后执行 npm run build:client。 */
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT_MAIN = path.join(ROOT, 'web', 'assets', 'client', 'main.cjs');
const OUT_APP = path.join(ROOT, 'web', 'assets', 'client', 'app.cjs');
const HEAD = (what) => `/* 由 tools/client/build.mjs 从 tools/client/${what} 打包生成（离线客户端），改源码请改 src/ 或 tools/client/ 后执行 npm run build:client，不要直接改本文件 */`;

fs.mkdirSync(path.dirname(OUT_MAIN), { recursive: true });
await esbuild.build({
  entryPoints: [path.join(ROOT, 'tools', 'client', 'entry.mjs')],
  outfile: OUT_MAIN,
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node22',
  external: ['postject'], /* 只在主站生成 exe 时动态 import，离线客户端里用不到 */
  minify: false,
  legalComments: 'none',
  banner: { js: HEAD('entry.mjs') },
  logOverride: { 'empty-import-meta': 'silent' },
  logLevel: 'warning',
});
await esbuild.build({
  entryPoints: [path.join(ROOT, 'tools', 'client', 'app.mjs')],
  outfile: OUT_APP,
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: 'node22',
  external: ['postject'],
  minify: false,
  legalComments: 'none',
  banner: { js: HEAD('app.mjs') },
  logOverride: { 'empty-import-meta': 'silent' },
  logLevel: 'warning',
});
const k = (f) => (fs.statSync(f).size / 1024).toFixed(1);
console.log(`离线客户端打包完成：启动器 main.cjs（${k(OUT_MAIN)} KB）、服务端 app.cjs（${k(OUT_APP)} KB）`);