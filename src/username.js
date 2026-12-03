import { bad } from './util.js';

export const USERNAME_RE = /^[\p{L}\p{N}_.-]{2,24}$/u;

/* 统一成可比对的形态：全角转半角、清掉零宽/不间断空格、压缩空白、去首尾空格 */
export function tidyUsernameInput(value) {
  return String(value == null ? '' : value)
    .normalize('NFKC')
    .replace(/[\u00A0\u1680\u2000-\u200B\u202F\u205F\u3000\uFEFF\u2060]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normalizeUsername(value) {
  const v = tidyUsernameInput(value);
  if (!USERNAME_RE.test(v)) throw bad('用户名 2–24 位，可用中文、字母、数字、下划线、点或短横');
  return v;
}
