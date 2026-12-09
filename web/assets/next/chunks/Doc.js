/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, p as pop, b as push, g as get, s as sibling, d as delegate, e as child, t as template_effect, h as set_text, o as only_child, i as delegated, j as event, c as user_derived } from "./mount.js";
import { e as each, i as index } from "./each.js";
import { h as html } from "./html.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { s as set_style } from "./style.js";
import { b as bind_value } from "./input.js";
import { i as init_select, s as select_option } from "./select.js";
import { b as bind_this } from "./this.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_1 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载单据…</div></div>`);
var root_2 = from_html(`<span>仓库 <b><span> </span></b></span>`);
var root_3 = from_html(`<option> </option>`);
var root_4 = from_html(`<button class="btn">交仓库</button>`);
var root_5 = from_html(`<button class="btn">撤回</button>`);
var root_6 = from_html(`<button class="btn primary">接收</button>`);
var root_7 = from_html(`<button class="btn primary">完成</button>`);
var root_8 = from_html(`<!> <!> <!> <!>`, 1);
var root_9 = from_html(`<button class="btn">编辑</button>`);
var root_10 = from_html(`<button class="btn">编辑备注</button>`);
var root_11 = from_html(`<button class="btn">转合同</button>`);
var root_12 = from_html(`<button class="btn">转送货单</button>`);
var root_13 = from_html(`<button class="btn danger">删除</button>`);
var root_14 = from_html(`<div class="lock-note"><b>关键内容已锁定</b> <span> </span></div>`);
var root_15 = from_html(`<div><div class="flow-main"><b> </b><span class="st"> </span></div> <span class="n"> </span></div>`);
var root_16 = from_html(`<div class="chain-graph"><svg class="chain-links" aria-hidden="true"><defs><marker id="chainArrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7" fill="#9aa7b8" stroke="none"></path></marker></defs><!></svg> <!></div>`);
var root_17 = from_html(`<span class="tiny">此单据还没有上下游关联</span>`);
var root_18 = from_html(`<th style="width:60px">单位</th>`);
var root_19 = from_html(`<th class="right" style="width:100px">单价</th><th class="right" style="width:110px">金额</th>`, 1);
var root_20 = from_html(`<td class="c"> </td>`);
var root_21 = from_html(`<td class="right"> </td> <td class="right"> </td>`, 1);
var root_22 = from_html(`<tr><td class="c"></td><td> </td><td> </td><td class="c"> </td><!></tr>`);
var root_23 = from_html(`<tr><td colspan="6"><div class="empty">没有明细</div></td></tr>`);
var root_24 = from_html(`<div class="total-line"><span class="upper"> </span> <span>合计 <span class="sum"> </span></span></div>`);
var root_25 = from_html(`<p class="tiny" style="margin-top:10px"> </p>`);
var root_26 = from_html(`<button class="btn sm danger">移除</button>`);
var root_27 = from_html(`<div class="file-row"><div class="fi"> </div> <div class="t"><b> </b><span> </span></div> <a class="btn sm" target="_blank">查看</a> <a class="btn sm">下载</a> <!></div>`);
var root_28 = from_html(`<div class="empty" style="padding:14px">还没有附件</div>`);
var root_29 = from_html(`<div class="doc-hero"><button class="btn ghost sm" type="button" style="flex:0 0 auto;margin-top:2px" title="返回上一页（回到单据中心）">← 返回</button> <div style="flex:1"><div class="no"> </div> <div class="doc-meta"><span> <b> </b></span> <span>日期 <b> </b></span> <span>金额 <b> </b></span> <span>主体 <b> </b></span> <span>制单 <b> </b></span> <!></div></div> <div class="actions" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end"><select class="input" style="width:112px"></select> <!> <!> <!> <button class="btn primary">打印 / PDF</button> <!> <!> <!></div></div> <!> <div class="chain"><!></div> <div class="card"><div class="kv"><div><div class="k"> </div><div class="v"> </div></div> <div><div class="k">联系人</div><div class="v"> </div></div> <div><div class="k">电话</div><div class="v"> </div></div> <div><div class="k">地址</div><div class="v"> </div></div> <div><div class="k">交货 / 有效期</div><div class="v"> </div></div> <div><div class="k">税率</div><div class="v"> </div></div></div></div> <div class="card" style="margin-top:14px"><h3> </h3> <table class="tb"><thead><tr><th style="width:44px">#</th><th>品名</th><th>规格型号</th><th style="width:70px">数量</th><!></tr></thead><tbody></tbody></table> <!> <!></div> <div class="card" style="margin-top:14px"><h3>附件 <span class="tiny">合同扫描件 / 发票 / 送货回单</span></h3> <div class="files"></div> <div style="margin-top:12px" role="button" tabindex="0">点击或拖入文件上传（单个 ≤ 100MB）</div> <input type="file" multiple="" hidden=""/></div>`, 1);
var root_30 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存备注</button>`, 1);
var root_31 = from_html(`<p class="tiny" style="margin:0 0 8px;line-height:1.7"> </p> <textarea class="input" rows="5" placeholder="填写内部备注"></textarea>`, 1);
var root_32 = from_html(`<button class="btn">取消</button> <button class="btn primary">仍要生成</button>`, 1);
var root_33 = from_html(`<p style="margin:0 0 10px;line-height:1.8">当前业务链已经有 <b> </b> 张送货单，再生成会多出一张直接挂在报价单下的送货单。</p> <p class="tiny" style="margin:0;line-height:1.8">继续生成时，新送货单会自动使用一个未占用编号，不会重复占用已有单号。</p>`, 1);
var root_34 = from_html(`<button class="btn">取消</button> <button class="btn"> </button> <button class="btn primary"> </button>`, 1);
var root_35 = from_html(`<p style="margin:0 0 10px;line-height:1.8"> <b> </b> <b> </b>。</p> <p class="tiny" style="margin:0;line-height:1.8">覆盖：保留原编号，用当前单据内容替换最近一张。<br/> </p>`, 1);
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
  const wBadge = user_derived(() => get(w) === "done" ? "accepted" : get(w) === "received" ? "sent" : get(w) === "pending" ? "draft" : "");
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
      const a = nodeXY(parent), b = nodeXY(k);
      const x1 = a.x + CARD_W, y1 = a.y + CARD_H / 2;
      const x2 = b.x - 9, y2 = b.y + CARD_H / 2;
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
  var fragment = root_8();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var div = root();
      var div_1 = child(div);
      var text = sibling(child(div_1), 1, true);
      template_effect(() => set_text(text, get(error)));
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_1();
      append($$anchor2, div_2);
    };
    var consequent_20 = ($$anchor2) => {
      var fragment_1 = root_29();
      var div_3 = first_child(fragment_1);
      var button = child(div_3);
      var div_4 = sibling(button, 2);
      var div_5 = child(div_4);
      var text_1 = only_child(div_5, true);
      var div_6 = sibling(div_5, 2);
      var span = child(div_6);
      var text_2 = child(span);
      var b_1 = sibling(text_2);
      var text_3 = only_child(b_1, true);
      var span_1 = sibling(span, 2);
      var b_2 = sibling(child(span_1));
      var text_4 = only_child(b_2, true);
      var span_2 = sibling(span_1, 2);
      var b_3 = sibling(child(span_2));
      var text_5 = only_child(b_3);
      var span_3 = sibling(span_2, 2);
      var b_4 = sibling(child(span_3));
      var text_6 = only_child(b_4, true);
      var span_4 = sibling(span_3, 2);
      var b_5 = sibling(child(span_4));
      var text_7 = only_child(b_5, true);
      var node_1 = sibling(span_4, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var span_5 = root_2();
          var b_6 = sibling(child(span_5));
          var span_6 = child(b_6);
          var text_8 = only_child(span_6, true);
          template_effect(() => {
            set_class(span_6, 1, `badge ${get(wBadge) ?? ""}`);
            set_text(text_8, get(wLabel));
          });
          append($$anchor3, span_5);
        };
        if_block(node_1, ($$render) => {
          if (get(d).type === "delivery") $$render(consequent_2);
        });
      }
      var div_7 = sibling(div_4, 2);
      var select = child(div_7);
      each(select, 21, () => get(statusOpts), (s) => s.key, ($$anchor3, s) => {
        var option = root_3();
        var text_9 = only_child(option, true);
        var option_value = {};
        template_effect(() => {
          set_text(text_9, get(s).label);
          if (option_value !== (option_value = get(s).key)) {
            option.value = (option.__value = option_value) ?? "";
          }
        });
        append($$anchor3, option);
      });
      var select_value;
      init_select(select);
      var node_2 = sibling(select, 2);
      {
        var consequent_7 = ($$anchor3) => {
          var fragment_2 = root_8();
          var node_3 = first_child(fragment_2);
          {
            var consequent_3 = ($$anchor4) => {
              var button_1 = root_4();
              delegated("click", button_1, async () => {
                if (await $$props.ctx.confirmBox("把这张送货单交给仓库处理？仓库可以接收、编辑并打印。")) whAct("send", "已提交仓库，等待接收");
              });
              append($$anchor4, button_1);
            };
            if_block(node_3, ($$render) => {
              if (get(w) === "none" && get(isMine) && get(d).status !== "canceled") $$render(consequent_3);
            });
          }
          var node_4 = sibling(node_3, 2);
          {
            var consequent_4 = ($$anchor4) => {
              var button_2 = root_5();
              delegated("click", button_2, async () => {
                if (await $$props.ctx.confirmBox("撤回后仓库将看不到这张送货单。")) whAct("withdraw", "已撤回");
              });
              append($$anchor4, button_2);
            };
            if_block(node_4, ($$render) => {
              if (get(w) === "pending" && get(isMine)) $$render(consequent_4);
            });
          }
          var node_5 = sibling(node_4, 2);
          {
            var consequent_5 = ($$anchor4) => {
              var button_3 = root_6();
              delegated("click", button_3, () => whAct("receive", "已接收，可编辑和打印"));
              append($$anchor4, button_3);
            };
            if_block(node_5, ($$render) => {
              if (get(w) === "pending" && get(isWh)) $$render(consequent_5);
            });
          }
          var node_6 = sibling(node_5, 2);
          {
            var consequent_6 = ($$anchor4) => {
              var button_4 = root_7();
              delegated("click", button_4, () => whAct("done", "仓库已完成"));
              append($$anchor4, button_4);
            };
            if_block(node_6, ($$render) => {
              if (get(w) === "received" && get(isWh)) $$render(consequent_6);
            });
          }
          append($$anchor3, fragment_2);
        };
        if_block(node_2, ($$render) => {
          if (get(d).type === "delivery") $$render(consequent_7);
        });
      }
      var node_7 = sibling(node_2, 2);
      {
        var consequent_8 = ($$anchor3) => {
          var button_5 = root_9();
          delegated("click", button_5, () => $$props.ctx.nav(`#/doc/edit?id=${get(d).id}`));
          append($$anchor3, button_5);
        };
        if_block(node_7, ($$render) => {
          if (get(canEdit)) $$render(consequent_8);
        });
      }
      var node_8 = sibling(node_7, 2);
      {
        var consequent_9 = ($$anchor3) => {
          var button_6 = root_10();
          delegated("click", button_6, openRemark);
          append($$anchor3, button_6);
        };
        if_block(node_8, ($$render) => {
          if (get(canEditRemark)) $$render(consequent_9);
        });
      }
      var button_7 = sibling(node_8, 2);
      var node_9 = sibling(button_7, 2);
      {
        var consequent_10 = ($$anchor3) => {
          var button_8 = root_11();
          delegated("click", button_8, () => startConvert("contract"));
          append($$anchor3, button_8);
        };
        if_block(node_9, ($$render) => {
          if (get(canConvertContract)) $$render(consequent_10);
        });
      }
      var node_10 = sibling(node_9, 2);
      {
        var consequent_11 = ($$anchor3) => {
          var button_9 = root_12();
          delegated("click", button_9, () => startConvert("delivery"));
          append($$anchor3, button_9);
        };
        if_block(node_10, ($$render) => {
          if (get(canConvertDelivery)) $$render(consequent_11);
        });
      }
      var node_11 = sibling(node_10, 2);
      {
        var consequent_12 = ($$anchor3) => {
          var button_10 = root_13();
          delegated("click", button_10, del);
          append($$anchor3, button_10);
        };
        if_block(node_11, ($$render) => {
          if (get(canDelete)) $$render(consequent_12);
        });
      }
      var node_12 = sibling(div_3, 2);
      {
        var consequent_13 = ($$anchor3) => {
          var div_8 = root_14();
          var span_7 = sibling(child(div_8), 2);
          var text_10 = only_child(span_7);
          template_effect(() => set_text(text_10, `该单据已生成 ${get(d).downstream_count ?? ""} 张下游单据。为保证报价、合同、送货单金额一致，客户、明细、金额、日期、编号和供货主体不可再改；状态、备注和附件仍可维护。`));
          append($$anchor3, div_8);
        };
        if_block(node_12, ($$render) => {
          if (get(d).locked) $$render(consequent_13);
        });
      }
      var div_9 = sibling(node_12, 2);
      var node_13 = child(div_9);
      {
        var consequent_14 = ($$anchor3) => {
          var div_10 = root_16();
          var svg = child(div_10);
          var node_14 = sibling(child(svg));
          html(node_14, () => get(chain).edges, void 0, true);
          var node_15 = sibling(svg, 2);
          each(node_15, 17, () => get(chain).cards, (n) => n.id, ($$anchor4, n) => {
            var div_11 = root_15();
            let classes;
            var div_12 = child(div_11);
            var b_7 = child(div_12);
            var text_11 = only_child(b_7, true);
            var span_8 = sibling(b_7);
            var text_12 = only_child(span_8, true);
            var span_9 = sibling(div_12, 2);
            var text_13 = only_child(span_9, true);
            template_effect(() => {
              classes = set_class(div_11, 1, "flow-node", null, classes, { on: get(n).on });
              set_style(div_11, get(n).style);
              set_attribute(div_11, "title", get(n).title);
              set_text(text_11, get(n).typeText);
              set_text(text_12, get(n).statusText);
              set_text(text_13, get(n).doc_no);
            });
            delegated("click", div_11, (e) => nodeClick(e, get(n)));
            delegated("dblclick", div_11, (e) => nodeDbl(e, get(n)));
            append($$anchor4, div_11);
          });
          template_effect(() => {
            set_style(div_10, `width:${get(chain).graphW ?? ""}px;height:${get(chain).graphH ?? ""}px`);
            set_attribute(svg, "width", get(chain).graphW);
            set_attribute(svg, "height", get(chain).graphH);
          });
          append($$anchor3, div_10);
        };
        var alternate = ($$anchor3) => {
          var span_10 = root_17();
          append($$anchor3, span_10);
        };
        if_block(node_13, ($$render) => {
          if (get(chain) && get(chain).hasRoots) $$render(consequent_14);
          else $$render(alternate, -1);
        });
      }
      var div_13 = sibling(div_9, 2);
      var div_14 = child(div_13);
      var div_15 = child(div_14);
      var div_16 = child(div_15);
      var text_14 = only_child(div_16, true);
      var div_17 = sibling(div_16);
      var text_15 = only_child(div_17, true);
      var div_18 = sibling(div_15, 2);
      var div_19 = sibling(child(div_18));
      var text_16 = only_child(div_19, true);
      var div_20 = sibling(div_18, 2);
      var div_21 = sibling(child(div_20));
      var text_17 = only_child(div_21, true);
      var div_22 = sibling(div_20, 2);
      var div_23 = sibling(child(div_22));
      var text_18 = only_child(div_23, true);
      var div_24 = sibling(div_22, 2);
      var div_25 = sibling(child(div_24));
      var text_19 = only_child(div_25, true);
      var div_26 = sibling(div_24, 2);
      var div_27 = sibling(child(div_26));
      var text_20 = only_child(div_27, true);
      var div_28 = sibling(div_13, 2);
      var h3 = child(div_28);
      var text_21 = only_child(h3);
      var table = sibling(h3, 2);
      var thead = child(table);
      var tr = child(thead);
      var node_16 = sibling(child(tr), 4);
      {
        var consequent_15 = ($$anchor3) => {
          var th = root_18();
          append($$anchor3, th);
        };
        var alternate_1 = ($$anchor3) => {
          var fragment_3 = root_19();
          append($$anchor3, fragment_3);
        };
        if_block(node_16, ($$render) => {
          if (get(d).type === "delivery") $$render(consequent_15);
          else $$render(alternate_1, -1);
        });
      }
      var tbody = sibling(thead);
      each(
        tbody,
        21,
        () => get(shownItems),
        index,
        ($$anchor3, it, i) => {
          var tr_1 = root_22();
          var td = child(tr_1);
          td.textContent = i + 1;
          var td_1 = sibling(td);
          var text_22 = only_child(td_1, true);
          var td_2 = sibling(td_1);
          var text_23 = only_child(td_2, true);
          var td_3 = sibling(td_2);
          var text_24 = only_child(td_3, true);
          var node_17 = sibling(td_3);
          {
            var consequent_16 = ($$anchor4) => {
              var td_4 = root_20();
              var text_25 = only_child(td_4, true);
              template_effect(() => set_text(text_25, get(it).unit || ""));
              append($$anchor4, td_4);
            };
            var alternate_2 = ($$anchor4) => {
              var fragment_4 = root_21();
              var td_5 = first_child(fragment_4);
              var text_26 = only_child(td_5);
              var td_6 = sibling(td_5, 2);
              var text_27 = only_child(td_6);
              template_effect(
                ($0, $1) => {
                  set_text(text_26, `￥${$0 ?? ""}`);
                  set_text(text_27, `￥${$1 ?? ""}`);
                },
                [
                  () => $$props.ctx.fmt(rowPrice(get(it))),
                  () => $$props.ctx.fmt((Number(get(it).qty) || 0) * rowPrice(get(it)))
                ]
              );
              append($$anchor4, fragment_4);
            };
            if_block(node_17, ($$render) => {
              if (get(d).type === "delivery") $$render(consequent_16);
              else $$render(alternate_2, -1);
            });
          }
          template_effect(() => {
            set_text(text_22, get(it).name);
            set_text(text_23, get(it).spec);
            set_text(text_24, get(it).qty);
          });
          append($$anchor3, tr_1);
        },
        ($$anchor3) => {
          var tr_2 = root_23();
          append($$anchor3, tr_2);
        }
      );
      var node_18 = sibling(table, 2);
      {
        var consequent_17 = ($$anchor3) => {
          var div_29 = root_24();
          var span_11 = child(div_29);
          var text_28 = only_child(span_11);
          var span_12 = sibling(span_11, 2);
          var span_13 = sibling(child(span_12));
          var text_29 = only_child(span_13);
          template_effect(
            ($0, $1) => {
              set_text(text_28, `大写：${$0 ?? ""}`);
              set_text(text_29, `￥${$1 ?? ""}`);
            },
            [
              () => $$props.ctx.cnyUpper(get(amount)),
              () => $$props.ctx.fmt(get(amount))
            ]
          );
          append($$anchor3, div_29);
        };
        if_block(node_18, ($$render) => {
          if (get(d).type !== "delivery") $$render(consequent_17);
        });
      }
      var node_19 = sibling(node_18, 2);
      {
        var consequent_18 = ($$anchor3) => {
          var p_1 = root_25();
          var text_30 = only_child(p_1);
          template_effect(() => set_text(text_30, `备注：${get(p).remark ?? ""}`));
          append($$anchor3, p_1);
        };
        if_block(node_19, ($$render) => {
          if (get(p).remark) $$render(consequent_18);
        });
      }
      var div_30 = sibling(div_28, 2);
      var div_31 = sibling(child(div_30), 2);
      each(
        div_31,
        21,
        () => get(d).files || [],
        (f) => f.id,
        ($$anchor3, f) => {
          var div_32 = root_27();
          var div_33 = child(div_32);
          var text_31 = only_child(div_33, true);
          var div_34 = sibling(div_33, 2);
          var b_8 = child(div_34);
          var text_32 = only_child(b_8, true);
          var span_14 = sibling(b_8);
          var text_33 = only_child(span_14);
          var a_1 = sibling(div_34, 2);
          var a_2 = sibling(a_1, 2);
          var node_20 = sibling(a_2, 2);
          {
            var consequent_19 = ($$anchor4) => {
              var button_11 = root_26();
              delegated("click", button_11, () => removeFile(get(f)));
              append($$anchor4, button_11);
            };
            if_block(node_20, ($$render) => {
              if (get(me)?.role === "admin") $$render(consequent_19);
            });
          }
          template_effect(
            ($0, $1, $2, $3, $4) => {
              set_text(text_31, $0);
              set_text(text_32, get(f).name);
              set_text(text_33, `${$1 ?? ""} KB · ${$2 ?? ""}`);
              set_attribute(a_1, "href", $3);
              set_attribute(a_2, "href", $4);
            },
            [
              () => fileMark(get(f)),
              () => (Number(get(f).size) / 1024).toFixed(0),
              () => stampOf(get(f).created_at),
              () => `/api/files/${get(f).id}/raw?token=${encodeURIComponent($$props.ctx.state.token || "")}`,
              () => `/api/files/${get(f).id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`
            ]
          );
          append($$anchor3, div_32);
        },
        ($$anchor3) => {
          var div_35 = root_28();
          append($$anchor3, div_35);
        }
      );
      var div_36 = sibling(div_31, 2);
      let classes_1;
      var input_1 = sibling(div_36, 2);
      bind_this(input_1, ($$value) => set(fileInput, $$value), () => get(fileInput));
      template_effect(
        ($0, $1) => {
          set_text(text_1, get(d).doc_no);
          set_text(text_2, `${$0 ?? ""} · `);
          set_text(text_3, get(d).customer_name || get(p).customer || "未填客户");
          set_text(text_4, get(d).doc_date);
          set_text(text_5, `￥${$1 ?? ""}`);
          set_text(text_6, get(d).company_name);
          set_text(text_7, get(d).owner_name || "");
          select.disabled = !get(canStatus);
          set_attribute(select, "title", get(canStatus) ? "" : "仅制单人可改业务状态");
          if (select_value !== (select_value = get(d).status)) {
            select.value = (select.__value = select_value) ?? "", select_option(select, select_value);
          }
          set_text(text_14, get(d).type === "delivery" ? "收货单位" : "客户");
          set_text(text_15, get(d).customer_name || get(p).customer || "—");
          set_text(text_16, get(p).cust && (get(p).cust.contact || get(p).cust.rep) || get(d).customer_contact || "—");
          set_text(text_17, get(p).cust && get(p).cust.phone || get(d).customer_phone || "—");
          set_text(text_18, get(p).cust && get(p).cust.addr || get(d).customer_addr || "—");
          set_text(text_19, get(p).terms && (get(p).terms.delivery || get(p).terms.validDays) || (get(p).validDays ? get(p).validDays + " 天" : "—"));
          set_text(text_20, get(p).taxRate != null ? get(p).taxRate + "%" : "—");
          set_text(text_21, `明细（${get(shownItems).length ?? ""} 行）`);
          classes_1 = set_class(div_36, 1, "drop", null, classes_1, { on: get(dragOn) });
        },
        [
          () => $$props.ctx.typeLabel(get(d).type),
          () => $$props.ctx.fmt(get(amount))
        ]
      );
      delegated("click", button, back);
      delegated("change", select, changeStatus);
      delegated("click", button_7, doPrint);
      delegated("click", div_36, () => get(fileInput)?.click());
      event("dragover", div_36, (e) => {
        e.preventDefault();
        set(dragOn, true);
      });
      event("dragleave", div_36, () => {
        set(dragOn, false);
      });
      event("drop", div_36, onDrop);
      delegated("change", input_1, onPick);
      append($$anchor2, fragment_1);
    };
    if_block(node, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(d)) $$render(consequent_1, 1);
      else if (get(d)) $$render(consequent_20, 2);
    });
  }
  var node_21 = sibling(node, 2);
  {
    var consequent_21 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_6 = root_30();
          var button_12 = first_child(fragment_6);
          var button_13 = sibling(button_12, 2);
          delegated("click", button_12, () => {
            set(remarkOpen, false);
          });
          delegated("click", button_13, saveRemark);
          append($$anchor3, fragment_6);
        };
        Modal($$anchor2, {
          title: "编辑备注",
          onclose: () => {
            set(remarkOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_7 = root_31();
            var p_2 = first_child(fragment_7);
            var text_34 = only_child(p_2);
            var textarea = sibling(p_2, 2);
            template_effect(($0) => set_text(text_34, `这张${$0 ?? ""}已生成下游单据，金额和明细不能改，备注、状态和附件可以继续维护。`), [() => $$props.ctx.typeLabel(get(d).type)]);
            bind_value(textarea, () => get(remarkVal), ($$value) => set(remarkVal, $$value));
            append($$anchor3, fragment_7);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_21, ($$render) => {
      if (get(remarkOpen) && get(d)) $$render(consequent_21);
    });
  }
  var node_22 = sibling(node_21, 2);
  {
    var consequent_22 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_9 = root_32();
          var button_14 = first_child(fragment_9);
          var button_15 = sibling(button_14, 2);
          delegated("click", button_14, () => {
            set(dupOpen, false);
          });
          delegated("click", button_15, () => {
            set(dupOpen, false);
            convert(get(dupTo), "new");
          });
          append($$anchor3, fragment_9);
        };
        Modal($$anchor2, {
          title: "链路已有送货单",
          onclose: () => {
            set(dupOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_10 = root_33();
            var p_3 = first_child(fragment_10);
            var b_9 = sibling(child(p_3));
            var text_35 = only_child(b_9, true);
            template_effect(() => set_text(text_35, get(dupList).length));
            append($$anchor3, fragment_10);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_22, ($$render) => {
      if (get(dupOpen)) $$render(consequent_22);
    });
  }
  var node_23 = sibling(node_22, 2);
  {
    var consequent_23 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_12 = root_34();
          var button_16 = first_child(fragment_12);
          var button_17 = sibling(button_16, 2);
          var text_36 = only_child(button_17);
          var button_18 = sibling(button_17, 2);
          var text_37 = only_child(button_18);
          template_effect(() => {
            set_text(text_36, `覆盖原${get(existLabel) ?? ""}`);
            set_text(text_37, `另存新${get(existLabel) ?? ""}`);
          });
          delegated("click", button_16, () => {
            set(existOpen, false);
          });
          delegated("click", button_17, () => {
            set(existOpen, false);
            convert(get(existTo), "overwrite");
          });
          delegated("click", button_18, () => {
            set(existOpen, false);
            convert(get(existTo), "new");
          });
          append($$anchor3, fragment_12);
        };
        let $0 = user_derived(() => `已有${get(existLabel)}`);
        Modal($$anchor2, {
          get title() {
            return get($0);
          },
          onclose: () => {
            set(existOpen, false);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_13 = root_35();
            var p_4 = first_child(fragment_13);
            var text_38 = child(p_4);
            var b_10 = sibling(text_38);
            var text_39 = only_child(b_10, true);
            var text_40 = sibling(b_10);
            var b_11 = sibling(text_40);
            var text_41 = only_child(b_11, true);
            var p_5 = sibling(p_4, 2);
            var text_42 = sibling(child(p_5), 2);
            template_effect(
              ($02) => {
                set_text(text_38, `这张${$02 ?? ""}已经生成过 `);
                set_text(text_39, get(existList).length);
                set_text(text_40, ` 张${get(existLabel) ?? ""}，最近一张编号是 `);
                set_text(text_41, get(existList)[get(existList).length - 1]?.doc_no);
                set_text(text_42, ` 另存：保留原${get(existLabel) ?? ""}，新建一张${get(existLabel) ?? ""}，编号从当前单据编号往后自动找未占用的编号。`);
              },
              [() => $$props.ctx.typeLabel(get(d)?.type || "")]
            );
            append($$anchor3, fragment_13);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_23, ($$render) => {
      if (get(existOpen)) $$render(consequent_23);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click", "change", "dblclick"]);
export {
  Doc as default
};
