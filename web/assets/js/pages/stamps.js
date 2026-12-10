/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 电子章库：全系统共用，多张章，盖章时自行选择 */
import { state, api, esc, fileUrl, toast, modal, confirmBox, seq, rerender } from '../core.js';
import { pageHead } from '../ui.js';
import { view } from '../shell.js';
import { previewFile } from '../preview.js';
const canManage = (s) => state.user.role === 'admin' || Number(s.owner_id) === Number(state.user.id);
const canUseDoc = (d) => state.user.role === 'admin' || Number(d.owner_id) === Number(state.user.id);
/** 文件大小，KB / MB */
const sizeText = (n) => (Number(n) >= 1048576 ? `${(Number(n) / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(Number(n) / 1024))} KB`);
async function readImage(file) {
    const url = URL.createObjectURL(file);
    try {
        return await new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('图片读不出来，换一张 PNG / JPG 试试'));
            img.src = url;
        });
    }
    finally {
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
}
/** 去白底、裁掉透明边、补成正方形、长边压到 1200px，统一输出透明 PNG */
async function prepareStamp(file) {
    if (!/^image\//.test(file.type || '') && !/\.(png|jpg|jpeg|webp|gif|bmp)$/i.test(file.name || '')) {
        throw new Error('只能上传图片文件');
    }
    const img = await readImage(file);
    const maxSide = 800;
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight || 1));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));
    const src = document.createElement('canvas');
    src.width = w;
    src.height = h;
    const ctx = src.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h);
    const px = data.data;
    let minX = w, minY = h, maxX = -1, maxY = -1;
    for (let y = 0; y < h; y += 1) {
        for (let x = 0; x < w; x += 1) {
            const i = (y * w + x) * 4;
            const a = px[i + 3];
            if (a === 0)
                continue;
            const min = Math.min(px[i], px[i + 1], px[i + 2]);
            if (min > 235) {
                px[i + 3] = 0;
                continue;
            }
            if (min > 200)
                px[i + 3] = Math.round(a * (235 - min) / 35);
            if (px[i + 3] > 10) {
                if (x < minX)
                    minX = x;
                if (y < minY)
                    minY = y;
                if (x > maxX)
                    maxX = x;
                if (y > maxY)
                    maxY = y;
            }
        }
    }
    if (maxX < 0)
        throw new Error('图里没有可识别的章，换一张对比更清楚的图片');
    ctx.putImageData(data, 0, 0);
    const bw = maxX - minX + 1;
    const bh = maxY - minY + 1;
    const side = Math.max(bw, bh);
    const pad = Math.round(side * 0.08);
    const outSide = Math.min(maxSide, side + pad * 2);
    const out = document.createElement('canvas');
    out.width = outSide;
    out.height = outSide;
    const octx = out.getContext('2d');
    const dx = Math.round((outSide - bw) / 2);
    const dy = Math.round((outSide - bh) / 2);
    octx.drawImage(src, minX, minY, bw, bh, dx, dy, bw, bh);
    const blob = await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
    if (!blob)
        throw new Error('章图处理失败，换一张试试');
    const base = String(file.name || '电子章').replace(/\.[^.]+$/, '');
    return new File([blob], `${base}.png`, { type: 'image/png' });
}
/* 章图裁剪：拖四个角改范围、框内拖动整体移动，确认后替换这张章图（旧图留在文件库） */
function cropForm(st) {
    const m = modal({
        title: '裁剪章图 · ' + st.name,
        body: `<div class="crop-stage" id="cropStage">
        <img id="cropImg" alt="">
        <div class="crop-box" id="cropBox">
          <i class="ch nw"></i><i class="ch ne"></i><i class="ch sw"></i><i class="ch se"></i>
        </div>
      </div>
      <div class="crop-tools">
        <label class="tiny" style="display:flex;align-items:center;gap:5px"><input type="checkbox" id="cropSquare" checked> 锁定正方形</label>
        <button class="btn sm" id="cropAuto" type="button">自动裁到章边</button>
        <span class="spacer"></span>
        <span class="tiny" id="cropSize"></span>
      </div>
      <div class="tiny" style="color:#6b7688;margin-top:6px">拖四个角改范围，框内按住可整体移动。保存后替换这张章图，旧图还在文件库里，历史单据不受影响。</div>`,
        footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="cropOk">应用裁剪</button>',
        wide: true,
    });
    const $ = (s) => m.root.querySelector(s);
    const stage = $('#cropStage');
    const img = $('#cropImg');
    const boxEl = $('#cropBox');
    let nat = { w: 0, h: 0 };
    let disp = { w: 0, h: 0, scale: 1 };
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const MIN = 24;
    /* 显示像素 → 原图像素：大图在弹窗里是缩小显示的，必须按 原图/显示 的比例放大回去 */
    const kx = () => (disp.w > 0 ? nat.w / disp.w : 1);
    const ky = () => (disp.h > 0 ? nat.h / disp.h : 1);
    const paint = () => {
        boxEl.style.left = box.x + 'px';
        boxEl.style.top = box.y + 'px';
        boxEl.style.width = box.w + 'px';
        boxEl.style.height = box.h + 'px';
        $('#cropSize').textContent = `${Math.round(box.w * kx())} × ${Math.round(box.h * ky())} 像素`;
    };
    const clampBox = () => {
        box.w = Math.min(disp.w, Math.max(MIN, box.w));
        box.h = Math.min(disp.h, Math.max(MIN, box.h));
        box.x = Math.min(disp.w - box.w, Math.max(0, box.x));
        box.y = Math.min(disp.h - box.h, Math.max(0, box.y));
    };
    img.onload = () => {
        nat = { w: img.naturalWidth, h: img.naturalHeight };
        const maxW = Math.min(560, Math.max(240, window.innerWidth - 260));
        const maxH = Math.max(260, window.innerHeight * 0.5);
        const fit = Math.min(maxW / nat.w, maxH / nat.h, 1);
        disp = { w: Math.round(nat.w * fit), h: Math.round(nat.h * fit), scale: fit };
        stage.style.width = disp.w + 'px';
        stage.style.height = disp.h + 'px';
        /* 以 stage 的内容区为准（扣掉 1px 边框），否则预览被裁掉 2px，裁剪框和原图对不齐 */
        disp.w = stage.clientWidth || disp.w;
        disp.h = stage.clientHeight || disp.h;
        img.style.width = disp.w + 'px';
        img.style.height = disp.h + 'px';
        box = { x: 0, y: 0, w: disp.w, h: disp.h };
        paint();
    };
    img.src = fileUrl(st.file_id);
    /* 拖动：整体移动 or 拉角 */
    let act = null;
    const onDown = (e, kind) => {
        e.preventDefault();
        e.stopPropagation();
        const r = stage.getBoundingClientRect();
        act = { kind, px: e.clientX, py: e.clientY, box: { ...box }, r };
        boxEl.setPointerCapture?.(e.pointerId);
        boxEl.classList.add('dragging');
    };
    boxEl.addEventListener('pointerdown', (e) => {
        if (e.target.classList.contains('ch'))
            return;
        onDown(e, 'move');
    });
    boxEl.querySelectorAll('.ch').forEach((h) => {
        h.addEventListener('pointerdown', (e) => onDown(e, h.classList.contains('nw') ? 'nw' : h.classList.contains('ne') ? 'ne' : h.classList.contains('sw') ? 'sw' : 'se'));
    });
    boxEl.addEventListener('pointermove', (e) => {
        if (!act)
            return;
        const dx = e.clientX - act.px;
        const dy = e.clientY - act.py;
        const b = act.box;
        if (act.kind === 'move') {
            box.x = b.x + dx;
            box.y = b.y + dy;
            clampBox();
            paint();
            return;
        }
        const square = $('#cropSquare').checked;
        let x1 = b.x, y1 = b.y, x2 = b.x + b.w, y2 = b.y + b.h;
        const left = act.kind === 'nw' || act.kind === 'sw';
        const top = act.kind === 'nw' || act.kind === 'ne';
        if (left)
            x1 = Math.min(b.x + b.w - MIN, Math.max(0, b.x + dx));
        else
            x2 = Math.max(b.x + MIN, Math.min(disp.w, b.x + b.w + dx));
        if (top)
            y1 = Math.min(b.y + b.h - MIN, Math.max(0, b.y + dy));
        else
            y2 = Math.max(b.y + MIN, Math.min(disp.h, b.y + b.h + dy));
        let w = x2 - x1;
        let h = y2 - y1;
        if (square) {
            /* 以拖动的角为锚点，另一边固定，边长取两边能容纳的最大值，保证不出界也不会变成长方形 */
            const limitX = left ? x2 : disp.w - x1;
            const limitY = top ? y2 : disp.h - y1;
            let side = Math.min(Math.max(w, h), limitX, limitY);
            side = Math.max(side, MIN);
            w = side;
            h = side;
            if (left)
                x1 = x2 - w;
            else
                x2 = x1 + w;
            if (top)
                y1 = y2 - h;
            else
                y2 = y1 + h;
        }
        box = { x: x1, y: y1, w: x2 - x1, h: y2 - y1 };
        clampBox();
        paint();
    });
    const onUp = () => { act = null; boxEl.classList.remove('dragging'); };
    boxEl.addEventListener('pointerup', onUp);
    boxEl.addEventListener('pointercancel', onUp);
    /* 自动裁到有内容的边界（去掉多余空白） */
    $('#cropAuto').onclick = () => {
        try {
            const cap = 900;
            const sc = Math.min(1, cap / Math.max(nat.w, nat.h));
            const w = Math.max(1, Math.round(nat.w * sc));
            const h = Math.max(1, Math.round(nat.h * sc));
            const cv = document.createElement('canvas');
            cv.width = w;
            cv.height = h;
            const cx = cv.getContext('2d');
            cx.drawImage(img, 0, 0, w, h);
            const px = cx.getImageData(0, 0, w, h).data;
            let minX = w, minY = h, maxX = -1, maxY = -1;
            for (let y = 0; y < h; y += 1) {
                for (let x = 0; x < w; x += 1) {
                    const i = (y * w + x) * 4;
                    if (px[i + 3] > 12) {
                        if (x < minX)
                            minX = x;
                        if (y < minY)
                            minY = y;
                        if (x > maxX)
                            maxX = x;
                        if (y > maxY)
                            maxY = y;
                    }
                }
            }
            if (maxX < 0) {
                toast('图里没找到有内容的区域', true);
                return;
            }
            const padX = (maxX - minX + 1) * 0.03;
            const padY = (maxY - minY + 1) * 0.03;
            box = {
                x: (minX - padX) * (disp.w / w),
                y: (minY - padY) * (disp.h / h),
                w: (maxX - minX + 1 + padX * 2) * (disp.w / w),
                h: (maxY - minY + 1 + padY * 2) * (disp.h / h),
            };
            clampBox();
            paint();
        }
        catch (e) {
            toast(e.message, true);
        }
    };
    $('#cropOk').onclick = async () => {
        const btn = $('#cropOk');
        btn.disabled = true;
        btn.textContent = '处理中…';
        try {
            const sx = Math.max(0, Math.min(nat.w - 1, Math.round(box.x * kx())));
            const sy = Math.max(0, Math.min(nat.h - 1, Math.round(box.y * ky())));
            const sw = Math.max(1, Math.min(nat.w - sx, Math.round(box.w * kx())));
            const sh = Math.max(1, Math.min(nat.h - sy, Math.round(box.h * ky())));
            const out = document.createElement('canvas');
            out.width = sw;
            out.height = sh;
            const octx = out.getContext('2d');
            octx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
            const blob = await new Promise((res) => out.toBlob(res, 'image/png'));
            if (!blob)
                throw new Error('裁剪失败，换张图试试');
            const fd = new FormData();
            fd.append('cropped', '1');
            fd.append('file', new File([blob], `${st.name}.png`, { type: 'image/png' }));
            await api(`/stamps/${st.id}/image`, { method: 'POST', body: fd });
            m.close();
            toast('已裁剪并替换章图，章名已标记「已裁剪」');
            /* 裁剪弹窗是老的经典页逻辑，通知 Svelte 页面重新拉一次章库，章名立刻变成「…（已裁剪）」 */
            window.dispatchEvent(new CustomEvent('crm:stamps-changed'));
            rerender();
        }
        catch (e) {
            btn.disabled = false;
            btn.textContent = '应用裁剪';
            toast(e.message, true);
        }
    };
}
async function uploadStamps(files) {
    const prepared = [];
    const errors = [];
    for (const file of files) {
        try {
            prepared.push(await prepareStamp(file));
        }
        catch (e) {
            errors.push(`${file.name}：${e.message}`);
        }
    }
    if (!prepared.length)
        throw new Error(errors.join('；') || '没有可上传的电子章');
    const fd = new FormData();
    prepared.forEach((f) => fd.append('file', f));
    await api('/stamps', { method: 'POST', body: fd });
    if (errors.length)
        toast(`已上传 ${prepared.length} 张；${errors.join('；')}`, true);
    else
        toast(`已上传 ${prepared.length} 张电子章`);
}
async function pageStamps(q, my) {
    const [list, docs] = await Promise.all([api('/stamps'), api('/stampdocs')]);
    if (my !== seq)
        return;
    state.stamps = list;
    /* 上传人只有管理员需要看，普通账号只看自己的合同，没必要占一列 */
    const seeOwner = state.user.role === 'admin';
    const cards = list.map((s) => `<div class="stamp-card">
      <div class="stamp-thumb" data-pv-stamp="${s.id}" title="点击预览章图"><img src="${fileUrl(s.file_id)}" alt="${esc(s.name)}" loading="lazy"></div>
      <div class="stamp-meta"><b title="${esc(s.name)}">${esc(s.name)}</b>
        <span>${seeOwner ? `上传人：${esc(s.owner_name || s.owner_username || '—')} · ` : ''}${esc(String(s.created_at || '').slice(0, 10))}</span></div>
      ${canManage(s) ? `<div class="stamp-acts">
        <button class="btn sm" data-rename="${s.id}">重命名</button>
        <button class="btn sm" data-crop="${s.id}">裁剪</button>
        <button class="btn sm" data-image="${s.id}">换图</button>
        <button class="btn sm danger" data-del="${s.id}">删除</button>
      </div>` : '<div class="tiny" style="margin-top:8px">仅上传人和管理员可修改 / 删除</div>'}
    </div>`).join('');
    const docRows = docs.map((d) => {
        const done = !!d.result_file_id;
        return `<tr>
      <td><b>${esc(d.title)}</b><div class="tiny">${esc(d.file_name)} · ${sizeText(d.file_size)}</div></td>
      <td class="tiny">${d.pages || '—'} 页</td>
      ${seeOwner ? `<td class="tiny">${esc(d.owner_name || d.owner_username || '—')}</td>` : ''}
      <td class="tiny">${done
            ? `<span class="badge accepted">已盖章</span><div class="tiny" style="margin-top:4px">${esc(d.stamp_name || '')} · ${esc((d.mode === 'seam' ? '骑缝章' : '单章'))} · ${esc(String(d.stamped_at || '').slice(0, 16).replace('T', ' '))}</div>`
            : '<span class="badge closed">待盖章</span>'}</td>
      <td class="nowrap">${canUseDoc(d) ? `
        <a href="#" data-pv-doc="${d.id}">预览</a>
        <a href="#" data-stamp="${d.id}" data-mode="single" style="margin-left:8px">盖章</a>
        <a href="#" data-stamp="${d.id}" data-mode="seam" style="margin-left:8px">盖骑缝章</a>
        <a href="#" data-rename-doc="${d.id}" style="margin-left:8px">重命名</a>
        <a href="/api/stampdocs/${d.id}/download?token=${encodeURIComponent(state.token || '')}" style="margin-left:8px">下载</a>
        <a href="#" data-del-doc="${d.id}" style="color:#c0392b;margin-left:8px">删除</a>`
            : `<a href="#" data-pv-doc="${d.id}">预览</a>
        <a href="/api/stampdocs/${d.id}/download?token=${encodeURIComponent(state.token || '')}" style="margin-left:8px">下载</a>`}</td>
    </tr>`;
    }).join('');
    const v = view(pageHead({
        title: '文件盖章',
        desc: '电子章全系统共用；客户发来的合同在这里上传后，选一枚章盖单章或骑缝章，盖完可直接下载',
        actions: '<button class="btn primary" id="btnUploadStamp">+ 上传电子章（可多选）</button>',
    }) + `
    <div class="card">
      <div class="toolbar stamp-lib-head" id="stampLibHead" title="点这里展开或收起章库">
        <span class="stamp-lib-caret" id="stampLibCaret">▾</span>
        <span>电子章库 · 共 <b>${list.length}</b> 枚</span>
        <div class="spacer"></div>
        <span class="tiny">上传时会自动去白底、裁掉空白边，统一成透明 PNG</span>
        <span class="stamp-lib-toggle" id="stampLibToggle">收起</span>
      </div>
      <div id="stampLibBody" style="padding:0 16px 16px">
        ${cards ? `<div class="stamp-grid">${cards}</div>` : '<div class="empty"><b>还没有共享电子章</b>点右上角上传，报价单和合同盖章时就能选择</div>'}
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <div class="card-sub" style="padding:14px 16px 0"><b>合同盖章（${docs.length}）</b>
        <div class="tiny" style="margin-top:4px">上传客户发来的合同 PDF → 选章 → 盖单章或骑缝章；文件保存在上传人自己的文件库里，可重命名、可下载。只支持 PDF，Word 请先另存为 PDF。</div></div>
      <div class="toolbar" style="padding:10px 16px"><button class="btn primary" id="btnUploadPdf">+ 上传待盖章 PDF</button></div>
      <table class="tb"><thead><tr><th>文件</th><th>页数</th>${seeOwner ? '<th>上传人</th>' : ''}<th>状态</th><th>操作</th></tr></thead>
        <tbody>${docRows || `<tr><td colspan="${seeOwner ? 5 : 4}"><div class="empty"><b>还没有上传合同</b>点上面「上传待盖章 PDF」，上传后就能盖单章或骑缝章</div></td></tr>`}</tbody></table>
    </div>`, 'stamps', '文件盖章');
    /* 章库折叠：记住上次是展开还是收起 */
    {
        const KEY = 'cms.stampLibOpen';
        const head = v.querySelector('#stampLibHead');
        const body = v.querySelector('#stampLibBody');
        const caret = v.querySelector('#stampLibCaret');
        const tip = v.querySelector('#stampLibToggle');
        let open = localStorage.getItem(KEY) === '1';
        const paintLib = () => {
            body.style.display = open ? '' : 'none';
            caret.style.transform = open ? '' : 'rotate(-90deg)';
            tip.textContent = open ? '收起' : '展开';
            localStorage.setItem(KEY, open ? '1' : '0');
        };
        head.onclick = () => { open = !open; paintLib(); };
        paintLib();
    }
    /* 章图预览：点缩略图放大看细节 */
    v.querySelectorAll('[data-pv-stamp]').forEach((el) => {
        el.onclick = () => {
            const s = list.find((x) => String(x.id) === el.dataset.pvStamp);
            if (s)
                previewFile({ id: s.file_id, name: s.name || '电子章', mime: 'image/png' });
        };
    });
    /* 合同预览：待盖章看原件，已盖章看盖完的那份 */
    const docById = new Map(docs.map((d) => [String(d.id), d]));
    v.querySelectorAll('[data-pv-doc]').forEach((a) => {
        a.onclick = (e) => {
            e.preventDefault();
            const d = docById.get(a.dataset.pvDoc);
            if (!d)
                return;
            const done = !!d.result_file_id;
            previewFile({
                id: done ? d.result_file_id : d.file_id,
                name: (done ? (d.result_file_name || d.file_name) : d.file_name) || d.title || '合同.pdf',
                mime: 'application/pdf',
                size: done ? d.result_size : d.file_size,
                created_at: d.created_at,
            });
        };
    });
    const input = document.createElement('input');
    input.type = 'file';
    input.multiple = true;
    input.accept = 'image/png,image/jpeg,image/webp';
    input.hidden = true;
    document.body.appendChild(input);
    v.querySelector('#btnUploadStamp').onclick = () => input.click();
    input.onchange = async () => {
        if (!input.files.length)
            return;
        try {
            await uploadStamps([...input.files]);
            state.stamps = await api('/stamps');
            localStorage.setItem('cms.stampLibOpen', '1'); /* 刚上传完自动展开，好看到新章 */
            rerender();
        }
        catch (e) {
            toast(e.message, true);
        }
        input.remove();
    };
    v.querySelectorAll('[data-rename]').forEach((b) => b.onclick = () => {
        const s = list.find((x) => Number(x.id) === Number(b.dataset.rename));
        if (!s)
            return;
        const m = modal({
            title: '重命名电子章',
            body: `<div class="field" style="margin:0"><label>名称</label><input class="input" id="stampName" maxlength="40" value="${esc(s.name)}"></div>`,
            footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="stampRenameOk">保存</button>',
        });
        const ok = async () => {
            const name = m.root.querySelector('#stampName').value.trim();
            if (!name) {
                toast('名称不能为空', true);
                return;
            }
            try {
                await api('/stamps/' + s.id, { method: 'PUT', body: { name } });
                state.stamps = await api('/stamps');
                m.close();
                toast('已重命名');
                rerender();
            }
            catch (e) {
                toast(e.message, true);
            }
        };
        m.root.querySelector('#stampRenameOk').onclick = ok;
        m.root.querySelector('#stampName').onkeydown = (e) => { if (e.key === 'Enter')
            ok(); };
        m.root.querySelector('#stampName').focus();
    });
    v.querySelectorAll('[data-image]').forEach((b) => b.onclick = () => {
        const pick = document.createElement('input');
        pick.type = 'file';
        pick.accept = 'image/png,image/jpeg,image/webp';
        pick.onchange = async () => {
            if (!pick.files[0]) {
                pick.remove();
                return;
            }
            try {
                const f = await prepareStamp(pick.files[0]);
                const fd = new FormData();
                fd.append('file', f);
                await api(`/stamps/${b.dataset.image}/image`, { method: 'POST', body: fd });
                state.stamps = await api('/stamps');
                toast('已更换章图');
                rerender();
            }
            catch (e) {
                toast(e.message, true);
            }
            pick.remove();
        };
        pick.click();
    });
    v.querySelectorAll('[data-crop]').forEach((b) => b.onclick = () => {
        const s = list.find((x) => String(x.id) === String(b.dataset.crop));
        if (s)
            cropForm(s);
    });
    v.querySelectorAll('[data-del]').forEach((b) => b.onclick = async () => {
        if (!await confirmBox('从共享章库删除这枚电子章？历史单据里已经盖好的章不受影响。', '删除'))
            return;
        try {
            await api('/stamps/' + b.dataset.del, { method: 'DELETE' });
            state.stamps = await api('/stamps');
            toast('已删除');
            rerender();
        }
        catch (e) {
            toast(e.message, true);
        }
    });
    /* ---------------- 合同盖章 ---------------- */
    const pdfInput = document.createElement('input');
    pdfInput.type = 'file';
    pdfInput.multiple = true;
    pdfInput.accept = 'application/pdf,.pdf';
    pdfInput.hidden = true;
    document.body.appendChild(pdfInput);
    v.querySelector('#btnUploadPdf').onclick = () => pdfInput.click();
    pdfInput.onchange = async () => {
        if (!pdfInput.files.length) {
            pdfInput.remove();
            return;
        }
        const fd = new FormData();
        [...pdfInput.files].forEach((f) => fd.append('file', f));
        try {
            const added = await api('/stampdocs', { method: 'POST', body: fd });
            toast(`已上传 ${added.length} 份合同`);
            rerender();
        }
        catch (e) {
            toast(e.message, true);
        }
        pdfInput.remove();
    };
    v.querySelectorAll('[data-stamp]').forEach((a) => a.onclick = (e) => {
        e.preventDefault();
        const doc = docs.find((x) => String(x.id) === a.dataset.stamp);
        if (doc)
            stampForm(doc, a.dataset.mode === 'seam' ? 'seam' : 'single', list);
    });
    v.querySelectorAll('[data-rename-doc]').forEach((a) => a.onclick = () => {
        const doc = docs.find((x) => String(x.id) === a.dataset.renameDoc);
        if (!doc)
            return;
        const m = modal({
            title: '重命名',
            body: `<div class="field" style="margin:0"><label>名称</label><input class="input" id="sdName" maxlength="80" value="${esc(doc.title)}"></div>`,
            footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="sdOk">保存</button>',
        });
        const ok = async () => {
            const title = m.root.querySelector('#sdName').value.trim();
            if (!title) {
                toast('名称不能为空', true);
                return;
            }
            try {
                await api('/stampdocs/' + doc.id, { method: 'PUT', body: { title } });
                m.close();
                toast('已重命名');
                rerender();
            }
            catch (e) {
                toast(e.message, true);
            }
        };
        m.root.querySelector('#sdOk').onclick = ok;
        m.root.querySelector('#sdName').onkeydown = (e) => { if (e.key === 'Enter')
            ok(); };
        m.root.querySelector('#sdName').focus();
    });
    v.querySelectorAll('[data-del-doc]').forEach((a) => a.onclick = async (e) => {
        e.preventDefault();
        const doc = docs.find((x) => String(x.id) === a.dataset.delDoc);
        if (!doc)
            return;
        if (!await confirmBox(`移出盖章列表「${doc.title}」？文件本身还留在文件库，需要的话去文件库删除。`, '移出'))
            return;
        try {
            await api('/stampdocs/' + doc.id, { method: 'DELETE' });
            toast('已移出');
            rerender();
        }
        catch (err) {
            toast(err.message, true);
        }
    });
}
/* 盖章弹窗：左边用 pdf.js 实时渲染合同页面，章可以鼠标拖动摆位置；右边是参数 */
const PT_PER_MM = 2.834645;
const PDFJS_ASSETS = {
    cMapUrl: '/vendor/pdfjs/cmaps/',
    cMapPacked: true,
    standardFontDataUrl: '/vendor/pdfjs/standard_fonts/',
    wasmUrl: '/vendor/pdfjs/wasm/',
    iccUrl: '/vendor/pdfjs/iccs/',
};
let pdfjsMod = null;
const pdfCache = { id: 0, doc: null, task: null };
/* pdf.js 用动态 import 加载；有的浏览器/安全软件会拦 .mjs，所以同名 .js 也备一份轮着试 */
const PDFJS_VER = '6.5.438';
const PDFJS_MODULE_URLS = [
    `../../../vendor/pdfjs/pdf.min.mjs?v=${PDFJS_VER}`,
    `../../../vendor/pdfjs/pdf.min.js?v=${PDFJS_VER}`,
];
const PDFJS_WORKER_URLS = [
    `../../../vendor/pdfjs/pdf.worker.min.mjs?v=${PDFJS_VER}`,
    `../../../vendor/pdfjs/pdf.worker.min.js?v=${PDFJS_VER}`,
];
async function getPdfjs() {
    if (!pdfjsMod) {
        let err;
        for (const rel of PDFJS_MODULE_URLS) {
            try {
                // eslint-disable-next-line no-await-in-loop
                pdfjsMod = await import(rel);
                break;
            }
            catch (e) {
                err = e;
            }
        }
        if (!pdfjsMod)
            throw new Error(err && err.message ? err.message : '预览组件加载失败');
        pdfjsMod.GlobalWorkerOptions.workerSrc = new URL(PDFJS_WORKER_URLS[0], import.meta.url).href;
    }
    return pdfjsMod;
}
/* 同一份合同的 PDF 只解析一次，换弹窗时再把旧的销毁 */
async function getPdfDoc(id) {
    if (pdfCache.id === id && pdfCache.doc)
        return pdfCache.doc;
    if (pdfCache.id === id && pdfCache.task)
        return pdfCache.task;
    const lib = await getPdfjs();
    if (pdfCache.doc) {
        try {
            await pdfCache.doc.destroy();
        }
        catch { /* 忽略 */ }
    }
    pdfCache.id = id;
    pdfCache.doc = null;
    const url = `/api/stampdocs/${id}/file${state.token ? '?token=' + encodeURIComponent(state.token) : ''}`;
    pdfCache.task = lib.getDocument({ url, ...PDFJS_ASSETS }).promise.then((d) => {
        if (pdfCache.id === id)
            pdfCache.doc = d;
        return d;
    });
    return pdfCache.task;
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));
/* 盖章弹窗：single 单章 / seam 骑缝章 */
function stampForm(doc, mode, stamps) {
    if (!stamps.length) {
        toast('先在上面上传一枚电子章', true);
        return;
    }
    const isSeam = mode === 'seam';
    const total = Math.max(1, Number(doc.pages) || 1);
    const st = {
        page: isSeam ? 1 : total,
        x: 0.68, y: isSeam ? 0.5 : 0.18,
        widthMm: 40, rotate: 0, side: 'right', overlap: true,
        from: 1, to: total,
        scale: 1, W: 0, H: 0, aspect: 1,
    };
    const opts = stamps.map((s) => `<option value="${s.id}" data-file="${s.file_id}">${esc(s.name)}</option>`).join('');
    const pageOpts = (sel) => Array.from({ length: total }, (_, i) => `<option value="${i + 1}" ${i + 1 === sel ? 'selected' : ''}>第 ${i + 1} 页</option>`).join('');
    const sideFields = isSeam
        ? `<div class="field"><label>贴哪一侧</label><select class="input" id="sfSide"><option value="right">右侧边缘（常用）</option><option value="left">左侧边缘</option></select></div>
       <div class="field"><label>页数范围</label><select class="input" id="sfRange"><option value="all">全部 ${total} 页</option><option value="custom">指定页码</option></select></div>
       <div class="field" id="sfRangeBox" style="display:none"><label>从第几页到第几页</label>
         <div style="display:flex;gap:6px;align-items:center"><input class="input" id="sfFrom" type="number" min="1" max="${total}" value="1" style="width:70px"> 到
         <input class="input" id="sfTo" type="number" min="1" max="${total}" value="${total}" style="width:70px"></div></div>
       <div class="field" id="sfOverlapField" style="display:none"><label>多枚章怎么排</label>
         <select class="input" id="sfOverlap"><option value="1">重叠：相邻两枚必压 2 页</option><option value="0">不重叠：每枚各管 10 页</option></select></div>`
        : `<div class="field"><label>盖在第几页</label><select class="input" id="sfPage">${pageOpts(st.page)}</select></div>
       <div class="field"><label>角度</label><select class="input" id="sfRotate"><option value="0">正着盖</option><option value="15">顺时针 15°</option><option value="-15">逆时针 15°</option></select></div>`;
    const body = `<div class="sf-wrap">
      <div class="sf-left">
        <div class="sf-stage" id="sfStage">
          <div class="sf-canvas-box" id="sfBox">
            <canvas id="sfCanvas"></canvas>
            <div class="sf-sheet" id="sfSheet">
              <div class="sf-stamp${isSeam ? ' seam' : ''}" id="sfStampBox"><img id="sfStampImg" alt=""></div>
              ${isSeam ? '<div id="sfExtra"></div>' : ''}
            </div>
          </div>
        </div>
        <div class="sf-nav">
          <button class="btn sm" id="sfPrev" type="button">‹ 上一页</button>
          <span class="tiny" id="sfPageNow"></span>
          <button class="btn sm" id="sfNext" type="button">下一页 ›</button>
          <span class="spacer"></span>
          <button class="btn sm" id="sfReset" type="button">复位</button>
        </div>
        <div class="sf-tip" id="sfTip">${isSeam ? '在预览里上下拖动可以调垂直位置；每枚章管 15 页，每页贴自己那一条，叠起来是完整圆。超过 15 页会自动再起一枚，位置逐级下移，枚与枚之间页间距一致。' : '在预览里按住章拖动调整位置，也可以直接点页面上想盖的地方。'}</div>
      </div>
      <div class="sf-side">
        <div class="field"><label>用哪枚章 *</label><select class="input" id="sfStamp">${opts}</select></div>
        ${sideFields}
        <div class="field"><label>章直径 <span id="sfWidthVal" class="tiny">40 mm</span></label>
          <input type="range" id="sfWidth" min="10" max="120" step="1" value="40" style="width:100%"></div>
        <div class="tiny" id="sfPosText"></div>
        <div class="tiny" style="color:#6b7688">${isSeam
        ? '每枚章管 15 页，超过就再起一枚，位置逐级下移，翻页看是阶梯状；每页贴自己那一条。16–30 页固定两枚（前 15 页 + 末 15 页）；超过 30 页可以选重叠（相邻两枚至少压 2 页）或不重叠。至少 2 页才有意义。'
        : '章图叠在 PDF 上，原文件保留；盖完可以下载，也能再盖一次（每次生成新文件）。'}</div>
      </div>
    </div>`;
    const m = modal({
        title: (isSeam ? '盖骑缝章 · ' : '盖章 · ') + doc.title,
        body,
        footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="sfGo">开始盖章</button>',
        wide: true,
    });
    const $ = (s) => m.root.querySelector(s);
    const canvas = $('#sfCanvas');
    const ctx = canvas.getContext('2d');
    const box = $('#sfBox');
    const sheet = $('#sfSheet');
    const stampBox = $('#sfStampBox');
    const img = $('#sfStampImg');
    const stampAt = (v) => stamps.find((s) => String(s.id) === String(v)) || stamps[0];
    /* 与后端同一套分组：每枚章管 15 页。
       16–30 页固定两枚「前 15 页 + 末 15 页」，不看重叠 / 不重叠；
       30 页以上：重叠 = 相邻两枚起页最多隔 13 页（必压 2 页）、起页在整段里均分；
                 不重叠 = 每枚各管 15 页，1 / 16 / 31 起，最后一枚拿剩下的页数。 */
    const PER_STAMP = 15;
    function seamLayout() {
        const n = Math.max(1, st.to - st.from + 1);
        const overlap = st.overlap !== false;
        let groups;
        let stepPages;
        if (n <= PER_STAMP) {
            groups = 1;
            stepPages = 0;
        }
        else if (n <= PER_STAMP * 2) {
            groups = 2;
            stepPages = n - PER_STAMP;
        }
        else if (overlap) {
            groups = Math.ceil((n - PER_STAMP) / 13) + 1;
            stepPages = (n - PER_STAMP) / (groups - 1);
        }
        else {
            groups = Math.ceil(n / PER_STAMP);
            stepPages = PER_STAMP;
        }
        const list = [];
        for (let g = 0; g < groups; g += 1) {
            const start = st.from + (groups > 1 ? Math.round(g * stepPages) : 0);
            const count = Math.min(PER_STAMP, st.to - start + 1);
            list.push({ g, start, count });
        }
        /* 两枚时整页对齐到两端，和选哪个排法无关 */
        const shared = Math.max(0, PER_STAMP - Math.round(stepPages));
        return { n, groups, stepPages, list, shared, showMode: n > PER_STAMP * 2 };
    }
    function place() {
        if (!st.W)
            return;
        const wPx = st.widthMm * PT_PER_MM * st.scale;
        const hPx = wPx * (st.aspect || 1);
        if (isSeam) {
            const { n, groups, list, shared, showMode } = seamLayout();
            /* 与后端同一套布局：整组定位、每枚严格等距；页数太多放不下时按最大可容纳间距整体压缩，
               不单独夹某一枚，避免台阶忽大忽小 */
            const span = Math.max(0, st.H - 4 - hPx);
            /* 台阶间距默认「章高 + 一点缝」：重叠排法里同一页会同时贴上一枚和下一枚的条，
               间距不小于章高才不会糊在一起；页数太多放不下时整体压缩 */
            const stepPx = groups > 1 ? Math.min(hPx * 1.06, span / (groups - 1)) : 0;
            const blockH = hPx + (groups - 1) * stepPx;
            /* 与后端同一套坐标：PDF 的 y 从页底算，这里翻成 CSS 的 top（从页顶算） */
            const yCenter = st.y * st.H;
            /* 整组（所有枚）按中心对齐，拖到 50% 时整组落在页面正中 */
            const yStart = Math.min(Math.max(yCenter - blockH / 2, 2), Math.max(2, st.H - 2 - blockH));
            const blockTop = st.H - (yStart + blockH);
            /* 这一页上落着几条：不重叠时 1 条，重叠区 2 条（上一枚和下一枚各一条） */
            const hits = list.filter((it) => st.page >= it.start && st.page <= it.start + it.count - 1);
            if (!hits.length)
                hits.push(list[0]);
            const paint = (el, im, it) => {
                const slice = Math.max(2, wPx / it.count);
                el.style.width = slice + 'px';
                el.style.height = hPx + 'px';
                el.style.left = (st.side === 'right' ? st.W - slice : 0) + 'px';
                /* 阶梯从上往下：第 1 枚在最高处，往下每枚降一个台阶 */
                el.style.top = (blockTop + it.g * stepPx) + 'px';
                im.style.width = wPx + 'px';
                im.style.height = hPx + 'px';
                im.style.left = (-(st.page - it.start) * slice) + 'px';
                im.style.top = '0px';
            };
            paint(stampBox, img, hits[0]);
            const extra = $('#sfExtra');
            if (extra) {
                extra.innerHTML = '';
                hits.slice(1).forEach((it) => {
                    const d = document.createElement('div');
                    d.className = 'sf-stamp seam';
                    d.style.pointerEvents = 'none';
                    const im2 = document.createElement('img');
                    im2.alt = '';
                    im2.src = img.src;
                    d.appendChild(im2);
                    extra.appendChild(d);
                    paint(d, im2, it);
                });
            }
            const ovField = $('#sfOverlapField');
            if (ovField)
                ovField.style.display = showMode ? '' : 'none';
            $('#sfPosText').textContent = `贴边垂直位置 ${Math.round(st.y * 100)}% · 共 ${n} 页 · 分 ${groups} 枚章`
                + (groups > 1
                    ? `（每枚 ${PER_STAMP} 页，${shared > 0 ? `相邻两枚重叠 ${shared} 页` : '相邻两枚不重叠'}）`
                    : '');
        }
        else {
            stampBox.style.width = wPx + 'px';
            stampBox.style.height = hPx + 'px';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.left = '0px';
            img.style.top = '0px';
            stampBox.style.left = (st.x * st.W - wPx / 2) + 'px';
            stampBox.style.top = ((1 - st.y) * st.H - hPx / 2) + 'px';
        }
        stampBox.style.transform = `rotate(${-st.rotate}deg)`;
        $('#sfWidthVal').textContent = st.widthMm + ' mm';
        if (!isSeam) {
            $('#sfPosText').textContent = `水平 ${Math.round(st.x * 100)}% · 垂直 ${Math.round(st.y * 100)}%（从页底算）`;
        }
        $('#sfPageNow').textContent = `第 ${st.page} / ${total} 页`;
    }
    let renderSeq = 0;
    let busy = false;
    let again = false;
    async function render() {
        if (busy) {
            again = true;
            return;
        }
        busy = true;
        const mine = ++renderSeq;
        try {
            const pd = await getPdfDoc(doc.id);
            if (mine !== renderSeq)
                return;
            if (pd.numPages && pd.numPages !== total) { /* 以服务器记录的页数为准，渲染时按实际 clamp */ }
            const pageNo = Math.min(Math.max(1, st.page), pd.numPages || st.page);
            const page = await pd.getPage(pageNo);
            const base = page.getViewport({ scale: 1 });
            const stageW = $('#sfStage').clientWidth || 520;
            const maxW = Math.min(560, Math.max(220, stageW - 22));
            const scale = Math.min(maxW / base.width, 2);
            const vp = page.getViewport({ scale });
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            canvas.width = Math.round(vp.width * dpr);
            canvas.height = Math.round(vp.height * dpr);
            canvas.style.width = vp.width + 'px';
            canvas.style.height = vp.height + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, vp.width, vp.height);
            await page.render({ canvasContext: ctx, viewport: vp }).promise;
            st.scale = scale;
            st.W = vp.width;
            st.H = vp.height;
            box.style.width = vp.width + 'px';
            box.style.height = vp.height + 'px';
            place();
        }
        catch (e) {
            const tip = $('#sfTip');
            tip.innerHTML = `预览没加载出来：${esc(e && e.message ? e.message : String(e))} <button class="btn sm" id="sfRetry" type="button">重试</button>`;
            const rb = tip.querySelector('#sfRetry');
            if (rb)
                rb.onclick = () => {
                    tip.textContent = isSeam
                        ? '在预览里上下拖动可以调垂直位置；同一条边每页贴一条，叠起来是完整的圆。'
                        : '在预览里按住章拖动调整位置，也可以直接点页面上想盖的地方。';
                    pdfjsMod = null;
                    pdfCache.id = 0;
                    pdfCache.doc = null;
                    pdfCache.task = null;
                    render();
                };
        }
        finally {
            busy = false;
            if (again) {
                again = false;
                render();
            }
        }
    }
    /* 把章中心挪到 (cx, cy)（预览坐标，原点左上）；单章时不让章跑出纸面 */
    function setCenter(cx, cy) {
        if (isSeam) {
            st.y = clamp01(1 - cy / st.H);
            return;
        }
        const w = parseFloat(stampBox.style.width) || 0;
        const h = parseFloat(stampBox.style.height) || 0;
        const nx = w >= st.W ? st.W / 2 : Math.min(st.W - w / 2, Math.max(w / 2, cx));
        const ny = h >= st.H ? st.H / 2 : Math.min(st.H - h / 2, Math.max(h / 2, cy));
        st.x = clamp01(nx / st.W);
        st.y = clamp01(1 - ny / st.H);
    }
    /* 拖动章 */
    let drag = null;
    stampBox.addEventListener('pointerdown', (e) => {
        if (!st.W)
            return;
        e.preventDefault();
        stampBox.setPointerCapture(e.pointerId);
        drag = { px: e.clientX, py: e.clientY, left: parseFloat(stampBox.style.left) || 0, top: parseFloat(stampBox.style.top) || 0 };
        stampBox.classList.add('dragging');
    });
    stampBox.addEventListener('pointermove', (e) => {
        if (!drag)
            return;
        const w = parseFloat(stampBox.style.width) || 1;
        const h = parseFloat(stampBox.style.height) || 1;
        setCenter(drag.left + (e.clientX - drag.px) + w / 2, drag.top + (e.clientY - drag.py) + h / 2);
        place();
    });
    const endDrag = () => { drag = null; stampBox.classList.remove('dragging'); };
    stampBox.addEventListener('pointerup', endDrag);
    stampBox.addEventListener('pointercancel', endDrag);
    stampBox.addEventListener('click', (e) => e.stopPropagation());
    /* 点页面任意位置把章挪过去 */
    sheet.addEventListener('click', (e) => {
        if (!st.W)
            return;
        const r = box.getBoundingClientRect();
        setCenter(e.clientX - r.left, e.clientY - r.top);
        place();
    });
    $('#sfWidth').oninput = (e) => { st.widthMm = Number(e.target.value) || 40; place(); };
    if (!isSeam) {
        $('#sfPage').onchange = (e) => { st.page = Number(e.target.value) || 1; render(); };
        $('#sfRotate').onchange = (e) => { st.rotate = Number(e.target.value) || 0; place(); };
    }
    else {
        $('#sfSide').onchange = (e) => { st.side = e.target.value === 'left' ? 'left' : 'right'; place(); };
        $('#sfOverlap').onchange = (e) => { st.overlap = e.target.value !== '0'; place(); };
        const range = $('#sfRange');
        range.onchange = () => {
            $('#sfRangeBox').style.display = range.value === 'custom' ? '' : 'none';
            applyRange();
        };
        $('#sfFrom').onchange = applyRange;
        $('#sfTo').onchange = applyRange;
        function applyRange() {
            if (range.value === 'all') {
                st.from = 1;
                st.to = total;
            }
            else {
                st.from = Math.min(total, Math.max(1, Number($('#sfFrom').value) || 1));
                st.to = Math.min(total, Math.max(st.from, Number($('#sfTo').value) || total));
                $('#sfFrom').value = String(st.from);
                $('#sfTo').value = String(st.to);
            }
            st.page = Math.min(st.to, Math.max(st.from, st.page));
            place();
            render();
        }
    }
    $('#sfPrev').onclick = () => {
        const lo = isSeam ? st.from : 1;
        if (st.page <= lo)
            return;
        st.page -= 1;
        render();
    };
    $('#sfNext').onclick = () => {
        const hi = isSeam ? st.to : total;
        if (st.page >= hi)
            return;
        st.page += 1;
        render();
    };
    $('#sfReset').onclick = () => {
        if (isSeam)
            st.y = 0.5;
        else {
            st.x = 0.68;
            st.y = 0.18;
        }
        place();
    };
    /* 换章：重新取图，并按章的宽高比重算预览高度 */
    function setStamp(id) {
        const s = stampAt(id);
        if (!s)
            return;
        img.onload = () => {
            st.aspect = img.naturalHeight && img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1;
            place();
        };
        img.src = fileUrl(s.file_id);
    }
    $('#sfStamp').onchange = (e) => setStamp(e.target.value);
    setStamp(stamps[0].id);
    render();
    m.root.querySelector('#sfGo').onclick = async () => {
        const btn = m.root.querySelector('#sfGo');
        const stamp = stampAt($('#sfStamp').value);
        const body2 = { stamp_id: Number(stamp.id), mode, width_mm: st.widthMm };
        if (isSeam) {
            body2.side = st.side;
            body2.overlap = st.overlap !== false;
            body2.y = Number(st.y.toFixed(4));
            body2.from = st.from;
            body2.to = st.to;
        }
        else {
            body2.page = st.page;
            body2.x = Number(st.x.toFixed(4));
            body2.y = Number(st.y.toFixed(4));
            body2.rotate = st.rotate;
        }
        btn.disabled = true;
        btn.textContent = '正在盖章…';
        try {
            await api(`/stampdocs/${doc.id}/stamp`, { method: 'POST', body: body2 });
            m.close();
            toast('已盖章，点「下载」取文件');
            rerender();
        }
        catch (e) {
            btn.disabled = false;
            btn.textContent = '开始盖章';
            toast(e.message, true);
        }
    };
}
/* Svelte 版文件盖章页复用这里的重活：章图去白底、裁剪弹窗、盖章弹窗（pdf.js 实时预览 + 拖拽摆章）。
   两边跑在同一个页面里，动态 import 拿到的就是这一份模块，state / api 也是同一个。 */
export { pageStamps, cropForm, stampForm, prepareStamp, uploadStamps };
