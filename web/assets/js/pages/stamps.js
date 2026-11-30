/* 电子章库：全系统共用，多张章，盖章时自行选择 */
import { state, api, esc, fileUrl, toast, modal, confirmBox, seq, rerender } from '../core.js';
import { view } from '../shell.js';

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
  } finally {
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
  src.width = w; src.height = h;
  const ctx = src.getContext('2d');
  ctx.drawImage(img, 0, 0, w, h);

  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const i = (y * w + x) * 4;
      const a = px[i + 3];
      if (a === 0) continue;
      const min = Math.min(px[i], px[i + 1], px[i + 2]);
      if (min > 235) {
        px[i + 3] = 0;
        continue;
      }
      if (min > 200) px[i + 3] = Math.round(a * (235 - min) / 35);
      if (px[i + 3] > 10) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) throw new Error('图里没有可识别的章，换一张对比更清楚的图片');
  ctx.putImageData(data, 0, 0);

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const side = Math.max(bw, bh);
  const pad = Math.round(side * 0.08);
  const outSide = Math.min(maxSide, side + pad * 2);
  const out = document.createElement('canvas');
  out.width = outSide; out.height = outSide;
  const octx = out.getContext('2d');
  const dx = Math.round((outSide - bw) / 2);
  const dy = Math.round((outSide - bh) / 2);
  octx.drawImage(src, minX, minY, bw, bh, dx, dy, bw, bh);

  const blob = await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('章图处理失败，换一张试试');
  const base = String(file.name || '电子章').replace(/\.[^.]+$/, '');
  return new File([blob], `${base}.png`, { type: 'image/png' });
}

async function uploadStamps(files) {
  const prepared = [];
  const errors = [];
  for (const file of files) {
    try { prepared.push(await prepareStamp(file)); } catch (e) { errors.push(`${file.name}：${e.message}`); }
  }
  if (!prepared.length) throw new Error(errors.join('；') || '没有可上传的电子章');
  const fd = new FormData();
  prepared.forEach((f) => fd.append('file', f));
  await api('/stamps', { method: 'POST', body: fd });
  if (errors.length) toast(`已上传 ${prepared.length} 张；${errors.join('；')}`, true);
  else toast(`已上传 ${prepared.length} 张电子章`);
}

