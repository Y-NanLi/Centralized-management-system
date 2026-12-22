/* 端到端回归入口：一条命令跑完全部检查
   用法：
     npm run e2e              # 跑全部
     npm run e2e -- bulk      # 只跑名字含 bulk 的
   前置：服务已在 127.0.0.1:9000 跑起来，数据库里有 admin 账号（免密登录）。 */
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

/* 顺序有意义：先验主流程，再验批量操作，批量会自己造数据并清干净 */
const SUITE = [
  ['regress', '主流程 70 项'],
  ['shell', '外壳与登录'],
  ['detail', '详情页'],
  ['edit', '编辑单据'],
  ['classic', '经典编辑器通路'],
  ['cache', '静态资源 304'],
  ['page', '列表分页'],
  ['search', '全局搜索与客户分页'],
  ['bulk', '多选与批量操作'],
  /* 放最后：detail 会造一个游客身份，这一组顺手把空游客清干净，回归不留垃圾 */
  ['guests', '游客折叠与清理'],
  /* 离线客户端：生成单文件 exe → 本机独立运行 → 离线改数据 → 同步回主站（需要 E2E_OFF_USER 或免密 admin） */
  ['offline', '离线客户端 exe 与同步'],
];

const filter = process.argv[2] || '';
const picked = SUITE.filter(([name]) => !filter || name.includes(filter));

function run(name) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    const child = spawn(process.execPath, [path.join(here, name + '.cjs')], {
      cwd: path.join(here, '..', '..'),
      stdio: 'inherit',
    });
    child.on('exit', (code) => resolve({ name, code: code ?? 1, ms: Date.now() - t0 }));
  });
}

const results = [];
for (const [name, label] of picked) {
  console.log(`\n=== ${name}  ${label} ===`);
  results.push(await run(name));
}

console.log('\n=== 汇总 ===');
for (const r of results) {
  console.log(`${r.code === 0 ? 'OK  ' : 'FAIL'} ${r.name.padEnd(9)} ${String(r.ms).padStart(6)}ms`);
}
const bad = results.filter((r) => r.code !== 0);
console.log(bad.length ? `\n${bad.length} 组未通过` : '\n全部通过');
process.exit(bad.length ? 1 : 0);
