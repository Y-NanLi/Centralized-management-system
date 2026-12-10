/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, i as if_block, b as append, c as pop, d as push, f as from_html, e as set, j as child, g as get, m as sibling, r as reset, k as delegate, C as Card, l as first_child, B as Button, v as next, w as text, o as only_child, t as template_effect, q as set_text, y as comment, n as each, z as clsx, A as cn, E as set_class, h as user_derived, G as set_attribute, K as to_array, M as index, F as delegated, J as event, x as set_style } from "./mount.js";
import { h as html } from "./html.js";
import { b as bind_this } from "./this.js";
import { B as Badge } from "./badge.js";
import { S as Select } from "./select.js";
import { D as Dialog } from "./dialog.js";
import { T as Textarea } from "./textarea.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, d as tdRightCls, a as thCls, t as tableCls, b as thRightCls } from "./table.js";
var root = from_html(`<option> </option>`);
var root_1 = from_html(`<!> <!> <!> <!>`, 1);
var root_2 = from_html(`<div class="flex flex-wrap items-start gap-3"><!> <div class="min-w-0 flex-1"><div class="flex flex-wrap items-baseline gap-2"><span> </span> <h1 class="font-mono text-[20px] font-semibold tracking-tight text-foreground"> </h1> <!> <!></div> <div class="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted-foreground"><span>客户 <b class="font-medium text-foreground"> </b></span> <span>日期 <b class="font-medium tabular-nums text-foreground"> </b></span> <span>金额 <b class="font-medium tabular-nums text-foreground"> </b></span> <span>主体 <b class="font-medium text-foreground"> </b></span> <span>制单 <b class="font-medium text-foreground"> </b></span></div></div> <div class="flex flex-wrap items-center justify-end gap-2"><!> <!> <!> <!> <!> <!> <!> <!></div></div>`);
var root_3 = from_html(`<div class="mt-3 flex items-start gap-2.5 rounded-lg border border-warning/30 bg-warning/8 px-3.5 py-2.5"><svg class="mt-0.5 size-4 shrink-0 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="10" rx="2"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path></svg> <div class="text-[12px] leading-relaxed"><b class="text-foreground">关键内容已锁定</b> <p class="mt-0.5 text-muted-foreground"> </p></div></div>`);
var root_4 = from_html(`<div role="button" tabindex="0"><div class="flow-main"><b> </b><span class="st"> </span></div> <span class="n"> </span></div>`);
var root_5 = from_html(`<div class="chain-graph"><svg class="chain-links" aria-hidden="true"><defs><marker id="chainArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7" fill="#9aa7b8" stroke="none"></path></marker></defs><!></svg> <!></div>`);
var root_6 = from_html(`<span class="text-[12px] text-muted-foreground">此单据还没有上下游关联</span>`);
var root_7 = from_html(`<div class="min-w-0"><div class="text-[11px] text-muted-foreground"> </div> <div class="truncate text-[12.5px] text-foreground"> </div></div>`);
var root_8 = from_html(`<div class="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-3"></div>`);
var root_9 = from_html(`<div class="p-4"><!></div>`);
var root_10 = from_html(`<th>单位</th>`);
var root_11 = from_html(`<th>单价</th> <th>金额</th>`, 1);
var root_12 = from_html(`<td> </td>`);
var root_13 = from_html(`<td> </td> <td> </td>`, 1);
var root_14 = from_html(`<tr><td></td><td> </td><td> </td><td> </td><!></tr>`);
var root_15 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>#</th><th>品名</th><th>规格型号</th><th>数量</th><!></tr></thead><tbody></tbody></table></div>`);
var root_16 = from_html(`<div class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/40 px-4 py-2.5"><span class="text-[12px] text-muted-foreground"> </span> <span class="text-[12.5px] text-foreground/80">合计 <span class="ml-1.5 text-[16px] font-bold tabular-nums text-foreground"> </span></span></div>`);
var root_17 = from_html(`<div class="border-t border-border px-4 py-2.5 text-[12px] text-muted-foreground"> </div>`);
var root_18 = from_html(`<div class="flex items-center gap-2 border-b border-border px-4 py-3"><span class="text-[13px] font-semibold text-foreground">明细</span> <!></div> <!> <!> <!>`, 1);
var root_19 = from_html(`<div class="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2"><div class="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground"> </div> <div class="min-w-0 flex-1"><div class="truncate text-[12.5px] text-foreground"> </div> <div class="text-[11px] tabular-nums text-muted-foreground"> </div></div> <!> <!> <!></div>`);
var root_20 = from_html(`<div class="space-y-1.5"></div> <div role="button" tabindex="0">点击或拖入文件上传（单个 ≤ 100MB）</div> <input type="file" multiple="" hidden=""/>`, 1);
var root_21 = from_html(`<!> <!> <div class="chain mt-3.5"><!></div> <!> <!> <!>`, 1);
var root_22 = from_html(`<!> <!>`, 1);
var root_23 = from_html(`<p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] leading-relaxed text-muted-foreground"> </p> <div class="mt-3"><!></div>`, 1);
var root_24 = from_html(`<div class="space-y-2 text-[13px] leading-relaxed text-foreground/85"><p>当前业务链已经有 <b class="text-foreground"> </b> 张送货单，再生成会多出一张直接挂在报价单下的送货单。</p> <p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground">继续生成时，新送货单会自动使用一个未占用编号，不会重复占用已有单号。</p></div>`);
var root_25 = from_html(`<!> <!> <!>`, 1);
var root_26 = from_html(`<div class="space-y-2 text-[13px] leading-relaxed text-foreground/85"><p> <b class="text-foreground"> </b> <b class="font-mono text-foreground"> </b>。</p> <ul class="space-y-1 rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground"><li><b class="text-foreground">覆盖</b>：保留原编号，用当前单据内容替换最近一张。</li> <li><b class="text-foreground">另存</b> </li></ul></div>`);
var root_27 = from_html(`<div class="ui-v2"><!> <!> <!> <!></div>`);
function Doc($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const id = untrack(() => $$props.params.get("id"));
  let d = state(null);
  let chainData = state(null);
  let error = state("");
  let loading = state(true);
  let remarkOpen = state(false);
  let remarkVal = state("");
  let dupOpen = state(false);
  let dupList = state(proxy([]));
  let dupTo = state("");
  let existOpen = state(false);
  let existList = state(proxy([]));
  let existTo = state("");
  let existLabel = state("");
  let dragOn = state(false);
  let fileInput = state(void 0);
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const [doc, chain2] = await Promise.all([
        $$props.ctx.api("/documents/" + id),
        $$props.ctx.api("/documents/" + id + "/chain")
      ]);
      set(d, doc, true);
      set(chainData, chain2, true);
    } catch (e) {
      set(error, String(e?.message || e || "加载失败"), true);
    } finally {
      set(loading, false);
      $$props.onReady?.();
    }
  }
  user_effect(() => {
    load();
  });
  const p = user_derived(() => get(d) && get(d).payload || {});
  const items = user_derived(() => get(p).items || []);
  const shownItems = user_derived(() => get(items).filter((it) => it.name || it.spec));
  function isRefRow(it) {
    return !!(it && it.ref && it.ref.at);
  }
  function rowPrice(it) {
    return isRefRow(it) ? 0 : Number(it.price) || 0;
  }
  const amount = user_derived(() => get(shownItems).reduce((s, it) => s + (Number(it.qty) || 0) * rowPrice(it), 0));
  const isWh = user_derived(() => get(me)?.role === "warehouse");
  const w = user_derived(() => get(d) && get(d).warehouse_status || "none");
  const wLabel = user_derived(() => ({
    none: "未提交",
    pending: "待仓库接收",
    received: "仓库处理中",
    done: "仓库已完成"
  })[get(w)] || get(w));
  const wVariant = user_derived(() => get(w) === "done" ? "success" : get(w) === "received" ? "info" : get(w) === "pending" ? "warning" : "secondary");
  const isMine = user_derived(() => !!get(d) && Number(get(d).owner_id) === Number(get(me)?.id));
  const canOwn = user_derived(() => get(isMine) || get(me)?.role === "admin");
  const canConvertContract = user_derived(() => !!get(d) && get(d).type === "quote" && get(canOwn));
  const canConvertDelivery = user_derived(() => !!get(d) && (get(d).type === "quote" || get(d).type === "contract") && get(canOwn));
  const canEdit = user_derived(() => !!get(d) && (get(isWh) ? get(w) === "received" : get(canOwn) && get(w) === "none" && !get(d).locked));
  const canStatus = user_derived(() => get(canOwn) && get(me)?.role !== "warehouse");
  const canEditRemark = user_derived(() => !!get(d) && get(canOwn) && !!get(d).locked && get(d).type !== "delivery");
  const canDelete = user_derived(() => get(canOwn));
  const statusOpts = user_derived(() => {
    if (!get(d)) return [];
    const m = $$props.ctx.state.meta && $$props.ctx.state.meta.statuses || {};
    return m[get(d).type] || [];
  });
  function buildChain(nodesIn, curId, typeLabel, statusLabel) {
    const chainNodes = (nodesIn || []).map((n) => ({ ...n, on: Number(n.id) === Number(curId) }));
    if (!chainNodes.length) chainNodes.push({ id: curId, doc_no: "", type: "", status: "", on: true });
    const chainIds = new Set(chainNodes.map((n) => Number(n.id)));
    const childMap = /* @__PURE__ */ new Map();
    chainNodes.forEach((n) => {
      const parent = Number(n.parent_id);
      if (parent && chainIds.has(parent)) {
        if (!childMap.has(parent)) childMap.set(parent, []);
        childMap.get(parent).push(n);
      }
    });
    const sortById = (a, b) => Number(a.id) - Number(b.id);
    const typeOrder = { quote: 0, contract: 1, delivery: 2 };
    const sortChildren = (a, b) => (typeOrder[a.type] ?? 9) - (typeOrder[b.type] ?? 9) || sortById(a, b);
    const roots = chainNodes.filter((n) => {
      const parent = Number(n.parent_id);
      return !parent || !chainIds.has(parent);
    }).sort(sortById);
    const graphNodes = [];
    let nextRow = 0;
    const chainTypes = new Set(chainNodes.map((n) => n.type));
    const contractCol = chainTypes.has("quote") ? 1 : 0;
    const deliveryCol = chainTypes.has("contract") ? contractCol + 1 : chainTypes.has("quote") ? 1 : 0;
    const stageDepth = (n) => {
      if (n.type === "quote") return 0;
      if (n.type === "contract") return contractCol;
      if (n.type === "delivery") return deliveryCol;
      return (n._depth || 0) + 1;
    };
    const layoutNode = (n, depth) => {
      const kids = (childMap.get(Number(n.id)) || []).slice().sort(sortChildren);
      n._depth = depth;
      n._kids = kids;
      graphNodes.push(n);
      if (!kids.length) {
        n._row = nextRow;
        nextRow += 1;
        return;
      }
      kids.forEach((k) => layoutNode(k, stageDepth(k)));
      n._row = (kids[0]._row + kids[kids.length - 1]._row) / 2;
    };
    roots.forEach((r, i) => {
      if (i) nextRow += 1;
      layoutNode(r, 0);
    });
    const compact = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(max-width:900px)").matches;
    const CARD_W = compact ? 116 : 190;
    const CARD_H = compact ? 60 : 58;
    const GAP_X = compact ? 28 : 86;
    const GAP_Y = compact ? 20 : 22;
    const PAD = compact ? 6 : 8;
    const maxDepth = Math.max(0, ...graphNodes.map((n) => n._depth || 0));
    const rowCount = Math.max(1, nextRow || 1);
    const graphW = PAD * 2 + (maxDepth + 1) * CARD_W + maxDepth * GAP_X;
    const graphH = PAD * 2 + rowCount * CARD_H + (rowCount - 1) * GAP_Y;
    const nodeXY = (n) => ({
      x: PAD + n._depth * (CARD_W + GAP_X),
      y: PAD + n._row * (CARD_H + GAP_Y)
    });
    const edges = graphNodes.flatMap((parent) => parent._kids.map((k) => {
      const a = nodeXY(parent);
      const b = nodeXY(k);
      const x1 = a.x + CARD_W;
      const y1 = a.y + CARD_H / 2;
      const x2 = b.x - 9;
      const y2 = b.y + CARD_H / 2;
      if (parent._kids.length === 1) return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#chainArrow)"/>`;
      const bx = x1 + Math.min(22, GAP_X / 2);
      return `<path d="M${x1} ${y1} H${bx} V${y2} H${x2}" marker-end="url(#chainArrow)"/>`;
    })).join("");
    const cards = graphNodes.map((n) => {
      const xy = nodeXY(n);
      return {
        id: n.id,
        type: n.type,
        doc_no: n.doc_no,
        on: Number(n.id) === Number(curId),
        style: `left:${xy.x}px;top:${xy.y}px;width:${CARD_W}px;height:${CARD_H}px`,
        title: n.type === "quote" || n.type === "contract" ? "单击查看详情，双击进入编辑" : "单击查看详情",
        typeText: typeLabel(n.type),
        statusText: statusLabel(n.type, n.status)
      };
    });
    return {
      hasRoots: roots.length > 0,
      graphW,
      graphH,
      edges,
      cards,
      chainNodes
    };
  }
  const chain = user_derived(() => get(d) ? buildChain(get(chainData)?.nodes || [], get(d).id, $$props.ctx.typeLabel, $$props.ctx.statusLabel) : null);
  function fileMark(f) {
    if (/^image\//.test(f.mime || "")) return "IMG";
    return String((f.name || "").split(".").pop() || "FILE").slice(0, 4).toUpperCase();
  }
  function stampOf(v) {
    return String(v || "").slice(0, 16).replace("T", " ");
  }
  const timers = /* @__PURE__ */ new Map();
  function nodeClick(e, n) {
    if (e.detail > 1) return;
    const old = timers.get(n.id);
    if (old) clearTimeout(old);
    timers.set(n.id, setTimeout(
      () => {
        timers.delete(n.id);
        $$props.ctx.nav("#/doc?id=" + n.id);
      },
      300
    ));
  }
  function nodeDbl(e, n) {
    if (!["quote", "contract"].includes(n.type)) return;
    e.preventDefault();
    const t = timers.get(n.id);
    if (t) {
      clearTimeout(t);
      timers.delete(n.id);
    }
    $$props.ctx.nav("#/doc/edit?id=" + n.id);
  }
  user_effect(() => () => {
    timers.forEach((t) => clearTimeout(t));
    timers.clear();
  });
  function back() {
    if (history.length > 1) history.back();
    else $$props.ctx.nav("#/docs");
  }
  async function changeStatus(e) {
    const v = e.currentTarget.value;
    try {
      await $$props.ctx.api(`/documents/${get(d).id}/status`, { method: "POST", body: { status: v } });
      $$props.ctx.toast("状态已更新");
      await load();
    } catch (err) {
      $$props.ctx.toast(err.message, true);
    }
  }
  async function doPrint() {
    try {
      if (get(d).type === "delivery" && get(isWh) && get(w) === "pending") {
        await $$props.ctx.api(`/documents/${get(d).id}/warehouse`, { method: "POST", body: { action: "receive" } });
        $$props.ctx.toast("已接收，正在打开打印");
      }
      $$props.ctx.nav(`#/doc/edit?id=${get(d).id}&print=1`);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function whAct(action, msg) {
    try {
      await $$props.ctx.api(`/documents/${get(d).id}/warehouse`, { method: "POST", body: { action } });
      $$props.ctx.toast(msg);
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function del() {
    if (!await $$props.ctx.confirmBox("确定删除 " + get(d).doc_no + "？单据会移入回收站，30 天内可恢复。", "移入回收站")) return;
    try {
      await $$props.ctx.api("/documents/" + get(d).id, { method: "DELETE" });
      $$props.ctx.toast("已移入回收站，30 天内可恢复");
      $$props.ctx.nav("#/docs");
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  function openRemark() {
    set(remarkVal, get(d).remark || get(p).remark || "", true);
    set(remarkOpen, true);
  }
  async function saveRemark() {
    try {
      await $$props.ctx.api("/documents/" + get(d).id, { method: "PUT", body: { remark: get(remarkVal) } });
      set(remarkOpen, false);
      $$props.ctx.toast("备注已更新");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function convert(to, mode = "new") {
    try {
      const nd = await $$props.ctx.api(`/documents/${get(d).id}/convert`, { method: "POST", body: { to, mode } });
      $$props.ctx.toast((mode === "overwrite" ? "已覆盖 " : "已生成 ") + nd.doc_no);
      $$props.ctx.nav("#/doc?id=" + nd.id);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  function startConvert(to) {
    const nodes = get(chainData)?.nodes || [];
    const existing = nodes.filter((n) => Number(n.parent_id) === Number(get(d).id) && n.type === to);
    if (!existing.length) {
      const linked = get(d).type === "quote" && to === "delivery" ? nodes.filter((n) => n.type === "delivery") : [];
      if (linked.length) {
        set(dupList, linked, true);
        set(dupTo, to, true);
        set(dupOpen, true);
        return;
      }
      convert(to, "new");
      return;
    }
    set(existList, existing, true);
    set(existTo, to, true);
    set(existLabel, to === "contract" ? "销售合同" : "送货单", true);
    set(existOpen, true);
  }
  async function removeFile(f) {
    if (!await $$props.ctx.confirmBox("从本单据移除该附件？文件仍保留在文件库。")) return;
    try {
      await $$props.ctx.api(`/documents/${get(d).id}/files/${f.id}`, { method: "DELETE" });
      $$props.ctx.toast("已移除");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function upload(files) {
    const arr = Array.from(files || []);
    if (!arr.length) return;
    const fd = new FormData();
    arr.forEach((f) => fd.append("file", f));
    try {
      await $$props.ctx.api("/documents/" + get(d).id + "/files?category=attachment", { method: "POST", body: fd });
      $$props.ctx.toast("已上传 " + arr.length + " 个文件");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  function onPick(e) {
    const input = e.currentTarget;
    const files = input.files;
    input.value = "";
    upload(files);
  }
  function onDrop(e) {
    e.preventDefault();
    set(dragOn, false);
    if (e.dataTransfer && e.dataTransfer.files.length) upload(e.dataTransfer.files);
  }
  const typeTone = {
    quote: "bg-[#2f6fd0]/10 text-[#2f6fd0]",
    contract: "bg-primary/10 text-primary",
    delivery: "bg-success/12 text-success"
  };
  const kvRows = user_derived(() => [
    [
      get(d)?.type === "delivery" ? "收货单位" : "客户",
      get(d)?.customer_name || get(p).customer || "—"
    ],
    [
      "联系人",
      get(p).cust && (get(p).cust.contact || get(p).cust.rep) || get(d)?.customer_contact || "—"
    ],
    [
      "电话",
      get(p).cust && get(p).cust.phone || get(d)?.customer_phone || "—"
    ],
    [
      "地址",
      get(p).cust && get(p).cust.addr || get(d)?.customer_addr || "—"
    ],
    [
      "交货 / 有效期",
      get(p).terms && (get(p).terms.delivery || get(p).terms.validDays) || (get(p).validDays ? get(p).validDays + " 天" : "—")
    ],
    [
      "税率",
      get(p).taxRate != null ? get(p).taxRate + "%" : "—"
    ]
  ]);
  var div = root_27();
  var node = child(div);
  {
    var consequent = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, {
            title: "加载失败",
            get desc() {
              return get(error);
            },
            icon: true
          });
        },
        $$slots: { default: true }
      });
    };
    var consequent_1 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在加载单据…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_21 = ($$anchor2) => {
      var fragment_4 = root_21();
      var node_1 = first_child(fragment_4);
      Card(node_1, {
        children: ($$anchor3, $$slotProps) => {
          var div_1 = root_2();
          var node_2 = child(div_1);
          Button(node_2, {
            variant: "ghost",
            size: "sm",
            class: "shrink-0",
            title: "返回上一页（回到单据中心）",
            onclick: back,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text$1 = text("← 返回");
              append($$anchor4, text$1);
            },
            $$slots: { default: true }
          });
          var div_2 = sibling(node_2, 2);
          var div_3 = child(div_2);
          var span = child(div_3);
          var text_1 = only_child(span, true);
          var h1 = sibling(span, 2);
          var text_2 = only_child(h1, true);
          var node_3 = sibling(h1, 2);
          Badge(node_3, {
            variant: "secondary",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_3 = text();
              template_effect(($0) => set_text(text_3, $0), [
                () => $$props.ctx.statusLabel(get(d).type, get(d).status)
              ]);
              append($$anchor4, text_3);
            },
            $$slots: { default: true }
          });
          var node_4 = sibling(node_3, 2);
          {
            var consequent_2 = ($$anchor4) => {
              Badge($$anchor4, {
                get variant() {
                  return get(wVariant);
                },
                dot: true,
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_4 = text();
                  template_effect(() => set_text(text_4, get(wLabel)));
                  append($$anchor5, text_4);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_4, ($$render) => {
              if (get(d).type === "delivery") $$render(consequent_2);
            });
          }
          reset(div_3);
          var div_4 = sibling(div_3, 2);
          var span_1 = child(div_4);
          var b_1 = sibling(child(span_1));
          var text_5 = only_child(b_1, true);
          reset(span_1);
          var span_2 = sibling(span_1, 2);
          var b_2 = sibling(child(span_2));
          var text_6 = only_child(b_2, true);
          reset(span_2);
          var span_3 = sibling(span_2, 2);
          var b_3 = sibling(child(span_3));
          var text_7 = only_child(b_3);
          reset(span_3);
          var span_4 = sibling(span_3, 2);
          var b_4 = sibling(child(span_4));
          var text_8 = only_child(b_4, true);
          reset(span_4);
          var span_5 = sibling(span_4, 2);
          var b_5 = sibling(child(span_5));
          var text_9 = only_child(b_5, true);
          reset(span_5);
          reset(div_4);
          reset(div_2);
          var div_5 = sibling(div_2, 2);
          var node_5 = child(div_5);
          {
            let $0 = user_derived(() => !get(canStatus));
            let $1 = user_derived(() => get(canStatus) ? "" : "仅制单人可改业务状态");
            Select(node_5, {
              class: "w-[118px]",
              get disabled() {
                return get($0);
              },
              get title() {
                return get($1);
              },
              get value() {
                return get(d).status;
              },
              onchange: changeStatus,
              children: ($$anchor4, $$slotProps2) => {
                var fragment_8 = comment();
                var node_6 = first_child(fragment_8);
                each(node_6, 17, () => get(statusOpts), (s) => s.key, ($$anchor5, s) => {
                  var option = root();
                  var text_10 = only_child(option, true);
                  var option_value = {};
                  template_effect(() => {
                    set_text(text_10, get(s).label);
                    if (option_value !== (option_value = get(s).key)) {
                      option.value = (option.__value = option_value) ?? "";
                    }
                  });
                  append($$anchor5, option);
                });
                append($$anchor4, fragment_8);
              },
              $$slots: { default: true }
            });
          }
          var node_7 = sibling(node_5, 2);
          {
            var consequent_7 = ($$anchor4) => {
              var fragment_9 = root_1();
              var node_8 = first_child(fragment_9);
              {
                var consequent_3 = ($$anchor5) => {
                  Button($$anchor5, {
                    variant: "outline",
                    onclick: async () => {
                      if (await $$props.ctx.confirmBox("把这张送货单交给仓库处理？仓库可以接收、编辑并打印。")) whAct("send", "已提交仓库，等待接收");
                    },
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_11 = text("交仓库");
                      append($$anchor6, text_11);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_8, ($$render) => {
                  if (get(w) === "none" && get(isMine) && get(d).status !== "canceled") $$render(consequent_3);
                });
              }
              var node_9 = sibling(node_8, 2);
              {
                var consequent_4 = ($$anchor5) => {
                  Button($$anchor5, {
                    variant: "outline",
                    onclick: async () => {
                      if (await $$props.ctx.confirmBox("撤回后仓库将看不到这张送货单。")) whAct("withdraw", "已撤回");
                    },
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_12 = text("撤回");
                      append($$anchor6, text_12);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_9, ($$render) => {
                  if (get(w) === "pending" && get(isMine)) $$render(consequent_4);
                });
              }
              var node_10 = sibling(node_9, 2);
              {
                var consequent_5 = ($$anchor5) => {
                  Button($$anchor5, {
                    onclick: () => whAct("receive", "已接收，可编辑和打印"),
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_13 = text("接收");
                      append($$anchor6, text_13);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_10, ($$render) => {
                  if (get(w) === "pending" && get(isWh)) $$render(consequent_5);
                });
              }
              var node_11 = sibling(node_10, 2);
              {
                var consequent_6 = ($$anchor5) => {
                  Button($$anchor5, {
                    onclick: () => whAct("done", "仓库已完成"),
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_14 = text("完成");
                      append($$anchor6, text_14);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_11, ($$render) => {
                  if (get(w) === "received" && get(isWh)) $$render(consequent_6);
                });
              }
              append($$anchor4, fragment_9);
            };
            if_block(node_7, ($$render) => {
              if (get(d).type === "delivery") $$render(consequent_7);
            });
          }
          var node_12 = sibling(node_7, 2);
          {
            var consequent_8 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "outline",
                onclick: () => $$props.ctx.nav(`#/doc/edit?id=${get(d).id}`),
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_15 = text("编辑");
                  append($$anchor5, text_15);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_12, ($$render) => {
              if (get(canEdit)) $$render(consequent_8);
            });
          }
          var node_13 = sibling(node_12, 2);
          {
            var consequent_9 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "outline",
                onclick: openRemark,
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_16 = text("编辑备注");
                  append($$anchor5, text_16);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_13, ($$render) => {
              if (get(canEditRemark)) $$render(consequent_9);
            });
          }
          var node_14 = sibling(node_13, 2);
          Button(node_14, {
            onclick: doPrint,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_17 = text("打印 / PDF");
              append($$anchor4, text_17);
            },
            $$slots: { default: true }
          });
          var node_15 = sibling(node_14, 2);
          {
            var consequent_10 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "outline",
                onclick: () => startConvert("contract"),
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_18 = text("转合同");
                  append($$anchor5, text_18);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_15, ($$render) => {
              if (get(canConvertContract)) $$render(consequent_10);
            });
          }
          var node_16 = sibling(node_15, 2);
          {
            var consequent_11 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "outline",
                onclick: () => startConvert("delivery"),
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_19 = text("转送货单");
                  append($$anchor5, text_19);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_16, ($$render) => {
              if (get(canConvertDelivery)) $$render(consequent_11);
            });
          }
          var node_17 = sibling(node_16, 2);
          {
            var consequent_12 = ($$anchor4) => {
              Button($$anchor4, {
                variant: "ghost",
                class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                onclick: del,
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_20 = text("删除");
                  append($$anchor5, text_20);
                },
                $$slots: { default: true }
              });
            };
            if_block(node_17, ($$render) => {
              if (get(canDelete)) $$render(consequent_12);
            });
          }
          reset(div_5);
          reset(div_1);
          template_effect(
            ($0, $1, $2) => {
              set_class(span, 1, $0);
              set_text(text_1, $1);
              set_text(text_2, get(d).doc_no);
              set_text(text_5, get(d).customer_name || get(p).customer || "未填客户");
              set_text(text_6, get(d).doc_date);
              set_text(text_7, `￥${$2 ?? ""}`);
              set_text(text_8, get(d).company_name);
              set_text(text_9, get(d).owner_name || "");
            },
            [
              () => clsx(cn("inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", typeTone[get(d).type] || "bg-muted text-muted-foreground")),
              () => $$props.ctx.typeLabel(get(d).type),
              () => $$props.ctx.fmt(get(amount))
            ]
          );
          append($$anchor3, div_1);
        },
        $$slots: { default: true }
      });
      var node_18 = sibling(node_1, 2);
      {
        var consequent_13 = ($$anchor3) => {
          var div_6 = root_3();
          var div_7 = sibling(child(div_6), 2);
          var p_1 = sibling(child(div_7), 2);
          var text_21 = only_child(p_1);
          reset(div_7);
          reset(div_6);
          template_effect(() => set_text(text_21, `该单据已生成 ${get(d).downstream_count ?? ""} 张下游单据。为保证报价、合同、送货单金额一致，客户、明细、金额、日期、编号和供货主体不可再改；状态、备注和附件仍可维护。`));
          append($$anchor3, div_6);
        };
        if_block(node_18, ($$render) => {
          if (get(d).locked) $$render(consequent_13);
        });
      }
      var div_8 = sibling(node_18, 2);
      var node_19 = child(div_8);
      {
        var consequent_14 = ($$anchor3) => {
          var div_9 = root_5();
          var svg = child(div_9);
          var node_20 = sibling(child(svg));
          html(node_20, () => get(chain).edges, void 0, true);
          reset(svg);
          var node_21 = sibling(svg, 2);
          each(node_21, 17, () => get(chain).cards, (n) => n.id, ($$anchor4, n) => {
            var div_10 = root_4();
            let classes;
            var div_11 = child(div_10);
            var b_6 = child(div_11);
            var text_22 = only_child(b_6, true);
            var span_6 = sibling(b_6);
            var text_23 = only_child(span_6, true);
            reset(div_11);
            var span_7 = sibling(div_11, 2);
            var text_24 = only_child(span_7, true);
            reset(div_10);
            template_effect(() => {
              classes = set_class(div_10, 1, "flow-node", null, classes, { on: get(n).on });
              set_style(div_10, get(n).style);
              set_attribute(div_10, "title", get(n).title);
              set_attribute(div_10, "aria-label", `${get(n).typeText} ${get(n).doc_no} ${get(n).statusText}`);
              set_text(text_22, get(n).typeText);
              set_text(text_23, get(n).statusText);
              set_text(text_24, get(n).doc_no);
            });
            delegated("click", div_10, (e) => nodeClick(e, get(n)));
            delegated("dblclick", div_10, (e) => nodeDbl(e, get(n)));
            delegated("keydown", div_10, (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                nodeClick(e, get(n));
              }
            });
            append($$anchor4, div_10);
          });
          reset(div_9);
          template_effect(() => {
            set_style(div_9, `width:${get(chain).graphW ?? ""}px;height:${get(chain).graphH ?? ""}px`);
            set_attribute(svg, "width", get(chain).graphW);
            set_attribute(svg, "height", get(chain).graphH);
          });
          append($$anchor3, div_9);
        };
        var alternate = ($$anchor3) => {
          var span_8 = root_6();
          append($$anchor3, span_8);
        };
        if_block(node_19, ($$render) => {
          if (get(chain) && get(chain).hasRoots) $$render(consequent_14);
          else $$render(alternate, -1);
        });
      }
      reset(div_8);
      var node_22 = sibling(div_8, 2);
      Card(node_22, {
        class: "mt-3.5",
        title: "客户与条款",
        children: ($$anchor3, $$slotProps) => {
          var div_12 = root_8();
          each(div_12, 21, () => get(kvRows), ([k, v]) => k, ($$anchor4, $$item) => {
            var $$array = user_derived(() => to_array(get($$item), 2));
            let k = () => get($$array)[0];
            let v = () => get($$array)[1];
            var div_13 = root_7();
            var div_14 = child(div_13);
            var text_25 = only_child(div_14, true);
            var div_15 = sibling(div_14, 2);
            var text_26 = only_child(div_15, true);
            reset(div_13);
            template_effect(
              ($0) => {
                set_text(text_25, k());
                set_attribute(div_15, "title", $0);
                set_text(text_26, v());
              },
              [() => String(v())]
            );
            append($$anchor4, div_13);
          });
          reset(div_12);
          append($$anchor3, div_12);
        },
        $$slots: { default: true }
      });
      var node_23 = sibling(node_22, 2);
      Card(node_23, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_19 = root_18();
          var div_16 = first_child(fragment_19);
          var node_24 = sibling(child(div_16), 2);
          Badge(node_24, {
            variant: "secondary",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_27 = text();
              template_effect(() => set_text(text_27, `${get(shownItems).length ?? ""} 行`));
              append($$anchor4, text_27);
            },
            $$slots: { default: true }
          });
          reset(div_16);
          var node_25 = sibling(div_16, 2);
          {
            var consequent_15 = ($$anchor4) => {
              var div_17 = root_9();
              var node_26 = child(div_17);
              Empty(node_26, { title: "没有明细" });
              reset(div_17);
              append($$anchor4, div_17);
            };
            var alternate_3 = ($$anchor4) => {
              var div_18 = root_15();
              var table = child(div_18);
              var thead = child(table);
              var tr = child(thead);
              var th = child(tr);
              var th_1 = sibling(th);
              var th_2 = sibling(th_1);
              var th_3 = sibling(th_2);
              var node_27 = sibling(th_3);
              {
                var consequent_16 = ($$anchor5) => {
                  var th_4 = root_10();
                  template_effect(($0) => set_class(th_4, 1, $0), [() => clsx(cn(thCls, "w-[70px] text-center"))]);
                  append($$anchor5, th_4);
                };
                var alternate_1 = ($$anchor5) => {
                  var fragment_21 = root_11();
                  var th_5 = first_child(fragment_21);
                  var th_6 = sibling(th_5, 2);
                  template_effect(
                    ($0, $1) => {
                      set_class(th_5, 1, $0);
                      set_class(th_6, 1, $1);
                    },
                    [
                      () => clsx(cn(thRightCls, "w-[110px]")),
                      () => clsx(cn(thRightCls, "w-[120px]"))
                    ]
                  );
                  append($$anchor5, fragment_21);
                };
                if_block(node_27, ($$render) => {
                  if (get(d).type === "delivery") $$render(consequent_16);
                  else $$render(alternate_1, -1);
                });
              }
              reset(tr);
              reset(thead);
              var tbody = sibling(thead);
              each(tbody, 21, () => get(shownItems), index, ($$anchor5, it, i) => {
                var tr_1 = root_14();
                var td = child(tr_1);
                td.textContent = i + 1;
                var td_1 = sibling(td);
                var text_28 = only_child(td_1, true);
                var td_2 = sibling(td_1);
                var text_29 = only_child(td_2, true);
                var td_3 = sibling(td_2);
                var text_30 = only_child(td_3, true);
                var node_28 = sibling(td_3);
                {
                  var consequent_17 = ($$anchor6) => {
                    var td_4 = root_12();
                    var text_31 = only_child(td_4, true);
                    template_effect(
                      ($0) => {
                        set_class(td_4, 1, $0);
                        set_text(text_31, get(it).unit || "");
                      },
                      [() => clsx(cn(tdCls, "text-center"))]
                    );
                    append($$anchor6, td_4);
                  };
                  var alternate_2 = ($$anchor6) => {
                    var fragment_22 = root_13();
                    var td_5 = first_child(fragment_22);
                    var text_32 = only_child(td_5);
                    var td_6 = sibling(td_5, 2);
                    var text_33 = only_child(td_6);
                    template_effect(
                      ($0, $1, $2) => {
                        set_class(td_5, 1, clsx(tdRightCls));
                        set_text(text_32, `￥${$0 ?? ""}`);
                        set_class(td_6, 1, $1);
                        set_text(text_33, `￥${$2 ?? ""}`);
                      },
                      [
                        () => $$props.ctx.fmt(rowPrice(get(it))),
                        () => clsx(cn(tdRightCls, "font-medium")),
                        () => $$props.ctx.fmt((Number(get(it).qty) || 0) * rowPrice(get(it)))
                      ]
                    );
                    append($$anchor6, fragment_22);
                  };
                  if_block(node_28, ($$render) => {
                    if (get(d).type === "delivery") $$render(consequent_17);
                    else $$render(alternate_2, -1);
                  });
                }
                reset(tr_1);
                template_effect(
                  ($0, $1, $2) => {
                    set_class(td, 1, $0);
                    set_class(td_1, 1, clsx(tdCls));
                    set_text(text_28, get(it).name);
                    set_class(td_2, 1, $1);
                    set_text(text_29, get(it).spec);
                    set_class(td_3, 1, $2);
                    set_text(text_30, get(it).qty);
                  },
                  [
                    () => clsx(cn(tdCls, "text-center tabular-nums text-muted-foreground")),
                    () => clsx(cn(tdCls, "text-foreground/80")),
                    () => clsx(cn(tdCls, "text-center tabular-nums"))
                  ]
                );
                append($$anchor5, tr_1);
              });
              reset(tbody);
              reset(table);
              reset(div_18);
              template_effect(
                ($0, $1) => {
                  set_class(table, 1, clsx(tableCls));
                  set_class(th, 1, $0);
                  set_class(th_1, 1, clsx(thCls));
                  set_class(th_2, 1, clsx(thCls));
                  set_class(th_3, 1, $1);
                },
                [
                  () => clsx(cn(thCls, "w-11 text-center")),
                  () => clsx(cn(thCls, "w-[80px] text-center"))
                ]
              );
              append($$anchor4, div_18);
            };
            if_block(node_25, ($$render) => {
              if (!get(shownItems).length) $$render(consequent_15);
              else $$render(alternate_3, -1);
            });
          }
          var node_29 = sibling(node_25, 2);
          {
            var consequent_18 = ($$anchor4) => {
              var div_19 = root_16();
              var span_9 = child(div_19);
              var text_34 = only_child(span_9);
              var span_10 = sibling(span_9, 2);
              var span_11 = sibling(child(span_10));
              var text_35 = only_child(span_11);
              reset(span_10);
              reset(div_19);
              template_effect(
                ($0, $1) => {
                  set_text(text_34, `大写：${$0 ?? ""}`);
                  set_text(text_35, `￥${$1 ?? ""}`);
                },
                [
                  () => $$props.ctx.cnyUpper(get(amount)),
                  () => $$props.ctx.fmt(get(amount))
                ]
              );
              append($$anchor4, div_19);
            };
            if_block(node_29, ($$render) => {
              if (get(d).type !== "delivery") $$render(consequent_18);
            });
          }
          var node_30 = sibling(node_29, 2);
          {
            var consequent_19 = ($$anchor4) => {
              var div_20 = root_17();
              var text_36 = only_child(div_20);
              template_effect(() => set_text(text_36, `备注：${get(p).remark ?? ""}`));
              append($$anchor4, div_20);
            };
            if_block(node_30, ($$render) => {
              if (get(p).remark) $$render(consequent_19);
            });
          }
          append($$anchor3, fragment_19);
        },
        $$slots: { default: true }
      });
      var node_31 = sibling(node_23, 2);
      Card(node_31, {
        class: "mt-3.5",
        title: "附件",
        desc: "合同扫描件 / 发票 / 送货回单",
        children: ($$anchor3, $$slotProps) => {
          var fragment_23 = root_20();
          var div_21 = first_child(fragment_23);
          each(
            div_21,
            21,
            () => get(d).files || [],
            (f) => f.id,
            ($$anchor4, f) => {
              var div_22 = root_19();
              var div_23 = child(div_22);
              var text_37 = only_child(div_23, true);
              var div_24 = sibling(div_23, 2);
              var div_25 = child(div_24);
              var text_38 = only_child(div_25, true);
              var div_26 = sibling(div_25, 2);
              var text_39 = only_child(div_26);
              reset(div_24);
              var node_32 = sibling(div_24, 2);
              {
                let $0 = user_derived(() => `/api/files/${get(f).id}/raw?token=${encodeURIComponent($$props.ctx.state.token || "")}`);
                Button(node_32, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_40 = text("查看");
                    append($$anchor5, text_40);
                  },
                  $$slots: { default: true }
                });
              }
              var node_33 = sibling(node_32, 2);
              {
                let $0 = user_derived(() => `/api/files/${get(f).id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`);
                Button(node_33, {
                  variant: "outline",
                  size: "xs",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_41 = text("下载");
                    append($$anchor5, text_41);
                  },
                  $$slots: { default: true }
                });
              }
              var node_34 = sibling(node_33, 2);
              {
                var consequent_20 = ($$anchor5) => {
                  Button($$anchor5, {
                    variant: "ghost",
                    size: "xs",
                    class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                    onclick: () => removeFile(get(f)),
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_42 = text("移除");
                      append($$anchor6, text_42);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_34, ($$render) => {
                  if (get(me)?.role === "admin") $$render(consequent_20);
                });
              }
              reset(div_22);
              template_effect(
                ($0, $1, $2) => {
                  set_text(text_37, $0);
                  set_text(text_38, get(f).name);
                  set_text(text_39, `${$1 ?? ""} KB · ${$2 ?? ""}`);
                },
                [
                  () => fileMark(get(f)),
                  () => (Number(get(f).size) / 1024).toFixed(0),
                  () => stampOf(get(f).created_at)
                ]
              );
              append($$anchor4, div_22);
            },
            ($$anchor4) => {
              var fragment_25 = comment();
              var node_35 = first_child(fragment_25);
              Empty(node_35, { title: "还没有附件" });
              append($$anchor4, fragment_25);
            }
          );
          reset(div_21);
          var div_27 = sibling(div_21, 2);
          var input_1 = sibling(div_27, 2);
          bind_this(input_1, ($$value) => set(fileInput, $$value), () => get(fileInput));
          template_effect(($0) => set_class(div_27, 1, $0), [
            () => clsx(cn("mt-3 grid cursor-pointer place-items-center rounded-lg border border-dashed px-3 py-5 text-[12.5px] transition-colors", get(dragOn) ? "border-primary bg-primary/5 text-primary" : "border-border bg-muted/40 text-muted-foreground hover:border-ring/60 hover:text-foreground"))
          ]);
          delegated("click", div_27, () => get(fileInput)?.click());
          delegated("keydown", div_27, (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              get(fileInput)?.click();
            }
          });
          event("dragover", div_27, (e) => {
            e.preventDefault();
            set(dragOn, true);
          });
          event("dragleave", div_27, () => {
            set(dragOn, false);
          });
          event("drop", div_27, onDrop);
          delegated("change", input_1, onPick);
          append($$anchor3, fragment_23);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_4);
    };
    if_block(node, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(d)) $$render(consequent_1, 1);
      else if (get(d)) $$render(consequent_21, 2);
    });
  }
  var node_36 = sibling(node, 2);
  {
    var consequent_22 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_27 = root_22();
          var node_37 = first_child(fragment_27);
          Button(node_37, {
            variant: "outline",
            onclick: () => set(remarkOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_43 = text("取消");
              append($$anchor4, text_43);
            },
            $$slots: { default: true }
          });
          var node_38 = sibling(node_37, 2);
          Button(node_38, {
            onclick: saveRemark,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_44 = text("保存备注");
              append($$anchor4, text_44);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_27);
        };
        Dialog($$anchor2, {
          title: "编辑备注",
          onclose: () => set(remarkOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_28 = root_23();
            var p_2 = first_child(fragment_28);
            var text_45 = only_child(p_2);
            var div_28 = sibling(p_2, 2);
            var node_39 = child(div_28);
            Textarea(node_39, {
              rows: 5,
              placeholder: "填写内部备注",
              get value() {
                return get(remarkVal);
              },
              set value($$value) {
                set(remarkVal, $$value, true);
              }
            });
            reset(div_28);
            template_effect(($0) => set_text(text_45, `这张${$0 ?? ""}已生成下游单据，金额和明细不能改，备注、状态和附件可以继续维护。`), [() => $$props.ctx.typeLabel(get(d).type)]);
            append($$anchor3, fragment_28);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_36, ($$render) => {
      if (get(remarkOpen) && get(d)) $$render(consequent_22);
    });
  }
  var node_40 = sibling(node_36, 2);
  {
    var consequent_23 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_30 = root_22();
          var node_41 = first_child(fragment_30);
          Button(node_41, {
            variant: "outline",
            onclick: () => set(dupOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_46 = text("取消");
              append($$anchor4, text_46);
            },
            $$slots: { default: true }
          });
          var node_42 = sibling(node_41, 2);
          Button(node_42, {
            onclick: () => {
              set(dupOpen, false);
              convert(get(dupTo), "new");
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_47 = text("仍要生成");
              append($$anchor4, text_47);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_30);
        };
        Dialog($$anchor2, {
          title: "链路已有送货单",
          onclose: () => set(dupOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_29 = root_24();
            var p_3 = child(div_29);
            var b_7 = sibling(child(p_3));
            var text_48 = only_child(b_7, true);
            next();
            reset(p_3);
            next(2);
            reset(div_29);
            template_effect(() => set_text(text_48, get(dupList).length));
            append($$anchor3, div_29);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_40, ($$render) => {
      if (get(dupOpen)) $$render(consequent_23);
    });
  }
  var node_43 = sibling(node_40, 2);
  {
    var consequent_24 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_32 = root_25();
          var node_44 = first_child(fragment_32);
          Button(node_44, {
            variant: "outline",
            onclick: () => set(existOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_49 = text("取消");
              append($$anchor4, text_49);
            },
            $$slots: { default: true }
          });
          var node_45 = sibling(node_44, 2);
          Button(node_45, {
            variant: "outline",
            onclick: () => {
              set(existOpen, false);
              convert(get(existTo), "overwrite");
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_50 = text();
              template_effect(() => set_text(text_50, `覆盖原${get(existLabel) ?? ""}`));
              append($$anchor4, text_50);
            },
            $$slots: { default: true }
          });
          var node_46 = sibling(node_45, 2);
          Button(node_46, {
            onclick: () => {
              set(existOpen, false);
              convert(get(existTo), "new");
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_51 = text();
              template_effect(() => set_text(text_51, `另存新${get(existLabel) ?? ""}`));
              append($$anchor4, text_51);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_32);
        };
        let $0 = user_derived(() => `已有${get(existLabel)}`);
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          onclose: () => set(existOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_30 = root_26();
            var p_4 = child(div_30);
            var text_52 = child(p_4);
            var b_8 = sibling(text_52);
            var text_53 = only_child(b_8, true);
            var text_54 = sibling(b_8);
            var b_9 = sibling(text_54);
            var text_55 = only_child(b_9, true);
            next();
            reset(p_4);
            var ul = sibling(p_4, 2);
            var li = sibling(child(ul), 2);
            var text_56 = sibling(child(li));
            reset(li);
            reset(ul);
            reset(div_30);
            template_effect(
              ($02) => {
                set_text(text_52, `这张${$02 ?? ""}已经生成过 `);
                set_text(text_53, get(existList).length);
                set_text(text_54, ` 张${get(existLabel) ?? ""}，最近一张编号是 `);
                set_text(text_55, get(existList)[get(existList).length - 1]?.doc_no);
                set_text(text_56, `：保留原${get(existLabel) ?? ""}，新建一张${get(existLabel) ?? ""}，编号从当前单据编号往后自动找未占用的编号。`);
              },
              [() => $$props.ctx.typeLabel(get(d)?.type || "")]
            );
            append($$anchor3, div_30);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_43, ($$render) => {
      if (get(existOpen)) $$render(consequent_24);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click", "dblclick", "keydown", "change"]);
export {
  Doc as default
};
