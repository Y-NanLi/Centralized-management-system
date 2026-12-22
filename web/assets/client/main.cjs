/* 由 tools/client/build.mjs 从 tools/client/entry.mjs 打包生成（离线客户端），改源码请改 src/ 或 tools/client/ 后执行 npm run build:client，不要直接改本文件 */
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// tools/client/entry.mjs
var import_node_fs2 = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var import_node_os = __toESM(require("node:os"), 1);
var import_node_crypto = __toESM(require("node:crypto"), 1);
var import_node_child_process = require("node:child_process");
var import_node_module = require("node:module");
var sea = __toESM(require("node:sea"), 1);

// src/offline/pack.js
var import_node_zlib = __toESM(require("node:zlib"), 1);
function unpackEntries(gz) {
  const buf = import_node_zlib.default.gunzipSync(gz);
  const out = [];
  let off = 0;
  while (off + 512 <= buf.length) {
    const h = buf.subarray(off, off + 512);
    if (h.every((b) => b === 0)) break;
    const name = h.subarray(0, 100).toString("utf8").replace(/\0+$/, "");
    const sizeRaw = h.subarray(124, 136).toString("ascii").replace(/\0.*$/, "").trim();
    const size = parseInt(sizeRaw, 8) || 0;
    const data = Buffer.from(buf.subarray(off + 512, off + 512 + size));
    if (name) out.push({ name, data });
    off += 512 + Math.ceil(size / 512) * 512;
  }
  return out;
}

// src/offline/trailer.js
var import_node_fs = __toESM(require("node:fs"), 1);
var TRAILER_MAGIC = "CRMOFF01";
var TRAILER_SIZE = 16;
function readTrailer(file = process.execPath) {
  const fd = import_node_fs.default.openSync(file, "r");
  try {
    const size = import_node_fs.default.fstatSync(fd).size;
    if (size < TRAILER_SIZE) return null;
    const foot = Buffer.alloc(TRAILER_SIZE);
    import_node_fs.default.readSync(fd, foot, 0, TRAILER_SIZE, size - TRAILER_SIZE);
    if (foot.subarray(8, 16).toString("ascii") !== TRAILER_MAGIC) return null;
    const payloadLength = foot.readUInt32BE(0);
    const configLength = foot.readUInt32BE(4);
    const configOffset = size - TRAILER_SIZE - configLength;
    const payloadOffset = configOffset - payloadLength;
    if (configOffset < 0 || payloadOffset < 0) return null;
    const cfgBuf = Buffer.alloc(configLength);
    import_node_fs.default.readSync(fd, cfgBuf, 0, configLength, configOffset);
    let config = {};
    try {
      config = JSON.parse(cfgBuf.toString("utf8"));
    } catch {
      config = {};
    }
    return { config, payloadOffset, payloadLength };
  } finally {
    import_node_fs.default.closeSync(fd);
  }
}
function readPayload(file = process.execPath) {
  const t = readTrailer(file);
  if (!t || !t.payloadLength) return null;
  const fd = import_node_fs.default.openSync(file, "r");
  try {
    const buf = Buffer.alloc(t.payloadLength);
    let got = 0;
    while (got < t.payloadLength) {
      const n = import_node_fs.default.readSync(fd, buf, got, t.payloadLength - got, t.payloadOffset + got);
      if (n <= 0) break;
      got += n;
    }
    return got === t.payloadLength ? buf : buf.subarray(0, got);
  } finally {
    import_node_fs.default.closeSync(fd);
  }
}

