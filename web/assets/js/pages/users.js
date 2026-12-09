/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 用户管理 */
import { state, api, esc, roleLabel, toast, modal, confirmBox, seq, rerender } from '../core.js';
import { pageHead, dataTable, card } from '../ui.js';
import { view } from '../shell.js';
/* ---------------- 用户 ---------------- */
async function pageUsers(q, my) {
    if (state.user.role !== 'admin') {
        location.hash = '#/dashboard';
        return;
    }
    const [list, guests] = await Promise.all([api('/users'), api('/guests')]);
    if (my !== seq)
        return;
    const rows = list.map((u) => `<tr>
      <td><b>${esc(u.name)}</b><div class="tiny">${esc(u.username)}</div></td>
      <td>${esc(roleLabel(u.role))}</td><td class="mono">${esc(u.phone || '—')}</td>
      <td><span class="badge ${u.active ? 'accepted' : 'closed'}">${u.active ? '启用' : '停用'}</span></td>
      <td class="tiny">${esc(u.created_at.slice(0, 10))}</td>
      <td class="nowrap"><a href="#" data-edit="${u.id}">编辑</a>
        <a href="#/dashboard?owner=${u.id}">查看工作台</a>
        ${u.active ? `<a href="#" data-del="${u.id}" style="color:#c0392b">停用</a>` : ''}</td></tr>`).join('');
    const guestRows = guests.map((g) => {
        const total = g.doc_count + g.customer_count + g.product_count + g.file_count;
        return `<tr>
      <td><b>${esc(g.display_name)}</b><div class="tiny mono">#${g.id}</div></td>
      <td class="tiny">${g.active ? '<span class="badge accepted">活跃</span>' : '<span class="badge closed">停用</span>'}</td>
      <td class="right">${g.doc_count}</td>
      <td class="right">${g.customer_count}</td>
      <td class="right">${g.product_count}</td>
      <td class="right">${g.file_count}</td>
      <td class="tiny nowrap">${esc((g.last_active || g.created_at || '').slice(0, 16).replace('T', ' '))}</td>
      <td class="nowrap">${total ? `<a href="#/dashboard?owner=${g.id}">查看工作台</a> ` : ''}<a href="#" data-move="${g.id}">转移数据</a></td>
    </tr>`;
    }).join('');
    const v = view(pageHead({
        title: '用户管理',
        desc: '用户名支持中文，登录免密码；每个人只看自己的工作台，管理员可查看任意成员',
        actions: '<button class="btn primary" id="btnAddUser">+ 新增用户</button>',
    }) + card('', dataTable({
        head: '<th>姓名 / 用户名</th><th>角色</th><th>电话</th><th>状态</th><th>创建</th><th></th>',
        rows, colspan: 6,
    })) + `
    <div class="card" style="margin-top:14px">
      <div class="card-sub" style="padding:14px 16px 0"><b>临时游客（${guests.length}）</b><div class="tiny" style="margin-top:4px">免登录身份不进账号列表；这里按最近活动排序，可看到每个游客的 ID 和数据量。游客注册或登录后，数据会自动并入账号。</div></div>
      <table class="tb"><thead><tr><th>游客 ID</th><th>状态</th><th class="right">单据</th><th class="right">客户</th><th class="right">货品</th><th class="right">文件</th><th>最近活动</th><th></th></tr></thead>
        <tbody>${guestRows || `<tr><td colspan="8"><div class="empty">还没有游客使用过系统</div></td></tr>`}</tbody></table>
    </div>`, 'users', '用户管理');
    v.querySelector('#btnAddUser').onclick = () => userForm();
    v.querySelectorAll('[data-move]').forEach((a) => a.onclick = (e) => {
        e.preventDefault();
        transferForm(guests.find((g) => String(g.id) === a.dataset.move), list);
    });
    v.querySelectorAll('[data-edit]').forEach((a) => a.onclick = (e) => { e.preventDefault(); userForm(list.find((x) => String(x.id) === a.dataset.edit)); });
    v.querySelectorAll('[data-del]').forEach((a) => a.onclick = async (e) => {
        e.preventDefault();
        if (!await confirmBox('停用该账号？停用后不能登录，数据保留。'))
            return;
        try {
            await api('/users/' + a.dataset.del, { method: 'DELETE' });
            toast('已停用');
            rerender();
        }
        catch (err) {
            toast(err.message, true);
        }
    });
}
function transferForm(g, users) {
    const options = users.filter((u) => u.active).map((u) => `<option value="${u.id}">${esc(u.name)}（${esc(u.username)}）· ${esc(roleLabel(u.role))}</option>`).join('');
    const m = modal({
        title: '转移游客数据',
        body: `<div class="tiny" style="line-height:1.8;margin-bottom:10px">
        把 <b>${esc(g.display_name)}</b>（#${g.id}）名下的
        单据 ${g.doc_count} 张、客户 ${g.customer_count} 个、货品 ${g.product_count} 条、文件 ${g.file_count} 个，全部转移给下面这个账号。
        <br>${g.doc_count + g.customer_count + g.product_count + g.file_count === 0
            ? '这个游客名下没有数据，确认后只删除这个游客身份。'
            : '同名客户和同款货品会自动合并；转移完成后这个游客身份被删除，游客本人下次访问就是一个全新的空游客。'}</div>
      ${options
            ? `<div class="field"><label>接收数据的账号 *</label><select class="input" id="tfUser">${options}</select></div>`
            : '<div class="empty">还没有可接收数据的账号</div>'}`,
        footer: `<button class="btn" data-close>取消</button>${options ? '<button class="btn primary" id="tfSave">确认转移</button>' : ''}`,
    });
    if (!options)
        return;
    m.root.querySelector('#tfSave').onclick = async () => {
        const userId = Number(m.root.querySelector('#tfUser').value);
        const target = users.find((u) => Number(u.id) === userId);
        if (!await confirmBox(`确认把「${g.display_name}」的全部数据转移给「${target.name}」？转移后游客身份会被删除。`))
            return;
        try {
            const r = await api(`/guests/${g.id}/transfer`, { method: 'POST', body: { user_id: userId } });
            const mm = r.merged || {};
            state.owners = await api('/owners');
            m.close();
            toast(`已转移：单据 ${mm.documents || 0}、客户 ${mm.customers || 0}、货品 ${mm.products || 0}、文件 ${mm.files || 0}`);
            rerender();
        }
        catch (e) {
            toast(e.message, true);
        }
    };
}
function userForm(u = null) {
    const roleOpts = state.meta.roles.filter((r) => r.key !== 'guest').map((r) => `<option value="${r.key}" ${u && u.role === r.key ? 'selected' : ''}>${r.label}</option>`).join('');
    const needPwd = ((state.meta && state.meta.brand) || state.brand || {}).auth_mode === 'password';
    const m = modal({
        title: u ? '编辑用户' : '新增用户',
        body: `<div class="grid2">
      <div class="field"><label>用户名 ${u ? '（不可改）' : '*'}</label><input class="input" id="ufUser" value="${esc(u && u.username || '')}" ${u ? 'disabled' : ''} placeholder="支持中文，2–24 位"></div>
      <div class="field"><label>姓名</label><input class="input" id="ufName" value="${esc(u && u.name || '')}"></div>
      <div class="field"><label>角色</label><select class="input" id="ufRole">${roleOpts}</select></div>
      <div class="field"><label>电话</label><input class="input" id="ufPhone" value="${esc(u && u.phone || '')}"></div>
      ${needPwd ? `<div class="field" style="grid-column:1/-1"><label>${u ? '重置密码（留空则不修改）' : '登录密码 *'}</label>
        <input class="input" id="ufPwd" type="password" maxlength="64" autocomplete="new-password" placeholder="至少 4 位"></div>` : ''}
      <div class="field" style="grid-column:1/-1"><div class="tiny" style="color:#6b7688">${needPwd
            ? '当前是需要密码登录：新用户必须设密码，用户自己可以在个人中心改密码；忘记密码就由管理员在这里重置。'
            : '当前是免密码登录，凭用户名识别身份。用户名可用中文、字母、数字、下划线、点或短横。'}</div></div>
      ${u ? `<div class="field"><label>状态</label><select class="input" id="ufActive"><option value="1" ${u.active ? 'selected' : ''}>启用</option><option value="0" ${!u.active ? 'selected' : ''}>停用</option></select></div>` : ''}
    </div>`,
        footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="ufSave">保存</button>',
    });
    m.root.querySelector('#ufSave').onclick = async () => {
        const body = {
            username: m.root.querySelector('#ufUser').value, name: m.root.querySelector('#ufName').value,
            role: m.root.querySelector('#ufRole').value, phone: m.root.querySelector('#ufPhone').value,
        };
        const pwdEl = m.root.querySelector('#ufPwd');
        if (pwdEl)
            body.password = pwdEl.value;
        if (u && m.root.querySelector('#ufActive'))
            body.active = Number(m.root.querySelector('#ufActive').value);
        try {
            if (u)
                await api('/users/' + u.id, { method: 'PUT', body });
            else
                await api('/users', { method: 'POST', body });
            state.owners = await api('/owners');
            m.close();
            toast('已保存');
            rerender();
        }
        catch (e) {
            toast(e.message, true);
        }
    };
}
export { pageUsers };
