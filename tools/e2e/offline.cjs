/* 离线客户端端到端（v2.13：在线用云端数据、离线用本机数据、恢复后只上传本机改动）：
   网页接口生成单文件 exe → 启动（在线模式：/api 转发主站用云端数据）→ 改到不可达地址切本机数据
   → 本机建客户 / 报价 / 送货单 / 提交仓库 / 传附件 → 改回主站地址自动上传并切回云端
   → 主站查到离线改动的数据、附件不同步、撞号换号 → 仓库版 / 业务员版快照裁剪与上传
   用法：先让服务在 127.0.0.1:9000 跑起来，然后 npm run e2e -- offline
   账号：E2E_OFF_USER / E2E_OFF_PWD；仓库版加 E2E_OFF_WH_USER / E2E_OFF_WH_PWD；业务员版加 E2E_OFF_SALES_USER / E2E_OFF_SALES_PWD。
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

async function getClientExe(tok, outFile) {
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

/* 改服务器地址（离线客户端的「改地址」按钮）→ 返回切换后的状态 */
async function setServer(localBase, tok, url) {
  return req(localBase, '/api/offline/config', { method: 'POST', body: { server_url: url } }, tok);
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
    const len = await getClientExe(tokM, exe);
    ok(len > 50 * 1024 * 1024, '网页接口生成单文件 exe', `${len} B`);
    const fd = fs.openSync(exe, 'r'); const mz = Buffer.alloc(2); fs.readSync(fd, mz, 0, 2, 0); fs.closeSync(fd);
    ok(mz.toString() === 'MZ', 'exe 是 PE 文件（MZ 头）');

    /* ---------- 2. 启动：服务器在线 → 云端数据模式 ---------- */
    const home = path.join(tmp, 'home');
    const PORT = 19300 + (Number(stamp) % 200);
    const LOCAL = 'http://127.0.0.1:' + PORT;
    const child1 = launch(exe, home, PORT);
    children.push(child1);
    ok(await waitReady(PORT), '离线客户端启动成功（本机 ' + PORT + '）', '');
    ok((await req(LOCAL, '/api/offline/ping')).data.offline === true, '/api/offline/ping 返回 offline:true');
    const logTxt = (() => { try { return fs.readFileSync(path.join(home, 'client.log'), 'utf8'); } catch { return ''; } })();
    ok(!logTxt.includes('毒鸡汤语料导入失败') && fs.existsSync(path.join(home, 'app', 'src', 'data', 'quotes.json')), '离线客户端带上了毒鸡汤语料文件，启动不再报 ENOENT');

    /* 在线模式：登录转发到主站，读写都走云端数据 */
    const tokL = await login(LOCAL, USER, PWD);
    ok(!!tokL, '在线模式下登录经本机网关转发到主站成功');
    let st = await req(LOCAL, '/api/offline/status', {}, tokL);
    ok(st.data && st.data.offline === true && st.data.mode === 'cloud' && st.data.reachable === true, '状态条：mode=cloud（在线 · 使用云端数据）', JSON.stringify(st.data && { m: st.data.mode, r: st.data.reachable }));
    ok(st.data && st.data.version && st.data.server_version, 'status 带客户端版本与服务器版本（用于升级提醒）', JSON.stringify(st.data && { v: st.data.version, s: st.data.server_version }));
    const pr0 = await req(LOCAL, '/api/offline/probe', {}, tokL);
    ok(pr0.data && pr0.data.reachable === true && pr0.data.mode === 'cloud' && !!pr0.data.server_version, '快速探测 /api/offline/probe 返回 reachable:true + mode=cloud', JSON.stringify(pr0.data));

    const cloudCustName = 'ZZ离线E2E云端客户' + stamp;
    const cCloud = await req(MAIN, '/api/customers', { method: 'POST', body: { name: cloudCustName, contact: '云端' } }, tokM);
    ok(cCloud.j && cCloud.j.ok, '主站在线新建客户（云端数据）');
    const seenCloud = await findCust(LOCAL, tokL, cloudCustName);
    ok(!!seenCloud, '在线模式：客户端直接读到主站刚建的客户（用云端数据）');
    const cViaLocal = await req(LOCAL, '/api/customers', { method: 'POST', body: { name: 'ZZ离线E2E在线写入' + stamp, contact: '写入走云端' } }, tokL);
    ok(cViaLocal.data && cViaLocal.data.id < 900000000, '在线模式：在客户端里新建客户直接写进主站（id 为主站段）', String(cViaLocal.data && cViaLocal.data.id));
    const mainSeesWrite = await findCust(MAIN, tokM, 'ZZ离线E2E在线写入' + stamp);
    ok(!!mainSeesWrite, '在线模式：客户端新建的客户主站立即可见');

    /* ---------- 3. 服务器连不上 → 本机数据模式 ---------- */
    const offCfg = await setServer(LOCAL, tokL, 'http://127.0.0.1:1/');
    ok(offCfg.j && offCfg.j.ok && offCfg.data.server_url === 'http://127.0.0.1:1' && offCfg.data.mode === 'local' && offCfg.data.reachable === false, '改到不可达地址：立即切到 mode=local（离线模式 · 使用本机数据）', JSON.stringify(offCfg.data && { m: offCfg.data.mode, r: offCfg.data.reachable, u: offCfg.data.server_url }));
    ok((await req(LOCAL, '/api/offline/probe', {}, tokL)).data.reachable === false, '服务器不可达时 /api/offline/probe 快速返回 reachable:false');
    ok((await req(LOCAL, '/api/customers', { method: 'GET' }, tokL)).j.ok, '切本机后主站 token 仍可用（可信 token，不用重新登录）');
    ok(!(await findCust(LOCAL, tokL, cloudCustName)), '离线模式：看不到云端刚建的客户（用的是本机快照数据，不是云端）');
    const dq = await req(LOCAL, '/api/daily-quote', {}, tokL);
    ok(dq.j && dq.j.ok && dq.data && typeof dq.data.text === 'string' && dq.data.text.length > 0, '离线模式：/api/daily-quote 正常返回', JSON.stringify(dq.j).slice(0, 160));

    /* 本机开单：客户 → 报价 → 转送货单 → 提交仓库 */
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
    ok(st1.data && st1.data.pending_total >= 4, '待上传计数 ≥ 4（客户 / 货品 / 两张单据）', JSON.stringify(st1.data && st1.data.pending));
    ok(!(await findCust(MAIN, tokM, custName)) && !(await findDoc(MAIN, tokM, 'ZZ离线E2E报价' + stamp)), '离线期间的改动还在本机，主站看不到');

    /* 离线时给单据上传附件：附件不参与同步 */
    const attName = 'ZZ离线E2E附件' + stamp + '.txt';
    const upL = await uploadFile(LOCAL, `/api/documents/${quote.id}/files`, tokL, attName, 'local-only-' + stamp);
    ok(upL.j && upL.j.ok && upL.data && upL.data.length === 1, '离线时给单据上传附件（只存本机）', JSON.stringify(upL.j).slice(0, 120));

    /* 撞号准备：离线再建一张单号稍后主站先占 */
    const q2 = await req(LOCAL, '/api/documents', { method: 'POST', body: { type: 'quote', title: 'ZZ离线E2E撞号报价' + stamp, payload: { cust: { name: custName }, items: [{ name: 'ZZ离线E2E撞号货品' + stamp, spec: 'X1', qty: 1, price: 20 }] } } }, tokL);
    ok(q2.j && q2.j.ok, '离线再建一张报价单（准备撞号）', JSON.stringify(q2.j).slice(0, 160));
    const clashNo = q2.data && q2.data.doc_no;
    const blocker = await req(MAIN, '/api/documents', { method: 'POST', body: { type: 'quote', doc_no: clashNo, title: 'ZZ离线E2E占号报价' + stamp, payload: { cust: { name: 'ZZ离线E2E云端客户' + stamp }, items: [{ name: 'ZZ离线E2E占号货品' + stamp, spec: 'Z1', qty: 1, price: 5 }] } } }, tokM);
    ok(blocker.j && blocker.j.ok, '主站用同一个单号先建单（制造撞号）', String(clashNo));

    /* ---------- 4. 服务器恢复：改回主站地址（或点「上传本机改动」）→ 只上传不拉取 → 切回云端数据 ---------- */
    const sDead = await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, tokL);
    ok(sDead.status === 502 && /服务器连不上/.test(String(sDead.j && sDead.j.error)), '服务器连不上时手动点上传：返回离线提示（不改用云端）', JSON.stringify(sDead.j).slice(0, 120));
    const cfgBack = await setServer(LOCAL, tokL, MAIN);
    const upInfo = (cfgBack.data && cfgBack.data.last_upload) || {};
    ok(cfgBack.j && cfgBack.j.ok && cfgBack.data.mode === 'cloud' && cfgBack.data.pending_total === 0 && (upInfo.pending_total || 0) === 0 && !(upInfo.failed || []).length, '改回主站地址：离线改动自动上传并切回云端数据（mode=cloud，待上传归零）', JSON.stringify(cfgBack.data && { m: cfgBack.data.mode, p: cfgBack.data.pending_total, up: upInfo }).slice(0, 240));
    st = await req(LOCAL, '/api/offline/status', {}, tokL);
    ok(st.data && st.data.mode === 'cloud' && st.data.reachable === true && st.data.pending_total === 0 && st.data.last_sync, '上传后状态条恢复「在线 · 使用云端数据」并记下上次上传时间', JSON.stringify(st.data && { m: st.data.mode, p: st.data.pending_total, ls: !!st.data.last_sync }));

    const hit = await findDoc(MAIN, tokM, 'ZZ离线E2E报价' + stamp);
    ok(!!hit, '主站查到离线报价单');
    const hitD = await findDoc(MAIN, tokM, 'ZZ离线E2E客户' + stamp + ' 送货单');
    ok(!!hitD && hit && hitD.doc_no === hit.doc_no && hitD.parent_id === hit.id && hitD.warehouse_status === 'pending', '主站送货单同号、parent 指向报价、状态 pending', JSON.stringify(hitD && [hitD.doc_no, hitD.parent_id, hitD.warehouse_status]));
    const custHit = await findCust(MAIN, tokM, custName);
    ok(!!custHit, '主站查到离线客户');
    const prodHit = listOf((await req(MAIN, `/api/products?q=${encodeURIComponent('ZZ离线E2E货品' + stamp)}`, {}, tokM)).data).find((x) => x.name === 'ZZ离线E2E货品' + stamp);
    ok(!!prodHit, '主站查到离线单据带出的货品');
    const mh = await findDoc(MAIN, tokM, 'ZZ离线E2E撞号报价' + stamp);
    ok(!!mh, '主站查到第二张离线报价单');
    if (mh) {
      ok(mh.doc_no !== clashNo, '撞号后由服务器分配了新单号', `${clashNo} → ${mh.doc_no}`);
      ok(upInfo.renumbered && Object.keys(upInfo.renumbered).length >= 1, '上传结果返回 renumbered', JSON.stringify(upInfo.renumbered));
    }
    if (hit) {
      /* 附件不同步：主站单据附件列表不含离线传的附件 */
      const mFiles = listOf((await req(MAIN, `/api/documents/${hit.id}/files`, {}, tokM)).data);
      ok(!mFiles.some((f) => f.name === attName), '主站单据附件列表不含离线附件（附件不参与同步）', JSON.stringify(mFiles.map((f) => f.name)));
      const cloudDoc = await req(LOCAL, `/api/documents/${hit.id}`, {}, tokL);
      ok(cloudDoc.data && cloudDoc.data.id === hit.id && (cloudDoc.data.children || []).some((c) => c.type === 'delivery'), '切回云端后客户端直接读到主站单据（children 关系正确）');
    }

    /* 在线模式读云端：主站改数据，客户端无需同步即看到 */
    let newDocId = 0, newCustId = 0;
    if (hit) {
      const r1 = await req(MAIN, `/api/documents/${hit.id}/status`, { method: 'POST', body: { status: 'sent' } }, tokM);
      ok(r1.j && r1.j.ok, '主站改报价单状态为已发出');
      const lq = await req(LOCAL, `/api/documents/${hit.id}`, {}, tokL);
      ok(lq.data && lq.data.status === 'sent', '切回云端后主站改的状态客户端立刻可见（不靠拉取同步）', lq.data && lq.data.status);
    }
    {
      const nc = await req(MAIN, '/api/customers', { method: 'POST', body: { name: 'ZZ离线E2E主站客户' + stamp, contact: '王五' } }, tokM);
      newCustId = nc.data && nc.data.id;
      const nd = await req(MAIN, '/api/documents', { method: 'POST', body: { type: 'quote', title: 'ZZ离线E2E主站报价' + stamp, payload: { cust: { name: 'ZZ离线E2E主站客户' + stamp }, items: [{ name: 'ZZ离线E2E主站货品' + stamp, spec: 'M1', qty: 1, price: 10 }] } } }, tokM);
      newDocId = nd.data && nd.data.id;
      ok(!!newCustId && !!newDocId, '主站新建客户 + 报价单');
      ok(!!(await findCust(LOCAL, tokL, 'ZZ离线E2E主站客户' + stamp)) && !!(await findDoc(LOCAL, tokL, 'ZZ离线E2E主站报价' + stamp)), '在线模式：客户端直接看到主站新增的客户与报价单');
    }

    /* 断线再切本机：主站新增的不会出现在本机数据里（本机仍是自己的快照 + 离线改动） */
    await setServer(LOCAL, tokL, 'http://127.0.0.1:1');
    ok(!(await findCust(LOCAL, tokL, 'ZZ离线E2E主站客户' + stamp)) && !!(await findCust(LOCAL, tokL, custName)), '再次断线：本机数据只有本机快照与离线改动，不混入云端新数据');
    st = await req(LOCAL, '/api/offline/status', {}, tokL);
    ok(st.data && st.data.mode === 'local' && st.data.last_sync && st.data.last_result && st.data.last_result.ok === true, '离线状态保留 last_sync / last_result.ok', JSON.stringify(st.data && { ls: !!st.data.last_sync, lr: st.data.last_result }));

    /* ---------- 5. 鉴权 ---------- */
    ok((await req(LOCAL, '/api/offline/sync', { method: 'POST', body: {} }, '')).status === 401, '本机同步接口未登录 401');
    ok((await req(MAIN, '/api/offline/sync', { method: 'POST', body: { since: '', changes: {} } }, '')).status === 401, '主站同步接口无密钥 401');
    ok((await req(MAIN, '/api/offline/status', {}, tokM)).data.offline === false, '主站 /api/offline/status 明确回 offline:false');

    /* ---------- 6. 改服务器地址回主站 + 退出客户端 ---------- */
    const badCfg = await setServer(LOCAL, tokL, 'ftp://x');
    ok(badCfg.status === 400, '非法服务器地址被拒绝（400）', String(badCfg.status));
    const backCfg = await setServer(LOCAL, tokL, MAIN + '/');
    ok(backCfg.j && backCfg.j.ok && backCfg.data.server_url === MAIN && backCfg.data.mode === 'cloud' && backCfg.data.reachable === true, '改回主站地址后 mode=cloud（状态条绿点）', JSON.stringify(backCfg.data && { u: backCfg.data.server_url, m: backCfg.data.mode, r: backCfg.data.reachable }));
    const cj = JSON.parse(fs.readFileSync(path.join(home, 'data', 'client.json'), 'utf8'));
    ok(cj.server_url === MAIN, '改后的地址已写入本机 data/client.json', String(cj.server_url));
    const ex = await req(LOCAL, '/api/offline/exit', { method: 'POST', body: {} }, tokL);
    ok(ex.j && ex.j.ok, '退出接口返回成功');
    const exited = await Promise.race([
      new Promise((r) => child1.once('exit', () => r(true))),
      new Promise((r) => setTimeout(() => r(false), 5000)),
    ]);
    ok(exited, '调用「退出」后本机客户端进程退出');

    /* ---------- 7. 仓库账号版（可选：给了 E2E_OFF_WH_USER 才跑） ---------- */
    if (WH_USER) {
      const tokW = await login(MAIN, WH_USER, WH_PWD);
      const wexe = path.join(tmp, 'wh.exe');
      const wlen = await getClientExe(tokW, wexe);
      ok(wlen > 30 * 1024 * 1024 && wlen < len, '仓库版 exe 更小（只带送货单快照）', `${wlen} B`);
      const wport = PORT + 1;
      const wl = 'http://127.0.0.1:' + wport;
      children.push(launch(wexe, path.join(tmp, 'home-wh'), wport));
      ok(await waitReady(wport), '仓库版客户端启动成功');
      const wt = await login(wl, WH_USER, WH_PWD);
      const wlog = (() => { try { return fs.readFileSync(path.join(tmp, 'home-wh', 'client.log'), 'utf8'); } catch { return ''; } })();
      ok(wlog.includes('毒鸡汤语料已导入') && !wlog.includes('毒鸡汤语料导入失败'), '仓库版客户端首次启动语料导入成功（不再 ENOENT）');
      /* 切本机数据后检查快照裁剪与离线收货 */
      const wcfg = await setServer(wl, wt, 'http://127.0.0.1:1');
      ok(wcfg.data && wcfg.data.mode === 'local', '仓库版切到本机数据模式');
      const wh = await req(wl, '/api/warehouse/deliveries', {}, wt);
      const items = (wh.data && wh.data.items) || [];
      ok(items.length > 0 && items.every((d) => d.type === 'delivery'), '仓库打单只含送货单', String(items.length));
      ok((await req(wl, '/api/users', {}, wt)).status === 403, '仓库账号看不到用户管理（权限没变）');
      const pend = items.find((d) => d.warehouse_status === 'pending');
      if (pend) {
        const rec = await req(wl, `/api/documents/${pend.id}/warehouse`, { method: 'POST', body: { action: 'receive' } }, wt);
        ok(rec.j && rec.j.ok, '离线收货（pending→received）可用');
        const wsk = await setServer(wl, wt, MAIN);
        ok(wsk.data && wsk.data.mode === 'cloud' && wsk.data.pending_total === 0, '仓库版改回主站地址：离线改动自动上传并切回云端', JSON.stringify(wsk.data && { m: wsk.data.mode, p: wsk.data.pending_total }));
        const chk = await req(MAIN, `/api/documents/${pend.id}`, {}, tokM);
        ok(chk.data && chk.data.warehouse_status === 'received', '主站该送货单状态变为 received', chk.data && chk.data.warehouse_status);
      }
    } else {
      console.log('（未给 E2E_OFF_WH_USER，跳过仓库账号版检查）');
    }

    /* ---------- 8. 业务员版（可选：给了 E2E_OFF_SALES_USER 才跑） ---------- */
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
      const slen = await getClientExe(tokS, sexe);
      ok(slen > 30 * 1024 * 1024, '业务员版 exe 生成成功', `${slen} B`);
      const sport = PORT + 2;
      const sl = 'http://127.0.0.1:' + sport;
      children.push(launch(sexe, path.join(tmp, 'home-sales'), sport));
      ok(await waitReady(sport), '业务员版客户端启动成功', '');
      const st = await login(sl, SALES_USER, SALES_PWD);
      /* 切本机数据后检查快照只带业务员自己的数据 */
      const scfg = await setServer(sl, st, 'http://127.0.0.1:1');
      ok(scfg.data && scfg.data.mode === 'local', '业务员版切到本机数据模式', JSON.stringify(scfg.j).slice(0, 200));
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

      /* 离线新增 → 恢复在线自动上传回主站 */
      const sc2 = await req(sl, '/api/customers', { method: 'POST', body: { name: 'ZZ离线E2E业务离线客户' + stamp, contact: '王六' } }, st);
      ok(sc2.data && sc2.data.id >= 900000000, '业务员离线新建客户', JSON.stringify(sc2.j).slice(0, 160));
      const sq2 = await req(sl, '/api/documents', { method: 'POST', body: { type: 'quote', customer_id: sc2.data && sc2.data.id, title: 'ZZ离线E2E业务离线报价' + stamp, payload: { cust: { name: 'ZZ离线E2E业务离线客户' + stamp }, items: [{ name: 'ZZ离线E2E业务离线货品' + stamp, spec: 'B2', qty: 2, price: 30 }] } } }, st);
      ok(sq2.j && sq2.j.ok, '业务员离线新建报价单', JSON.stringify(sq2.j).slice(0, 160));
      const sback = await setServer(sl, st, MAIN);
      ok(sback.data && sback.data.mode === 'cloud' && sback.data.pending_total === 0, '业务员版改回主站地址：离线改动自动上传并切回云端', JSON.stringify(sback.data && { m: sback.data.mode, p: sback.data.pending_total }));
      const mainHit = await findDoc(MAIN, tokM, 'ZZ离线E2E业务离线报价' + stamp);
      ok(!!mainHit, '主站查到业务员离线建的报价单');
      if (mainHit) {
        const dm = await req(MAIN, `/api/documents/${mainHit.id}`, {}, tokM);
        ok(dm.data && dm.data.owner_id === salesId, '主站该单归属业务员本人', String(dm.data && dm.data.owner_id));
      }

      /* 在线模式隔离由主站权限保证：业务员在线时看不到管理员的私单
         并验证越权推送：业务员拿管理员那张单的 uid 硬推上来，服务器应拒收 */
      const ad = await req(MAIN, '/api/documents', { method: 'POST', body: { type: 'quote', title: 'ZZ离线E2E管理员私单' + stamp, payload: { cust: { name: 'ZZ离线E2E主站客户' + stamp }, items: [] } } }, tokM);
      ok(ad.j && ad.j.ok, '主站管理员另建一张不属于业务员的单');
      ok(!(await findDoc(sl, st, 'ZZ离线E2E管理员私单' + stamp)), '在线模式：业务员客户端看不到管理员的私单');
      const adRow = ad.data ? await req(MAIN, `/api/documents/${ad.data.id}`, {}, tokM) : null;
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

    /* ---------- 9. 清理主站测试数据（回收站路径） ---------- */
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