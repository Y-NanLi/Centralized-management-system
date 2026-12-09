/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 集中管理系统 · 公共 UI 组件
 * 这里只放「每个页面都要写一遍」的结构：页面头、数据表、空态、工具条、徽标、统计卡、表单行。
 * 输出 HTML 与原有手写代码逐字一致，所以样式表不用改；要统一调整，改这一处就够。
 * toast / 弹窗也从这里转出去，页面统一 import 本文件即可。
 */
import { esc, toast, modal, confirmBox } from './core.js';
export { esc, toast, modal, confirmBox };
/* 页面头：<div class="page-head"><div><h2>标题</h2><div class="desc">说明</div></div> + 右侧操作
 * actions 传按钮 HTML（自动包 .actions）；想完全自定义右侧（例如一段提示小字），传 raw=true。 */
export function pageHead({ title = '', desc = '', actions = '', raw = false } = {}) {
    const left = `<div><h2>${title}</h2>${desc ? `<div class="desc">${desc}</div>` : ''}</div>`;
    let right = '';
    if (actions)
        right = raw ? actions : `<div class="actions">${actions}</div>`;
    return `<div class="page-head">${left}${right}</div>`;
}
/* 表格空态行：<tr><td colspan=n><div class="empty"><b>标题</b>说明</div></td></tr> */
export function emptyRow({ colspan = 1, title = '', desc = '', style = '' } = {}) {
    const inner = `<div class="empty"${style ? ` style="${style}"` : ''}>${title ? `<b>${title}</b>` : ''}${desc || ''}</div>`;
    return `<tr><td colspan="${colspan}">${inner}</td></tr>`;
}
/* 数据表：head 可以是 th 串（`<th>..</th>`）或数组；rows 为空时自动用 empty 渲染空态。
 * colspan 不传时按 head 数组长度或 th 数量推断；colgroup 传 `<col ...>` 串。 */
export function dataTable({ head = '', rows = '', empty = null, colspan = 0, colgroup = '', cls = 'tb', style = '', tableAttrs = '' } = {}) {
    const headHtml = Array.isArray(head) ? head.map((h) => `<th>${h}</th>`).join('') : head;
    let n = colspan;
    if (!n) {
        if (Array.isArray(head))
            n = head.length;
        else
            n = (String(headHtml).match(/<th/g) || []).length || 1;
    }
    const body = rows || emptyRow({ colspan: n, ...(empty || {}) });
    const cg = colgroup ? (String(colgroup).startsWith('<colgroup') ? colgroup : `<colgroup>${colgroup}</colgroup>`) : '';
    return `<table class="${cls}"${style ? ` style="${style}"` : ''}${tableAttrs ? ' ' + tableAttrs : ''}>` +
        cg +
        `<thead><tr>${headHtml}</tr></thead><tbody>${body}</tbody></table>`;
}
/* 工具条：<div class="toolbar">…</div>，inner 原样插入 */
export function toolbar(inner, { style = '' } = {}) {
    return `<div class="toolbar"${style ? ` style="${style}"` : ''}>${inner}</div>`;
}
/* 徽标：状态 / 类型 */
export function badge(cls, text) { return `<span class="badge ${esc(cls)}">${esc(text)}</span>`; }
export function typeTag(type, text) { return `<span class="type-tag ${esc(type)}">${esc(text)}</span>`; }
/* 统计卡（配合 .stat-grid 使用） */
export function statCard(k, v, { bar = true } = {}) {
    return `<div class="stat"><div class="k">${k}</div><div class="v">${v}</div>${bar ? '<div class="bar"></div>' : ''}</div>`;
}
export function statGrid(cards, { cols = 4 } = {}) {
    return `<div class="stat-grid" style="grid-template-columns:repeat(${cols},1fr)">${Array.isArray(cards) ? cards.join('') : cards}</div>`;
}
/* 表单行：<div class="field"><label>..</label>输入框</div>；full=true 时独占一行（grid2 里用） */
export function field(label, input, { full = false, style = '' } = {}) {
    const st = [full ? 'grid-column:1/-1' : '', style].filter(Boolean).join(';');
    return `<div class="field"${st ? ` style="${st}"` : ''}><label>${label}</label>${input}</div>`;
}
/* 卡片：标题 + 副标题 + 内容 */
export function card(title, inner, { sub = '', style = '', id = '' } = {}) {
    return `<div class="card"${id ? ` id="${id}"` : ''}${style ? ` style="${style}"` : ''}>` +
        `${title ? `<h3>${title}${sub ? ` <span class="tiny">${sub}</span>` : ''}</h3>` : ''}${inner}</div>`;
}
