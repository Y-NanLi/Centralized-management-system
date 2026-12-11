/* 用户管理 · 临时游客折叠与清理
   造两个空游客，验证默认折叠、「显示空游客」、清理接口，最后清干净不留垃圾 */
const { chromium, BASE } = require('./pw.cjs');

let pass = 0, fail = 0;
const ok = (c, m, extra = '') => {
  if (c) { pass++; console.log('PASS ' + m + (extra ? '  <' + extra + '>' : '')); }
  else { fail++; console.log('FAIL ' + m + (extra ? '  <' + extra + '>' : '')); }
};

async function login(page) {
  await page.goto(BASE);
  await page.waitForTimeout(1600);
  for (let i = 0; i < 4; i++) {
    if (!(await page.locator('input[name="username"]').count())) break;
    await page.locator('input[name="username"]').fill('admin');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(900);
  }
  await page.waitForTimeout(1000);
}

async function api(page, path, opt) {
  return page.evaluate(async ([p, o]) => {
    const tk = localStorage.getItem('token') || '';
    const oo = Object.assign({}, o || {});
    oo.headers = Object.assign({}, (o && o.headers) || {}, tk ? { Authorization: 'Bearer ' + tk } : {});
    const r = await fetch(p, oo);
    const t = await r.text();
    try { return JSON.parse(t); } catch { return { raw: t }; }
  }, [path, opt]);
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  await login(page);

  /* 造一个空游客：新上下文打开首页，服务端会按 cookie 分配一个游客身份 */
  const ctx2 = await browser.newContext();
  const gp = await ctx2.newPage();
  await gp.goto(BASE);
  await gp.waitForTimeout(800);
  const made = await gp.evaluate(async () => {
    try {
      const r = await fetch('/api/auth/guest', { headers: { accept: 'application/json' } });
      return await r.json();
    } catch { return null; }
  });
  await ctx2.close();
  ok(!!(made && made.ok), '造出一个空游客');

  const list = await api(page, '/api/guests');
  const all = list.data || [];
  const isEmpty = (g) => !g.doc_count && !g.customer_count && !g.product_count && !g.file_count && !g.trash_docs && !g.trash_files;
  const empties = all.filter(isEmpty);
  const busy = all.filter((g) => g.doc_count + g.customer_count + g.product_count + g.file_count > 0).length;
  ok(all.length >= 1, '有游客可测', 'n=' + all.length);
  ok(empties.length >= 1, '空游客被识别出来', '空游客=' + empties.length);

  await page.goto(BASE + '#/users');
  await page.waitForSelector('text=临时游客', { timeout: 15000 }).catch(() => {});
  await page.waitForFunction(() => /\d+ 个空游客/.test(document.body.innerText), null, { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(400);
  const hasBadge = (await page.getByText(/\d+ 个空游客/).count()) > 0;
  ok(hasBadge, '页面显示「N 个空游客」徽标', (await page.locator('body').innerText()).match(/\d+ 个空游客/)?.[0] || '没找到');
  const guestRows = async () => {
    const n = await page.locator('table').count();
    return n > 1 ? page.locator('table').last().locator('tbody tr').count() : 0;
  };
  const rowsBefore = await guestRows();
  ok(rowsBefore === busy, '空游客默认收起，只列有数据的', '行=' + rowsBefore + ' 有数据=' + busy);

  await page.locator('button:has-text("显示空游客")').first().click();
  await page.waitForTimeout(700);
  const rowsAfter = await guestRows();
  ok(rowsAfter >= rowsBefore + empties.length, '展开后能看到空游客行', '行=' + rowsAfter);
  await page.screenshot({ path: require('path').join(process.env.E2E_SHOTS || require('os').tmpdir() + '/crm-e2e', 'users-guests.png') }).catch(() => {});

  /* force=1 跳过「一小时没活动」的限制，把回归自己造的身份一并清掉 */
  const clean = await api(page, '/api/guests/empty?force=1', { method: 'DELETE' });
  ok(clean.ok === true, '清理接口可用', JSON.stringify(clean.data || clean));
  ok((clean.data && clean.data.removed) >= 1, '清掉空游客', 'removed=' + (clean.data && clean.data.removed));

  const after = await api(page, '/api/guests');
  const leftEmpty = (after.data || []).filter(isEmpty);
  ok(leftEmpty.length === 0, '空游客清干净', 'left=' + leftEmpty.length);

  await page.reload();
  await page.waitForTimeout(2600);
  ok((await page.getByText(/\d+ 个空游客/).count()) === 0, '刷新后徽标消失');
  ok(errs.length === 0, '无 JS 异常', errs.slice(0, 2).join(' | '));

  console.log(`---- total=${pass + fail} fail=${fail}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
