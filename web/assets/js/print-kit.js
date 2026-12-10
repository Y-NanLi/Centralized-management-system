/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 集中管理系统 · 单据打印工具（报价单 / 销售合同 / 送货单三个模板共用）
 *
 * 经典脚本，不是 ES module：模板里用 <script src="/assets/js/print-kit.js"></script> 引入，
 * 通过 window.PrintKit 调用。三个模板跑在系统的 iframe 里，打印这块的坑完全一样
 * （文件名怎么拼、打印时怎么改最外层标题、纸内边距上下怎么对调），收在这里改一处就够。
 */
(function () {
    'use strict';
    const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
    }
    /* 另存 PDF / 导出文件时的默认名：去掉 Windows 文件名非法字符，空白收成一个空格，最多 100 字 */
    function fileName(raw, fallback) {
        const safe = String(raw == null ? '' : raw).replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, ' ').trim().slice(0, 100);
        return safe || fallback || '单据';
    }
    /* 客户简称表：外壳打开编辑器时写进 localStorage（客户名 → 简称），
       导出 PDF / Word / Excel 的文件名优先用「简称-单据号」 */
    const SHORT_KEY = '__central_cust_short_v1';
    function shortMap() {
        try {
            return JSON.parse(localStorage.getItem(SHORT_KEY) || '{}') || {};
        }
        catch (e) {
            return {};
        }
    }
    function shortOf(name) {
        const n = String(name == null ? '' : name).trim();
        if (!n)
            return '';
        return String(shortMap()[n] || '').trim();
    }
    /* 单据文件名：客户有简称就用简称，没有就用客户全称，后面接单据类型和单据号。
       例：鹿明机器人报价单YZL-20261210001 / 鹿明机器人科技(深圳)有限公司报价单YZL-20261210001 */
    function docName(customer, typeLabel, no) {
        const name = String(customer == null ? '' : customer).trim();
        const noStr = String(no == null ? '' : no).trim();
        const head = shortOf(name) || name;
        return fileName(head + (typeLabel || '') + noStr, typeLabel);
    }
    /* 纸内上下内边距：总高不变，只把「上下偏移」从上边距挪到下边距（limit 是允许的最大偏移） */
    function padOffset(base, ofs, limit) {
        const v = Math.min(limit, Math.max(-limit, Number(ofs) || 0));
        return { top: base + v, bot: base - v };
    }
    /* 把页面上那张 .doc 拷进 #printRoot：打印时只认 #printRoot，页面本身隐藏 */
    function frameDoc(src, opts) {
        const o = opts || {};
        const pad = o.pad;
        const padCss = pad ? ';padding-top:' + pad.top + 'mm;padding-bottom:' + pad.bot + 'mm' : '';
        return '<div class="doc"' + (o.attrs || '') + ' style="' + esc(src.getAttribute('style') || '') + padCss + '">' + src.innerHTML + '</div>';
    }
    /* 调起打印：先把「客户+单据类型+编号」临时当页面标题（打印面板里的默认文件名就是它），
     * 打完（或取消）立刻恢复。模板在 iframe 里跑，window.print() 打的是最外层文档，
     * Chrome 取的文件名也来自最外层 title，所以顶层标题要一起换。 */
    function printWithTitle(name, opts) {
        const o = opts || {};
        const docs = [document];
        try {
            if (window.top && window.top.document && window.top.document !== document)
                docs.push(window.top.document);
        }
        catch (e) { /* 跨域就拿不到，只能改自己这份 */ }
        const olds = docs.map((d) => { try {
            return d.title;
        }
        catch (e) {
            return '';
        } });
        let timer = null;
        const restore = () => {
            docs.forEach((d, i) => { try {
                d.title = olds[i];
            }
            catch (e) { /* 忽略 */ } });
            window.removeEventListener('afterprint', restore);
            if (timer) {
                clearTimeout(timer);
                timer = null;
            }
        };
        timer = setTimeout(restore, 120000);
        window.addEventListener('afterprint', restore);
        if (name)
            docs.forEach((d) => { try {
                d.title = name;
            }
            catch (e) { /* 忽略 */ } });
        const fire = () => {
            try {
                window.print();
            }
            catch (e) {
                restore();
                if (o.onFail)
                    o.onFail();
            }
        };
        if (o.delay)
            setTimeout(fire, o.delay);
        else
            fire();
        return restore;
    }
    window.PrintKit = { esc, fileName, shortOf, docName, padOffset, frameDoc, printWithTitle };
})();