async function pageStamps(q, my) {
  const [list, docs] = await Promise.all([api('/stamps'), api('/stampdocs')]);
  if (my !== seq) return;
  state.stamps = list;

  const cards = list.map((s) => `<div class="stamp-card">
      <div class="stamp-thumb"><img src="${fileUrl(s.file_id)}" alt="${esc(s.name)}" loading="lazy"></div>
      <div class="stamp-meta"><b title="${esc(s.name)}">${esc(s.name)}</b>
        <span>上传人：${esc(s.owner_name || s.owner_username || '—')} · ${esc(String(s.created_at || '').slice(0, 10))}</span></div>
      ${canManage(s) ? `<div class="stamp-acts">
        <button class="btn sm" data-rename="${s.id}">重命名</button>
        <button class="btn sm" data-image="${s.id}">换图</button>
        <button class="btn sm danger" data-del="${s.id}">删除</button>
      </div>` : '<div class="tiny" style="margin-top:8px">仅上传人和管理员可修改 / 删除</div>'}
    </div>`).join('');

  const docRows = docs.map((d) => {
    const done = !!d.result_file_id;
    return `<tr>
      <td><b>${esc(d.title)}</b><div class="tiny">${esc(d.file_name)} · ${sizeText(d.file_size)}</div></td>
      <td class="tiny">${d.pages || '—'} 页</td>
      <td class="tiny">${esc(d.owner_name || d.owner_username || '—')}</td>
      <td class="tiny">${done
        ? `<span class="badge accepted">已盖章</span><div class="tiny" style="margin-top:4px">${esc(d.stamp_name || '')} · ${esc((d.mode === 'seam' ? '骑缝章' : '单章'))} · ${esc(String(d.stamped_at || '').slice(0, 16).replace('T', ' '))}</div>`
        : '<span class="badge closed">待盖章</span>'}</td>
      <td class="nowrap">${canUseDoc(d) ? `
        <a href="#" data-stamp="${d.id}" data-mode="single">盖章</a>
        <a href="#" data-stamp="${d.id}" data-mode="seam" style="margin-left:8px">盖骑缝章</a>
        <a href="#" data-rename-doc="${d.id}" style="margin-left:8px">重命名</a>
        <a href="/api/stampdocs/${d.id}/download?token=${encodeURIComponent(state.token || '')}" style="margin-left:8px">下载</a>
        <a href="#" data-del-doc="${d.id}" style="color:#c0392b;margin-left:8px">删除</a>`
        : `<a href="/api/stampdocs/${d.id}/download?token=${encodeURIComponent(state.token || '')}">下载</a>`}</td>
    </tr>`;
  }).join('');

  const v = view(`<div class="page-head"><div><h2>电子章库</h2>
      <div class="desc">全系统共用；客户发来的合同在这里上传后，选一枚章盖单章或骑缝章，盖完可直接下载</div></div>
      <div class="actions"><button class="btn primary" id="btnUploadStamp">+ 上传电子章（可多选）</button></div></div>
    <div class="card"><div class="toolbar"><span>共 <b>${list.length}</b> 枚电子章</span><div class="spacer"></div>
      <span class="tiny">上传时会自动去白底、裁掉空白边，统一成透明 PNG</span></div></div>
    <div style="margin-top:14px">${cards ? `<div class="stamp-grid">${cards}</div>` : '<div class="card"><div class="empty"><b>还没有共享电子章</b>点右上角上传，报价单和合同盖章时就能选择</div></div>'}</div>
    <div class="card" style="margin-top:16px">
      <div class="card-sub" style="padding:14px 16px 0"><b>合同盖章（${docs.length}）</b>
        <div class="tiny" style="margin-top:4px">上传客户发来的合同 PDF → 选章 → 盖单章或骑缝章；文件保存在上传人自己的文件库里，可重命名、可下载。只支持 PDF，Word 请先另存为 PDF。</div></div>
      <div class="toolbar" style="padding:10px 16px"><button class="btn primary" id="btnUploadPdf">+ 上传待盖章 PDF</button></div>
      <table class="tb"><thead><tr><th>文件</th><th>页数</th><th>上传人</th><th>状态</th><th>操作</th></tr></thead>
        <tbody>${docRows || `<tr><td colspan="5"><div class="empty"><b>还没有上传合同</b>点上面「上传待盖章 PDF」，上传后就能盖单章或骑缝章</div></td></tr>`}</tbody></table>
    </div>`, 'stamps', '电子章库');

  const input = document.createElement('input');
  input.type = 'file'; input.multiple = true;
  input.accept = 'image/png,image/jpeg,image/webp'; input.hidden = true;
  document.body.appendChild(input);
  v.querySelector('#btnUploadStamp').onclick = () => input.click();
  input.onchange = async () => {
    if (!input.files.length) return;
    try {
      await uploadStamps([...input.files]);
      state.stamps = await api('/stamps');
      rerender();
    } catch (e) { toast(e.message, true); }
    input.remove();
  };

  v.querySelectorAll('[data-rename]').forEach((b) => b.onclick = () => {
    const s = list.find((x) => Number(x.id) === Number(b.dataset.rename));
    if (!s) return;
    const m = modal({
      title: '重命名电子章',
      body: `<div class="field" style="margin:0"><label>名称</label><input class="input" id="stampName" maxlength="40" value="${esc(s.name)}"></div>`,
      footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="stampRenameOk">保存</button>',
    });
    const ok = async () => {
      const name = m.root.querySelector('#stampName').value.trim();
      if (!name) { toast('名称不能为空', true); return; }
      try {
        await api('/stamps/' + s.id, { method: 'PUT', body: { name } });
        state.stamps = await api('/stamps');
        m.close(); toast('已重命名'); rerender();
      } catch (e) { toast(e.message, true); }
    };
    m.root.querySelector('#stampRenameOk').onclick = ok;
    m.root.querySelector('#stampName').onkeydown = (e) => { if (e.key === 'Enter') ok(); };
    m.root.querySelector('#stampName').focus();
  });

  v.querySelectorAll('[data-image]').forEach((b) => b.onclick = () => {
    const pick = document.createElement('input');
    pick.type = 'file'; pick.accept = 'image/png,image/jpeg,image/webp';
    pick.onchange = async () => {
      if (!pick.files[0]) { pick.remove(); return; }
      try {
        const f = await prepareStamp(pick.files[0]);
        const fd = new FormData(); fd.append('file', f);
        await api(`/stamps/${b.dataset.image}/image`, { method: 'POST', body: fd });
        state.stamps = await api('/stamps');
        toast('已更换章图'); rerender();
      } catch (e) { toast(e.message, true); }
      pick.remove();
    };
    pick.click();
  });

  v.querySelectorAll('[data-del]').forEach((b) => b.onclick = async () => {
    if (!await confirmBox('从共享章库删除这枚电子章？历史单据里已经盖好的章不受影响。', '删除')) return;
    try {
      await api('/stamps/' + b.dataset.del, { method: 'DELETE' });
      state.stamps = await api('/stamps');
      toast('已删除'); rerender();
    } catch (e) { toast(e.message, true); }
  });

  /* ---------------- 合同盖章 ---------------- */
  const pdfInput = document.createElement('input');
  pdfInput.type = 'file'; pdfInput.multiple = true; pdfInput.accept = 'application/pdf,.pdf'; pdfInput.hidden = true;
  document.body.appendChild(pdfInput);
  v.querySelector('#btnUploadPdf').onclick = () => pdfInput.click();
  pdfInput.onchange = async () => {
    if (!pdfInput.files.length) { pdfInput.remove(); return; }
    const fd = new FormData();
    [...pdfInput.files].forEach((f) => fd.append('file', f));
    try {
      const added = await api('/stampdocs', { method: 'POST', body: fd });
      toast(`已上传 ${added.length} 份合同`);
      rerender();
    } catch (e) { toast(e.message, true); }
    pdfInput.remove();
  };

  v.querySelectorAll('[data-stamp]').forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    const doc = docs.find((x) => String(x.id) === a.dataset.stamp);
    if (doc) stampForm(doc, a.dataset.mode === 'seam' ? 'seam' : 'single', list);
  });

  v.querySelectorAll('[data-rename-doc]').forEach((a) => a.onclick = () => {
    const doc = docs.find((x) => String(x.id) === a.dataset.renameDoc);
    if (!doc) return;
    const m = modal({
      title: '重命名',
      body: `<div class="field" style="margin:0"><label>名称</label><input class="input" id="sdName" maxlength="80" value="${esc(doc.title)}"></div>`,
      footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="sdOk">保存</button>',
    });
    const ok = async () => {
      const title = m.root.querySelector('#sdName').value.trim();
      if (!title) { toast('名称不能为空', true); return; }
      try { await api('/stampdocs/' + doc.id, { method: 'PUT', body: { title } }); m.close(); toast('已重命名'); rerender(); } catch (e) { toast(e.message, true); }
    };
    m.root.querySelector('#sdOk').onclick = ok;
    m.root.querySelector('#sdName').onkeydown = (e) => { if (e.key === 'Enter') ok(); };
    m.root.querySelector('#sdName').focus();
  });

  v.querySelectorAll('[data-del-doc]').forEach((a) => a.onclick = async (e) => {
    e.preventDefault();
    const doc = docs.find((x) => String(x.id) === a.dataset.delDoc);
    if (!doc) return;
    if (!await confirmBox(`移出盖章列表「${doc.title}」？文件本身还留在文件库，需要的话去文件库删除。`, '移出')) return;
    try { await api('/stampdocs/' + doc.id, { method: 'DELETE' }); toast('已移出'); rerender(); } catch (err) { toast(err.message, true); }
  });
}

