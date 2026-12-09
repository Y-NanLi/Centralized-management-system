/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
// @ts-nocheck — 待类型化（本文件仍是原生写法，仅做转译）
/* 配置成本表：配件成本核算 → 多档加点 → 导出 Excel / 一键生成报价单 */
import { state, api, esc, fmt, toast, modal, seq, rerender } from '../core.js';
import { view } from '../shell.js';
const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
const r1 = (v) => (Math.round((num(v) + 1e-9) * 10) / 10).toFixed(1);
const r2 = (v) => Math.round((num(v) + 1e-9) * 100) / 100;
/* 配件固定档位（顺序即“添加一行”时的推荐顺序） */
const PARTS = ['机箱', '主板', 'CPU', '内存', '固态硬盘', '机械硬盘', '显卡', '电源', '其他'];
/* 从货品品名/规格猜配件档位，猜不到落到“其他” */
function guessPart(p) {
    const text = `${p && p.name || ''} ${p && p.spec || ''}`.toLowerCase();
    if (/机箱/.test(text))
        return '机箱';
    if (/主板/.test(text))
        return '主板';
    if (/(cpu|i3-|i5-|i7-|i9-|锐龙|ryzen|至强|xeon)/.test(text))
        return 'CPU';
    if (/(内存|ddr)/.test(text))
        return '内存';
    if (/(固态|ssd|nvme|m\.2)/.test(text))
        return '固态硬盘';
    if (/(机械|hdd)/.test(text))
        return '机械硬盘';
    /* 只写“硬盘”的：按容量判断，小容量（≤512G）归固态，大容量归机械 */
    if (/(硬盘|磁盘)/.test(text)) {
        if (/(^|\D)(500|512|1t|2t|3t|4t|6t|8t)\s*(g|t)/.test(text))
            return '机械硬盘';
        return '固态硬盘';
    }
    if (/(显卡|gtx|rtx|铭鑫)/.test(text))
        return '显卡';
    if (/电源/.test(text))
        return '电源';
    return '其他';
}
/* 新增行挑一个还没用过的档位 */
function nextPart(items) {
    const used = new Set(items.map((it) => String(it.part || '').trim()));
    return PARTS.find((p) => !used.has(p)) || '';
}
/* 新建成本表默认就是九行固定配件，只填型号与价格 */
function defaultItems() {
    return PARTS.map((p) => ({ part: p, model: '', qty: '', net: 0, gross: 0 }));
}
let XLSX_LOADING = null;
function loadXlsx() {
    if (window.XLSX)
        return Promise.resolve(window.XLSX);
    if (XLSX_LOADING)
        return XLSX_LOADING;
    XLSX_LOADING = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = '/vendor/xlsx/xlsx.style.min.js';
        s.onload = () => resolve(window.XLSX);
        s.onerror = () => { XLSX_LOADING = null; reject(new Error('Excel 组件加载失败，请刷新重试')); };
        document.head.appendChild(s);
    });
    return XLSX_LOADING;
}
/* ---------------- 联想下拉（自绘，替掉浏览器原生 datalist） ---------------- */
let POP = null;
let POP_ITEMS = [];
let POP_ACTIVE = 0;
let POP_TOKEN = 0;
let POP_ANCHOR = null;
function closePop() {
    if (POP) {
        POP.remove();
        POP = null;
    }
    POP_ANCHOR = null;
    POP_ITEMS = [];
    POP_ACTIVE = 0;
}
/* 失焦后延迟关闭：期间若又打开了新的下拉（token 变化）或焦点落进输入框，就不关 */
function scheduleClose(keep) {
    const token = POP_TOKEN;
    setTimeout(() => {
        if (token !== POP_TOKEN)
            return;
        const ae = document.activeElement;
        if (keep && ae && keep(ae))
            return;
        closePop();
    }, 140);
}
function placePop(anchor) {
    const r = anchor.getBoundingClientRect();
    const w = Math.max(280, Math.min(480, Math.max(r.width, 280) + 80));
    const h = POP.offsetHeight || 120;
    POP.style.width = w + 'px';
    POP.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
    POP.style.top = Math.min(r.bottom + 6, Math.max(8, window.innerHeight - h - 10)) + 'px';
}
function openPop(anchor, items, render, onPick, cls) {
    closePop();
    POP_TOKEN += 1;
    POP_ITEMS = items;
    POP_ANCHOR = anchor;
    POP = document.createElement('div');
    POP.className = 'ac-pop' + (cls ? ' ' + cls : '');
    POP.innerHTML = items.length ? items.map(render).join('') : '<div class="ac-empty">没有匹配项，可直接手填</div>';
    document.body.appendChild(POP);
    placePop(anchor);
    POP.querySelectorAll('[data-idx]').forEach((el) => {
        el.addEventListener('mousedown', (e) => {
            e.preventDefault();
            onPick(Number(el.dataset.idx));
            closePop();
        });
    });
    return POP;
}
function highlightPop() {
    if (!POP)
        return;
    POP.querySelectorAll('.ac-item').forEach((el, i) => el.classList.toggle('active', i === POP_ACTIVE));
}
window.addEventListener('scroll', (e) => { if (POP && !POP.contains(e.target))
    closePop(); }, true);
