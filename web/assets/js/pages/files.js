/* 文件库 */
import { state, api, esc, fileUrl, confirmBox, toast, modal, seq, rerender } from '../core.js';
import { view } from '../shell.js';

/* ---------------- 在线预览 ---------------- */
const IMG_EXT = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'svg', 'avif'];

function previewFile(f) {
  const url = fileUrl(f.id);
  const name = String(f.name || '文件');
  const ext = (name.split('.').pop() || '').toLowerCase();
  const mime = String(f.mime || '');
  const isImg = /^image\//.test(mime) || IMG_EXT.includes(ext);
  const isPdf = mime === 'application/pdf' || ext === 'pdf';

  let stage;
  if (isImg) stage = `<div class="pv-stage"><img id="pvImg" class="pv-fit" src="${url}" alt="${esc(name)}"></div>`;
  else if (isPdf) stage = `<div class="pv-stage"><iframe id="pvFrame" src="${url}#view=FitH" title="${esc(name)}"></iframe></div>`;
  else stage = `<div class="pv-stage"><div class="pv-empty"><b>这类文件不能在线预览</b>
    <div style="margin-top:6px">${esc((ext || '未知格式').toUpperCase())} 请下载后用本地软件打开</div></div></div>`;

  const zoomBar = isImg ? `<button class="btn sm" id="pvOut">缩小</button>
      <button class="btn sm" id="pvIn">放大</button>
      <span class="pv-pct" id="pvPct">100%</span>
      <button class="btn sm" id="pvFit">适应</button>
      <button class="btn sm" id="pvRot">旋转</button>` : '';
  const tip = isPdf ? '<div class="pv-tip">预览区空白说明浏览器关掉了内置 PDF 阅读器，点「新窗口打开」即可查看</div>' : '';
  const bar = `<div class="pv-bar">${zoomBar}
      <a class="btn sm" href="${url}" target="_blank" rel="noopener">新窗口打开</a>
      <a class="btn sm" href="/api/files/${f.id}/download?token=${encodeURIComponent(state.token)}">下载</a>
      <span class="pv-meta">${isImg ? '图片' : isPdf ? 'PDF' : '文件'} · ${(Number(f.size) / 1024).toFixed(0)} KB · ${esc(String(f.created_at || '').slice(0, 10))}</span>
    </div>`;

  const m = modal({ title: name, body: stage + tip + bar, wide: true });
  const box = m.root.querySelector('.modal');
  if (box) box.classList.add('preview');

  const onKey = (e) => {
    if (e.key === 'Escape' && document.body.contains(m.root)) { m.close(); document.removeEventListener('keydown', onKey); }
  };
  document.addEventListener('keydown', onKey);

  if (isImg) {
    const img = m.root.querySelector('#pvImg');
    const pctLab = m.root.querySelector('#pvPct');
    let pct = 100; let rot = 0;
    const apply = () => {
      const fit = pct === 100 && rot === 0;
      img.classList.toggle('pv-fit', fit);
      if (fit) { img.style.width = ''; img.style.transform = ''; }
      else { img.style.width = pct + '%'; img.style.transform = `rotate(${rot}deg)`; }
      if (pctLab) pctLab.textContent = (fit ? 100 : pct) + '%';
    };
    m.root.querySelector('#pvIn').onclick = () => { pct = Math.min(400, pct + 25); apply(); };
    m.root.querySelector('#pvOut').onclick = () => { pct = Math.max(25, pct - 25); apply(); };
    m.root.querySelector('#pvFit').onclick = () => { pct = 100; rot = 0; apply(); };
    m.root.querySelector('#pvRot').onclick = () => { rot = (rot + 90) % 360; if (pct === 100) pct = 100; apply(); };
    img.ondblclick = () => { pct = pct === 100 ? 200 : 100; apply(); };
  }
  return m;
}

