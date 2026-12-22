import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

let here = process.cwd();
try {
  here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
} catch {
  /* 打成单文件离线客户端后没有 import.meta.url，ROOT 由 CRM_ROOT 指定（见 tools/client/entry.mjs） */
}
export const ROOT = process.env.CRM_ROOT ? path.resolve(process.env.CRM_ROOT) : here;
export const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
/* 离线客户端（单文件 exe）模式：跑在本机、只监听 127.0.0.1，数据改了记到 sync_dirty 等着同步回服务器 */
export const OFFLINE_MODE = process.env.CRM_OFFLINE === '1';
export const FILES_DIR = path.join(DATA_DIR, 'files');
/* 头像单独存：不进文件库，换头像时直接替换，不会在「文件库」里越堆越多 */
export const AVATAR_DIR = path.join(DATA_DIR, 'avatars');
/* 系统品牌：安装向导里设的系统 Logo 存这里，只一张，换的时候直接替换 */
export const BRAND_DIR = path.join(DATA_DIR, 'brand');
/* 自动备份目录：可用环境变量 BACKUP_DIR 指到 NAS 共享盘，例如 \\192.168.1.10\backup\crm */
export const BACKUP_DIR = process.env.BACKUP_DIR || path.join(DATA_DIR, 'backup');
/* 每天几点自动备份（0-23，默认凌晨 2 点） */
export const BACKUP_HOUR = Math.min(23, Math.max(0, Number(process.env.BACKUP_HOUR ?? 2) || 0));
export const WEB_DIR = path.join(ROOT, 'web');
export const PORT = Number(process.env.PORT || 9000);
export const HOST = process.env.HOST || '0.0.0.0';
function readVersion() {
  /* 版本唯一来源是根目录 VERSION：package.json 的 version 保持不变，
     否则每次发版都会改动 package.json，Docker 的依赖层缓存失效，升级要重下整个 node_modules */
  const vf = path.join(ROOT, 'VERSION');
  if (fs.existsSync(vf)) return fs.readFileSync(vf, 'utf8').trim();
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version;
}
export const APP_VERSION = readVersion();

fs.mkdirSync(FILES_DIR, { recursive: true });
fs.mkdirSync(AVATAR_DIR, { recursive: true });
fs.mkdirSync(BACKUP_DIR, { recursive: true });
fs.mkdirSync(BRAND_DIR, { recursive: true });

function loadSecret() {
  if (process.env.APP_SECRET) return process.env.APP_SECRET;
  const f = path.join(DATA_DIR, 'secret.key');
  if (fs.existsSync(f)) return fs.readFileSync(f, 'utf8').trim();
  const s = crypto.randomBytes(48).toString('hex');
  fs.writeFileSync(f, s, { mode: 0o600 });
  return s;
}

export const SECRET = loadSecret();
export const TOKEN_TTL = 7 * 24 * 3600 * 1000; // 7 天
export const MAX_UPLOAD = 100 * 1024 * 1024;  // 单文件 100MB
