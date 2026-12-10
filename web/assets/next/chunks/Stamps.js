/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { H as prop, s as state, p as proxy, C as Card, i as if_block, b as append, c as pop, d as push, f as from_html, e as set, j as child, l as first_child, B as Button, w as next, J as text, g as get, m as sibling, F as delegated, t as template_effect, q as set_text, o as only_child, r as reset, z as clsx, A as cn, E as set_class, n as each, G as set_attribute, h as user_derived, k as delegate, L as Label, I as Input } from "./mount.js";
import { o as onMount } from "./index-client.js";
import { b as bind_this } from "./this.js";
import { P as Page_head } from "./page-head.js";
import { B as Badge } from "./badge.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { c as tdCls, e as rowCls, t as tableCls, a as thCls } from "./table.js";
var root = from_html(`<!> <input type="file" multiple="" accept="image/png,image/jpeg,image/webp" hidden=""/>`, 1);
var root_1 = from_html(`<!> <!> <!> <input type="file" accept="image/png,image/jpeg,image/webp" hidden=""/> <!>`, 1);
var root_2 = from_html(`<span class="text-[11px] leading-5 text-muted-foreground">仅上传人和管理员可修改 / 删除</span>`);
var root_3 = from_html(`<div class="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-[0_6px_18px_-10px_rgba(15,23,42,.22)]"><div class="flex h-[104px] cursor-pointer items-center justify-center overflow-hidden border-b border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:12px_12px] p-2" title="点击预览章图" role="presentation"><img class="max-h-[88px] max-w-full object-contain" loading="lazy"/></div> <div class="min-w-0 px-2.5 pt-2"><div class="truncate text-[12.5px] font-medium leading-5 text-foreground"> </div> <div class="mt-0.5 truncate text-[11px] leading-4 text-muted-foreground"> </div></div> <div class="mt-auto flex min-h-[38px] flex-wrap items-center gap-1 border-t border-border/70 px-2 py-1.5"><!></div></div>`);
var root_4 = from_html(`<div class="grid grid-cols-[repeat(auto-fill,minmax(178px,1fr))] gap-3"></div>`);
var root_5 = from_html(`<div class="border-t border-border px-4 py-3.5"><!></div>`);
var root_6 = from_html(`<div class="flex cursor-pointer items-center gap-2 px-4 py-3 transition-colors hover:bg-muted/40" title="点这里展开或收起章库" role="presentation"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="m6 9 6 6 6-6"></path></svg> <span class="text-[13px] font-semibold text-foreground">电子章库</span> <!> <span class="ml-auto text-[11.5px] text-muted-foreground">上传时会自动去白底、裁掉空白边，统一成透明 PNG</span> <span class="text-[11.5px] text-primary"> </span></div> <!>`, 1);
var root_7 = from_html(`<div class="p-4"><!></div>`);
var root_8 = from_html(`<th>上传人</th>`);
var root_9 = from_html(`<td> </td>`);
var root_10 = from_html(`<!> <div class="mt-1 text-[11px] text-muted-foreground"> </div>`, 1);
var root_11 = from_html(`<button type="button" class="text-foreground/75 hover:underline">盖章</button> <button type="button" class="text-foreground/75 hover:underline">盖骑缝章</button> <button type="button" class="text-foreground/75 hover:underline">重命名</button> <a class="text-foreground/75 hover:underline">下载</a> <button type="button" class="text-destructive hover:underline">删除</button>`, 1);
var root_12 = from_html(`<a class="text-foreground/75 hover:underline">下载</a>`);
var root_13 = from_html(`<tr><td><div class="font-medium text-foreground"> </div> <div class="mt-0.5 text-[11.5px] text-muted-foreground"> </div></td><td> </td><!><td><!></td><td><div class="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px]"><button type="button" class="text-primary hover:underline">预览</button> <!></div></td></tr>`);
var root_14 = from_html(`<div class="overflow-x-auto"><table><thead><tr><th>文件</th><th>页数</th><!><th>状态</th><th>操作</th></tr></thead><tbody></tbody></table></div>`);
var root_15 = from_html(`<div class="flex flex-wrap items-start gap-3 border-b border-border px-4 py-3.5"><div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="text-[13px] font-semibold text-foreground">合同盖章</span> <!></div> <p class="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">上传客户发来的合同 PDF → 选章 → 盖单章或骑缝章；文件保存在上传人自己的文件库里，可重命名、可下载。只支持 PDF，Word 请先另存为 PDF。</p></div> <!> <input type="file" multiple="" accept="application/pdf,.pdf" hidden=""/></div> <!>`, 1);
var root_16 = from_html(`<!> <!>`, 1);
var root_17 = from_html(`<div class="space-y-1.5"><!> <!></div>`);
var root_18 = from_html(`<div class="ui-v2"><!> <!> <!> <!> <!></div>`);
function Stamps($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const isAdmin = user_derived(() => ctx().state.user?.role === "admin");
  const canManage = (s) => get(isAdmin) || Number(s.owner_id) === Number(ctx().state.user?.id);
  const canUseDoc = (d) => get(isAdmin) || Number(d.owner_id) === Number(ctx().state.user?.id);
  const sizeText = (n) => Number(n) >= 1048576 ? `${(Number(n) / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(Number(n) / 1024))} KB`;
  let stamps = state(proxy([]));
  let docs = state(proxy([]));
  let loading = state(true);
  let libOpen = state(false);
  let renameStamp = state(null);
  let renameName = state("");
  let renameDoc = state(null);
  let renameDocTitle = state("");
  let stampInput = state(void 0);
  let pdfInput = state(void 0);
  let legacyCache = null;
  async function legacy() {
    if (!legacyCache) {
      const url = "/assets/js/pages/stamps.js";
      legacyCache = await import(
        /* @vite-ignore */
        url
      );
    }
    return legacyCache;
  }
  async function reload() {
    const [l, d] = await Promise.all([ctx().api("/stamps"), ctx().api("/stampdocs")]);
    set(stamps, l || [], true);
    set(docs, d || [], true);
    ctx().state.stamps = get(stamps);
  }
  function toggleLib() {
    set(libOpen, !get(libOpen));
    localStorage.setItem("cms.stampLibOpen", get(libOpen) ? "1" : "0");
  }
  async function onUploadStamps(e) {
    const input = e.currentTarget;
    const files = [...input.files || []];
    input.value = "";
    if (!files.length) return;
    try {
      const m = await legacy();
      await m.uploadStamps(files);
      set(libOpen, true);
      localStorage.setItem("cms.stampLibOpen", "1");
      await reload();
    } catch (err) {
      ctx().toast(err.message, true);
    }
  }
  async function onUploadPdfs(e) {
    const input = e.currentTarget;
    const files = [...input.files || []];
    input.value = "";
    if (!files.length) return;
    const fd = new FormData();
    files.forEach((f) => fd.append("file", f));
    try {
      const added = await ctx().api("/stampdocs", { method: "POST", body: fd });
      ctx().toast(`已上传 ${added.length} 份合同`);
      await reload();
    } catch (err) {
      ctx().toast(err.message, true);
    }
  }
  function previewStamp(s) {
    ctx().previewFile({ id: s.file_id, name: s.name || "电子章", mime: "image/png" });
  }
  function previewDoc(d) {
    const done = !!d.result_file_id;
    ctx().previewFile({
      id: done ? d.result_file_id : d.file_id,
      name: (done ? d.result_file_name || d.file_name : d.file_name) || d.title || "合同.pdf",
      mime: "application/pdf",
      size: done ? d.result_size : d.file_size,
      created_at: d.created_at
    });
  }
  function askRenameStamp(s) {
    set(renameStamp, s, true);
    set(renameName, s.name || "", true);
  }
  async function doRenameStamp() {
    const name = String(get(renameName) || "").trim();
    if (!name) {
      ctx().toast("名称不能为空", true);
      return;
    }
    try {
      await ctx().api("/stamps/" + get(renameStamp).id, { method: "PUT", body: { name } });
      set(renameStamp, null);
      ctx().toast("已重命名");
      await reload();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  function askRenameDoc(d) {
    set(renameDoc, d, true);
    set(renameDocTitle, d.title || "", true);
  }
  async function doRenameDoc() {
    const title = String(get(renameDocTitle) || "").trim();
    if (!title) {
      ctx().toast("名称不能为空", true);
      return;
    }
    try {
      await ctx().api("/stampdocs/" + get(renameDoc).id, { method: "PUT", body: { title } });
      set(renameDoc, null);
      ctx().toast("已重命名");
      await reload();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function changeImage(s, e) {
    const input = e.currentTarget;
    const f = input.files && input.files[0];
    input.value = "";
    if (!f) return;
    try {
      const m = await legacy();
      const prepared = await m.prepareStamp(f);
      const fd = new FormData();
      fd.append("file", prepared);
      await ctx().api(`/stamps/${s.id}/image`, { method: "POST", body: fd });
      ctx().toast("已更换章图");
      await reload();
    } catch (err) {
      ctx().toast(err.message, true);
    }
  }
  async function crop(s) {
    const m = await legacy();
    m.cropForm(s);
  }
  async function delStamp(s) {
    if (!await ctx().confirmBox("从共享章库删除这枚电子章？历史单据里已经盖好的章不受影响。", "删除")) return;
    try {
      await ctx().api("/stamps/" + s.id, { method: "DELETE" });
      ctx().toast("已删除");
      await reload();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function stampDoc(d, mode) {
    const m = await legacy();
    m.stampForm(d, mode, get(stamps));
  }
  async function delDoc(d) {
    if (!await ctx().confirmBox(`移出盖章列表「${d.title}」？文件本身还留在文件库，需要的话去文件库删除。`, "移出")) return;
    try {
      await ctx().api("/stampdocs/" + d.id, { method: "DELETE" });
      ctx().toast("已移出");
      await reload();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  onMount(() => {
    const onChanged = () => {
      reload().catch(() => {
      });
    };
    window.addEventListener("crm:stamps-changed", onChanged);
    return () => {
      window.removeEventListener("crm:stamps-changed", onChanged);
    };
  });
  onMount(async () => {
    set(libOpen, localStorage.getItem("cms.stampLibOpen") === "1");
    try {
      await reload();
    } catch (e) {
      ctx().toast(e.message, true);
    }
    set(loading, false);
    $$props.onReady?.();
  });
  var div = root_18();
  var node = child(div);
  Page_head(node, {
    title: "文件盖章",
    desc: "电子章全系统共用；客户发来的合同在这里上传后，选一枚章盖单章或骑缝章，盖完可直接下载",
    children: ($$anchor2, $$slotProps) => {
      var fragment = root();
      var node_1 = first_child(fragment);
      Button(node_1, {
        onclick: () => get(stampInput)?.click(),
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text$1 = text("+ 上传电子章（可多选）");
          append($$anchor3, text$1);
        },
        $$slots: { default: true }
      });
      var input_1 = sibling(node_1, 2);
      bind_this(input_1, ($$value) => set(stampInput, $$value), () => get(stampInput));
      delegated("change", input_1, onUploadStamps);
      append($$anchor2, fragment);
    },
    $$slots: { default: true }
  });
  var node_2 = sibling(node, 2);
  Card(node_2, {
    padded: false,
    children: ($$anchor2, $$slotProps) => {
      var fragment_1 = root_6();
      var div_1 = first_child(fragment_1);
      var svg = child(div_1);
      var node_3 = sibling(svg, 4);
      Badge(node_3, {
        variant: "secondary",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_1 = text();
          template_effect(() => set_text(text_1, `${get(stamps).length ?? ""} 枚`));
          append($$anchor3, text_1);
        },
        $$slots: { default: true }
      });
      var span = sibling(node_3, 4);
      var text_2 = only_child(span, true);
      reset(div_1);
      var node_4 = sibling(div_1, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var div_2 = root_5();
          var node_5 = child(div_2);
          {
            var consequent_1 = ($$anchor4) => {
              var div_3 = root_4();
              each(div_3, 21, () => get(stamps), (s) => s.id, ($$anchor5, s) => {
                var div_4 = root_3();
                var div_5 = child(div_4);
                var img = only_child(div_5);
                var div_6 = sibling(div_5, 2);
                var div_7 = child(div_6);
                var text_3 = only_child(div_7, true);
                var div_8 = sibling(div_7, 2);
                var text_4 = only_child(div_8);
                reset(div_6);
                var div_9 = sibling(div_6, 2);
                var node_6 = child(div_9);
                {
                  var consequent = ($$anchor6) => {
                    var fragment_3 = root_1();
                    var node_7 = first_child(fragment_3);
                    Button(node_7, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => askRenameStamp(get(s)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_5 = text("重命名");
                        append($$anchor7, text_5);
                      },
                      $$slots: { default: true }
                    });
                    var node_8 = sibling(node_7, 2);
                    Button(node_8, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => crop(get(s)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_6 = text("裁剪");
                        append($$anchor7, text_6);
                      },
                      $$slots: { default: true }
                    });
                    var node_9 = sibling(node_8, 2);
                    Button(node_9, {
                      variant: "outline",
                      size: "xs",
                      onclick: () => document.getElementById(`img${get(s).id}`)?.click(),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_7 = text("换图");
                        append($$anchor7, text_7);
                      },
                      $$slots: { default: true }
                    });
                    var input_2 = sibling(node_9, 2);
                    var node_10 = sibling(input_2, 2);
                    Button(node_10, {
                      variant: "ghost",
                      size: "xs",
                      class: "ml-auto text-destructive hover:bg-destructive/10 hover:text-destructive",
                      onclick: () => delStamp(get(s)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_8 = text("删除");
                        append($$anchor7, text_8);
                      },
                      $$slots: { default: true }
                    });
                    template_effect(() => set_attribute(input_2, "id", `img${get(s).id}`));
                    delegated("change", input_2, (e) => changeImage(get(s), e));
                    append($$anchor6, fragment_3);
                  };
                  var d_1 = user_derived(() => canManage(get(s)));
                  var alternate = ($$anchor6) => {
                    var span_1 = root_2();
                    append($$anchor6, span_1);
                  };
                  if_block(node_6, ($$render) => {
                    if (get(d_1)) $$render(consequent);
                    else $$render(alternate, -1);
                  });
                }
                reset(div_9);
                reset(div_4);
                template_effect(
                  ($0, $1) => {
                    set_attribute(img, "src", $0);
                    set_attribute(img, "alt", get(s).name);
                    set_attribute(div_7, "title", get(s).name);
                    set_text(text_3, get(s).name);
                    set_text(text_4, `${get(isAdmin) ? `${get(s).owner_name || get(s).owner_username || "—"} · ` : ""}${$1 ?? ""}`);
                  },
                  [
                    () => ctx().fileUrl(get(s).file_id),
                    () => String(get(s).created_at || "").slice(0, 10)
                  ]
                );
                delegated("click", div_5, () => previewStamp(get(s)));
                append($$anchor5, div_4);
              });
              reset(div_3);
              append($$anchor4, div_3);
            };
            var alternate_1 = ($$anchor4) => {
              Empty($$anchor4, { title: "还没有共享电子章", desc: "点右上角上传，报价单和合同盖章时就能选择", icon: true });
            };
            if_block(node_5, ($$render) => {
              if (get(stamps).length) $$render(consequent_1);
              else $$render(alternate_1, -1);
            });
          }
          reset(div_2);
          append($$anchor3, div_2);
        };
        if_block(node_4, ($$render) => {
          if (get(libOpen)) $$render(consequent_2);
        });
      }
      template_effect(
        ($0) => {
          set_class(svg, 0, $0);
          set_text(text_2, get(libOpen) ? "收起" : "展开");
        },
        [
          () => clsx(cn("size-3.5 text-muted-foreground transition-transform", !get(libOpen) && "-rotate-90"))
        ]
      );
      delegated("click", div_1, toggleLib);
      append($$anchor2, fragment_1);
    },
    $$slots: { default: true }
  });
  var node_11 = sibling(node_2, 2);
  Card(node_11, {
    padded: false,
    class: "mt-4",
    children: ($$anchor2, $$slotProps) => {
      var fragment_5 = root_15();
      var div_10 = first_child(fragment_5);
      var div_11 = child(div_10);
      var div_12 = child(div_11);
      var node_12 = sibling(child(div_12), 2);
      Badge(node_12, {
        variant: "secondary",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_9 = text();
          template_effect(() => set_text(text_9, get(docs).length));
          append($$anchor3, text_9);
        },
        $$slots: { default: true }
      });
      reset(div_12);
      next(2);
      reset(div_11);
      var node_13 = sibling(div_11, 2);
      Button(node_13, {
        onclick: () => get(pdfInput)?.click(),
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_10 = text("+ 上传待盖章 PDF");
          append($$anchor3, text_10);
        },
        $$slots: { default: true }
      });
      var input_3 = sibling(node_13, 2);
      bind_this(input_3, ($$value) => set(pdfInput, $$value), () => get(pdfInput));
      reset(div_10);
      var node_14 = sibling(div_10, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_13 = root_7();
          var node_15 = child(div_13);
          Empty(node_15, {
            title: "还没有上传合同",
            desc: "点上面「上传待盖章 PDF」，上传后就能盖单章或骑缝章",
            icon: true
          });
          reset(div_13);
          append($$anchor3, div_13);
        };
        var alternate_4 = ($$anchor3) => {
          var div_14 = root_14();
          var table = child(div_14);
          var thead = child(table);
          var tr = child(thead);
          var th = child(tr);
          var th_1 = sibling(th);
          var node_16 = sibling(th_1);
          {
            var consequent_4 = ($$anchor4) => {
              var th_2 = root_8();
              template_effect(() => set_class(th_2, 1, clsx(thCls)));
              append($$anchor4, th_2);
            };
            if_block(node_16, ($$render) => {
              if (get(isAdmin)) $$render(consequent_4);
            });
          }
          var th_3 = sibling(node_16);
          var th_4 = sibling(th_3);
          reset(tr);
          reset(thead);
          var tbody = sibling(thead);
          each(tbody, 21, () => get(docs), (d) => d.id, ($$anchor4, d) => {
            var tr_1 = root_13();
            var td = child(tr_1);
            var div_15 = child(td);
            var text_11 = only_child(div_15, true);
            var div_16 = sibling(div_15, 2);
            var text_12 = only_child(div_16);
            reset(td);
            var td_1 = sibling(td);
            var text_13 = only_child(td_1);
            var node_17 = sibling(td_1);
            {
              var consequent_5 = ($$anchor5) => {
                var td_2 = root_9();
                var text_14 = only_child(td_2, true);
                template_effect(
                  ($0) => {
                    set_class(td_2, 1, $0);
                    set_text(text_14, get(d).owner_name || get(d).owner_username || "—");
                  },
                  [() => clsx(cn(tdCls, "text-[12px] text-muted-foreground"))]
                );
                append($$anchor5, td_2);
              };
              if_block(node_17, ($$render) => {
                if (get(isAdmin)) $$render(consequent_5);
              });
            }
            var td_3 = sibling(node_17);
            var node_18 = child(td_3);
            {
              var consequent_6 = ($$anchor5) => {
                var fragment_7 = root_10();
                var node_19 = first_child(fragment_7);
                Badge(node_19, {
                  variant: "success",
                  dot: true,
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_15 = text("已盖章");
                    append($$anchor6, text_15);
                  },
                  $$slots: { default: true }
                });
                var div_17 = sibling(node_19, 2);
                var text_16 = only_child(div_17);
                template_effect(($0) => set_text(text_16, `${(get(d).stamp_name || "") ?? ""} · ${get(d).mode === "seam" ? "骑缝章" : "单章"} · ${$0 ?? ""}`), [
                  () => String(get(d).stamped_at || "").slice(0, 16).replace("T", " ")
                ]);
                append($$anchor5, fragment_7);
              };
              var alternate_2 = ($$anchor5) => {
                Badge($$anchor5, {
                  variant: "secondary",
                  dot: true,
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_17 = text("待盖章");
                    append($$anchor6, text_17);
                  },
                  $$slots: { default: true }
                });
              };
              if_block(node_18, ($$render) => {
                if (get(d).result_file_id) $$render(consequent_6);
                else $$render(alternate_2, -1);
              });
            }
            reset(td_3);
            var td_4 = sibling(td_3);
            var div_18 = child(td_4);
            var button = child(div_18);
            var node_20 = sibling(button, 2);
            {
              var consequent_7 = ($$anchor5) => {
                var fragment_9 = root_11();
                var button_1 = first_child(fragment_9);
                var button_2 = sibling(button_1, 2);
                var button_3 = sibling(button_2, 2);
                var a = sibling(button_3, 2);
                var button_4 = sibling(a, 2);
                template_effect(($0) => set_attribute(a, "href", $0), [
                  () => `/api/stampdocs/${get(d).id}/download?token=${encodeURIComponent(ctx().state.token || "")}`
                ]);
                delegated("click", button_1, () => stampDoc(get(d), "single"));
                delegated("click", button_2, () => stampDoc(get(d), "seam"));
                delegated("click", button_3, () => askRenameDoc(get(d)));
                delegated("click", button_4, () => delDoc(get(d)));
                append($$anchor5, fragment_9);
              };
              var d_2 = user_derived(() => canUseDoc(get(d)));
              var alternate_3 = ($$anchor5) => {
                var a_1 = root_12();
                template_effect(($0) => set_attribute(a_1, "href", $0), [
                  () => `/api/stampdocs/${get(d).id}/download?token=${encodeURIComponent(ctx().state.token || "")}`
                ]);
                append($$anchor5, a_1);
              };
              if_block(node_20, ($$render) => {
                if (get(d_2)) $$render(consequent_7);
                else $$render(alternate_3, -1);
              });
            }
            reset(div_18);
            reset(td_4);
            reset(tr_1);
            template_effect(
              ($0, $1, $2) => {
                set_class(tr_1, 1, clsx(rowCls));
                set_class(td, 1, clsx(tdCls));
                set_text(text_11, get(d).title);
                set_text(text_12, `${get(d).file_name ?? ""} · ${$0 ?? ""}`);
                set_class(td_1, 1, $1);
                set_text(text_13, `${(get(d).pages || "—") ?? ""} 页`);
                set_class(td_3, 1, clsx(tdCls));
                set_class(td_4, 1, $2);
              },
              [
                () => sizeText(get(d).file_size),
                () => clsx(cn(tdCls, "whitespace-nowrap text-[12px] tabular-nums text-muted-foreground")),
                () => clsx(cn(tdCls, "whitespace-nowrap"))
              ]
            );
            delegated("click", button, () => previewDoc(get(d)));
            append($$anchor4, tr_1);
          });
          reset(tbody);
          reset(table);
          reset(div_14);
          template_effect(() => {
            set_class(table, 1, clsx(tableCls));
            set_class(th, 1, clsx(thCls));
            set_class(th_1, 1, clsx(thCls));
            set_class(th_3, 1, clsx(thCls));
            set_class(th_4, 1, clsx(thCls));
          });
          append($$anchor3, div_14);
        };
        if_block(node_14, ($$render) => {
          if (!get(docs).length) $$render(consequent_3);
          else $$render(alternate_4, -1);
        });
      }
      delegated("change", input_3, onUploadPdfs);
      append($$anchor2, fragment_5);
    },
    $$slots: { default: true }
  });
  var node_21 = sibling(node_11, 2);
  {
    var consequent_8 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_11 = root_16();
          var node_22 = first_child(fragment_11);
          Button(node_22, {
            variant: "outline",
            onclick: () => set(renameStamp, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_18 = text("取消");
              append($$anchor4, text_18);
            },
            $$slots: { default: true }
          });
          var node_23 = sibling(node_22, 2);
          Button(node_23, {
            onclick: doRenameStamp,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_19 = text("保存");
              append($$anchor4, text_19);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_11);
        };
        Dialog($$anchor2, {
          title: "重命名电子章",
          onclose: () => set(renameStamp, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_19 = root_17();
            var node_24 = child(div_19);
            Label(node_24, {
              for: "rs-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_20 = text("名称");
                append($$anchor4, text_20);
              },
              $$slots: { default: true }
            });
            var node_25 = sibling(node_24, 2);
            Input(node_25, {
              id: "rs-name",
              maxlength: "40",
              get value() {
                return get(renameName);
              },
              set value($$value) {
                set(renameName, $$value, true);
              }
            });
            reset(div_19);
            append($$anchor3, div_19);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_21, ($$render) => {
      if (get(renameStamp)) $$render(consequent_8);
    });
  }
  var node_26 = sibling(node_21, 2);
  {
    var consequent_9 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_13 = root_16();
          var node_27 = first_child(fragment_13);
          Button(node_27, {
            variant: "outline",
            onclick: () => set(renameDoc, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_21 = text("取消");
              append($$anchor4, text_21);
            },
            $$slots: { default: true }
          });
          var node_28 = sibling(node_27, 2);
          Button(node_28, {
            onclick: doRenameDoc,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_22 = text("保存");
              append($$anchor4, text_22);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_13);
        };
        Dialog($$anchor2, {
          title: "重命名",
          onclose: () => set(renameDoc, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_20 = root_17();
            var node_29 = child(div_20);
            Label(node_29, {
              for: "rd-title",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_23 = text("名称");
                append($$anchor4, text_23);
              },
              $$slots: { default: true }
            });
            var node_30 = sibling(node_29, 2);
            Input(node_30, {
              id: "rd-title",
              maxlength: "80",
              get value() {
                return get(renameDocTitle);
              },
              set value($$value) {
                set(renameDocTitle, $$value, true);
              }
            });
            reset(div_20);
            append($$anchor3, div_20);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_26, ($$render) => {
      if (get(renameDoc)) $$render(consequent_9);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["change", "click"]);
export {
  Stamps as default
};
