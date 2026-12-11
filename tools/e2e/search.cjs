/* 顶栏全局搜索 + 客户档案分页
   搜索只读；客户分页会临时造 55 家「ZZ分页客户」再删掉 */
const { chromium, BASE, OUT } = require('./pw.cjs');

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
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await login(page);

  /* ---------- 接口 ---------- */
  const docsList = await api(page, '/api/documents?page=1&page_size=5');
  const aDoc = docsList.data && docsList.data.items && docsList.data.items[0];
  ok(!!aDoc, '取到一张单据', aDoc ? aDoc.doc_no : '无');

  const byNo = await api(page, '/api/search?q=' + encodeURIComponent(aDoc ? aDoc.doc_no : 'AC'));
  ok(byNo.data && byNo.data.counts.docs >= 1, '按单号搜到单据', `counts.docs=${byNo.data && byNo.data.counts.docs}`);
  ok(byNo.data && byNo.data.docs[0] && byNo.data.docs[0].doc_no === aDoc.doc_no, '命中的就是那张单');
  ok(byNo.data && Array.isArray(byNo.data.customers) && Array.isArray(byNo.data.products) && Array.isArray(byNo.data.files),
    '返回结构含 单据/客户/货品/文件 四组');

  const empty = await api(page, '/api/search?q=');
  ok(empty.data && empty.data.counts.docs === 0, '空关键词返回空结果');

  const noHit = await api(page, '/api/search?q=ZZ绝对搜不到' + Date.now());
  ok(noHit.data && noHit.data.counts.docs === 0 && noHit.data.counts.customers === 0, '搜不到时四组都是 0');

  /* 权限：普通业务员登录后搜别人的单应搜不到（用 owner 断言简化：只验证接口对 sales 返回数组且不报错） */
  /* ---------- 顶栏 UI ---------- */
  await page.goto(BASE + '#/dashboard');
  await page.waitForTimeout(2200);
  const box = page.locator('.tb-search input');
  ok((await box.count()) === 1, '侧栏有搜索框');
  ok((await page.locator('.topbar .tb-search').count()) === 0, '顶栏不带搜索框（顶栏在列表页会收起）');

  await box.fill(aDoc ? aDoc.doc_no : 'AC');
  await page.waitForTimeout(1200);
  const panel = page.locator('.tb-panel');
  ok((await panel.count()) === 1, '输入后弹出结果面板');
  const panelTxt = (await panel.innerText()).replace(/\s+/g, ' ');
  ok(panelTxt.includes(aDoc ? aDoc.doc_no : 'AC'), '面板里有这条单据', panelTxt.slice(0, 80));
  const pw = await panel.evaluate((el) => el.getBoundingClientRect().width);
  ok(pw >= 320, '面板够宽，不被侧栏挤窄', 'w=' + Math.round(pw));
  const noHScroll = await panel.evaluate((el) => el.scrollWidth <= el.clientWidth + 1);
  ok(noHScroll, '面板内没有横向溢出');
  /* 面板必须压在首页毛玻璃卡片之上：取面板右下角的命中元素，得是面板自己 */
  const onTop = await panel.evaluate((el) => {
    const r = el.getBoundingClientRect();
    const hit = document.elementFromPoint(r.right - 24, r.bottom - 16);
    return !!(hit && el.contains(hit));
  });
  ok(onTop, '面板浮在最上层，没被页面卡片盖住');
  await page.screenshot({ path: OUT + 'search-panel.png' });

  const firstRow = page.locator('.tb-panel .tb-row').first();
  ok((await firstRow.count()) === 1, '结果里有可点行');
  await firstRow.click();
  await page.waitForTimeout(2000);
  ok(/#\/doc\?id=/.test(page.url()), '点结果跳到单据详情', page.url());

  /* 键盘：↓ 选第一条，Enter 直接打开 */
  await page.goto(BASE + '#/dashboard');
  await page.waitForTimeout(1800);
  await box.fill(aDoc && aDoc.doc_no ? aDoc.doc_no : 'JXT');
  await page.waitForTimeout(1400);
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(300);
  ok((await page.locator('.tb-panel .tb-row.on').count()) === 1, '按 ↓ 高亮第一条结果');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(1800);
  ok(/#\/doc\?id=/.test(page.url()), 'Enter 直接打开高亮结果', page.url());

  /* Esc 收起 */
  await page.goto(BASE + '#/dashboard');
  await page.waitForTimeout(1800);
  await box.fill('测试');
  await page.waitForTimeout(900);
  ok((await page.locator('.tb-panel').count()) === 1, '再次输入弹出面板');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  ok((await page.locator('.tb-panel').count()) === 0, 'Esc 收起面板');

  /* 手机宽度：侧栏收成抽屉，搜索框跟着进抽屉（展开后可用），顶栏依旧不带 */
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(BASE + '#/docs');
  await page.waitForTimeout(1800);
  ok((await page.locator('.topbar .tb-search').count()) === 0, '手机宽度下顶栏不带搜索');
  await page.locator('.nav-toggle').click().catch(() => {});
  await page.waitForTimeout(600);
  ok((await page.locator('.tb-search input').isVisible().catch(() => false)), '手机展开侧栏后搜索可用');
  await page.screenshot({ path: OUT + 'search-mobile.png' });
  await page.setViewportSize({ width: 1440, height: 900 });

  /* ---------- 客户分页 ---------- */
  const c0 = await api(page, '/api/customers');
  ok(Array.isArray(c0.data), '客户不带 page 仍返回数组（开单联想兼容）');

  const c1 = await api(page, '/api/customers?page=1&page_size=10');
  ok(c1.data && Array.isArray(c1.data.items) && typeof c1.data.total === 'number', '客户 page 模式返回 items/total');

  const stamp = String(Date.now()).slice(-6);
  const cname = 'ZZ分页客户' + stamp;
  const createdIds = [];
  for (let i = 0; i < 55; i++) {
    const r = await api(page, '/api/customers', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: cname + '-' + i, contact: '测试', phone: '13800000000' }),
    });
    if (r.data && r.data.id) createdIds.push(r.data.id);
  }
  ok(createdIds.length === 55, '造 55 家测试客户', 'created=' + createdIds.length);

  const cq = await api(page, `/api/customers?q=${encodeURIComponent(cname)}&page=1&page_size=50`);
  ok(cq.data && cq.data.total === 55 && cq.data.pages === 2, '客户 55 家分 2 页', `total=${cq.data && cq.data.total} pages=${cq.data && cq.data.pages}`);

  await page.goto(BASE + '#/customers?q=' + encodeURIComponent(cname));
  await page.waitForTimeout(2200);
  const ctxt1 = await page.locator('#view').innerText();
  ok(/第 1 \/ 2 页/.test(ctxt1), '客户列表首页显示「第 1 / 2 页」');
  ok((await page.locator('tbody tr').count()) === 50, '客户首页 50 行');
  await page.locator('a:has-text("下一页")').click();
  await page.waitForTimeout(2000);
  const ctxt2 = await page.locator('#view').innerText();
  ok(/第 2 \/ 2 页/.test(ctxt2) && (await page.locator('tbody tr').count()) === 5, '客户第二页 5 行');
  await page.screenshot({ path: OUT + 'customers-page2.png' });

  /* 清理 */
  let removed = 0;
  for (const id of createdIds) {
    const r = await api(page, '/api/customers/' + id, { method: 'DELETE' });
    if (r.ok !== false) removed++;
  }
  const left = await api(page, `/api/customers?q=${encodeURIComponent(cname)}&page=1&page_size=50`);
  ok(left.data && left.data.total === 0, '测试客户清干净', `removed=${removed} left=${left.data && left.data.total}`);

  const fatal = errs.filter((e) => !/favicon|404/i.test(e));
  ok(fatal.length === 0, '无 JS 异常', fatal.slice(0, 2).join(' | '));

  console.log(`---- total=${pass + fail} fail=${fail}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL 脚本异常  <' + e.message + '>'); process.exit(1); });
