// 用法：
//   node tools/reset-password.js                  把 admin 的密码恢复成默认的 admin（也可双击根目录「恢复默认密码.bat」）
//   node tools/reset-password.js <账号> <新密码>   把指定账号的密码改成新密码（至少 4 位）
import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hashPassword } from '../src/password.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = process.env.DATA_DIR || path.join(root, 'data');
const username = process.argv[2] || 'admin';
const password = process.argv[3] || 'admin';

if (password.length < 4 || password.length > 64) {
  console.error('用法：node tools/reset-password.js [账号] [新密码（4–64位）]');
  console.error('不带参数 = 把 admin 的密码恢复成默认的 admin');
  process.exit(1);
}

const db = new DatabaseSync(path.join(dataDir, 'app.db'));
db.exec('PRAGMA busy_timeout=5000');
const row = db.prepare('SELECT id FROM users WHERE username=?').get(username);
if (!row) {
  console.error('账号不存在：' + username);
  process.exit(1);
}
db.prepare('UPDATE users SET password=?, active=1 WHERE id=?').run(hashPassword(password), row.id);
console.log(`已把 ${username} 的密码${password === 'admin' ? '恢复为默认的 admin' : '重置'}，并恢复启用状态。`);
if (password === 'admin') console.log('登录后请尽快到「个人中心 → 登录密码」改掉默认密码。');