/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, a as user_effect, s as state, p as proxy, i as if_block, b as append, c as pop, d as push, D as comment, l as first_child, f as from_html, e as set, g as get, j as child, m as sibling, n as each, o as only_child, t as template_effect, q as set_text, r as reset, k as delegate, h as user_derived, C as Card, w as next, J as text, G as set_attribute, x as clsx, y as cn, z as set_class, O as index, B as Button, N as to_array, F as delegated } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { B as Badge } from "./badge.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { S as Segmented } from "./segmented.js";
import { C as Check, B as Bulkbar } from "./bulkbar.js";
import { O as Ops_result } from "./ops-result.js";
import { c as tdCls, d as tdRightCls, a as thCls, t as tableCls, e as rowCls, b as thRightCls } from "./table.js";
var root = from_html(`<option> </option>`);
var root_1 = from_html(`<option>全部成员</option> <!>`, 1);
var root_2 = from_html(`<div class="mb-3"><!></div>`);
var root_3 = from_html(`<div class="px-4 pb-3"><!></div>`);
var root_4 = from_html(`<!> <button type="button" class="inline-flex h-7 items-center rounded-[6px] border border-destructive/35 bg-card px-2 text-[12px] font-medium text-destructive transition-colors hover:bg-destructive/10">彻底删除</button>`, 1);
var root_5 = from_html(`<div class="border-b border-border px-4 py-2.5"><!></div>`);
var root_6 = from_html(`<tr><td><!></td><td><span> </span></td><td> </td><td> </td><td> </td><td> </td><td><!></td><td><div class="flex justify-end gap-1.5"><!> <!> <!></div></td></tr>`);
var root_7 = from_html(`<!> <div class="overflow-x-auto"><table><thead><tr><th><!></th><th>类型</th><th>编号</th><th>客户 / 标题</th><th>制单人</th><th>删除时间</th><th>保管</th><th>操作</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_8 = from_html(`<tr><td><!></td><td> </td><td> </td><td> </td><td> </td><td> </td><td><!></td><td><div class="flex justify-end gap-1.5"><!> <!></div></td></tr>`);
var root_9 = from_html(`<!> <div class="overflow-x-auto"><table><thead><tr><th><!></th><th>文件名</th><th>大小</th><th>类别</th><th>归属人</th><th>删除时间</th><th>保管</th><th>操作</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_10 = from_html(`<div class="border-b border-border bg-muted/50 px-4 py-2.5 text-[11.5px] leading-relaxed text-muted-foreground"> </div> <div class="flex items-center gap-2 px-4 pb-2 pt-3"><span class="text-[13px] font-semibold text-foreground">单据</span> <!></div> <!> <div class="flex items-center gap-2 px-4 pb-2 pt-4"><span class="text-[13px] font-semibold text-foreground">文件</span> <!></div> <!>`, 1);
var root_11 = from_html(`<div class="p-4"><!></div>`);
var root_12 = from_html(`<!> <button type="button" class="inline-flex h-7 items-center rounded-[6px] border border-destructive/35 bg-card px-2 text-[12px] font-medium text-destructive transition-colors hover:bg-destructive/10"> </button>`, 1);
var root_13 = from_html(`<!> <div class="overflow-x-auto"><table><thead><tr><th><!></th><th>类型</th><th>编号</th><th>客户 / 标题</th><th>制单人</th><th>删除时间</th><th>保留</th><th>操作</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_14 = from_html(`<!> <div class="overflow-x-auto"><table><thead><tr><th><!></th><th>文件名</th><th>大小</th><th>类别</th><th>归属人</th><th>删除时间</th><th>保留</th><th>操作</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_15 = from_html(`<div class="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3"><!> <span class="ml-auto text-[11.5px] text-muted-foreground"> </span></div> <!>`, 1);
var root_16 = from_html(`<!> <!>`, 1);
var root_17 = from_html(`<div class="mt-0.5 text-[12px] text-muted-foreground"> </div>`);
var root_18 = from_html(`<div class="min-w-0"><div class="text-[11px] text-muted-foreground"> </div> <div class="truncate text-[12.5px] text-foreground"> </div></div>`);
var root_19 = from_html(`<th>单位</th>`);
var root_20 = from_html(`<th>单价</th> <th>金额</th>`, 1);
var root_21 = from_html(`<td> </td>`);
var root_22 = from_html(`<td> </td> <td> </td>`, 1);
var root_23 = from_html(`<tr><td></td><td> </td><td> </td><td> </td><!></tr>`);
var root_24 = from_html(`<tr><td colspan="6" class="p-3"><!></td></tr>`);
var root_25 = from_html(`<div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-[12px]"><span class="text-muted-foreground"> </span> <span class="text-foreground/80">合计 <span class="ml-1 text-[15px] font-bold tabular-nums text-foreground"> </span></span></div>`);
var root_26 = from_html(`<p class="mt-2 text-[12px] text-muted-foreground"> </p>`);
var root_27 = from_html(`<div class="flex items-center gap-2.5 rounded-lg border border-border px-2.5 py-2"><div class="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground"> </div> <div class="min-w-0 flex-1"><div class="truncate text-[12.5px] text-foreground"> </div> <div class="text-[11px] tabular-nums text-muted-foreground"> </div></div> <!></div>`);
var root_28 = from_html(`<div class="text-[12px] text-muted-foreground">没有附件</div>`);
var root_29 = from_html(`<div class="rounded-lg border border-warning/30 bg-warning/8 px-3.5 py-2.5 text-[12px] leading-relaxed"><b class="text-foreground"> </b> <p class="mt-1 text-muted-foreground"> </p></div> <div class="mt-3.5 flex items-start gap-4"><div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2"><span> </span> <b class="font-mono text-[16px] text-foreground"> </b> <!></div> <div class="mt-1.5 text-[12px] leading-relaxed text-muted-foreground"> </div> <!></div> <div class="shrink-0 text-right"><div class="text-[11.5px] text-muted-foreground">金额</div> <div class="text-[20px] font-bold tabular-nums text-foreground"> </div></div></div> <div class="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 rounded-lg border border-border bg-muted/40 px-3.5 py-3 sm:grid-cols-3"></div> <div class="mt-4 flex items-center gap-2"><span class="text-[13px] font-semibold text-foreground">明细</span> <!></div> <div class="mt-2 overflow-hidden rounded-lg border border-border"><table><thead><tr><th>#</th><th>品名</th><th>规格型号</th><th>数量</th><!></tr></thead><tbody></tbody></table></div> <!> <!> <div class="mt-4 flex items-center gap-2"><span class="text-[13px] font-semibold text-foreground">附件</span> <!></div> <div class="mt-2 space-y-1.5"></div>`, 1);
var root_30 = from_html(`<div class="ui-v2"><!> <!> <!></div>`);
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
  let preview = state(null);
  let previewLoading = state(false);
  let opResult = state(null);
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
      if (get(data)) {
        const keep = (ids, rows) => ids.filter((id) => (rows || []).some((r) => Number(r.id) === id));
        set(selDocs, keep(get(selDocs), get(data).documents), true);
        set(selFiles, keep(get(selFiles), get(data).files), true);
        set(selVDocs, keep(get(selVDocs), get(data).vault_documents || []), true);
        set(selVFiles, keep(get(selVFiles), get(data).vault_files || []), true);
      }
      $$props.onReady?.();
    }
  }
  user_effect(() => {
    load();
  });
  let selDocs = state(proxy([]));
  let selFiles = state(proxy([]));
  let selVDocs = state(proxy([]));
  let selVFiles = state(proxy([]));
  const setDocs = user_derived(() => new Set(get(selDocs)));
  const setFiles = user_derived(() => new Set(get(selFiles)));
  const setVDocs = user_derived(() => new Set(get(selVDocs)));
  const setVFiles = user_derived(() => new Set(get(selVFiles)));
  const allDocs = user_derived(() => !!get(data) && get(data).documents.length > 0 && get(data).documents.every((d) => get(setDocs).has(Number(d.id))));
  const allFiles = user_derived(() => !!get(data) && get(data).files.length > 0 && get(data).files.every((f) => get(setFiles).has(Number(f.id))));
  const allVDocs = user_derived(() => !!get(data) && (get(data).vault_documents || []).length > 0 && get(data).vault_documents.every((d) => get(setVDocs).has(Number(d.id))));
  const allVFiles = user_derived(() => !!get(data) && (get(data).vault_files || []).length > 0 && get(data).vault_files.every((f) => get(setVFiles).has(Number(f.id))));
  const askBulkDoc = user_derived(() => get(isAdmin) ? `确定把选中的 ${get(selDocs).length} 张单据移出回收站？会转入管理员保管区，${get(data)?.vault_days ?? 30} 天后彻底删除。` : `确定永久删除选中的 ${get(selDocs).length} 张单据？删除后不可恢复，建议先逐条「查看」核对。`);
  const askBulkFile = user_derived(() => get(isAdmin) ? `确定把选中的 ${get(selFiles).length} 个文件移出回收站？会转入管理员保管区，${get(data)?.vault_days ?? 30} 天后彻底删除。` : `确定永久删除选中的 ${get(selFiles).length} 个文件？删除后不可恢复。`);
  function toggleIn(which, id) {
    const cur = which === "doc" ? get(selDocs) : which === "file" ? get(selFiles) : which === "vdoc" ? get(selVDocs) : get(selVFiles);
    const next2 = cur.includes(id) ? cur.filter((x) => x !== id) : cur.concat(id);
    if (which === "doc") set(selDocs, next2, true);
    else if (which === "file") set(selFiles, next2, true);
    else if (which === "vdoc") set(selVDocs, next2, true);
    else set(selVFiles, next2, true);
  }
  function setSel(which, ids) {
    if (which === "doc") set(selDocs, ids, true);
    else if (which === "file") set(selFiles, ids, true);
    else if (which === "vdoc") set(selVDocs, ids, true);
    else set(selVFiles, ids, true);
  }
  function clearSel() {
    set(selDocs, [], true);
    set(selFiles, [], true);
    set(selVDocs, [], true);
    set(selVFiles, [], true);
  }
  function idsOf(rows) {
    return (rows || []).map((r) => Number(r.id));
  }
  async function bulkAct(path, ids, doneText, opts = {}) {
    if (!ids.length) return;
    const unit = opts.unit || "个";
    if (opts.ask && !await $$props.ctx.confirmBox(opts.ask, get(purgeLabel))) return;
    set(opResult, null);
    try {
      const r = await $$props.ctx.api(path, { method: "POST", body: { ids } });
      const failed = r && r.failed || [];
      if (failed.length) {
        set(
          opResult,
          {
            title: opts.title || "批量操作",
            done: Number(r.done) || 0,
            total: Number(r.total) || ids.length,
            unit,
            failed
          },
          true
        );
        $$props.ctx.toast(`成功 ${r.done} ${unit}，${failed.length} ${unit}没处理成`, true);
      } else {
        $$props.ctx.toast(doneText(r));
      }
      clearSel();
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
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
  const typeTone = {
    quote: "bg-[#2f6fd0]/10 text-[#2f6fd0]",
    contract: "bg-primary/10 text-primary",
    delivery: "bg-success/12 text-success"
  };
  const kindValue = user_derived(() => kind);
  var div = root_30();
  var node = child(div);
  Page_head(node, {
    title: "回收站",
    desc: "删除的单据和文件会先进这里，到期由系统每 6 小时自动处理一次",
    children: ($$anchor2, $$slotProps) => {
      var fragment = comment();
      var node_1 = first_child(fragment);
      {
        var consequent = ($$anchor3) => {
          Select($$anchor3, {
            class: "w-[158px]",
            get value() {
              return owner;
            },
            onchange: onOwnerChange,
            children: ($$anchor4, $$slotProps2) => {
              var fragment_2 = root_1();
              var option = first_child(fragment_2);
              option.value = option.__value = "";
              var node_2 = sibling(option, 2);
              each(node_2, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor5, o) => {
                var option_1 = root();
                var text2 = only_child(option_1);
                var option_1_value = {};
                template_effect(
                  ($0) => {
                    set_text(text2, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                    if (option_1_value !== (option_1_value = $0)) {
                      option_1.value = (option_1.__value = option_1_value) ?? "";
                    }
                  },
                  [() => String(get(o).id)]
                );
                append($$anchor5, option_1);
              });
              append($$anchor4, fragment_2);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_1, ($$render) => {
          if (get(isAdmin)) $$render(consequent);
        });
      }
      append($$anchor2, fragment);
    },
    $$slots: { default: true }
  });
  var node_3 = sibling(node, 2);
  {
    var consequent_1 = ($$anchor2) => {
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
    var consequent_2 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在加载回收站…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_14 = ($$anchor2) => {
      var fragment_7 = root_16();
      var node_4 = first_child(fragment_7);
      {
        var consequent_3 = ($$anchor3) => {
          var div_1 = root_2();
          var node_5 = child(div_1);
          Ops_result(node_5, {
            get title() {
              return get(opResult).title;
            },
            get done() {
              return get(opResult).done;
            },
            get total() {
              return get(opResult).total;
            },
            get unit() {
              return get(opResult).unit;
            },
            get failed() {
              return get(opResult).failed;
            },
            onclose: () => set(opResult, null)
          });
          reset(div_1);
          append($$anchor3, div_1);
        };
        if_block(node_4, ($$render) => {
          if (get(opResult)) $$render(consequent_3);
        });
      }
      var node_6 = sibling(node_4, 2);
      Card(node_6, {
        padded: false,
        children: ($$anchor3, $$slotProps) => {
          var fragment_8 = root_15();
          var div_2 = first_child(fragment_8);
          var node_7 = child(div_2);
          {
            let $0 = user_derived(() => [
              { value: "doc", label: `单据 ${get(data).documents.length}` },
              { value: "file", label: `文件 ${get(data).files.length}` },
              ...get(isAdmin) ? [{ value: "vault", label: `管理员保管区 ${get(vaultCount)}` }] : []
            ]);
            Segmented(node_7, {
              get value() {
                return get(kindValue);
              },
              get options() {
                return get($0);
              },
              onchange: (v) => $$props.ctx.nav(tabHref(v || "doc"))
            });
          }
          var span = sibling(node_7, 2);
          var text_1 = only_child(span, true);
          reset(div_2);
          var node_8 = sibling(div_2, 2);
          {
            var consequent_8 = ($$anchor4) => {
              var fragment_9 = root_10();
              var div_3 = first_child(fragment_9);
              var text_2 = only_child(div_3);
              var div_4 = sibling(div_3, 2);
              var node_9 = sibling(child(div_4), 2);
              Badge(node_9, {
                variant: "secondary",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_3 = text();
                  template_effect(() => set_text(text_3, `${get(data).vault_documents.length ?? ""} 张`));
                  append($$anchor5, text_3);
                },
                $$slots: { default: true }
              });
              reset(div_4);
              var node_10 = sibling(div_4, 2);
              {
                var consequent_4 = ($$anchor5) => {
                  var div_5 = root_3();
                  var node_11 = child(div_5);
                  Empty(node_11, { title: "保管区里没有单据" });
                  reset(div_5);
                  append($$anchor5, div_5);
                };
                var alternate = ($$anchor5) => {
                  var fragment_11 = root_7();
                  var node_12 = first_child(fragment_11);
                  {
                    var consequent_5 = ($$anchor6) => {
                      var div_6 = root_5();
                      var node_13 = child(div_6);
                      Bulkbar(node_13, {
                        get count() {
                          return get(selVDocs).length;
                        },
                        get total() {
                          return get(data).vault_documents.length;
                        },
                        unit: "张",
                        onall: () => setSel("vdoc", idsOf(get(data).vault_documents)),
                        onclear: () => setSel("vdoc", []),
                        children: ($$anchor7, $$slotProps2) => {
                          var fragment_12 = root_4();
                          var node_14 = first_child(fragment_12);
                          Button(node_14, {
                            variant: "outline",
                            size: "xs",
                            onclick: () => bulkAct("/recycle/vault/documents/batch-restore", get(selVDocs), (r) => `已恢复 ${r.done} 张单据回正常列表`, { title: "批量恢复单据", unit: "张" }),
                            children: ($$anchor8, $$slotProps3) => {
                              next();
                              var text_4 = text("批量恢复");
                              append($$anchor8, text_4);
                            },
                            $$slots: { default: true }
                          });
                          var button = sibling(node_14, 2);
                          delegated("click", button, () => bulkAct("/recycle/vault/documents/batch-destroy", get(selVDocs), (r) => `已彻底删除 ${r.done} 张单据`, {
                            title: "彻底删除单据",
                            unit: "张",
                            ask: `跳过剩余保管期，立刻彻底删除选中的 ${get(selVDocs).length} 张单据和它们的附件？删除后无法恢复。`
                          }));
                          append($$anchor7, fragment_12);
                        },
                        $$slots: { default: true }
                      });
                      reset(div_6);
                      append($$anchor6, div_6);
                    };
                    if_block(node_12, ($$render) => {
                      if (get(selVDocs).length) $$render(consequent_5);
                    });
                  }
                  var div_7 = sibling(node_12, 2);
                  var table = child(div_7);
                  var thead = child(table);
                  var tr = child(thead);
                  var th = child(tr);
                  var node_15 = child(th);
                  {
                    let $0 = user_derived(() => get(selVDocs).length > 0 && !get(allVDocs));
                    Check(node_15, {
                      get checked() {
                        return get(allVDocs);
                      },
                      get indeterminate() {
                        return get($0);
                      },
                      label: "全选保管区单据",
                      onchange: (v) => setSel("vdoc", v ? idsOf(get(data).vault_documents) : [])
                    });
                  }
                  reset(th);
                  var th_1 = sibling(th);
                  var th_2 = sibling(th_1);
                  var th_3 = sibling(th_2);
                  var th_4 = sibling(th_3);
                  var th_5 = sibling(th_4);
                  var th_6 = sibling(th_5);
                  var th_7 = sibling(th_6);
                  reset(tr);
                  reset(thead);
                  var tbody = sibling(thead);
                  each(tbody, 21, () => get(data).vault_documents, (d) => d.id, ($$anchor6, d) => {
                    var tr_1 = root_6();
                    var td = child(tr_1);
                    var node_16 = child(td);
                    {
                      let $0 = user_derived(() => get(setVDocs).has(Number(get(d).id)));
                      let $1 = user_derived(() => "选择 " + get(d).doc_no);
                      Check(node_16, {
                        get checked() {
                          return get($0);
                        },
                        get label() {
                          return get($1);
                        },
                        onchange: () => toggleIn("vdoc", Number(get(d).id))
                      });
                    }
                    reset(td);
                    var td_1 = sibling(td);
                    var span_1 = child(td_1);
                    var text_5 = only_child(span_1, true);
                    reset(td_1);
                    var td_2 = sibling(td_1);
                    var text_6 = only_child(td_2, true);
                    var td_3 = sibling(td_2);
                    var text_7 = only_child(td_3, true);
                    var td_4 = sibling(td_3);
                    var text_8 = only_child(td_4, true);
                    var td_5 = sibling(td_4);
                    var text_9 = only_child(td_5, true);
                    var td_6 = sibling(td_5);
                    var node_17 = child(td_6);
                    Badge(node_17, {
                      variant: "danger",
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_10 = text();
                        template_effect(() => set_text(text_10, `剩 ${get(d).days_left ?? ""} 天`));
                        append($$anchor7, text_10);
                      },
                      $$slots: { default: true }
                    });
                    reset(td_6);
                    var td_7 = sibling(td_6);
                    var div_8 = child(td_7);
                    var node_18 = child(div_8);
                    Button(node_18, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => viewDoc(get(d)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_11 = text("查看");
                        append($$anchor7, text_11);
                      },
                      $$slots: { default: true }
                    });
                    var node_19 = sibling(node_18, 2);
                    Button(node_19, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => act("/recycle/vault/documents/" + get(d).id + "/restore", "POST", "单据已恢复回正常列表"),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_12 = text("恢复");
                        append($$anchor7, text_12);
                      },
                      $$slots: { default: true }
                    });
                    var node_20 = sibling(node_19, 2);
                    Button(node_20, {
                      variant: "ghost",
                      size: "xs",
                      class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onclick: () => act("/recycle/vault/documents/" + get(d).id, "DELETE", "已彻底删除", "跳过剩余保管期，立刻彻底删除这张单据和它的明细？删除后无法恢复。"),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_13 = text("彻底删除");
                        append($$anchor7, text_13);
                      },
                      $$slots: { default: true }
                    });
                    reset(div_8);
                    reset(td_7);
                    reset(tr_1);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7, $8) => {
                        set_class(tr_1, 1, $0);
                        set_class(td, 1, $1);
                        set_class(td_1, 1, clsx(tdCls));
                        set_class(span_1, 1, $2);
                        set_text(text_5, $3);
                        set_class(td_2, 1, $4);
                        set_text(text_6, get(d).doc_no);
                        set_class(td_3, 1, clsx(tdCls));
                        set_text(text_7, get(d).customer_name || get(d).title || "—");
                        set_class(td_4, 1, $5);
                        set_text(text_8, get(d).owner_name || get(d).owner_username || "—");
                        set_class(td_5, 1, $6);
                        set_text(text_9, $7);
                        set_class(td_6, 1, clsx(tdCls));
                        set_class(td_7, 1, $8);
                      },
                      [
                        () => clsx(cn(rowCls, get(setVDocs).has(Number(get(d).id)) && "bg-primary/[.04]")),
                        () => clsx(cn(tdCls, "w-[42px] pr-0")),
                        () => clsx(cn("inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", typeTone[get(d).type] || "bg-muted text-muted-foreground")),
                        () => $$props.ctx.typeLabel(get(d).type),
                        () => clsx(cn(tdCls, "whitespace-nowrap font-mono text-[12px] text-foreground/75")),
                        () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                        () => $$props.ctx.dt(get(d).deleted_at),
                        () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                      ]
                    );
                    append($$anchor6, tr_1);
                  });
                  reset(tbody);
                  reset(table);
                  reset(div_7);
                  template_effect(
                    ($0) => {
                      set_class(table, 1, clsx(tableCls));
                      set_class(th, 1, $0);
                      set_class(th_1, 1, clsx(thCls));
                      set_class(th_2, 1, clsx(thCls));
                      set_class(th_3, 1, clsx(thCls));
                      set_class(th_4, 1, clsx(thCls));
                      set_class(th_5, 1, clsx(thCls));
                      set_class(th_6, 1, clsx(thCls));
                      set_class(th_7, 1, clsx(thRightCls));
                    },
                    [() => clsx(cn(thCls, "w-[42px] pr-0"))]
                  );
                  append($$anchor5, fragment_11);
                };
                if_block(node_10, ($$render) => {
                  if (!get(data).vault_documents.length) $$render(consequent_4);
                  else $$render(alternate, -1);
                });
              }
              var div_9 = sibling(node_10, 2);
              var node_21 = sibling(child(div_9), 2);
              Badge(node_21, {
                variant: "secondary",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_14 = text();
                  template_effect(() => set_text(text_14, `${get(data).vault_files.length ?? ""} 个`));
                  append($$anchor5, text_14);
                },
                $$slots: { default: true }
              });
              reset(div_9);
              var node_22 = sibling(div_9, 2);
              {
                var consequent_6 = ($$anchor5) => {
                  var div_10 = root_3();
                  var node_23 = child(div_10);
                  Empty(node_23, { title: "保管区里没有文件" });
                  reset(div_10);
                  append($$anchor5, div_10);
                };
                var alternate_1 = ($$anchor5) => {
                  var fragment_15 = root_9();
                  var node_24 = first_child(fragment_15);
                  {
                    var consequent_7 = ($$anchor6) => {
                      var div_11 = root_5();
                      var node_25 = child(div_11);
                      Bulkbar(node_25, {
                        get count() {
                          return get(selVFiles).length;
                        },
                        get total() {
                          return get(data).vault_files.length;
                        },
                        unit: "个",
                        onall: () => setSel("vfile", idsOf(get(data).vault_files)),
                        onclear: () => setSel("vfile", []),
                        children: ($$anchor7, $$slotProps2) => {
                          var fragment_16 = root_4();
                          var node_26 = first_child(fragment_16);
                          Button(node_26, {
                            variant: "outline",
                            size: "xs",
                            onclick: () => bulkAct("/recycle/vault/files/batch-restore", get(selVFiles), (r) => `已恢复 ${r.done} 个文件回文件库`, { title: "批量恢复文件", unit: "个" }),
                            children: ($$anchor8, $$slotProps3) => {
                              next();
                              var text_15 = text("批量恢复");
                              append($$anchor8, text_15);
                            },
                            $$slots: { default: true }
                          });
                          var button_1 = sibling(node_26, 2);
                          delegated("click", button_1, () => bulkAct("/recycle/vault/files/batch-destroy", get(selVFiles), (r) => `已彻底删除 ${r.done} 个文件`, {
                            title: "彻底删除文件",
                            unit: "个",
                            ask: `跳过剩余保管期，立刻彻底删除选中的 ${get(selVFiles).length} 个文件和磁盘实体？删除后无法恢复。`
                          }));
                          append($$anchor7, fragment_16);
                        },
                        $$slots: { default: true }
                      });
                      reset(div_11);
                      append($$anchor6, div_11);
                    };
                    if_block(node_24, ($$render) => {
                      if (get(selVFiles).length) $$render(consequent_7);
                    });
                  }
                  var div_12 = sibling(node_24, 2);
                  var table_1 = child(div_12);
                  var thead_1 = child(table_1);
                  var tr_2 = child(thead_1);
                  var th_8 = child(tr_2);
                  var node_27 = child(th_8);
                  {
                    let $0 = user_derived(() => get(selVFiles).length > 0 && !get(allVFiles));
                    Check(node_27, {
                      get checked() {
                        return get(allVFiles);
                      },
                      get indeterminate() {
                        return get($0);
                      },
                      label: "全选保管区文件",
                      onchange: (v) => setSel("vfile", v ? idsOf(get(data).vault_files) : [])
                    });
                  }
                  reset(th_8);
                  var th_9 = sibling(th_8);
                  var th_10 = sibling(th_9);
                  var th_11 = sibling(th_10);
                  var th_12 = sibling(th_11);
                  var th_13 = sibling(th_12);
                  var th_14 = sibling(th_13);
                  var th_15 = sibling(th_14);
                  reset(tr_2);
                  reset(thead_1);
                  var tbody_1 = sibling(thead_1);
                  each(tbody_1, 21, () => get(data).vault_files, (f) => f.id, ($$anchor6, f) => {
                    var tr_3 = root_8();
                    var td_8 = child(tr_3);
                    var node_28 = child(td_8);
                    {
                      let $0 = user_derived(() => get(setVFiles).has(Number(get(f).id)));
                      let $1 = user_derived(() => "选择 " + get(f).name);
                      Check(node_28, {
                        get checked() {
                          return get($0);
                        },
                        get label() {
                          return get($1);
                        },
                        onchange: () => toggleIn("vfile", Number(get(f).id))
                      });
                    }
                    reset(td_8);
                    var td_9 = sibling(td_8);
                    var text_16 = only_child(td_9, true);
                    var td_10 = sibling(td_9);
                    var text_17 = only_child(td_10, true);
                    var td_11 = sibling(td_10);
                    var text_18 = only_child(td_11, true);
                    var td_12 = sibling(td_11);
                    var text_19 = only_child(td_12, true);
                    var td_13 = sibling(td_12);
                    var text_20 = only_child(td_13, true);
                    var td_14 = sibling(td_13);
                    var node_29 = child(td_14);
                    Badge(node_29, {
                      variant: "danger",
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_21 = text();
                        template_effect(() => set_text(text_21, `剩 ${get(f).days_left ?? ""} 天`));
                        append($$anchor7, text_21);
                      },
                      $$slots: { default: true }
                    });
                    reset(td_14);
                    var td_15 = sibling(td_14);
                    var div_13 = child(td_15);
                    var node_30 = child(div_13);
                    Button(node_30, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => act("/recycle/vault/files/" + get(f).id + "/restore", "POST", "文件已恢复回文件库"),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_22 = text("恢复");
                        append($$anchor7, text_22);
                      },
                      $$slots: { default: true }
                    });
                    var node_31 = sibling(node_30, 2);
                    Button(node_31, {
                      variant: "ghost",
                      size: "xs",
                      class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onclick: () => act("/recycle/vault/files/" + get(f).id, "DELETE", "已彻底删除", "跳过剩余保管期，立刻彻底删除这个文件和磁盘上的实体？删除后无法恢复。"),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_23 = text("彻底删除");
                        append($$anchor7, text_23);
                      },
                      $$slots: { default: true }
                    });
                    reset(div_13);
                    reset(td_15);
                    reset(tr_3);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7, $8, $9) => {
                        set_class(tr_3, 1, $0);
                        set_class(td_8, 1, $1);
                        set_class(td_9, 1, $2);
                        set_text(text_16, get(f).name);
                        set_class(td_10, 1, $3);
                        set_text(text_17, $4);
                        set_class(td_11, 1, $5);
                        set_text(text_18, get(f).category || "other");
                        set_class(td_12, 1, $6);
                        set_text(text_19, get(f).owner_name || get(f).owner_username || "—");
                        set_class(td_13, 1, $7);
                        set_text(text_20, $8);
                        set_class(td_14, 1, clsx(tdCls));
                        set_class(td_15, 1, $9);
                      },
                      [
                        () => clsx(cn(rowCls, get(setVFiles).has(Number(get(f).id)) && "bg-primary/[.04]")),
                        () => clsx(cn(tdCls, "w-[42px] pr-0")),
                        () => clsx(cn(tdCls, "font-medium text-foreground")),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                        () => kb(get(f).size),
                        () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                        () => $$props.ctx.dt(get(f).deleted_at),
                        () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                      ]
                    );
                    append($$anchor6, tr_3);
                  });
                  reset(tbody_1);
                  reset(table_1);
                  reset(div_12);
                  template_effect(
                    ($0) => {
                      set_class(table_1, 1, clsx(tableCls));
                      set_class(th_8, 1, $0);
                      set_class(th_9, 1, clsx(thCls));
                      set_class(th_10, 1, clsx(thCls));
                      set_class(th_11, 1, clsx(thCls));
                      set_class(th_12, 1, clsx(thCls));
                      set_class(th_13, 1, clsx(thCls));
                      set_class(th_14, 1, clsx(thCls));
                      set_class(th_15, 1, clsx(thRightCls));
                    },
                    [() => clsx(cn(thCls, "w-[42px] pr-0"))]
                  );
                  append($$anchor5, fragment_15);
                };
                if_block(node_22, ($$render) => {
                  if (!get(data).vault_files.length) $$render(consequent_6);
                  else $$render(alternate_1, -1);
                });
              }
              template_effect(() => set_text(text_2, `这里的条目已经从回收站「永久删除」，磁盘文件仍在服务器上再保留 ${get(data).vault_days ?? ""} 天，只有管理员能看到和恢复，到期后自动彻底删除。`));
              append($$anchor4, fragment_9);
            };
            var consequent_11 = ($$anchor4) => {
              var fragment_18 = comment();
              var node_32 = first_child(fragment_18);
              {
                var consequent_9 = ($$anchor5) => {
                  var div_14 = root_11();
                  var node_33 = child(div_14);
                  Empty(node_33, {
                    title: "回收站里没有单据",
                    desc: "删除的单据会先在这里保留一段时间，可随时恢复",
                    icon: true
                  });
                  reset(div_14);
                  append($$anchor5, div_14);
                };
                var alternate_2 = ($$anchor5) => {
                  var fragment_19 = root_13();
                  var node_34 = first_child(fragment_19);
                  {
                    var consequent_10 = ($$anchor6) => {
                      var div_15 = root_5();
                      var node_35 = child(div_15);
                      Bulkbar(node_35, {
                        get count() {
                          return get(selDocs).length;
                        },
                        get total() {
                          return get(data).documents.length;
                        },
                        unit: "张",
                        onall: () => setSel("doc", idsOf(get(data).documents)),
                        onclear: () => setSel("doc", []),
                        children: ($$anchor7, $$slotProps2) => {
                          var fragment_20 = root_12();
                          var node_36 = first_child(fragment_20);
                          Button(node_36, {
                            variant: "outline",
                            size: "xs",
                            onclick: () => bulkAct("/recycle/documents/batch-restore", get(selDocs), (r) => `已恢复 ${r.done} 张单据`, { title: "批量恢复单据", unit: "张" }),
                            children: ($$anchor8, $$slotProps3) => {
                              next();
                              var text_24 = text("批量恢复");
                              append($$anchor8, text_24);
                            },
                            $$slots: { default: true }
                          });
                          var button_2 = sibling(node_36, 2);
                          var text_25 = only_child(button_2, true);
                          template_effect(() => set_text(text_25, get(purgeLabel)));
                          delegated("click", button_2, () => bulkAct("/recycle/documents/batch-purge", get(selDocs), (r) => `已${get(purgeLabel)} ${r.done} 张单据`, {
                            title: `${get(purgeLabel)}单据`,
                            unit: "张",
                            ask: get(askBulkDoc)
                          }));
                          append($$anchor7, fragment_20);
                        },
                        $$slots: { default: true }
                      });
                      reset(div_15);
                      append($$anchor6, div_15);
                    };
                    if_block(node_34, ($$render) => {
                      if (get(selDocs).length) $$render(consequent_10);
                    });
                  }
                  var div_16 = sibling(node_34, 2);
                  var table_2 = child(div_16);
                  var thead_2 = child(table_2);
                  var tr_4 = child(thead_2);
                  var th_16 = child(tr_4);
                  var node_37 = child(th_16);
                  {
                    let $0 = user_derived(() => get(selDocs).length > 0 && !get(allDocs));
                    Check(node_37, {
                      get checked() {
                        return get(allDocs);
                      },
                      get indeterminate() {
                        return get($0);
                      },
                      label: "全选单据",
                      onchange: (v) => setSel("doc", v ? idsOf(get(data).documents) : [])
                    });
                  }
                  reset(th_16);
                  var th_17 = sibling(th_16);
                  var th_18 = sibling(th_17);
                  var th_19 = sibling(th_18);
                  var th_20 = sibling(th_19);
                  var th_21 = sibling(th_20);
                  var th_22 = sibling(th_21);
                  var th_23 = sibling(th_22);
                  reset(tr_4);
                  reset(thead_2);
                  var tbody_2 = sibling(thead_2);
                  each(tbody_2, 21, () => get(data).documents, (d) => d.id, ($$anchor6, d) => {
                    var tr_5 = root_6();
                    var td_16 = child(tr_5);
                    var node_38 = child(td_16);
                    {
                      let $0 = user_derived(() => get(setDocs).has(Number(get(d).id)));
                      let $1 = user_derived(() => "选择 " + get(d).doc_no);
                      Check(node_38, {
                        get checked() {
                          return get($0);
                        },
                        get label() {
                          return get($1);
                        },
                        onchange: () => toggleIn("doc", Number(get(d).id))
                      });
                    }
                    reset(td_16);
                    var td_17 = sibling(td_16);
                    var span_2 = child(td_17);
                    var text_26 = only_child(span_2, true);
                    reset(td_17);
                    var td_18 = sibling(td_17);
                    var text_27 = only_child(td_18, true);
                    var td_19 = sibling(td_18);
                    var text_28 = only_child(td_19, true);
                    var td_20 = sibling(td_19);
                    var text_29 = only_child(td_20, true);
                    var td_21 = sibling(td_20);
                    var text_30 = only_child(td_21, true);
                    var td_22 = sibling(td_21);
                    var node_39 = child(td_22);
                    Badge(node_39, {
                      variant: "warning",
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_31 = text();
                        template_effect(() => set_text(text_31, `剩 ${get(d).days_left ?? ""} 天`));
                        append($$anchor7, text_31);
                      },
                      $$slots: { default: true }
                    });
                    reset(td_22);
                    var td_23 = sibling(td_22);
                    var div_17 = child(td_23);
                    var node_40 = child(div_17);
                    Button(node_40, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => viewDoc(get(d)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_32 = text("查看");
                        append($$anchor7, text_32);
                      },
                      $$slots: { default: true }
                    });
                    var node_41 = sibling(node_40, 2);
                    Button(node_41, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => act("/recycle/documents/" + get(d).id + "/restore", "POST", "单据已恢复"),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_33 = text("恢复");
                        append($$anchor7, text_33);
                      },
                      $$slots: { default: true }
                    });
                    var node_42 = sibling(node_41, 2);
                    Button(node_42, {
                      variant: "ghost",
                      size: "xs",
                      class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onclick: () => act("/recycle/documents/" + get(d).id, "DELETE", get(purgeDone), get(purgeAskDoc)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_34 = text();
                        template_effect(() => set_text(text_34, get(purgeLabel)));
                        append($$anchor7, text_34);
                      },
                      $$slots: { default: true }
                    });
                    reset(div_17);
                    reset(td_23);
                    reset(tr_5);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7, $8) => {
                        set_class(tr_5, 1, $0);
                        set_class(td_16, 1, $1);
                        set_class(td_17, 1, clsx(tdCls));
                        set_class(span_2, 1, $2);
                        set_text(text_26, $3);
                        set_class(td_18, 1, $4);
                        set_text(text_27, get(d).doc_no);
                        set_class(td_19, 1, clsx(tdCls));
                        set_text(text_28, get(d).customer_name || get(d).title || "—");
                        set_class(td_20, 1, $5);
                        set_text(text_29, get(d).owner_name || get(d).owner_username || "—");
                        set_class(td_21, 1, $6);
                        set_text(text_30, $7);
                        set_class(td_22, 1, clsx(tdCls));
                        set_class(td_23, 1, $8);
                      },
                      [
                        () => clsx(cn(rowCls, get(setDocs).has(Number(get(d).id)) && "bg-primary/[.04]")),
                        () => clsx(cn(tdCls, "w-[42px] pr-0")),
                        () => clsx(cn("inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", typeTone[get(d).type] || "bg-muted text-muted-foreground")),
                        () => $$props.ctx.typeLabel(get(d).type),
                        () => clsx(cn(tdCls, "whitespace-nowrap font-mono text-[12px] text-foreground/75")),
                        () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                        () => $$props.ctx.dt(get(d).deleted_at),
                        () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                      ]
                    );
                    append($$anchor6, tr_5);
                  });
                  reset(tbody_2);
                  reset(table_2);
                  reset(div_16);
                  template_effect(
                    ($0) => {
                      set_class(table_2, 1, clsx(tableCls));
                      set_class(th_16, 1, $0);
                      set_class(th_17, 1, clsx(thCls));
                      set_class(th_18, 1, clsx(thCls));
                      set_class(th_19, 1, clsx(thCls));
                      set_class(th_20, 1, clsx(thCls));
                      set_class(th_21, 1, clsx(thCls));
                      set_class(th_22, 1, clsx(thCls));
                      set_class(th_23, 1, clsx(thRightCls));
                    },
                    [() => clsx(cn(thCls, "w-[42px] pr-0"))]
                  );
                  append($$anchor5, fragment_19);
                };
                if_block(node_32, ($$render) => {
                  if (!get(data).documents.length) $$render(consequent_9);
                  else $$render(alternate_2, -1);
                });
              }
              append($$anchor4, fragment_18);
            };
            var alternate_4 = ($$anchor4) => {
              var fragment_23 = comment();
              var node_43 = first_child(fragment_23);
              {
                var consequent_12 = ($$anchor5) => {
                  var div_18 = root_11();
                  var node_44 = child(div_18);
                  Empty(node_44, { title: "回收站里没有文件", icon: true });
                  reset(div_18);
                  append($$anchor5, div_18);
                };
                var alternate_3 = ($$anchor5) => {
                  var fragment_24 = root_14();
                  var node_45 = first_child(fragment_24);
                  {
                    var consequent_13 = ($$anchor6) => {
                      var div_19 = root_5();
                      var node_46 = child(div_19);
                      Bulkbar(node_46, {
                        get count() {
                          return get(selFiles).length;
                        },
                        get total() {
                          return get(data).files.length;
                        },
                        unit: "个",
                        onall: () => setSel("file", idsOf(get(data).files)),
                        onclear: () => setSel("file", []),
                        children: ($$anchor7, $$slotProps2) => {
                          var fragment_25 = root_12();
                          var node_47 = first_child(fragment_25);
                          Button(node_47, {
                            variant: "outline",
                            size: "xs",
                            onclick: () => bulkAct("/recycle/files/batch-restore", get(selFiles), (r) => `已恢复 ${r.done} 个文件`, { title: "批量恢复文件", unit: "个" }),
                            children: ($$anchor8, $$slotProps3) => {
                              next();
                              var text_35 = text("批量恢复");
                              append($$anchor8, text_35);
                            },
                            $$slots: { default: true }
                          });
                          var button_3 = sibling(node_47, 2);
                          var text_36 = only_child(button_3, true);
                          template_effect(() => set_text(text_36, get(purgeLabel)));
                          delegated("click", button_3, () => bulkAct("/recycle/files/batch-purge", get(selFiles), (r) => `已${get(purgeLabel)} ${r.done} 个文件`, {
                            title: `${get(purgeLabel)}文件`,
                            unit: "个",
                            ask: get(askBulkFile)
                          }));
                          append($$anchor7, fragment_25);
                        },
                        $$slots: { default: true }
                      });
                      reset(div_19);
                      append($$anchor6, div_19);
                    };
                    if_block(node_45, ($$render) => {
                      if (get(selFiles).length) $$render(consequent_13);
                    });
                  }
                  var div_20 = sibling(node_45, 2);
                  var table_3 = child(div_20);
                  var thead_3 = child(table_3);
                  var tr_6 = child(thead_3);
                  var th_24 = child(tr_6);
                  var node_48 = child(th_24);
                  {
                    let $0 = user_derived(() => get(selFiles).length > 0 && !get(allFiles));
                    Check(node_48, {
                      get checked() {
                        return get(allFiles);
                      },
                      get indeterminate() {
                        return get($0);
                      },
                      label: "全选文件",
                      onchange: (v) => setSel("file", v ? idsOf(get(data).files) : [])
                    });
                  }
                  reset(th_24);
                  var th_25 = sibling(th_24);
                  var th_26 = sibling(th_25);
                  var th_27 = sibling(th_26);
                  var th_28 = sibling(th_27);
                  var th_29 = sibling(th_28);
                  var th_30 = sibling(th_29);
                  var th_31 = sibling(th_30);
                  reset(tr_6);
                  reset(thead_3);
                  var tbody_3 = sibling(thead_3);
                  each(tbody_3, 21, () => get(data).files, (f) => f.id, ($$anchor6, f) => {
                    var tr_7 = root_8();
                    var td_24 = child(tr_7);
                    var node_49 = child(td_24);
                    {
                      let $0 = user_derived(() => get(setFiles).has(Number(get(f).id)));
                      let $1 = user_derived(() => "选择 " + get(f).name);
                      Check(node_49, {
                        get checked() {
                          return get($0);
                        },
                        get label() {
                          return get($1);
                        },
                        onchange: () => toggleIn("file", Number(get(f).id))
                      });
                    }
                    reset(td_24);
                    var td_25 = sibling(td_24);
                    var text_37 = only_child(td_25, true);
                    var td_26 = sibling(td_25);
                    var text_38 = only_child(td_26, true);
                    var td_27 = sibling(td_26);
                    var text_39 = only_child(td_27, true);
                    var td_28 = sibling(td_27);
                    var text_40 = only_child(td_28, true);
                    var td_29 = sibling(td_28);
                    var text_41 = only_child(td_29, true);
                    var td_30 = sibling(td_29);
                    var node_50 = child(td_30);
                    Badge(node_50, {
                      variant: "warning",
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_42 = text();
                        template_effect(() => set_text(text_42, `剩 ${get(f).days_left ?? ""} 天`));
                        append($$anchor7, text_42);
                      },
                      $$slots: { default: true }
                    });
                    reset(td_30);
                    var td_31 = sibling(td_30);
                    var div_21 = child(td_31);
                    var node_51 = child(div_21);
                    Button(node_51, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => act("/recycle/files/" + get(f).id + "/restore", "POST", "文件已恢复"),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_43 = text("恢复");
                        append($$anchor7, text_43);
                      },
                      $$slots: { default: true }
                    });
                    var node_52 = sibling(node_51, 2);
                    Button(node_52, {
                      variant: "ghost",
                      size: "xs",
                      class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onclick: () => act("/recycle/files/" + get(f).id, "DELETE", get(purgeDone), get(purgeAskFile)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_44 = text();
                        template_effect(() => set_text(text_44, get(purgeLabel)));
                        append($$anchor7, text_44);
                      },
                      $$slots: { default: true }
                    });
                    reset(div_21);
                    reset(td_31);
                    reset(tr_7);
                    template_effect(
                      ($0, $1, $2, $3, $4, $5, $6, $7, $8, $9) => {
                        set_class(tr_7, 1, $0);
                        set_class(td_24, 1, $1);
                        set_class(td_25, 1, $2);
                        set_text(text_37, get(f).name);
                        set_class(td_26, 1, $3);
                        set_text(text_38, $4);
                        set_class(td_27, 1, $5);
                        set_text(text_39, get(f).category || "other");
                        set_class(td_28, 1, $6);
                        set_text(text_40, get(f).owner_name || get(f).owner_username || "—");
                        set_class(td_29, 1, $7);
                        set_text(text_41, $8);
                        set_class(td_30, 1, clsx(tdCls));
                        set_class(td_31, 1, $9);
                      },
                      [
                        () => clsx(cn(rowCls, get(setFiles).has(Number(get(f).id)) && "bg-primary/[.04]")),
                        () => clsx(cn(tdCls, "w-[42px] pr-0")),
                        () => clsx(cn(tdCls, "font-medium text-foreground")),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                        () => kb(get(f).size),
                        () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdCls, "text-[12px] text-muted-foreground")),
                        () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                        () => $$props.ctx.dt(get(f).deleted_at),
                        () => clsx(cn(tdRightCls, "whitespace-nowrap"))
                      ]
                    );
                    append($$anchor6, tr_7);
                  });
                  reset(tbody_3);
                  reset(table_3);
                  reset(div_20);
                  template_effect(
                    ($0) => {
                      set_class(table_3, 1, clsx(tableCls));
                      set_class(th_24, 1, $0);
                      set_class(th_25, 1, clsx(thCls));
                      set_class(th_26, 1, clsx(thCls));
                      set_class(th_27, 1, clsx(thCls));
                      set_class(th_28, 1, clsx(thCls));
                      set_class(th_29, 1, clsx(thCls));
                      set_class(th_30, 1, clsx(thCls));
                      set_class(th_31, 1, clsx(thRightCls));
                    },
                    [() => clsx(cn(thCls, "w-[42px] pr-0"))]
                  );
                  append($$anchor5, fragment_24);
                };
                if_block(node_43, ($$render) => {
                  if (!get(data).files.length) $$render(consequent_12);
                  else $$render(alternate_3, -1);
                });
              }
              append($$anchor4, fragment_23);
            };
            if_block(node_8, ($$render) => {
              if (kind === "vault") $$render(consequent_8);
              else if (kind === "doc") $$render(consequent_11, 1);
              else $$render(alternate_4, -1);
            });
          }
          template_effect(() => set_text(text_1, get(isAdmin) ? `${get(purgeLabel)}后转管理员保管 ${get(data).vault_days} 天` : "删除后不可恢复，建议先查看再删"));
          append($$anchor3, fragment_8);
        },
        $$slots: { default: true }
      });
      append($$anchor2, fragment_7);
    };
    if_block(node_3, ($$render) => {
      if (get(error)) $$render(consequent_1);
      else if (get(loading) && !get(data)) $$render(consequent_2, 1);
      else if (get(data)) $$render(consequent_14, 2);
    });
  }
  var node_53 = sibling(node_3, 2);
  {
    var consequent_21 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          Button($$anchor3, {
            onclick: () => set(preview, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_45 = text("关闭");
              append($$anchor4, text_45);
            },
            $$slots: { default: true }
          });
        };
        let $0 = user_derived(() => "回收站单据 · " + (get(pv).doc_no || "查看"));
        Dialog($$anchor2, {
          get title() {
            return get($0);
          },
          wide: true,
          onclose: () => set(preview, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_30 = comment();
            var node_54 = first_child(fragment_30);
            {
              var consequent_15 = ($$anchor4) => {
                Empty($$anchor4, { title: "正在读取…" });
              };
              var alternate_7 = ($$anchor4) => {
                var fragment_32 = root_29();
                var div_22 = first_child(fragment_32);
                var b = child(div_22);
                var text_46 = only_child(b, true);
                var p_1 = sibling(b, 2);
                var text_47 = only_child(p_1);
                reset(div_22);
                var div_23 = sibling(div_22, 2);
                var div_24 = child(div_23);
                var div_25 = child(div_24);
                var span_3 = child(div_25);
                var text_48 = only_child(span_3, true);
                var b_1 = sibling(span_3, 2);
                var text_49 = only_child(b_1, true);
                var node_55 = sibling(b_1, 2);
                Badge(node_55, {
                  variant: "secondary",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_50 = text();
                    template_effect(($02) => set_text(text_50, $02), [
                      () => $$props.ctx.statusLabel(get(pv).type, get(pv).status)
                    ]);
                    append($$anchor5, text_50);
                  },
                  $$slots: { default: true }
                });
                reset(div_25);
                var div_26 = sibling(div_25, 2);
                var text_51 = only_child(div_26);
                var node_56 = sibling(div_26, 2);
                {
                  var consequent_16 = ($$anchor5) => {
                    var div_27 = root_17();
                    var text_52 = only_child(div_27);
                    template_effect(($02) => set_text(text_52, `上游单据：${$02 ?? ""} ${get(pv).parent.doc_no ?? ""}`), [() => $$props.ctx.typeLabel(get(pv).parent.type)]);
                    append($$anchor5, div_27);
                  };
                  if_block(node_56, ($$render) => {
                    if (get(pv).parent) $$render(consequent_16);
                  });
                }
                reset(div_24);
                var div_28 = sibling(div_24, 2);
                var div_29 = sibling(child(div_28), 2);
                var text_53 = only_child(div_29);
                reset(div_28);
                reset(div_23);
                var div_30 = sibling(div_23, 2);
                each(
                  div_30,
                  21,
                  () => [
                    [
                      "客户",
                      get(pv).customer_name || get(pvPayload).customer || "未填客户"
                    ],
                    [
                      "联系人",
                      get(pvPayload).cust && (get(pvPayload).cust.contact || get(pvPayload).cust.rep) || get(pv).customer_contact || "—"
                    ],
                    [
                      "电话",
                      get(pvPayload).cust && get(pvPayload).cust.phone || get(pv).customer_phone || "—"
                    ],
                    [
                      "地址",
                      get(pvPayload).cust && get(pvPayload).cust.addr || get(pv).customer_addr || "—"
                    ],
                    [
                      "交货 / 有效期",
                      get(pvPayload).terms && (get(pvPayload).terms.delivery || get(pvPayload).terms.validDays) || (get(pvPayload).validDays ? get(pvPayload).validDays + " 天" : "—")
                    ],
                    [
                      "税率",
                      get(pvPayload).taxRate != null ? get(pvPayload).taxRate + "%" : "—"
                    ]
                  ],
                  ([k, v]) => k,
                  ($$anchor5, $$item) => {
                    var $$array = user_derived(() => to_array(get($$item), 2));
                    let k = () => get($$array)[0];
                    let v = () => get($$array)[1];
                    var div_31 = root_18();
                    var div_32 = child(div_31);
                    var text_54 = only_child(div_32, true);
                    var div_33 = sibling(div_32, 2);
                    var text_55 = only_child(div_33, true);
                    reset(div_31);
                    template_effect(
                      ($02) => {
                        set_text(text_54, k());
                        set_attribute(div_33, "title", $02);
                        set_text(text_55, v());
                      },
                      [() => String(v())]
                    );
                    append($$anchor5, div_31);
                  }
                );
                reset(div_30);
                var div_34 = sibling(div_30, 2);
                var node_57 = sibling(child(div_34), 2);
                Badge(node_57, {
                  variant: "secondary",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_56 = text();
                    template_effect(() => set_text(text_56, `${get(pvItems).length ?? ""} 行`));
                    append($$anchor5, text_56);
                  },
                  $$slots: { default: true }
                });
                reset(div_34);
                var div_35 = sibling(div_34, 2);
                var table_4 = child(div_35);
                var thead_4 = child(table_4);
                var tr_8 = child(thead_4);
                var th_32 = child(tr_8);
                var th_33 = sibling(th_32);
                var th_34 = sibling(th_33);
                var th_35 = sibling(th_34);
                var node_58 = sibling(th_35);
                {
                  var consequent_17 = ($$anchor5) => {
                    var th_36 = root_19();
                    template_effect(($02) => set_class(th_36, 1, $02), [() => clsx(cn(thCls, "w-[70px] text-center"))]);
                    append($$anchor5, th_36);
                  };
                  var alternate_5 = ($$anchor5) => {
                    var fragment_35 = root_20();
                    var th_37 = first_child(fragment_35);
                    var th_38 = sibling(th_37, 2);
                    template_effect(
                      ($02, $1) => {
                        set_class(th_37, 1, $02);
                        set_class(th_38, 1, $1);
                      },
                      [
                        () => clsx(cn(thRightCls, "w-[100px]")),
                        () => clsx(cn(thRightCls, "w-[110px]"))
                      ]
                    );
                    append($$anchor5, fragment_35);
                  };
                  if_block(node_58, ($$render) => {
                    if (get(pv).type === "delivery") $$render(consequent_17);
                    else $$render(alternate_5, -1);
                  });
                }
                reset(tr_8);
                reset(thead_4);
                var tbody_4 = sibling(thead_4);
                each(
                  tbody_4,
                  21,
                  () => get(pvItems),
                  index,
                  ($$anchor5, it, i) => {
                    var tr_9 = root_23();
                    var td_32 = child(tr_9);
                    td_32.textContent = i + 1;
                    var td_33 = sibling(td_32);
                    var text_57 = only_child(td_33, true);
                    var td_34 = sibling(td_33);
                    var text_58 = only_child(td_34, true);
                    var td_35 = sibling(td_34);
                    var text_59 = only_child(td_35, true);
                    var node_59 = sibling(td_35);
                    {
                      var consequent_18 = ($$anchor6) => {
                        var td_36 = root_21();
                        var text_60 = only_child(td_36, true);
                        template_effect(
                          ($02) => {
                            set_class(td_36, 1, $02);
                            set_text(text_60, get(it).unit || "");
                          },
                          [() => clsx(cn(tdCls, "text-center"))]
                        );
                        append($$anchor6, td_36);
                      };
                      var alternate_6 = ($$anchor6) => {
                        var fragment_36 = root_22();
                        var td_37 = first_child(fragment_36);
                        var text_61 = only_child(td_37);
                        var td_38 = sibling(td_37, 2);
                        var text_62 = only_child(td_38);
                        template_effect(
                          ($02, $1) => {
                            set_class(td_37, 1, clsx(tdRightCls));
                            set_text(text_61, `￥${$02 ?? ""}`);
                            set_class(td_38, 1, clsx(tdRightCls));
                            set_text(text_62, `￥${$1 ?? ""}`);
                          },
                          [
                            () => $$props.ctx.fmt(get(it).price),
                            () => $$props.ctx.fmt((Number(get(it).qty) || 0) * (Number(get(it).price) || 0))
                          ]
                        );
                        append($$anchor6, fragment_36);
                      };
                      if_block(node_59, ($$render) => {
                        if (get(pv).type === "delivery") $$render(consequent_18);
                        else $$render(alternate_6, -1);
                      });
                    }
                    reset(tr_9);
                    template_effect(
                      ($02, $1, $2) => {
                        set_class(td_32, 1, $02);
                        set_class(td_33, 1, clsx(tdCls));
                        set_text(text_57, get(it).name);
                        set_class(td_34, 1, $1);
                        set_text(text_58, get(it).spec);
                        set_class(td_35, 1, $2);
                        set_text(text_59, get(it).qty);
                      },
                      [
                        () => clsx(cn(tdCls, "text-center tabular-nums text-muted-foreground")),
                        () => clsx(cn(tdCls, "text-foreground/80")),
                        () => clsx(cn(tdCls, "text-center tabular-nums"))
                      ]
                    );
                    append($$anchor5, tr_9);
                  },
                  ($$anchor5) => {
                    var tr_10 = root_24();
                    var td_39 = child(tr_10);
                    var node_60 = child(td_39);
                    Empty(node_60, { title: "没有明细" });
                    reset(td_39);
                    reset(tr_10);
                    append($$anchor5, tr_10);
                  }
                );
                reset(tbody_4);
                reset(table_4);
                reset(div_35);
                var node_61 = sibling(div_35, 2);
                {
                  var consequent_19 = ($$anchor5) => {
                    var div_36 = root_25();
                    var span_4 = child(div_36);
                    var text_63 = only_child(span_4);
                    var span_5 = sibling(span_4, 2);
                    var span_6 = sibling(child(span_5));
                    var text_64 = only_child(span_6);
                    reset(span_5);
                    reset(div_36);
                    template_effect(
                      ($02, $1) => {
                        set_text(text_63, `大写：${$02 ?? ""}`);
                        set_text(text_64, `￥${$1 ?? ""}`);
                      },
                      [
                        () => $$props.ctx.cnyUpper(get(pv).amount),
                        () => $$props.ctx.fmt(get(pv).amount)
                      ]
                    );
                    append($$anchor5, div_36);
                  };
                  if_block(node_61, ($$render) => {
                    if (get(pv).type !== "delivery") $$render(consequent_19);
                  });
                }
                var node_62 = sibling(node_61, 2);
                {
                  var consequent_20 = ($$anchor5) => {
                    var p_2 = root_26();
                    var text_65 = only_child(p_2);
                    template_effect(() => set_text(text_65, `备注：${(get(pv).remark || get(pvPayload).remark) ?? ""}`));
                    append($$anchor5, p_2);
                  };
                  if_block(node_62, ($$render) => {
                    if (get(pv).remark || get(pvPayload).remark) $$render(consequent_20);
                  });
                }
                var div_37 = sibling(node_62, 2);
                var node_63 = sibling(child(div_37), 2);
                Badge(node_63, {
                  variant: "secondary",
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_66 = text();
                    template_effect(() => set_text(text_66, `${(get(pv).files || []).length ?? ""} 个`));
                    append($$anchor5, text_66);
                  },
                  $$slots: { default: true }
                });
                reset(div_37);
                var div_38 = sibling(div_37, 2);
                each(
                  div_38,
                  21,
                  () => get(pv).files || [],
                  (f) => f.id,
                  ($$anchor5, f) => {
                    var div_39 = root_27();
                    var div_40 = child(div_39);
                    var text_67 = only_child(div_40, true);
                    var div_41 = sibling(div_40, 2);
                    var div_42 = child(div_41);
                    var text_68 = only_child(div_42, true);
                    var div_43 = sibling(div_42, 2);
                    var text_69 = only_child(div_43, true);
                    reset(div_41);
                    var node_64 = sibling(div_41, 2);
                    {
                      let $02 = user_derived(() => $$props.ctx.fileUrl(get(f).id));
                      Button(node_64, {
                        variant: "outline",
                        size: "xs",
                        get href() {
                          return get($02);
                        },
                        children: ($$anchor6, $$slotProps2) => {
                          next();
                          var text_70 = text("查看");
                          append($$anchor6, text_70);
                        },
                        $$slots: { default: true }
                      });
                    }
                    reset(div_39);
                    template_effect(
                      ($02, $1) => {
                        set_text(text_67, $02);
                        set_text(text_68, get(f).name);
                        set_text(text_69, $1);
                      },
                      [() => fileMark(get(f)), () => kb(get(f).size)]
                    );
                    append($$anchor5, div_39);
                  },
                  ($$anchor5) => {
                    var div_44 = root_28();
                    append($$anchor5, div_44);
                  }
                );
                reset(div_38);
                template_effect(
                  ($02, $1, $2, $3, $4, $5) => {
                    set_text(text_46, get(pv).in_vault ? "已移出回收站 · 管理员保管中" : "已删除 · 只读查看");
                    set_text(text_47, `删除于 ${$02 ?? ""}，操作人 ${(get(pv).deleted_by_name || get(pv).deleted_by_username || "—") ?? ""}；${get(pv).in_vault ? `保管区剩 ${get(pv).days_left} 天，到期彻底删除。` : `剩 ${get(pv).days_left} 天到期自动永久删除。`}恢复后才能编辑或继续流转。`);
                    set_class(span_3, 1, $1);
                    set_text(text_48, $2);
                    set_text(text_49, get(pv).doc_no);
                    set_text(text_51, `${(get(pv).customer_name || get(pvPayload).customer || "未填客户") ?? ""} · ${get(pv).doc_date ?? ""} · 制单 ${(get(pv).owner_name || get(pv).owner_username || "—") ?? ""} · 主体 ${(get(pv).company_name || "—") ?? ""}`);
                    set_text(text_53, `￥${$3 ?? ""}`);
                    set_class(table_4, 1, clsx(tableCls));
                    set_class(th_32, 1, $4);
                    set_class(th_33, 1, clsx(thCls));
                    set_class(th_34, 1, clsx(thCls));
                    set_class(th_35, 1, $5);
                  },
                  [
                    () => $$props.ctx.dt(get(pv).deleted_at),
                    () => clsx(cn("inline-flex rounded-[5px] px-1.5 py-0.5 text-[11px] font-medium", typeTone[get(pv).type] || "bg-muted text-muted-foreground")),
                    () => $$props.ctx.typeLabel(get(pv).type),
                    () => $$props.ctx.fmt(get(pv).amount),
                    () => clsx(cn(thCls, "w-10 text-center")),
                    () => clsx(cn(thCls, "w-[70px] text-center"))
                  ]
                );
                append($$anchor4, fragment_32);
              };
              if_block(node_54, ($$render) => {
                if (get(previewLoading)) $$render(consequent_15);
                else $$render(alternate_7, -1);
              });
            }
            append($$anchor3, fragment_30);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_53, ($$render) => {
      if (get(preview)) $$render(consequent_21);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Recycle as default
};
