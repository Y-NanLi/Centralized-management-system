/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 三个独立单据生成器 <-> 集中管理系统 数据桥
 * 只在 iframe 中带 ?central=1 打开时生效，避免直接打开模板误写系统单据。
 */
(function () {
    'use strict';
    const params = new URLSearchParams(location.search);
    if (params.get('central') !== '1')
        return;
    if (window.parent === window)
        return; // 只允许集中系统 iframe 内回写，直接开模板页不碰系统数据
    const TYPE = /\/quote\.html$/.test(location.pathname) ? 'quote'
        : /\/contract\.html$/.test(location.pathname) ? 'contract'
            : /\/delivery\.html$/.test(location.pathname) ? 'delivery' : '';
    if (!TYPE)
        return;
    const DRAFT_KEY = TYPE === 'quote' ? 'ac-quote-draft-v1'
        : TYPE === 'contract' ? 'sc-contract-draft-v1' : 'shd_draft_v1';
    /* 草稿自动保存总开关（单据顶栏那个按钮改的就是它，默认关） */
    function autoSaveOn() { try {
        return localStorage.getItem('crm_autosave_v1') === '1';
    }
    catch {
        return false;
    } }
    const META_KEY = '__central_template_meta';
    let meta = {};
    try {
        meta = JSON.parse(localStorage.getItem(META_KEY) || '{}') || {};
    }
    catch {
        meta = {};
    }
    meta.type = TYPE;
    meta.docId = Number(meta.docId || params.get('doc') || 0) || 0;
    meta.status = meta.status || 'draft';
    meta.companyId = Number(meta.companyId || params.get('company_id') || 0) || 0;
    meta.autoPrint = meta.autoPrint === true || params.get('print') === '1';
    meta.locked = meta.locked === true;
    /* 生成器里的主体键就是公司代码小写；anch 是安驰旧键，留着兼容老草稿 */
    const KEY_CODE = { jxt: 'jxt', yzl: 'yzl', ac: 'ac', anch: 'ac' };
    const ready = () => window.parent && window.parent !== window
        && window.parent.postMessage({ source: 'central-template', type: 'ready', docType: TYPE }, location.origin);
    const notify = (type, extra) => {
        if (!window.parent || window.parent === window)
            return;
        window.parent.postMessage({ source: 'central-template', type, docType: TYPE, ...(extra || {}) }, location.origin);
    };
    const say = (msg) => {
        try {
            if (typeof window.toast === 'function')
                window.toast(msg);
        }
        catch { /* template toast may not exist */ }
    };
    const readDraft = () => {
        try {
            return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}') || {};
        }
        catch {
            return {};
        }
    };
    const authHeaders = () => {
        const h = { 'Content-Type': 'application/json' };
        const token = localStorage.getItem('token');
        if (token)
            h.Authorization = 'Bearer ' + token;
        return h;
    };
    let companiesPromise = null;
    async function companies() {
        if (!companiesPromise) {
            const token = localStorage.getItem('token');
            companiesPromise = fetch('/api/companies', {
                credentials: 'same-origin',
                headers: token ? { Authorization: 'Bearer ' + token } : {},
            })
                .then((r) => r.json())
                .then((j) => (j && j.ok ? (j.data || []) : []))
                .catch(() => []);
        }
        return companiesPromise;
    }
    let stampsPromise = null;
    async function sharedStamps() {
        if (!stampsPromise) {
            const token = localStorage.getItem('token');
            stampsPromise = fetch('/api/stamps', {
                credentials: 'same-origin',
                headers: token ? { Authorization: 'Bearer ' + token } : {},
            })
                .then((r) => r.json())
                .then((j) => (j && j.ok ? (j.data || []) : []))
                .catch(() => []);
        }
        return stampsPromise;
    }
    async function stampDataUrl(fileId) {
        const token = localStorage.getItem('token');
        const res = await fetch('/api/files/' + fileId + '/raw' + (token ? '?token=' + encodeURIComponent(token) : ''), { credentials: 'same-origin' });
        if (!res.ok)
            throw new Error('章图读取失败 ' + res.status);
        const blob = await res.blob();
        return await new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(String(r.result || ''));
            r.onerror = () => reject(new Error('章图读取失败'));
            r.readAsDataURL(blob);
        });
    }
    function applyTemplateStamp(src, stamp, turnOn) {
        if (typeof window.__centralApplyStamp !== 'function')
            return false;
        window.__centralApplyStamp(src, stamp.id, stamp.file_id, stamp.name, turnOn);
        return true;
    }
    /* ---------------- 参考价样式（灰字 + 时效提示） ---------------- */
    function installRefPriceStyle() {
        if (document.getElementById('centralRefPriceStyle'))
            return;
        const css = document.createElement('style');
        css.id = 'centralRefPriceStyle';
        css.textContent = `
      #editItems input.ref{color:#a6b1c2}
      #editItems input.ref:focus{color:#2b3444}
      #editItems td.amt .refHint{display:block;font-size:10.5px;line-height:1.35;white-space:normal}
      #editItems td.amt .refHint.grey{color:#9aa7ba}
      #editItems td.amt .refHint.amber{color:#c8890a}
      #editItems td.amt .refHint.red{color:#d94a3d}
    `;
        document.head.appendChild(css);
    }
    /* 生成器里确认的新价先排队，保存单据时再统一回写货品库参考单价 */
    const pendingPrices = new Map();
    window.__centralQueuePrice = (pid, price) => {
        const id = Number(pid) || 0;
        const val = Number(price) || 0;
        if (!id || val <= 0)
            return;
        pendingPrices.set(String(id), val);
    };
    async function pushProductPrice(pid, price) {
        const res = await fetch('/api/products/' + pid + '/price', {
            method: 'POST',
            headers: authHeaders(),
            credentials: 'same-origin',
            body: JSON.stringify({ price: price }),
        });
        const j = await res.json().catch(() => ({}));
        if (!res.ok || !j.ok)
            throw new Error((j && j.error) || ('请求失败 ' + res.status));
        return j.data || {};
    }
    async function flushPrices() {
        if (!pendingPrices.size)
            return 0;
        const list = Array.from(pendingPrices.entries());
        let n = 0;
        for (const [pid, price] of list) {
            try {
                await pushProductPrice(pid, price);
                pendingPrices.delete(pid);
                n += 1;
            }
            catch { /* 货品被删或网络失败时保留，下次保存再试 */ }
        }
        return n;
    }
    async function installStampPicker() {
        if (TYPE === 'delivery')
            return;
        const marker = document.querySelector('#btnStampUp');
        const card = marker && marker.closest && marker.closest('.card');
        if (!card)
            return;
        const list = await sharedStamps();
        const stateNow = readDraft();
        const sst = (stateNow && stateNow.stamp) || {};
        let selected = list.find((s) => Number(s.id) === Number(sst.stamp_id)
            || (sst.file_id && Number(s.file_id) === Number(sst.file_id)));
        const hasOwnStamp = !!(sst.data && !sst.stamp_id && !sst.file_id);
        const isNewDoc = !Number(meta.docId);
        const legacyUnselected = !selected && !hasOwnStamp && !isNewDoc;
        if (!selected && !hasOwnStamp && list.length && isNewDoc) {
            const co = await resolveCompany(stateNow);
            selected = list.find((s) => co && Number(s.file_id) === Number(co.stamp_file_id)) || list[0];
        }
        const row = document.createElement('div');
        row.className = 'rowline';
        row.style.marginTop = '0';
        const optionHtml = [
            (hasOwnStamp || legacyUnselected) ? '<option value="" selected>单据原有章（保留）</option>' : '',
            ...list.map((s) => `<option value="${s.id}" ${selected && Number(selected.id) === Number(s.id) ? 'selected' : ''}>${String(s.name || '电子章').replace(/[&<>"']/g, '')}${s.owner_name ? ' · ' + String(s.owner_name).replace(/[&<>"']/g, '') : ''}</option>`),
        ].join('');
        row.innerHTML = `<span class="lbl" style="text-align:left;margin:0">共享电子章</span>
      <select class="field" id="centralStampPick" style="max-width:320px">${optionHtml || '<option value="">暂无共享电子章</option>'}</select>
      <span class="tiny" id="centralStampHint">全系统共用；上传人和管理员可修改 / 删除</span>`;
        const uploadRow = marker.closest('.rowline');
        card.insertBefore(row, uploadRow || null);
        if (uploadRow)
            uploadRow.style.display = 'none';
        card.querySelectorAll('.pnote').forEach((p) => { p.style.display = 'none'; });
        const pick = row.querySelector('#centralStampPick');
        const hint = row.querySelector('#centralStampHint');
        if (meta.locked)
            pick.disabled = true;
        if (!list.length) {
            hint.textContent = '还没有共享电子章，请先在左侧「文件盖章」页上传';
            return;
        }
        const pickStamp = async (stamp, turnOn) => {
            try {
                const src = await stampDataUrl(stamp.file_id);
                if (!applyTemplateStamp(src, stamp, turnOn)) {
                    hint.textContent = '模板尚未准备好，请关闭后重新打开';
                    return false;
                }
                return true;
            }
            catch (e) {
                hint.textContent = e.message || '章图读取失败';
                return false;
            }
        };
        if (selected && !sst.data) {
            await pickStamp(selected, !!sst.on);
        }
        pick.addEventListener('change', async () => {
            const stamp = list.find((s) => Number(s.id) === Number(pick.value));
            if (!stamp)
                return;
            pick.disabled = true;
            const ok = await pickStamp(stamp, true);
            pick.disabled = false;
            if (ok) {
                const legacyOpt = pick.querySelector('option[value=""]');
                if (legacyOpt)
                    legacyOpt.remove();
                hint.textContent = '已选择：' + stamp.name;
            }
        });
    }
    async function resolveCompany(state) {
        const list = await companies();
        if (TYPE === 'delivery') {
            const name = String(state.company || '').trim();
            const byName = list.find((c) => c.name === name || c.short_name === name);
            if (byName)
                return byName;
        }
        else {
            const code = KEY_CODE[state.company] || String(state.company || '').toLowerCase();
            if (code) {
                const byCode = list.find((c) => String(c.code || '').toLowerCase() === code);
                if (byCode)
                    return byCode;
            }
            const selfName = (state.self && state.self.name) || '';
            const byName = list.find((c) => c.name === selfName);
            if (byName)
                return byName;
        }
        return list.find((c) => c.id === meta.companyId) || list[0] || null;
    }
    function quotePayload(st, company) {
        const p = { ...st };
        p.company = company ? company.code : '';
        p.showLogo = st.company !== 'none';
        p.no = st.no || '';
        p.remark = st.remark || '';
        p.items = Array.isArray(st.items) ? st.items.map(cleanItem) : [];
        return p;
    }
    function contractPayload(st, company) {
        const p = { ...st };
        p.company = company ? company.code : '';
        p.showLogo = !!st.logoOn;
        p.no = st.no || '';
        p.remark = st.remark || '';
        p.items = Array.isArray(st.items) ? st.items.map(cleanItem) : [];
        return p;
    }
    /* 编辑时的临时备份不进库 */
    function cleanItem(it) {
        if (!it || typeof it !== 'object')
            return it;
        const out = { ...it };
        delete out._bk;
        return out;
    }
    function deliveryPayload(st, company) {
        return {
            company: company ? company.code : '',
            date: st.date || '',
            no: st.no || '',
            dtype: st.dtype || '送货单',
            customer: st.customer || '',
            cust: { name: st.customer || '' },
            summary: st.summary || '',
            maker: st.maker || '',
            agent: st.agent || '',
            warehouse: st.warehouse || '',
            shipper: st.shipper || '',
            items: Array.isArray(st.items) ? st.items : [],
            showLogo: false,
            showSign: true,
            self: company ? {
                name: company.name, addr: company.addr || '', rep: company.rep || '',
                phone: company.phone || '', fax: company.fax || '',
            } : {},
            remark: '',
        };
    }
    function currentState() {
        if (TYPE === 'delivery')
            return (typeof window.collect === 'function') ? window.collect() : readDraft();
        if (typeof window.__templateOrigSave === 'function') {
            try {
                window.__templateOrigSave(true);
            }
            catch { /* keep last draft */ }
        }
        return readDraft();
    }
    let inFlight = null;
    let queued = null;
    let lastSavedNo = '';
    let baselineState = null;
    let draftTimer = 0;
    /* 取这张单当前公司下一个可用编号（后端按「同一公司同一天」的流水算） */
    async function freshNo(companyId) {
        try {
            const token = localStorage.getItem('token');
            const r = await fetch('/api/number/next?type=' + TYPE + '&company_id=' + (Number(companyId) || 0), {
                credentials: 'same-origin',
                headers: token ? { Authorization: 'Bearer ' + token } : {},
            });
            const j = await r.json().catch(() => ({}));
            return (j && j.ok && j.data && j.data.doc_no) || '';
        }
        catch {
            return '';
        }
    }
    /* 把新编号写回生成器的单号输入框，让页面显示与实际保存的一致 */
    function applyNo(no) {
        try {
            const el = document.querySelector('[data-k="no"]') || document.querySelector('#f_no');
            if (el) {
                el.value = no;
                el.dispatchEvent(new Event('input', { bubbles: true }));
                el.dispatchEvent(new Event('change', { bubbles: true }));
            }
        }
        catch { /* 改不动也不影响已经存进去的单据 */ }
        meta.no = no;
        try {
            localStorage.setItem(META_KEY, JSON.stringify(meta));
        }
        catch { /* ignore */ }
    }
    /* 草稿自动暂存：状态和刚打开时不同才通知父页面，避免初始加载就生成“假草稿”；
       用户在单据顶栏把「自动保存」关掉时，这条链路完全不动 */
    function queueDraft(state) {
        if (!autoSaveOn())
            return;
        if (meta.locked || !state || typeof state !== 'object' || !Object.keys(state).length)
            return;
        let serialized = '';
        try {
            serialized = JSON.stringify(state);
        }
        catch {
            return;
        }
        if (baselineState == null) {
            baselineState = serialized;
            return;
        }
        if (serialized === baselineState)
            return;
        clearTimeout(draftTimer);
        draftTimer = setTimeout(() => {
            notify('draft', { id: meta.docId, state, savedAt: Date.now() });
        }, 250);
    }
    function onUserEdit() {
        if (meta.locked)
            return;
        setTimeout(() => {
            try {
                queueDraft(currentState());
            }
            catch { /* 模板状态尚未就绪时跳过 */ }
        }, 600);
    }
    document.addEventListener('input', onUserEdit, true);
    document.addEventListener('change', onUserEdit, true);
    document.addEventListener('paste', onUserEdit, true);
    document.addEventListener('pointerup', (e) => {
        const t = e.target;
        if (t && t.closest && t.closest('.topbar'))
            return;
        onUserEdit();
    }, true);
    async function doSave(state, reason) {
        if (meta.locked) {
            say('该单据已生成下游单据，关键内容已锁定，这里只能查看和打印');
            return true;
        }
        const company = await resolveCompany(state);
        const companyId = company ? company.id : meta.companyId;
        let payload;
        if (TYPE === 'quote')
            payload = quotePayload(state, company);
        else if (TYPE === 'contract')
            payload = contractPayload(state, company);
        else
            payload = deliveryPayload(state, company);
        const docNo = TYPE === 'delivery' ? (state.no || '') : (state.no || '');
        const docDate = TYPE === 'delivery' ? (state.date || '') : (state.date || '');
        const title = TYPE === 'delivery' ? (state.name || meta.title || '') : (meta.title || '');
        const body = {
            type: TYPE,
            company_id: companyId,
            status: meta.status || 'draft',
            doc_no: docNo,
            doc_date: docDate,
            title,
            remark: TYPE === 'delivery' ? '' : (state.remark || ''),
            tax_rate: TYPE === 'delivery' ? 0 : (Number(state.taxRate) || 0),
            payload,
        };
        const url = meta.docId ? '/api/documents/' + meta.docId : '/api/documents';
        const send = async (b) => {
            const res = await fetch(url, {
                method: meta.docId ? 'PUT' : 'POST',
                headers: authHeaders(),
                credentials: 'same-origin',
                body: JSON.stringify(b),
            });
            const j = await res.json().catch(() => ({}));
            return { res, j };
        };
        let { res, j } = await send(body);
        /* 新建时编号已被占用（多开标签页、页面开着时单号是旧的没刷新）：换下一个可用编号再存一次，
           不让用户白填一单；手填的不规则编号不动，照实报错 */
        if (!res.ok && !meta.docId && /^[A-Z]{2,6}-\d{11}$/.test(docNo)
            && String((j && j.error) || '').includes('单据编号已存在')) {
            const fresh = await freshNo(companyId);
            if (fresh && fresh !== docNo) {
                const retry = { ...body, doc_no: fresh };
                const r2 = await send(retry);
                if (r2.res.ok && r2.j && r2.j.ok) {
                    res = r2.res;
                    j = r2.j;
                    applyNo(fresh);
                    say('原编号 ' + docNo + ' 已被占用，已改用 ' + fresh);
                }
            }
        }
        if (!res.ok || !j.ok)
            throw new Error((j && j.error) || ('请求失败 ' + res.status));
        const doc = j.data || {};
        meta.docId = Number(doc.id || meta.docId);
        meta.status = doc.status || meta.status;
        meta.docNo = doc.doc_no || docNo;
        meta.title = doc.title || title;
        lastSavedNo = doc.doc_no || docNo;
        try {
            baselineState = JSON.stringify(state);
        }
        catch {
            baselineState = null;
        }
        clearTimeout(draftTimer);
        localStorage.setItem(META_KEY, JSON.stringify(meta));
        /* 单据保存成功后再把改过的价格写回货品库 */
        const synced = await flushPrices();
        notify('saved', { id: meta.docId, doc_no: meta.docNo, title: meta.title || '', reason: reason || 'save' });
        say(synced
            ? '已保存到CRM系统：' + (meta.docNo || '') + '；货品库已同步 ' + synced + ' 条参考单价'
            : '已保存到CRM系统：' + (meta.docNo || ''));
        return true;
    }
    async function push(state, reason) {
        queued = { state, reason };
        if (inFlight)
            return inFlight;
        inFlight = (async () => {
            let ok = true;
            while (queued) {
                const task = queued;
                queued = null;
                try {
                    await doSave(task.state, task.reason);
                }
                catch (e) {
                    ok = false;
                    say('系统保存失败：' + e.message);
                }
            }
            inFlight = null;
            return ok;
        })();
        return inFlight;
    }
    /* 包装模板自己的保存入口：只显式保存/打印时同步，输入过程中的自动保存不请求接口。 */
    if (TYPE === 'quote' || TYPE === 'contract') {
        const orig = window.saveNow;
        if (typeof orig === 'function') {
            window.__templateOrigSave = orig;
            window.saveNow = function (silent) {
                const r = orig.apply(this, arguments);
                if (!silent) {
                    const state = readDraft();
                    if (state && Object.keys(state).length)
                        push(state, 'save');
                }
                return r;
            };
        }
        document.addEventListener('click', (e) => {
            const b = e.target && e.target.closest && e.target.closest('button');
            if (b && (b.id === 'btnPrint' || b.id === 'btnPdf')) {
                const state = currentState();
                if (state && Object.keys(state).length)
                    push(state, 'print');
            }
        }, true);
        window.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'p') {
                const state = currentState();
                if (state && Object.keys(state).length)
                    push(state, 'print');
            }
        }, true);
    }
    else {
        const origDoSave = window.doSaveNow;
        if (typeof origDoSave === 'function') {
            window.doSaveNow = function (data) {
                const r = origDoSave.apply(this, arguments);
                if (data && typeof data === 'object')
                    push(data, 'save');
                return r;
            };
        }
        const origPrint = window.doPrint;
        if (typeof origPrint === 'function') {
            window.doPrint = function () {
                try {
                    const data = (typeof window.collect === 'function') ? window.collect() : readDraft();
                    if (data && Object.keys(data).length)
                        push(data, 'print');
                }
                catch { /* 打印入口不因桥接失败而中断 */ }
                return origPrint.apply(this, arguments);
            };
        }
    }
    function hasContent(state) {
        if (!state)
            return false;
        if (TYPE === 'delivery') {
            return !!String(state.customer || '').trim()
                || (Array.isArray(state.items) && state.items.some((x) => String(x.name || '').trim() || String(x.spec || '').trim()));
        }
        return !!String((state.cust && state.cust.name) || '').trim()
            || (Array.isArray(state.items) && state.items.some((x) => String(x.name || '').trim() || String(x.spec || '').trim()));
    }
    /* 嵌入时的返回入口与“新建”隔离：新建统一由集中系统单据列表发起，避免覆盖当前系统单据。 */
    function arrangeTopbar() {
        const bar = document.querySelector('.topbar');
        if (!bar)
            return;
        const oldNew = bar.querySelector('#btnNew');
        if (oldNew)
            oldNew.style.display = 'none';
        if (bar.querySelector('#centralBackBtn'))
            return;
        const btn = document.createElement('button');
        btn.className = 'btn ghost';
        btn.id = 'centralBackBtn';
        btn.textContent = '返回系统';
        btn.title = '保存后返回CRM系统';
        btn.addEventListener('click', async () => {
            if (btn.dataset.busy === '1')
                return;
            btn.dataset.busy = '1';
            btn.textContent = '保存中…';
            const state = currentState();
            const shouldSave = meta.docId || hasContent(state);
            const ok = shouldSave ? await push(state, 'close') : true;
            btn.dataset.busy = '0';
            btn.textContent = '返回系统';
            if (!ok && !confirm('单据保存到CRM系统失败，仍要返回吗？'))
                return;
            notify('close', { id: meta.docId || 0 });
        });
        bar.insertBefore(btn, bar.querySelector('#btnNew') || bar.firstElementChild && bar.firstElementChild.nextSibling);
    }
    /* 测试/排查用：不通过模板 UI 也能直接触发一次系统保存。 */
    window.__templateBridge = { meta, push, currentState, save: () => push(currentState(), 'manual') };
    /* 已生下游的系统单据进入模板时只读，避免在生成器里改出与系统不一致的金额 */
    function applyLockedUi() {
        if (!meta.locked)
            return;
        const allow = new Set(['btnPrint', 'btnPdf', 'btnWord', 'btnHelp', 'btnPvOn', 'pvBack', 'centralBackBtn']);
        document.querySelectorAll('input, textarea, select').forEach((el) => {
            if (el.closest('.topbar'))
                return;
            if (el.tagName === 'SELECT' || el.type === 'checkbox' || el.type === 'radio')
                el.disabled = true;
            else
                el.readOnly = true;
        });
        document.querySelectorAll('button').forEach((b) => {
            if (!allow.has(b.id))
                b.disabled = true;
        });
        const note = document.createElement('div');
        note.id = 'centralLockedNote';
        note.textContent = '该单据已生成下游单据，金额、明细、客户等关键内容已锁定；这里只能查看、打印和导出，状态与备注请回系统详情页修改。';
        note.style.cssText = 'position:sticky;top:0;z-index:20;padding:9px 14px;background:#fff8e8;border-bottom:1px solid #f0dcb4;color:#7a5b22;font:12px/1.7 system-ui,-apple-system,"Microsoft YaHei",sans-serif';
        const bar = document.querySelector('.topbar');
        if (bar && bar.parentNode)
            bar.parentNode.insertBefore(note, bar.nextSibling);
        else
            document.body.insertBefore(note, document.body.firstChild);
    }
    /* ---------------- 条款自定义模板（按账号私有，不共享） ---------------- */
    const escTpl = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    async function termApi(path, opts = {}) {
        const o = opts || {};
        const res = await fetch('/api' + path, {
            method: o.method || 'GET',
            headers: authHeaders(),
            credentials: 'same-origin',
            body: o.body ? JSON.stringify(o.body) : undefined,
        });
        const j = await res.json().catch(() => ({}));
        if (!res.ok || !j.ok)
            throw new Error((j && j.error) || ('请求失败 ' + res.status));
        return j.data;
    }
    async function installTermTemplates() {
        if (TYPE === 'delivery' || meta.locked)
            return;
        const termsApi = window.__centralTermsApi;
        const panel = document.querySelector('#panelTerms');
        const card = panel && panel.querySelector('.card');
        if (!termsApi || !card || !document.querySelector('#termsEditor'))
            return;
        const bar = document.createElement('div');
        bar.id = 'centralTermBar';
        bar.style.cssText = 'margin:0 0 10px;padding:9px 11px;background:#f5f9ff;border:1px solid #dce7f7;border-radius:9px';
        bar.innerHTML = `
      <div class="rowline" style="margin-top:0;flex-wrap:wrap">
        <span class="lbl" style="text-align:left;margin:0">我的条款模板</span>
        <select class="field" id="centralTermPick" style="max-width:220px"></select>
        <button class="btn sm" type="button" id="centralTermApply">套用</button>
        <button class="btn sm" type="button" id="centralTermDefault">设为默认</button>
        <button class="btn sm" type="button" id="centralTermDelete">删除</button>
      </div>
      <div class="rowline" style="margin-top:6px;flex-wrap:wrap">
        <span class="lbl" style="text-align:left;margin:0">模板名称</span>
        <input class="field" id="centralTermName" style="max-width:220px" placeholder="如：整机标准条款" maxlength="40">
        <button class="btn sm primary" type="button" id="centralTermSave">保存模板</button>
        <span class="tiny" id="centralTermMsg" style="flex:1;min-width:180px">只有你自己能看到、修改和使用；默认模板会在新建单据时自动带出，每个类型只有一个默认</span>
      </div>`;
        const title = card.querySelector('.card-title');
        if (title && title.nextSibling)
            card.insertBefore(bar, title.nextSibling);
        else
            card.insertBefore(bar, card.firstChild);
        const pick = bar.querySelector('#centralTermPick');
        const nameInput = bar.querySelector('#centralTermName');
        const msg = bar.querySelector('#centralTermMsg');
        const defBtn = bar.querySelector('#centralTermDefault');
        const say2 = (t) => { msg.textContent = t; };
        let list = [];
        const current = () => list.find((t) => String(t.id) === String(pick.value)) || null;
        function fill() {
            const opts = ['<option value="">（未选择模板）</option>'];
            list.forEach((t) => opts.push(`<option value="${t.id}">${escTpl(t.name)}${t.is_default ? '（默认）' : ''}</option>`));
            pick.innerHTML = opts.join('');
        }
        function syncDefaultBtn() {
            const t = current();
            defBtn.textContent = t && t.is_default ? '取消默认' : '设为默认';
            defBtn.disabled = !t;
            defBtn.title = t && t.is_default ? '取消后新建单据不再自动带出这套条款' : '设为默认后，新建单据自动带出这套条款';
        }
        async function reload(selectId = null) {
            list = await termApi('/term-templates?type=' + TYPE);
            fill();
            if (selectId)
                pick.value = String(selectId);
            const t = current();
            nameInput.value = t ? t.name : '';
            syncDefaultBtn();
        }
        pick.addEventListener('change', () => {
            const t = current();
            nameInput.value = t ? t.name : '';
            syncDefaultBtn();
            say2(t ? `已选「${t.name}」，点「套用」写入当前条款` : '填好名称点「保存」就是新模板');
        });
        defBtn.addEventListener('click', async () => {
            const t = current();
            if (!t) {
                say2('先在上面的下拉里选一个模板');
                return;
            }
            try {
                const next = !t.is_default;
                await termApi('/term-templates/' + t.id, { method: 'PUT', body: { is_default: next } });
                await reload(t.id);
                say2(next
                    ? `「${t.name}」已设为默认，新建${TYPE === 'quote' ? '报价单' : '合同'}时自动带出`
                    : `已取消「${t.name}」的默认，新建单据不再自动带出`);
            }
            catch (e) {
                say2(e.message || '设置失败');
            }
        });
        bar.querySelector('#centralTermApply').addEventListener('click', () => {
            const t = current();
            if (!t) {
                say2('先在上面的下拉里选一个模板');
                return;
            }
            if (!termsApi.apply(t.payload)) {
                say2('这个模板内容不完整，换一个试试');
                return;
            }
            say2(`已套用「${t.name}」，可直接在下面改`);
        });
        bar.querySelector('#centralTermSave').addEventListener('click', async () => {
            const name = nameInput.value.trim();
            const t = current();
            if (!name) {
                say2('先给模板起个名字');
                nameInput.focus();
                return;
            }
            try {
                if (t) {
                    if (!confirm(`把当前条款保存到模板「${t.name}」？会覆盖它原来的内容。`))
                        return;
                    await termApi('/term-templates/' + t.id, { method: 'PUT', body: { name, payload: termsApi.get() } });
                    await reload(t.id);
                    say2(`已保存到「${name}」`);
                }
                else {
                    const created = await termApi('/term-templates', { method: 'POST', body: { type: TYPE, name, payload: termsApi.get() } });
                    await reload(created.id);
                    say2(`已存为新模板「${name}」`);
                }
            }
            catch (e) {
                say2(e.message || '保存失败');
            }
        });
        bar.querySelector('#centralTermDelete').addEventListener('click', async () => {
            const t = current();
            if (!t) {
                say2('先选一个要删除的模板');
                return;
            }
            if (!confirm(`删除模板「${t.name}」？删了就找不回来。`))
                return;
            try {
                await termApi('/term-templates/' + t.id, { method: 'DELETE' });
                await reload();
                say2(`已删除「${t.name}」`);
            }
            catch (e) {
                say2(e.message || '删除失败');
            }
        });
        try {
            await reload();
        }
        catch (e) {
            say2('模板读取失败：' + (e.message || ''));
        }
        /* 新建单据、条款还没被改过时，自动带出默认模板；有草稿且改过条款的保持原样 */
        try {
            if (!meta.docId && list.length && typeof termsApi.isDefault === 'function' && termsApi.isDefault()) {
                const dft = list.find((t) => t.is_default);
                if (dft && termsApi.apply(dft.payload)) {
                    pick.value = String(dft.id);
                    nameInput.value = dft.name;
                    syncDefaultBtn();
                    say2(`已自动套用默认模板「${dft.name}」，可直接在下面改`);
                }
            }
        }
        catch { /* 自动套用失败就当没设默认，不影响手动套用 */ }
    }
    setTimeout(() => {
        arrangeTopbar();
        applyLockedUi();
        installRefPriceStyle();
        ready();
        setTimeout(() => { installStampPicker().catch(() => { }); }, 60);
        setTimeout(() => { installTermTemplates().catch(() => { }); }, 120);
        setTimeout(() => {
            if (!autoSaveOn())
                return; /* 自动保存关着：不建基线、也不去碰草稿 */
            try {
                const s = currentState();
                if (s && typeof s === 'object' && Object.keys(s).length)
                    baselineState = JSON.stringify(s);
            }
            catch { /* 模板尚未就绪时保留空基线，首次编辑会重新建立 */ }
        }, 350);
        if (meta.autoPrint)
            setTimeout(() => {
                const b = document.querySelector('#btnPrint');
                if (b)
                    b.click();
            }, 700);
    }, 0);
}());
