/* 电子章库：全系统共用，多张章，盖章时自行选择 */
import { state, api, esc, fileUrl, toast, modal, confirmBox, seq, rerender } from '../core.js';
import { view } from '../shell.js';

const canManage = (s) => state.user.role === 'admin' || Number(s.owner_id) === Number(state.user.id);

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
  const list = await api('/stamps');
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

  const v = view(`<div class="page-head"><div><h2>电子章库</h2>
      <div class="desc">全系统共用，一张单据可以自行选择其中一枚；只有上传人和管理员能修改、删换</div></div>
      <div class="actions"><button class="btn primary" id="btnUploadStamp">+ 上传电子章（可多选）</button></div></div>
    <div class="card"><div class="toolbar"><span>共 <b>${list.length}</b> 枚电子章</span><div class="spacer"></div>
      <span class="tiny">上传时会自动去白底、裁掉空白边，统一成透明 PNG</span></div></div>
    <div style="margin-top:14px">${cards ? `<div class="stamp-grid">${cards}</div>` : '<div class="card"><div class="empty"><b>还没有共享电子章</b>点右上角上传，报价单和合同盖章时就能选择</div></div>'}</div>`, 'stamps', '电子章库');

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
}

export { pageStamps };
