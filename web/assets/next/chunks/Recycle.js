/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { i as if_block, a as append, f as from_html, b as set, s as state, c as comment } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, p as pop, b as push, g as get, s as sibling, d as delegate, c as user_derived, e as child, t as template_effect, h as set_text, o as only_child, i as delegated } from "./mount.js";
import { e as each, i as index } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { i as init_select, s as select_option } from "./select.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<option> </option>`);
var root_1 = from_html(`<select class="input" style="width:150px"><option>全部成员</option><!></select>`);
var root_2 = from_html(`<div style="display:flex;gap:8px;align-items:center"><!></div>`);
var root_3 = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_4 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载回收站…</div></div>`);
var root_5 = from_html(`<a style="border:0;padding:5px 14px"> </a>`);
var root_6 = from_html(`<tr><td><span> </span></td><td class="mono"> </td><td> </td><td class="tiny"> </td><td class="tiny nowrap"> </td><td><span class="badge" style="background:#fdecea;color:#b3261e"> </span></td><td class="nowrap"><button class="btn sm">查看</button> <button class="btn sm">恢复</button> <button class="btn sm danger">彻底删除</button></td></tr>`);
var root_7 = from_html(`<tr><td colspan="7"><div class="empty">保管区里没有单据</div></td></tr>`);
var root_8 = from_html(`<tr><td><b> </b></td><td class="tiny"> </td><td class="tiny"> </td><td class="tiny"> </td><td class="tiny nowrap"> </td><td><span class="badge" style="background:#fdecea;color:#b3261e"> </span></td><td class="nowrap"><button class="btn sm">恢复</button> <button class="btn sm danger">彻底删除</button></td></tr>`);
var root_9 = from_html(`<tr><td colspan="7"><div class="empty">保管区里没有文件</div></td></tr>`);
var root_10 = from_html(`<div class="tiny" style="padding:0 0 10px"> </div> <h3 style="font-size:14px;margin:0 0 8px">单据 <span class="tiny"> </span></h3> <table class="tb"><thead><tr><th>类型</th><th>编号</th><th>客户 / 标题</th><th>制单人</th><th>删除时间</th><th>保管</th><th>操作</th></tr></thead><tbody></tbody></table> <h3 style="font-size:14px;margin:18px 0 8px">文件 <span class="tiny"> </span></h3> <table class="tb"><thead><tr><th>文件名</th><th>大小</th><th>类别</th><th>归属人</th><th>删除时间</th><th>保管</th><th>操作</th></tr></thead><tbody></tbody></table>`, 1);
var root_11 = from_html(`<tr><td><span> </span></td><td class="mono"> </td><td> </td><td class="tiny"> </td><td class="tiny nowrap"> </td><td><span class="badge" style="background:#fff3e0;color:#a15c00"> </span></td><td class="nowrap"><button class="btn sm">查看</button> <button class="btn sm">恢复</button> <button class="btn sm danger"> </button></td></tr>`);
var root_12 = from_html(`<tr><td colspan="7"><div class="empty">回收站里没有单据</div></td></tr>`);
var root_13 = from_html(`<table class="tb"><thead><tr><th>类型</th><th>编号</th><th>客户 / 标题</th><th>制单人</th><th>删除时间</th><th>保留</th><th>操作</th></tr></thead><tbody></tbody></table>`);
var root_14 = from_html(`<tr><td><b> </b></td><td class="tiny"> </td><td class="tiny"> </td><td class="tiny"> </td><td class="tiny nowrap"> </td><td><span class="badge" style="background:#fff3e0;color:#a15c00"> </span></td><td class="nowrap"><button class="btn sm">恢复</button> <button class="btn sm danger"> </button></td></tr>`);
var root_15 = from_html(`<tr><td colspan="7"><div class="empty">回收站里没有文件</div></td></tr>`);
var root_16 = from_html(`<table class="tb"><thead><tr><th>文件名</th><th>大小</th><th>类别</th><th>归属人</th><th>删除时间</th><th>保留</th><th>操作</th></tr></thead><tbody></tbody></table>`);
var root_17 = from_html(`<div class="card"><div class="toolbar"><div style="display:flex;gap:4px;background:#f3f6fb;border-radius:9px;padding:3px"><a style="border:0;padding:5px 14px"> </a> <a style="border:0;padding:5px 14px"> </a> <!></div> <div class="spacer"></div> <div class="tiny">到期由系统每 6 小时自动处理一次</div></div> <!></div>`);
var root_18 = from_html(`<button class="btn primary">关闭</button>`);
var root_19 = from_html(`<div class="empty" style="padding:24px">正在读取…</div>`);
var root_20 = from_html(`<div class="tiny" style="margin-top:2px"> </div>`);
var root_21 = from_html(`<th style="width:55px">单位</th>`);
var root_22 = from_html(`<th class="right" style="width:90px">单价</th><th class="right" style="width:100px">金额</th>`, 1);
var root_23 = from_html(`<td class="c"> </td>`);
var root_24 = from_html(`<td class="right"> </td> <td class="right"> </td>`, 1);
var root_25 = from_html(`<tr><td class="c"></td><td> </td><td> </td><td class="c"> </td><!></tr>`);
var root_26 = from_html(`<tr><td colspan="6"><div class="empty">没有明细</div></td></tr>`);
var root_27 = from_html(`<div class="total-line"><span class="upper"> </span> <span>合计 <span class="sum"> </span></span></div>`);
var root_28 = from_html(`<p class="tiny" style="margin-top:9px"> </p>`);
var root_29 = from_html(`<div class="file-row" style="margin-top:7px"><div class="fi"> </div> <div class="t"><b> </b><span> </span></div> <a class="btn sm" target="_blank">查看</a></div>`);
var root_30 = from_html(`<div class="tiny" style="padding:6px 0">没有附件</div>`);
var root_31 = from_html(`<div class="lock-note"><b> </b> <span> </span></div> <div style="display:flex;gap:16px;align-items:flex-start;margin-bottom:13px"><div style="flex:1;min-width:0"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span> </span> <b style="font-size:18px"> </b> <span class="badge"> </span></div> <div class="tiny" style="margin-top:6px;line-height:1.8"> </div> <!></div> <div style="flex:none;text-align:right"><div class="tiny">金额</div> <div style="font-size:20px;font-weight:700"> </div></div></div> <div class="kv"><div><div class="k">客户</div><div class="v"> </div></div> <div><div class="k">联系人</div><div class="v"> </div></div> <div><div class="k">电话</div><div class="v"> </div></div> <div><div class="k">地址</div><div class="v"> </div></div> <div><div class="k">交货 / 有效期</div><div class="v"> </div></div> <div><div class="k">税率</div><div class="v"> </div></div></div> <h3 style="font-size:14px;margin:16px 0 8px"> </h3> <table class="tb"><thead><tr><th style="width:40px">#</th><th>品名</th><th>规格型号</th><th style="width:60px">数量</th><!></tr></thead><tbody></tbody></table> <!> <!> <h3 style="font-size:14px;margin:16px 0 4px">附件 <span class="tiny"> </span></h3> <!>`, 1);
var root_32 = from_html(`<!> <!> <!>`, 1);
function Recycle($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const rawKind = untrack(() => $$props.params.get("kind"));
  const kind = untrack(() => rawKind === "file" ? "file" : rawKind === "vault" ? "vault" : "doc");
  const owner = untrack(() => $$props.ctx.state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  let data = state(null);
  let error = state("");
  let loading = state(true);
  let preview = state(
    null
    // 预览中的回收站单据
  );
  let previewLoading = state(false);
  const purgeLabel = user_derived(() => get(isAdmin) ? "移出回收站" : "永久删除");
  const purgeAskDoc = user_derived(() => get(isAdmin) ? `移出回收站后，这张单据会转给管理员再保管 ${get(data)?.vault_days ?? 30} 天，期间只有管理员能恢复，${get(data)?.vault_days ?? 30} 天后才彻底删除。确定继续？` : "立即永久删除这张单据？删除后不可恢复，建议先点「查看」核对内容。");
  const purgeAskFile = user_derived(() => get(isAdmin) ? `移出回收站后，这个文件会转给管理员再保管 ${get(data)?.vault_days ?? 30} 天，期间只有管理员能恢复，${get(data)?.vault_days ?? 30} 天后才彻底删除。确定继续？` : "立即永久删除这个文件？删除后不可恢复。");
  const purgeDone = user_derived(() => get(isAdmin) ? `已移出回收站，转管理员保管 ${get(data)?.vault_days ?? 30} 天` : "已永久删除");
  const vaultCount = user_derived(() => (get(data)?.vault_documents || []).length + (get(data)?.vault_files || []).length);
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const p = new URLSearchParams();
      if (owner) p.set("owner", owner);
      set(data, await $$props.ctx.api("/recycle" + (p.toString() ? "?" + p.toString() : "")), true);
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
  function tabHref(k) {
    const p = new URLSearchParams();
    if (k === "file") p.set("kind", "file");
    if (k === "vault") p.set("kind", "vault");
    if (owner) p.set("owner", owner);
    return "#/recycle" + (p.toString() ? "?" + p.toString() : "");
  }
  function onOwnerChange(e) {
    const v = e.currentTarget.value;
    const p = new URLSearchParams();
    if (kind === "file") p.set("kind", "file");
    else if (kind === "vault") p.set("kind", "vault");
    if (v) p.set("owner", v);
    $$props.ctx.nav("#/recycle" + (p.toString() ? "?" + p.toString() : ""));
  }
  function kb(n) {
    return (Number(n) / 1024).toFixed(0) + " KB";
  }
  function fileMark(f) {
    if (/^image\//.test(f.mime || "")) return "IMG";
    return String((f.name || "").split(".").pop() || "FILE").slice(0, 4).toUpperCase();
  }
  async function viewDoc(d) {
    set(previewLoading, true);
    set(preview, { doc_no: d.doc_no }, true);
    try {
      set(preview, await $$props.ctx.api("/recycle/documents/" + d.id), true);
    } catch (e) {
      set(preview, null);
      $$props.ctx.toast(e.message, true);
    } finally {
      set(previewLoading, false);
    }
  }
  async function act(path, method, done, ask) {
    if (ask && !await $$props.ctx.confirmBox(ask, get(purgeLabel))) return;
    try {
      await $$props.ctx.api(path, { method });
      $$props.ctx.toast(done);
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  const pv = user_derived(() => get(preview) || {});
  const pvPayload = user_derived(() => get(pv).payload || {});
  const pvItems = user_derived(() => (Array.isArray(get(pvPayload).items) ? get(pvPayload).items : []).filter((it) => it && (it.name || it.spec)));
  var fragment = root_32();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var div = root_2();
      var node_1 = child(div);
      {
        var consequent = ($$anchor3) => {
          var select = root_1();
          var option = child(select);
          option.value = option.__value = "";
          var node_2 = sibling(option);
          each(node_2, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor4, o) => {
            var option_1 = root();
            var text = only_child(option_1);
            var option_1_value = {};
            template_effect(
              ($0) => {
                set_text(text, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                if (option_1_value !== (option_1_value = $0)) {
                  option_1.value = (option_1.__value = option_1_value) ?? "";
                }
              },
              [() => String(get(o).id)]
            );
            append($$anchor4, option_1);
          });
          var select_value;
          init_select(select);
          template_effect(() => {
            if (select_value !== (select_value = owner)) {
              select.value = (select.__value = select_value) ?? "", select_option(select, select_value);
            }
          });
          delegated("change", select, onOwnerChange);
          append($$anchor3, select);
        };
        if_block(node_1, ($$render) => {
          if (get(isAdmin)) $$render(consequent);
        });
      }
      append($$anchor2, div);
    };
    PageHead(node, { title: "回收站", raw: true, actions, $$slots: { actions: true } });
  }
  var node_3 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var div_1 = root_3();
      var div_2 = child(div_1);
      var text_1 = sibling(child(div_2), 1, true);
      template_effect(() => set_text(text_1, get(error)));
      append($$anchor2, div_1);
    };
    var consequent_2 = ($$anchor2) => {
      var div_3 = root_4();
      append($$anchor2, div_3);
    };
    var consequent_6 = ($$anchor2) => {
      var div_4 = root_17();
      var div_5 = child(div_4);
      var div_6 = child(div_5);
      var a = child(div_6);
      var text_2 = only_child(a);
      var a_1 = sibling(a, 2);
      var text_3 = only_child(a_1);
      var node_4 = sibling(a_1, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var a_2 = root_5();
          var text_4 = only_child(a_2);
          template_effect(
            ($0) => {
              set_class(a_2, 1, `btn ghost ${kind === "vault" ? "primary" : ""}`);
              set_attribute(a_2, "href", $0);
              set_text(text_4, `管理员保管区 ${get(vaultCount) ?? ""}`);
            },
            [() => tabHref("vault")]
          );
          append($$anchor3, a_2);
        };
        if_block(node_4, ($$render) => {
          if (get(isAdmin)) $$render(consequent_3);
        });
      }
      var node_5 = sibling(div_5, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var fragment_1 = root_10();
          var div_7 = first_child(fragment_1);
          var text_5 = only_child(div_7);
          var h3 = sibling(div_7, 2);
          var span = sibling(child(h3));
          var text_6 = only_child(span);
          var table = sibling(h3, 2);
          var tbody = sibling(child(table));
          each(
            tbody,
            21,
            () => get(data).vault_documents,
            (d) => d.id,
            ($$anchor4, d) => {
              var tr = root_6();
              var td = child(tr);
              var span_1 = child(td);
              var text_7 = only_child(span_1, true);
              var td_1 = sibling(td);
              var text_8 = only_child(td_1, true);
              var td_2 = sibling(td_1);
              var text_9 = only_child(td_2, true);
              var td_3 = sibling(td_2);
              var text_10 = only_child(td_3, true);
              var td_4 = sibling(td_3);
              var text_11 = only_child(td_4, true);
              var td_5 = sibling(td_4);
              var span_2 = child(td_5);
              var text_12 = only_child(span_2);
              var td_6 = sibling(td_5);
              var button = child(td_6);
              var button_1 = sibling(button, 2);
              var button_2 = sibling(button_1, 2);
              template_effect(
                ($0, $1) => {
                  set_class(span_1, 1, `type-tag ${get(d).type ?? ""}`);
                  set_text(text_7, $0);
                  set_text(text_8, get(d).doc_no);
                  set_text(text_9, get(d).customer_name || get(d).title || "—");
                  set_text(text_10, get(d).owner_name || get(d).owner_username || "—");
                  set_text(text_11, $1);
                  set_text(text_12, `剩 ${get(d).days_left ?? ""} 天`);
                },
                [
                  () => $$props.ctx.typeLabel(get(d).type),
                  () => $$props.ctx.dt(get(d).deleted_at)
                ]
              );
              delegated("click", button, () => viewDoc(get(d)));
              delegated("click", button_1, () => act("/recycle/vault/documents/" + get(d).id + "/restore", "POST", "单据已恢复回正常列表"));
              delegated("click", button_2, () => act("/recycle/vault/documents/" + get(d).id, "DELETE", "已彻底删除", "跳过剩余保管期，立刻彻底删除这张单据和它的明细？删除后无法恢复。"));
              append($$anchor4, tr);
            },
            ($$anchor4) => {
              var tr_1 = root_7();
              append($$anchor4, tr_1);
            }
          );
          var h3_1 = sibling(table, 2);
          var span_3 = sibling(child(h3_1));
          var text_13 = only_child(span_3);
          var table_1 = sibling(h3_1, 2);
          var tbody_1 = sibling(child(table_1));
          each(
            tbody_1,
            21,
            () => get(data).vault_files,
            (f) => f.id,
            ($$anchor4, f) => {
              var tr_2 = root_8();
              var td_7 = child(tr_2);
              var b = child(td_7);
              var text_14 = only_child(b, true);
              var td_8 = sibling(td_7);
              var text_15 = only_child(td_8, true);
              var td_9 = sibling(td_8);
              var text_16 = only_child(td_9, true);
              var td_10 = sibling(td_9);
              var text_17 = only_child(td_10, true);
              var td_11 = sibling(td_10);
              var text_18 = only_child(td_11, true);
              var td_12 = sibling(td_11);
              var span_4 = child(td_12);
              var text_19 = only_child(span_4);
              var td_13 = sibling(td_12);
              var button_3 = child(td_13);
              var button_4 = sibling(button_3, 2);
              template_effect(
                ($0, $1) => {
                  set_text(text_14, get(f).name);
                  set_text(text_15, $0);
                  set_text(text_16, get(f).category || "other");
                  set_text(text_17, get(f).owner_name || get(f).owner_username || "—");
                  set_text(text_18, $1);
                  set_text(text_19, `剩 ${get(f).days_left ?? ""} 天`);
                },
                [
                  () => kb(get(f).size),
                  () => $$props.ctx.dt(get(f).deleted_at)
                ]
              );
              delegated("click", button_3, () => act("/recycle/vault/files/" + get(f).id + "/restore", "POST", "文件已恢复回文件库"));
              delegated("click", button_4, () => act("/recycle/vault/files/" + get(f).id, "DELETE", "已彻底删除", "跳过剩余保管期，立刻彻底删除这个文件和磁盘上的实体？删除后无法恢复。"));
              append($$anchor4, tr_2);
            },
            ($$anchor4) => {
              var tr_3 = root_9();
              append($$anchor4, tr_3);
            }
          );
          template_effect(() => {
            set_text(text_5, `这里的条目已经从回收站「永久删除」，磁盘文件仍在服务器上再保留 ${get(data).vault_days ?? ""} 天，只有管理员能看到和恢复，到期后自动彻底删除。`);
            set_text(text_6, `${get(data).vault_documents.length ?? ""} 张`);
            set_text(text_13, `${get(data).vault_files.length ?? ""} 个`);
          });
          append($$anchor3, fragment_1);
        };
        var consequent_5 = ($$anchor3) => {
          var table_2 = root_13();
          var tbody_2 = sibling(child(table_2));
          each(
            tbody_2,
            21,
            () => get(data).documents,
            (d) => d.id,
            ($$anchor4, d) => {
              var tr_4 = root_11();
              var td_14 = child(tr_4);
              var span_5 = child(td_14);
              var text_20 = only_child(span_5, true);
              var td_15 = sibling(td_14);
              var text_21 = only_child(td_15, true);
              var td_16 = sibling(td_15);
              var text_22 = only_child(td_16, true);
              var td_17 = sibling(td_16);
              var text_23 = only_child(td_17, true);
              var td_18 = sibling(td_17);
              var text_24 = only_child(td_18, true);
              var td_19 = sibling(td_18);
              var span_6 = child(td_19);
              var text_25 = only_child(span_6);
              var td_20 = sibling(td_19);
              var button_5 = child(td_20);
              var button_6 = sibling(button_5, 2);
              var button_7 = sibling(button_6, 2);
              var text_26 = only_child(button_7, true);
              template_effect(
                ($0, $1) => {
                  set_class(span_5, 1, `type-tag ${get(d).type ?? ""}`);
                  set_text(text_20, $0);
                  set_text(text_21, get(d).doc_no);
                  set_text(text_22, get(d).customer_name || get(d).title || "—");
                  set_text(text_23, get(d).owner_name || get(d).owner_username || "—");
                  set_text(text_24, $1);
                  set_text(text_25, `剩 ${get(d).days_left ?? ""} 天`);
                  set_text(text_26, get(purgeLabel));
                },
                [
                  () => $$props.ctx.typeLabel(get(d).type),
                  () => $$props.ctx.dt(get(d).deleted_at)
                ]
              );
              delegated("click", button_5, () => viewDoc(get(d)));
              delegated("click", button_6, () => act("/recycle/documents/" + get(d).id + "/restore", "POST", "单据已恢复"));
              delegated("click", button_7, () => act("/recycle/documents/" + get(d).id, "DELETE", get(purgeDone), get(purgeAskDoc)));
              append($$anchor4, tr_4);
            },
            ($$anchor4) => {
              var tr_5 = root_12();
              append($$anchor4, tr_5);
            }
          );
          append($$anchor3, table_2);
        };
        var alternate = ($$anchor3) => {
          var table_3 = root_16();
          var tbody_3 = sibling(child(table_3));
          each(
            tbody_3,
            21,
            () => get(data).files,
            (f) => f.id,
            ($$anchor4, f) => {
              var tr_6 = root_14();
              var td_21 = child(tr_6);
              var b_1 = child(td_21);
              var text_27 = only_child(b_1, true);
              var td_22 = sibling(td_21);
              var text_28 = only_child(td_22, true);
              var td_23 = sibling(td_22);
              var text_29 = only_child(td_23, true);
              var td_24 = sibling(td_23);
              var text_30 = only_child(td_24, true);
              var td_25 = sibling(td_24);
              var text_31 = only_child(td_25, true);
              var td_26 = sibling(td_25);
              var span_7 = child(td_26);
              var text_32 = only_child(span_7);
              var td_27 = sibling(td_26);
              var button_8 = child(td_27);
              var button_9 = sibling(button_8, 2);
              var text_33 = only_child(button_9, true);
              template_effect(
                ($0, $1) => {
                  set_text(text_27, get(f).name);
                  set_text(text_28, $0);
                  set_text(text_29, get(f).category || "other");
                  set_text(text_30, get(f).owner_name || get(f).owner_username || "—");
                  set_text(text_31, $1);
                  set_text(text_32, `剩 ${get(f).days_left ?? ""} 天`);
                  set_text(text_33, get(purgeLabel));
                },
                [
                  () => kb(get(f).size),
                  () => $$props.ctx.dt(get(f).deleted_at)
                ]
              );
              delegated("click", button_8, () => act("/recycle/files/" + get(f).id + "/restore", "POST", "文件已恢复"));
              delegated("click", button_9, () => act("/recycle/files/" + get(f).id, "DELETE", get(purgeDone), get(purgeAskFile)));
              append($$anchor4, tr_6);
            },
            ($$anchor4) => {
              var tr_7 = root_15();
              append($$anchor4, tr_7);
            }
          );
          append($$anchor3, table_3);
        };
        if_block(node_5, ($$render) => {
          if (kind === "vault") $$render(consequent_4);
          else if (kind === "doc") $$render(consequent_5, 1);
          else $$render(alternate, -1);
        });
      }
      template_effect(
        ($0, $1) => {
          set_class(a, 1, `btn ghost ${kind === "doc" ? "primary" : ""}`);
          set_attribute(a, "href", $0);
          set_text(text_2, `单据 ${get(data).documents.length ?? ""}`);
          set_class(a_1, 1, `btn ghost ${kind === "file" ? "primary" : ""}`);
          set_attribute(a_1, "href", $1);
          set_text(text_3, `文件 ${get(data).files.length ?? ""}`);
        },
        [() => tabHref("doc"), () => tabHref("file")]
      );
      append($$anchor2, div_4);
    };
    if_block(node_3, ($$render) => {
      if (get(error)) $$render(consequent_1);
      else if (get(loading) && !get(data)) $$render(consequent_2, 1);
      else if (get(data)) $$render(consequent_6, 2);
    });
  }
  var node_6 = sibling(node_3, 2);
  {
    var consequent_13 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var button_10 = root_18();
          delegated("click", button_10, () => {
            set(preview, null);
          });
          append($$anchor3, button_10);
        };
        let $0 = user_derived(() => "回收站单据 · " + (get(pv).doc_no || "查看"));
        Modal($$anchor2, {
          get title() {
            return get($0);
          },
          wide: true,
          onclose: () => {
            set(preview, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_3 = comment();
            var node_7 = first_child(fragment_3);
            {
              var consequent_7 = ($$anchor4) => {
                var div_8 = root_19();
                append($$anchor4, div_8);
              };
              var alternate_3 = ($$anchor4) => {
                var fragment_4 = root_31();
                var div_9 = first_child(fragment_4);
                var b_2 = child(div_9);
                var text_34 = only_child(b_2, true);
                var span_8 = sibling(b_2, 2);
                var text_35 = only_child(span_8);
                var div_10 = sibling(div_9, 2);
                var div_11 = child(div_10);
                var div_12 = child(div_11);
                var span_9 = child(div_12);
                var text_36 = only_child(span_9, true);
                var b_3 = sibling(span_9, 2);
                var text_37 = only_child(b_3, true);
                var span_10 = sibling(b_3, 2);
                var text_38 = only_child(span_10, true);
                var div_13 = sibling(div_12, 2);
                var text_39 = only_child(div_13);
                var node_8 = sibling(div_13, 2);
                {
                  var consequent_8 = ($$anchor5) => {
                    var div_14 = root_20();
                    var text_40 = only_child(div_14);
                    template_effect(($02) => set_text(text_40, `上游单据：${$02 ?? ""} ${get(pv).parent.doc_no ?? ""}`), [() => $$props.ctx.typeLabel(get(pv).parent.type)]);
                    append($$anchor5, div_14);
                  };
                  if_block(node_8, ($$render) => {
                    if (get(pv).parent) $$render(consequent_8);
                  });
                }
                var div_15 = sibling(div_11, 2);
                var div_16 = sibling(child(div_15), 2);
                var text_41 = only_child(div_16);
                var div_17 = sibling(div_10, 2);
                var div_18 = child(div_17);
                var div_19 = sibling(child(div_18));
                var text_42 = only_child(div_19, true);
                var div_20 = sibling(div_18, 2);
                var div_21 = sibling(child(div_20));
                var text_43 = only_child(div_21, true);
                var div_22 = sibling(div_20, 2);
                var div_23 = sibling(child(div_22));
                var text_44 = only_child(div_23, true);
                var div_24 = sibling(div_22, 2);
                var div_25 = sibling(child(div_24));
                var text_45 = only_child(div_25, true);
                var div_26 = sibling(div_24, 2);
                var div_27 = sibling(child(div_26));
                var text_46 = only_child(div_27, true);
                var div_28 = sibling(div_26, 2);
                var div_29 = sibling(child(div_28));
                var text_47 = only_child(div_29, true);
                var h3_2 = sibling(div_17, 2);
                var text_48 = only_child(h3_2);
                var table_4 = sibling(h3_2, 2);
                var thead = child(table_4);
                var tr_8 = child(thead);
                var node_9 = sibling(child(tr_8), 4);
                {
                  var consequent_9 = ($$anchor5) => {
                    var th = root_21();
                    append($$anchor5, th);
                  };
                  var alternate_1 = ($$anchor5) => {
                    var fragment_5 = root_22();
                    append($$anchor5, fragment_5);
                  };
                  if_block(node_9, ($$render) => {
                    if (get(pv).type === "delivery") $$render(consequent_9);
                    else $$render(alternate_1, -1);
                  });
                }
                var tbody_4 = sibling(thead);
                each(
                  tbody_4,
                  21,
                  () => get(pvItems),
                  index,
                  ($$anchor5, it, i) => {
                    var tr_9 = root_25();
                    var td_28 = child(tr_9);
                    td_28.textContent = i + 1;
                    var td_29 = sibling(td_28);
                    var text_49 = only_child(td_29, true);
                    var td_30 = sibling(td_29);
                    var text_50 = only_child(td_30, true);
                    var td_31 = sibling(td_30);
                    var text_51 = only_child(td_31, true);
                    var node_10 = sibling(td_31);
                    {
                      var consequent_10 = ($$anchor6) => {
                        var td_32 = root_23();
                        var text_52 = only_child(td_32, true);
                        template_effect(() => set_text(text_52, get(it).unit || ""));
                        append($$anchor6, td_32);
                      };
                      var alternate_2 = ($$anchor6) => {
                        var fragment_6 = root_24();
                        var td_33 = first_child(fragment_6);
                        var text_53 = only_child(td_33);
                        var td_34 = sibling(td_33, 2);
                        var text_54 = only_child(td_34);
                        template_effect(
                          ($02, $1) => {
                            set_text(text_53, `￥${$02 ?? ""}`);
                            set_text(text_54, `￥${$1 ?? ""}`);
                          },
                          [
                            () => $$props.ctx.fmt(get(it).price),
                            () => $$props.ctx.fmt((Number(get(it).qty) || 0) * (Number(get(it).price) || 0))
                          ]
                        );
                        append($$anchor6, fragment_6);
                      };
                      if_block(node_10, ($$render) => {
                        if (get(pv).type === "delivery") $$render(consequent_10);
                        else $$render(alternate_2, -1);
                      });
                    }
                    template_effect(() => {
                      set_text(text_49, get(it).name);
                      set_text(text_50, get(it).spec);
                      set_text(text_51, get(it).qty);
                    });
                    append($$anchor5, tr_9);
                  },
                  ($$anchor5) => {
                    var tr_10 = root_26();
                    append($$anchor5, tr_10);
                  }
                );
                var node_11 = sibling(table_4, 2);
                {
                  var consequent_11 = ($$anchor5) => {
                    var div_30 = root_27();
                    var span_11 = child(div_30);
                    var text_55 = only_child(span_11);
                    var span_12 = sibling(span_11, 2);
                    var span_13 = sibling(child(span_12));
                    var text_56 = only_child(span_13);
                    template_effect(
                      ($02, $1) => {
                        set_text(text_55, `大写：${$02 ?? ""}`);
                        set_text(text_56, `￥${$1 ?? ""}`);
                      },
                      [
                        () => $$props.ctx.cnyUpper(get(pv).amount),
                        () => $$props.ctx.fmt(get(pv).amount)
                      ]
                    );
                    append($$anchor5, div_30);
                  };
                  if_block(node_11, ($$render) => {
                    if (get(pv).type !== "delivery") $$render(consequent_11);
                  });
                }
                var node_12 = sibling(node_11, 2);
                {
                  var consequent_12 = ($$anchor5) => {
                    var p_1 = root_28();
                    var text_57 = only_child(p_1);
                    template_effect(() => set_text(text_57, `备注：${(get(pv).remark || get(pvPayload).remark) ?? ""}`));
                    append($$anchor5, p_1);
                  };
                  if_block(node_12, ($$render) => {
                    if (get(pv).remark || get(pvPayload).remark) $$render(consequent_12);
                  });
                }
                var h3_3 = sibling(node_12, 2);
                var span_14 = sibling(child(h3_3));
                var text_58 = only_child(span_14);
                var node_13 = sibling(h3_3, 2);
                each(
                  node_13,
                  17,
                  () => get(pv).files || [],
                  (f) => f.id,
                  ($$anchor5, f) => {
                    var div_31 = root_29();
                    var div_32 = child(div_31);
                    var text_59 = only_child(div_32, true);
                    var div_33 = sibling(div_32, 2);
                    var b_4 = child(div_33);
                    var text_60 = only_child(b_4, true);
                    var span_15 = sibling(b_4);
                    var text_61 = only_child(span_15, true);
                    var a_3 = sibling(div_33, 2);
                    template_effect(
                      ($02, $1, $2) => {
                        set_text(text_59, $02);
                        set_text(text_60, get(f).name);
                        set_text(text_61, $1);
                        set_attribute(a_3, "href", $2);
                      },
                      [
                        () => fileMark(get(f)),
                        () => kb(get(f).size),
                        () => $$props.ctx.fileUrl(get(f).id)
                      ]
                    );
                    append($$anchor5, div_31);
                  },
                  ($$anchor5) => {
                    var div_34 = root_30();
                    append($$anchor5, div_34);
                  }
                );
                template_effect(
                  ($02, $1, $2, $3) => {
                    set_text(text_34, get(pv).in_vault ? "已移出回收站 · 管理员保管中" : "已删除 · 只读查看");
                    set_text(text_35, `删除于 ${$02 ?? ""}，操作人 ${(get(pv).deleted_by_name || get(pv).deleted_by_username || "—") ?? ""}；${get(pv).in_vault ? `保管区剩 ${get(pv).days_left} 天，到期彻底删除。` : `剩 ${get(pv).days_left} 天到期自动永久删除。`}恢复后才能编辑或继续流转。`);
                    set_class(span_9, 1, `type-tag ${get(pv).type ?? ""}`);
                    set_text(text_36, $1);
                    set_text(text_37, get(pv).doc_no);
                    set_text(text_38, $2);
                    set_text(text_39, `${(get(pv).customer_name || get(pvPayload).customer || "未填客户") ?? ""} · ${get(pv).doc_date ?? ""} · 制单 ${(get(pv).owner_name || get(pv).owner_username || "—") ?? ""} · 主体 ${(get(pv).company_name || "—") ?? ""}`);
                    set_text(text_41, `￥${$3 ?? ""}`);
                    set_text(text_42, get(pv).customer_name || get(pvPayload).customer || "未填客户");
                    set_text(text_43, get(pvPayload).cust && (get(pvPayload).cust.contact || get(pvPayload).cust.rep) || get(pv).customer_contact || "—");
                    set_text(text_44, get(pvPayload).cust && get(pvPayload).cust.phone || get(pv).customer_phone || "—");
                    set_text(text_45, get(pvPayload).cust && get(pvPayload).cust.addr || get(pv).customer_addr || "—");
                    set_text(text_46, get(pvPayload).terms && (get(pvPayload).terms.delivery || get(pvPayload).terms.validDays) || (get(pvPayload).validDays ? get(pvPayload).validDays + " 天" : "—"));
                    set_text(text_47, get(pvPayload).taxRate != null ? get(pvPayload).taxRate + "%" : "—");
                    set_text(text_48, `明细（${get(pvItems).length ?? ""} 行）`);
                    set_text(text_58, `${(get(pv).files || []).length ?? ""} 个`);
                  },
                  [
                    () => $$props.ctx.dt(get(pv).deleted_at),
                    () => $$props.ctx.typeLabel(get(pv).type),
                    () => $$props.ctx.statusLabel(get(pv).type, get(pv).status),
                    () => $$props.ctx.fmt(get(pv).amount)
                  ]
                );
                append($$anchor4, fragment_4);
              };
              if_block(node_7, ($$render) => {
                if (get(previewLoading)) $$render(consequent_7);
                else $$render(alternate_3, -1);
              });
            }
            append($$anchor3, fragment_3);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_6, ($$render) => {
      if (get(preview)) $$render(consequent_13);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["change", "click"]);
export {
  Recycle as default
};
