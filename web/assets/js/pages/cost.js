/* 配置成本表：配件成本核算 → 多档加点 → 导出 Excel / 一键生成报价单 */
import { state, api, esc, fmt, toast, modal, seq, rerender } from '../core.js';
import { view } from '../shell.js';

const num = (v) => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
const r1 = (v) => (Math.round((num(v) + 1e-9) * 10) / 10).toFixed(1);
const r2 = (v) => Math.round((num(v) + 1e-9) * 100) / 100;

let XLSX_LOADING = null;
function loadXlsx() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (XLSX_LOADING) return XLSX_LOADING;
  XLSX_LOADING = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = '/vendor/xlsx/xlsx.style.min.js';
    s.onload = () => resolve(window.XLSX);
    s.onerror = () => { XLSX_LOADING = null; reject(new Error('Excel 组件加载失败，请刷新重试')); };
    document.head.appendChild(s);
  });
  return XLSX_LOADING;
}

/* ---------------- 列表 ---------------- */
async function pageCost(q, my) {
  const kw = q.get('q') || '';
  const owner = state.user.role === 'admin' ? (q.get('owner') || '') : '';
  const params = new URLSearchParams();
  if (kw) params.set('q', kw);
  if (owner) params.set('owner', owner);
  const list = await api('/costs' + (params.toString() ? '?' + params.toString() : ''));
  if (my !== seq) return;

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
      <tbody>${rows || '<tr><td colspan="7"><div class="empty"><b>还没有成本表</b>点右上角「配置成本表」新建，配件和单价可从货品库直接带出</div></td></tr>'}</tbody></table></div>`, 'docs', '配置成本表');

  v.querySelector('#btnBackDocs').onclick = () => { location.hash = '#/docs'; };
  v.querySelector('#btnNewCost').onclick = () => { location.hash = '#/cost/edit'; };
  v.querySelector('#fCost').onsubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const np = new URLSearchParams();
    if (fd.get('q')) np.set('q', String(fd.get('q')));
    if (fd.get('owner')) np.set('owner', String(fd.get('owner')));
    location.hash = '#/cost' + (np.toString() ? '?' + np.toString() : '');
  };
  v.querySelectorAll('[data-open],[data-edit]').forEach((el) => {
    el.onclick = (e) => {
      if (e.target.closest('[data-quote]') || e.target.closest('[data-del]')) return;
      e.preventDefault();
      location.hash = '#/cost/edit?id=' + (el.dataset.open || el.dataset.edit);
    };
  });
  v.querySelectorAll('[data-del]').forEach((a) => {
    a.onclick = async (e) => {
      e.preventDefault();
      const c = list.find((x) => String(x.id) === a.dataset.del);
      if (!c) return;
      if (!confirm(`删除成本表「${c.name}」？已生成的报价单不受影响`)) return;
      try {
        await api('/costs/' + c.id, { method: 'DELETE' });
        toast('已删除');
        rerender();
      } catch (err) { toast(err.message, true); }
    };
  });
}

/* ---------------- 编辑 ---------------- */
async function pageCostEdit(q, my) {
  const id = Number(q.get('id')) || 0;
  const rec = id ? await api('/costs/' + id) : null;
  if (my !== seq) return;

  const data = {
    id,
    customer_id: rec && rec.customer_id ? rec.customer_id : '',
    customer_name: rec ? rec.customer_name || '' : '',
    name: rec ? rec.name : '',
    tax_rate: rec ? num(rec.tax_rate) : 13,
    items: rec && rec.items && rec.items.length ? rec.items.map((it) => ({ ...it })) : [{ part: '', model: '', qty: 1, net: 0, gross: 0 }],
    plans: rec && rec.plans && rec.plans.length ? [...rec.plans] : [15],
    quote_no: rec ? rec.quote_no || '' : '',
  };
  const rate = () => num(taxEl.value) / 100;

  const custOpts = ['<option value="">— 未选客户 —</option>']
    .concat(state.customers.map((c) => `<option value="${c.id}" ${String(c.id) === String(data.customer_id) ? 'selected' : ''}>${esc(c.name)}</option>`))
    .join('');
  const prodList = state.products
    .filter((p) => p.spec || p.name)
    .map((p) => `<option value="${esc(p.spec || p.name)}" label="${esc(p.name)} ¥${p.price}"></option>`)
    .join('');

  const v = view(`
    <div class="page-head"><div><h2>${id ? '编辑成本表' : '新建成本表'}</h2>
      <div class="desc">${data.quote_no ? `已生成报价单 ${esc(data.quote_no)} · ` : ''}未税与含税按税点联动，加点后「生成报价单」直接把价格带过去</div></div>
      <div class="actions">
        <button class="btn" id="btnBackList">返回列表</button>
        <button class="btn" id="btnXlsx">导出 Excel</button>
        <button class="btn" id="btnSave">保存</button>
        <button class="btn primary" id="btnQuote">生成报价单</button>
      </div></div>

    <div class="card">
      <div class="toolbar" style="margin-bottom:0">
        <div style="width:230px"><label class="tiny">客户</label><select class="input" id="costCust">${custOpts}</select></div>
        <div style="flex:1;min-width:220px"><label class="tiny">配置名称（导出与报价单标题）</label><input class="input" id="costName" value="${esc(data.name)}" placeholder="如 HP280 I5-12500/16G/512G SSD/键鼠套装"></div>
        <div style="width:110px"><label class="tiny">税点（%）</label><input class="input" id="costTax" type="number" min="0" step="0.01" value="${data.tax_rate}"></div>
      </div>
    </div>

    <div class="card">
      <div class="toolbar">
        <button class="btn" id="btnPickProd" type="button">从货品库添加</button>
        <button class="btn" id="btnAddRow" type="button">+ 添加一行</button>
        <span class="spacer"></span>
        <span class="tiny">型号栏可直接选货品库规格，自动带出配件名与参考单价</span>
      </div>
      <table class="items-table"><thead><tr>
        <th style="width:16%">配件</th><th style="width:30%">型号</th><th style="width:8%">数量</th>
        <th style="width:13%">未税单价</th><th style="width:13%">含税单价</th><th style="width:13%">含税金额</th><th style="width:38px"></th>
      </tr></thead><tbody id="costRows"></tbody></table>
      <div class="toolbar" style="margin:14px 0 0">
        <div>合计（未税）<b id="sumNet" class="mono">0.0</b></div>
        <div style="margin-left:24px">合计（含税）<b id="sumGross" class="mono">0.0</b></div>
      </div>
    </div>

    <div class="card">
      <h3>加点方案</h3>
      <div id="planBox"></div>
      <button class="btn sm" id="btnAddPlan" type="button" style="margin-top:10px">+ 加点</button>
    </div>

    <div class="card">
      <h3>配置字段</h3>
      <div class="input-with-btn"><input class="input mono" id="fieldOut" readonly value=""><button class="btn" id="btnCopyField" type="button">复制</button></div>
      <div class="tiny" style="margin-top:6px">各型号按顺序拼成一行，可直接粘到报价单或聊天里</div>
    </div>
    <datalist id="prodList">${prodList}</datalist>`, 'docs', id ? '编辑成本表' : '新建成本表');

  const tbody = v.querySelector('#costRows');
  const planBox = v.querySelector('#planBox');
  const taxEl = v.querySelector('#costTax');
  const sumNet = v.querySelector('#sumNet');
  const sumGross = v.querySelector('#sumGross');
  const fieldOut = v.querySelector('#fieldOut');

  const rowHtml = (it, i) => `<tr data-row="${i}">
      <td><input data-f="part" data-i="${i}" value="${esc(it.part)}" placeholder="配件"></td>
      <td><input data-f="model" data-i="${i}" list="prodList" value="${esc(it.model)}" placeholder="型号 / 规格"></td>
      <td><input data-f="qty" data-i="${i}" type="number" min="0" step="1" value="${it.qty == null ? 1 : it.qty}"></td>
      <td><input data-f="net" data-i="${i}" type="number" min="0" step="0.01" value="${it.net || ''}"></td>
      <td><input data-f="gross" data-i="${i}" type="number" min="0" step="0.01" value="${it.gross || ''}"></td>
      <td class="right" data-line="${i}" style="padding-right:8px">0.0</td>
      <td><button class="btn sm ghost" data-del="${i}" type="button" title="删除本行">×</button></td>
    </tr>`;

  const renderRows = () => {
    tbody.innerHTML = data.items.map(rowHtml).join('');
    syncTotals();
  };
  const renderPlans = () => {
    planBox.innerHTML = data.plans.map((p, i) => `<div class="toolbar" data-plan="${i}" style="margin:0 0 8px">
        <div>加点 <input class="input" style="width:80px;display:inline-block" type="number" min="0" step="0.1" data-p="${i}" value="${p}"> %</div>
        <div style="margin-left:16px">未税 <b class="mono" data-pnet="${i}">0.0</b></div>
        <div style="margin-left:16px">含税 <b class="mono" data-pgross="${i}">0.0</b></div>
        <span class="spacer"></span>
        <button class="btn sm ghost" data-pdel="${i}" type="button">×</button>
      </div>`).join('') || '<div class="tiny">还没有加点方案，点下面按钮添加</div>';
    syncTotals();
  };

  function sum() {
    return data.items.reduce((a, it) => ({ net: a.net + num(it.qty) * num(it.net), gross: a.gross + num(it.qty) * num(it.gross) }), { net: 0, gross: 0 });
  }
  function syncTotals() {
    const t = sum();
    sumNet.textContent = r1(t.net);
    sumGross.textContent = r1(t.gross);
    data.items.forEach((it, i) => {
      const cell = tbody.querySelector(`[data-line="${i}"]`);
      if (cell) cell.textContent = r1(num(it.qty) * num(it.gross));
    });
    data.plans.forEach((p, i) => {
      const a = planBox.querySelector(`[data-pnet="${i}"]`);
      const b = planBox.querySelector(`[data-pgross="${i}"]`);
      if (a) a.textContent = r1(t.net * (1 + num(p) / 100));
      if (b) b.textContent = r1(t.gross * (1 + num(p) / 100));
    });
    fieldOut.value = data.items.map((it) => String(it.model || '').trim()).filter(Boolean).join('/');
  }

  tbody.addEventListener('input', (e) => {
    const inp = e.target;
    const f = inp.dataset.f;
    if (!f) return;
    const i = Number(inp.dataset.i);
    const it = data.items[i];
    if (!it) return;
    if (f === 'qty' || f === 'net' || f === 'gross') it[f] = inp.value === '' ? '' : num(inp.value);
    else it[f] = inp.value;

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
    /* 型号命中货品库：带出配件名与参考单价（仅在该行还没填价格时） */
    if (f === 'model' && inp.value.trim()) {
      const key = inp.value.trim();
      const p = state.products.find((x) => (x.spec || x.name) === key || x.name === key);
      if (p && !num(it.net) && !num(it.gross)) {
        it.part = it.part || p.name;
        it.model = p.spec || p.name;
        it.qty = it.qty || 1;
        const g = num(p.price);
        it.gross = g;
        it.net = Number(r1(g / (1 + rate())));
        renderRows();
        return;
      }
    }
    syncTotals();
  });

  tbody.addEventListener('click', (e) => {
    const b = e.target.closest('[data-del]');
    if (!b) return;
    data.items.splice(Number(b.dataset.del), 1);
    if (!data.items.length) data.items.push({ part: '', model: '', qty: 1, net: 0, gross: 0 });
    renderRows();
  });

  planBox.addEventListener('input', (e) => {
    const i = e.target.dataset.p;
    if (i == null) return;
    data.plans[Number(i)] = num(e.target.value);
    syncTotals();
  });
  planBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pdel]');
    if (!b) return;
    data.plans.splice(Number(b.dataset.pdel), 1);
    renderPlans();
  });

  taxEl.oninput = () => {
    data.tax_rate = num(taxEl.value);
    data.items.forEach((it, i) => {
      if (num(it.net)) {
        it.gross = Number(r1(num(it.net) * (1 + rate())));
        const g = tbody.querySelector(`[data-f="gross"][data-i="${i}"]`);
        if (g) g.value = it.gross;
      }
    });
    syncTotals();
  };

  v.querySelector('#btnAddRow').onclick = () => {
    data.items.push({ part: '', model: '', qty: 1, net: 0, gross: 0 });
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
        if (!p) return;
        const g = num(p.price);
        data.items.push({ part: p.name, model: p.spec || p.name, qty: 1, gross: g, net: Number(r1(g / (1 + rate()))) });
        if (data.items.length === 2 && !data.items[0].part && !data.items[0].model) data.items.shift();
        renderRows();
        toast(`已添加 ${p.name}`);
      };
    });
  };
  v.querySelector('#btnCopyField').onclick = async () => {
    const txt = fieldOut.value;
    if (!txt) { toast('型号为空，先填明细', true); return; }
    try {
      await navigator.clipboard.writeText(txt);
      toast('已复制');
    } catch {
      fieldOut.removeAttribute('readonly');
      fieldOut.select();
      document.execCommand('copy');
      fieldOut.setAttribute('readonly', 'readonly');
      toast('已复制');
    }
  };
  v.querySelector('#btnBackList').onclick = () => { location.hash = '#/cost'; };

  async function save() {
    const body = {
      id: data.id || undefined,
      name: v.querySelector('#costName').value.trim(),
      customer_id: v.querySelector('#costCust').value || null,
      tax_rate: num(taxEl.value),
      items: data.items.filter((it) => String(it.part || it.model || '').trim() || num(it.qty) && (num(it.net) || num(it.gross))),
      plans: data.plans,
    };
    const r = await api('/costs', { method: 'POST', body });
    data.id = r.id;
    data.quote_no = r.quote_no || data.quote_no;
    history.replaceState(null, '', '#/cost/edit?id=' + r.id);
    return r;
  }

  v.querySelector('#btnSave').onclick = async () => {
    try {
      await save();
      toast('已保存');
    } catch (err) { toast(err.message, true); }
  };

  v.querySelector('#btnQuote').onclick = async () => {
    const t = sum();
    if (!t.gross) { toast('先填明细和单价', true); return; }
    if (!v.querySelector('#costCust').value) { toast('生成报价单前先选客户', true); return; }
    const opts = [{ pct: 0, label: '不加点（按成本价报）' }]
      .concat(data.plans.map((p) => ({ pct: num(p), label: `加点 ${p}%` })));
    const m = modal({
      title: '生成报价单',
      body: `<p class="tiny" style="margin:0 0 10px">按含税单价生成，生成后是一张草稿报价单，可继续编辑或打印。</p>
        ${opts.map((o, i) => `<label style="display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid #eef2f7">
          <input type="radio" name="plan" value="${o.pct}" ${i === opts.length - 1 && opts.length > 1 ? 'checked' : (i === 0 && opts.length === 1 ? 'checked' : '')}>
          <span style="flex:1">${esc(o.label)}</span>
          <b class="mono">¥${r1(t.gross * (1 + o.pct / 100))}</b>
        </label>`).join('')}`,
      footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="okQuote">生成并打开</button>',
    });
    m.root.querySelector('#okQuote').onclick = async () => {
      const picked = m.root.querySelector('input[name="plan"]:checked');
      const pct = picked ? num(picked.value) : 0;
      try {
        await save();
        const r = await api(`/costs/${data.id}/quote`, { method: 'POST', body: { plan_pct: pct } });
        m.close();
        toast(`已生成报价单 ${r.doc_no}`);
        location.hash = '#/doc?id=' + r.id;
      } catch (err) { toast(err.message, true); }
    };
  };

  v.querySelector('#btnXlsx').onclick = async () => {
    try {
      const XLSX = await loadXlsx();
      const t = sum();
      const items = data.items.map((it) => ({
        part: String(it.part || '').trim(),
        model: String(it.model || '').trim(),
        qty: num(it.qty),
        net: num(it.net) || '-',
        gross: num(it.gross) || '-',
        line: num(it.qty) * num(it.gross),
      }));
      const plans = data.plans.map((p) => ({ label: `${p}点`, amount: r2(t.gross * (1 + num(p) / 100)) }));
      const nRow = items.length;
      const totalRow = nRow + 1;
      const blankA = totalRow + 1;
      const planStart = blankA + 1;
      const planEnd = planStart + plans.length - 1;
      const blankB = (plans.length ? planEnd : blankA) + 1;
      const custRow = blankB + 1;
      const cfgRow = custRow + 1;
      const custName = (v.querySelector('#costCust').selectedOptions[0] || {}).textContent || data.customer_name || '';
      const cfgName = v.querySelector('#costName').value.trim();

      const aoa = [['配件', '型号', '数量', '未税单价', '含税单价', '含税金额']];
      items.forEach((it) => aoa.push([it.part, it.model, it.qty, it.net, it.gross, r1(it.line)]));
      aoa.push(['合计', '', '', '', '', r1(t.gross)]);
      aoa.push(['', '', '', '', '', '']);
      plans.forEach((p) => aoa.push(['', '', '', '', p.label, p.amount === 0 ? '-' : p.amount]));
      if (!plans.length) aoa.push(['', '', '', '', '', '']);
      aoa.push(['', '', '', '', '', '']);
      aoa.push([custName && custName.indexOf('未选客户') < 0 ? `客户名称：${custName}` : '', '', '', '', '', '']);
      aoa.push([cfgName, '', '', '', '', '']);

      const ws = XLSX.utils.aoa_to_sheet(aoa);
      ws['!cols'] = [{ wch: 14 }, { wch: 24 }, { wch: 6 }, { wch: 11 }, { wch: 11 }, { wch: 12 }];
      ws['!margins'] = { left: 0.25, right: 0.25, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 };
      ws['!rows'] = [{ hpt: 22 }];

      const thin = { style: 'thin', color: { rgb: 'FFB7C6C0' } };
      const bd = { top: thin, bottom: thin, left: thin, right: thin };
      const st = (r, c, s) => {
        const addr = XLSX.utils.encode_cell({ r, c });
        if (!ws[addr]) ws[addr] = { t: 's', v: '' };
        ws[addr].s = s;
      };
      for (let c = 0; c <= 5; c += 1) {
        st(0, c, {
          font: { bold: true, color: { rgb: 'FF1F2A26' } },
          fill: { fgColor: { rgb: 'FFE7F1EE' } },
          alignment: { horizontal: c <= 1 ? 'left' : 'center', vertical: 'center' },
          border: bd,
        });
      }
      for (let r = 1; r <= nRow; r += 1) {
        for (let c = 0; c <= 5; c += 1) {
          const s = { alignment: { horizontal: c <= 1 ? 'left' : 'right', vertical: 'center' }, border: bd };
          if (c === 0) s.font = { bold: true };
          if (c >= 3) s.numFmt = '0.0';
          st(r, c, s);
        }
      }
      st(totalRow, 5, { font: { bold: true }, alignment: { horizontal: 'right', vertical: 'center' }, numFmt: '0.0' });
      plans.forEach((p, i) => {
        st(planStart + i, 4, { alignment: { horizontal: 'left', vertical: 'center' } });
        st(planStart + i, 5, { alignment: { horizontal: 'right', vertical: 'center' }, numFmt: '0.0' });
      });
      st(custRow, 0, { font: { bold: true }, alignment: { horizontal: 'left', vertical: 'center' } });
      st(cfgRow, 0, { alignment: { horizontal: 'left', vertical: 'center' } });
      ws['!merges'] = [
        { s: { r: custRow, c: 0 }, e: { r: custRow, c: 5 } },
        { s: { r: cfgRow, c: 0 }, e: { r: cfgRow, c: 5 } },
      ];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, '配置成本');
      const safe = (x) => String(x || '').replace(/[\\/:*?"<>|]/g, '-').trim();
      const base = safe(custName.indexOf('未选客户') < 0 ? custName : '') ? `${safe(custName)}-${safe(cfgName) || '配置成本'}` : (safe(cfgName) || '配置成本');
      XLSX.writeFile(wb, base + '.xlsx', { bookType: 'xlsx' });
    } catch (err) { toast(err.message, true); }
  };

  renderRows();
  renderPlans();
}

export { pageCost, pageCostEdit };