// tools/client/entry.mjs
function openBrowser(url) {
  try {
    if (process.platform === "win32") {
      (0, import_node_child_process.spawn)("cmd.exe", ["/c", "start", "", url], { detached: true, stdio: "ignore", windowsHide: true }).unref();
    } else if (process.platform === "darwin") {
      (0, import_node_child_process.spawn)("open", [url], { detached: true, stdio: "ignore" }).unref();
    } else {
      (0, import_node_child_process.spawn)("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
    }
  } catch {
  }
}
function redirectLogTo(file) {
  try {
    const fd = import_node_fs2.default.openSync(file, "a");
    const write = (chunk, enc, cb) => {
      try {
        import_node_fs2.default.writeSync(fd, typeof chunk === "string" ? Buffer.from(chunk) : chunk);
      } catch {
      }
      if (typeof enc === "function") enc();
      else if (typeof cb === "function") cb();
      return true;
    };
    process.stdout.write = write;
    process.stderr.write = write;
  } catch {
  }
}
function safeRel(name) {
  return String(name || "").replace(/\\/g, "/").split("/").filter((p) => p && p !== "." && p !== "..").join(import_node_path.default.sep);
}
function verGt(a, b) {
  const pa = String(a || "").split(".").map((x) => parseInt(x, 10) || 0);
  const pb = String(b || "").split(".").map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < 3; i++) {
    const x = pa[i] || 0, y = pb[i] || 0;
    if (x !== y) return x > y;
  }
  return false;
}
function seaAssetBuffer(key) {
  try {
    const v = sea.getAsset(key, "binary");
    if (v instanceof ArrayBuffer) return Buffer.from(v);
    if (ArrayBuffer.isView(v)) return Buffer.from(v.buffer, v.byteOffset, v.byteLength);
    if (typeof v === "string") return Buffer.from(v, "utf8");
  } catch {
  }
  return Buffer.from(sea.getAsset(key));
}
async function probeOffline(port) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/offline/ping`, { signal: AbortSignal.timeout(1200) });
    if (!r.ok) return false;
    const j = await r.json().catch(() => null);
    return !!(j && j.ok && j.data && j.data.offline === true);
  } catch {
    return false;
  }
}
async function detachHidden(home, wantBase = "") {
  if (process.platform !== "win32") return false;
  if (process.env.CRM_NO_HIDE === "1") return false;
  if (process.env.CRM_CLIENT_HIDDEN === "1") return false;
  const lock = import_node_path.default.join(home, "start.lock");
  const runFile = import_node_path.default.join(home, "run.json");
  const readRun = () => {
    try {
      return JSON.parse(import_node_fs2.default.readFileSync(runFile, "utf8")) || null;
    } catch {
      return null;
    }
  };
  const waitGone = async (pid, ms = 5e3) => {
    const t0 = Date.now();
    while (Date.now() - t0 < ms) {
      let alive = false;
      try {
        process.kill(pid, 0);
        alive = true;
      } catch {
        alive = false;
      }
      if (!alive) return true;
      await new Promise((r) => setTimeout(r, 300));
    }
    return false;
  };
  const stopOld = async (run) => {
    try {
      process.kill(run.pid);
    } catch {
    }
    if (!await waitGone(run.pid)) {
      try {
        if (process.platform === "win32") (0, import_node_child_process.spawnSync)("taskkill", ["/PID", String(run.pid), "/T", "/F"]);
      } catch {
      }
    }
    try {
      import_node_fs2.default.rmSync(runFile, { force: true });
    } catch {
    }
    await new Promise((r) => setTimeout(r, 300));
  };
  const running = async () => {
    const run = readRun();
    if (!run || !run.port) return null;
    if (!await probeOffline(run.port)) return null;
    const runBase = String(run.base || run.version || "");
    if (wantBase && runBase && runBase !== wantBase) {
      console.log(`\u53D1\u73B0\u65E7\u7248\u672C\u5BA2\u6237\u7AEF\u5728\u8FD0\u884C\uFF08v${runBase} \u2192 v${wantBase}\uFF09\uFF0C\u6B63\u5728\u5207\u6362\u5230\u65B0\u7248\u672C\u2026`);
      await stopOld(run);
      return null;
    }
    return run;
  };
  const openExisting = (run) => {
    if (process.env.CRM_NO_OPEN !== "1") openBrowser(`http://127.0.0.1:${run.port}/`);
    return "running";
  };
  const already = await running();
  if (already) return openExisting(already);
  for (let attempt = 0; attempt < 2; attempt++) {
    let gotLock = false;
    try {
      import_node_fs2.default.mkdirSync(home, { recursive: true });
      import_node_fs2.default.writeFileSync(lock, String(process.pid), { flag: "wx" });
      gotLock = true;
    } catch {
      gotLock = false;
    }
    if (gotLock) {
      const again = await running();
      if (again) {
        try {
          import_node_fs2.default.rmSync(lock, { force: true });
        } catch {
        }
        return openExisting(again);
      }
      const child = (0, import_node_child_process.spawn)(process.execPath, [], {
        detached: true,
        stdio: "ignore",
        windowsHide: true,
        env: { ...process.env, CRM_CLIENT_HIDDEN: "1" }
      });
      child.unref();
      return "detached";
    }
    const t0 = Date.now();
    while (Date.now() - t0 < 25e3) {
      const run = await running();
      if (run) return openExisting(run);
      let hasLock = true;
      try {
        import_node_fs2.default.statSync(lock);
      } catch {
        hasLock = false;
      }
      if (!hasLock) break;
      await new Promise((r) => setTimeout(r, 400));
    }
    try {
      import_node_fs2.default.rmSync(lock, { force: true });
    } catch {
    }
  }
  return false;
}
function unpackPackTo(gzBuf, destDir) {
  let n = 0;
  for (const e of unpackEntries(gzBuf)) {
    const rel = safeRel(e.name);
    if (!rel) continue;
    const dest = import_node_path.default.join(destDir, rel);
    import_node_fs2.default.mkdirSync(import_node_path.default.dirname(dest), { recursive: true });
    import_node_fs2.default.writeFileSync(dest, e.data);
    n++;
  }
  return n;
}
function replaceAppDir(appDir, gzBuf) {
  const staging = appDir + ".new";
  import_node_fs2.default.rmSync(staging, { recursive: true, force: true });
  import_node_fs2.default.mkdirSync(staging, { recursive: true });
  const n = unpackPackTo(gzBuf, staging);
  import_node_fs2.default.rmSync(appDir, { recursive: true, force: true });
  import_node_fs2.default.renameSync(staging, appDir);
  return n;
}
function readHot(appDir) {
  try {
    const j = JSON.parse(import_node_fs2.default.readFileSync(import_node_path.default.join(appDir, "hot.json"), "utf8").replace(/^\uFEFF/, "")) || null;
    return j && j.from && j.to ? j : null;
  } catch {
    return null;
  }
}
async function resolveAppContent(cfg, appDir) {
  const baseVer = String(cfg.version || "");
  const hot = readHot(appDir);
  const diskHotOk = !!(hot && hot.from === baseVer && hot.to && import_node_fs2.default.existsSync(import_node_path.default.join(appDir, "app.cjs")) && import_node_fs2.default.existsSync(import_node_path.default.join(appDir, "web", "index.html")) && import_node_fs2.default.existsSync(import_node_path.default.join(appDir, "VERSION")));
  const srv = String(cfg.server_url || "").replace(/\/+$/, "");
  if (srv && cfg.client_key) {
    try {
      const hdr = { "x-client-key": String(cfg.client_key) };
      const mr = await fetch(srv + "/api/offline/hot/manifest", { headers: hdr, signal: AbortSignal.timeout(2500) });
      if (mr.ok) {
        const mj = await mr.json().catch(() => null);
        const m = mj && mj.ok ? mj.data : null;
        if (m && m.version && m.sha256 && verGt(m.version, baseVer)) {
          if (diskHotOk && hot.to === m.version) return { version: String(hot.to), via: "hot-cache" };
          console.log(`\u53D1\u73B0\u670D\u52A1\u5668\u65B0\u7248\u672C v${m.version}\uFF08\u5F53\u524D exe v${baseVer}\uFF09\uFF0C\u6B63\u5728\u70ED\u66F4\u65B0\u2026`);
          const pr = await fetch(srv + "/api/offline/hot/pack", { headers: hdr, signal: AbortSignal.timeout(18e4) });
          if (pr.ok) {
            const buf = Buffer.from(await pr.arrayBuffer());
            const sha = import_node_crypto.default.createHash("sha256").update(buf).digest("hex");
            if (sha === String(m.sha256).toLowerCase()) {
              const n = replaceAppDir(appDir, buf);
              import_node_fs2.default.writeFileSync(import_node_path.default.join(appDir, "hot.json"), JSON.stringify({ from: baseVer, to: String(m.version), sha256: sha, at: (/* @__PURE__ */ new Date()).toISOString() }));
              console.log(`\u70ED\u66F4\u65B0\u5B8C\u6210\uFF1Av${baseVer} \u2192 v${m.version}\uFF08${n} \u4E2A\u6587\u4EF6\uFF09`);
              return { version: String(m.version), via: "hot" };
            }
            console.log("\u70ED\u66F4\u65B0\u5305\u6821\u9A8C\u4E0D\u4E00\u81F4\uFF0C\u7EE7\u7EED\u7528\u5F53\u524D\u7248\u672C");
          } else {
            console.log("\u70ED\u66F4\u65B0\u5305\u4E0B\u8F7D\u5931\u8D25 HTTP " + pr.status + "\uFF0C\u7EE7\u7EED\u7528\u5F53\u524D\u7248\u672C");
          }
        }
      }
    } catch (e) {
      console.log("\u68C0\u67E5\u70ED\u66F4\u65B0\u5931\u8D25\uFF08\u4E0D\u5F71\u54CD\u4F7F\u7528\uFF09\uFF1A" + (e && e.message));
    }
  }
  if (diskHotOk) return { version: String(hot.to), via: "hot-cache" };
  const verFile = import_node_path.default.join(appDir, "VERSION");
  let diskVer = "";
  try {
    diskVer = import_node_fs2.default.readFileSync(verFile, "utf8").trim();
  } catch {
    diskVer = "";
  }
  const complete = diskVer === baseVer && import_node_fs2.default.existsSync(import_node_path.default.join(appDir, "app.cjs")) && import_node_fs2.default.existsSync(import_node_path.default.join(appDir, "web", "index.html")) && import_node_fs2.default.existsSync(import_node_path.default.join(appDir, "src", "data", "quotes.json"));
  if (!complete) {
    const keys = typeof sea.getAssetKeys === "function" ? sea.getAssetKeys() : [];
    if (!keys.includes("app.pack")) {
      console.error("exe \u5185\u6CA1\u6709\u5185\u5D4C\u8D44\u6E90\uFF08app.pack\uFF09\uFF0C\u6587\u4EF6\u53EF\u80FD\u635F\u574F\u3002\u8BF7\u91CD\u65B0\u751F\u6210\u5BA2\u6237\u7AEF\u3002");
      process.exit(1);
    }
    try {
      const gz = seaAssetBuffer("app.pack");
      const n = replaceAppDir(appDir, gz);
      console.log(`\u5DF2\u89E3\u538B\u5185\u5D4C\u524D\u7AEF\u4E0E\u670D\u52A1\u7AEF\u8D44\u6E90\uFF1Av${baseVer}\uFF08${n} \u4E2A\u6587\u4EF6\uFF09`);
    } catch (e) {
      console.error("\u89E3\u538B\u5BA2\u6237\u7AEF\u8D44\u6E90\u5931\u8D25\uFF1A" + (e && e.message) + "\uFF08\u5982\u679C\u5BA2\u6237\u7AEF\u6B63\u5728\u8FD0\u884C\uFF0C\u8BF7\u5148\u5173\u6389\u65E7\u7A97\u53E3\u518D\u5F00\uFF09");
      process.exit(1);
    }
  }
  return { version: baseVer, via: "embedded" };
}
async function main() {
  const exePath = process.execPath;
  const home = process.env.CRM_CLIENT_HOME || import_node_path.default.join(process.env.LOCALAPPDATA || import_node_path.default.join(import_node_os.default.homedir(), "AppData", "Local"), "CRM\u79BB\u7EBF\u5BA2\u6237\u7AEF");
  const dataDir = import_node_path.default.join(home, "data");
  const appDir = import_node_path.default.join(home, "app");
  import_node_fs2.default.mkdirSync(dataDir, { recursive: true });
  import_node_fs2.default.mkdirSync(appDir, { recursive: true });
  const tr = readTrailer(exePath);
  if (!tr || !tr.config || tr.config.kind !== "crm-offline-client") {
    console.error("\u8FD9\u4E2A exe \u91CC\u6CA1\u6709\u79BB\u7EBF\u5BA2\u6237\u7AEF\u914D\u7F6E\u3002\u8BF7\u56DE\u5230\u7CFB\u7EDF\u7F51\u9875\u91CD\u65B0\u70B9\u300C\u751F\u6210\u5BA2\u6237\u7AEF\u300D\u4E0B\u8F7D\u3002");
    process.exit(1);
  }
  const cfg = tr.config;
  const baseVer = String(cfg.version || "");
  const det = await detachHidden(home, baseVer);
  if (det) process.exit(0);
  const hidden = process.env.CRM_CLIENT_HIDDEN === "1";
  const lockFile = import_node_path.default.join(home, "start.lock");
  const runFile = import_node_path.default.join(home, "run.json");
  const cleanupRun = () => {
    try {
      const run = JSON.parse(import_node_fs2.default.readFileSync(runFile, "utf8"));
      if (run && run.pid === process.pid) import_node_fs2.default.rmSync(runFile, { force: true });
    } catch {
    }
    try {
      if (import_node_fs2.default.readFileSync(lockFile, "utf8") === String(process.pid)) import_node_fs2.default.rmSync(lockFile, { force: true });
    } catch {
    }
  };
  process.on("exit", cleanupRun);
  if (hidden) redirectLogTo(import_node_path.default.join(home, "client.log"));
  const cfgFile = import_node_path.default.join(dataDir, "client.json");
  let old = {};
  try {
    old = JSON.parse(import_node_fs2.default.readFileSync(cfgFile, "utf8").replace(/^\uFEFF/, "")) || {};
  } catch {
    old = {};
  }
  const exeIsNewer = !old.generated_at || String(cfg.generated_at || "") > String(old.generated_at);
  const serverUrl = (exeIsNewer ? cfg.server_url || old.server_url : old.server_url || cfg.server_url) || "";
  const content = await resolveAppContent({ ...cfg, server_url: serverUrl }, appDir);
  const effectiveVer = content.version || baseVer;
  const appCjs = import_node_path.default.join(appDir, "app.cjs");
  if (!import_node_fs2.default.existsSync(appCjs)) {
    console.error("\u5BA2\u6237\u7AEF\u670D\u52A1\u7AEF\u6587\u4EF6\u7F3A\u5931\uFF08app.cjs\uFF09\uFF0C\u8BF7\u91CD\u65B0\u751F\u6210\u5BA2\u6237\u7AEF\u3002");
    process.exit(1);
  }
  if (!import_node_fs2.default.existsSync(import_node_path.default.join(dataDir, "app.db"))) {
    const payload = readPayload(exePath);
    if (!payload) {
      console.error("exe \u5185\u6CA1\u6709\u6570\u636E\u5FEB\u7167\uFF0C\u65E0\u6CD5\u521D\u59CB\u5316\u672C\u5730\u6570\u636E\u3002\u8BF7\u91CD\u65B0\u751F\u6210\u5BA2\u6237\u7AEF\u3002");
      process.exit(1);
    }
    console.log("\u9996\u6B21\u542F\u52A8\uFF1A\u6B63\u5728\u89E3\u538B\u5185\u7F6E\u6570\u636E\u5FEB\u7167\u2026");
    for (const e of unpackEntries(payload)) {
      const rel = safeRel(e.name);
      if (!rel) continue;
      const dest = import_node_path.default.join(dataDir, rel);
      import_node_fs2.default.mkdirSync(import_node_path.default.dirname(dest), { recursive: true });
      import_node_fs2.default.writeFileSync(dest, e.data);
    }
  }
  const clientCfg = {
    server_url: serverUrl,
    client_key: cfg.client_key || old.client_key || "",
    user_id: cfg.user_id || old.user_id || null,
    user_name: cfg.user_name || old.user_name || "",
    username: cfg.username || old.username || "",
    role: cfg.role || old.role || "",
    version: baseVer,
    generated_at: cfg.generated_at || "",
    since: old.since || cfg.generated_at || "",
    last_sync: old.last_sync || null,
    last_result: old.last_result || null
  };
  import_node_fs2.default.writeFileSync(cfgFile, JSON.stringify(clientCfg, null, 2));
  const req = (0, import_node_module.createRequire)(import_node_path.default.join(appDir, "_loader.cjs"));
  const app = req(appCjs);
  const started = await app.startApp({ home, dataDir, appDir, runFile, lockFile, version: effectiveVer, baseVersion: baseVer });
  const url = started.url;
  console.log("");
  console.log(`  CRM \u79BB\u7EBF\u5BA2\u6237\u7AEF v${effectiveVer} \u5DF2\u542F\u52A8\uFF08${(/* @__PURE__ */ new Date()).toLocaleString()}\uFF09${content.via === "embedded" ? "" : `\uFF08\u70ED\u66F4\u65B0\uFF0Cexe \u81EA\u5E26 v${baseVer}\uFF09`}`);
  console.log(`  \u672C\u673A\u5730\u5740\uFF1A${url}`);
  console.log(`  \u767B\u5F55\u8D26\u53F7\uFF1A${cfg.username || ""}\uFF08${cfg.user_name || ""}\uFF09`);
  console.log(`  \u6570\u636E\u76EE\u5F55\uFF1A${dataDir}`);
  console.log(`  \u540C\u6B65\u670D\u52A1\u5668\uFF1A${clientCfg.server_url || "(\u672A\u914D\u7F6E)"}`);
  console.log("  \u670D\u52A1\u5668\u5728\u7EBF\u65F6\u76F4\u63A5\u4F7F\u7528\u4E91\u7AEF\u6570\u636E\uFF1B\u8FDE\u4E0D\u4E0A\u65F6\u81EA\u52A8\u5207\u5230\u672C\u673A\u6570\u636E\uFF0C\u6062\u590D\u5728\u7EBF\u540E\u81EA\u52A8\u4E0A\u4F20\u79BB\u7EBF\u6539\u52A8\u5E76\u5207\u56DE\u4E91\u7AEF\u3002");
  console.log("  \u8981\u9000\u51FA\u5BA2\u6237\u7AEF\uFF1A\u70B9\u72B6\u6001\u6761\u4E0A\u7684\u300C\u9000\u51FA\u300D\uFF0C\u6216\u5728\u4EFB\u52A1\u7BA1\u7406\u5668\u91CC\u7ED3\u675F\u672C\u8FDB\u7A0B\u3002");
  console.log("");
  if (process.env.CRM_NO_OPEN !== "1") openBrowser(url);
}
main().catch((e) => {
  console.error("\u542F\u52A8\u5931\u8D25\uFF1A", e);
  process.exit(1);
});
