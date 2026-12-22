/* 离线客户端端到端：网页同款接口生成单文件 exe → 本机独立运行 → 离线建单 → 同步回主站 → 主站改动拉回 → 撞号改号
   用法：先让服务在 127.0.0.1:9000 跑起来，然后
     npm run e2e -- offline
   账号：默认 admin（免密）或 E2E_OFF_USER / E2E_OFF_PWD；仓库账号版再加 E2E_OFF_WH_USER / E2E_OFF_WH_PWD。
   全部用 ZZ离线E2E 前缀自建数据，跑完停掉 exe、删临时目录、删主站测试数据 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const MAIN = (process.env.E2E_BASE || 'http://127.0.0.1:9000').replace(/\/+$/, '');
const USER = process.env.E2E_OFF_USER || 'admin';
const PWD = process.env.E2E_OFF_PWD || process.env.E2E_ADMIN_PWD || '';
const WH_USER = process.env.E2E_OFF_WH_USER || '';
const WH_PWD = process.env.E2E_OFF_WH_PWD || PWD;

let pass = 0, fail = 0;
const ok = (c, m, extra = '') => { if (c) { pass++; console.log('PASS ' + m); } else { fail++; console.log('FAIL ' + m + (extra ? '  ' + extra : '')); } };
const listOf = (d) => (Array.isArray(d) ? d : (d && (d.items || d.list)) || []);

async function req(base, p, opt = {}, token = '') {
  const headers = { ...(opt.headers || {}) };
  if (opt.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = 'Bearer ' + token;
  const r = await fetch(base + p, { method: opt.method || 'GET', headers, body: opt.body ? JSON.stringify(opt.body) : undefined });
  const text = await r.text();
  let j = null;
  try { j = JSON.parse(text); } catch { j = { raw: text.slice(0, 200) }; }
  return { status: r.status, j, data: j && j.ok ? j.data : null };
}
async function login(base, username, password) {
  let r = await req(base, '/api/auth/login', { method: 'POST', body: { username, password } });
  let guard = 0;
  while (r.j && r.j.ok && r.j.data && r.j.data.needConfirm && guard++ < 6) {
    r = await req(base, '/api/auth/login/confirm', { method: 'POST', body: { username, ticket: r.j.data.ticket } });
  }
  if (!r.j || !r.j.ok || !r.j.data || !r.j.data.token) throw new Error('登录失败 ' + username + ' @ ' + base + '：' + JSON.stringify(r.j).slice(0, 200));
  return r.j.data.token;
}
const findCust = async (base, tok, name) => listOf((await req(base, `/api/customers?q=${encodeURIComponent(name)}`, {}, tok)).data).find((x) => x.name === name);
const findProd = async (base, tok, name) => listOf((await req(base, `/api/products?q=${encodeURIComponent(name)}`, {}, tok)).data).find((x) => x.name === name);
const findDoc = async (base, tok, title) => listOf((await req(base, `/api/documents?q=${encodeURIComponent(title)}`, {}, tok)).data).find((x) => x.title === title);

async function getClientExe(tok, user, outFile) {
  const r = await fetch(MAIN + '/api/offline/client', { headers: { Authorization: 'Bearer ' + tok } });
  if (!r.ok) throw new Error('生成客户端失败 HTTP ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const buf = Buffer.from(await r.arrayBuffer());
  fs.writeFileSync(outFile, buf);
  return buf.length;
}

async function waitReady(port, ms = 60000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/api/offline/ping`);
      /* 离线客户端里 ping 不存在（404）也算已启动：只要 HTTP 有回应就行 */
      if (r.status < 500) return true;
    } catch { /* 还在解压 */ }
    await new Promise((r) => setTimeout(r, 400));
  }
  return false;
}

