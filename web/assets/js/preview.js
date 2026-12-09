/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 通用文件预览：图片与 PDF 在页内弹窗打开，其他格式提示下载 */
import { state, esc, fileUrl, modal } from './core.js';
const IMG_EXT = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'svg', 'avif'];
export function previewFile(f) {
    const url = fileUrl(f.id);
    const name = String(f.name || '文件');
    const ext = (name.split('.').pop() || '').toLowerCase();
    const mime = String(f.mime || '');
    const isImg = /^image\//.test(mime) || IMG_EXT.includes(ext);
    const isPdf = mime === 'application/pdf' || ext === 'pdf';
    let stage;
    if (isImg)
        stage = `<div class="pv-stage"><img id="pvImg" class="pv-fit" src="${url}" alt="${esc(name)}"></div>`;
    else if (isPdf)
        stage = `<div class="pv-stage"><iframe id="pvFrame" src="${url}#view=FitH" title="${esc(name)}"></iframe></div>`;
    else
        stage = `<div class="pv-stage"><div class="pv-empty"><b>这类文件不能在线预览</b>
    <div style="margin-top:6px">${esc((ext || '未知格式').toUpperCase())} 请下载后用本地软件打开</div></div></div>`;
    const zoomBar = isImg ? `<button class="btn sm" id="pvOut">缩小</button>
      <button class="btn sm" id="pvIn">放大</button>
      <span class="pv-pct" id="pvPct">100%</span>
      <button class="btn sm" id="pvFit">适应</button>
      <button class="btn sm" id="pvRot">旋转</button>` : '';
    const tip = isPdf ? '<div class="pv-tip">预览区空白说明浏览器关掉了内置 PDF 阅读器，点「新窗口打开」即可查看</div>' : '';
    const sizeText = Number(f.size) ? `${(Number(f.size) / 1024).toFixed(0)} KB` : '';
    const dateText = String(f.created_at || '').slice(0, 10);
    const meta = [isImg ? '图片' : isPdf ? 'PDF' : '文件', sizeText, dateText].filter(Boolean).join(' · ');
    const bar = `<div class="pv-bar">${zoomBar}
      <a class="btn sm" href="${url}" target="_blank" rel="noopener">新窗口打开</a>
      <a class="btn sm" href="/api/files/${f.id}/download?token=${encodeURIComponent(state.token || '')}">下载</a>
      <span class="pv-meta">${esc(meta)}</span>
    </div>`;
    const m = modal({ title: name, body: stage + tip + bar, wide: true });
    const box = m.root.querySelector('.modal');
    if (box)
        box.classList.add('preview');
    const onKey = (e) => {
        if (e.key === 'Escape' && document.body.contains(m.root)) {
            m.close();
            document.removeEventListener('keydown', onKey);
        }
    };
    document.addEventListener('keydown', onKey);
    if (isImg) {
        const img = m.root.querySelector('#pvImg');
        const pctLab = m.root.querySelector('#pvPct');
        let pct = 100;
        let rot = 0;
        const apply = () => {
            const fit = pct === 100 && rot === 0;
            img.classList.toggle('pv-fit', fit);
            if (fit) {
                img.style.width = '';
                img.style.transform = '';
            }
            else {
                img.style.width = pct + '%';
                img.style.transform = `rotate(${rot}deg)`;
            }
            if (pctLab)
                pctLab.textContent = (fit ? 100 : pct) + '%';
        };
        m.root.querySelector('#pvIn').onclick = () => { pct = Math.min(400, pct + 25); apply(); };
        m.root.querySelector('#pvOut').onclick = () => { pct = Math.max(25, pct - 25); apply(); };
        m.root.querySelector('#pvFit').onclick = () => { pct = 100; rot = 0; apply(); };
        m.root.querySelector('#pvRot').onclick = () => { rot = (rot + 90) % 360; apply(); };
        img.ondblclick = () => { pct = pct === 100 ? 200 : 100; apply(); };
    }
    return m;
}
