/* 多选与批量操作全链路：货品库 / 文件库 / 回收站 / 保管区
   全部用 ZZ测试 前缀自建数据，跑完自己清干净，不动真实业务数据 */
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

async function confirmOk(page) {
  await page.waitForTimeout(500);
  const btn = page.locator('#okBtn');
  if (await btn.count()) { await btn.click(); await page.waitForTimeout(900); }
  else throw new Error('没有出现确认弹窗');
}

const nameOf = (list, kw) => (list || []).filter((x) => (x.name || '').indexOf(kw) === 0).length;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await login(page);

  const stamp = String(Date.now()).slice(-6);

  /* ---------------- 货品库 ---------------- */
  const nameA = 'ZZ测试货品A' + stamp;
  const nameB = 'ZZ测试货品B' + stamp;
  for (const n of [nameA, nameB]) {
    await api(page, '/api/products', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: n, spec: 'T1', unit: '台', price: 10, cost: 8 }),
    });
  }
  await page.goto(BASE + '#/products?q=ZZ测试货品');
  await page.waitForTimeout(2200);
  const cbA = page.locator(`[aria-label="选择 ${nameA}"]`);
  const cbB = page.locator(`[aria-label="选择 ${nameB}"]`);
  ok((await cbA.count()) === 1 && (await cbB.count()) === 1, '货品库 渲染勾选框');

  await cbA.click();
  await cbB.click();
  await page.waitForTimeout(400);
  const bar = page.locator('[role="status"][aria-label="多选操作"]');
  const barTxt = (await bar.count()) ? (await bar.innerText()).replace(/\s+/g, ' ') : '';
  ok(/2/.test(barTxt), '货品库 批量条显示已选 2 个', barTxt);
  ok((await page.locator('[aria-label="全选货品"]').getAttribute('aria-checked')) === 'true', '货品库 表头全选态');
  await page.screenshot({ path: OUT + 'bulk-products.png' });

  await bar.locator('button:has-text("批量删除")').click();
  await confirmOk(page);
  const plist = await api(page, '/api/products?q=ZZ测试货品');
  ok(nameOf(plist.data, 'ZZ测试货品') === 0, '货品库 批量删除后剩 0');

  /* ---------------- 文件库 ---------------- */
  const fA = 'ZZ测试文件A' + stamp + '.txt';
  const fB = 'ZZ测试文件B' + stamp + '.txt';
  const up = await page.evaluate(async ([a, b]) => {
    const tk = localStorage.getItem('token') || '';
    const fd = new FormData();
    fd.append('file', new File(['hello A ' + a], a, { type: 'text/plain' }));
    fd.append('file', new File(['hello B ' + b], b, { type: 'text/plain' }));
    const r = await fetch('/api/files?category=other', { method: 'POST', body: fd, headers: { Authorization: 'Bearer ' + tk } });
    return r.json();
  }, [fA, fB]);
  ok(Array.isArray(up.data) && up.data.length === 2, '文件库 上传 2 个');

  await page.goto(BASE + '#/files?cat=other&q=ZZ测试文件');
  await page.waitForTimeout(2200);
  await page.locator(`[aria-label="选择 ${fA}"]`).click();
  await page.locator(`[aria-label="选择 ${fB}"]`).click();
  await page.waitForTimeout(400);
  const fbar = page.locator('[role="status"][aria-label="多选操作"]');
  ok(/2/.test((await fbar.count()) ? await fbar.innerText() : ''), '文件库 批量条显示已选 2 个');
  /* 勾必须真的在框里居中：check 是 button，继承来的左右 padding 会把勾挤到一边 */
  const cgeo = await page.locator(`[aria-label="选择 ${fA}"]`).evaluate((el) => {
    const svg = el.querySelector('svg');
    const er = el.getBoundingClientRect();
    const sr = svg.getBoundingClientRect();
    return { dx: sr.x - er.x, dy: sr.y - er.y, rest: er.right - sr.right, bottom: er.bottom - sr.bottom };
  });
  ok(
    Math.abs(cgeo.dx - cgeo.rest) <= 1 && Math.abs(cgeo.dy - cgeo.bottom) <= 1 && cgeo.dx >= 2,
    '文件库 勾选框里的小勾居中',
    JSON.stringify(cgeo),
  );
  await page.screenshot({ path: OUT + 'bulk-files.png' });
  await fbar.locator('button:has-text("批量删除")').click();
  await confirmOk(page);
  const flist = await api(page, '/api/files?category=other&q=ZZ测试文件');
  ok(nameOf(flist.data, 'ZZ测试文件') === 0, '文件库 批量删除后剩 0');
  ok((await page.locator('[aria-label="批量操作结果"]').count()) === 0, '文件库 全部成功时不出现失败清单');

  /* 失败回执必须带名称，否则清单里只能看到 id */
  const miss = await api(page, '/api/files/batch-delete', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: [99999999] }),
  });
  const missRow = ((miss.data && miss.data.failed) || [])[0] || {};
  ok(!!missRow.name && /#/.test(String(missRow.name)) && /不存在/.test(String(missRow.reason)),
    '文件库 失败回执带名称与原因', JSON.stringify(missRow));

  /* ---------------- 回收站 · 批量恢复 ---------------- */
  await page.goto(BASE + '#/recycle?kind=file');
  await page.waitForTimeout(2200);
  await page.locator(`[aria-label="选择 ${fA}"]`).click();
  await page.locator(`[aria-label="选择 ${fB}"]`).click();
  await page.waitForTimeout(400);
  const rbar = page.locator('[role="status"][aria-label="多选操作"]');
  ok((await rbar.count()) === 1, '回收站/文件 批量条出现');
  await page.screenshot({ path: OUT + 'bulk-recycle-files.png' });
  await rbar.locator('button:has-text("批量恢复")').click();
  await page.waitForTimeout(1400);
  const rec = await api(page, '/api/recycle');
  const back = await api(page, '/api/files?category=other&q=ZZ测试文件');
  ok(nameOf((rec.data && rec.data.files), 'ZZ测试文件') === 0 && nameOf(back.data, 'ZZ测试文件') === 2,
    '回收站/文件 批量恢复 → 文件库回来 2 个');

  /* ---------------- 再删 → 移出回收站 → 保管区彻底删除 ---------------- */
  await page.goto(BASE + '#/files?cat=other&q=ZZ测试文件');
  await page.waitForTimeout(2000);
  await page.locator(`[aria-label="选择 ${fA}"]`).click();
  await page.locator(`[aria-label="选择 ${fB}"]`).click();
  await page.locator('[role="status"][aria-label="多选操作"] button:has-text("批量删除")').click();
  await confirmOk(page);

  await page.goto(BASE + '#/recycle?kind=file');
  await page.waitForTimeout(2200);
  await page.locator(`[aria-label="选择 ${fA}"]`).click();
  await page.locator(`[aria-label="选择 ${fB}"]`).click();
  await page.locator('[role="status"][aria-label="多选操作"] button:has-text("移出回收站")').click();
  await confirmOk(page);
  const rec2 = await api(page, '/api/recycle');
  ok(nameOf((rec2.data && rec2.data.files), 'ZZ测试文件') === 0 && nameOf((rec2.data && rec2.data.vault_files), 'ZZ测试文件') === 2,
    '回收站/文件 移出回收站 → 保管区 2 个');

  await page.goto(BASE + '#/recycle?kind=vault');
  await page.waitForTimeout(2200);
  await page.locator(`[aria-label="选择 ${fA}"]`).click();
  await page.locator(`[aria-label="选择 ${fB}"]`).click();
  const vbar = page.locator('[role="status"][aria-label="多选操作"]');
  ok((await vbar.count()) === 1, '保管区 批量条出现');
  await page.screenshot({ path: OUT + 'bulk-vault.png' });
  await vbar.locator('button:has-text("彻底删除")').click();
  await confirmOk(page);
  const rec3 = await api(page, '/api/recycle');
  ok(nameOf((rec3.data && rec3.data.vault_files), 'ZZ测试文件') === 0, '保管区 批量彻底删除后剩 0');

  /* ---------------- 回收站 · 单据全选 ---------------- */
  await page.goto(BASE + '#/recycle');
  await page.waitForTimeout(2000);
  const allDoc = page.locator('[aria-label="全选单据"]');
  ok((await allDoc.count()) === 1, '回收站/单据 有全选控件');
  if (await page.locator('tbody tr').count()) {
    await allDoc.click();
    await page.waitForTimeout(400);
    const dbar = page.locator('[role="status"][aria-label="多选操作"]');
    ok((await dbar.count()) === 1, '回收站/单据 全选后批量条出现');
    await page.screenshot({ path: OUT + 'bulk-recycle-docs.png' });
    await dbar.locator('button:has-text("取消选择")').click();
    await page.waitForTimeout(400);
    ok((await page.locator('[role="status"][aria-label="多选操作"]').count()) === 0, '回收站/单据 取消选择后批量条消失');
  }

  const fatal = errs.filter((e) => !/favicon|404/i.test(e));
  ok(fatal.length === 0, '无 JS 异常', fatal.slice(0, 2).join(' | '));

  console.log(`---- total=${pass + fail} fail=${fail}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL 脚本异常  <' + e.message + '>'); process.exit(1); });