function launch(exe, home, port) {
  fs.mkdirSync(home, { recursive: true });
  const out = path.join(home, 'client.log');
  const fd = fs.openSync(out, 'a');
  const child = spawn(exe, [], {
    env: { ...process.env, CRM_CLIENT_HOME: home, CRM_NO_OPEN: '1', CRM_CLIENT_PORT: String(port) },
    stdio: ['ignore', fd, fd],
    windowsHide: true,
  });
  return child;
}

(async () => {
  const stamp = String(Date.now()).slice(-6);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'crm-e2e-offline-'));
  const children = [];
  let tokM = '';
  const created = { docs: [], customers: [], products: [] };

  try {
    tokM = await login(MAIN, USER, PWD);
    console.log('主站登录成功 user=' + USER + ' stamp=' + stamp);

    /* ---------- 1. 生成 exe（管理员版） ---------- */
    const exe = path.join(tmp, 'client.exe');
    const len = await getClientExe(tokM, USER, exe);
    ok(len > 50 * 1024 * 1024, '网页接口生成单文件 exe', `${len} B`);
    const fd = fs.openSync(exe, 'r'); const mz = Buffer.alloc(2); fs.readSync(fd, mz, 0, 2, 0); fs.closeSync(fd);
    ok(mz.toString() === 'MZ', 'exe 是 PE 文件（MZ 头）');

    /* ---------- 2. 启动离线客户端 ---------- */
    const home = path.join(tmp, 'home');
    const PORT = 19300 + (Number(stamp) % 200);
    const LOCAL = 'http://127.0.0.1:' + PORT;
    const child1 = launch(exe, home, PORT);
    children.push(child1);
    ok(await waitReady(PORT), '离线客户端启动成功（本机 ' + PORT + '）', '');
    const tokL = await login(LOCAL, USER, PWD);

    const st0 = await req(LOCAL, '/api/offline/status', {}, tokL);
    ok(st0.data && st0.data.offline === true, '本机 /api/offline/status 返回 offline:true', JSON.stringify(st0.j).slice(0, 160));

    /* ---------- 3. 离线：建客户 → 报价 → 转送货单 → 提交仓库 ---------- */
    const custName = 'ZZ离线E2E客户' + stamp;
    const c1 = await req(LOCAL, '/api/customers', { method: 'POST', body: { name: custName, contact: '张三', phone: '13800000000' } }, tokL);
    ok(c1.data && c1.data.id >= 900000000, '离线新建客户 id 走 10 亿段（不和主站 id 撞）', String(c1.data && c1.data.id));
    const custId = c1.data && c1.data.id;

    const q1 = await req(LOCAL, '/api/documents', {
      method: 'POST',
      body: {
        type: 'quote', customer_id: custId, title: 'ZZ离线E2E报价' + stamp, remark: '离线创建',
        payload: { cust: { name: custName }, items: [{ name: 'ZZ离线E2E货品' + stamp, spec: 'S1', qty: 2, price: 50, unit: '台' }], remark: '离线创建' },
      },
    }, tokL);
    ok(q1.data && q1.data.id > 1e8, '离线新建报价单', JSON.stringify(q1.j).slice(0, 160));
    const quote = q1.data;
    const d1 = await req(LOCAL, `/api/documents/${quote.id}/convert`, { method: 'POST', body: { to: 'delivery' } }, tokL);
    const delivery = d1.data;
    ok(delivery && delivery.type === 'delivery' && delivery.parent_id === quote.id && delivery.doc_no === quote.doc_no, '离线 报价单→送货单（同号、parent 指向报价）', JSON.stringify([delivery && delivery.type, delivery && delivery.parent_id, delivery && delivery.doc_no]));
    const w1 = await req(LOCAL, `/api/documents/${delivery.id}/warehouse`, { method: 'POST', body: { action: 'send' } }, tokL);
    ok(w1.j && w1.j.ok, '离线 送货单提交仓库', JSON.stringify(w1.j).slice(0, 160));

    const st1 = await req(LOCAL, '/api/offline/status', {}, tokL);
    ok(st1.data && st1.data.pending_total >= 4, '待同步计数 ≥ 4（客户 / 货品 / 两张单据）', JSON.stringify(st1.data && st1.data.pending));

    /* ---------- 4. 第一次同步：离线 → 主站 ---------- */
    const s1 = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
    ok(s1.j && s1.j.ok && s1.data.failed.length === 0 && s1.data.pending_total === 0, '第一次同步成功，无失败，待同步归零', JSON.stringify(s1.data && { pushed: s1.data.pushed, pulled: s1.data.pulled, failed: s1.data.failed }).slice(0, 240));
    ok(s1.data && Object.keys(s1.data.renumbered || {}).length === 0, '链条同号不误判撞号', JSON.stringify(s1.data && s1.data.renumbered));

    const hit = await findDoc(MAIN, tokM, 'ZZ离线E2E报价' + stamp);
    ok(!!hit, '主站查到离线报价单');
    const hitD = await findDoc(MAIN, tokM, 'ZZ离线E2E客户' + stamp + ' 送货单');
    ok(!!hitD && hit && hitD.doc_no === hit.doc_no && hitD.parent_id === hit.id && hitD.warehouse_status === 'pending', '主站送货单同号、parent 指向报价、状态 pending', JSON.stringify(hitD && [hitD.doc_no, hitD.parent_id, hitD.warehouse_status]));
    const custHit = await findCust(MAIN, tokM, custName);
    ok(!!custHit, '主站查到离线客户');
    const prodHit = await findProd(MAIN, tokM, 'ZZ离线E2E货品' + stamp);
    ok(!!prodHit, '主站查到离线单据带出的货品');
    if (hit) {
      const localAfter = await req(LOCAL, `/api/documents/${hit.id}`, {}, tokL);
      ok(localAfter.data && localAfter.data.id === hit.id && (localAfter.data.children || []).some((c) => c.type === 'delivery'), '本地单据 id 已改为主站 id，children 关系仍正确');
      if (hitD) {
        const localDel = await req(LOCAL, `/api/documents/${hitD.id}`, {}, tokL);
        ok(localDel.data && localDel.data.parent_id === hit.id, '本地送货单 id / parent_id 同步改写');
      }
    }
    if (custHit) {
      const localCust = await req(LOCAL, `/api/customers/${custHit.id}`, {}, tokL);
      ok(localCust.data && localCust.data.id === custHit.id && localCust.data.name === custName, '本地客户 id 已改为主站 id');
    }

    /* ---------- 5. 主站改数据 + 主站新建（模拟恢复后有人继续用主站） ---------- */
    let newCustId = 0, newDocId = 0;
    if (hit && custHit) {
      const r1 = await req(MAIN, `/api/documents/${hit.id}/status`, { method: 'POST', body: { status: 'sent' } }, tokM);
      ok(r1.j && r1.j.ok, '主站改报价单状态为已发出');
      const r2 = await req(MAIN, `/api/customers/${custHit.id}`, { method: 'PUT', body: { name: custName, contact: '李四', phone: '13900000000' } }, tokM);
      ok(r2.j && r2.j.ok, '主站改客户联系人');
      const nc = await req(MAIN, '/api/customers', { method: 'POST', body: { name: 'ZZ离线E2E主站客户' + stamp, contact: '王五' } }, tokM);
      newCustId = nc.data && nc.data.id;
      const nd = await req(MAIN, '/api/documents', { method: 'POST', body: { type: 'quote', title: 'ZZ离线E2E主站报价' + stamp, payload: { cust: { name: 'ZZ离线E2E主站客户' + stamp }, items: [{ name: 'ZZ离线E2E主站货品' + stamp, spec: 'M1', qty: 1, price: 10 }] } } }, tokM);
      newDocId = nd.data && nd.data.id;
      ok(!!newCustId && !!newDocId, '主站新建客户 + 报价单');
    }

    /* ---------- 6. 第二次同步：主站 → 离线 ---------- */
    const s2 = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
    ok(s2.j && s2.j.ok && s2.data.pulled > 0 && s2.data.failed.length === 0, '第二次同步拉到主站新数据', JSON.stringify(s2.data && { pushed: s2.data.pushed, pulled: s2.data.pulled }).slice(0, 200));
    if (hit) {
      const lq = await req(LOCAL, `/api/documents/${hit.id}`, {}, tokL);
      ok(lq.data && lq.data.status === 'sent', '本地报价单状态被主站改成 sent', lq.data && lq.data.status);
    }
    if (custHit) {
      const lc = await req(LOCAL, `/api/customers/${custHit.id}`, {}, tokL);
      ok(lc.data && lc.data.contact === '李四', '本地客户联系人被主站覆盖', lc.data && lc.data.contact);
    }
    ok(!!(await findCust(LOCAL, tokL, 'ZZ离线E2E主站客户' + stamp)), '本地查到主站新增客户');
    ok(!!(await findDoc(LOCAL, tokL, 'ZZ离线E2E主站报价' + stamp)), '本地查到主站新增报价单');

    /* ---------- 7. 撞号：离线新建单号恰好被主站占用 → 服务器改号，本地跟着改 ---------- */
    {
      const q2 = await req(LOCAL, '/api/documents', { method: 'POST', body: { type: 'quote', title: 'ZZ离线E2E撞号报价' + stamp, payload: { cust: { name: custName }, items: [{ name: 'ZZ离线E2E撞号货品' + stamp, spec: 'X1', qty: 1, price: 20 }] } } }, tokL);
      ok(q2.j && q2.j.ok, '离线再建一张报价单（准备撞号）', JSON.stringify(q2.j).slice(0, 160));
      const clashNo = q2.data && q2.data.doc_no;
      const blocker = await req(MAIN, '/api/documents', { method: 'POST', body: { type: 'quote', doc_no: clashNo, title: 'ZZ离线E2E占号报价' + stamp, payload: { cust: { name: 'ZZ离线E2E主站客户' + stamp }, items: [{ name: 'ZZ离线E2E占号货品' + stamp, spec: 'Z1', qty: 1, price: 5 }] } } }, tokM);
      ok(blocker.j && blocker.j.ok, '主站用同一个单号先建单（制造撞号）', String(clashNo));
      const s3 = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
      ok(s3.j && s3.j.ok && s3.data.failed.length === 0, '第三次同步成功', JSON.stringify(s3.data && { failed: s3.data.failed }).slice(0, 160));
      const mh = await findDoc(MAIN, tokM, 'ZZ离线E2E撞号报价' + stamp);
      ok(!!mh, '主站查到第二张离线报价单');
      if (mh) {
        const la = await req(LOCAL, `/api/documents/${mh.id}`, {}, tokL);
        ok(la.data && la.data.doc_no === mh.doc_no && la.data.doc_no !== clashNo, '撞号后本地单号已改成主站分配的新号', `${clashNo} → ${la.data && la.data.doc_no}`);
        ok(la.data && (la.data.payload && la.data.payload.no) === mh.doc_no, '本地 payload.no 也跟着改了');
        ok(s3.data && Object.keys(s3.data.renumbered || {}).length >= 1, '同步结果返回 renumbered', JSON.stringify(s3.data && s3.data.renumbered));
      }
      const st3 = await req(LOCAL, '/api/offline/status', {}, tokL);
      ok(st3.data && st3.data.last_sync && st3.data.last_result && st3.data.last_result.ok === true, '离线状态里有 last_sync / last_result.ok');
    }

    /* ---------- 8. 鉴权 ---------- */
    ok((await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, '')).status === 401, '本机同步接口未登录 401');
    ok((await req(MAIN, '/api/offline/sync', { method: 'POST', body: { since: '', changes: {} } }, '')).status === 401, '主站同步接口无密钥 401');
    ok((await req(MAIN, '/api/offline/status', {}, tokM)).data.offline === false, '主站 /api/offline/status 明确回 offline:false');

    /* ---------- 9. 仓库账号版（可选：给了 E2E_OFF_WH_USER 才跑） ---------- */
    if (WH_USER) {
      const tokW = await login(MAIN, WH_USER, WH_PWD);
      const wexe = path.join(tmp, 'wh.exe');
      const wlen = await getClientExe(tokW, WH_USER, wexe);
      ok(wlen > 30 * 1024 * 1024 && wlen < len, '仓库版 exe 更小（只带送货单快照）', `${wlen} B`);
      const wport = PORT + 1;
      const wl = 'http://127.0.0.1:' + wport;
      children.push(launch(wexe, path.join(tmp, 'home-wh'), wport));
      ok(await waitReady(wport), '仓库版客户端启动成功');
      const wt = await login(wl, WH_USER, WH_PWD);
      const wh = await req(wl, '/api/warehouse/deliveries', {}, wt);
      const items = (wh.data && wh.data.items) || [];
      ok(items.length > 0 && items.every((d) => d.type === 'delivery'), '仓库打单只含送货单', String(items.length));
      ok((await req(wl, '/api/users', {}, wt)).status === 403, '仓库账号看不到用户管理（权限没变）');
      const pend = items.find((d) => d.warehouse_status === 'pending');
      if (pend) {
        const rec = await req(wl, `/api/documents/${pend.id}/warehouse`, { method: 'POST', body: { action: 'receive' } }, wt);
        ok(rec.j && rec.j.ok, '离线收货（pending→received）可用');
        const ws = await req(wl, '/api/offline/sync', { method: 'POST', body: {} }, wt);
        ok(ws.j && ws.j.ok && ws.data.failed.length === 0, '仓库离线改动同步回主站', JSON.stringify(ws.data && ws.data.pushed));
        const chk = await req(MAIN, `/api/documents/${pend.id}`, {}, tokM);
        ok(chk.data && chk.data.warehouse_status === 'received', '主站该送货单状态变为 received', chk.data && chk.data.warehouse_status);
        created.docs.push(pend.id);
      }
    } else {
      console.log('（未给 E2E_OFF_WH_USER，跳过仓库账号版检查）');
    }

    /* ---------- 10. 清理主站测试数据（回收站路径） ---------- */
    for (const kw of ['ZZ离线E2E']) {
      const ds = listOf((await req(MAIN, `/api/documents?q=${encodeURIComponent(kw)}&pageSize=200`, {}, tokM)).data);
      for (const d of ds) if (String(d.title || '').startsWith(kw)) { created.docs.push(d.id); }
      const cs = listOf((await req(MAIN, `/api/customers?q=${encodeURIComponent(kw)}`, {}, tokM)).data);
      for (const x of cs) if (String(x.name || '').startsWith(kw)) created.customers.push(x.id);
      const ps = listOf((await req(MAIN, `/api/products?q=${encodeURIComponent(kw)}`, {}, tokM)).data);
      for (const x of ps) if (String(x.name || '').startsWith(kw)) created.products.push(x.id);
    }
    const seen = new Set();
    for (const id of created.docs) { if (!id || seen.has(id)) continue; seen.add(id); await req(MAIN, `/api/documents/${id}`, { method: 'DELETE' }, tokM); }
    for (const id of created.customers) await req(MAIN, `/api/customers/${id}`, { method: 'DELETE' }, tokM);
    for (const id of created.products) await req(MAIN, `/api/products/${id}`, { method: 'DELETE' }, tokM);
    console.log(`（清理：单据 ${seen.size} / 客户 ${created.customers.length} / 货品 ${created.products.length}，单据进入回收站）`);
  } catch (e) {
    fail++;
    console.log('FATAL ' + (e && e.stack || e));
  } finally {
    for (const c of children) { try { c.kill(); } catch { /* 已退出 */ } }
    await new Promise((r) => setTimeout(r, 800));
    try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* exe 还占着文件就留着 */ }
  }
  console.log(`\n==== ${pass} pass, ${fail} fail ====`);
  process.exit(fail ? 1 : 0);
})();