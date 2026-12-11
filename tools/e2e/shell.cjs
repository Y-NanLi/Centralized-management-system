/* v1.91.0 外壳 + 登录页组件化验收 */
const { chromium, BASE, OUT } = require('./pw.cjs');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { fail++; console.log('FAIL ' + m); } };

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1500, height: 1000 }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });

  await page.goto(BASE);
  await page.waitForTimeout(2200);
  ok(await page.locator('.login-wrap .login-card').count() > 0, '登录页是组件渲染（login-card 在 login-wrap 内）');
  ok(await page.locator('.login-card h1').innerText().then((t) => t.includes('CRM')).catch(() => false), '登录页有系统名');

  /* 管理员免密：两遍 */
  for (let i = 0; i < 3; i++) {
    if (!(await page.locator('input[name="username"]').count())) break;
    await page.locator('input[name="username"]').fill('admin');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(900);
  }
  await page.waitForTimeout(1500);
  ok(await page.locator('.shell aside.sidebar').count() === 1, '外壳是组件渲染（.shell > aside.sidebar）');
  ok(await page.locator('.sidebar .nav-item[data-nav="dashboard"].active').count() === 1, '侧栏高亮跟随路由');
  ok(await page.locator('.sidebar .brand-ver').innerText().then((t) => /^v\d/.test(t)), '侧栏版本号');

  /* 分组折叠：点「单据中心」收起，写进 localStorage */
  const groupBefore = await page.locator('.nav-group[data-navgroup="docs"]').getAttribute('class');
  await page.locator('.nav-group-head').first().click();
  await page.waitForTimeout(300);
  const groupAfter = await page.locator('.nav-group[data-navgroup="docs"]').getAttribute('class');
  ok(groupBefore.includes('open') && !groupAfter.includes('open'), '分组能折叠');
  ok(await page.evaluate(() => JSON.parse(localStorage.getItem('crm_nav_open_v1') || '{}').docs) === false, '折叠状态记进 localStorage');
  await page.locator('.nav-group-head').first().click();
  await page.waitForTimeout(250);

  /* 点头像进个人中心 */
  await page.locator('.userbox .avatar').click();
  await page.waitForTimeout(1500);
  ok(page.url().endsWith('#/me'), '头像点进个人中心');
  ok(await page.locator('.sidebar').count() === 1, '个人中心仍落在外壳里');

  /* 顶栏：带 page-head 的页收起，二级页显示 */
  await page.goto(BASE + '#/docs');
  await page.waitForTimeout(1800);
  ok(await page.locator('.topbar').isHidden(), '列表页顶栏收起（页面自带大标题）');
  await page.goto(BASE + '#/doc?id=87');
  await page.waitForTimeout(1800);
  ok(await page.locator('.topbar').isVisible(), '详情页顶栏显示');
  const crumb = await page.locator('.topbar .crumb').innerText();
  ok(crumb.includes('单据详情'), '面包屑文字  <' + crumb + '>');

  /* 退出 → 登录页（还是组件版） */
  await page.locator('.userbox .out').click();
  await page.waitForTimeout(1200);
  ok(await page.locator('.login-wrap .login-card').count() > 0, '退出后回到组件登录页');
  ok((await page.locator('.login-card .login-err').innerText().catch(() => '')).includes('已退出'), '退出提示沿用登录页错误条');
  ok(await page.locator('.shell').count() === 0, '退出后外壳已卸载');

  /* 游客模式：外壳 + 登录入口 */
  await page.locator('button:has-text("临时游客模式")').click();
  await page.waitForTimeout(2500);
  ok(await page.locator('.shell aside.sidebar').count() === 1, '游客也进组件外壳');
  ok(await page.locator('.sidebar .nav-item[data-nav="settings"]').count() === 0, '游客看不到系统设置');
  ok(await page.locator('.userbox .out').innerText().then((t) => t.includes('登录')).catch(() => false), '游客侧栏是「登录」入口');
  ok(await page.locator('.sidebar .who span').innerText().then((t) => t.includes('免登录')), '游客身份标注');
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(400);

  /* 游客点受限页：面包屑改成功能名，不跳走 */
  await page.goto(BASE + '#/users');
  await page.waitForTimeout(1200);
  ok((await page.locator('#view').innerText()).includes('需要登录账户'), '游客点受限页给出登录说明');
  const crumb2 = await page.locator('.topbar .crumb').innerText();
  ok(crumb2.includes('用户管理'), '受限页面包屑  <' + crumb2 + '>');

  /* 手机端：汉堡展开/收起 */
  await page.setViewportSize({ width: 430, height: 900 });
  await page.waitForTimeout(600);
  await page.locator('#btnNav, .nav-toggle').first().click();
  await page.waitForTimeout(400);
  ok((await page.locator('.shell').getAttribute('class')).includes('nav-open'), '手机端汉堡展开导航');
  await page.locator('.sidebar .nav-item[data-nav="dashboard"]').click();
  await page.waitForTimeout(1000);
  ok(!(await page.locator('.shell').getAttribute('class')).includes('nav-open'), '点导航后自动收起');
  await page.screenshot({ path: OUT + 'v1910-mobile.png' });

  /* 手机端：右上角用户区不能是一块实白板，品牌列不能被搜索框挤成 0 */
  const mobBox = await page.evaluate(() => {
    const ub = document.querySelector('.userbox').getBoundingClientRect();
    const brand = document.querySelector('.brand').getBoundingClientRect();
    const cs = getComputedStyle(document.querySelector('.userbox'));
    return { bg: cs.backgroundColor, img: cs.backgroundImage, h: ub.height, brandW: brand.width };
  });
  ok(mobBox.bg === 'rgba(0, 0, 0, 0)' && mobBox.img === 'none', '手机端用户区背景透明，不再是一块白底  <' + mobBox.bg + '>');
  ok(mobBox.brandW > 40, '手机端品牌列没被搜索框挤成 0  <' + mobBox.brandW.toFixed(0) + 'px>');
  ok(mobBox.h < 60, '手机端用户区高度不超标  <' + mobBox.h.toFixed(1) + 'px>');

  /* 换回桌面，登录后截图参考 */
  await page.setViewportSize({ width: 1500, height: 1000 });
  await page.goto(BASE + '#/login');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: OUT + 'v1910-login.png' });

  console.log(`---- total=${pass + fail} fail=${fail}`);
  console.log('errors:', errs.length ? errs.slice(0, 4).join(' | ') : 'none');
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
