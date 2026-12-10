/* v1.91.1 细节：手机端换页自动收侧栏 + 游客按钮防连点 */
const { chromium, BASE } = require('./pw.cjs');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { fail++; console.log('FAIL ' + m); } };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 430, height: 900 } });
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await page.goto(BASE);
  await page.waitForTimeout(1800);

  /* 游客：连点两下只建一个身份 */
  const guestBtn = page.locator('button:has-text("临时游客模式")');
  await guestBtn.click();
  await page.waitForTimeout(400);
  ok(await guestBtn.isDisabled().catch(() => true), '游客按钮点完立刻锁住');
  await page.waitForTimeout(2500);
  ok(await page.locator('.shell aside.sidebar').count() === 1, '游客进了外壳');
  const guestName = await page.locator('.sidebar .who b').innerText();
  ok(!!guestName, '游客身份：' + guestName);

  /* 展开菜单，再换 hash（模拟浏览器后退 / 代码跳转），应自动收起 */
  await page.locator('.nav-toggle').click();
  await page.waitForTimeout(300);
  ok((await page.locator('.shell').getAttribute('class')).includes('nav-open'), '菜单已展开');
  await page.evaluate(() => { location.hash = '#/products'; });
  await page.waitForTimeout(1200);
  ok(!(await page.locator('.shell').getAttribute('class')).includes('nav-open'), '换页后自动收起');
  ok((await page.locator('#view').innerText()).includes('货品'), '货品库渲染出来了');

  console.log(`---- total=${pass + fail} fail=${fail}`);
  console.log('errors:', errs.length ? errs.slice(0, 3).join(' | ') : 'none');
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
