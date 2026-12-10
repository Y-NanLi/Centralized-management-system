/* 经典编辑器通路：新前端退役后，?classic=1 仍要能开新建和编辑
   只读检查，不改数据（不保存） */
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

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1500, height: 1000 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  await login(page);

  /* ---------- 新建：经典编辑器 ---------- */
  await page.goto(BASE + '#/doc/new?classic=1');
  await page.waitForTimeout(4000);
  const v1 = await page.evaluate(() => {
    const v = document.getElementById('view');
    return { len: v ? v.innerText.trim().length : 0, iframe: v ? v.querySelectorAll('iframe').length : 0, html: v ? v.innerHTML.length : 0 };
  });
  ok(v1.len > 60 || v1.iframe > 0, '经典新建编辑器渲染出来', `len=${v1.len} iframe=${v1.iframe}`);
  ok(!/页面没能加载出来/.test(await page.locator('#view').innerText()), '经典新建不是错误提示页');
  await page.screenshot({ path: OUT + 'classic-new.png' });

  /* ---------- 编辑：经典编辑器带出单据 ---------- */
  const list = await page.evaluate(async () => {
    const tk = localStorage.getItem('token') || '';
    const r = await fetch('/api/documents?page=1&page_size=5', { headers: { Authorization: 'Bearer ' + tk } });
    return r.json();
  });
  const doc = list && list.data && list.data.items && list.data.items[0];
  ok(!!doc, '取到一张已有单据用于编辑', doc ? doc.doc_no : '无');

  if (doc) {
    await page.goto(BASE + '#/doc/edit?classic=1&id=' + doc.id);
    await page.waitForTimeout(4500);
    const txt = await page.locator('#view').innerText();
    ok(txt.includes(doc.doc_no), '经典编辑器带出单号 ' + doc.doc_no);
    ok(!/页面没能加载出来/.test(txt), '经典编辑不是错误提示页');
    await page.screenshot({ path: OUT + 'classic-edit.png' });
  }

  /* ---------- 默认（非 classic）仍走新编辑器 ---------- */
  await page.goto(BASE + '#/doc/new');
  await page.waitForTimeout(4000);
  ok(!/页面没能加载出来/.test(await page.locator('#view').innerText()), '默认新建走新编辑器且没报错');

  const fatal = errs.filter((e) => !/favicon|404/i.test(e));
  ok(fatal.length === 0, '无 JS 异常', fatal.slice(0, 2).join(' | '));

  console.log(`---- total=${pass + fail} fail=${fail}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log('FAIL 脚本异常  <' + e.message + '>'); process.exit(1); });
