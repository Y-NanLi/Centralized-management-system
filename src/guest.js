/**
 * 游客身份短码：游客用户名固定为 guest:<uuid>，
 * 这里从 uuid 里取一段十六进制作为可读短码，方便管理员在成员列表、单据制单人里区分不同游客。
 * 短码完全由用户名推导，同一个浏览器每次算出来都一样。
 */
export function guestCode(username, len = 4) {
  const m = /^guest:([0-9a-f-]{36})$/i.exec(String(username || ''));
  if (!m) return '';
  return m[1].replace(/-/g, '').slice(0, len).toUpperCase();
}

export function guestLabel(username, len = 4) {
  const c = guestCode(username, len);
  return c ? `游客 ${c}` : '游客';
}
