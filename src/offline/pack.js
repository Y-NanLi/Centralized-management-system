/* 离线客户端用的小打包器：tar + gzip，纯 Node 自带模块，不引第三方依赖。
   exe 生成端（主站）把「快照数据库 + 附件」打成一份 tar.gz 追加在 exe 末尾；
   客户端启动时读回，解到本机数据目录。只支持普通文件，不支持目录项 / 链接。 */
import zlib from 'node:zlib';

function chunkHeader(name, size) {
  const h = Buffer.alloc(512);
  const clean = String(name).replace(/\\/g, '/').slice(0, 99);
  h.write(clean, 0, 99, 'utf8');
  h.write('0000644\0', 100, 8, 'ascii');
  h.write('0000000\0', 108, 8, 'ascii');
  h.write('0000000\0', 116, 8, 'ascii');
  h.write(size.toString(8).padStart(11, '0') + '\0', 124, 12, 'ascii');
  h.write(Math.floor(Date.now() / 1000).toString(8).padStart(11, '0') + '\0', 136, 12, 'ascii');
  h.write('        ', 148, 8, 'ascii');
  h.write('0', 156, 1, 'ascii');
  h.write('ustar\0', 257, 6, 'ascii');
  h.write('00', 263, 2, 'ascii');
  let sum = 0;
  for (let i = 0; i < 512; i++) sum += h[i];
  h.write(sum.toString(8).padStart(6, '0') + '\0 ', 148, 8, 'ascii');
  return h;
}

/** @param {{name:string, data:Buffer}[]} entries */
export function packEntries(entries) {
  const parts = [];
  for (const e of entries) {
    const data = Buffer.isBuffer(e.data) ? e.data : Buffer.from(e.data || '');
    parts.push(chunkHeader(e.name, data.length), data);
    const pad = (512 - (data.length % 512)) % 512;
    if (pad) parts.push(Buffer.alloc(pad));
  }
  parts.push(Buffer.alloc(1024));
  return zlib.gzipSync(Buffer.concat(parts), { level: 6 });
}

/** @param {Buffer} gz @returns {{name:string, data:Buffer}[]} */
export function unpackEntries(gz) {
  const buf = zlib.gunzipSync(gz);
  const out = [];
  let off = 0;
  while (off + 512 <= buf.length) {
    const h = buf.subarray(off, off + 512);
    if (h.every((b) => b === 0)) break;
    const name = h.subarray(0, 100).toString('utf8').replace(/\0+$/, '');
    const sizeRaw = h.subarray(124, 136).toString('ascii').replace(/\0.*$/, '').trim();
    const size = parseInt(sizeRaw, 8) || 0;
    const data = Buffer.from(buf.subarray(off + 512, off + 512 + size));
    if (name) out.push({ name, data });
    off += 512 + Math.ceil(size / 512) * 512;
  }
  return out;
}