/* 离线客户端在线时走主站鉴权：主站签发的登录 token 本机验不了签（secret.key 不同），
   这里把通过本地网关登录 / 带着用过的 token 记下来；服务器掉线切回本机数据后，当前登录态还能继续用本机库。
   只在 OFFLINE_MODE 生效，主站上所有函数都是空操作。 */
import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR, OFFLINE_MODE } from '../config.js';

const file = () => path.join(DATA_DIR, 'trusted-tokens.json');
let cache = null;

function load() {
  if (cache) return cache;
  try { cache = JSON.parse(fs.readFileSync(file(), 'utf8')) || {}; } catch { cache = {}; }
  return cache;
}

function save() {
  try { fs.writeFileSync(file(), JSON.stringify(cache)); } catch { /* 写不进不影响当前会话 */ }
}

function payloadOf(token) {
  const [body] = String(token || '').split('.');
  if (!body) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!p || !p.uid || !p.exp || p.exp < Date.now()) return null;
    return { uid: p.uid, role: p.role || '', exp: p.exp };
  } catch { return null; }
}

/** 记下主站签发（或主站认过）的 token，过期自动清掉，最多留 60 个 */
export function rememberToken(token) {
  if (!OFFLINE_MODE || !token) return;
  const p = payloadOf(token);
  if (!p) return;
  const m = load();
  if (m[token] && m[token].exp === p.exp) return;
  m[token] = p;
  const now = Date.now();
  for (const k of Object.keys(m)) if (!m[k] || !m[k].exp || m[k].exp < now) delete m[k];
  const keys = Object.keys(m);
  if (keys.length > 60) for (const k of keys.slice(0, keys.length - 60)) delete m[k];
  save();
}

/** 本机验不过签名时兜底：token 是之前主站签发的且没过期就认 */
export function trustedTokenPayload(token) {
  if (!OFFLINE_MODE || !token) return null;
  const p = load()[token];
  if (!p || !p.uid || !p.exp || p.exp < Date.now()) return null;
  return { uid: p.uid, role: p.role || '', exp: p.exp };
}