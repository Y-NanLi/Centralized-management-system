import fs from 'node:fs';
import path from 'node:path';
import { audit } from '../auth.js';
import { bad, notFound } from '../util.js';
import { backupStatus, listDbBackups, runBackup, restoreBackup, backupFilePath, RETENTION } from '../backup.js';

export function register(router) {
  /* 备份状态：上次时间、结果、份数、占用、目录、下次时间 */
  router.get('/api/backup/status', () => backupStatus(), { roles: ['admin'] });

  /* 立即备份一次 */
  router.post('/api/backup/run', (ctx) => {
    const r = runBackup('manual');
    audit(ctx.user.id, 'backup.run', '自动备份', `${r.db.name} ${r.db.gzBytes}B，附件新增 ${r.files.copied} 个`);
    return r;
  }, { roles: ['admin'] });

  /* 备份清单 */
  router.get('/api/backup/list', () => ({ retention: RETENTION, items: listDbBackups() }), { roles: ['admin'] });

  /* 下载某份备份（浏览器直连要带 ?token=） */
  router.get('/api/backup/download', (ctx) => {
    const name = String(ctx.query.get('name') || '');
    const full = name ? backupFilePath(name) : null;
    if (!full) throw notFound('备份文件不存在');
    const stat = fs.statSync(full);
    ctx.res.writeHead(200, {
      'Content-Type': 'application/gzip',
      'Content-Length': stat.size,
      'Content-Disposition': `attachment; filename="${path.basename(full)}"`,
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(full).pipe(ctx.res);
  }, { roles: ['admin'] });

  /* 从某份备份恢复（覆盖当前数据库，并补回缺失附件） */
  router.post('/api/backup/restore', (ctx) => {
    const name = String(ctx.body.name || '');
    if (!name) throw bad('请选择要恢复的备份');
    const r = restoreBackup(name);
    audit(ctx.user.id, 'backup.restore', '从备份恢复', `${r.from}，原库快照 ${r.preBackup}，附件补回 ${r.files.restored} 个`);
    return r;
  }, { roles: ['admin'] });
}
