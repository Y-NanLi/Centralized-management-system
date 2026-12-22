/* 单文件 exe 尾部的「离线快照 + 配置」区段：
   [原 exe][payload: tar.gz 快照][config: JSON][uint32 payloadLen][uint32 configLen]['CRMOFF01']
   配置紧贴尾部，读客户端配置不用解压几十 MB 的快照。 */
import fs from 'node:fs';

export const TRAILER_MAGIC = 'CRMOFF01';
export const TRAILER_SIZE = 16;

export function appendTrailer(outPath, basePath, payload, config) {
  const cfgBuf = Buffer.from(JSON.stringify(config), 'utf8');
  fs.copyFileSync(basePath, outPath);
  const fd = fs.openSync(outPath, 'a');
  try {
    fs.writeSync(fd, payload);
    fs.writeSync(fd, cfgBuf);
    const foot = Buffer.alloc(TRAILER_SIZE);
    foot.writeUInt32BE(payload.length, 0);
    foot.writeUInt32BE(cfgBuf.length, 4);
    foot.write(TRAILER_MAGIC, 8, 8, 'ascii');
    fs.writeSync(fd, foot);
  } finally {
    fs.closeSync(fd);
  }
  return outPath;
}

export function readTrailer(file = process.execPath) {
  const fd = fs.openSync(file, 'r');
  try {
    const size = fs.fstatSync(fd).size;
    if (size < TRAILER_SIZE) return null;
    const foot = Buffer.alloc(TRAILER_SIZE);
    fs.readSync(fd, foot, 0, TRAILER_SIZE, size - TRAILER_SIZE);
    if (foot.subarray(8, 16).toString('ascii') !== TRAILER_MAGIC) return null;
    const payloadLength = foot.readUInt32BE(0);
    const configLength = foot.readUInt32BE(4);
    const configOffset = size - TRAILER_SIZE - configLength;
    const payloadOffset = configOffset - payloadLength;
    if (configOffset < 0 || payloadOffset < 0) return null;
    const cfgBuf = Buffer.alloc(configLength);
    fs.readSync(fd, cfgBuf, 0, configLength, configOffset);
    let config = {};
    try { config = JSON.parse(cfgBuf.toString('utf8')); } catch { config = {}; }
    return { config, payloadOffset, payloadLength };
  } finally {
    fs.closeSync(fd);
  }
}

export function readPayload(file = process.execPath) {
  const t = readTrailer(file);
  if (!t || !t.payloadLength) return null;
  const fd = fs.openSync(file, 'r');
  try {
    const buf = Buffer.alloc(t.payloadLength);
    let got = 0;
    while (got < t.payloadLength) {
      const n = fs.readSync(fd, buf, got, t.payloadLength - got, t.payloadOffset + got);
      if (n <= 0) break;
      got += n;
    }
    return got === t.payloadLength ? buf : buf.subarray(0, got);
  } finally {
    fs.closeSync(fd);
  }
}