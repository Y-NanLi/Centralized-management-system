import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** 合并 Tailwind 类名（shadcn 的标准做法） */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 金额：￥1,234.00，和系统里 ctx.fmt 的观感一致 */
export function money(n: unknown) {
  const v = Number(n) || 0;
  return '￥' + v.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** 空值的占位符统一用 — */
export function dash(v: unknown) {
  const s = v == null ? '' : String(v).trim();
  return s || '—';
}
