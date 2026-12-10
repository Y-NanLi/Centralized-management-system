import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { WEB_DIR } from './config.js';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.wasm': 'application/wasm',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
};

/* 文本类才值得压，图片 / PDF 本身已经压过 */
const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.txt']);
/* 代码和页面要改完立刻生效：no-cache 只表示「每次先问一句」，
   带上 ETag 之后没变就是 304，比每次都重下几百 KB 划算得多 */
const REVALIDATE = new Set(['.html', '.js', '.mjs', '.css']);

/* 压缩结果按「路径 + 大小 + 修改时间」缓存，同一个文件反复请求不用重算 */
const gzipCache = new Map();
const GZIP_CACHE_MAX = 240;

function etagOf(stat) {
  return `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
}

function gzipFor(key, file) {
  const hit = gzipCache.get(key);
  if (hit) return hit;
  const buf = zlib.gzipSync(fs.readFileSync(file), { level: 6 });
  if (gzipCache.size >= GZIP_CACHE_MAX) gzipCache.clear();
  gzipCache.set(key, buf);
  return buf;
}

export function serveStatic(req, res, url) {
  let rel;
  try {
    rel = decodeURIComponent(url.pathname);
  } catch {
    /* 畸形百分号编码（/%E0%A4%A 这类）：回 400，别让 URIError 冒到进程顶层 */
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Bad Request');
    return;
  }
  if (rel === '/') rel = '/index.html';
  const full = path.normalize(path.join(WEB_DIR, rel));
  if (!full.startsWith(WEB_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Forbidden');
    return;
  }
  /* 静态资源找不到就老实回 404：以前一律回落 index.html，
     会让浏览器把一整页 HTML 当成 JS/CSS 去解析，报错信息全是「Unexpected token <」 */
  const isAsset = rel.startsWith('/assets/') || rel.startsWith('/templates/') || rel.startsWith('/vendor/');
  if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) {
    if (isAsset) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
  }
  let file = full;
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(WEB_DIR, 'index.html');
  if (!fs.existsSync(file)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
    return;
  }
  const ext = path.extname(file).toLowerCase();
  const stat = fs.statSync(file);
  const etag = etagOf(stat);
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': REVALIDATE.has(ext) ? 'no-cache' : 'public, max-age=604800',
    ETag: etag,
  };
  if (COMPRESSIBLE.has(ext)) headers.Vary = 'Accept-Encoding';

  /* 浏览器带了上次的 ETag 且文件没动：304，一个字节都不发 */
  const inm = String(req.headers['if-none-match'] || '');
  if (inm && inm.split(',').some((t) => t.trim() === etag || t.trim() === '*')) {
    res.writeHead(304, headers).end();
    return;
  }

  const acceptsGzip = /\bgzip\b/i.test(String(req.headers['accept-encoding'] || ''));
  const useGzip = acceptsGzip && COMPRESSIBLE.has(ext) && stat.size > 1024;
  let body = null;
  if (useGzip) {
    body = gzipFor(`${file}|${stat.size}|${Math.floor(stat.mtimeMs)}`, file);
    headers['Content-Encoding'] = 'gzip';
    headers['Content-Length'] = body.length;
  } else {
    headers['Content-Length'] = stat.size;
  }
  res.writeHead(200, headers);
  /* HEAD 只要头（浏览器和监控探活会用到），别把正文塞进去 */
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  if (body) {
    res.end(body);
    return;
  }
  fs.createReadStream(file).pipe(res);
}
