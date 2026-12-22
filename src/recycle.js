import fs from 'node:fs';
import { all, get, run } from './db.js';
import { absFile } from './service.js';

export const RECYCLE_DAYS = 30;
export const RECYCLE_MS = RECYCLE_DAYS * 24 * 60 * 60 * 1000;

/** 管理员保管区：从回收站永久删除后先在这里再留 30 天，期满才真正删掉磁盘文件 */
export const VAULT_DAYS = 30;
export const VAULT_MS = VAULT_DAYS * 24 * 60 * 60 * 1000;

/**
 * 两级保留，任何一次访问回收站都会顺带跑一遍：
 * 1) 回收站里满了 30 天 → 转入管理员保管区（记录和磁盘文件都还在，只有管理员看得见）
 * 2) 保管区里满了 30 天 → 才物理删除记录并删掉磁盘文件
 */
export function purgeRecycleBin() {
  const now = Date.now();
  const stamp = new Date(now).toISOString();
  const stageOne = new Date(now - RECYCLE_MS).toISOString();
  const stageTwo = new Date(now - VAULT_MS).toISOString();

  const moved = {
    documents: run(`UPDATE documents SET purged_at=?, updated_at=? WHERE deleted_at IS NOT NULL AND purged_at IS NULL AND deleted_at < ?`,
      stamp, stamp, stageOne).changes,
    files: run(`UPDATE files SET purged_at=?, updated_at=? WHERE deleted_at IS NOT NULL AND purged_at IS NULL AND deleted_at < ?`,
      stamp, stamp, stageOne).changes,
  };

  const docs = all('SELECT id,doc_no FROM documents WHERE purged_at IS NOT NULL AND purged_at < ?', stageTwo);
  for (const d of docs) destroyDocument(d.id);
  const files = all('SELECT * FROM files WHERE purged_at IS NOT NULL AND purged_at < ?', stageTwo);
  for (const f of files) destroyFile(f);
  return { moved, documents: docs.length, files: files.length };
}

/** 回收站剩余保留天数，0 表示到期待清理。 */
export function daysLeft(deletedAt) {
  if (!deletedAt) return RECYCLE_DAYS;
  const left = new Date(deletedAt).getTime() + RECYCLE_MS - Date.now();
  return Math.max(0, Math.ceil(left / (24 * 60 * 60 * 1000)));
}

/** 管理员保管区剩余天数，0 表示到期待物理删除。 */
export function vaultDaysLeft(purgedAt) {
  if (!purgedAt) return VAULT_DAYS;
  const left = new Date(purgedAt).getTime() + VAULT_MS - Date.now();
  return Math.max(0, Math.ceil(left / (24 * 60 * 60 * 1000)));
}

export function softDeleteDocument(id, userId) {
  const d = get('SELECT * FROM documents WHERE id=? AND deleted_at IS NULL', id);
  if (!d) return false;
  run('UPDATE documents SET deleted_at=?, deleted_by=?, updated_at=? WHERE id=?',
    new Date().toISOString(), userId, new Date().toISOString(), id);
  return true;
}

export function softDeleteFile(id, userId) {
  const f = get('SELECT * FROM files WHERE id=? AND deleted_at IS NULL', id);
  if (!f) return false;
  const now = new Date().toISOString();
  run('UPDATE files SET deleted_at=?, deleted_by=?, updated_at=? WHERE id=?', now, userId, now, id);
  return true;
}

/** 回收站点「永久删除」：只是转入管理员保管区，不动磁盘文件 */
export function purgeDocumentToVault(id, userId) {
  return run('UPDATE documents SET purged_at=?, purged_by=?, updated_at=? WHERE id=? AND deleted_at IS NOT NULL AND purged_at IS NULL',
    new Date().toISOString(), userId || null, new Date().toISOString(), id).changes > 0;
}

export function purgeFileToVault(id, userId) {
  return run('UPDATE files SET purged_at=?, purged_by=?, updated_at=? WHERE id=? AND deleted_at IS NOT NULL AND purged_at IS NULL',
    new Date().toISOString(), userId || null, new Date().toISOString(), id).changes > 0;
}

/** 保管区恢复：回到正常列表（清空删除与保管标记） */
export function restoreFromVault(kind, id) {
  if (kind === 'document') {
    return run(`UPDATE documents SET deleted_at=NULL, deleted_by=NULL, purged_at=NULL, purged_by=NULL, updated_at=?
      WHERE id=? AND purged_at IS NOT NULL`, new Date().toISOString(), id).changes > 0;
  }
  return run('UPDATE files SET deleted_at=NULL, deleted_by=NULL, purged_at=NULL, purged_by=NULL, updated_at=? WHERE id=? AND purged_at IS NOT NULL',
    new Date().toISOString(), id).changes > 0;
}

/** 真正删除单据记录 */
export function destroyDocument(id) {
  run('DELETE FROM document_files WHERE document_id=?', id);
  run('DELETE FROM documents WHERE id=?', id);
}

/** 真正删除文件记录并删掉磁盘实体 */
export function destroyFile(f) {
  try { fs.unlinkSync(absFile(f)); } catch { /* 实体已不存在 */ }
  run('DELETE FROM document_files WHERE file_id=?', f.id);
  run('DELETE FROM files WHERE id=?', f.id);
}
