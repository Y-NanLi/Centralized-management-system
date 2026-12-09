/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 应收 · 回款
   应收台账：该收的钱；回款记录：实际到账，可一笔冲多张应收。
   所有金额对账都由后端算，这里只负责展示和录入。 */
import { state, api, esc, fmt, toast, modal, seq, rerender, today } from '../core.js';
import { pageHead } from '../ui.js';
import { view } from '../shell.js';
const METHODS = [
    ['bank', '银行转账'], ['cash', '现金'], ['acceptance', '承兑汇票'],
    ['wechat', '微信'], ['alipay', '支付宝'], ['check', '支票'], ['other', '其他'],
];
const methodLabel = (k) => (METHODS.find((m) => m[0] === k) || ['', '其他'])[1];
const methodOpts = (cur) => METHODS.map(([k, l]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${l}</option>`).join('');
/* 客户下拉：管理员能看到所有成员的客户，同名的不少（客户按账号隔离），带出归属人才分得清 */
function custDisp(c) {
    if (state.user.role !== 'admin' || !c.owner_name)
        return c.name;
    return `${c.name}（${c.owner_name}）`;
}
const custList = () => state.customers.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'zh-CN'));
/* 状态标签：已结清绿、部分黄、逾期红、未回款灰 */
function stBadge(r) {
    if (r.status === 'paid')
        return '<span class="badge signed">已结清</span>';
    if (r.overdue) {
        const days = Math.max(1, Math.round((new Date(today() + 'T00:00:00').getTime() - new Date(r.due_date + 'T00:00:00').getTime()) / 86400000));
        return `<span class="badge canceled">逾期 ${days} 天</span>`;
    }
    if (r.status === 'partial')
        return '<span class="badge delivering">部分回款</span>';
    return '<span class="badge draft">未回款</span>';
}
function money(n) { return '￥' + fmt(n); }
const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;
async function pageFinance(q, my) {
    const tab = q.get('tab') === 'pay' ? 'pay' : 'ar';
    const kw = q.get('q') || '';
    const st = q.get('st') || '';
    const cid = q.get('customer_id') || '';
    const isAdmin = state.user.role === 'admin';
    const owner = isAdmin ? (q.get('owner') || '') : '';
    const base = new URLSearchParams();
    if (owner)
        base.set('owner', owner);
    const ov = await api('/finance/overview' + (base.toString() ? '?' + base.toString() : ''));
    const fl = new URLSearchParams(base);
    if (kw)
        fl.set('q', kw);
    if (cid)
        fl.set('customer_id', cid);
    if (tab === 'ar' && st)
        fl.set('st', st);
    const list = await api((tab === 'ar' ? '/receivables?' : '/payments?') + fl.toString());
    if (my !== seq)
        return;
    const custOpts = custList()
        .map((c) => `<option value="${c.id}" ${String(c.id) === cid ? 'selected' : ''}>${esc(custDisp(c))}</option>`).join('');
    const ownerSel = isAdmin ? `<select class="input" name="owner" style="width:140px"><option value="">全部成员</option>${state.owners.map((o) => `<option value="${o.id}" ${String(o.id) === owner ? 'selected' : ''}>${esc(o.display_name)}${o.role === 'guest' ? '（游客）' : ''}</option>`).join('')}</select>` : '';
    /* ---------- 表格 ---------- */
    let head = '';
    let body = '';
    if (tab === 'ar') {
        head = `<tr><th>客户</th><th>摘要 / 关联单据</th><th class="right">应收</th><th class="right">已回款</th><th class="right">未收</th><th>约定回款日</th><th>状态</th><th class="right">操作</th></tr>`;
        body = list.map((r) => {
            const title = r.doc_no
                ? `<a href="#/doc?id=${r.document_id}" class="mono">${esc(r.doc_no)}</a>${r.title && r.title !== r.doc_no ? ' · ' + esc(r.title) : ''}`
                : esc(r.title || '—');
            const due = r.due_date
                ? `<span${r.overdue ? ' style="color:#c0392b;font-weight:600"' : ''}>${esc(r.due_date)}</span>`
                : '<span class="tiny">未约定</span>';
            return `<tr>
        <td><b>${esc(r.customer_name || '—')}</b>${isAdmin && r.owner_name ? `<div class="tiny">${esc(r.owner_name)}</div>` : ''}</td>
        <td>${title}${r.invoice_no ? `<div class="tiny">发票 ${esc(r.invoice_no)}</div>` : ''}${r.note ? `<div class="tiny">${esc(r.note)}</div>` : ''}</td>
        <td class="right">${money(r.amount)}</td>
        <td class="right">${r.received ? money(r.received) : '<span class="tiny">—</span>'}</td>
        <td class="right"><b>${money(r.outstanding)}</b></td>
        <td class="tiny">${due}</td>
        <td>${stBadge(r)}</td>
        <td class="tiny nowrap right">
          ${r.status !== 'paid' ? `<a href="#" data-pay="${r.id}">记回款</a>` : ''}
          <a href="#" data-edit-ar="${r.id}" style="margin-left:8px">编辑</a>
          <a href="#" data-del-ar="${r.id}" style="color:#c0392b;margin-left:8px">删除</a>
        </td></tr>`;
        }).join('');
    }
    else {
        head = `<tr><th>回款日期</th><th>客户</th><th class="right">金额</th><th>方式</th><th>冲抵</th><th>凭证号 / 账户</th><th>备注</th><th class="right">操作</th></tr>`;
        body = list.map((p) => `<tr>
        <td class="mono">${esc(p.pay_date)}</td>
        <td><b>${esc(p.customer_name || '—')}</b>${isAdmin && p.owner_name ? `<div class="tiny">${esc(p.owner_name)}</div>` : ''}</td>
        <td class="right"><b>${money(p.amount)}</b></td>
        <td>${esc(p.method_label || methodLabel(p.method))}</td>
        <td class="tiny">${p.alloc_count ? `冲抵 ${p.alloc_count} 张应收` : '<span style="color:#b26a00">未冲账 · 预收</span>'}</td>
        <td class="tiny">${esc(p.ref_no || '—')}${p.account ? `<div>${esc(p.account)}</div>` : ''}</td>
        <td class="tiny">${esc(p.note || '')}</td>
        <td class="tiny nowrap right"><a href="#" data-edit-pay="${p.id}">编辑</a> <a href="#" data-del-pay="${p.id}" style="color:#c0392b;margin-left:8px">删除</a></td>
      </tr>`).join('');
    }
    const cols = 8;
    const v = view(`
    ${pageHead({
        title: '应收 · 回款',
        desc: `${isAdmin ? (owner ? '管理员查看指定成员的应收与回款' : '全部成员应收汇总，可切换成员查看') : '只统计你名下客户的应收与回款'} · 未收金额一律由回款核销自动算出`,
        actions: `<button class="btn" id="btnImport">从合同导入应收</button>
        <button class="btn" id="btnExport">导出 CSV</button>
        <button class="btn" id="btnPay">+ 记一笔回款</button>
        <button class="btn primary" id="btnAr">+ 新增应收</button>`,
    })}

    <div class="stat-grid">
      <div class="stat"><div class="k">应收总额</div><div class="v">${money(ov.total)}</div><div class="s">共 ${ov.count} 笔 · 未回款 ${ov.open} 笔</div><div class="bar"></div></div>
      <div class="stat"><div class="k">已回款</div><div class="v">${money(ov.received)}</div><div class="s">本月回款 ${money(ov.monthReceived)}</div><div class="bar"></div></div>
      <div class="stat alt"><div class="k">未回款</div><div class="v">${money(ov.outstanding)}</div><div class="s">部分回款 ${ov.partial} 笔 · 已结清 ${ov.paid} 笔</div><div class="bar"></div></div>
      <div class="stat"><div class="k">逾期未收</div><div class="v">${money(ov.overdueAmount)}</div><div class="s">${ov.overdueCount} 笔逾期 · 预收余额 ${money(ov.prepaid)}</div><div class="bar"></div></div>
    </div>

    <div class="card">
      <div class="toolbar" style="flex-wrap:wrap">
        <div class="seg">
          <button class="seg-btn ${tab === 'ar' ? 'on' : ''}" data-tab="ar">应收台账</button>
          <button class="seg-btn ${tab === 'pay' ? 'on' : ''}" data-tab="pay">回款记录</button>
        </div>
        <form id="fFilter" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <div class="search"><input class="input" name="q" value="${esc(kw)}" placeholder="${tab === 'ar' ? '客户 / 单号 / 摘要' : '客户 / 凭证号 / 备注'}"></div>
          <select class="input" name="customer_id" style="width:170px"><option value="">全部客户</option>${custOpts}</select>
          ${tab === 'ar' ? `<select class="input" name="st" style="width:120px">
            <option value="">全部状态</option>
            <option value="unpaid" ${st === 'unpaid' ? 'selected' : ''}>未结清</option>
            <option value="overdue" ${st === 'overdue' ? 'selected' : ''}>已逾期</option>
            <option value="paid" ${st === 'paid' ? 'selected' : ''}>已结清</option></select>` : ''}
          ${ownerSel}
          <button class="btn">筛选</button>
        </form>
      </div>
      <table class="tb">
        <thead>${head}</thead>
        <tbody>${body || `<tr><td colspan="${cols}"><div class="empty"><b>${tab === 'ar' ? '还没有应收记录' : '还没有回款记录'}</b>${tab === 'ar' ? '合同改成「交货中」或「已完成」后，点「从合同导入应收」把金额一次带过来，也可以手工新增' : '收到客户货款后在这里记一笔，会自动冲抵对应的应收'}</div></td></tr>`}</tbody>
      </table>
      ${list.length ? `<div class="tiny" style="padding:8px 4px 0">共 ${list.length} 条${tab === 'ar' ? ' · 未结清的排在前面，同状态按约定回款日先后' : ''}</div>` : ''}
    </div>`, 'finance', '应收 · 回款');
    /* ---------- 事件 ---------- */
    const go = (patch) => {
        const next = new URLSearchParams();
        next.set('tab', tab);
        if (kw)
            next.set('q', kw);
        if (st)
            next.set('st', st);
        if (cid)
            next.set('customer_id', cid);
        if (owner)
            next.set('owner', owner);
        for (const [k, val] of Object.entries(patch || {})) {
            if (val)
                next.set(k, String(val));
            else
                next.delete(k);
        }
        location.hash = '#/finance?' + next.toString();
    };
    v.querySelectorAll('[data-tab]').forEach((b) => { b.onclick = () => go({ tab: b.dataset.tab, st: '' }); });
    v.querySelector('#fFilter').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        go({
            q: String(fd.get('q') || '').trim(), customer_id: fd.get('customer_id') || '',
            st: fd.get('st') || '', owner: fd.get('owner') || '',
        });
    };
    v.querySelector('#btnAr').onclick = () => arForm(null, rerender);
    v.querySelector('#btnPay').onclick = () => payForm(null, rerender);
    v.querySelector('#btnImport').onclick = () => importForm();
    v.querySelector('#btnExport').onclick = () => {
        const p = new URLSearchParams();
        p.set('kind', tab === 'ar' ? 'receivables' : 'payments');
        if (owner)
            p.set('owner', owner);
        if (state.token)
            p.set('token', state.token);
        const a = document.createElement('a');
        a.href = '/api/finance/export?' + p.toString();
        a.download = '';
        document.body.appendChild(a);
        a.click();
        a.remove();
    };
    if (tab === 'ar') {
        v.querySelectorAll('[data-pay]').forEach((a) => {
            a.onclick = (e) => {
                e.preventDefault();
                const r = list.find((x) => String(x.id) === a.dataset.pay);
                payForm({ customer_id: r.customer_id, receivable_id: r.id, amount: r.outstanding }, rerender);
            };
        });
        v.querySelectorAll('[data-edit-ar]').forEach((a) => {
            a.onclick = (e) => { e.preventDefault(); arForm(list.find((x) => String(x.id) === a.dataset.editAr), rerender); };
        });
        v.querySelectorAll('[data-del-ar]').forEach((a) => {
            a.onclick = async (e) => {
                e.preventDefault();
                const r = list.find((x) => String(x.id) === a.dataset.delAr);
                if (!r || !confirm(`删除应收「${r.customer_name} ${money(r.amount)}」？已核销过的不能删。`))
                    return;
                try {
                    await api('/receivables/' + r.id, { method: 'DELETE' });
                    toast('已删除');
                    rerender();
                }
                catch (err) {
                    toast(err.message, true);
                }
            };
        });
    }
    else {
        v.querySelectorAll('[data-edit-pay]').forEach((a) => {
            a.onclick = async (e) => {
                e.preventDefault();
                try {
                    const p = await api('/payments/' + a.dataset.editPay);
                    payForm(p, rerender);
                }
                catch (err) {
                    toast(err.message, true);
                }
            };
        });
        v.querySelectorAll('[data-del-pay]').forEach((a) => {
            a.onclick = async (e) => {
                e.preventDefault();
                const p = list.find((x) => String(x.id) === a.dataset.delPay);
                if (!p || !confirm(`删除这笔回款 ${money(p.amount)}？对应应收的已收金额会退回未收。`))
                    return;
                try {
                    await api('/payments/' + p.id, { method: 'DELETE' });
                    toast('已删除');
                    rerender();
                }
                catch (err) {
                    toast(err.message, true);
                }
            };
        });
    }
}
/* ---------------- 应收表单 ---------------- */
function arForm(row, after) {
    const editing = !!row;
    const custOpts = custList()
        .map((c) => `<option value="${c.id}" ${editing && Number(c.id) === Number(row.customer_id) ? 'selected' : ''}>${esc(custDisp(c))}</option>`).join('');
    const m = modal({
        title: editing ? '编辑应收' : '新增应收',
        body: `<div class="grid2">
      <div class="field"><label>客户 *</label><select class="input" id="arCust" ${editing ? 'disabled' : ''}>
        ${editing ? '' : '<option value="">请选择客户</option>'}${custOpts}</select></div>
      <div class="field"><label>应收金额（元）*</label><input class="input" type="number" min="0" step="0.01" id="arAmt" value="${editing ? row.amount : ''}" placeholder="0.00"></div>
      <div class="field"><label>约定回款日</label><input class="input" type="date" id="arDue" value="${editing ? esc(row.due_date || '') : ''}"></div>
      <div class="field"><label>发票号</label><input class="input" id="arInv" value="${editing ? esc(row.invoice_no || '') : ''}" placeholder="选填"></div>
      <div class="field" style="grid-column:1/-1"><label>摘要</label><input class="input" id="arTitle" value="${editing ? esc(row.title || '') : ''}" placeholder="如：XX 项目合同款 / 尾款"></div>
      <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input" id="arNote" value="${editing ? esc(row.note || '') : ''}"></div>
    </div>
    ${editing && row.received ? `<div class="tiny" style="margin-top:10px">这张应收已经收到 ${money(row.received)}，金额不能改到比已收还少。</div>` : ''}
    ${editing && row.doc_no ? `<div class="tiny" style="margin-top:6px">关联单据：${esc(row.doc_no)}</div>` : ''}`,
        footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="arSave">保存</button>',
    });
    m.root.querySelector('#arSave').onclick = async () => {
        const amount = Number(m.root.querySelector('#arAmt').value);
        if (!(amount > 0))
            return toast('应收金额要大于 0', true);
        const body = {
            amount,
            due_date: m.root.querySelector('#arDue').value,
            invoice_no: m.root.querySelector('#arInv').value,
            title: m.root.querySelector('#arTitle').value,
            note: m.root.querySelector('#arNote').value,
        };
        if (!editing)
            body.customer_id = Number(m.root.querySelector('#arCust').value);
        try {
            if (editing)
                await api('/receivables/' + row.id, { method: 'PUT', body });
            else
                await api('/receivables', { method: 'POST', body });
            m.close();
            toast('已保存');
            after();
        }
        catch (e) {
            toast(e.message, true);
        }
    };
}
/* ---------------- 回款表单 ---------------- */
async function payForm(preset, after) {
    const editing = !!(preset && preset.id);
    if (!state.customers.length)
        return toast('先去「客户档案」建一个客户', true);
    /* 编辑时把已核销的明细也带出来，切到手动模式可以改 */
    let row = null;
    if (editing) {
        try {
            row = await api('/payments/' + preset.id);
        }
        catch (e) {
            return toast(e.message, true);
        }
    }
    const customerId = row ? row.customer_id : (preset && preset.customer_id) || '';
    const custOpts = custList()
        .map((c) => `<option value="${c.id}" ${Number(c.id) === Number(customerId) ? 'selected' : ''}>${esc(custDisp(c))}</option>`).join('');
    const m = modal({
        title: editing ? '编辑回款' : '记一笔回款',
        wide: true,
        body: `<div class="grid2">
      <div class="field"><label>客户 *</label><select class="input" id="pmCust" ${editing ? 'disabled' : ''}>
        ${editing ? '' : '<option value="">请选择客户</option>'}${custOpts}</select></div>
      <div class="field"><label>回款日期 *</label><input class="input" type="date" id="pmDate" value="${esc(row ? row.pay_date : today())}"></div>
      <div class="field"><label>回款金额（元）*</label><input class="input" type="number" min="0" step="0.01" id="pmAmt" value="${row ? row.amount : (preset && preset.amount) || ''}" placeholder="0.00"></div>
      <div class="field"><label>收款方式</label><select class="input" id="pmMethod">${methodOpts(row ? row.method : 'bank')}</select></div>
      <div class="field"><label>收款账户</label><input class="input" id="pmAcc" value="${row ? esc(row.account || '') : ''}" placeholder="如：农行 6228…（选填）"></div>
      <div class="field"><label>凭证号 / 流水号</label><input class="input" id="pmRef" value="${row ? esc(row.ref_no || '') : ''}" placeholder="选填"></div>
      <div class="field" style="grid-column:1/-1"><label>备注</label><input class="input" id="pmNote" value="${row ? esc(row.note || '') : ''}" placeholder="如：合同首付款、含承兑 5 万"></div>
    </div>
    <div class="card" style="margin-top:14px;padding:12px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <b style="font-size:13px">冲抵哪几张应收</b>
        <div class="seg" id="pmMode">
          <button type="button" class="seg-btn" data-mode="auto">按到期日自动冲</button>
          <button type="button" class="seg-btn" data-mode="manual">手动选</button>
        </div>
      </div>
      <div id="pmAllocBox" style="margin-top:10px"><div class="tiny">先选客户。</div></div>
    </div>`,
        footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="pmSave">保存回款</button>',
    });
    const $ = (id) => m.root.querySelector(id);
    /* 从某张应收点「记回款」进来：直接进手动模式并把这笔钱挂到那张应收上 */
    const presetAlloc = !editing && preset && preset.receivable_id
        ? { id: Number(preset.receivable_id), amount: Number(preset.amount) || 0 } : null;
    let mode = editing || presetAlloc ? 'manual' : 'auto';
    let presetUsed = false;
    let pool = []; /* 该客户的应收列表 */
    let picked = new Map(); /* receivable_id → amount（编辑时预填） */
    const setMode = (next) => {
        mode = next;
        m.root.querySelectorAll('#pmMode .seg-btn').forEach((b) => b.classList.toggle('on', b.dataset.mode === mode));
        renderAlloc();
    };
    const renderAlloc = () => {
        const box = $('#pmAllocBox');
        if (!customerIdNow()) {
            box.innerHTML = '<div class="tiny">先选客户。</div>';
            return;
        }
        if (mode === 'auto') {
            const left = Number($('#pmAmt').value) || 0;
            box.innerHTML = `<div class="tiny" style="line-height:1.8">保存时按「约定回款日」从早到晚自动冲抵该客户未结清的应收，冲不完的部分记作他的<b>预收余额</b>，下次录回款可以接着冲。</div>
        ${left > 0 ? `<div class="tiny" style="margin-top:6px">本次 ${money(left)} 将从最早到期的应收开始依次冲抵。</div>` : ''}`;
            return;
        }
        const rows = pool.filter((r) => r.outstanding > 0.004 || picked.has(r.id));
        if (!rows.length) {
            box.innerHTML = `<div class="tiny">这个客户暂时没有未结清的应收，这笔钱会全额记作预收。</div>`;
            return;
        }
        box.innerHTML = `<table class="tb" style="margin:0"><colgroup><col style="width:34px"><col><col style="width:110px"><col style="width:100px"><col style="width:140px"></colgroup>
      <thead><tr><th></th><th>应收</th><th class="right">应收金额</th><th class="right">未收</th><th class="right">本次冲抵</th></tr></thead>
      <tbody>${rows.map((r) => {
            const val = picked.get(r.id);
            return `<tr>
          <td><input type="checkbox" data-alloc-pick="${r.id}" ${val != null ? 'checked' : ''}></td>
          <td>${esc(r.doc_no ? r.doc_no + ' · ' : '')}${esc(r.title || '应收')}<div class="tiny">${esc(r.due_date || '未约定回款日')}</div></td>
          <td class="right">${money(r.amount)}${r.received ? `<div class="tiny" style="font-weight:400">已收 ${money(r.received)}</div>` : ''}</td>
          <td class="right"><b>${money(r.outstanding)}</b></td>
          <td class="right"><input class="input" type="number" min="0" step="0.01" style="width:120px;text-align:right" data-alloc-amt="${r.id}" value="${val != null ? val : ''}" placeholder="0.00"></td>
        </tr>`;
        }).join('')}</tbody></table>
      <div class="tiny" id="pmHint" style="margin-top:8px"></div>`;
        /* 勾选 → 自动填掉剩余金额；改金额 → 同步勾选状态 */
        box.querySelectorAll('[data-alloc-pick]').forEach((cb) => {
            cb.onchange = () => {
                const id = Number(cb.dataset.allocPick);
                const input = box.querySelector(`[data-alloc-amt="${id}"]`);
                if (!cb.checked) {
                    picked.delete(id);
                    input.value = '';
                }
                else {
                    const r = pool.find((x) => x.id === id);
                    const total = Number($('#pmAmt').value) || 0;
                    const rest = total - allocTotal(id);
                    /* 金额还没填就勾：默认把这张的未收全额带进来；填了金额就只带剩下的额度 */
                    const take = total > 0 ? Math.min(r.outstanding, Math.max(0, rest)) : r.outstanding;
                    picked.set(id, round2(take));
                    input.value = String(round2(take));
                }
                refreshHint();
            };
        });
        box.querySelectorAll('[data-alloc-amt]').forEach((input) => {
            input.oninput = () => {
                const id = Number(input.dataset.allocAmt);
                const v = Number(input.value) || 0;
                const cb = box.querySelector(`[data-alloc-pick="${id}"]`);
                if (v > 0) {
                    picked.set(id, v);
                    if (cb)
                        cb.checked = true;
                }
                else {
                    picked.delete(id);
                    if (cb)
                        cb.checked = false;
                }
                refreshHint();
            };
        });
        refreshHint();
    };
    const customerIdNow = () => Number(editing ? (row && row.customer_id) : $('#pmCust').value) || 0;
    const allocTotal = (skipId = null) => [...picked.entries()].reduce((s, [id, v]) => (id === skipId ? s : s + v), 0);
    const refreshHint = () => {
        const hint = $('#pmHint');
        if (!hint)
            return;
        const total = Number($('#pmAmt').value) || 0;
        const used = allocTotal();
        const rest = Math.max(0, total - used);
        hint.innerHTML = `本次冲抵合计 <b>${money(used)}</b> · ${rest > 0.004 ? `剩余 ${money(rest)} 记作预收` : '正好冲完'}${used > total + 0.004 ? ' · <span style="color:#c0392b">冲抵超过了回款金额</span>' : ''}`;
    };
    const loadPool = async () => {
        const cid = customerIdNow();
        if (!cid) {
            pool = [];
            renderAlloc();
            return;
        }
        try {
            pool = await api('/receivables?customer_id=' + cid);
            if (editing && row && row.allocs) {
                for (const a of row.allocs)
                    picked.set(Number(a.receivable_id), Number(a.alloc_amount));
            }
            if (presetAlloc && !presetUsed) {
                picked.set(presetAlloc.id, presetAlloc.amount);
                presetUsed = true;
            }
            renderAlloc();
        }
        catch (e) {
            toast(e.message, true);
        }
    };
    if (!editing) {
        $('#pmCust').onchange = () => { picked.clear(); loadPool(); };
    }
    $('#pmAmt').oninput = () => { if (mode === 'auto')
        renderAlloc();
    else
        refreshHint(); };
    m.root.querySelectorAll('#pmMode .seg-btn').forEach((b) => { b.onclick = () => setMode(b.dataset.mode); });
    setMode(mode);
    loadPool();
    $('#pmSave').onclick = async () => {
        const cid = customerIdNow();
        if (!cid)
            return toast('请选择客户', true);
        const amount = Number($('#pmAmt').value);
        if (!(amount > 0))
            return toast('回款金额要大于 0', true);
        const payDate = $('#pmDate').value;
        if (!payDate)
            return toast('回款日期不能为空', true);
        let allocs = [];
        if (mode === 'manual') {
            allocs = [...picked.entries()]
                .filter(([, v]) => v > 0.004)
                .map(([id, v]) => ({ receivable_id: id, amount: v }));
            if (allocTotal() > amount + 0.004)
                return toast('冲抵合计超过了回款金额', true);
        }
        const body = {
            customer_id: cid, pay_date: payDate, amount,
            method: $('#pmMethod').value, account: $('#pmAcc').value, ref_no: $('#pmRef').value, note: $('#pmNote').value,
            allocs,
        };
        try {
            if (editing)
                await api('/payments/' + row.id, { method: 'PUT', body });
            else
                await api('/payments', { method: 'POST', body });
            m.close();
            toast(editing ? '已保存' : '回款已记录，应收已自动核销');
            after();
        }
        catch (e) {
            toast(e.message, true);
        }
    };
}
/* ---------------- 从合同导入 ---------------- */
async function importForm() {
    let cands = [];
    try {
        cands = await api('/receivables/contract-candidates');
    }
    catch (e) {
        return toast(e.message, true);
    }
    const m = modal({
        title: '从合同生成应收',
        wide: true,
        body: cands.length
            ? `<p class="tiny" style="margin:0 0 10px;line-height:1.7">这里只列<b>交货中 / 已完成</b>且还没生成过应收的合同。签了还没交货的（草稿、已签订）先不生成，等状态改成「交货中」或「已完成」再来导入；已取消的不列，金额为 0 的跳过。生成后金额取合同金额，约定回款日留空，之后可以在台账里逐张补。</p>
        <div style="max-height:52vh;overflow:auto"><table class="tb"><colgroup><col style="width:40px"><col><col style="width:190px"><col style="width:110px"><col style="width:100px"></colgroup>
        <thead><tr><th><input type="checkbox" id="impAll" checked></th><th>合同</th><th>客户</th><th class="right">金额</th><th>日期</th></tr></thead>
        <tbody>${cands.map((d) => `<tr>
          <td><input type="checkbox" data-cand="${d.id}" checked></td>
          <td class="mono">${esc(d.doc_no)}<div class="tiny">${esc(d.title || '')}</div></td>
          <td>${esc(d.customer_name || '—')}</td>
          <td class="right">${money(d.amount)}</td>
          <td class="tiny">${esc(d.doc_date)}</td></tr>`).join('')}</tbody></table></div>`
            : `<div class="empty"><b>没有可导入的合同</b>合同要么已经生成过应收，要么没有金额 / 客户。新签合同后回到这里再导入一次。</div>`,
        footer: cands.length
            ? '<button class="btn" data-close>取消</button><button class="btn primary" id="impGo">生成应收</button>'
            : '<button class="btn" data-close>知道了</button>',
    });
    const all = m.root.querySelector('#impAll');
    if (all)
        all.onchange = () => m.root.querySelectorAll('[data-cand]').forEach((cb) => { cb.checked = all.checked; });
    const go = m.root.querySelector('#impGo');
    if (go)
        go.onclick = async () => {
            const ids = [...m.root.querySelectorAll('[data-cand]')].filter((cb) => cb.checked).map((cb) => Number(cb.dataset.cand));
            if (!ids.length)
                return toast('至少勾选一张合同', true);
            try {
                const r = await api('/receivables/from-contracts', { method: 'POST', body: { ids } });
                m.close();
                toast(`已生成 ${r.created} 张应收`);
                rerender();
            }
            catch (e) {
                toast(e.message, true);
            }
        };
}
export { pageFinance };
