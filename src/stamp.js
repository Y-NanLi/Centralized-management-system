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
    /* 一枚章切 15 条：每条约占章宽的十五分之一，字还认得出。
       页数超过 15 页就再加一枚章：
       - 16–30 页：固定两枚「前 15 页 + 末 15 页」，选重叠还是不重叠都是这个排法，
         30 页正好 1–15 / 16–30，26 页就是 1–15 / 12–26（压 4 页）。
       - 30 页以上分两种排法：
         重叠（默认）：相邻两枚起页最多隔 13 页，也就是必定有 2 页同时贴上一枚和下一枚的条，
           起页在整段范围内均分，每枚管的页数一样、枚与枚之间的页间距也一样
           （34 页 -> 3 枚 1/11/21 起，60 页 -> 5 枚均分）。
         不重叠：每枚各管 15 页，一枚接下一枚，1/16/31 起，最后一枚拿剩下的页数。
       布局要点：整组一起定位，每枚之间严格等距；绝不单独夹某一枚，
       否则靠近纸张上下边的章会被单独夹住，台阶就忽大忽小。 */
    const PER_STAMP = 15;
    const MAX_STEP = 13;
    const overlap = o.overlap !== false;
    let groups;
    let stepPages;
    if (n <= PER_STAMP) {
      groups = 1;
      stepPages = 0;
    } else if (n <= PER_STAMP * 2) {
      groups = 2;
      stepPages = n - PER_STAMP;
    } else if (overlap) {
      groups = Math.ceil((n - PER_STAMP) / MAX_STEP) + 1;
      stepPages = (n - PER_STAMP) / (groups - 1);
    } else {
      groups = Math.ceil(n / PER_STAMP);
      stepPages = PER_STAMP;
    }
    /* 多页尺寸不一致时按最矮的那页算，保证每一枚都落在纸内 */
    let pageH = Infinity;
    for (let p = from - 1; p < to; p += 1) pageH = Math.min(pageH, pages[p].getSize().height);
    const span = Math.max(0, pageH - 4 - height);           // 章在页内可移动的跨度
    /* 台阶间距默认「章高 + 一点缝」：重叠排法里同一页会同时贴上一枚和下一枚的条，
       间距必须不小于章高，否则两枚的章在共享页上会糊在一起；页数太多放不下时整体压缩。 */
    const GAP = height * 0.06;
    let stepY = groups > 1 ? Math.min(height + GAP, span / (groups - 1)) : 0;
    if (!(stepY > 0)) stepY = 0;
    const blockH = height + (groups - 1) * stepY;
    const yCenter = clamp(o.y == null ? 0.5 : o.y, 0, 1) * pageH;
    /* 整组（所有枚）按中心对齐，拖到 50% 时整组落在页面正中 */
    const yStart = clamp(yCenter - blockH / 2, 2, Math.max(2, pageH - 2 - blockH));

    const groupsInfo = [];
    for (let g = 0; g < groups; g += 1) {
      const start = from + (groups > 1 ? Math.round(g * stepPages) : 0);
      const count = Math.min(PER_STAMP, to - start + 1);
      const slice = width / count;
      /* 阶梯从上往下：第 1 枚贴最高处，往下每枚降一个台阶，翻页看是往下走的阶梯 */
      const y0 = yStart + (groups - 1 - g) * stepY;
      for (let i = 0; i < count; i += 1) {
        const page = pages[start - 1 + i];
        const { width: pw } = page.getSize();
        /* 每页只在自己那一条的位置露出来，条永远贴着页边（和盖章弹窗的预览一致）：
           第 i 条就是章图从左往右第 i 个竖条，挪到页边那一列再裁。 */
        const bandX1 = side === 'right' ? pw - slice : 0;
        const bandX2 = side === 'right' ? pw : slice;
        const imgX = side === 'right' ? pw - slice - i * slice : -i * slice;
        page.pushOperators(
          pushGraphicsState(),
          moveTo(bandX1, y0), lineTo(bandX2, y0), lineTo(bandX2, y0 + height), lineTo(bandX1, y0 + height),
          closePath(), clip(), endPath(),
        );
        page.drawImage(img, { x: imgX, y: y0, width, height, rotate: degrees(rotate) });
        page.pushOperators(popGraphicsState());
      }
      groupsInfo.push({ from: start, to: start + count - 1, pages: count, y: Number(y0.toFixed(2)) });
    }
    info = {
      mode: 'seam', pages: n, from, to, side, stamps: groups, perStamp: PER_STAMP, overlap,
      /* fixed：16–30 页固定两枚「前 15 + 末 15」，不看重叠 / 不重叠的选择 */
      fixed: groups === 2 && n <= PER_STAMP * 2,
      step: Number(stepY.toFixed(2)), stepPages: Number(stepPages.toFixed(2)), groups: groupsInfo,
    };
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
