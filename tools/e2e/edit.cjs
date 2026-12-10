/* 编辑已有单据：验证生成器拿到的是详情页那份数据（客户 / 主体），并验证保存后不会写坏 */
const { chromium, BASE, OUT } = require('./pw.cjs');
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS ' + m); } else { fail++; console.log('FAIL ' + m); } };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 1000 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text()); });

  await page.goto(BASE);
  await page.waitForTimeout(2200);
  for (let i = 0; i < 3; i++) {
    if (!(await page.locator('input[name="username"]').count())) break;
    await page.locator('input[name="username"]').fill('admin');
    await page.locator('button[type="submit"]').click();
    await page.waitForTimeout(900);
  }
  await page.waitForTimeout(1500);

  const doc = async (id) => (await page.evaluate(async (i) => {
    const r = await fetch('/api/documents/' + i, { headers: { Authorization: 'Bearer ' + localStorage.getItem('token') } });
    const j = await r.json();
    return j.data || {};
  }, id));

  /* 模拟用户现场：本地留着一份「客户空 + 捷信通」的旧草稿，自动保存关着 */
  await page.evaluate(() => {
    localStorage.removeItem('crm_autosave_v1');
    localStorage.setItem('ac-quote-draft-v1', JSON.stringify({
      no: 'JXT-20260101001', date: '2026-01-01', company: 'jxt',
      cust: { name: '', contact: '', phone: '', fax: '', about: '' },
      self: { name: '苏州捷信通信息技术有限公司', phone: '18915588129', fax: '0512-68138215' },
      items: [{ name: '', spec: '', qty: '', price: '' }],
    }));
  });

  const before = await doc(108);
  console.log('库内: ', before.doc_no, 'company_id=' + before.company_id, before.company_name, '客户=' + (before.customer_name || ''), 'cust=' + JSON.stringify(before.payload.cust && before.payload.cust.name));

  await page.goto(BASE + '#/doc/edit?id=108');
  await page.waitForTimeout(5000);
  const fr = page.frameLocator('.tpl-frame');
  const tag = await fr.locator('#tagCust').innerText().catch((e) => 'ERR:' + e.message.slice(0, 60));
  const nameVal = await fr.locator('#custNameInput').inputValue().catch(() => '');
  const pill = await fr.locator('.coBtn.on').getAttribute('data-co').catch(() => '');
  const selfName = await fr.locator('[data-k="self.name"]').inputValue().catch(() => '');
  const noVal = await fr.locator('[data-k="no"]').inputValue().catch(() => '');
  console.log('编辑器: 标签=' + tag + ' | 购货方=' + nameVal + ' | 主体=' + pill + ' | self=' + selfName + ' | 单号=' + noVal);
  if (String(tag).startsWith('ERR')) {
    const bodyText = await page.locator('body').innerText();
    console.log('页面可见文字片段:\n' + bodyText.slice(0, 500));
  }

  ok(String(tag).includes('鹿鸣机器人'), '工具栏客户显示鹿鸣机器人（不是未选客户）');
  ok(nameVal === '鹿鸣机器人', '购货方输入框带出客户名');
  ok(pill === 'ac', '主体胶囊是安驰（ac）');
  ok(selfName.includes('安驰'), '我方供货方是安驰');
  ok(noVal === 'AC-20261210001', '单号沿用 AC-20261210001');
  await page.screenshot({ path: OUT + 'edit-doc.png' });

  /* 保存：不应该把客户/主体写坏 */
  await fr.locator('#btnSave').click();
  await page.waitForTimeout(3500);
  const after = await doc(108);
  console.log('保存后: company_id=' + after.company_id, after.company_name, 'customer_id=' + after.customer_id, '客户=' + (after.customer_name || ''), 'cust=' + JSON.stringify(after.payload.cust && after.payload.cust.name), 'payload.company=' + after.payload.company);
  ok(Number(after.company_id) === Number(before.company_id), '保存后主体公司未变（' + after.company_name + '）');
  ok(after.payload.cust && after.payload.cust.name === '鹿鸣机器人', '保存后 payload 客户名仍是鹿鸣机器人');
  ok(Number(after.customer_id) === Number(before.customer_id), '保存后客户档案关联未变');
  ok(after.doc_no === 'AC-20261210001', '保存后单号未被改写');

  /* 第二张：有数据的捷信通单，编辑后应原样带出 */
  await page.goto(BASE + '#/docs');
  await page.waitForTimeout(1500);
  await page.goto(BASE + '#/doc/edit?id=106');
  await page.waitForTimeout(6000);
  const fr2 = page.frameLocator('.tpl-frame');
  const tag2 = await fr2.locator('#tagCust').innerText().catch(() => '');
  const pill2 = await fr2.locator('.coBtn.on').getAttribute('data-co').catch(() => '');
  console.log('#106 编辑器: 客户=' + tag2 + ' 主体=' + pill2);
  ok(tag2 !== '' && tag2 !== '未选客户', '#106 编辑时客户信息正常带出（' + tag2 + '）');
  ok(pill2 === 'jxt', '#106 主体是捷信通');

  /* 新建单据仍然是空白客户 + 个人默认主体 */
  await page.goto(BASE + '#/docs');
  await page.waitForTimeout(1500);
  await page.goto(BASE + '#/doc/new?type=quote');
  await page.waitForTimeout(6000);
  const fr3 = page.frameLocator('.tpl-frame');
  const tag3 = await fr3.locator('#tagCust').innerText().catch(() => '');
  ok(tag3 === '未选客户', '新建报价单仍是空白客户（' + tag3 + '）');

  console.log('\nPASS ' + pass + ' / FAIL ' + fail);
  if (errs.length) console.log('页面错误:\n' + errs.slice(0, 8).join('\n'));
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
