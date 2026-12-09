/**
 * 前端构建：web/assets/ts 下的 TypeScript → web/assets/js 下的原生 ES Module。
 *
 * 页面是零构建加载的（index.html 直接 <script type="module" src="/assets/js/app.js">），
 * 所以编译产物要和源码一起入库：装好后不用装 node_modules、不用在客户机上编译。
 * 改前端请改 web/assets/ts 下的 .ts，然后执行 npm run build:web。
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const OUT = path.join(root, 'web', 'assets', 'js');
const HEAD = '/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */\n';

execFileSync(process.execPath, [path.join(root, 'node_modules', 'typescript', 'bin', 'tsc'), '-p', 'tsconfig.web.json'], {
  cwd: root,
  stdio: 'inherit',
});

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.js')) out.push(p);
  }
  return out;
}

let n = 0;
for (const p of walk(OUT)) {
  const s = fs.readFileSync(p, 'utf8');
  if (s.startsWith(HEAD)) continue;
  const body = s.startsWith('/* 由 web/assets/ts 编译生成') ? s.slice(s.indexOf('\n') + 1) : s;
  fs.writeFileSync(p, HEAD + body, 'utf8');
  n++;
}
console.log(`前端构建完成：${walk(OUT).length} 个文件，加头注释 ${n} 个`);