/* ---------------- 文件库 ---------------- */
async function pageFiles(q, my) {
  const cat = q.get('cat') || '';
  const kw = q.get('q') || '';
  const owner = state.user.role === 'admin' ? (q.get('owner') || '') : '';
  const list = await api('/files?' + new URLSearchParams({ ...(cat ? { category: cat } : {}), ...(kw ? { q: kw } : {}), ...(owner ? { owner } : {}) }).toString());
  if (my !== seq) return;
  const showOwner = state.user.role === 'admin' && !owner;
  const cats = [['', '全部'], ['attachment', '单据附件'], ['contract', '合同扫描件'], ['stamped', '已盖章文件'], ['invoice', '发票'], ['receipt', '送货回单'], ['stamp', '电子章'], ['logo', 'Logo'], ['other', '其他']];
  const canStamp = ['admin', 'sales', 'warehouse'].includes(state.user.role);
  const cards = list.map((f) => {
    const isImg = /^image\//.test(f.mime || '');
    const mine = state.user.role === 'admin' || Number(f.owner_id) === Number(state.user.id);
    return `<div class="file-card">
      <div class="thumb" data-pv="${f.id}" title="点击预览">${isImg ? `<img src="${fileUrl(f.id)}" loading="lazy">` : `<span class="ft">${esc((f.name.split('.').pop() || 'FILE').toUpperCase().slice(0, 5))}</span>`}</div>
      <div class="info"><b title="${esc(f.name)}">${esc(f.name)}</b><span>${(f.size / 1024).toFixed(0)} KB · ${esc(f.created_at.slice(0, 10))}${f.doc_count ? ' · 关联 ' + f.doc_count : ''}${showOwner ? ' · ' + esc(f.owner_name || f.owner_username || '—') : ''}</span></div>
      <div class="acts"><button class="btn sm" data-pv="${f.id}">预览</button>
        <a class="btn sm" href="/api/files/${f.id}/download?token=${encodeURIComponent(state.token)}">下载</a>
        ${isImg && canStamp && mine ? `<button class="btn sm" data-to-stamp="${f.id}">导入到章库</button>` : ''}
        ${mine ? `<button class="btn sm danger" data-del="${f.id}">删除</button>` : ''}</div>
    </div>`;
  }).join('');
  const ownerOpts = state.user.role === 'admin' ? `<select class="input" id="selFileOwner" style="width:150px"><option value="">全部成员</option>${state.owners.map((o) => `<option value="${o.id}" ${String(o.id) === owner ? 'selected' : ''}>${esc(o.display_name)}${o.role === 'guest' ? '（游客）' : ''}</option>`).join('')}</select>` : '';
  const catHref = (k) => '#/files?' + new URLSearchParams({ ...(k ? { cat: k } : {}), ...(owner ? { owner } : {}) }).toString();
  const v = view(`<div class="page-head"><div><h2>${owner ? '成员文件库' : '文件库'}</h2><div class="desc">合同扫描件、发票、送货回单等；${owner ? '管理员查看指定成员的文件' : '每个账号只看自己的文件，公司 Logo 共用；电子章请到「文件盖章」页管理'}</div></div>
      ${owner ? '<div class="tiny">正在查看成员文件，上传请切回“全部成员”</div>' : '<div class="actions"><button class="btn primary" id="btnUpload">+ 上传文件</button></div>'}</div>
    <div class="card"><div class="toolbar">
      ${cats.map(([k, l]) => `<a class="btn sm ${k === cat ? 'primary' : ''}" href="${catHref(k)}">${l}</a>`).join('')}
      <div class="spacer"></div>
      ${ownerOpts}
      <form id="fFile" style="display:flex;gap:8px"><div class="search"><input class="input" name="q" value="${esc(kw)}" placeholder="文件名"></div><button class="btn">搜索</button></form>
    </div></div>
    <div style="margin-top:14px">${cards ? `<div class="file-grid">${cards}</div>` : '<div class="card"><div class="empty"><b>没有文件</b>点右上角上传，或到单据详情里添加附件</div></div>'}</div>`, 'files', '文件库');

  const sel = v.querySelector('#selFileOwner');
  if (sel) sel.onchange = () => {
    const np = new URLSearchParams();
    if (cat) np.set('cat', cat);
    if (sel.value) np.set('owner', sel.value);
    location.hash = '#/files' + (np.toString() ? '?' + np.toString() : '');
  };
  const input = document.createElement('input');
  input.type = 'file'; input.multiple = true; input.hidden = true;
  document.body.appendChild(input);
  const up = v.querySelector('#btnUpload');
  if (up) up.onclick = () => input.click();
  input.onchange = async () => {
    if (!input.files.length) return;
    const fd = new FormData();
    [...input.files].forEach((f) => fd.append('file', f));
    try { await api('/files?category=' + (cat || 'other'), { method: 'POST', body: fd }); toast('已上传'); rerender(); } catch (e) { toast(e.message, true); }
    input.remove();
  };
  const byId = new Map(list.map((f) => [String(f.id), f]));
  v.querySelectorAll('[data-pv]').forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      const f = byId.get(String(b.dataset.pv));
      if (f) previewFile(f);
    };
  });
  v.querySelectorAll('[data-to-stamp]').forEach((b) => b.onclick = async () => {
    try {
      const s = await api('/stamps/from-file', { method: 'POST', body: { file_id: Number(b.dataset.toStamp) } });
      toast(`已导入章库：${s && s.name ? s.name : '电子章'}（在「文件盖章」页可见）`);
    } catch (e) { toast(e.message, true); }
  });
  v.querySelectorAll('[data-del]').forEach((b) => b.onclick = async () => {
    if (!await confirmBox('删除这个文件？文件会移入回收站，30 天内可恢复。', '移入回收站')) return;
    try {
      const r = await api('/files/' + b.dataset.del, { method: 'DELETE' });
      toast(r && r.stampdocs ? `已移入回收站，同时移出合同盖章 ${r.stampdocs} 条` : '已移入回收站，30 天内可恢复');
      rerender();
    } catch (e) { toast(e.message, true); }
  });
  v.querySelector('#fFile').onsubmit = (e) => {
    e.preventDefault();
    const kwv = new FormData(e.target).get('q');
    location.hash = '#/files?' + new URLSearchParams({ ...(cat ? { cat } : {}), ...(kwv ? { q: kwv } : {}), ...(owner ? { owner } : {}) }).toString();
  };
}


export { pageFiles };
