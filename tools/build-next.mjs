/* 构建 Svelte 5 + Vite 试点包：源码在 web-next/src，产物写到 web/assets/next（入库，部署零构建）。
   跑完给每个产物加一行「勿手改」的头注释，和 web/assets/js 的做法保持一致。 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'web', 'assets', 'next');
const HEAD = '/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */\n';

execFileSync(process.execPath, [path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'), 'build', '--config', 'web-next/vite.config.ts'], {
  cwd: ROOT,
  stdio: 'inherit',
});

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

let touched = 0;
for (const file of walk(OUT)) {
  if (!/\.(js|css)$/.test(file)) continue;
  const src = fs.readFileSync(file, 'utf8');
  if (src.startsWith('/* 由 web-next')) continue;
  fs.writeFileSync(file, HEAD + src, 'utf8');
  touched += 1;
}

const files = walk(OUT).map((f) => path.relative(ROOT, f).replace(/\\/g, '/'));
const size = files.reduce((n, f) => n + fs.statSync(path.join(ROOT, f)).size, 0);
console.log(`试点包构建完成：${files.length} 个文件，加头注释 ${touched} 个，合计 ${(size / 1024).toFixed(1)} KB`);
for (const f of files) console.log('  ' + f);
