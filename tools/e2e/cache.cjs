const { chromium, BASE } = require('./pw.cjs');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  const p = await ctx.newPage();
  const log = [];
  p.on('request', (r) => { if (r.url().includes('127.0.0.1:9000')) log.push({ t: 'req', p: r.url().split('9000')[1], inm: r.headers()['if-none-match'] || '' }); });
  p.on('response', (r) => { if (r.url().includes('127.0.0.1:9000')) log.push({ t: 'res', p: r.url().split('9000')[1], s: r.status() }); });
  await p.goto(BASE);
  await p.waitForTimeout(1500);
  log.length = 0;
  await p.reload({ waitUntil: 'load' });
  await p.waitForTimeout(1500);
  const res = log.filter((x) => x.t === 'res');
  console.log('刷新后响应：', res.map((x) => `${x.p} ${x.s}`).slice(0, 12).join(' | '));
  const reqWithInm = log.filter((x) => x.t === 'req' && x.inm);
  console.log('带 If-None-Match 的请求数：', reqWithInm.length);
  if (reqWithInm.length) console.log('  例：', reqWithInm[0].p, reqWithInm[0].inm);
  const n304 = res.filter((x) => x.s === 304).length;
  const hasInm = reqWithInm.length > 0;
  console.log('  304 数：', n304, '/', res.length);
  /* Chromium 的 request 事件里拿不到 if-none-match 这类条件头，只作参考，判定看 304 */
  console.log('  条件头可见：', hasInm ? '是' : '否（浏览器不暴露，按 304 判定）');
  console.log(n304 > 0 ? `PASS 命中 304（${n304} 个）` : 'FAIL 没有任何 304');
  console.log(`---- total=1 fail=${n304 > 0 ? 0 : 1}`);
  await browser.close();
  process.exit(n304 > 0 ? 0 : 1);
})();
