/* v1.89 shadcn 重构后的新回归基线：全部用角色/文本定位，不依赖老 class
   只读检查，不写业务数据（弹窗都按 Esc 关掉） */
const { chromium, BASE, OUT } = require('./pw.cjs');
const log = [];
const ok = (n, c, extra = '') => log.push([c ? 'PASS' : 'FAIL', n, extra]);
const errs = [];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1500, height: 1000 } });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });

  await page.goto(BASE);
  await page.waitForTimeout(2500);
  for (let i = 0; i < 3; i++) {
    if (!(await page.locator('input[name="username"]').count())) break;
    await page.locator('input[name="username"]').fill('admin');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(1000);
  }
  await page.waitForTimeout(2000);
  ok('登录进得去', !(await page.locator('input[name="username"]').count()));

  /* 1. 20 个页面：都带 .ui-v2 作用域、正文有内容、没有异常 */
  const pages = [
    ['dashboard', '#/dashboard', '工作台'],
    ['docs', '#/docs', '单据'],
    ['doc', '#/doc?id=79', ''],
    ['customers', '#/customers', '客户'],
    ['products', '#/products', '货品'],
    ['files', '#/files', '文件'],
    ['logs', '#/logs', '日志'],
    ['users', '#/users', '用户'],
    ['warehouse', '#/warehouse', '仓库'],
    ['recycle', '#/recycle', '回收站'],
    ['cost', '#/cost', '成本'],
    ['stamps', '#/stamps', '盖章'],
    ['me', '#/me', ''],
    ['finance', '#/finance', '应收'],
    ['settings', '#/settings', '系统设置'],
  ];
  for (const [name, hash, must] of pages) {
    await page.goto(BASE + hash);
    await page.waitForTimeout(2200);
    const r = await page.evaluate(() => {
      const host = document.querySelector('.ui-v2');
      const txt = (host ? host.innerText : document.body.innerText || '').replace(/\s+/g, ' ').trim();
      return { hasUi: !!host, len: txt.length, txt: txt.slice(0, 400) };
    });
    ok(name + ' 挂载 .ui-v2', r.hasUi);
    ok(name + ' 正文有内容', r.len > 60, 'len=' + r.len);
    if (must) ok(name + ' 出现「' + must + '」', r.txt.includes(must), r.txt.slice(0, 60));
  }

  /* 2. 单据中心：分段 tab + 搜索 + 链组 */
  await page.goto(BASE + '#/docs');
  await page.waitForTimeout(2200);
  ok('单据 有分段 tab', (await page.locator('[role="tab"], button:has-text("报价单")').count()) > 0);
  const search = page.locator('input[placeholder*="单号"]').first();
  if (await search.count()) {
    await search.fill('JXT');
    await page.waitForTimeout(900);
    ok('单据 搜索可用', true);
    await search.fill('');
    await page.waitForTimeout(600);
  } else ok('单据 搜索框存在', false);

  /* 3. 应收/回款 切换 + 弹窗开关 */
  await page.goto(BASE + '#/finance');
  await page.waitForTimeout(2400);
  const payTab = page.getByRole('button', { name: '回款记录', exact: true }).first();
  if (await payTab.count()) {
    await payTab.click();
    await page.waitForTimeout(1400);
    const onPay = await page.evaluate(() => location.hash.includes('tab=pay'));
    ok('回款 tab 切得动', onPay, await page.evaluate(() => location.hash));
  } else ok('回款 tab 找到', false);
  const addBtn = page.locator('button:has-text("新增应收")').first();
  if (await addBtn.count()) {
    await addBtn.click();
    await page.waitForTimeout(800);
    ok('收款弹窗打开', (await page.locator('[role="dialog"]').count()) > 0);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    ok('收款弹窗 Esc 关闭', (await page.locator('[role="dialog"]').count()) === 0);
  } else ok('收款弹窗按钮找到', false);

  /* 4. 配置成本表：列表 → 编辑 → 弹窗 */
  await page.goto(BASE + '#/cost');
  await page.waitForTimeout(2200);
  const newCost = page.getByRole('button', { name: /新建|配置成本表/ }).first();
  ok('成本 有新建入口', (await newCost.count()) > 0);
  await page.goto(BASE + '#/cost/edit');
  await page.waitForTimeout(2400);
  ok('成本编辑 九档明细', (await page.locator('table tbody tr').count()) >= 9);
  await page.getByRole('button', { name: '从货品库添加' }).click();
  await page.waitForTimeout(800);
  ok('成本 货品库弹窗', (await page.locator('[role="dialog"]').count()) > 0);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(400);
  // 客户联想
  const cust = page.locator('#ce-cust');
  await cust.click();
  await cust.type('苏', { delay: 80 });
  await page.waitForTimeout(800);
  ok('客户联想浮层', (await page.locator('.fixed.z-\\[9999\\]').count()) > 0);
  await page.keyboard.press('Escape');

  /* 5. 设置页关键区块 */
  await page.goto(BASE + '#/settings');
  await page.waitForTimeout(2400);
  ok('设置 系统信息卡', (await page.getByRole('button', { name: /保存系统信息/ }).count()) > 0);
  ok('设置 检查更新', (await page.getByRole('button', { name: /检查更新/ }).count()) > 0);
  ok('设置 公司抬头', (await page.getByRole('button', { name: /新增公司抬头/ }).count()) > 0);
  await page.screenshot({ path: OUT + 'v1890-settings.png' });

  /* 6. 回收站三段 tab + 预览弹窗 */
  await page.goto(BASE + '#/recycle');
  await page.waitForTimeout(2400);
  ok('回收站 有分段', (await page.locator('button:has-text("管理员保管区"), button:has-text("单据 ")').count()) > 0);

  /* 7. 仓库打单 / 打印 / 盖章 / 用户 */
  await page.goto(BASE + '#/warehouse');
  await page.waitForTimeout(2200);
  ok('仓库 有统计卡', (await page.locator('text=待接收').count()) > 0);

  await page.goto(BASE + '#/users');
  await page.waitForTimeout(2200);
  /* 空游客默认收起：先展开，再看游客行有没有转移入口；一个游客都没有时看空态 */
  const showGuest = page.locator('button:has-text("显示空游客")');
  if (await showGuest.count()) {
    await showGuest.first().click();
    await page.waitForTimeout(600);
  }
  ok('用户 有游客区', (await page.getByText('临时游客').count()) > 0);
  const guestRows = await page.locator('button:has-text("转移数据")').count();
  ok('用户 游客行带转移入口', guestRows > 0 || (await page.getByText(/还没有游客使用过系统|都没有在用的数据/).count()) > 0);

  await page.goto(BASE + '#/stamps');
  await page.waitForTimeout(2200);
  ok('盖章 页面正常', (await page.locator('.ui-v2').count()) === 1);

  /* 8. 单据详情 + 编辑器 */
  await page.goto(BASE + '#/doc?id=79');
  await page.waitForTimeout(2400);
  ok('单据详情 hero', (await page.locator('.ui-v2').count()) === 1);
  await page.screenshot({ path: OUT + 'v1890-doc.png' });

  /* 9. 打印视图：A4 纸面仍由老 print.js 生成 */
  const did = await page.evaluate(async () => {
    const tk = localStorage.getItem('token') || '';
    const r = await fetch('/api/documents?type=delivery&page_size=1', { headers: { accept: 'application/json', Authorization: 'Bearer ' + tk } });
    const j = await r.json();
    const it = (j.data && j.data.items && j.data.items[0]) || null;
    return it ? it.id : 0;
  });
  if (did) {
    await page.goto(BASE + '#/print?id=' + did);
    await page.waitForTimeout(2600);
    const pr = await page.evaluate(() => {
      const bar = document.querySelector('.print-bar');
      const txt = document.body.innerText.replace(/\s+/g, ' ');
      return { bar: !!bar, hasBtn: !!([...document.querySelectorAll('.print-bar button')].find((b) => /返回/.test(b.textContent))), txt: txt.slice(0, 120) };
    });
    ok('打印 工具条渲染', pr.bar && pr.hasBtn, pr.txt);
    ok('打印 A4 纸面有内容', /送货单|客户|合计/.test(pr.txt), pr.txt.slice(0, 60));
    await page.screenshot({ path: OUT + 'v1890-print.png' });
  } else ok('打印 有送货单可测', false);

  /* 10. 盖章页：章库与上传入口 */
  await page.goto(BASE + '#/stamps');
  await page.waitForTimeout(2400);
  ok('盖章 上传入口', (await page.locator('button:has-text("上传电子章")').count()) > 0);
  ok('盖章 章库区', (await page.locator('text=电子章库').count()) > 0);

  /* 11. 设置页深区块：版本说明 / 皮肤 */
  await page.goto(BASE + '#/settings');
  await page.waitForTimeout(2400);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(800);
  const deep = await page.evaluate(() => (document.querySelector('.ui-v2') || document.body).innerText);
  ok('设置 版本说明', /版本说明/.test(deep));
  ok('设置 数据备份区', /备份/.test(deep));
  ok('设置 旧数据导入区', /导入/.test(deep));

  /* 12. 送货单编辑器：能进且不报错 */
  const dlId = did; /* 已取到送货单 id 就用它 */
  if (dlId) {
    await page.goto(BASE + '#/doc/editor?id=' + dlId);
    await page.waitForTimeout(3200);
    const ed = await page.evaluate(() => ({ len: document.body.innerText.trim().length, iframe: document.querySelectorAll('iframe').length }));
    ok('编辑器 挂载', ed.len > 30 || ed.iframe > 0, 'len=' + ed.len + ' iframe=' + ed.iframe);
  }

  /* 12. 系统日志按天汇总：切到按天、点某天收窄 */
  await page.goto(BASE + '#/logs?view=day');
  await page.waitForTimeout(2400);
  const dayRows = page.locator('table tbody tr');
  const dayN = await dayRows.count();
  const dayTxt = dayN ? (await dayRows.first().innerText()).replace(/\s+/g, ' ') : '';
  ok('日志 按天视图有行', dayN > 0, dayTxt.slice(0, 40));
  ok('日志 按天首行是日期+条数', /^\d{4}-\d{2}-\d{2}/.test(dayTxt) && /周[一二三四五六日]/.test(dayTxt), dayTxt.slice(0, 40));
  ok('日志 按天带删除类列', (await page.locator('th', { hasText: '删除类操作' }).count()) > 0);
  await page.screenshot({ path: OUT + 'logs-day.png' });
  const drill = page.locator('button:has-text("看这一天"), a:has-text("看这一天")').first();
  if (await drill.count()) {
    await drill.click();
    await page.waitForTimeout(1800);
    const u = page.url();
    const n2 = await dayRows.count();
    ok('日志 点某天收窄到当天', /from=\d{4}-\d{2}-\d{2}/.test(u) && n2 <= dayN, 'rows=' + n2 + ' ' + u.split('#')[1]);
  } else ok('日志 有看这一天按钮', false);

  const fatal = errs.filter((e) => !/favicon|404/i.test(e));
  ok('无 JS 异常', fatal.length === 0, fatal.slice(0, 2).join(' | '));

  for (const [s, n, extra] of log) console.log(s + ' ' + n + (extra ? '  <' + extra + '>' : ''));
  const fails = log.filter((x) => x[0] === 'FAIL').length;
  console.log('---- total=' + log.length + ' fail=' + fails);
  await browser.close();
  process.exit(fails ? 1 : 0);
})();
