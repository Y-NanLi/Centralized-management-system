/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 系统日志：只有系统管理员能进入，数据来自服务端 audit 表 */
import { state, api, esc, dt, toast, seq, roleLabel } from '../core.js';
import { pageHead } from '../ui.js';
import { view } from '../shell.js';
const PAGE_SIZE = 50;
const DANGER = /(delete|disable|purge|destroy)/;
const cut = (s, n = 60) => {
    const t = String(s == null ? '' : s);
    return t.length > n ? t.slice(0, n) + '…' : t;
};
function logHash(q, patch = {}) {
    const p = new URLSearchParams();
    for (const k of ['kw', 'action', 'user_id', 'from', 'to']) {
        const v = k in patch ? patch[k] : q.get(k);
        if (v)
            p.set(k, v);
    }
    const page = patch.page != null ? patch.page : q.get('page');
    if (page && Number(page) > 1)
        p.set('page', page);
    return '#/logs' + (p.toString() ? '?' + p.toString() : '');
}
async function pageLogs(q, my) {
    if (state.user.role !== 'admin') {
        location.hash = '#/dashboard';
        return;
    }
    const kw = q.get('kw') || '';
    const action = q.get('action') || '';
    const userId = q.get('user_id') || '';
    const from = q.get('from') || '';
    const to = q.get('to') || '';
    const page = Math.max(1, Number(q.get('page') || 1) || 1);
    const qs = new URLSearchParams();
    qs.set('page', String(page));
    qs.set('size', String(PAGE_SIZE));
    if (kw)
        qs.set('kw', kw);
    if (action)
        qs.set('action', action);
    if (userId)
        qs.set('user_id', userId);
    if (from)
        qs.set('from', from + 'T00:00:00');
    if (to)
        qs.set('to', to + 'T23:59:59.999');
    const data = await api('/logs?' + qs.toString());
    if (my !== seq)
        return;
    const rows = data.items.map((r) => `<tr>
      <td class="nowrap mono tiny">${esc(dt(r.created_at))}</td>
      <td><b>${esc(r.user_display)}</b><div class="tiny">${esc(r.username || '')}${r.role ? ' · ' + esc(roleLabel(r.role)) : ''}</div></td>
      <td><span class="badge" ${DANGER.test(r.action) ? 'style="background:#fdecea;color:#c0392b"' : ''}>${esc(r.action_label)}</span>
        <div class="tiny mono">${esc(r.action)}</div></td>
      <td>${esc(r.target_display || '—')}</td>
      <td><span title="${esc(r.detail)}">${esc(cut(r.detail, 70) || '—')}</span></td>
      <td class="tiny mono">${esc(r.ip || '—')}</td>
    </tr>`).join('');
    const memberOpts = data.members.map((u) => `<option value="${u.id}" ${String(u.id) === userId ? 'selected' : ''}>${esc(u.display_name)}（${esc(u.role_label)}）</option>`).join('');
    const actionOpts = data.actions.map((a) => `<option value="${esc(a.action)}" ${a.action === action ? 'selected' : ''}>${esc(a.label)} · ${a.count}</option>`).join('');
    const s = data.summary;
    const v = view(pageHead({
        title: '系统日志',
        desc: '全系统操作轨迹：谁在什么时候新建、修改、删除或盖了什么；只有系统管理员能看到这一页',
        actions: '<button class="btn" id="btnExport">导出 CSV</button>',
    }) + `
    <div class="stat-grid">
      <div class="stat"><div class="k">全部记录</div><div class="v">${s.total}</div><div class="s">自 ${esc((s.first_at || '').slice(0, 10) || '—')} 起累计</div><div class="bar"></div></div>
      <div class="stat alt"><div class="k">今日</div><div class="v">${s.today}</div><div class="s">按服务器日期统计</div><div class="bar"></div></div>
      <div class="stat"><div class="k">近 7 天</div><div class="v">${s.week}</div><div class="s">含今天</div><div class="bar"></div></div>
      <div class="stat alt"><div class="k">涉及成员</div><div class="v">${s.members}</div><div class="s">产生过操作的账号</div><div class="bar"></div></div>
    </div>
    <div class="card">
      <div class="toolbar">
        <form id="fLog" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <div class="search"><input class="input" name="kw" value="${esc(kw)}" placeholder="关键词：单号 / 客户 / 账号 / IP"></div>
          <select class="input" name="user_id" style="width:170px"><option value="">全部成员</option>${memberOpts}</select>
          <select class="input" name="action" style="width:190px"><option value="">全部操作</option>${actionOpts}</select>
          <input class="input" type="date" name="from" value="${esc(from)}" style="width:132px" title="开始日期">
          <span class="tiny">至</span>
          <input class="input" type="date" name="to" value="${esc(to)}" style="width:132px" title="结束日期">
          <button class="btn primary">筛选</button>
          <a class="btn ghost sm" href="#/logs">重置</a>
        </form>
        <div class="spacer"></div>
        <div class="tiny">命中 ${data.total} 条 · 第 ${data.page} / ${data.pages} 页</div>
        ${data.page > 1 ? `<a class="btn sm" href="${logHash(q, { page: data.page - 1 })}">上一页</a>` : ''}
        ${data.page < data.pages ? `<a class="btn sm" href="${logHash(q, { page: data.page + 1 })}">下一页</a>` : ''}
      </div>
      <table class="tb"><thead><tr><th>时间</th><th>成员</th><th>操作</th><th>对象</th><th>详情</th><th>IP</th></tr></thead>
        <tbody>${rows || `<tr><td colspan="6"><div class="empty"><b>没有符合条件的日志</b>换个关键词或清掉日期范围再试</div></td></tr>`}</tbody></table>
      <div class="tiny" style="margin-top:10px">日志由服务端在每次操作时自动写入，页面上只能查看和导出，不能修改或删除；建议定期导出存档。</div>
    </div>`, 'logs', '系统日志');
    v.querySelector('#fLog').onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const patch = {};
        for (const k of ['kw', 'user_id', 'action', 'from', 'to'])
            patch[k] = String(fd.get(k) || '').trim();
        location.hash = logHash(q, { ...patch, page: 1 });
    };
    v.querySelector('#btnExport').onclick = async () => {
        const own = new URLSearchParams(qs.toString());
        own.delete('page');
        own.delete('size');
        try {
            const res = await fetch('/api/logs/export?' + own.toString(), {
                headers: state.token ? { Authorization: 'Bearer ' + state.token } : {},
            });
            if (!res.ok)
                throw new Error('导出失败 ' + res.status);
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `系统日志-${new Date().toISOString().slice(0, 10)}.csv`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 5000);
            toast(`已导出 ${data.total} 条日志`);
        }
        catch (err) {
            toast(err.message, true);
        }
    };
}
export { pageLogs };
