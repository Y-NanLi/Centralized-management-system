<script lang="ts">
  /* 系统设置 · Svelte 5 */
  import { onMount } from 'svelte';
  import type { Ctx } from '../lib/types';
  import PageHead from '$lib/components/ui/page-head.svelte';
  import Card from '$lib/components/ui/card.svelte';
  import Button from '$lib/components/ui/button.svelte';
  import Input from '$lib/components/ui/input.svelte';
  import Label from '$lib/components/ui/label.svelte';
  import Select from '$lib/components/ui/select.svelte';
  import Badge from '$lib/components/ui/badge.svelte';
  import Empty from '$lib/components/ui/empty.svelte';
  import Dialog from '$lib/components/ui/dialog.svelte';
  import { CHANGELOG_HTML } from '../lib/changelog';

  let { ctx, onReady }: { ctx: Ctx; params?: URLSearchParams; onReady?: () => void } = $props();

  const isAdmin = $derived(ctx.state.user?.role === 'admin');
  const version = $derived((ctx.state.meta && ctx.state.meta.version) || '1.48.1');
  /* 页面跑在单文件离线客户端里（本机 exe）时：隐藏「版本更新」，也隐藏「生成客户端」按钮 */
  let isOfflineExe = $state(false);
  let offClientVer = $state('');
  let offServerVer = $state('');
  let offHotCapable = $state(false);
  function offVerOlder(a: string, b: string): boolean {
    const pa = String(a || '').split('.').map((x) => parseInt(x, 10) || 0);
    const pb = String(b || '').split('.').map((x) => parseInt(x, 10) || 0);
    for (let i = 0; i < 3; i++) {
      const x = pa[i] || 0, y = pb[i] || 0;
      if (x !== y) return x < y;
    }
    return false;
  }
  const offNeedUpgrade = $derived(!!(offClientVer && offServerVer && offVerOlder(offClientVer, offServerVer)));

  /* ---------------- 系统信息 ---------------- */
  let sysName = $state('');
  let sysSub = $state('');
  let sysLogo = $state('');
  let authMode = $state<'open' | 'password'>('open');
  let adminConfirm = $state('2');
  let authPwd = $state('');
  let hasPassword = $state(false);
  let noPwdUsers = $state(0);
  let pwdWarnOpen = $state(false);
  let pwdMissing = $state(false);
  let authError = $state('');
  let savingSys = $state(false);

  const openMode = $derived(authMode === 'open');

  /* ---------------- 版本更新 ---------------- */
  const UPD_REPO = 'Y-NanLi/Centralized-management-system';
  const UPD_PROXIES = ['gh-proxy.com', 'gh-proxy.org', 'ghfast.top'];

  let updInfo = $state<any>(null);
  let updBusy = $state(false);
  let updChannel = $state('auto');
  let updProxy = $state(UPD_PROXIES[0]);
  let updProxyCustom = $state('');
  let updAuto = $state('1');
  let updLastLine = $state('');
  let updLastOk = $state(true);
  let updApplying = $state('');
  let updCheckLabel = $state('检查更新');

  const proxyNow = $derived(
    (updProxy === '__custom' ? String(updProxyCustom || '').trim() : updProxy || UPD_PROXIES[0])
      .replace(/^https?:\/\//i, '').replace(/\/+$/, '')
  );

  function whenText(iso: any) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function downloadUrl(rawUrl: string) {
    if (!rawUrl) return '';
    return updChannel === 'github' ? rawUrl : `https://${proxyNow}/${rawUrl}`;
  }
  function assetLink(name: string) {
    const tag = (updInfo && updInfo.tag) || ('v' + (updInfo && updInfo.latest));
    return downloadUrl(`https://github.com/${UPD_REPO}/releases/download/${tag}/${name}`);
  }

  const updStateText = $derived.by(() => {
    if (!updInfo) return '未检查';
    if (updInfo.has_error) return '检查失败';
    if (updInfo.has_update) return `有新版本 v${updInfo.latest}`;
    return `已是最新 v${updInfo.current}`;
  });
  const updStateColor = $derived.by(() => {
    if (!updInfo) return '';
    if (updInfo.has_error || updInfo.has_update) return '#c0392b';
    return '#1f8a4c';
  });
  const updMetaText = $derived.by(() => {
    if (!updInfo) return '上次检查：—';
    return `上次检查：${whenText(updInfo.checked_at)}${updInfo.source ? ' · ' + updInfo.source : ''}${updInfo.cached ? ' · 缓存' : ''}`;
  });
  const updNoUpdateText = $derived.by(() => {
    if (!updInfo || updInfo.has_error || updInfo.has_update) return '';
    const cmp = (() => {
      const a = String(updInfo.current || '').split('.').map((x: string) => parseInt(x, 10) || 0);
      const b = String(updInfo.latest || '').split('.').map((x: string) => parseInt(x, 10) || 0);
      for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
        if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0) ? 1 : -1;
      }
      return 0;
    })();
    if (!updInfo.latest) return '';
    return cmp > 0
      ? `线上最新 v${updInfo.latest}，本机 v${updInfo.current} 比它新（开发版或预发布），不用升级。`
      : `最新版本 v${updInfo.latest}，和当前版本一致，不用升级。`;
  });
  const zipKb = $derived(updInfo && updInfo.update_asset ? Math.round((updInfo.update_asset.size || 0) / 1024) : 0);
  const zipText = $derived(zipKb < 1024 ? zipKb + 'KB' : (zipKb / 1024).toFixed(1) + 'MB');

  async function runCheck(force: boolean) {
    updBusy = true;
    updCheckLabel = '检查中…';
    try {
      const r = await ctx.api('/system/update' + (force ? '?force=1' : ''), { timeout: 40000 });
      updInfo = r;
      if (force) ctx.toast(r.has_update ? `发现新版本 v${r.latest}` : '已是最新版本');
    } catch (e: any) {
      updInfo = { has_error: true, error: e.message, current: version, checked_at: new Date().toISOString() };
      if (force) ctx.toast(e.message, true);
    } finally {
      updBusy = false;
      updCheckLabel = '检查更新';
    }
  }

  async function waitRestart() {
    const t0 = Date.now();
    while (Date.now() - t0 < 180000) {
      await new Promise((r) => setTimeout(r, 2500));
      try {
        const r = await fetch('/api/public/bootstrap?_=' + Date.now(), { cache: 'no-store' });
        if (r.ok) {
          const j = await r.json();
          if (j && j.ok) { location.reload(); return; }
        }
      } catch { /* 服务还在重启 */ }
    }
    updApplying = '等了 3 分钟服务还没起来，可能已自动回滚。请刷新页面看「上次更新结果」，或到 data\\logs 看启动日志。';
  }

  async function doApply() {
    if (!updInfo || !updInfo.has_update) return;
    const ok = await ctx.confirmBox(
      `将从 GitHub 下载 v${updInfo.latest} 的增量更新包（约 ${zipText}），校验后覆盖 server.js / src / web，然后自动重启服务。\n`
      + 'data 目录（数据库、附件、备份）不会动；旧代码会备份到 data\\update-backup，启动失败会自动回滚。\n'
      + '更新期间页面会短暂打不开，不要重复点。',
      '开始更新',
    );
    if (!ok) return;
    updApplying = `正在下载并校验 v${updInfo.latest} 更新包，完成后服务会自动重启，页面会自动刷新…`;
    try {
      const r = await ctx.api('/system/update/apply', { method: 'POST', timeout: 300000 });
      updApplying = `已换上 v${r.to} 的代码（${Math.round((r.ms || 0) / 1000)} 秒），正在重启服务…`;
      waitRestart();
    } catch (e: any) {
      updApplying = `服务正在重启（${e.message}），页面会在起来后自动刷新…`;
      waitRestart();
    }
  }

  async function saveUpdSettings() {
    try {
      await ctx.api('/system/update/settings', {
        method: 'PUT',
        body: { channel: updChannel, proxy: proxyNow, auto: updAuto },
      });
      ctx.toast('更新设置已保存');
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  /* ---------------- 公司抬头 ---------------- */
  let companies = $state<any[]>([]);
  let stampList = $state<any[]>([]);
  let pickFor = $state<any>(null);
  let addOpen = $state(false);
  let nc = $state({ code: '', short_name: '', name: '', rep: '', phone: '', fax: '', addr: '' });
  let logoInput: any = null;
  let logoPickFor = $state(0);

  async function reloadCompanies() {
    companies = await ctx.api('/companies');
    ctx.state.companies = companies;
  }

  function stampBoxHeight() { return '68px'; }

  function processStampFile(file: File): Promise<Blob> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onerror = () => { URL.revokeObjectURL(url); reject(new Error('这张图打不开，换 PNG 或 JPG')); };
      im.onload = () => {
        try {
          const W = im.naturalWidth, H = im.naturalHeight;
          const c1 = document.createElement('canvas'); c1.width = W; c1.height = H;
          const g1 = c1.getContext('2d') as CanvasRenderingContext2D;
          g1.drawImage(im, 0, 0, W, H);
          const d = g1.getImageData(0, 0, W, H); const px = d.data;
          let minX = W, minY = H, maxX = -1, maxY = -1;
          for (let i = 0; i < px.length; i += 4) {
            const mn = Math.min(px[i], px[i + 1], px[i + 2]);
            const a = Math.round(px[i + 3] * Math.min(255, (255 - mn) * 1.35) / 255);
            px[i + 3] = a;
            if (a > 16) {
              const p = i >> 2, x = p % W, y = (p - x) / W;
              if (x < minX) minX = x; if (x > maxX) maxX = x;
              if (y < minY) minY = y; if (y > maxY) maxY = y;
            }
          }
          URL.revokeObjectURL(url);
          if (maxX < minX || maxY < minY) { reject(new Error('图里没找到章，整张是白的？')); return; }
          g1.putImageData(d, 0, 0);
          const side = Math.max(maxX - minX + 1, maxY - minY + 1);
          const cx = (minX + maxX + 1) / 2, cy = (minY + maxY + 1) / 2;
          const outW = Math.min(1024, Math.round(side));
          const c2 = document.createElement('canvas'); c2.width = outW; c2.height = outW;
          const g2 = c2.getContext('2d') as CanvasRenderingContext2D;
          g2.imageSmoothingQuality = 'high';
          g2.drawImage(c1, cx - side / 2, cy - side / 2, side, side, 0, 0, outW, outW);
          c2.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('章图处理失败'))), 'image/png');
        } catch (e) { URL.revokeObjectURL(url); reject(e); }
      };
      im.src = url;
    });
  }

  async function onPickCompanyFile(e: Event, id: number, kind: 'logo' | 'stamp') {
    const input = e.currentTarget as HTMLInputElement;
    const f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    try {
      let blob: any = f;
      if (kind === 'stamp') {
        try { blob = await processStampFile(f); }
        catch (err: any) { ctx.toast(err.message, true); return; }
      }
      const fd: any = new FormData();
      fd.append('file', blob, kind === 'stamp' ? 'stamp.png' : (f.name || 'logo.png'));
      await ctx.api(`/companies/${id}/${kind}`, { method: 'POST', body: fd });
      ctx.toast(kind === 'stamp' ? '电子章已上传，制单时会自动套用' : 'Logo 已上传');
      await reloadCompanies();
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  async function openPicker(c: any) {
    try {
      const list = await ctx.api('/stamps');
      if (!Array.isArray(list) || !list.length) { ctx.toast('章库还没有电子章，可以直接上传一张'); return; }
      stampList = list;
      pickFor = c;
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function chooseStamp(s: any) {
    if (!pickFor) return;
    try {
      await ctx.api(`/companies/${pickFor.id}/stamp-pick`, { method: 'POST', body: { file_id: Number(s.file_id) } });
      pickFor = null;
      ctx.toast('已设为内置电子章');
      await reloadCompanies();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function saveCompany(c: any) {
    try {
      await ctx.api('/companies/' + c.id, {
        method: 'PUT',
        body: { name: c.name, short_name: c.short_name, rep: c.rep, phone: c.phone, fax: c.fax, addr: c.addr },
      });
      ctx.toast('已保存');
      await reloadCompanies();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function clearStamp(c: any) {
    try {
      await ctx.api(`/companies/${c.id}/stamp`, { method: 'DELETE' });
      ctx.toast('已清除内置电子章');
      await reloadCompanies();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function delCompany(c: any) {
    if (!(await ctx.confirmBox(`删除「${c.short_name || c.name}」这家抬头？有单据或成本表在用就不能删。`, '删除'))) return;
    try {
      await ctx.api('/companies/' + c.id, { method: 'DELETE' });
      ctx.toast('已删除');
      await reloadCompanies();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function createCompany() {
    const body = { ...nc };
    if (!body.code || !body.name) { ctx.toast('公司代码和全称要填', true); return; }
    try {
      await ctx.api('/companies', { method: 'POST', body });
      addOpen = false;
      nc = { code: '', short_name: '', name: '', rep: '', phone: '', fax: '', addr: '' };
      ctx.toast('已创建，接着传 Logo 和电子章');
      await reloadCompanies();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  /* ---------------- 旧数据导入 ---------------- */
  let impText = $state('');
  let impInput: any = null;

  async function onImport(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    const fd: any = new FormData();
    fd.append('file', f);
    impText = '正在导入…';
    try {
      const r = await ctx.api('/import/legacy', { method: 'POST', body: fd });
      impText = `导入完成：客户 ${r.customers} 家，货品 ${r.products} 条，单据 ${r.documents} 张，跳过 ${r.skipped} 张。`
        + (r.errors && r.errors.length ? ' 提示：' + r.errors.slice(0, 5).join('；') : '');
      ctx.state.customers = await ctx.api('/customers');
      ctx.state.products = await ctx.api('/products');
      ctx.toast('导入完成');
    } catch (e: any) {
      impText = '';
      ctx.toast(e.message, true);
    }
  }

  /* ---------------- 数据备份 ---------------- */
  let bk = $state<any>(null);
  let bkError = $state('');
  let bkBusy = $state(false);
  let bkListOpen = $state(false);
  let bkItems = $state<any[]>([]);

  function bytes(b: any) {
    const n = Number(b) || 0;
    if (n >= 1073741824) return (n / 1073741824).toFixed(2) + ' GB';
    if (n >= 1048576) return (n / 1048576).toFixed(2) + ' MB';
    if (n >= 1024) return Math.round(n / 1024) + ' KB';
    return n + ' B';
  }
  function dtFromName(n: string) {
    const m = /^app-(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/.exec(String(n || ''));
    return m ? `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}` : String(n || '');
  }

  async function loadBk() {
    if (!isAdmin) return;
    try {
      bk = await ctx.api('/backup/status');
      bkError = '';
    } catch (e: any) {
      bkError = e.message;
    }
  }

  function bkDownload(name: string) {
    if (!name) { ctx.toast('还没有可下载的备份', true); return; }
    window.open(`/api/backup/download?name=${encodeURIComponent(name)}&token=${encodeURIComponent(ctx.state.token || '')}`, '_blank');
  }

  async function runBackup() {
    bkBusy = true;
    try {
      const r = await ctx.api('/backup/run', { method: 'POST', body: {} });
      ctx.toast(`备份完成：数据库 ${bytes(r.db.gzBytes)}，附件新增 ${r.files.copied} 个`);
      await loadBk();
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      bkBusy = false;
    }
  }

  async function downloadLatest() {
    try {
      const s = await ctx.api('/backup/status');
      bkDownload(s.db.newest && s.db.newest.name);
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function openBkList() {
    try {
      const data = await ctx.api('/backup/list');
      bkItems = data.items || [];
      bkListOpen = true;
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function restoreFrom(name: string) {
    if (!(await ctx.confirmBox(`恢复会用这份 ${dtFromName(name)} 的备份覆盖当前数据库。恢复前系统会先自动保存一份当前数据的快照，恢复完成后页面会刷新。`, '确认恢复'))) return;
    if (!(await ctx.confirmBox('再确认一次：这份备份之后录入的单据、客户和文件记录将不再显示（原库快照仍保留在备份目录里，可以再换回来）。', '我确认恢复'))) return;
    try {
      const r = await ctx.api('/backup/restore', { method: 'POST', body: { name } });
      bkListOpen = false;
      ctx.toast(`已恢复，附件补回 ${r.files.restored} 个，正在刷新…`);
      setTimeout(() => location.reload(), 1200);
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  async function exportJson() {
    try {
      const data = await ctx.api('/export/backup');
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'CRM系统备份_' + ctx.today() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      ctx.toast('已导出备份');
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  /* ---------------- 离线客户端（单文件 exe） ---------------- */
  let offBusy = $state(false);
  let offText = $state('');
  let offClients = $state<any[]>([]);

  async function loadOffClients() {
    if (!isAdmin) return;
    try {
      const r = await ctx.api('/offline/clients');
      offClients = r.items || [];
    } catch { offClients = []; }
  }

  /* 浏览器里直接 fetch 成 blob 再触发下载：能显示进度，也不受弹窗拦截影响 */
  async function genOfflineClient() {
    if (offBusy) return;
    offBusy = true;
    offText = '正在生成客户端：首次需要准备约 85MB 的运行时，通常 10–60 秒，之后几秒即可…';
    try {
      const res = await fetch('/api/offline/client', { headers: { Authorization: 'Bearer ' + (ctx.state.token || '') } });
      if (!res.ok) {
        let msg = '生成失败（HTTP ' + res.status + '）';
        try { const j = await res.json(); if (j && j.error) msg = j.error; } catch { /* 非 JSON 响应 */ }
        throw new Error(msg);
      }
      const total = Number(res.headers.get('content-length') || 0);
      let blob: Blob;
      if (res.body && total > 4 * 1024 * 1024) {
        const reader = res.body.getReader();
        const chunks: BlobPart[] = [];
        let got = 0;
        offText = `正在下载客户端：0 / ${(total / 1048576).toFixed(0)} MB`;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          got += value.length;
          offText = `正在下载客户端：${(got / 1048576).toFixed(0)} / ${(total / 1048576).toFixed(0)} MB`;
        }
        blob = new Blob(chunks, { type: 'application/vnd.microsoft.portable-executable' });
      } else {
        blob = await res.blob();
      }
      const name = `CRM离线客户端-v${version}.exe`;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      ctx.toast(`客户端已生成：${name}（${(blob.size / 1048576).toFixed(1)} MB），双击运行即可`);
      await loadOffClients();
    } catch (e: any) {
      ctx.toast(e.message || '生成失败', true);
    } finally {
      offBusy = false;
      offText = '';
    }
  }

  async function revokeOffClient(c: any) {
    if (!(await ctx.confirmBox(`吊销后「${c.name || c.username}」这个客户端不能再把数据同步回服务器（已经下载的 exe 仍可离线使用，但同步会失败）。`, '吊销离线客户端'))) return;
    try {
      await ctx.api(`/offline/clients/${c.id}`, { method: 'DELETE' });
      ctx.toast('已吊销');
      await loadOffClients();
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  /* ---------------- 初始化 ---------------- */
  /* 选「需要密码登录」时给个明确提示：管理员没密码就让他当场设；已有密码就说明留空保持、填写即重设 */
  function onAuthModePicked() {
    pwdMissing = false;
    if (authMode !== 'password') {
      authPwd = '';
      return;
    }
    if (!hasPassword) {
      ctx.toast('需要密码登录：请先在右侧给管理员设置登录密码（至少 4 位）');
    } else if (noPwdUsers > 0) {
      pwdWarnOpen = true;
    } else {
      ctx.toast('管理员已有登录密码：要换新密码就在右侧密码框填写，留空则保持原密码');
    }
    setTimeout(() => document.getElementById('st-pwd')?.focus(), 0);
  }

  async function saveSystem() {
    const name = String(sysName || '').trim();
    if (!name) { ctx.toast('系统名称不能空', true); return; }
    const pwd = String(authPwd || '');
    if (!openMode) {
      if (!hasPassword && pwd.length < 4) {
        pwdMissing = true;
        ctx.toast('改成密码登录前，先给管理员设一个至少 4 位的登录密码', true);
        document.getElementById('st-pwd')?.focus();
        return;
      }
      if (pwd && pwd.length < 4) {
        ctx.toast('管理员密码至少 4 位', true);
        return;
      }
    }
    pwdMissing = false;
    savingSys = true;
    try {
      await ctx.api('/system/brand', { method: 'PUT', body: { sys_name: name, sys_sub: String(sysSub || '').trim() } });
      const auth = await ctx.api('/system/auth', {
        method: 'PUT',
        body: {
          auth_mode: authMode,
          admin_confirm: Number(adminConfirm) || 2,
          password: !openMode ? pwd : '',
        },
      });
      if (!openMode && pwd) {
        hasPassword = true;
        authPwd = '';
      }
      hasPassword = auth.auth_mode === 'password' ? true : hasPassword;
      ctx.toast(!openMode && pwd ? '已保存，管理员密码已更新，下次登录用新密码' : '已保存，刷新页面后侧栏与登录页生效');
      setTimeout(() => location.reload(), 700);
    } catch (e: any) {
      ctx.toast(e.message, true);
    } finally {
      savingSys = false;
    }
  }

  async function uploadSysLogo(e: Event) {
    const input = e.currentTarget as HTMLInputElement;
    const f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    const fd: any = new FormData();
    fd.append('file', f);
    try {
      const r = await ctx.api('/system/logo', { method: 'POST', body: fd });
      sysLogo = r.sys_logo || '';
      ctx.toast('Logo 已更新，刷新后侧栏生效');
    } catch (err: any) {
      ctx.toast(err.message, true);
    }
  }

  async function clearSysLogo() {
    try {
      await ctx.api('/system/logo', { method: 'DELETE' });
      sysLogo = '';
      ctx.toast('已去掉 Logo');
    } catch (e: any) {
      ctx.toast(e.message, true);
    }
  }

  onMount(async () => {
    try {
      const o = await ctx.api('/offline/status');
      isOfflineExe = !!(o && o.offline);
      offClientVer = (o && o.version) || '';
      offServerVer = (o && o.server_version) || '';
      offHotCapable = !!(o && o.hot_capable);
    } catch { /* 主站没有这个接口（404），就是在线版 */ }
    try {
      const s = await ctx.api('/system/settings');
      sysName = s.sys_name || '';
      sysSub = s.sys_sub || '';
      authMode = s.auth_mode === 'password' ? 'password' : 'open';
      adminConfirm = String(s.admin_confirm || 2);
      sysLogo = s.sys_logo || '';
      hasPassword = !!s.has_password;
      noPwdUsers = Number(s.no_password_users || 0);
    } catch (e: any) {
      authError = '系统信息读取失败：' + e.message;
    }
    try {
      companies = await ctx.api('/companies');
      ctx.state.companies = companies;
    } catch { /* 抬头读不到不影响其它卡 */ }
    onReady?.();

    if (isAdmin) {
      loadBk();
      if (!isOfflineExe) loadOffClients();
      /* 更新设置 + 上次直接更新结果（离线客户端不走在线更新） */
      if (!isOfflineExe) try {
        const s = await ctx.api('/system/update/settings');
        updChannel = s.channel || 'auto';
        if (UPD_PROXIES.includes(s.proxy)) {
          updProxy = s.proxy;
        } else {
          updProxy = '__custom';
          updProxyCustom = s.proxy || '';
        }
        updAuto = s.auto === '0' ? '0' : '1';
        if (s.last) {
          updInfo = { current: s.current, latest: s.last.latest, has_update: s.last.has_update, checked_at: s.last.at, source: '', cached: true };
        }
        try {
          const lr = await ctx.api('/system/update/last');
          if (lr && lr.ok !== null) {
            const when = lr.at ? String(lr.at).replace('T', ' ').slice(0, 16) : '';
            updLastOk = !!lr.ok;
            updLastLine = lr.ok
              ? `上次直接更新成功：${lr.from || '?'} → v${lr.to || '?'}${when ? '（' + when + '）' : ''}`
              : `上次直接更新失败${lr.rolled_back ? '，已自动回滚到 ' + lr.from : ''}${when ? '（' + when + '）' : ''}，可到 data\\logs 看启动日志`;
          }
        } catch { /* 没有结果文件就不显示 */ }
        if (updAuto === '1') runCheck(false);
      } catch (e: any) {
        updInfo = { has_error: true, error: '更新设置读取失败：' + e.message, current: version, checked_at: '' };
      }
    }
  });
</script>
<div class="ui-v2">
  <PageHead title="系统设置" desc="系统信息、版本更新、公司主体、旧数据导入与备份" />

  <Card padded={false}>
    <div class="border-b border-border px-4 py-3.5">
      <div class="text-[13.5px] font-semibold text-foreground">系统信息</div>
      <p class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">登录页、侧栏和打印抬头都取这里的名称；安装向导里填过，之后随时能改。</p>
    </div>
    <div class="p-4">
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="space-y-1.5">
          <Label for="st-name">系统名称</Label>
          <Input id="st-name" maxlength="40" placeholder="例如 安驰集中管理系统" bind:value={sysName} />
        </div>
        <div class="space-y-1.5">
          <Label for="st-sub">副标题</Label>
          <Input id="st-sub" maxlength="60" placeholder="例如 报价 · 合同 · 送货单" bind:value={sysSub} />
        </div>
      </div>

      <div class="mt-3 flex flex-wrap items-center gap-3">
        <div class="grid size-12 place-items-center overflow-hidden rounded-lg border border-border bg-muted/60 text-[11px] font-semibold text-muted-foreground">
          {#if sysLogo}<img class="size-full object-contain" src={sysLogo} alt="" />{:else}Logo{/if}
        </div>
        {#if isAdmin}
          <Button variant="outline" size="sm" onclick={() => document.getElementById('sysLogoFile')?.click()}>上传 / 更换 Logo</Button>
          <input id="sysLogoFile" type="file" accept="image/*" hidden onchange={uploadSysLogo} />
          <Button variant="ghost" size="sm" onclick={clearSysLogo}>去掉 Logo</Button>
        {/if}
      </div>

      <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="space-y-1.5">
          <Label for="st-auth">登录方式</Label>
          <Select id="st-auth" disabled={!isAdmin} bind:value={authMode} onchange={onAuthModePicked}>
            <option value="open">免密码登录（输用户名就进）</option>
            <option value="password">需要密码登录</option>
          </Select>
        </div>
        {#if openMode}
          <div class="space-y-1.5">
            <Label for="st-confirm">管理员连续登录次数</Label>
            <Select id="st-confirm" disabled={!isAdmin} bind:value={adminConfirm}>
              {#each [1, 2, 3, 4, 5] as n (n)}<option value={String(n)}>{n} 次</option>{/each}
            </Select>
          </div>
        {:else}
          <div class="space-y-1.5">
            <Label for="st-pwd">{hasPassword ? '管理员密码（留空保持现有密码，填写即重设）' : '管理员密码（改成密码登录时必填）'}</Label>
            <Input
              id="st-pwd"
              type="password"
              maxlength="64"
              autocomplete="new-password"
              class={pwdMissing && !hasPassword ? 'border-destructive' : ''}
              placeholder={hasPassword ? '要重设管理员密码就填新密码，至少 4 位' : '至少 4 位'}
              bind:value={authPwd}
              oninput={() => (pwdMissing = false)}
            />
            {#if pwdMissing && !hasPassword}<p class="text-[11.5px] text-destructive">请先给管理员设置一个至少 4 位的登录密码</p>{/if}
          </div>
        {/if}
      </div>

      <p class="mt-2.5 text-[11.5px] leading-relaxed {authError ? 'text-destructive' : 'text-muted-foreground'}">
        {#if authError}
          {authError}
        {:else if openMode}
          免密登录：普通用户输 1 次用户名就进；管理员按上面的次数连续输入用户名才进得去。
        {:else if !hasPassword}
          密码登录：所有人用「用户名 + 密码」登录，管理员不再重复确认。保存前必须先给管理员设一个至少 4 位的密码。
        {:else if noPwdUsers > 0}
          密码登录：所有人用「用户名 + 密码」登录。管理员已设有密码（忘记可在这里直接填新密码重设）；还有 {noPwdUsers} 个成员还没设密码，他们首次登录时会提示设置新密码（也可以到「用户管理」提前重置）。
        {:else}
          密码登录：所有人用「用户名 + 密码」登录，管理员不再重复确认。管理员已设有密码，忘记时可在上面直接填新密码重设，留空则保持原密码。
        {/if}
      </p>

      {#if isAdmin}
        <Button class="mt-3" size="sm" disabled={savingSys} onclick={saveSystem}>{savingSys ? '保存中…' : '保存系统信息'}</Button>
      {/if}
    </div>
  </Card>

  {#if isAdmin && !isOfflineExe}
    <Card padded={false} class="mt-3.5">
      <div class="border-b border-border px-4 py-3.5">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-[13.5px] font-semibold text-foreground">版本更新</span>
          <Badge variant="secondary">v{version}</Badge>
        </div>
        <p class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">去 GitHub Release 取最新版本号比对。只做提示，不会自动下载或安装。</p>
      </div>
      <div class="p-4">
        <div class="flex flex-wrap items-center gap-2.5">
          <Badge variant={!updInfo ? 'secondary' : updInfo.has_error ? 'danger' : updInfo.has_update ? 'warning' : 'success'} dot>
            {updStateText}
          </Badge>
          <span class="text-[11.5px] text-muted-foreground">{updMetaText}</span>
          <Button variant="outline" size="sm" disabled={updBusy} onclick={() => runCheck(true)}>{updCheckLabel}</Button>
        </div>

        {#if updLastLine}
          <p class="mt-2 text-[11.5px] leading-relaxed {updLastOk ? 'text-success' : 'text-destructive'}">{updLastLine}</p>
        {/if}

        <div class="mt-2.5 text-[11.5px] leading-relaxed text-muted-foreground">
          {#if updApplying}
            <div class="rounded-lg bg-primary/6 px-3 py-2 text-foreground/80">{updApplying}</div>
          {:else if updInfo && updInfo.has_error}
            <span class="text-destructive">{updInfo.error || '检查失败'}</span>
          {:else if updInfo && updInfo.has_update}
            <div class="text-[12.5px] text-foreground">
              最新版本 <b>v{updInfo.latest}</b>{updInfo.published_at ? ` · 发布于 ${String(updInfo.published_at).slice(0, 10)}` : ''}
            </div>
            <div class="mt-2 flex flex-wrap items-center gap-2">
              {#if updInfo.self_update && updInfo.update_asset}
                <Button size="sm" onclick={doApply}>直接更新到 v{updInfo.latest}（{zipText}，不用安装包）</Button>
              {/if}
              {#if updInfo.installer}
                <Button
                  variant={!updInfo.self_update || !updInfo.update_asset ? 'default' : 'outline'}
                  size="sm"
                  href={assetLink(updInfo.installer.name)}>下载 Windows 安装包（{Math.round((updInfo.installer.size || 0) / 1024 / 1024)}MB）</Button>
              {/if}
              {#if updInfo.offline}
                <Button variant="outline" size="sm" href={assetLink(updInfo.offline.name)}>下载离线镜像包</Button>
              {/if}
              <Button variant="outline" size="sm" href={updInfo.html_url || ''}>打开 Release 页</Button>
            </div>
            <p class="mt-2">
              {updInfo.self_update
                ? '直接更新只换 server.js / src / web 这些代码文件，data 目录不动，旧代码备份到 data\\update-backup；更新后服务自动重启，起不来会自动回滚。'
                : '当前部署（Docker / Linux）不支持直接更新，请下载安装包或切换镜像。'}
            </p>
            {#if updInfo.notes}
              <details class="mt-1">
                <summary class="cursor-pointer text-[12px] text-foreground">更新内容</summary>
                <div class="mt-1.5 whitespace-pre-wrap text-foreground/75">{updInfo.notes}</div>
              </details>
            {/if}
          {:else if updNoUpdateText}
            {updNoUpdateText}
          {/if}
        </div>

        <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="space-y-1.5">
            <Label for="upd-ch">下载线路</Label>
            <Select id="upd-ch" bind:value={updChannel}>
              <option value="auto">自动（GitHub、官方镜像、加速代理）</option>
              <option value="github">仅连接 GitHub</option>
              <option value="proxy">仅使用加速代理</option>
            </Select>
          </div>
          <div class="space-y-1.5">
            <Label for="upd-proxy">加速代理</Label>
            <Select id="upd-proxy" bind:value={updProxy}>
              {#each UPD_PROXIES as p (p)}<option value={p}>{p}</option>{/each}
              <option value="__custom">自定义…</option>
            </Select>
          </div>
          {#if updProxy === '__custom'}
            <div class="space-y-1.5">
              <Label for="upd-custom">自定义代理域名</Label>
              <Input id="upd-custom" placeholder="例如 gh-proxy.com" bind:value={updProxyCustom} />
            </div>
          {/if}
          <div class="space-y-1.5">
            <Label for="upd-auto">自动检查</Label>
            <Select id="upd-auto" bind:value={updAuto}>
              <option value="1">打开设置页时自动检查（10 分钟缓存）</option>
              <option value="0">只在我点「检查更新」时检查</option>
            </Select>
          </div>
        </div>

        <p class="mt-2.5 rounded-lg bg-warning/8 px-3 py-2 text-[11.5px] leading-relaxed text-foreground/70">
          加速代理由第三方提供，可获知本机 IP 地址及所下载的文件；GitHub 和官方镜像均连接失败时才会依次尝试。安装包请核对版本号与 sha256。
        </p>

        <Button class="mt-3" size="sm" onclick={saveUpdSettings}>保存更新设置</Button>
      </div>
    </Card>
  {/if}

  <Card padded={false} class="mt-3.5">
    <div class="flex flex-wrap items-start gap-3 border-b border-border px-4 py-3.5">
      <div class="min-w-0 flex-1">
        <div class="text-[13.5px] font-semibold text-foreground">公司抬头</div>
        <p class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
          报价单、合同、送货单可分别选择主体；编号前缀取公司代码。每家抬头可单独上传 Logo，并设置「内置电子章」——既可以从共享章库挑一枚，也可以直接上传新图，制单时自动套用。
        </p>
      </div>
      {#if isAdmin}<Button size="sm" onclick={() => (addOpen = true)}>新增公司抬头</Button>{/if}
    </div>

    <div class="p-4">
      {#if !companies.length}
        <Empty title="还没有公司抬头" desc="点右上角新增，编号前缀取公司代码" icon />
      {:else}
        <div class="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {#each companies as c (c.id)}
            <div class="rounded-xl border border-border bg-muted/25 p-3.5">
              <div class="flex items-center gap-3">
                <div class="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-[13px] font-bold text-primary">
                  {String(c.code || '').toUpperCase()}
                </div>
                <div class="min-w-0 flex-1">
                  <div class="truncate text-[13px] font-semibold text-foreground">{c.short_name || c.name}</div>
                  <div class="truncate text-[11.5px] text-muted-foreground">{c.name}</div>
                </div>
              </div>

              <div class="mt-3 space-y-1.5">
                <Label for={`co-name-${c.id}`}>公司全称</Label>
                <Input id={`co-name-${c.id}`} disabled={!isAdmin} bind:value={c.name} />
              </div>

              <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div class="space-y-1.5">
                  <Label for={`co-short-${c.id}`}>简称</Label>
                  <Input id={`co-short-${c.id}`} disabled={!isAdmin} bind:value={c.short_name} />
                </div>
                <div class="space-y-1.5">
                  <Label for={`co-rep-${c.id}`}>代表人</Label>
                  <Input id={`co-rep-${c.id}`} disabled={!isAdmin} bind:value={c.rep} />
                </div>
                <div class="space-y-1.5">
                  <Label for={`co-phone-${c.id}`}>电话</Label>
                  <Input id={`co-phone-${c.id}`} disabled={!isAdmin} bind:value={c.phone} />
                </div>
                <div class="space-y-1.5">
                  <Label for={`co-fax-${c.id}`}>传真</Label>
                  <Input id={`co-fax-${c.id}`} disabled={!isAdmin} bind:value={c.fax} />
                </div>
                <div class="space-y-1.5 sm:col-span-2">
                  <Label for={`co-addr-${c.id}`}>地址</Label>
                  <Input id={`co-addr-${c.id}`} disabled={!isAdmin} bind:value={c.addr} />
                </div>
              </div>

              <div class="mt-3 flex flex-wrap items-start gap-6">
                <div>
                  <div class="text-[11px] text-muted-foreground">抬头 Logo</div>
                  <div class="mt-1 flex h-11 items-center">
                    {#if c.logo_file_id}
                      <img class="h-[38px] max-w-[120px] object-contain" src={ctx.fileUrl(c.logo_file_id)} alt="" />
                    {:else}
                      <span class="text-[11.5px] text-muted-foreground">未上传</span>
                    {/if}
                  </div>
                  {#if isAdmin}
                    <Button variant="outline" size="xs" class="mt-1.5" onclick={() => document.getElementById(`coLogo${c.id}`)?.click()}>上传 Logo</Button>
                    <input id={`coLogo${c.id}`} type="file" accept="image/*" hidden onchange={(e) => onPickCompanyFile(e, c.id, 'logo')} />
                  {/if}
                </div>
                <div>
                  <div class="text-[11px] text-muted-foreground">内置电子章</div>
                  <div class="mt-1 flex h-[68px] items-center">
                    {#if c.stamp_file_id}
                      <img class="size-16 rounded-lg border border-border bg-card object-contain" src={ctx.fileUrl(c.stamp_file_id)} alt="" />
                    {:else}
                      <span class="text-[11.5px] text-warning">未设置</span>
                    {/if}
                  </div>
                  {#if isAdmin}
                    <div class="mt-1.5 flex flex-wrap items-center gap-1">
                      <Button variant="outline" size="xs" onclick={() => openPicker(c)}>从章库选择</Button>
                      <Button variant="outline" size="xs" onclick={() => document.getElementById(`coStamp${c.id}`)?.click()}>上传新章</Button>
                      <input id={`coStamp${c.id}`} type="file" accept="image/*" hidden onchange={(e) => onPickCompanyFile(e, c.id, 'stamp')} />
                      {#if c.stamp_file_id}
                        <Button variant="ghost" size="xs" onclick={() => clearStamp(c)}>清除</Button>
                      {/if}
                    </div>
                  {/if}
                </div>
              </div>

              {#if isAdmin}
                <div class="mt-3 flex flex-wrap items-center gap-2">
                  <Button size="xs" onclick={() => saveCompany(c)}>保存</Button>
                  <Button variant="ghost" size="xs" class="text-destructive hover:bg-destructive/10 hover:text-destructive" onclick={() => delCompany(c)}>删除这家抬头</Button>
                </div>
              {/if}
            </div>
          {/each}
        </div>
      {/if}
    </div>
  </Card>

  <Card class="mt-3.5" title="从旧工具导入数据" desc="支持三个单文件工具「导出全部 / 导出备份」的 JSON：报价单（ac-quote-all）、合同（sale-contract）、送货单（records + products）。导入的客户、货品、单据归当前登录账号。">
    <div
      class="grid cursor-pointer place-items-center rounded-lg border border-dashed border-border bg-muted/40 px-3 py-6 text-[12.5px] text-muted-foreground transition-colors hover:border-ring/60 hover:text-foreground"
      role="button"
      tabindex="0"
      onclick={() => document.getElementById('impInput')?.click()}
      onkeydown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          document.getElementById('impInput')?.click();
        }
      }}
    >点击选择备份 JSON 文件</div>
    <input id="impInput" type="file" accept=".json,application/json" hidden onchange={onImport} />
    {#if impText}
      <p class="mt-2.5 rounded-lg bg-muted/60 px-3 py-2 text-[11.5px] leading-relaxed text-foreground/80">{impText}</p>
    {/if}
  </Card>

  <Card class="mt-3.5" title="账号">
    <div class="rounded-lg border border-border bg-muted/40 px-3.5 py-2.5">
      <div class="text-[11px] text-muted-foreground">当前账号</div>
      <div class="mt-0.5 text-[12.5px] text-foreground">
        {ctx.state.user?.name || ctx.state.user?.username}（{ctx.state.user?.username} · {ctx.roleLabel(String(ctx.state.user?.role || ''))}）
      </div>
    </div>
    <p class="mt-2.5 text-[11.5px] leading-relaxed text-muted-foreground">
      登录方式见上方「系统信息」，可随时在免密与密码之间切换。用户名支持中文、字母、数字、下划线、点或短横；新用户可在登录页自助注册。<br />
      普通账号只能看到自己的工作台、客户、货品、单据和文件；管理员可查看全部成员，并在工作台按成员切换。
    </p>
    <details class="mt-2.5 rounded-lg border border-border px-3 py-2">
      <summary class="cursor-pointer text-[12.5px] font-medium text-foreground">版本说明（v1.8 起逐条）</summary>
      <div class="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">{@html CHANGELOG_HTML}</div>
    </details>
  </Card>

  <Card class="mt-3.5" title="数据备份" desc="数据库每天凌晨检查一次，只有单据、客户、货品、文件等业务数据有新增或修改时才生成新备份；当天没有任何改动就跳过，不占空间。上传的附件做增量镜像（同名同大小不重复复制）。数据库保留最近 14 天每天一份、12 个周份、12 个月份，附件只存一份。">
    <div class="min-h-[22px] space-y-1 text-[12px] leading-relaxed text-muted-foreground">
      {#if !isAdmin}
        自动备份由管理员在服务器端统一执行；普通账号可以用下方「导出数据 JSON」保存自己的数据。
      {:else if bkError}
        <span class="text-destructive">读取备份状态失败：{bkError}</span>
      {:else if !bk}
        读取中…
      {:else}
        <div>
          上次备份：{bk.last && bk.last.lastAt ? ctx.dt(bk.last.lastAt) : '—'} ·
          {#if bk.last && bk.last.lastAt}
            <span class={bk.last.lastOk ? 'text-success' : 'text-destructive'}>{bk.last.lastOk ? '成功' : '失败：' + (bk.last.error || '未知原因')}</span>
            {#if bk.last.lastOk && bk.last.ms} · 用时 {(bk.last.ms / 1000).toFixed(1)} 秒{/if}
            {#if bk.last.lastOk && bk.last.trigger} · {bk.last.trigger === 'auto' ? '自动' : '手动'}{/if}
          {:else}
            <span class="text-warning">还没有备份记录</span>
          {/if}
        </div>
        {#if bk.last && bk.last.lastCheck === 'skipped' && bk.last.lastCheckAt}
          <div>上次检查：{ctx.dt(bk.last.lastCheckAt)} · <span>数据没有变化，未生成新备份</span></div>
        {:else if bk.last && bk.last.lastCheck === 'failed' && bk.last.lastCheckAt}
          <div>上次检查：{ctx.dt(bk.last.lastCheckAt)} · <span class="text-destructive">检查失败</span></div>
        {/if}
        <div>数据库备份：<b class="text-foreground">{bk.db.count}</b> 份 / {bytes(bk.db.bytes)}{bk.db.newest ? `（最新 ${bk.db.newest.name}）` : ''}</div>
        <div>
          附件镜像：<b class="text-foreground">{bk.mirror.count}</b> 个 / {bytes(bk.mirror.bytes)}{bk.pre && bk.pre.count ? ` · 恢复前快照 ${bk.pre.count} 份 / ${bytes(bk.pre.bytes)}` : ''}
        </div>
        <div>下次自动检查：{ctx.dt(bk.nextRun)}（每天 {String(bk.hour).padStart(2, '0')}:00，有变化才生成备份）</div>
        <div class="text-[11.5px]">备份目录：{bk.dir}</div>
      {/if}
    </div>
    <div class="mt-3 flex flex-wrap items-center gap-2">
      {#if isAdmin}
        <Button size="sm" disabled={bkBusy} onclick={runBackup}>{bkBusy ? '备份中…' : '立即备份'}</Button>
        <Button variant="outline" size="sm" onclick={openBkList}>备份记录</Button>
        <Button variant="outline" size="sm" onclick={downloadLatest}>下载最新备份</Button>
      {/if}
      <Button variant="outline" size="sm" onclick={exportJson}>导出数据 JSON</Button>
    </div>
  </Card>

  <Card class="mt-3.5" title="离线客户端" desc="生成一个单文件 exe：服务器在线时直接用云端数据（和网页版一样）；服务器连不上时自动切到本机数据，照常开单、查客户和货品。恢复在线后自动把离线期间的改动上传回主站，再切回云端数据。">
    <div class="space-y-1.5 text-[12px] leading-relaxed text-muted-foreground">
      <div>· 约 105 MB（管理员版带全部数据；其中约 83 MB 是自带的 Node 运行环境，固定底座），Windows 64 位双击即用，不用装任何东西；数据存本机 <code>%LOCALAPPDATA%\CRM离线客户端</code>。</div>
      <div>· 支持自动热更新：服务器升级后，客户端下次启动会自动从服务器拉取新版前端与服务端代码并生效，不用重新下载、重新分发 exe（只有底层运行环境升级时才需要重新生成 exe）；文件数秒下完，旧版 exe 也能继续用。</div>
      <div>· 管理员下载的客户端带全部数据；仓库账号下载的只带仓库打单用到的送货单（待接收 / 处理中 / 已完成）及对应客户、货品；业务员在自己工作台右上角下载，只带本人名下的单据、客户、货品、成本表、应收回款与电子章（别人的数据不会进到客户端里）。</div>
      <div>· 离线时使用本机数据，只保留基本功能：开单（报价 / 合同 / 送货单）、客户、货品；附件、电子章、收款等不参与同步，离线期间的改动在恢复在线后一次性上传回主站（只上传不拉取），单据号撞号时服务器自动换号并回写客户端。</div>
      <div>· 每次生成的 exe 内嵌一把专属同步密钥，不再需要这个客户端时可在这里吊销。</div>
    </div>
    <div class="mt-3 flex flex-wrap items-center gap-2">
      {#if isOfflineExe}
        <span class="text-[12px] text-muted-foreground">当前已经在离线客户端里{offClientVer ? `（v${offClientVer}）` : ''}；服务器在线时自动用云端数据，断线时自动切到本机数据，恢复后自动上传离线改动。</span>
        {#if offNeedUpgrade}
          {#if offHotCapable}
            <span class="text-[12px] font-medium text-amber-700">服务器已是 v{offServerVer}，当前客户端 v{offClientVer} 偏旧：关闭客户端后重新双击客户端图标会自动热更新到新版（不用重新下载 exe），本机数据会保留。</span>
          {:else}
            <span class="text-[12px] font-medium text-amber-700">服务器已是 v{offServerVer}，当前客户端 v{offClientVer} 偏旧：回网页版重新点「生成客户端（.exe）」下载新版即可升级，本机数据会保留。</span>
          {/if}
        {/if}
      {:else}
        <Button size="sm" disabled={offBusy} onclick={genOfflineClient}>{offBusy ? '正在准备…' : '生成客户端（.exe）'}</Button>
        {#if offText}<span class="text-[11.5px] text-muted-foreground">{offText}</span>{/if}
      {/if}
    </div>
    {#if offClients.length && !isOfflineExe}
      <div class="mt-3 overflow-hidden rounded-lg border border-border">
        <table class="w-full text-left text-[11.5px]">
          <thead class="bg-muted/50 text-muted-foreground">
            <tr>
              <th class="px-2.5 py-1.5 font-medium">生成时间</th>
              <th class="px-2.5 py-1.5 font-medium">账号</th>
              <th class="px-2.5 py-1.5 font-medium">最后同步</th>
              <th class="px-2.5 py-1.5 font-medium">状态</th>
              <th class="px-2.5 py-1.5"></th>
            </tr>
          </thead>
          <tbody>
            {#each offClients as c (c.id)}
              <tr class="border-t border-border/70">
                <td class="px-2.5 py-1.5 text-foreground/80">{whenText(c.created_at)}</td>
                <td class="px-2.5 py-1.5 text-foreground/80">{c.user_name || c.username || '—'}（{c.username || ''}）</td>
                <td class="px-2.5 py-1.5 text-foreground/80">{c.last_sync_at ? whenText(c.last_sync_at) : '从未'}</td>
                <td class="px-2.5 py-1.5">{#if c.revoked_at}<span class="text-destructive">已吊销</span>{:else}<span class="text-success">有效</span>{/if}</td>
                <td class="px-2.5 py-1.5 text-right">
                  {#if !c.revoked_at}<Button variant="ghost" size="xs" onclick={() => revokeOffClient(c)}>吊销</Button>{/if}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </Card>

  <Card class="mt-3.5" title="关于">
    <div class="text-[12px] leading-relaxed text-muted-foreground">
      CRM系统 v{version} · Node.js 22 + SQLite · 数据目录 data/（app.db 与 files/）<br />
      建议每天备份 data 目录；部署到 NAS 用 Docker 挂载 /app/data 即可。
    </div>
  </Card>

  {#if pickFor}
    <Dialog title="从章库选择电子章" wide onclose={() => (pickFor = null)}>
      <p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground">
        点一枚章，设为「{pickFor.short_name || pickFor.name}」的内置电子章；报表/合同生成器会自动用它。
      </p>
      <div class="mt-2.5 grid max-h-[420px] grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-2.5 overflow-auto thin-scroll">
        {#each stampList as s (s.id)}
          <button
            type="button"
            class="rounded-xl border border-border bg-card p-2 text-center transition-colors hover:border-primary/60 hover:bg-primary/5"
            onclick={() => chooseStamp(s)}
          >
            <img class="mx-auto size-[72px] object-contain" src={ctx.fileUrl(s.file_id)} alt="" />
            <div class="mt-1.5 truncate text-[11.5px] text-foreground/80">{s.name || '电子章'}</div>
          </button>
        {/each}
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (pickFor = null)}>取消</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if addOpen}
    <Dialog title="新增公司抬头" onclose={() => (addOpen = false)}>
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div class="space-y-1.5">
          <Label for="nc-code">公司代码（2–6 位大写字母）</Label>
          <Input id="nc-code" placeholder="如 AC" bind:value={nc.code} />
        </div>
        <div class="space-y-1.5">
          <Label for="nc-short">简称</Label>
          <Input id="nc-short" placeholder="如 安驰" bind:value={nc.short_name} />
        </div>
        <div class="space-y-1.5 sm:col-span-2">
          <Label for="nc-name">公司全称</Label>
          <Input id="nc-name" placeholder="如 苏州安驰电子科技有限公司" bind:value={nc.name} />
        </div>
        <div class="space-y-1.5">
          <Label for="nc-rep">代表人</Label>
          <Input id="nc-rep" bind:value={nc.rep} />
        </div>
        <div class="space-y-1.5">
          <Label for="nc-phone">电话</Label>
          <Input id="nc-phone" bind:value={nc.phone} />
        </div>
        <div class="space-y-1.5">
          <Label for="nc-fax">传真</Label>
          <Input id="nc-fax" bind:value={nc.fax} />
        </div>
        <div class="space-y-1.5 sm:col-span-2">
          <Label for="nc-addr">地址</Label>
          <Input id="nc-addr" bind:value={nc.addr} />
        </div>
      </div>
      <p class="mt-2.5 text-[11.5px] text-muted-foreground">创建后在卡片里上传 Logo、设置内置电子章。</p>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (addOpen = false)}>取消</Button>
        <Button onclick={createCompany}>创建</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if bkListOpen}
    <Dialog title="备份记录" wide onclose={() => (bkListOpen = false)}>
      <p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] text-muted-foreground">
        数据库保留 14 天每天一份 + 12 周 + 12 月；附件镜像是全量一份，恢复时自动补回缺失文件。
      </p>
      <div class="mt-2 divide-y divide-border/70">
        {#each bkItems as it (it.name)}
          <div class="flex items-center gap-2.5 py-2.5">
            <div class="min-w-0 flex-1">
              <div class="text-[12.5px] font-medium text-foreground">{ctx.dt(it.at)}</div>
              <div class="mt-0.5 truncate text-[11.5px] text-muted-foreground">{it.name} · {bytes(it.size)}</div>
            </div>
            <Button variant="outline" size="xs" onclick={() => bkDownload(it.name)}>下载</Button>
            <Button variant="outline" size="xs" onclick={() => restoreFrom(it.name)}>恢复</Button>
          </div>
        {:else}
          <p class="py-3 text-[12px] text-muted-foreground">还没有备份</p>
        {/each}
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (bkListOpen = false)}>关闭</Button>
      {/snippet}
    </Dialog>
  {/if}

  {#if pwdWarnOpen}
    <Dialog title={`还有 ${noPwdUsers} 个成员没设密码`} onclose={() => (pwdWarnOpen = false)}>
      <div class="space-y-3 text-[13px] leading-relaxed text-foreground/85">
        <p>
          切换到「需要密码登录」后，这 <b class="text-foreground">{noPwdUsers}</b> 个成员第一次登录时，输入用户名会被要求先设置一个新密码，设好即可进入；之后就用该密码登录。
        </p>
        <ul class="list-disc space-y-1 pl-5 text-[12px] text-muted-foreground">
          <li>想提前处理：到「用户管理」点「为 N 个未设密码成员生成初始密码」，把初始密码分发给本人。</li>
          <li>切换前已经在浏览器里登录的旧会话也会失效，需要重新输入密码登录。</li>
        </ul>
      </div>
      {#snippet footer()}
        <Button variant="outline" onclick={() => (pwdWarnOpen = false)}>知道了</Button>
        <Button
          onclick={() => {
            pwdWarnOpen = false;
            location.hash = '#/users';
          }}>去用户管理</Button
        >
      {/snippet}
    </Dialog>
  {/if}
</div>
