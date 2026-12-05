/* 合同盖章引擎：把电子章叠到合同 PDF 上
   - single：整枚章盖在某一页的指定位置
   - seam：骑缝章，把整枚章按页数纵向切成 N 条，逐页贴在左侧或右侧边缘，叠起来是完整的圆
   切条用图形裁剪（clip）实现，只嵌入一份章图，输出体积小。 */
import { PDFDocument, degrees, pushGraphicsState, popGraphicsState, moveTo, lineTo, closePath, clip, endPath } from 'pdf-lib';

export async function loadPdf(buffer) {
  try {
    return await PDFDocument.load(buffer, { updateMetadata: false });
  } catch (e) {
    if (/encrypt/i.test(String((e && e.message) || ''))) throw new Error('这个 PDF 有密码保护，请先解密再用');
    throw new Error('PDF 读不出来，确认是正常的 PDF 文件');
  }
}

export async function pageCountOf(buffer) {
  const doc = await loadPdf(buffer);
  return doc.getPageCount();
}

async function embedStamp(pdfDoc, buffer, mime) {
  const type = String(mime || '').toLowerCase();
  if (type.includes('jpeg') || type.includes('jpg')) return pdfDoc.embedJpg(buffer);
  return pdfDoc.embedPng(buffer);
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Number(v)));

/**
 * @param {object} o
 *  pdfBuffer 合同 PDF；stampBuffer 章图；stampMime 章图 MIME
 *  mode 'single' | 'seam'
 *  page 单章页码(1起) | x,y 章中心比例(0–1) | width 章宽(pt) | rotate 角度
 *  side 'right'|'left' | from,to 骑缝覆盖页码
 * @returns {Promise<{buffer: Buffer, info: object}>}
 */
export async function stampPdf(o) {
  const pdfDoc = await loadPdf(o.pdfBuffer);
  const img = await embedStamp(pdfDoc, o.stampBuffer, o.stampMime);
  const pages = pdfDoc.getPages();
  const total = pages.length;
  const width = clamp(o.width || 113, 20, 600); // 默认约 40mm
  const height = width * (img.height / img.width);
  const rotate = Number(o.rotate) || 0;
  let info;

  if (o.mode === 'seam') {
    const from = clamp(o.from || 1, 1, total);
    const to = clamp(o.to || total, from, total);
    const n = to - from + 1;
    const side = o.side === 'left' ? 'left' : 'right';
    /* 一枚章最多切 15 条：再多每条就窄成一条线，字看不清。
       超过 15 页时自动再起一枚章，垂直位置逐级错开成阶梯。
       布局要点：整组一起定位，每枚之间严格等距；绝不单独夹某一枚，
       否则靠近纸张上下边的章会被单独夹住，台阶就忽大忽小。 */
    const MAX_PER_STAMP = 15;
    const groups = Math.ceil(n / MAX_PER_STAMP);
    /* 多页尺寸不一致时按最矮的那页算，保证每一枚都落在纸内 */
    let pageH = Infinity;
    for (let p = from - 1; p < to; p += 1) pageH = Math.min(pageH, pages[p].getSize().height);
    const span = Math.max(0, pageH - 4 - height);           // 章在页内可移动的跨度
    const GAP_RATIO = 0.55;                                  // 台阶间距 = 章高的 55%
    let stepY = groups > 1 ? Math.min(height * GAP_RATIO, span / (groups - 1)) : 0;
    if (!(stepY > 0)) stepY = 0;
    const blockH = height + (groups - 1) * stepY;
    const yCenter = clamp(o.y == null ? 0.5 : o.y, 0, 1) * pageH;
    const yStart = clamp(yCenter - height / 2, 2, Math.max(2, pageH - 2 - blockH));

    const groupsInfo = [];
    for (let g = 0; g < groups; g += 1) {
      const offset = g * MAX_PER_STAMP;
      const count = Math.min(MAX_PER_STAMP, n - offset);
      const slice = width / count;
      const y0 = yStart + g * stepY;
      for (let i = 0; i < count; i += 1) {
        const page = pages[from - 1 + offset + i];
        const { width: pw } = page.getSize();
        const x0 = side === 'right' ? pw - width : 0;
        const x1 = x0 + i * slice;
        const x2 = x1 + slice;
        page.pushOperators(
          pushGraphicsState(),
          moveTo(x1, y0), lineTo(x2, y0), lineTo(x2, y0 + height), lineTo(x1, y0 + height),
          closePath(), clip(), endPath(),
        );
        page.drawImage(img, { x: x0, y: y0, width, height, rotate: degrees(rotate) });
        page.pushOperators(popGraphicsState());
      }
      groupsInfo.push({ from: from + offset, to: from + offset + count - 1, y: Number(y0.toFixed(2)) });
    }
    info = { mode: 'seam', pages: n, from, to, side, stamps: groups, step: Number(stepY.toFixed(2)), groups: groupsInfo };
  } else {
    const pageNo = clamp(o.page || total, 1, total);
    const page = pages[pageNo - 1];
    const { width: pw, height: ph } = page.getSize();
    const cx = clamp(o.x == null ? 0.68 : o.x, 0, 1) * pw;
    const cy = clamp(o.y == null ? 0.18 : o.y, 0, 1) * ph;
    page.drawImage(img, { x: cx - width / 2, y: cy - height / 2, width, height, rotate: degrees(rotate) });
    info = { mode: 'single', pages: 1, page: pageNo };
  }

  const buffer = Buffer.from(await pdfDoc.save());
  return { buffer, info };
}
