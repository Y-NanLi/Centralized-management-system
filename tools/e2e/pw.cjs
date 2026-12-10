/* playwright 加载器：优先用项目内装的，找不到就退回本机临时目录。
   这样仓库里不强制装 playwright 也能跑回归，装了就用项目内的版本。 */
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');

function resolvePlaywright() {
  const tries = ['playwright'];
  if (process.env.E2E_PLAYWRIGHT_DIR) tries.push(path.join(process.env.E2E_PLAYWRIGHT_DIR, 'playwright'));
  /* 开发机一直在用的临时目录，没执行 npm i -D playwright 时的兜底 */
  tries.push('C:/Temp/pwtest/node_modules/playwright');

  for (const t of tries) {
    try {
      return require(t);
    } catch {
      /* 换下一个 */
    }
  }
  throw new Error(
    '找不到 playwright。二选一：\n' +
      '  1) npm i -D playwright && npx playwright install chromium\n' +
      '  2) 设置环境变量 E2E_PLAYWRIGHT_DIR 指向已有的 playwright node_modules 目录',
  );
}

const pw = resolvePlaywright();

/* 截图统一落在临时目录，可用 E2E_SHOTS 覆盖；目录提前建好，脚本里随便写文件名 */
const OUT = (process.env.E2E_SHOTS || path.join(os.tmpdir(), 'crm-e2e')) + path.sep;
fs.mkdirSync(OUT, { recursive: true });

module.exports = {
  chromium: pw.chromium,
  firefox: pw.firefox,
  webkit: pw.webkit,
  /* 回归统一打这个地址，脚本里不要再写死 */
  BASE: process.env.E2E_BASE || 'http://127.0.0.1:9000/',
  OUT,
};
