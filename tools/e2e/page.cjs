/* 列表分页：文件库 / 货品库的接口契约 + 货品库翻页 UI
   会临时造 55 条「ZZ分页货品」，跑完用批量删除清掉 */
const { chromium, BASE, OUT } = require('./pw.cjs');

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { fail++; console.log('FAIL ' + m); } };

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
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await login(page);

  /* ---------- 接口契约 ---------- */
  const filesAll = await api(page, '/api/files');
  ok(Array.isArray(filesAll.data), '文件库 不带 page 仍返回数组（老调用兼容）');

  const f1 = await api(page, '/api/files?page=1&page_size=10');
  ok(f1.data && Array.isArray(f1.data.items) && typeof f1.data.total === 'number' && typeof f1.data.pages === 'number',
    '文件库 page=1 返回 { items, total, pages }', `total=${f1.data && f1.data.total} pages=${f1.data && f1.data.pages}`);
  ok(f1.data.items.length <= 10 && f1.data.items.length === Math.min(10, f1.data.total), '文件库 单页不超过 page_size');

  const p0 = await api(page, '/api/products');
  ok(Array.isArray(p0.data), '货品库 不带 page 仍返回数组（开单联想兼容）');

  const p1 = await api(page, '/api/products?page=1&page_size=20');
  ok(p1.data && Array.isArray(p1.data.items) && p1.data.items.length <= 20, '货品库 page_size=20 生效',
    `items=${p1.data && p1.data.items.length} total=${p1.data && p1.data.total}`);

  const clamp = await api(page, '/api/products?page=999&page_size=10');
  ok(clamp.data && clamp.data.page === clamp.data.pages, '货品库 页码越界自动收敛到最后一页',
    `page=${clamp.data && clamp.data.page} pages=${clamp.data && clamp.data.pages}`);

  /* ---------- 造数据验翻页 UI ---------- */
  const stamp = String(Date.now()).slice(-6);
  const name = 'ZZ分页货品' + stamp;
  for (let i = 0; i < 55; i++) {
    await api(page, '/api/products', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name + '-' + i, spec: 'P', unit: '个', price: 1, cost: 1 }),
    });
  }
  const q = 'ZZ分页货品' + stamp;
  const created = await api(page, `/api/products?q=${encodeURIComponent(q)}&page=1&page_size=200`);
  ok(created.data && created.data.total === 55, '造 55 条 全部可查',
    `total=${created.data && created.data.total} pages=${created.data && created.data.pages}`);

  await page.goto(BASE + '#/products?q=' + encodeURIComponent(q));
  await page.waitForTimeout(2500);
  const txt1 = await page.locator('#view').innerText();
  ok(/第 1 \/ 2 页/.test(txt1), '货品库 首页显示「第 1 / 2 页」');
  ok((await page.locator('tbody tr').count()) === 50, '货品库 首页渲染 50 行');
  await page.screenshot({ path: OUT + 'page-products-1.png' });

  await page.locator('a:has-text("下一页")').click();
  await page.waitForTimeout(2200);
  const txt2 = await page.locator('#view').innerText();
  ok(/第 2 \/ 2 页/.test(txt2), '货品库 翻页后显示「第 2 / 2 页」');
  ok((await page.locator('tbody tr').count()) === 5, '货品库 第二页渲染 5 行');
  ok(/page=2/.test(page.url()), '货品库 翻页后地址带 page=2', page.url());
  await page.screenshot({ path: OUT + 'page-products-2.png' });

  await page.locator('a:has-text("上一页")').click();
  await page.waitForTimeout(2000);
  ok(/第 1 \/ 2 页/.test(await page.locator('#view').innerText()), '货品库 能翻回第一页');

  /* ---------- 清理 ---------- */
  const all = await api(page, `/api/products?q=${encodeURIComponent(q)}&page=1&page_size=200`);
  const ids = (all.data && all.data.items || []).map((x) => x.id);
  const del = await api(page, '/api/products/batch-delete', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids }),
  });
  ok(del.data && del.data.done === ids.length && !(del.data.failed || []).length, '批量删除清掉 55 条',
    `done=${del.data && del.data.done} failed=${del.data && (del.data.failed || []).length}`);
  const after = await api(page, `/api/products?q=${encodeURIComponent(q)}&page=1&page_size=200`);
  ok(after.data && after.data.total === 0, '清理后剩 0 条');

  const fatal = errs.filter((e) => !/favicon|404/i.test(e));
  ok(fatal.length === 0, '无 JS 异常', fatal.slice(0, 2).join(' | '));

  console.log(`---- total=${pass + fail} fail=${fail}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL 脚本异常  <' + e.message + '>'); process.exit(1); });