window.addEventListener('resize', closePop);
/* 点到联想列表、当前输入框以外的地方（含其他输入框、空白、按钮）就收起 */
document.addEventListener('pointerdown', (e) => {
    if (!POP)
        return;
    if (POP.contains(e.target))
        return;
    if (POP_ANCHOR && e.target === POP_ANCHOR)
        return;
    closePop();
}, true);
/* ---------------- 列表 ---------------- */
async function pageCost(q, my) {
    closePop();
    const kw = q.get('q') || '';
    const owner = state.user.role === 'admin' ? (q.get('owner') || '') : '';
    const params = new URLSearchParams();
    if (kw)
        params.set('q', kw);
    if (owner)
        params.set('owner', owner);
    const list = await api('/costs' + (params.toString() ? '?' + params.toString() : ''));
    if (my !== seq)
        return;
    const rows = list.map((c) => `<tr class="clickable" data-open="${c.id}">
      <td><b>${esc(c.name)}</b><div class="tiny">${esc(c.owner_name || c.owner_username || '')}</div></td>
      <td>${esc(c.customer_name || '—')}</td>
      <td class="right">${fmt(c.total_net)}</td>
      <td class="right"><b>${fmt(c.total_gross)}</b></td>
      <td class="tiny">${c.quote_no ? `<a href="#/doc?id=${c.quote_id}" data-quote="${c.quote_id}">${esc(c.quote_no)}</a>` : '<span class="muted">未生成</span>'}</td>
      <td class="tiny">${esc((c.updated_at || '').slice(0, 16).replace('T', ' '))}</td>
      <td class="tiny nowrap right"><a href="#" data-edit="${c.id}">编辑</a>
        <a href="#" data-del="${c.id}" style="color:#c0392b;margin-left:8px">删除</a></td>
    </tr>`).join('');
    const ownerOpts = state.user.role === 'admin'
        ? `<select class="input" name="owner" style="width:150px"><option value="">全部成员</option>${state.owners.map((o) => `<option value="${o.id}" ${String(o.id) === owner ? 'selected' : ''}>${esc(o.display_name)}</option>`).join('')}</select>`
        : '';
    const v = view(`
    <div class="page-head"><div><h2>配置成本表</h2><div class="desc">整机配件成本核算 · 共 ${list.length} 张 · 客户与货品库自动带出，加点后可直接生成报价单</div></div>
      <div class="actions"><button class="btn" id="btnBackDocs">返回单据中心</button><button class="btn primary" id="btnNewCost">+ 配置成本表</button></div></div>
    <div class="card"><div class="toolbar"><form id="fCost" style="display:flex;gap:8px;flex-wrap:wrap">
        <div class="search"><input class="input" name="q" value="${esc(kw)}" placeholder="配置名称 / 客户"></div>${ownerOpts}<button class="btn">搜索</button></form></div>
      <table class="tb" style="table-layout:fixed"><colgroup><col style="width:26%"><col style="width:16%"><col style="width:12%"><col style="width:12%"><col style="width:14%"><col style="width:12%"><col style="width:8%"></colgroup>
      <thead><tr><th>配置名称</th><th>客户</th><th class="right">合计（未税）</th><th class="right">合计（含税）</th><th>关联报价单</th><th>更新时间</th><th class="right">操作</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="7"><div class="empty"><b>还没有成本表</b>点右上角「配置成本表」新建，配件和单价可从货品库直接带出</div></td></tr>'}</tbody></table></div>`, 'cost', '单据中心 / 配置成本表');
    v.querySelector('#btnBackDocs').onclick = () => { location.hash = '#/docs'; };
    v.querySelector('#btnNewCost').onclick = () => { location.hash = '#/cost/edit'; };
    v.querySelector('#fCost').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const np = new URLSearchParams();
        if (fd.get('q'))
            np.set('q', String(fd.get('q')));
        if (fd.get('owner'))
            np.set('owner', String(fd.get('owner')));
        location.hash = '#/cost' + (np.toString() ? '?' + np.toString() : '');
    };
    v.querySelectorAll('[data-open],[data-edit]').forEach((el) => {
        el.onclick = (e) => {
            if (e.target.closest('[data-quote]') || e.target.closest('[data-del]'))
                return;
            e.preventDefault();
            location.hash = '#/cost/edit?id=' + (el.dataset.open || el.dataset.edit);
        };
    });
    v.querySelectorAll('[data-del]').forEach((a) => {
        a.onclick = async (e) => {
            e.preventDefault();
            const c = list.find((x) => String(x.id) === a.dataset.del);
            if (!c)
                return;
            if (!confirm(`删除成本表「${c.name}」？已生成的报价单不受影响`))
                return;
            try {
                await api('/costs/' + c.id, { method: 'DELETE' });
                toast('已删除');
                rerender();
            }
            catch (err) {
                toast(err.message, true);
            }
        };
    });
}
/* ---------------- 编辑 ---------------- */
async function pageCostEdit(q, my) {
    closePop();
    const id = Number(q.get('id')) || 0;
    const rec = id ? await api('/costs/' + id) : null;
    if (my !== seq)
        return;
    const data = {
        id,
        customer_id: rec && rec.customer_id ? rec.customer_id : '',
        customer_name: rec ? rec.customer_name || '' : '',
        name: rec ? rec.name : '',
        product_name: rec ? rec.product_name || '' : '',
        tax_rate: rec ? num(rec.tax_rate) : 13,
        items: rec && rec.items && rec.items.length ? rec.items.map((it) => ({ ...it })) : defaultItems(),
        plans: rec && rec.plans && rec.plans.length ? rec.plans.map((p) => num(p)) : [5, 15, 25],
        quote_no: rec ? rec.quote_no || '' : '',
        quote_id: rec ? rec.quote_id || 0 : 0,
    };
    const v = view(`
    <div class="page-head"><div><h2>${id ? '编辑成本表' : '新建成本表'}</h2>
      <div class="desc">未税与含税按税点自动联动 · 明细可从货品库带出 · 加点后可一键生成报价单</div></div>
      <div class="actions">
        <button class="btn" id="btnBackList">返回列表</button>
        <button class="btn" id="btnXlsx">导出 Excel</button>
        <button class="btn" id="btnSave">保存</button>
        <button class="btn primary" id="btnQuote">生成报价单</button>
      </div></div>

    <div class="card">
      <div class="toolbar" style="margin-bottom:0;align-items:flex-end">
        <div style="width:250px"><label class="tiny">客户</label>
          <div class="combo"><input class="input" id="custInput" autocomplete="off" placeholder="输入客户名会联想，也可直接填" value="${esc(data.customer_name)}"><span class="caret">▼</span></div>
        </div>
        <div style="flex:1;min-width:180px"><label class="tiny">品名（报价单名称列）</label><input class="input" id="prodName" name="costProdName" autocomplete="off" value="${esc(data.product_name)}" placeholder="如 工控机整机 / 鹿鸣机器人主机"></div>
        <div style="flex:1.3;min-width:240px"><label class="tiny">配置名称（导出与报价单型号列）</label><input class="input" id="costName" name="costCfgName" autocomplete="off" value="${esc(data.name)}" placeholder="如 I5-12500/DDR4 16G/RTX3060"></div>
        <div style="width:104px"><label class="tiny">税点（%）</label><input class="input" id="costTax" type="number" min="0" step="0.01" value="${data.tax_rate}"></div>
        ${data.quote_no ? `<div><a class="cost-chip" href="#/doc?id=${data.quote_id}">已生成 ${esc(data.quote_no)}</a></div>` : ''}
      </div>
    </div>

    <div class="card">
      <div class="toolbar">
        <button class="btn" id="btnPickProd" type="button">从货品库添加</button>
        <button class="btn" id="btnAddRow" type="button">+ 添加一行</button>
        <span class="spacer"></span>
        <span class="tiny">配件默认九档（机箱 / 主板 / CPU / 内存 / 固态硬盘 / 机械硬盘 / 显卡 / 电源 / 其他），可直接改；型号栏输入关键字才出现货品联想，选中自动补全配件名与单价；<b>保存时明细会按「档位 + 型号」写进货品库</b>，下次开单直接带出</span>
      </div>
      <table class="items-table cost-items"><thead><tr>
        <th style="width:16%">配件</th><th style="width:30%">型号</th><th style="width:8%">数量</th>
        <th style="width:13%">未税单价</th><th style="width:13%">含税单价</th><th style="width:13%">含税金额</th><th style="width:40px"></th>
      </tr></thead><tbody id="costRows"></tbody></table>
      <div class="cost-sum">
        <div class="box"><span>合计（未税）</span><b id="sumNet">0.0</b></div>
        <div class="box main"><span>合计（含税）</span><b id="sumGross">0.0</b></div>
      </div>
    </div>

    <div class="card">
      <h3>加点方案 <span class="tiny" style="font-weight:400;margin-left:6px">生成报价单时可任选一档</span></h3>
      <div class="plan-list" id="planBox"></div>
      <button class="btn sm" id="btnAddPlan" type="button">+ 加点</button>
    </div>

    <div class="card">
      <h3>配置字段</h3>
      <div class="input-with-btn"><input class="input mono" id="fieldOut" readonly value=""><button class="btn" id="btnCopyField" type="button">复制</button></div>
      <div class="tiny" style="margin-top:6px">各型号按顺序拼成一行，可直接粘到报价单或聊天里</div>
    </div>`, 'cost', id ? '单据中心 / 编辑成本表' : '单据中心 / 新建成本表');
    const tbody = v.querySelector('#costRows');
    const planBox = v.querySelector('#planBox');
    const taxEl = v.querySelector('#costTax');
    const custInput = v.querySelector('#custInput');
    const nameInput = v.querySelector('#costName');
    /* 关掉浏览器自带的「填过的值」下拉（Chrome 会把以前填过的配置名称当表单历史弹在输入框下面） */
    v.querySelectorAll('input').forEach((el) => el.setAttribute('autocomplete', 'off'));
    const prodInput = v.querySelector('#prodName');
    const sumNet = v.querySelector('#sumNet');
    const sumGross = v.querySelector('#sumGross');
    const fieldOut = v.querySelector('#fieldOut');
    const rate = () => num(taxEl.value) / 100;
    /* ---------- 明细行 ---------- */
    /* 从货品库带出的价格先当“参考价”，灰色显示；手动填过才是正式金额。
       单价列轮播「成本价格 / 参考价格」，金额列只留「N 日未更新」的时效提示。 */
    const isRef = (it) => !!(it && it.ref && it.ref.at);
    const refMoney = (v) => num(v).toLocaleString('zh-CN', { maximumFractionDigits: 2 });
    const refProd = (it) => (it && it.ref && it.ref.pid)
        ? (state.products || []).find((p) => String(p.id) === String(it.ref.pid)) || null
        : null;
    const refInfo = (it) => {
        const days = Math.floor((Date.now() - Date.parse(it.ref.at)) / 86400000);
        const stale = Number.isFinite(days) && days >= 3;
        return {
            cls: !stale ? 'grey' : days >= 15 ? 'red' : days >= 7 ? 'amber' : 'grey',
            stale: stale ? '此金额' + days + '日未更新' : '参考价待确认',
        };
    };
    const refTickerHtml = (it) => {
        const r = refInfo(it);
        const p = refProd(it);
        const cost = p ? num(p.cost) : 0;
        const price = p ? num(p.price) : num(it.gross);
        const l1 = '成本价格：' + (cost > 0 ? refMoney(cost) : '未录');
        const l2 = '参考价格：' + (price > 0 ? refMoney(price) : '未录');
        return `<span class="stale tick ${r.cls}" title="${esc(r.stale)} · 点一下可以自己填价">` +
            `<span class="tickIn"><i>${l1}</i><i>${l2}</i></span></span>`;
    };
    const refStaleHtml = (it) => {
        const r = refInfo(it);
        return `<span class="stale ${r.cls}" title="参考价还没确认，手填单价才算正式金额">${r.stale}</span>`;
    };
    /* 含税单价：参考价状态先把输入框藏起来只显示轮播，点进去就变回普通输入框 */
    const priceCellPlain = (inp) => {
        const td = inp && inp.closest ? inp.closest('td') : null;
        if (!td)
            return;
        const sp = td.querySelector('.stale');
        if (sp)
            sp.remove();
        td.classList.remove('refCell');
        inp.classList.remove('ghost');
    };
    const priceCellRef = (inp, it) => {
        const td = inp && inp.closest ? inp.closest('td') : null;
        if (!td || !isRef(it))
            return;
        td.classList.add('refCell');
        if (!td.querySelector('.stale'))
            td.insertAdjacentHTML('afterbegin', refTickerHtml(it));
        inp.classList.add('ghost');
    };
    const grossCellHtml = (it, i) => {
        const ref = isRef(it);
        return `<td${ref ? ' class="refCell"' : ''}>` + (ref ? refTickerHtml(it) : '') +
            `<input data-f="gross" data-i="${i}" type="number" min="0" step="0.01" autocomplete="off" class="${ref ? 'ref ghost' : ''}" value="${it.gross || ''}"></td>`;
    };
    const rowHtml = (it, i) => `<tr data-row="${i}">
      <td><input data-f="part" data-i="${i}" value="${esc(it.part || '')}" placeholder="配件" autocomplete="off"></td>
      <td><input data-f="model" data-i="${i}" value="${esc(it.model)}" placeholder="型号 / 规格" autocomplete="off"></td>
      <td><input data-f="qty" data-i="${i}" type="number" min="0" step="1" autocomplete="off" value="${it.qty == null ? '' : it.qty}"></td>
      <td><input data-f="net" data-i="${i}" type="number" min="0" step="0.01" autocomplete="off" class="${isRef(it) ? 'ref' : ''}" value="${it.net || ''}"></td>
      ${grossCellHtml(it, i)}
      <td class="calc" data-line="${i}">0.0</td>
      <td class="del"><button class="rowdel" data-del="${i}" type="button" title="删除本行">×</button></td>
    </tr>`;
    /* 数量留空时按 1 计，填价就能看出金额 */
    const qtyOf = (it) => num(it.qty) || 1;
    /* 合计只算已经确认过的金额；参考价（灰字）不进合计，免得没确认的钱被算进去 */
    const sum = () => data.items.reduce((a, it) => (isRef(it) ? a : {
        net: a.net + qtyOf(it) * num(it.net),
        gross: a.gross + qtyOf(it) * num(it.gross),
    }), { net: 0, gross: 0 });
    function syncTotals() {
        const t = sum();
        sumNet.textContent = r1(t.net);
        sumGross.textContent = r1(t.gross);
        data.items.forEach((it, i) => {
            const cell = tbody.querySelector(`[data-line="${i}"]`);
            if (!cell)
                return;
            if (isRef(it) || (it._bk && !num(it.gross) && !num(it.net))) {
                /* 参考价还没确认（或正在改）：这一列只给时效提示，不显示金额 */
                const src = isRef(it) ? it : { ref: it._bk && it._bk.ref };
                cell.innerHTML = (src.ref && src.ref.at) ? refStaleHtml(src) : '<span class="stale grey">参考价待确认</span>';
            }
            else {
                cell.textContent = r1(qtyOf(it) * num(it.gross));
            }
        });
        data.plans.forEach((p, i) => {
            const a = planBox.querySelector(`[data-pnet="${i}"]`);
            const b = planBox.querySelector(`[data-pgross="${i}"]`);
            if (a)
                a.textContent = r1(t.net * (1 + num(p) / 100));
            if (b)
                b.textContent = r1(t.gross * (1 + num(p) / 100));
        });
        fieldOut.value = data.items.map((it) => String(it.model || '').trim()).filter(Boolean).join('/');
    }
    function renderRows() {
        closePop();
        tbody.innerHTML = data.items.map(rowHtml).join('');
        syncTotals();
    }
    function renderPlans() {
        planBox.innerHTML = data.plans.map((p, i) => `<div class="plan-card" data-plan="${i}">
        <div class="pct">加点 <input class="input" type="number" min="0" step="0.1" autocomplete="off" data-p="${i}" value="${p}"> %</div>
        <div class="amt">未税<b data-pnet="${i}">0.0</b></div>
        <div class="amt">含税<b data-pgross="${i}">0.0</b></div>
        <span class="spacer"></span>
        <button class="rm" data-pdel="${i}" type="button" title="删除该方案">×</button>
      </div>`).join('') || '<div class="tiny" style="margin-bottom:6px">还没有加点方案，点下面按钮添加</div>';
        syncTotals();
    }
    /* 货品库里挑一件用到第 i 行 */
    function applyProduct(i, p) {
        const it = data.items[i];
        if (!it)
            return;
        it.part = guessPart(p);
        it.model = p.spec || p.name;
        const g = num(p.price);
        it.gross = g;
        it.net = Number(r1(g / (1 + rate())));
        /* 记下价格来自哪个货品、货品价格最后更新于何时，用来算“N 日未更新” */
        it.ref = { pid: p.id || 0, at: p.updated_at || new Date().toISOString() };
        /* 同一档位已有一个空行时把它并掉，避免出现两行“固态硬盘” */
        const dup = data.items.findIndex((x, j) => j !== i
            && String(x.part || '').trim() === it.part
            && !String(x.model || '').trim() && !num(x.gross) && !num(x.net));
        if (dup >= 0)
            data.items.splice(dup, 1);
        renderRows();
    }
    const productItems = (kw) => {
        const key = String(kw || '').trim().toLowerCase();
        if (!key)
            return [];
        const list = state.products.filter((p) => `${p.name} ${p.spec || ''}`.toLowerCase().includes(key));
        /* 同型号有多条时，参考价高的排前面，方便先看到最近用的价钱 */
        return list.sort((a, b) => num(b.price) - num(a.price)).slice(0, 40);
    };
    function showProductPop(input, rowIndex) {
        /* 型号为空时不弹联想，只有开始输入才给候选 */
        if (!String(input.value || '').trim()) {
            closePop();
            return;
        }
        const items = productItems(input.value);
        openPop(input, items, (it, i) => `<div class="ac-item" data-idx="${i}">
          <div class="ac-main"><b>${esc(it.name)}</b><small>${esc(it.spec || '无规格')}</small></div>
          <div class="ac-price">¥${fmt(it.price)}</div></div>`, (i) => applyProduct(rowIndex, items[i]));
        if (items.length) {
            POP_ACTIVE = 0;
            highlightPop();
        }
    }
    /* 点进灰色参考价：先把这一格清空，直接填自己的价；没填就走人则还原参考价 */
    const priceEls = (i) => tbody.querySelectorAll(`[data-i="${i}"][data-f="net"],[data-i="${i}"][data-f="gross"]`);
    tbody.addEventListener('focusin', (e) => {
        const inp = e.target;
        if (!inp.dataset || (inp.dataset.f !== 'net' && inp.dataset.f !== 'gross'))
            return;
        const i = Number(inp.dataset.i);
        const it = data.items[i];
        if (!it || !isRef(it) || it._bk)
            return;
        it._bk = { net: it.net, gross: it.gross, ref: it.ref };
        it.ref = null;
        it.net = '';
        it.gross = '';
        priceEls(i).forEach((el) => { el.value = ''; el.classList.remove('ref'); priceCellPlain(el); });
        syncTotals();
    });
    /* 成本表里确认了新价：先记下来，等保存成本表时再统一回写货品库 */
    const pendingPrices = new Map();
    function queueProductPrice(pid, price) {
        const id = num(pid);
        const val = num(price);
        if (!id || !(val > 0))
            return;
        pendingPrices.set(String(id), val);
    }
    async function flushProductPrices() {
        if (!pendingPrices.size)
            return 0;
        const list = Array.from(pendingPrices.entries());
        pendingPrices.clear();
        let n = 0;
        for (const [pid, price] of list) {
            try {
                const p = await api(`/products/${pid}/price`, { method: 'POST', body: { price } });
                const idx = state.products.findIndex((x) => String(x.id) === String(pid));
                if (idx >= 0)
                    state.products[idx] = { ...state.products[idx], ...p };
                n += 1;
            }
            catch {
                /* 货品被删或不在了，不影响填表 */
            }
        }
        return n;
    }
    tbody.addEventListener('focusout', (e) => {
        const inp = e.target;
        const i = inp.dataset && inp.dataset.i != null ? Number(inp.dataset.i) : -1;
        const it = data.items[i];
        if (it && it._bk) {
            const typed = num(it.gross) > 0 || num(it.net) > 0;
            if (typed) {
                const pid = it._bk.ref && it._bk.ref.pid;
                const price = num(it.gross) || num(it.net) * (1 + rate());
                delete it._bk;
                syncTotals();
                queueProductPrice(pid, price);
            }
            else {
                /* 没填就走人：还原成参考价，别把货品库的价弄丢 */
                it.net = it._bk.net;
                it.gross = it._bk.gross;
                it.ref = it._bk.ref;
                delete it._bk;
                priceEls(i).forEach((el) => {
                    el.value = el.dataset.f === 'net' ? it.net : it.gross;
                    el.classList.add('ref');
                    if (el.dataset.f === 'gross')
                        priceCellRef(el, it);
                });
                syncTotals();
            }
        }
        /* 焦点移到另一行的型号栏时不要关掉新开的下拉 */
        scheduleClose((ae) => ae.dataset && ae.dataset.f === 'model');
    });
    tbody.addEventListener('keydown', (e) => {
        if (!POP)
            return;
        const inp = e.target;
        if (!inp.dataset || inp.dataset.f !== 'model')
            return;
        const count = POP.querySelectorAll('.ac-item').length;
        if (!count)
            return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            POP_ACTIVE = (POP_ACTIVE + (e.key === 'ArrowDown' ? 1 : -1) + count) % count;
            highlightPop();
        }
        else if (e.key === 'Enter') {
            e.preventDefault();
            const el = POP.querySelectorAll('.ac-item')[POP_ACTIVE];
            if (el)
                el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        }
        else if (e.key === 'Escape') {
            closePop();
        }
    });
    tbody.addEventListener('input', (e) => {
        const inp = e.target;
        const f = inp.dataset.f;
        if (!f)
            return;
        const i = Number(inp.dataset.i);
        const it = data.items[i];
        if (!it)
            return;
        if (f === 'qty' || f === 'net' || f === 'gross')
            it[f] = inp.value === '' ? '' : num(inp.value);
        else
            it[f] = inp.value;
        /* 手动填过金额，这行就不再是“参考价”，灰字和时效提示都撤掉 */
        if ((f === 'net' || f === 'gross') && inp.value !== '') {
            if (isRef(it)) {
                it.ref = null;
                priceEls(i).forEach((el) => { el.classList.remove('ref'); priceCellPlain(el); });
            }
        }
        if (f === 'net' && inp.value !== '') {
            const g = r1(num(inp.value) * (1 + rate()));
            it.gross = Number(g);
            tbody.querySelector(`[data-f="gross"][data-i="${i}"]`).value = g;
        }
        if (f === 'gross' && inp.value !== '') {
            const n = r1(num(inp.value) / (1 + rate()));
            it.net = Number(n);
            tbody.querySelector(`[data-f="net"][data-i="${i}"]`).value = n;
        }
        if (f === 'model')
            showProductPop(inp, i);
        syncTotals();
    });
    tbody.addEventListener('click', (e) => {
        const b = e.target.closest('[data-del]');
        if (!b)
            return;
        data.items.splice(Number(b.dataset.del), 1);
        if (!data.items.length)
            data.items.push(...defaultItems());
        renderRows();
    });
    /* ---------- 客户联想 ---------- */
    function showCustPop() {
        const key = String(custInput.value || '').trim().toLowerCase();
        /* 空输入不弹候选，只有输了字才按名称联想 */
        if (!key) {
            closePop();
            return;
        }
        const list = state.customers.filter((c) => String(c.name || '').toLowerCase().includes(key)).slice(0, 40);
        const items = [{ id: '', name: '不关联客户', sub: '保留手填的名称，生成报价单时自动建档' }].concat(list.map((c) => ({
            id: c.id, name: c.name, sub: [c.contact, c.phone].filter(Boolean).join(' · ') || '客户档案',
        })));
        openPop(custInput, items, (it, i) => `<div class="ac-item" data-idx="${i}">
          <div class="ac-main"><b>${esc(it.name)}</b><small>${esc(it.sub)}</small></div></div>`, (i) => {
            data.customer_id = items[i].id || '';
            if (items[i].id) {
                data.customer_name = items[i].name;
                custInput.value = items[i].name;
            }
            else {
                /* 选“不关联客户”时保留手填的名称，只清掉关联关系 */
                data.customer_name = custInput.value.trim();
            }
        });
    }
    custInput.addEventListener('input', () => {
        data.customer_name = custInput.value.trim();
        data.customer_id = '';
        showCustPop();
    });
    custInput.addEventListener('focus', () => { if (custInput.value.trim())
        showCustPop(); });
    custInput.addEventListener('blur', () => scheduleClose((ae) => ae === custInput));
    custInput.addEventListener('keydown', (e) => {
        if (!POP)
            return;
        const count = POP.querySelectorAll('.ac-item').length;
        if (!count)
            return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            POP_ACTIVE = (POP_ACTIVE + (e.key === 'ArrowDown' ? 1 : -1) + count) % count;
            highlightPop();
        }
        else if (e.key === 'Enter') {
            e.preventDefault();
            const el = POP.querySelectorAll('.ac-item')[POP_ACTIVE];
            if (el)
                el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
        }
        else if (e.key === 'Escape') {
            closePop();
        }
    });
    /* ---------- 加点方案 ---------- */
    planBox.addEventListener('input', (e) => {
        const i = e.target.dataset.p;
        if (i == null)
            return;
        data.plans[Number(i)] = num(e.target.value);
        syncTotals();
    });
    planBox.addEventListener('click', (e) => {
        const b = e.target.closest('[data-pdel]');
        if (!b)
            return;
        data.plans.splice(Number(b.dataset.pdel), 1);
        renderPlans();
    });
    taxEl.oninput = () => {
        data.tax_rate = num(taxEl.value);
        data.items.forEach((it, i) => {
            if (num(it.net)) {
                it.gross = Number(r1(num(it.net) * (1 + rate())));
                const g = tbody.querySelector(`[data-f="gross"][data-i="${i}"]`);
                if (g)
                    g.value = it.gross;
            }
        });
        syncTotals();
    };
    v.querySelector('#btnAddRow').onclick = () => {
        data.items.push({ part: nextPart(data.items), model: '', qty: '', net: 0, gross: 0 });
        renderRows();
    };
    v.querySelector('#btnAddPlan').onclick = () => {
        data.plans.push(data.plans.length ? num(data.plans[data.plans.length - 1]) + 5 : 15);
        renderPlans();
    };
    v.querySelector('#btnPickProd').onclick = () => {
        const list = state.products;
        const rows = list.map((p, i) => `<tr data-pick-row="${i}">
        <td><b>${esc(p.name)}</b></td><td class="mono tiny">${esc(p.spec || '—')}</td>
        <td class="right">${fmt(p.price)}</td><td class="tiny">${esc(p.note || '')}</td>
        <td class="right"><button class="btn sm" type="button" data-pick="${i}">添加</button></td>
      </tr>`).join('');
        const m = modal({
            title: '从货品库添加到成本表',
            wide: true,
            body: list.length
                ? `<table class="tb"><thead><tr><th>品名</th><th>规格型号</th><th class="right">参考单价（含税）</th><th>备注</th><th></th></tr></thead><tbody>${rows}</tbody></table>`
                : '<div class="empty"><b>货品库是空的</b>先在货品库添加，或手动填写明细</div>',
            footer: '<button class="btn" data-close>关闭</button>',
        });
        m.root.querySelectorAll('[data-pick]').forEach((b) => {
            b.onclick = () => {
                const p = list[Number(b.dataset.pick)];
                if (!p)
                    return;
                const g = num(p.price);
                data.items.push({ part: guessPart(p), model: p.spec || p.name, qty: '', gross: g, net: Number(r1(g / (1 + rate()))) });
                if (data.items.length === 2 && !data.items[0].part && !data.items[0].model)
                    data.items.shift();
                renderRows();
                toast(`已添加 ${p.name}`);
            };
        });
    };
    v.querySelector('#btnCopyField').onclick = async () => {
        const txt = fieldOut.value;
        if (!txt) {
            toast('型号为空，先填明细', true);
            return;
        }
        try {
            await navigator.clipboard.writeText(txt);
            toast('已复制');
        }
        catch {
            fieldOut.removeAttribute('readonly');
            fieldOut.select();
            document.execCommand('copy');
            fieldOut.setAttribute('readonly', 'readonly');
            toast('已复制');
        }
    };
    v.querySelector('#btnBackList').onclick = () => { location.hash = '#/cost'; };
    /* 只保留真正填过的行：有型号或有价格；默认九档里没填的空行不落库 */
    const filledItems = () => data.items.filter((it) => String(it.model || '').trim() || num(it.gross) || num(it.net));
    /* 金额已确认的行（不是参考价），合计、导出、报价单只用这些 */
    const confirmedItems = () => filledItems().filter((it) => !isRef(it) && String(it.model || '').trim());
    async function save() {
        const body = {
            id: data.id || undefined,
            name: nameInput.value.trim(),
            product_name: prodInput.value.trim(),
            customer_id: data.customer_id || null,
            customer_name: custInput.value.trim(),
            tax_rate: num(taxEl.value),
            items: filledItems(),
            plans: data.plans,
        };
        const r = await api('/costs', { method: 'POST', body });
        data.id = r.id;
        data.quote_no = r.quote_no || data.quote_no;
        data.quote_id = r.quote_id || data.quote_id;
        history.replaceState(null, '', '#/cost/edit?id=' + r.id);
        /* 保存成功后再把改过的价格回写货品库 */
        r.synced = await flushProductPrices();
        return r;
    }
    /* 保存后的提示语：配件明细与参考单价分别统计 */
    function syncedText(r) {
        const bits = [];
        if (r.parts_synced)
            bits.push(`${r.parts_synced} 条配件`);
        if (r.synced)
            bits.push(`${r.synced} 条参考单价`);
        return bits.length ? `，货品库同步 ${bits.join('、')}` : '';
    }
    v.querySelector('#btnSave').onclick = async () => {
        try {
            const r = await save();
            toast('已保存' + syncedText(r));
        }
        catch (err) {
            toast(err.message, true);
        }
    };
    /* ---------- 生成报价单：多档方案任选（只带 品名 + 配置名称 + 加点后总价） ---------- */
    v.querySelector('#btnQuote').onclick = async () => {
        const t = sum();
        const custName = custInput.value.trim();
        if (!t.gross) {
            toast('还没填单价，先把成本填好再生成报价单', true);
            return;
        }
        if (!custName) {
            toast('生成报价单前先选客户或填写客户名称', true);
            return;
        }
        const prodName = prodInput.value.trim() || nameInput.value.trim() || '未命名';
        const cfgName = nameInput.value.trim() || '配置';
        const opts = [{ pct: 0, label: '不加点', note: '按成本价报价' }]
            .concat(data.plans.map((p) => ({ pct: num(p), label: `加点 ${num(p)}%`, note: '按加点后单价报价' })));
        const picked = opts.length > 1 ? 1 : 0;
        const cards = opts.map((o, i) => `<div class="pick ${i === picked ? 'on' : ''}" data-opt="${i}">
        <span class="dot"></span>
        <div class="txt"><b>${esc(o.label)}</b><small>${esc(o.note)}</small></div>
        <div class="money">¥${r1(t.gross * (1 + o.pct / 100))}<small>含税合计</small></div>
      </div>`).join('');
        const m = modal({
            title: '生成报价单',
            body: `<p class="tiny" style="margin:0 0 10px">客户：<b style="color:#1b2431">${esc(custName)}</b></p>
        <div class="kv" style="grid-template-columns:1fr 1fr;margin-bottom:12px">
          <div><div class="k">品名</div><div class="v">${esc(prodName)}</div></div>
          <div><div class="k">配置名称</div><div class="v">${esc(cfgName)}</div></div>
        </div>
        <p class="tiny" style="margin:0 0 12px">报价单只带这一行：品名 + 配置名称 + 加点后的含税总价；机箱/主板/CPU 等配件明细是内部成本，<b>不会写进报价单</b>。</p>
        ${cards}`,
            footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="okQuote">按所选方案生成</button>',
        });
        let current = picked;
        m.root.querySelectorAll('[data-opt]').forEach((el) => {
            el.onclick = () => {
                current = Number(el.dataset.opt);
                m.root.querySelectorAll('[data-opt]').forEach((x) => x.classList.toggle('on', x === el));
            };
        });
        m.root.querySelector('#okQuote').onclick = async (ev) => {
            const btn = ev.target;
            btn.disabled = true;
            try {
                const saved = await save();
                const r = await api(`/costs/${data.id}/quote`, { method: 'POST', body: { plan_pct: opts[current].pct } });
                m.close();
                toast(`已按「${opts[current].label}」生成报价单 ${r.doc_no}` + syncedText(saved));
                location.hash = '#/doc?id=' + r.id;
            }
            catch (err) {
                btn.disabled = false;
                toast(err.message, true);
            }
        };
    };
    v.querySelector('#btnXlsx').onclick = async () => {
        try {
            const XLSX = await loadXlsx();
            const t = sum();
            const items = confirmedItems().map((it) => ({
                part: String(it.part || '').trim(),
                model: String(it.model || '').trim(),
                qty: qtyOf(it),
                net: num(it.net) || '-',
                gross: num(it.gross) || '-',
                line: qtyOf(it) * num(it.gross),
            }));
            const plans = data.plans.map((p) => ({ label: `${p}点`, amount: r2(t.gross * (1 + num(p) / 100)) }));
            const custName = custInput.value.trim();
            const cfgName = nameInput.value.trim();
            const prodName = prodInput.value.trim();
            /* 客户名称 / 品名 / 配置名称排在最上面，配件明细在下面，截图或打印时一眼看到是谁的什么机器 */
            const infoRows = [];
            if (custName)
                infoRows.push(`客户名称：${custName}`);
            if (prodName)
                infoRows.push(`品名：${prodName}`);
            if (cfgName)
                infoRows.push(cfgName);
            const headerRow = infoRows.length ? infoRows.length + 1 : 0;
            const firstRow = headerRow + 1;
            const nRow = items.length;
            const totalRow = firstRow + nRow;
            const blankA = totalRow + 1;
            const planStart = blankA + 1;
            const planEnd = planStart + plans.length - 1;
            const aoa = infoRows.map((text) => [text]);
            if (infoRows.length)
                aoa.push(['', '', '', '', '', '']);
            aoa.push(['配件', '型号', '数量', '未税单价', '含税单价', '含税金额']);
            items.forEach((it) => aoa.push([it.part, it.model, it.qty, it.net, it.gross, r1(it.line)]));
            aoa.push(['合计', '', '', '', '', r1(t.gross)]);
            aoa.push(['', '', '', '', '', '']);
            plans.forEach((p) => aoa.push(['', '', '', '', p.label, p.amount === 0 ? '-' : p.amount]));
            if (!plans.length)
                aoa.push(['', '', '', '', '', '']);
            const ws = XLSX.utils.aoa_to_sheet(aoa);
            ws['!cols'] = [{ wch: 14 }, { wch: 24 }, { wch: 6 }, { wch: 11 }, { wch: 11 }, { wch: 12 }];
            ws['!margins'] = { left: 0.25, right: 0.25, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 };
            const heights = [];
            for (let i = 0; i < headerRow; i += 1)
                heights.push({ hpt: 20 });
            heights.push({ hpt: 22 });
            ws['!rows'] = heights;
            const thin = { style: 'thin', color: { rgb: 'FFB7C6C0' } };
            const bd = { top: thin, bottom: thin, left: thin, right: thin };
            const st = (r, c, s) => {
                const addr = XLSX.utils.encode_cell({ r, c });
                if (!ws[addr])
                    ws[addr] = { t: 's', v: '' };
                ws[addr].s = s;
            };
            for (let c = 0; c <= 5; c += 1) {
                st(headerRow, c, {
                    font: { bold: true, color: { rgb: 'FF1F2A26' } },
                    fill: { fgColor: { rgb: 'FFE7F1EE' } },
                    alignment: { horizontal: c <= 1 ? 'left' : 'center', vertical: 'center' },
                    border: bd,
                });
            }
            for (let r = firstRow; r < firstRow + nRow; r += 1) {
                for (let c = 0; c <= 5; c += 1) {
                    const s = { alignment: { horizontal: c <= 1 ? 'left' : 'right', vertical: 'center' }, border: bd };
                    if (c === 0)
                        s.font = { bold: true };
                    if (c >= 3)
                        s.numFmt = '0.0';
                    st(r, c, s);
                }
            }
            st(totalRow, 5, { font: { bold: true }, alignment: { horizontal: 'right', vertical: 'center' }, numFmt: '0.0' });
            plans.forEach((p, i) => {
                st(planStart + i, 4, { alignment: { horizontal: 'left', vertical: 'center' } });
                st(planStart + i, 5, { alignment: { horizontal: 'right', vertical: 'center' }, numFmt: '0.0' });
            });
            /* 顶部信息块：客户名称、品名加粗，配置名称常规；每行合并 A:F */
            const merges = [];
            infoRows.forEach((text, i) => {
                st(i, 0, {
                    font: { bold: i < 2, size: i === 0 ? 12 : 11 },
                    alignment: { horizontal: 'left', vertical: 'center' },
                });
                merges.push({ s: { r: i, c: 0 }, e: { r: i, c: 5 } });
            });
            if (merges.length)
                ws['!merges'] = merges;
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, '配置成本');
            const safe = (x) => String(x || '').replace(/[\\/:*?"<>|]/g, '-').trim();
            const base = safe(custName) ? `${safe(custName)}-${safe(cfgName) || '配置成本'}` : (safe(cfgName) || '配置成本');
            XLSX.writeFile(wb, base + '.xlsx', { bookType: 'xlsx' });
        }
        catch (err) {
            toast(err.message, true);
        }
    };
    renderRows();
    renderPlans();
}
export { pageCost, pageCostEdit };
