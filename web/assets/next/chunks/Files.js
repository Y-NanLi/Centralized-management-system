/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, M as bind_this, C as Card, i as if_block, F as delegated, b as append, c as pop, d as push, D as comment, l as first_child, g as get, n as each, v as html, J as Input, e as set, B as Button, H as text, t as template_effect, x as clsx, y as cn, z as set_class, G as set_attribute, K as event, j as child, m as sibling, f as from_html, h as user_derived, w as next, q as set_text, o as only_child, r as reset, N as to_array, k as delegate, L as Label } from "./mount.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { D as Dialog } from "./dialog.js";
import { E as Empty } from "./empty.js";
import { B as Bulkbar, C as Check } from "./bulkbar.js";
import { O as Ops_result } from "./ops-result.js";
import { I as ICON } from "./icons.js";
var root = from_html(`<span class="text-[12px] text-muted-foreground">正在查看成员文件，上传请切回“全部成员”</span>`);
var root_1 = from_html(`<a> </a>`);
var root_2 = from_html(`<option> </option>`);
var root_3 = from_html(`<option>全部成员</option> <!>`, 1);
var root_4 = from_html(`<div class="flex flex-wrap items-center gap-2"><!> <div class="ml-auto flex flex-wrap items-center gap-2"><div class="inline-flex items-center gap-0.5 rounded-[9px] border border-border bg-secondary/70 p-[3px]" role="group" aria-label="排列方式"><button type="button" title="图标" aria-label="图标排列"></button> <button type="button" title="列表" aria-label="列表排列"></button></div> <!> <form class="flex items-center gap-2"><div class="relative w-[200px]"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!></form></div></div>`);
var root_5 = from_html(`<div class="mb-3"><!></div>`);
var root_6 = from_html(`<img class="max-h-[34px] max-w-[34px] object-contain p-0.5" loading="lazy" alt=""/>`);
var root_7 = from_html(`<span class="text-[9px] font-semibold tracking-wide text-muted-foreground"> </span>`);
var root_8 = from_html(`<span class="hidden sm:inline"> </span>`);
var root_9 = from_html(`<a class="inline-flex max-w-[190px] items-center truncate rounded-[5px] border border-primary/20 bg-primary/[.06] px-1.5 py-0.5 font-mono text-[11px] text-primary hover:bg-primary/10"> </a>`);
var root_10 = from_html(`<div class="mt-1 flex flex-wrap items-center gap-1"><span class="text-[11px] text-muted-foreground">关联单据</span> <!></div>`);
var root_11 = from_html(`<span class="hidden md:contents"><!></span>`);
var root_12 = from_html(`<!> <!>`, 1);
var root_13 = from_html(`<div><div class="flex shrink-0 items-center gap-2"><!> <button type="button" class="grid size-9 shrink-0 place-items-center overflow-hidden rounded-md border border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:10px_10px]" title="点击预览"><!></button></div> <div class="min-w-0 flex-1"><div class="truncate text-[12.5px] font-medium text-foreground"> </div> <div class="mt-0.5 truncate text-[11.5px] tabular-nums text-muted-foreground"> <!></div> <!></div> <div class="flex shrink-0 items-center gap-1 max-sm:w-full max-sm:justify-end"><!> <!> <!> <!></div></div>`);
var root_14 = from_html(`<div class="overflow-hidden rounded-xl border border-border bg-card"></div>`);
var root_15 = from_html(`<div class="absolute left-2 top-2 z-10"><!></div>`);
var root_16 = from_html(`<img class="max-h-[116px] max-w-full object-contain p-2" loading="lazy" alt=""/>`);
var root_17 = from_html(`<span class="rounded-md bg-card px-2.5 py-1 text-[12px] font-semibold tracking-wide text-muted-foreground shadow-sm"> </span>`);
var root_18 = from_html(`<a class="inline-flex max-w-[130px] items-center truncate rounded-[5px] border border-primary/20 bg-primary/[.06] px-1.5 py-0.5 font-mono text-[10.5px] text-primary hover:bg-primary/10"> </a>`);
var root_19 = from_html(`<span class="text-[10.5px] text-muted-foreground"> </span>`);
var root_20 = from_html(`<div class="mt-1.5 flex flex-wrap items-center gap-1"><!> <!></div>`);
var root_21 = from_html(`<div><!> <div class="relative grid h-[132px] cursor-pointer place-items-center overflow-hidden border-b border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:14px_14px]" role="button" tabindex="0" title="点击预览"><!></div> <div class="min-w-0 px-3 pt-2.5"><div class="truncate text-[12.5px] font-medium text-foreground"> </div> <div class="mt-1 truncate text-[11.5px] tabular-nums text-muted-foreground"> <!></div> <!></div> <div class="mt-auto flex flex-wrap items-center gap-1 px-2.5 py-2.5"><!> <!> <!> <!></div></div>`);
var root_22 = from_html(`<div class="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-3.5"></div>`);
var root_23 = from_html(`<div class="mt-3 flex flex-wrap items-center justify-end gap-2"><span class="text-[12px] tabular-nums text-muted-foreground"> </span> <!> <!></div>`);
var root_24 = from_html(`<div class="space-y-1.5"><!> <!> <div class="text-[11.5px] text-muted-foreground">只改文件在列表、预览和下载时的名称，文件内容不变。</div></div>`);
var root_25 = from_html(`<div class="ui-v2"><!> <input type="file" multiple="" hidden=""/> <!> <div class="mt-3.5"><!> <!> <!> <!></div> <!></div>`);
function Files($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const isGuest = user_derived(() => get(me)?.role === "guest");
  const cat = untrack(() => $$props.params.get("cat") || "");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const owner = untrack(() => $$props.ctx.state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  const page0 = untrack(() => Math.max(1, Number($$props.params.get("page") || 1) || 1));
  const showOwner = user_derived(() => get(isAdmin) && !owner);
  const CATS = [
    ["", "全部"],
    ["attachment", "单据附件"],
    ["contract", "合同扫描件"],
    ["stamped", "已盖章文件"],
    ["invoice", "发票"],
    ["receipt", "送货回单"],
    ["stamp", "电子章"],
    ["logo", "Logo"],
    ["other", "其他"]
  ];
  let kw = state(proxy(kw0));
  let list = state(proxy([]));
  let total = state(0);
  let pages = state(1);
  let error = state("");
  let loading = state(true);
  let busy = state(false);
  let fileInput = state(void 0);
  let opResult = state(null);
  const VIEW_KEY = "crm_files_view";
  let view = state(proxy(readView()));
  function readView() {
    try {
      return localStorage.getItem(VIEW_KEY) === "list" ? "list" : "grid";
    } catch {
      return "grid";
    }
  }
  function setView(v) {
    set(view, v, true);
    try {
      localStorage.setItem(VIEW_KEY, v);
    } catch {
    }
  }
  function catHref(k) {
    const np = new URLSearchParams();
    if (k) np.set("cat", k);
    if (owner) np.set("owner", owner);
    return "#/files" + (np.toString() ? "?" + np.toString() : "");
  }
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      const qs = new URLSearchParams();
      if (cat) qs.set("category", cat);
      if (kw0) qs.set("q", kw0);
      if (owner) qs.set("owner", owner);
      qs.set("page", String(page0));
      qs.set("page_size", "50");
      const res = await $$props.ctx.api("/files?" + qs.toString());
      set(list, Array.isArray(res) ? res : res?.items || [], true);
      set(total, Array.isArray(res) ? get(list).length : Number(res?.total || 0), true);
      set(pages, Array.isArray(res) ? 1 : Number(res?.pages || 1), true);
    } catch (e) {
      set(error, String(e?.message || e || "加载失败"), true);
    } finally {
      set(loading, false);
      set(sel, get(sel).filter((id) => get(list).some((f) => Number(f.id) === id)), true);
      $$props.onReady?.();
    }
  }
  user_effect(() => {
    load();
  });
  function onOwnerChange(e) {
    const v = e.currentTarget.value;
    const np = new URLSearchParams();
    if (cat) np.set("cat", cat);
    if (v) np.set("owner", v);
    $$props.ctx.nav("#/files" + (np.toString() ? "?" + np.toString() : ""));
  }
  function search(e) {
    e.preventDefault();
    const np = new URLSearchParams();
    if (cat) np.set("cat", cat);
    if (get(kw).trim()) np.set("q", get(kw).trim());
    if (owner) np.set("owner", owner);
    $$props.ctx.nav("#/files?" + np.toString());
  }
  function pageHref(n) {
    const np = new URLSearchParams();
    if (cat) np.set("cat", cat);
    if (kw0) np.set("q", kw0);
    if (owner) np.set("owner", owner);
    np.set("page", String(n));
    return "#/files?" + np.toString();
  }
  function pickFile() {
    get(fileInput)?.click();
  }
  async function onUpload(e) {
    const input = e.currentTarget;
    const files = Array.from(input.files || []);
    input.value = "";
    if (!files.length) return;
    set(busy, true);
    const fd = new FormData();
    files.forEach((f) => fd.append("file", f));
    try {
      await $$props.ctx.api("/files?category=" + (cat || "other"), { method: "POST", body: fd });
      $$props.ctx.toast("已上传");
      await load();
    } catch (err) {
      $$props.ctx.toast(err.message, true);
    } finally {
      set(busy, false);
    }
  }
  function isImg(f) {
    return /^image\//.test(f.mime || "");
  }
  function extLabel(name) {
    return (name.split(".").pop() || "FILE").toUpperCase().slice(0, 5);
  }
  async function toStamp(f) {
    if (get(isGuest)) {
      $$props.ctx.needLogin("导入到章库");
      return;
    }
    try {
      const s = await $$props.ctx.api("/stamps/from-file", { method: "POST", body: { file_id: Number(f.id) } });
      $$props.ctx.toast(`已导入章库：${s && s.name ? s.name : "电子章"}（在「文件盖章」页可见）`);
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  async function del(f) {
    if (!await $$props.ctx.confirmBox("删除这个文件？文件会移入回收站，30 天内可恢复。", "移入回收站")) return;
    try {
      const r = await $$props.ctx.api("/files/" + f.id, { method: "DELETE" });
      $$props.ctx.toast(r && r.stampdocs ? `已移入回收站，同时移出合同盖章 ${r.stampdocs} 条` : "已移入回收站，30 天内可恢复");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    }
  }
  let renameFile = state(null);
  let renameName = state("");
  let renameBusy = state(false);
  function askRename(f) {
    if (!mine(f)) return;
    set(renameFile, f, true);
    set(renameName, f.name || "", true);
  }
  async function doRename() {
    if (!get(renameFile) || get(renameBusy)) return;
    const name = String(get(renameName) || "").trim();
    if (!name) {
      $$props.ctx.toast("文件名不能为空", true);
      return;
    }
    if (name === get(renameFile).name) {
      set(renameFile, null);
      return;
    }
    set(renameBusy, true);
    try {
      const r = await $$props.ctx.api("/files/" + get(renameFile).id, { method: "PUT", body: { name } });
      const finalName = r && r.name ? r.name : name;
      set(renameFile, null);
      $$props.ctx.toast(finalName !== name ? `已重命名为「${finalName}」` : "已重命名");
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(renameBusy, false);
    }
  }
  function mine(f) {
    return get(isAdmin) || Number(f.owner_id) === Number(get(me)?.id);
  }
  let sel = state(proxy([]));
  const selSet = user_derived(() => new Set(get(sel)));
  const deletable = user_derived(() => get(list).filter((f) => mine(f)).map((f) => Number(f.id)));
  function toggle(id) {
    set(
      sel,
      get(sel).includes(id) ? get(sel).filter((x) => x !== id) : get(sel).concat(id),
      true
    );
  }
  function selectAll() {
    set(sel, get(deletable).slice(), true);
  }
  function clearSel() {
    set(sel, [], true);
  }
  async function bulkDel() {
    if (!get(sel).length) return;
    if (!await $$props.ctx.confirmBox(`把选中的 ${get(sel).length} 个文件移入回收站？30 天内可恢复。`, "批量删除")) return;
    set(busy, true);
    set(opResult, null);
    try {
      const r = await $$props.ctx.api("/files/batch-delete", { method: "POST", body: { ids: get(sel) } });
      const failed = r && r.failed || [];
      if (failed.length) {
        set(
          opResult,
          {
            title: "批量删除",
            done: Number(r.done) || 0,
            total: Number(r.total) || get(sel).length,
            unit: "个",
            failed
          },
          true
        );
      } else {
        $$props.ctx.toast(`已把 ${r.done} 个文件移入回收站，30 天内可恢复`);
      }
      set(sel, [], true);
      await load();
    } catch (e) {
      $$props.ctx.toast(e.message, true);
    } finally {
      set(busy, false);
    }
  }
  var div = root_25();
  var node = child(div);
  {
    let $0 = user_derived(() => owner ? "成员文件库" : "文件库");
    let $1 = user_derived(() => owner ? "合同扫描件、发票、送货回单等；管理员查看指定成员的文件" : "合同扫描件、发票、送货回单等；每个账号只看自己的文件，公司 Logo 共用；电子章请到「文件盖章」页管理");
    Page_head(node, {
      get title() {
        return get($0);
      },
      get desc() {
        return get($1);
      },
      children: ($$anchor2, $$slotProps) => {
        var fragment = comment();
        var node_1 = first_child(fragment);
        {
          var consequent = ($$anchor3) => {
            var span = root();
            append($$anchor3, span);
          };
          var alternate = ($$anchor3) => {
            Button($$anchor3, {
              get disabled() {
                return get(busy);
              },
              onclick: pickFile,
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text$1 = text();
                template_effect(() => set_text(text$1, get(busy) ? "上传中…" : "+ 上传文件"));
                append($$anchor4, text$1);
              },
              $$slots: { default: true }
            });
          };
          if_block(node_1, ($$render) => {
            if (owner) $$render(consequent);
            else $$render(alternate, -1);
          });
        }
        append($$anchor2, fragment);
      },
      $$slots: { default: true }
    });
  }
  var input_1 = sibling(node, 2);
  bind_this(input_1, ($$value) => set(fileInput, $$value), () => get(fileInput));
  var node_2 = sibling(input_1, 2);
  Card(node_2, {
    children: ($$anchor2, $$slotProps) => {
      var div_1 = root_4();
      var node_3 = child(div_1);
      each(node_3, 17, () => CATS, ([k, l]) => k, ($$anchor3, $$item) => {
        var $$array = user_derived(() => to_array(get($$item), 2));
        let k = () => get($$array)[0];
        let l = () => get($$array)[1];
        var a = root_1();
        var text_1 = only_child(a, true);
        template_effect(
          ($0, $1) => {
            set_class(a, 1, $0);
            set_attribute(a, "href", $1);
            set_text(text_1, l());
          },
          [
            () => clsx(cn("inline-flex h-7 items-center rounded-full border px-3 text-[12px] transition-colors", k() === cat ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground/70 hover:bg-muted hover:text-foreground")),
            () => catHref(k())
          ]
        );
        append($$anchor3, a);
      });
      var div_2 = sibling(node_3, 2);
      var div_3 = child(div_2);
      var button = child(div_3);
      html(button, () => ICON("appstore", 14), true);
      reset(button);
      var button_1 = sibling(button, 2);
      html(button_1, () => ICON("unordered-list", 14), true);
      reset(button_1);
      reset(div_3);
      var node_4 = sibling(div_3, 2);
      {
        var consequent_1 = ($$anchor3) => {
          Select($$anchor3, {
            class: "w-[158px]",
            get value() {
              return owner;
            },
            onchange: onOwnerChange,
            children: ($$anchor4, $$slotProps2) => {
              var fragment_4 = root_3();
              var option = first_child(fragment_4);
              option.value = option.__value = "";
              var node_5 = sibling(option, 2);
              each(node_5, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor5, o) => {
                var option_1 = root_2();
                var text_2 = only_child(option_1);
                var option_1_value = {};
                template_effect(
                  ($0) => {
                    set_text(text_2, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
                    if (option_1_value !== (option_1_value = $0)) {
                      option_1.value = (option_1.__value = option_1_value) ?? "";
                    }
                  },
                  [() => String(get(o).id)]
                );
                append($$anchor5, option_1);
              });
              append($$anchor4, fragment_4);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_4, ($$render) => {
          if (get(isAdmin)) $$render(consequent_1);
        });
      }
      var form = sibling(node_4, 2);
      var div_4 = child(form);
      var node_6 = sibling(child(div_4), 2);
      Input(node_6, {
        class: "pl-8",
        placeholder: "文件名 / 单据号 / 客户",
        get value() {
          return get(kw);
        },
        set value($$value) {
          set(kw, $$value, true);
        }
      });
      reset(div_4);
      var node_7 = sibling(div_4, 2);
      Button(node_7, {
        type: "submit",
        size: "sm",
        variant: "outline",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_3 = text("搜索");
          append($$anchor3, text_3);
        },
        $$slots: { default: true }
      });
      reset(form);
      reset(div_2);
      reset(div_1);
      template_effect(
        ($0, $1) => {
          set_class(button, 1, $0);
          set_attribute(button, "aria-pressed", get(view) === "grid");
          set_class(button_1, 1, $1);
          set_attribute(button_1, "aria-pressed", get(view) === "list");
        },
        [
          () => clsx(cn("grid size-6 place-items-center rounded-[7px] text-muted-foreground transition-colors hover:text-foreground", get(view) === "grid" && "bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.1)]")),
          () => clsx(cn("grid size-6 place-items-center rounded-[7px] text-muted-foreground transition-colors hover:text-foreground", get(view) === "list" && "bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.1)]"))
        ]
      );
      delegated("click", button, () => setView("grid"));
      delegated("click", button_1, () => setView("list"));
      event("submit", form, search);
      append($$anchor2, div_1);
    },
    $$slots: { default: true }
  });
  var div_5 = sibling(node_2, 2);
  var node_8 = child(div_5);
  {
    var consequent_2 = ($$anchor2) => {
      var div_6 = root_5();
      var node_9 = child(div_6);
      Ops_result(node_9, {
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
      reset(div_6);
      append($$anchor2, div_6);
    };
    if_block(node_8, ($$render) => {
      if (get(opResult)) $$render(consequent_2);
    });
  }
  var node_10 = sibling(node_8, 2);
  {
    var consequent_3 = ($$anchor2) => {
      var div_7 = root_5();
      var node_11 = child(div_7);
      Bulkbar(node_11, {
        get count() {
          return get(sel).length;
        },
        get total() {
          return get(deletable).length;
        },
        unit: "个",
        onall: selectAll,
        onclear: clearSel,
        children: ($$anchor3, $$slotProps) => {
          Button($$anchor3, {
            variant: "destructive",
            size: "xs",
            get disabled() {
              return get(busy);
            },
            onclick: bulkDel,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_4 = text("批量删除");
              append($$anchor4, text_4);
            },
            $$slots: { default: true }
          });
        },
        $$slots: { default: true }
      });
      reset(div_7);
      append($$anchor2, div_7);
    };
    if_block(node_10, ($$render) => {
      if (get(sel).length) $$render(consequent_3);
    });
  }
  var node_12 = sibling(node_10, 2);
  {
    var consequent_4 = ($$anchor2) => {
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
    var consequent_5 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在加载文件…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_6 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "没有文件", desc: "点右上角上传，或到单据详情里添加附件", icon: true });
        },
        $$slots: { default: true }
      });
    };
    var consequent_13 = ($$anchor2) => {
      var div_8 = root_14();
      each(div_8, 23, () => get(list), (f) => f.id, ($$anchor3, f, i) => {
        var div_9 = root_13();
        var div_10 = child(div_9);
        var node_13 = child(div_10);
        {
          var consequent_7 = ($$anchor4) => {
            {
              let $0 = user_derived(() => get(selSet).has(Number(get(f).id)));
              let $1 = user_derived(() => "选择 " + get(f).name);
              Check($$anchor4, {
                get checked() {
                  return get($0);
                },
                get label() {
                  return get($1);
                },
                onchange: () => toggle(Number(get(f).id))
              });
            }
          };
          var d_1 = user_derived(() => mine(get(f)));
          if_block(node_13, ($$render) => {
            if (get(d_1)) $$render(consequent_7);
          });
        }
        var button_2 = sibling(node_13, 2);
        var node_14 = child(button_2);
        {
          var consequent_8 = ($$anchor4) => {
            var img = root_6();
            template_effect(($0) => set_attribute(img, "src", $0), [() => $$props.ctx.fileUrl(get(f).id)]);
            append($$anchor4, img);
          };
          var d_2 = user_derived(() => isImg(get(f)));
          var alternate_1 = ($$anchor4) => {
            var span_1 = root_7();
            var text_5 = only_child(span_1, true);
            template_effect(($0) => set_text(text_5, $0), [() => extLabel(get(f).name)]);
            append($$anchor4, span_1);
          };
          if_block(node_14, ($$render) => {
            if (get(d_2)) $$render(consequent_8);
            else $$render(alternate_1, -1);
          });
        }
        reset(button_2);
        reset(div_10);
        var div_11 = sibling(div_10, 2);
        var div_12 = child(div_11);
        var text_6 = only_child(div_12, true);
        var div_13 = sibling(div_12, 2);
        var text_7 = child(div_13);
        var node_15 = sibling(text_7);
        {
          var consequent_9 = ($$anchor4) => {
            var span_2 = root_8();
            var text_8 = only_child(span_2);
            template_effect(() => set_text(text_8, `· ${(get(f).owner_name || get(f).owner_username || "—") ?? ""}`));
            append($$anchor4, span_2);
          };
          if_block(node_15, ($$render) => {
            if (get(showOwner)) $$render(consequent_9);
          });
        }
        reset(div_13);
        var node_16 = sibling(div_13, 2);
        {
          var consequent_10 = ($$anchor4) => {
            var div_14 = root_10();
            var node_17 = sibling(child(div_14), 2);
            each(node_17, 17, () => get(f).docs, (d) => d.id, ($$anchor5, d) => {
              var a_1 = root_9();
              var text_9 = only_child(a_1, true);
              template_effect(
                ($0) => {
                  set_attribute(a_1, "href", `#/doc?id=${get(d).id}`);
                  set_attribute(a_1, "title", $0);
                  set_text(text_9, get(d).doc_no);
                },
                [
                  () => `${$$props.ctx.typeLabel(get(d).type)} · ${$$props.ctx.statusLabel(get(d).type, get(d).status)}${get(d).customer_name ? " · " + get(d).customer_name : ""}`
                ]
              );
              append($$anchor5, a_1);
            });
            reset(div_14);
            append($$anchor4, div_14);
          };
          if_block(node_16, ($$render) => {
            if (get(f).docs?.length) $$render(consequent_10);
          });
        }
        reset(div_11);
        var div_15 = sibling(div_11, 2);
        var node_18 = child(div_15);
        Button(node_18, {
          variant: "outline",
          size: "xs",
          onclick: () => $$props.ctx.previewFile(get(f)),
          children: ($$anchor4, $$slotProps) => {
            next();
            var text_10 = text("预览");
            append($$anchor4, text_10);
          },
          $$slots: { default: true }
        });
        var node_19 = sibling(node_18, 2);
        {
          let $0 = user_derived(() => `/api/files/${get(f).id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`);
          Button(node_19, {
            variant: "outline",
            size: "xs",
            get href() {
              return get($0);
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_11 = text("下载");
              append($$anchor4, text_11);
            },
            $$slots: { default: true }
          });
        }
        var node_20 = sibling(node_19, 2);
        {
          var consequent_11 = ($$anchor4) => {
            var span_3 = root_11();
            var node_21 = child(span_3);
            Button(node_21, {
              variant: "ghost",
              size: "xs",
              onclick: () => toStamp(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_12 = text("导入章库");
                append($$anchor5, text_12);
              },
              $$slots: { default: true }
            });
            reset(span_3);
            append($$anchor4, span_3);
          };
          var d_3 = user_derived(() => isImg(get(f)) && mine(get(f)));
          if_block(node_20, ($$render) => {
            if (get(d_3)) $$render(consequent_11);
          });
        }
        var node_22 = sibling(node_20, 2);
        {
          var consequent_12 = ($$anchor4) => {
            var fragment_13 = root_12();
            var node_23 = first_child(fragment_13);
            Button(node_23, {
              variant: "ghost",
              size: "xs",
              onclick: () => askRename(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_13 = text("重命名");
                append($$anchor5, text_13);
              },
              $$slots: { default: true }
            });
            var node_24 = sibling(node_23, 2);
            Button(node_24, {
              variant: "ghost",
              size: "xs",
              class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
              onclick: () => del(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_14 = text("删除");
                append($$anchor5, text_14);
              },
              $$slots: { default: true }
            });
            append($$anchor4, fragment_13);
          };
          var d_4 = user_derived(() => mine(get(f)));
          if_block(node_22, ($$render) => {
            if (get(d_4)) $$render(consequent_12);
          });
        }
        reset(div_15);
        reset(div_9);
        template_effect(
          ($0, $1, $2) => {
            set_class(div_9, 1, $0);
            set_attribute(div_12, "title", get(f).name);
            set_text(text_6, get(f).name);
            set_text(text_7, `${$1 ?? ""} KB · ${$2 ?? ""} `);
          },
          [
            () => clsx(cn("flex flex-wrap items-center gap-x-3 gap-y-1.5 px-3 py-2.5 transition-colors hover:bg-muted/40", get(i) ? "border-t border-border" : "", get(selSet).has(Number(get(f).id)) && "bg-primary/[.04]")),
            () => (get(f).size / 1024).toFixed(0),
            () => String(get(f).created_at).slice(0, 10)
          ]
        );
        delegated("click", button_2, () => $$props.ctx.previewFile(get(f)));
        append($$anchor3, div_9);
      });
      reset(div_8);
      append($$anchor2, div_8);
    };
    var alternate_3 = ($$anchor2) => {
      var div_16 = root_22();
      each(div_16, 21, () => get(list), (f) => f.id, ($$anchor3, f) => {
        var div_17 = root_21();
        var node_25 = child(div_17);
        {
          var consequent_14 = ($$anchor4) => {
            var div_18 = root_15();
            var node_26 = child(div_18);
            {
              let $0 = user_derived(() => get(selSet).has(Number(get(f).id)));
              let $1 = user_derived(() => "选择 " + get(f).name);
              Check(node_26, {
                get checked() {
                  return get($0);
                },
                get label() {
                  return get($1);
                },
                class: "shadow-[0_1px_3px_rgba(16,24,40,.2)]",
                onchange: () => toggle(Number(get(f).id))
              });
            }
            reset(div_18);
            append($$anchor4, div_18);
          };
          var d_5 = user_derived(() => mine(get(f)));
          if_block(node_25, ($$render) => {
            if (get(d_5)) $$render(consequent_14);
          });
        }
        var div_19 = sibling(node_25, 2);
        var node_27 = child(div_19);
        {
          var consequent_15 = ($$anchor4) => {
            var img_1 = root_16();
            template_effect(($0) => set_attribute(img_1, "src", $0), [() => $$props.ctx.fileUrl(get(f).id)]);
            append($$anchor4, img_1);
          };
          var d_6 = user_derived(() => isImg(get(f)));
          var alternate_2 = ($$anchor4) => {
            var span_4 = root_17();
            var text_15 = only_child(span_4, true);
            template_effect(($0) => set_text(text_15, $0), [() => extLabel(get(f).name)]);
            append($$anchor4, span_4);
          };
          if_block(node_27, ($$render) => {
            if (get(d_6)) $$render(consequent_15);
            else $$render(alternate_2, -1);
          });
        }
        reset(div_19);
        var div_20 = sibling(div_19, 2);
        var div_21 = child(div_20);
        var text_16 = only_child(div_21, true);
        var div_22 = sibling(div_21, 2);
        var text_17 = child(div_22);
        var node_28 = sibling(text_17);
        {
          var consequent_16 = ($$anchor4) => {
            var text_18 = text();
            template_effect(() => set_text(text_18, `· ${(get(f).owner_name || get(f).owner_username || "—") ?? ""}`));
            append($$anchor4, text_18);
          };
          if_block(node_28, ($$render) => {
            if (get(showOwner)) $$render(consequent_16);
          });
        }
        reset(div_22);
        var node_29 = sibling(div_22, 2);
        {
          var consequent_18 = ($$anchor4) => {
            var div_23 = root_20();
            var node_30 = child(div_23);
            each(node_30, 17, () => get(f).docs.slice(0, 2), (d) => d.id, ($$anchor5, d) => {
              var a_2 = root_18();
              var text_19 = only_child(a_2, true);
              template_effect(
                ($0) => {
                  set_attribute(a_2, "href", `#/doc?id=${get(d).id}`);
                  set_attribute(a_2, "title", $0);
                  set_text(text_19, get(d).doc_no);
                },
                [
                  () => `${$$props.ctx.typeLabel(get(d).type)} · ${$$props.ctx.statusLabel(get(d).type, get(d).status)}${get(d).customer_name ? " · " + get(d).customer_name : ""}`
                ]
              );
              append($$anchor5, a_2);
            });
            var node_31 = sibling(node_30, 2);
            {
              var consequent_17 = ($$anchor5) => {
                var span_5 = root_19();
                var text_20 = only_child(span_5);
                template_effect(
                  ($0) => {
                    set_attribute(span_5, "title", $0);
                    set_text(text_20, `+${get(f).docs.length - 2}`);
                  },
                  [() => get(f).docs.slice(2).map((d) => d.doc_no).join("、")]
                );
                append($$anchor5, span_5);
              };
              if_block(node_31, ($$render) => {
                if (get(f).docs.length > 2) $$render(consequent_17);
              });
            }
            reset(div_23);
            append($$anchor4, div_23);
          };
          if_block(node_29, ($$render) => {
            if (get(f).docs?.length) $$render(consequent_18);
          });
        }
        reset(div_20);
        var div_24 = sibling(div_20, 2);
        var node_32 = child(div_24);
        Button(node_32, {
          variant: "outline",
          size: "xs",
          onclick: () => $$props.ctx.previewFile(get(f)),
          children: ($$anchor4, $$slotProps) => {
            next();
            var text_21 = text("预览");
            append($$anchor4, text_21);
          },
          $$slots: { default: true }
        });
        var node_33 = sibling(node_32, 2);
        {
          let $0 = user_derived(() => `/api/files/${get(f).id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`);
          Button(node_33, {
            variant: "outline",
            size: "xs",
            get href() {
              return get($0);
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_22 = text("下载");
              append($$anchor4, text_22);
            },
            $$slots: { default: true }
          });
        }
        var node_34 = sibling(node_33, 2);
        {
          var consequent_19 = ($$anchor4) => {
            Button($$anchor4, {
              variant: "ghost",
              size: "xs",
              onclick: () => toStamp(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_23 = text("导入章库");
                append($$anchor5, text_23);
              },
              $$slots: { default: true }
            });
          };
          var d_7 = user_derived(() => isImg(get(f)) && mine(get(f)));
          if_block(node_34, ($$render) => {
            if (get(d_7)) $$render(consequent_19);
          });
        }
        var node_35 = sibling(node_34, 2);
        {
          var consequent_20 = ($$anchor4) => {
            var fragment_16 = root_12();
            var node_36 = first_child(fragment_16);
            Button(node_36, {
              variant: "ghost",
              size: "xs",
              onclick: () => askRename(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_24 = text("重命名");
                append($$anchor5, text_24);
              },
              $$slots: { default: true }
            });
            var node_37 = sibling(node_36, 2);
            Button(node_37, {
              variant: "ghost",
              size: "xs",
              class: "ml-auto text-destructive hover:bg-destructive/10 hover:text-destructive",
              onclick: () => del(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_25 = text("删除");
                append($$anchor5, text_25);
              },
              $$slots: { default: true }
            });
            append($$anchor4, fragment_16);
          };
          var d_8 = user_derived(() => mine(get(f)));
          if_block(node_35, ($$render) => {
            if (get(d_8)) $$render(consequent_20);
          });
        }
        reset(div_24);
        reset(div_17);
        template_effect(
          ($0, $1, $2) => {
            set_class(div_17, 1, $0);
            set_attribute(div_21, "title", get(f).name);
            set_text(text_16, get(f).name);
            set_text(text_17, `${$1 ?? ""} KB · ${$2 ?? ""} `);
          },
          [
            () => clsx(cn("group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,.04)] transition-shadow hover:shadow-[0_6px_18px_-8px_rgba(15,23,42,.22)]", get(selSet).has(Number(get(f).id)) && "border-primary ring-2 ring-primary/25")),
            () => (get(f).size / 1024).toFixed(0),
            () => String(get(f).created_at).slice(0, 10)
          ]
        );
        delegated("click", div_19, () => $$props.ctx.previewFile(get(f)));
        delegated("keydown", div_19, (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            $$props.ctx.previewFile(get(f));
          }
        });
        append($$anchor3, div_17);
      });
      reset(div_16);
      append($$anchor2, div_16);
    };
    if_block(node_12, ($$render) => {
      if (get(error)) $$render(consequent_4);
      else if (get(loading) && !get(list).length) $$render(consequent_5, 1);
      else if (!get(list).length) $$render(consequent_6, 2);
      else if (get(view) === "list") $$render(consequent_13, 3);
      else $$render(alternate_3, -1);
    });
  }
  var node_38 = sibling(node_12, 2);
  {
    var consequent_23 = ($$anchor2) => {
      var div_25 = root_23();
      var span_6 = child(div_25);
      var text_26 = only_child(span_6);
      var node_39 = sibling(span_6, 2);
      {
        var consequent_21 = ($$anchor3) => {
          {
            let $0 = user_derived(() => pageHref(page0 - 1));
            Button($$anchor3, {
              variant: "outline",
              size: "sm",
              get href() {
                return get($0);
              },
              children: ($$anchor4, $$slotProps) => {
                next();
                var text_27 = text("上一页");
                append($$anchor4, text_27);
              },
              $$slots: { default: true }
            });
          }
        };
        if_block(node_39, ($$render) => {
          if (page0 > 1) $$render(consequent_21);
        });
      }
      var node_40 = sibling(node_39, 2);
      {
        var consequent_22 = ($$anchor3) => {
          {
            let $0 = user_derived(() => pageHref(page0 + 1));
            Button($$anchor3, {
              variant: "outline",
              size: "sm",
              get href() {
                return get($0);
              },
              children: ($$anchor4, $$slotProps) => {
                next();
                var text_28 = text("下一页");
                append($$anchor4, text_28);
              },
              $$slots: { default: true }
            });
          }
        };
        if_block(node_40, ($$render) => {
          if (page0 < get(pages)) $$render(consequent_22);
        });
      }
      reset(div_25);
      template_effect(() => set_text(text_26, `第 ${page0 ?? ""} / ${get(pages) ?? ""} 页 · 共 ${get(total) ?? ""} 个`));
      append($$anchor2, div_25);
    };
    if_block(node_38, ($$render) => {
      if (get(pages) > 1) $$render(consequent_23);
    });
  }
  reset(div_5);
  var node_41 = sibling(div_5, 2);
  {
    var consequent_24 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_20 = root_12();
          var node_42 = first_child(fragment_20);
          Button(node_42, {
            variant: "outline",
            onclick: () => set(renameFile, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_29 = text("取消");
              append($$anchor4, text_29);
            },
            $$slots: { default: true }
          });
          var node_43 = sibling(node_42, 2);
          Button(node_43, {
            get disabled() {
              return get(renameBusy);
            },
            onclick: doRename,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_30 = text("保存");
              append($$anchor4, text_30);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_20);
        };
        Dialog($$anchor2, {
          title: "重命名文件",
          onclose: () => set(renameFile, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_26 = root_24();
            var node_44 = child(div_26);
            Label(node_44, {
              for: "rf-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_31 = text("文件名");
                append($$anchor4, text_31);
              },
              $$slots: { default: true }
            });
            var node_45 = sibling(node_44, 2);
            Input(node_45, {
              id: "rf-name",
              maxlength: "200",
              autocomplete: "off",
              onkeydown: (e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  doRename();
                }
              },
              get value() {
                return get(renameName);
              },
              set value($$value) {
                set(renameName, $$value, true);
              }
            });
            next(2);
            reset(div_26);
            append($$anchor3, div_26);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_41, ($$render) => {
      if (get(renameFile)) $$render(consequent_24);
    });
  }
  reset(div);
  delegated("change", input_1, onUpload);
  append($$anchor, div);
  pop();
}
delegate(["change", "click", "keydown"]);
export {
  Files as default
};
