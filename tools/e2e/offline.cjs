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
const SALES_USER = process.env.E2E_OFF_SALES_USER || '';
const SALES_PWD = process.env.E2E_OFF_SALES_PWD || PWD;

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

async function uploadFile(base, p, token, name, content, type = 'text/plain') {
  const fd = new FormData();
  fd.append('file', new Blob([content], { type }), name);
  const r = await fetch(base + p, { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: fd });
  const text = await r.text();
  let j = null;
  try { j = JSON.parse(text); } catch { j = { raw: text.slice(0, 200) }; }
  return { status: r.status, j, data: j && j.ok ? j.data : null };
}
async function rawGet(base, p, token) {
  const r = await fetch(base + p, { headers: { Authorization: 'Bearer ' + token } });
  return { status: r.status, buf: Buffer.from(await r.arrayBuffer()) };
}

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
    env: { ...process.env, CRM_CLIENT_HOME: home, CRM_NO_OPEN: '1', CRM_NO_HIDE: '1', CRM_CLIENT_PORT: String(port) },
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
  const created = { docs: [], customers: [], products: [], users: [] };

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

    /* 内置每日语料：以前快照里 quotes 表被清空但语料文件没打进 SEA，启动报 ENOENT 且「今日毒鸡汤」取不出来 */
    const logTxt = (() => { try { return fs.readFileSync(path.join(home, 'client.log'), 'utf8'); } catch { return ''; } })();
    ok(!logTxt.includes('毒鸡汤语料导入失败') && fs.existsSync(path.join(home, 'app', 'src', 'data', 'quotes.json')), '离线客户端带上了毒鸡汤语料文件，启动不再报 ENOENT');
    const dq = await req(LOCAL, '/api/daily-quote', {}, tokL);
    ok(dq.j && dq.j.ok && dq.data && typeof dq.data.text === 'string' && dq.data.text.length > 0, '离线客户端 /api/daily-quote 正常返回', JSON.stringify(dq.j).slice(0, 160));

    const st0 = await req(LOCAL, '/api/offline/status', {}, tokL);
    ok(st0.data && st0.data.offline === true, '本机 /api/offline/status 返回 offline:true', JSON.stringify(st0.j).slice(0, 160));
    ok(st0.data && st0.data.version && st0.data.server_version, 'status 带客户端版本与服务器版本（用于升级提醒）', JSON.stringify(st0.data && { v: st0.data.version, s: st0.data.server_version }));
    const pr0 = await req(LOCAL, '/api/offline/probe', {}, tokL);
    ok(pr0.j && pr0.j.ok && pr0.data.reachable === true && !!pr0.data.server_version, '快速探测 /api/offline/probe 在线时返回 reachable:true + 服务器版本', JSON.stringify(pr0.data));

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

    /* ---------- 7b. v2.12 同步范围扩展（附件 / 成本表 / 应收回款 / 电子章 / 用户列表）+ 冲突提示 ---------- */
    {
      /* 7b-1 附件：离线给单据传附件 → 同步（元数据 + 文件内容）→ 主站下载到同样字节；主站新附件 → 离线拉回 */
      if (hit) {
        const f1Name = 'ZZ离线E2E附件离线' + stamp + '.txt';
        const f1Body = 'hello-from-offline-' + stamp;
        const up1 = await uploadFile(LOCAL, `/api/documents/${hit.id}/files`, tokL, f1Name, f1Body);
        ok(up1.j && up1.j.ok && up1.data && up1.data.length === 1, '离线给单据上传附件', JSON.stringify(up1.j).slice(0, 160));
        const stA = await req(LOCAL, '/api/offline/status', {}, tokL);
        ok(stA.data && stA.data.pending && stA.data.pending.files >= 1 && stA.data.pending.document_files >= 1, '附件与挂接关系都进入待同步', JSON.stringify(stA.data && stA.data.pending));
        const sA = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
        ok(sA.j && sA.j.ok && sA.data.failed.length === 0 && sA.data.blobs && sA.data.blobs.up >= 1 && sA.data.pending_total === 0, '同步把附件元数据和文件内容都传上主站', JSON.stringify(sA.data && { failed: sA.data.failed, blobs: sA.data.blobs }).slice(0, 240));
        const mf1 = listOf((await req(MAIN, `/api/documents/${hit.id}/files`, {}, tokM)).data).find((f) => f.name === f1Name);
        ok(!!mf1, '主站单据附件列表出现离线传的附件');
        if (mf1) {
          const raw = await rawGet(MAIN, `/api/files/${mf1.id}/download`, tokM);
          ok(raw.status === 200 && raw.buf.toString('utf8') === f1Body, '主站附件内容字节与离线一致');
        }
        const f2Name = 'ZZ离线E2E附件主站' + stamp + '.txt';
        const f2Body = 'hello-from-main-' + stamp;
        const up2 = await uploadFile(MAIN, `/api/documents/${hit.id}/files`, tokM, f2Name, f2Body);
        ok(up2.j && up2.j.ok && up2.data && up2.data.length === 1, '主站给单据上传附件');
        const sB = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
        ok(sB.j && sB.j.ok && sB.data.failed.length === 0 && sB.data.blobs && sB.data.blobs.down >= 1, '离线同步拉回主站新附件（含文件内容）', JSON.stringify(sB.data && { failed: sB.data.failed, blobs: sB.data.blobs }).slice(0, 240));
        const lf2 = listOf((await req(LOCAL, `/api/documents/${hit.id}/files`, {}, tokL)).data).find((f) => f.name === f2Name);
        ok(!!lf2, '离线单据附件列表出现主站传的附件');
        if (lf2) {
          const rawL = await rawGet(LOCAL, `/api/files/${lf2.id}/download`, tokL);
          ok(rawL.status === 200 && rawL.buf.toString('utf8') === f2Body, '离线附件内容字节与主站一致');
          const delL = await req(LOCAL, `/api/documents/${hit.id}/files/${lf2.id}`, { method: 'DELETE' }, tokL);
          ok(delL.j && delL.j.ok, '离线从单据移除附件');
          const sC = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
          ok(sC.j && sC.j.ok && sC.data.failed.length === 0, '移除附件同步成功');
          const mls = listOf((await req(MAIN, `/api/documents/${hit.id}/files`, {}, tokM)).data);
          ok(!mls.some((f) => f.name === f2Name), '主站单据附件列表里已移除该附件');
        }
      }

      /* 7b-2 成本表双向：离线新建 → 主站；主站改名 / 删除 → 离线 */
      if (custHit) {
        const costName = 'ZZ离线E2E成本' + stamp;
        const costItems = [{ part: 'ZZ离线E2E配件' + stamp, model: 'C' + stamp, qty: 1, net: 100, gross: 113 }];
        const cc = await req(LOCAL, '/api/costs', { method: 'POST', body: { name: costName, items: costItems, plans: [10, 20], tax_rate: 13 } }, tokL);
        ok(cc.j && cc.j.ok && cc.data && cc.data.id >= 900000000, '离线新建成本表', JSON.stringify(cc.j).slice(0, 160));
        const sD = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
        ok(sD.j && sD.j.ok && sD.data.failed.length === 0, '成本表同步成功', JSON.stringify(sD.data && sD.data.failed).slice(0, 200));
        const mCost = listOf((await req(MAIN, '/api/costs?q=' + encodeURIComponent(costName), {}, tokM)).data).find((x) => x.name === costName);
        ok(!!mCost, '主站查到离线新建的成本表');
        if (mCost && cc.data) {
          const lcLoc = await req(LOCAL, `/api/costs/${mCost.id}`, {}, tokL);
          ok(lcLoc.j && lcLoc.j.ok && lcLoc.data && lcLoc.data.id === mCost.id && (lcLoc.data.items || []).length === 1, '本地成本表 id 已改为主站 id 且明细完整');
          const costName2 = costName + '主站改';
          const um = await req(MAIN, '/api/costs', { method: 'POST', body: { id: mCost.id, name: costName2, customer_id: custHit.id, tax_rate: 13, items: costItems, plans: [10] } }, tokM);
          ok(um.j && um.j.ok, '主站改成本表名称');
          const sE = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
          const lc2 = await req(LOCAL, `/api/costs/${mCost.id}`, {}, tokL);
          ok(sE.j && sE.j.ok && lc2.data && lc2.data.name === costName2, '主站改名同步到离线客户端', String(lc2.data && lc2.data.name));
          const dm = await req(MAIN, `/api/costs/${mCost.id}`, { method: 'DELETE' }, tokM);
          ok(dm.j && dm.j.ok, '主站删除成本表（软删）');
          const sF = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
          const still = listOf((await req(LOCAL, '/api/costs?q=' + encodeURIComponent(costName), {}, tokL)).data).some((x) => x.id === mCost.id);
          ok(sF.j && sF.j.ok && !still, '主站删除成本表同步到离线客户端');
        }
      }

      /* 7b-3 应收 / 回款双向（核销明细跟着回款一起同步） */
      if (custHit) {
        const arTitle = 'ZZ离线E2E应收' + stamp;
        const ar = await req(LOCAL, '/api/receivables', { method: 'POST', body: { customer_id: custHit.id, title: arTitle, amount: 1000, due_date: '2026-12-31' } }, tokL);
        ok(ar.j && ar.j.ok && ar.data && ar.data.id >= 900000000, '离线新建应收', JSON.stringify(ar.j).slice(0, 160));
        const arIdLocal = ar.data && ar.data.id;
        const payRef = 'ZZPAY' + stamp;
        const pay = await req(LOCAL, '/api/payments', { method: 'POST', body: { customer_id: custHit.id, amount: 400, pay_date: '2026-12-22', method: 'bank', ref_no: payRef, note: 'ZZ离线E2E回款', allocs: [{ receivable_id: arIdLocal, amount: 400 }] } }, tokL);
        ok(pay.j && pay.j.ok && pay.data && pay.data.id >= 900000000 && (pay.data.allocs || []).length === 1, '离线新建回款并核销本地应收', JSON.stringify(pay.j).slice(0, 200));
        const sG = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
        ok(sG.j && sG.j.ok && sG.data.failed.length === 0, '应收回款同步成功', JSON.stringify(sG.data && sG.data.failed).slice(0, 200));
        const mar = listOf((await req(MAIN, '/api/receivables?q=' + encodeURIComponent(arTitle), {}, tokM)).data).find((x) => x.title === arTitle);
        ok(!!mar && mar.amount === 1000 && mar.received === 400, '主站查到离线应收且已收 400', JSON.stringify(mar && { a: mar.amount, r: mar.received }));
        const mpay = listOf((await req(MAIN, '/api/payments?q=' + encodeURIComponent(payRef), {}, tokM)).data).find((x) => x.ref_no === payRef);
        ok(!!mpay && mpay.amount === 400 && mpay.alloc_count === 1, '主站查到离线回款且核销 1 笔', JSON.stringify(mpay && { a: mpay.amount, n: mpay.alloc_count }));
        if (mar && mpay) {
          const mpFull = await req(MAIN, `/api/payments/${mpay.id}`, {}, tokM);
          const al0 = mpFull.data && mpFull.data.allocs && mpFull.data.allocs[0];
          ok(!!al0 && al0.receivable_id === mar.id && Math.abs(al0.alloc_amount - 400) < 0.001, '主站回款核销指向主站应收 id');
          const mpUpd = await req(MAIN, `/api/payments/${mpay.id}`, { method: 'PUT', body: { amount: 600, allocs: [{ receivable_id: mar.id, amount: 600 }] } }, tokM);
          ok(mpUpd.j && mpUpd.j.ok, '主站把回款改成 600 并改核销金额');
          const sH = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
          const lp = await req(LOCAL, `/api/payments/${mpay.id}`, {}, tokL);
          const lr = await req(LOCAL, `/api/receivables/${mar.id}`, {}, tokL);
          ok(sH.j && sH.j.ok && lp.data && Math.abs(lp.data.amount - 600) < 0.001 && (lp.data.allocs || []).length === 1 && Math.abs(lp.data.allocs[0].alloc_amount - 600) < 0.001, '主站改回款与核销同步到离线客户端', JSON.stringify(lp.data && { a: lp.data.amount, al: lp.data.allocs }));
          ok(lr.data && Math.abs(lr.data.received - 600) < 0.001 && Math.abs(lr.data.outstanding - 400) < 0.001, '离线应收已收 / 未收跟着核销变化', JSON.stringify(lr.data && { r: lr.data.received, o: lr.data.outstanding }));
          const mDelP = await req(MAIN, `/api/payments/${mpay.id}`, { method: 'DELETE' }, tokM);
          ok(mDelP.j && mDelP.j.ok, '主站删除回款');
          const sI = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
          const lr2 = await req(LOCAL, `/api/receivables/${mar.id}`, {}, tokL);
          ok(sI.j && sI.j.ok && lr2.data && Math.abs(lr2.data.received) < 0.001, '主站删回款后离线应收已收归零', JSON.stringify(lr2.data && lr2.data.received));
          const mDelR = await req(MAIN, `/api/receivables/${mar.id}`, { method: 'DELETE' }, tokM);
          ok(mDelR.j && mDelR.j.ok, '主站删除应收');
          const sJ = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
          const lrGone = listOf((await req(LOCAL, '/api/receivables?q=' + encodeURIComponent(arTitle), {}, tokL)).data).some((x) => x.id === mar.id);
          ok(sJ.j && sJ.j.ok && !lrGone, '主站删除应收同步到离线客户端');
        }
      }

      /* 7b-4 电子章双向（章图二进制一起传） */
      const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');
      const stampName = 'ZZ离线E2E电子章' + stamp;
      const lsUp = await uploadFile(LOCAL, '/api/stamps', tokL, stampName + '.png', png, 'image/png');
      ok(lsUp.j && lsUp.j.ok && lsUp.data && lsUp.data.length === 1, '离线上传电子章', JSON.stringify(lsUp.j).slice(0, 160));
      const sK = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
      ok(sK.j && sK.j.ok && sK.data.failed.length === 0 && sK.data.blobs.up >= 1, '电子章与章图同步到主站', JSON.stringify(sK.data && { f: sK.data.failed, b: sK.data.blobs }).slice(0, 240));
      const mSt = listOf((await req(MAIN, '/api/stamps', {}, tokM)).data).find((x) => x.name === stampName);
      ok(!!mSt, '主站章库查到离线传的电子章');
      if (mSt) {
        const rawS = await rawGet(MAIN, `/api/files/${mSt.file_id}/download`, tokM);
        ok(rawS.status === 200 && Buffer.compare(rawS.buf, png) === 0, '主站章图文件内容与离线一致');
      }
      const mSt2Name = 'ZZ离线E2E主站章' + stamp;
      const mSt2 = await uploadFile(MAIN, '/api/stamps', tokM, mSt2Name + '.png', png, 'image/png');
      ok(mSt2.j && mSt2.j.ok, '主站新建电子章');
      const sL = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
      const lSt2 = listOf((await req(LOCAL, '/api/stamps', {}, tokL)).data).find((x) => x.name === mSt2Name);
      ok(sL.j && sL.j.ok && !!lSt2, '主站新电子章同步到离线客户端');
      if (lSt2) {
        const rawLS = await rawGet(LOCAL, `/api/files/${lSt2.file_id}/download`, tokL);
        ok(rawLS.status === 200 && Buffer.compare(rawLS.buf, png) === 0, '离线拿到主站新章图内容');
      }

      /* 7b-5 用户列表：主站新增用户 → 离线客户端用户列表跟着更新 */
      const newUName = 'zzoffnew' + stamp;
      const nu = await req(MAIN, '/api/users', { method: 'POST', body: { username: newUName, name: 'ZZ离线E2E新同事' + stamp, role: 'sales', password: 'zzpass1234' } }, tokM);
      ok(nu.j && nu.j.ok && nu.data && nu.data.id, '主站在线新增一个业务员账号', JSON.stringify(nu.j).slice(0, 160));
      const sM = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
      const lu = listOf((await req(LOCAL, '/api/users', {}, tokL)).data).find((x) => x.username === newUName);
      ok(sM.j && sM.j.ok && lu && lu.name === 'ZZ离线E2E新同事' + stamp && lu.role === 'sales', '主站新增用户同步到离线客户端用户列表', JSON.stringify(lu).slice(0, 160));
      if (nu.data && nu.data.id) created.users.push(nu.data.id);

      /* 7b-6 冲突提示：两边都改同一客户（服务器更新）→ 同步返回 overwritten 明细并以服务器为准 */
      if (custHit) {
        const e1 = await req(LOCAL, `/api/customers/${custHit.id}`, { method: 'PUT', body: { name: custName, contact: '离线先改', phone: '13900000001' } }, tokL);
        ok(e1.j && e1.j.ok, '离线先改客户联系人');
        await new Promise((r) => setTimeout(r, 60));
        const e2 = await req(MAIN, `/api/customers/${custHit.id}`, { method: 'PUT', body: { name: custName, contact: '主站后改', phone: '13900000002' } }, tokM);
        ok(e2.j && e2.j.ok, '主站后改同一客户（时间更新）');
        await new Promise((r) => setTimeout(r, 30));
        const sN = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
        const ov = (sN.data && sN.data.overwritten) || [];
        ok(sN.j && sN.j.ok && sN.data.failed.length === 0 && ov.length >= 1 && ov.some((x) => x.tbl === 'customers' && String(x.label || '').includes(custName) && x.server_updated_at > x.local_updated_at), '同步返回「被服务器较新版本覆盖」明细', JSON.stringify(ov).slice(0, 240));
        const lc3 = await req(LOCAL, `/api/customers/${custHit.id}`, {}, tokL);
        ok(lc3.data && lc3.data.contact === '主站后改', '冲突后本地客户以服务器版本为准', lc3.data && lc3.data.contact);
        const stN = await req(LOCAL, '/api/offline/status', {}, tokL);
        ok(stN.data && stN.data.last_result && stN.data.last_result.overwritten >= 1 && stN.data.pending_total === 0, '离线状态 last_result 记下冲突条数且待同步归零', JSON.stringify(stN.data && stN.data.last_result));
      }
    }

    /* ---------- 8. 鉴权 ---------- */
    ok((await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, '')).status === 401, '本机同步接口未登录 401');
    ok((await req(MAIN, '/api/offline/sync', { method: 'POST', body: { since: '', changes: {} } }, '')).status === 401, '主站同步接口无密钥 401');
    ok((await req(MAIN, '/api/offline/status', {}, tokM)).data.offline === false, '主站 /api/offline/status 明确回 offline:false');

    /* ---------- 8b. 状态条：改服务器地址 + 退出客户端 ---------- */
    const badCfg = await req(LOCAL, '/api/offline/config', { method: 'POST', body: { server_url: 'ftp://x' } }, tokL);
    ok(badCfg.status === 400, '非法服务器地址被拒绝（400）', String(badCfg.status));
    const offCfg = await req(LOCAL, '/api/offline/config', { method: 'POST', body: { server_url: 'http://127.0.0.1:1/' } }, tokL);
    ok(offCfg.j && offCfg.j.ok && offCfg.data.server_url === 'http://127.0.0.1:1' && offCfg.data.reachable === false, '改到不可达地址：去尾斜杠保存，reachable=false（状态条红点）', JSON.stringify(offCfg.data && { u: offCfg.data.server_url, r: offCfg.data.reachable }));
    const pr1 = await req(LOCAL, '/api/offline/probe', {}, tokL);
    ok(pr1.j && pr1.j.ok && pr1.data.reachable === false, '服务器不可达时 /api/offline/probe 快速返回 reachable:false', JSON.stringify(pr1.data));
    const backCfg = await req(LOCAL, '/api/offline/config', { method: 'POST', body: { server_url: MAIN + '/' } }, tokL);
    ok(backCfg.j && backCfg.j.ok && backCfg.data.server_url === MAIN && backCfg.data.reachable === true, '改回主站地址后 reachable=true（状态条绿点）', JSON.stringify(backCfg.data && { u: backCfg.data.server_url, r: backCfg.data.reachable }));
    const cj = JSON.parse(fs.readFileSync(path.join(home, 'data', 'client.json'), 'utf8'));
    ok(cj.server_url === MAIN, '改后的地址已写入本机 data/client.json', String(cj.server_url));
    const ex = await req(LOCAL, '/api/offline/exit', { method: 'POST', body: {} }, tokL);
    ok(ex.j && ex.j.ok, '退出接口返回成功');
    const exited = await Promise.race([
      new Promise((r) => child1.once('exit', () => r(true))),
      new Promise((r) => setTimeout(() => r(false), 5000)),
    ]);
    ok(exited, '调用「退出」后本机客户端进程退出');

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
      const wlog = (() => { try { return fs.readFileSync(path.join(tmp, 'home-wh', 'client.log'), 'utf8'); } catch { return ''; } })();
      ok(wlog.includes('毒鸡汤语料已导入') && !wlog.includes('毒鸡汤语料导入失败'), '仓库版客户端首次启动语料导入成功（不再 ENOENT）');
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

    /* ---------- 9b. 业务员版（可选：给了 E2E_OFF_SALES_USER 才跑） ---------- */
    if (SALES_USER) {
      const tokS = await login(MAIN, SALES_USER, SALES_PWD);
      const meS = await req(MAIN, '/api/auth/me', {}, tokS);
      const salesId = meS.data && meS.data.user && meS.data.user.id;
      ok(!!salesId && meS.data.user.role === 'sales', '业务员在主站登录成功', JSON.stringify(meS.data && meS.data.user && meS.data.user.role));

      /* 先在主站给业务员本人建一条客户 + 报价，验证快照会带上他自己的数据 */
      const sc = await req(MAIN, '/api/customers', { method: 'POST', body: { name: 'ZZ离线E2E业务客户' + stamp, contact: '本人' } }, tokS);
      ok(sc.j && sc.j.ok, '业务员在主站建自己的客户', JSON.stringify(sc.j).slice(0, 160));
      const sq = await req(MAIN, '/api/documents', { method: 'POST', body: { type: 'quote', customer_id: sc.data && sc.data.id, title: 'ZZ离线E2E业务报价' + stamp, payload: { cust: { name: 'ZZ离线E2E业务客户' + stamp }, items: [{ name: 'ZZ离线E2E业务货品' + stamp, spec: 'B1', qty: 1, price: 9 }] } } }, tokS);
      ok(sq.j && sq.j.ok, '业务员在主站建自己的报价单', JSON.stringify(sq.j).slice(0, 160));

      const sexe = path.join(tmp, 'sales.exe');
      const slen = await getClientExe(tokS, SALES_USER, sexe);
      ok(slen > 30 * 1024 * 1024, '业务员版 exe 生成成功', `${slen} B`);
      const sport = PORT + 2;
      const sl = 'http://127.0.0.1:' + sport;
      children.push(launch(sexe, path.join(tmp, 'home-sales'), sport));
      ok(await waitReady(sport), '业务员版客户端启动成功', '');
      const st = await login(sl, SALES_USER, SALES_PWD);

      /* 快照里不该出现管理员的数据，只该有业务员自己的 */
      const lc = listOf((await req(sl, '/api/customers', {}, st)).data);
      ok(lc.length > 0 && lc.every((x) => String(x.name).startsWith('ZZ离线E2E业务')), '业务员客户端只带自己的客户', `${lc.length} 条`);
      const ld = listOf((await req(sl, '/api/documents?pageSize=200', {}, st)).data);
      ok(ld.length > 0 && ld.every((x) => String(x.title).startsWith('ZZ离线E2E业务')), '业务员客户端只带自己的单据（管理员的单没进来）', `${ld.length} 条`);
      ok(!(await findDoc(sl, st, 'ZZ离线E2E报价' + stamp)), '管理员的单据确实不在业务员客户端里');
      const lp = listOf((await req(sl, '/api/products', {}, st)).data);
      ok(lp.every((x) => String(x.name).startsWith('ZZ离线E2E业务')), '业务员客户端只带自己的货品', `${lp.length} 条`);
      ok((await req(sl, '/api/users', {}, st)).status === 403, '业务员在客户端里也看不到用户管理');
      const stt = await req(sl, '/api/offline/status', {}, st);
      ok(stt.data && stt.data.offline === true && stt.data.role === 'sales', '业务员客户端拿到离线状态', JSON.stringify(stt.j).slice(0, 160));

      /* 离线新增 + 同步回主站 */
      const sc2 = await req(sl, '/api/customers', { method: 'POST', body: { name: 'ZZ离线E2E业务离线客户' + stamp, contact: '王六' } }, st);
      ok(sc2.data && sc2.data.id >= 900000000, '业务员离线新建客户', JSON.stringify(sc2.j).slice(0, 160));
      const sq2 = await req(sl, '/api/documents', { method: 'POST', body: { type: 'quote', customer_id: sc2.data && sc2.data.id, title: 'ZZ离线E2E业务离线报价' + stamp, payload: { cust: { name: 'ZZ离线E2E业务离线客户' + stamp }, items: [{ name: 'ZZ离线E2E业务离线货品' + stamp, spec: 'B2', qty: 2, price: 30 }] } } }, st);
      ok(sq2.j && sq2.j.ok, '业务员离线新建报价单', JSON.stringify(sq2.j).slice(0, 160));
      const ss = await req(sl, '/api/offline/sync', { method: 'POST', body: {} }, st);
      ok(ss.j && ss.j.ok && ss.data.failed.length === 0 && ss.data.pending_total === 0, '业务员离线改动同步回主站', JSON.stringify(ss.data && { pushed: ss.data.pushed, pulled: ss.data.pulled, failed: ss.data.failed }).slice(0, 240));
      const mainHit = await findDoc(MAIN, tokM, 'ZZ离线E2E业务离线报价' + stamp);
      ok(!!mainHit, '主站查到业务员离线建的报价单');
      if (mainHit) {
        const dm = await req(MAIN, `/api/documents/${mainHit.id}`, {}, tokM);
        ok(dm.data && dm.data.owner_id === salesId, '主站该单归属业务员本人', String(dm.data && dm.data.owner_id));
      }

      /* 隔离：主站上管理员另建一张单，业务员同步不该把它拉下来；主站改业务员自己的单要能拉到 */
      const ad = await req(MAIN, '/api/documents', { method: 'POST', body: { type: 'quote', title: 'ZZ离线E2E管理员私单' + stamp, payload: { cust: { name: 'ZZ离线E2E主站客户' + stamp }, items: [] } } }, tokM);
      ok(ad.j && ad.j.ok, '主站管理员另建一张不属于业务员的单');
      const ss2 = await req(sl, '/api/offline/sync', { method: 'POST', body: {} }, st);
      ok(ss2.j && ss2.j.ok, '业务员再同步一次成功');
      ok(!(await findDoc(sl, st, 'ZZ离线E2E管理员私单' + stamp)), '主站别人的新单不会被拉到业务员客户端');
      if (mainHit) {
        const rs = await req(MAIN, `/api/documents/${mainHit.id}/status`, { method: 'POST', body: { status: 'sent' } }, tokM);
        const ss3 = await req(sl, '/api/offline/sync', { method: 'POST', body: {} }, st);
        const lq = await req(sl, `/api/documents/${mainHit.id}`, {}, st);
        ok(rs.j && rs.j.ok && ss3.j && ss3.j.ok && lq.data && lq.data.status === 'sent', '主站改业务员自己的单，能拉回业务员客户端', JSON.stringify([rs.j && rs.j.ok, lq.data && lq.data.status]));
      }
      /* 越权推送：业务员拿管理员那张单的 uid 硬推上来，服务器应拒收 */
      const adRow = mainHit && ad.data ? await req(MAIN, `/api/documents/${ad.data.id}`, {}, tokM) : null;
      if (adRow && adRow.data) {
        const forged = await fetch(MAIN + '/api/offline/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tokS },
          body: JSON.stringify({ since: '', changes: { documents: [{ uid: adRow.data.uid, title: '被业务员篡改', updated_at: new Date(Date.now() + 60000).toISOString() }] } }),
        }).then((r) => r.json());
        ok(forged.ok && (forged.data.failed || []).some((f) => f.tbl === 'documents' && f.uid === adRow.data.uid), '业务员越权改别人的单会被服务器拒收', JSON.stringify(forged.data && forged.data.failed));
        const chk = await req(MAIN, `/api/documents/${ad.data.id}`, {}, tokM);
        ok(chk.data && chk.data.title === 'ZZ离线E2E管理员私单' + stamp, '被拒后管理员的单保持原样');
      }
    } else {
      console.log('（未给 E2E_OFF_SALES_USER，跳过业务员版检查）');
    }

    /* ---------- 10. 清理主站测试数据（回收站路径） ---------- */
    for (const kw of ['ZZ离线E2E']) {
      const ds = listOf((await req(MAIN, `/api/documents?q=${encodeURIComponent(kw)}&pageSize=200`, {}, tokM)).data);
      for (const d of ds) if (String(d.title || '').startsWith(kw)) { created.docs.push(d.id); }
      const cs = listOf((await req(MAIN, `/api/customers?q=${encodeURIComponent(kw)}`, {}, tokM)).data);
      for (const x of cs) if (String(x.name || '').startsWith(kw)) created.customers.push(x.id);
      const ps = listOf((await req(MAIN, '/api/products?q=' + encodeURIComponent(kw), {}, tokM)).data);
      for (const x of ps) if (String(x.name || '').startsWith(kw)) created.products.push(x.id);
      const ss = listOf((await req(MAIN, '/api/stamps', {}, tokM)).data);
      for (const x of ss) if (String(x.name || '').startsWith(kw)) await req(MAIN, `/api/stamps/${x.id}`, { method: 'DELETE' }, tokM);
    }
    const seen = new Set();
    for (const id of created.docs) { if (!id || seen.has(id)) continue; seen.add(id); await req(MAIN, `/api/documents/${id}`, { method: 'DELETE' }, tokM); }
    for (const id of created.customers) await req(MAIN, `/api/customers/${id}`, { method: 'DELETE' }, tokM);
    for (const id of created.products) await req(MAIN, `/api/products/${id}`, { method: 'DELETE' }, tokM);
    for (const id of created.users) await req(MAIN, `/api/users/${id}`, { method: 'DELETE' }, tokM);
    console.log(`（清理：单据 ${seen.size} / 客户 ${created.customers.length} / 货品 ${created.products.length} / 新增用户 ${created.users.length}，单据进入回收站）`);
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