/* 盖章弹窗：single 单章 / seam 骑缝章 */
function stampForm(doc, mode, stamps) {
  if (!stamps.length) { toast('先在上面上传一枚电子章', true); return; }
  const isSeam = mode === 'seam';
  const opts = stamps.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
  const pageOpts = Array.from({ length: doc.pages || 1 }, (_, i) => `<option value="${i + 1}" ${i + 1 === doc.pages ? 'selected' : ''}>第 ${i + 1} 页</option>`).join('');
  const body = isSeam
    ? `<div class="grid2">
        <div class="field"><label>用哪枚章 *</label><select class="input" id="sfStamp">${opts}</select></div>
        <div class="field"><label>贴哪一侧</label><select class="input" id="sfSide"><option value="right">右侧边缘（常用）</option><option value="left">左侧边缘</option></select></div>
        <div class="field"><label>章直径（mm）</label><input class="input" id="sfWidth" type="number" min="10" max="120" step="1" value="40"></div>
        <div class="field"><label>垂直位置</label><select class="input" id="sfY"><option value="0.5">居中</option><option value="0.72">偏上</option><option value="0.28">偏下</option></select></div>
        <div class="field"><label>页数范围</label><select class="input" id="sfRange"><option value="all">全部 ${doc.pages} 页</option><option value="custom">指定页码</option></select></div>
        <div class="field" id="sfRangeBox" style="display:none"><label>从第几页到第几页</label>
          <div style="display:flex;gap:8px;align-items:center"><input class="input" id="sfFrom" type="number" min="1" max="${doc.pages}" value="1" style="width:80px"> 到
          <input class="input" id="sfTo" type="number" min="1" max="${doc.pages}" value="${doc.pages}" style="width:80px"></div></div>
        <div class="field" style="grid-column:1/-1"><div class="tiny" style="color:#6b7688">骑缝章会按页数把章竖着切成等分，每页贴一条，几页叠在一起就是完整的圆。至少 2 页才有意义。</div></div>
      </div>`
    : `<div class="grid2">
        <div class="field"><label>用哪枚章 *</label><select class="input" id="sfStamp">${opts}</select></div>
        <div class="field"><label>盖在第几页</label><select class="input" id="sfPage">${pageOpts}</select></div>
        <div class="field"><label>位置</label><select class="input" id="sfPos">
          <option value="0.68,0.18">右下（签字处，常用）</option>
          <option value="0.32,0.18">左下</option>
          <option value="0.5,0.5">正中</option>
          <option value="0.7,0.75">右上</option>
          <option value="0.3,0.78">左上</option>
          <option value="0.68,0.45">右中</option>
        </select></div>
        <div class="field"><label>章直径（mm）</label><input class="input" id="sfWidth" type="number" min="10" max="120" step="1" value="40"></div>
        <div class="field"><label>角度</label><select class="input" id="sfRotate"><option value="0">正着盖</option><option value="15">顺时针 15°</option><option value="-15">逆时针 15°</option></select></div>
        <div class="field" style="grid-column:1/-1"><div class="tiny" style="color:#6b7688">章图会叠在 PDF 上，原文件保留；盖完可以下载，也可以再盖一次（每次生成新的文件）。</div></div>
      </div>`;
  const m = modal({
    title: (isSeam ? '盖骑缝章 · ' : '盖章 · ') + doc.title,
    body,
    footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="sfGo">开始盖章</button>',
  });
  if (isSeam) {
    const range = m.root.querySelector('#sfRange');
    range.onchange = () => { m.root.querySelector('#sfRangeBox').style.display = range.value === 'custom' ? '' : 'none'; };
  }
  m.root.querySelector('#sfGo').onclick = async () => {
    const btn = m.root.querySelector('#sfGo');
    const body2 = { stamp_id: Number(m.root.querySelector('#sfStamp').value), mode, width_mm: Number(m.root.querySelector('#sfWidth').value) || 40 };
    if (isSeam) {
      body2.side = m.root.querySelector('#sfSide').value;
      body2.y = Number(m.root.querySelector('#sfY').value);
      if (m.root.querySelector('#sfRange').value === 'all') { body2.from = 1; body2.to = doc.pages; }
      else {
        body2.from = Number(m.root.querySelector('#sfFrom').value) || 1;
        body2.to = Number(m.root.querySelector('#sfTo').value) || doc.pages;
      }
    } else {
      body2.page = Number(m.root.querySelector('#sfPage').value) || doc.pages;
      const [x, y] = m.root.querySelector('#sfPos').value.split(',').map(Number);
      body2.x = x; body2.y = y; body2.rotate = Number(m.root.querySelector('#sfRotate').value) || 0;
    }
    btn.disabled = true; btn.textContent = '正在盖章…';
    try {
      await api(`/stampdocs/${doc.id}/stamp`, { method: 'POST', body: body2 });
      m.close(); toast('已盖章，点「下载」取文件'); rerender();
    } catch (e) { btn.disabled = false; btn.textContent = '开始盖章'; toast(e.message, true); }
  };
}

export { pageStamps };
