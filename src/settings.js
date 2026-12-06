import fs from 'node:fs';
import path from 'node:path';
import { all, get, run } from './db.js';
import { BRAND_DIR } from './config.js';

/* 系统级设置：安装向导写进去，登录页、侧栏品牌、登录方式都从这里取。
   只放「整台服务器共用」的配置；个人偏好（皮肤、字号）仍然在 users 表里。 */
export const DEFAULTS = {
  installed: '0',
  sys_name: 'CRM系统',
  sys_sub: '报价 · 合同 · 送货单',
  /* 侧栏/登录页的方形图标文字：默认按系统名称推（英文取前 3 个字母，中文取前 2 字） */
  sys_mark: 'CRM',
  sys_logo: '',
  auth_mode: 'open',
  admin_confirm: '2',
  db_mode: 'internal',
};

export function settingOf(key) {
  const row = get('SELECT value FROM app_settings WHERE key=?', key);
  if (row && row.value !== '') return String(row.value);
  return String(DEFAULTS[key] ?? '');
}

export function saveSetting(key, value) {
  run('INSERT OR REPLACE INTO app_settings (key,value) VALUES (?,?)', key, String(value ?? ''));
}

export function isInstalled() {
  return settingOf('installed') === '1';
}

export function authMode() {
  return settingOf('auth_mode') === 'password' ? 'password' : 'open';
}

/* 免密模式下管理员要连续确认几次才放行（1-5，默认 2） */
export function adminConfirmTimes() {
  const n = Math.round(Number(settingOf('admin_confirm')));
  return Number.isFinite(n) ? Math.min(5, Math.max(1, n)) : 2;
}

/* ---------- 系统 Logo ---------- */
const LOGO_EXT = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'image/gif': '.gif', 'image/svg+xml': '.svg' };
const LOGO_MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' };
export const LOGO_MAX = 2 * 1024 * 1024;

/* 只存 data/brand 下一张图；换图时把旧的删掉，不留垃圾 */
export function saveLogo(buffer, contentType) {
  const ext = LOGO_EXT[String(contentType || '').toLowerCase()];
  if (!ext) throw new Error('Logo 只支持 PNG / JPG / WebP / GIF / SVG');
  if (!buffer || !buffer.length) throw new Error('没有收到图片');
  if (buffer.length > LOGO_MAX) throw new Error('Logo 图片请控制在 2MB 以内');
  const name = 'logo' + ext;
  for (const f of fs.readdirSync(BRAND_DIR)) {
    if (f.startsWith('logo')) {
      try { fs.unlinkSync(path.join(BRAND_DIR, f)); } catch { /* 正在被浏览器读，下次再清 */ }
    }
  }
  fs.writeFileSync(path.join(BRAND_DIR, name), buffer);
  saveSetting('sys_logo', name);
  return name;
}

export function logoFile() {
  const name = path.basename(settingOf('sys_logo') || '');
  if (!name) return null;
  const full = path.join(BRAND_DIR, name);
  if (!fs.existsSync(full)) return null;
  return { full, mime: LOGO_MIME[path.extname(full).toLowerCase()] || 'image/png', name };
}

export function clearLogo() {
  const f = logoFile();
  if (f) { try { fs.unlinkSync(f.full); } catch { /* 忽略 */ } }
  saveSetting('sys_logo', '');
}

/* 方形图标里的字标：英文名取前 3 个字母（CRM系统 → CRM），中文名取前 2 个字 */
export function markOf(name) {
  const s = String(name || '').trim();
  const latin = s.match(/^[A-Za-z]{2,}/);
  if (latin) return latin[0].slice(0, 3).toUpperCase();
  return Array.from(s).slice(0, 2).join('');
}

/* 前端要的一份公开品牌信息：登录页在没登录时也要能拿到 */
export function brandInfo() {
  const logo = logoFile();
  return {
    sys_name: settingOf('sys_name'),
    sys_sub: settingOf('sys_sub'),
    sys_mark: settingOf('sys_mark') || markOf(settingOf('sys_name')),
    sys_logo: logo ? '/api/brand/logo?v=' + encodeURIComponent(logo.name) : '',
    auth_mode: authMode(),
    admin_confirm: authMode() === 'open' ? adminConfirmTimes() : 1,
  };
}

export function allSettings() {
  return Object.fromEntries(all('SELECT key,value FROM app_settings').map((r) => [r.key, r.value]));
}
