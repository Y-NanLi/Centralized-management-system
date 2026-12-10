/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { u as untrack, s as state, p as proxy, a as user_effect, C as Card, i as if_block, F as delegated, b as append, c as pop, d as push, y as comment, l as first_child, g as get, n as each, v as html, I as Input, e as set, B as Button, J as text, t as template_effect, z as clsx, A as cn, E as set_class, G as set_attribute, K as event, j as child, m as sibling, f as from_html, h as user_derived, w as next, q as set_text, o as only_child, r as reset, M as to_array, k as delegate } from "./mount.js";
import { b as bind_this } from "./this.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { E as Empty } from "./empty.js";
import { I as ICON } from "./icons.js";
var root = from_html(`<span class="text-[12px] text-muted-foreground">正在查看成员文件，上传请切回“全部成员”</span>`);
var root_1 = from_html(`<a> </a>`);
var root_2 = from_html(`<option> </option>`);
var root_3 = from_html(`<option>全部成员</option> <!>`, 1);
var root_4 = from_html(`<div class="flex flex-wrap items-center gap-2"><!> <div class="ml-auto flex flex-wrap items-center gap-2"><div class="inline-flex items-center gap-0.5 rounded-[9px] border border-border bg-secondary/70 p-[3px]" role="group" aria-label="排列方式"><button type="button" title="图标" aria-label="图标排列"></button> <button type="button" title="列表" aria-label="列表排列"></button></div> <!> <form class="flex items-center gap-2"><div class="relative w-[200px]"><svg class="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <!></div> <!></form></div></div>`);
var root_5 = from_html(`<img class="max-h-[34px] max-w-[34px] object-contain p-0.5" loading="lazy" alt=""/>`);
var root_6 = from_html(`<span class="text-[9px] font-semibold tracking-wide text-muted-foreground"> </span>`);
var root_7 = from_html(`<span class="hidden sm:inline"> </span>`);
var root_8 = from_html(`<span class="hidden md:contents"><!></span>`);
var root_9 = from_html(`<div><button type="button" class="grid size-9 shrink-0 place-items-center overflow-hidden rounded-md border border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:10px_10px]" title="点击预览"><!></button> <div class="min-w-0 flex-1"><div class="truncate text-[12.5px] font-medium text-foreground"> </div> <div class="mt-0.5 truncate text-[11.5px] tabular-nums text-muted-foreground"> <!> <!></div></div> <div class="flex shrink-0 items-center gap-1"><!> <!> <!> <!></div></div>`);
var root_10 = from_html(`<div class="overflow-hidden rounded-xl border border-border bg-card"></div>`);
var root_11 = from_html(`<img class="max-h-[116px] max-w-full object-contain p-2" loading="lazy" alt=""/>`);
var root_12 = from_html(`<span class="rounded-md bg-card px-2.5 py-1 text-[12px] font-semibold tracking-wide text-muted-foreground shadow-sm"> </span>`);
var root_13 = from_html(`<div class="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,.04)] transition-shadow hover:shadow-[0_6px_18px_-8px_rgba(15,23,42,.22)]"><div class="relative grid h-[132px] cursor-pointer place-items-center overflow-hidden border-b border-border bg-[repeating-conic-gradient(#f2f4f7_0_25%,#fafbfc_0_50%)] bg-[length:14px_14px]" role="button" tabindex="0" title="点击预览"><!></div> <div class="min-w-0 px-3 pt-2.5"><div class="truncate text-[12.5px] font-medium text-foreground"> </div> <div class="mt-1 truncate text-[11.5px] tabular-nums text-muted-foreground"> <!> <!></div></div> <div class="mt-auto flex flex-wrap items-center gap-1 px-2.5 py-2.5"><!> <!> <!> <!></div></div>`);
var root_14 = from_html(`<div class="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-3.5"></div>`);
var root_15 = from_html(`<div class="ui-v2"><!> <input type="file" multiple="" hidden=""/> <!> <div class="mt-3.5"><!></div></div>`);
function Files($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const isGuest = user_derived(() => get(me)?.role === "guest");
  const cat = untrack(() => $$props.params.get("cat") || "");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const owner = untrack(() => $$props.ctx.state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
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
  let error = state("");
  let loading = state(true);
  let busy = state(false);
  let fileInput = state(void 0);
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
      set(list, await $$props.ctx.api("/files" + (qs.toString() ? "?" + qs.toString() : "")), true);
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
  function mine(f) {
    return get(isAdmin) || Number(f.owner_id) === Number(get(me)?.id);
  }
  var div = root_15();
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
        placeholder: "文件名",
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
    var consequent_3 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在加载文件…" });
        },
        $$slots: { default: true }
      });
    };
    var consequent_4 = ($$anchor2) => {
      Card($$anchor2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "没有文件", desc: "点右上角上传，或到单据详情里添加附件", icon: true });
        },
        $$slots: { default: true }
      });
    };
    var consequent_10 = ($$anchor2) => {
      var div_6 = root_10();
      each(div_6, 23, () => get(list), (f) => f.id, ($$anchor3, f, i) => {
        var div_7 = root_9();
        var button_2 = child(div_7);
        var node_9 = child(button_2);
        {
          var consequent_5 = ($$anchor4) => {
            var img = root_5();
            template_effect(($0) => set_attribute(img, "src", $0), [() => $$props.ctx.fileUrl(get(f).id)]);
            append($$anchor4, img);
          };
          var d = user_derived(() => isImg(get(f)));
          var alternate_1 = ($$anchor4) => {
            var span_1 = root_6();
            var text_4 = only_child(span_1, true);
            template_effect(($0) => set_text(text_4, $0), [() => extLabel(get(f).name)]);
            append($$anchor4, span_1);
          };
          if_block(node_9, ($$render) => {
            if (get(d)) $$render(consequent_5);
            else $$render(alternate_1, -1);
          });
        }
        reset(button_2);
        var div_8 = sibling(button_2, 2);
        var div_9 = child(div_8);
        var text_5 = only_child(div_9, true);
        var div_10 = sibling(div_9, 2);
        var text_6 = child(div_10);
        var node_10 = sibling(text_6);
        {
          var consequent_6 = ($$anchor4) => {
            var span_2 = root_7();
            var text_7 = only_child(span_2);
            template_effect(() => set_text(text_7, `· 关联 ${get(f).doc_count ?? ""}`));
            append($$anchor4, span_2);
          };
          if_block(node_10, ($$render) => {
            if (get(f).doc_count) $$render(consequent_6);
          });
        }
        var node_11 = sibling(node_10, 2);
        {
          var consequent_7 = ($$anchor4) => {
            var span_3 = root_7();
            var text_8 = only_child(span_3);
            template_effect(() => set_text(text_8, `· ${(get(f).owner_name || get(f).owner_username || "—") ?? ""}`));
            append($$anchor4, span_3);
          };
          if_block(node_11, ($$render) => {
            if (get(showOwner)) $$render(consequent_7);
          });
        }
        reset(div_10);
        reset(div_8);
        var div_11 = sibling(div_8, 2);
        var node_12 = child(div_11);
        Button(node_12, {
          variant: "outline",
          size: "xs",
          onclick: () => $$props.ctx.previewFile(get(f)),
          children: ($$anchor4, $$slotProps) => {
            next();
            var text_9 = text("预览");
            append($$anchor4, text_9);
          },
          $$slots: { default: true }
        });
        var node_13 = sibling(node_12, 2);
        {
          let $0 = user_derived(() => `/api/files/${get(f).id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`);
          Button(node_13, {
            variant: "outline",
            size: "xs",
            get href() {
              return get($0);
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_10 = text("下载");
              append($$anchor4, text_10);
            },
            $$slots: { default: true }
          });
        }
        var node_14 = sibling(node_13, 2);
        {
          var consequent_8 = ($$anchor4) => {
            var span_4 = root_8();
            var node_15 = child(span_4);
            Button(node_15, {
              variant: "ghost",
              size: "xs",
              onclick: () => toStamp(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_11 = text("导入章库");
                append($$anchor5, text_11);
              },
              $$slots: { default: true }
            });
            reset(span_4);
            append($$anchor4, span_4);
          };
          var d_1 = user_derived(() => isImg(get(f)) && mine(get(f)));
          if_block(node_14, ($$render) => {
            if (get(d_1)) $$render(consequent_8);
          });
        }
        var node_16 = sibling(node_14, 2);
        {
          var consequent_9 = ($$anchor4) => {
            Button($$anchor4, {
              variant: "ghost",
              size: "xs",
              class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
              onclick: () => del(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_12 = text("删除");
                append($$anchor5, text_12);
              },
              $$slots: { default: true }
            });
          };
          var d_2 = user_derived(() => mine(get(f)));
          if_block(node_16, ($$render) => {
            if (get(d_2)) $$render(consequent_9);
          });
        }
        reset(div_11);
        reset(div_7);
        template_effect(
          ($0, $1, $2) => {
            set_class(div_7, 1, $0);
            set_attribute(div_9, "title", get(f).name);
            set_text(text_5, get(f).name);
            set_text(text_6, `${$1 ?? ""} KB · ${$2 ?? ""} `);
          },
          [
            () => clsx(cn("flex items-center gap-3 px-3 py-2.5 transition-colors hover:bg-muted/40", get(i) ? "border-t border-border" : "")),
            () => (get(f).size / 1024).toFixed(0),
            () => String(get(f).created_at).slice(0, 10)
          ]
        );
        delegated("click", button_2, () => $$props.ctx.previewFile(get(f)));
        append($$anchor3, div_7);
      });
      reset(div_6);
      append($$anchor2, div_6);
    };
    var alternate_3 = ($$anchor2) => {
      var div_12 = root_14();
      each(div_12, 21, () => get(list), (f) => f.id, ($$anchor3, f) => {
        var div_13 = root_13();
        var div_14 = child(div_13);
        var node_17 = child(div_14);
        {
          var consequent_11 = ($$anchor4) => {
            var img_1 = root_11();
            template_effect(($0) => set_attribute(img_1, "src", $0), [() => $$props.ctx.fileUrl(get(f).id)]);
            append($$anchor4, img_1);
          };
          var d_3 = user_derived(() => isImg(get(f)));
          var alternate_2 = ($$anchor4) => {
            var span_5 = root_12();
            var text_13 = only_child(span_5, true);
            template_effect(($0) => set_text(text_13, $0), [() => extLabel(get(f).name)]);
            append($$anchor4, span_5);
          };
          if_block(node_17, ($$render) => {
            if (get(d_3)) $$render(consequent_11);
            else $$render(alternate_2, -1);
          });
        }
        reset(div_14);
        var div_15 = sibling(div_14, 2);
        var div_16 = child(div_15);
        var text_14 = only_child(div_16, true);
        var div_17 = sibling(div_16, 2);
        var text_15 = child(div_17);
        var node_18 = sibling(text_15);
        {
          var consequent_12 = ($$anchor4) => {
            var text_16 = text();
            template_effect(() => set_text(text_16, `· 关联 ${get(f).doc_count ?? ""}`));
            append($$anchor4, text_16);
          };
          if_block(node_18, ($$render) => {
            if (get(f).doc_count) $$render(consequent_12);
          });
        }
        var node_19 = sibling(node_18, 2);
        {
          var consequent_13 = ($$anchor4) => {
            var text_17 = text();
            template_effect(() => set_text(text_17, `· ${(get(f).owner_name || get(f).owner_username || "—") ?? ""}`));
            append($$anchor4, text_17);
          };
          if_block(node_19, ($$render) => {
            if (get(showOwner)) $$render(consequent_13);
          });
        }
        reset(div_17);
        reset(div_15);
        var div_18 = sibling(div_15, 2);
        var node_20 = child(div_18);
        Button(node_20, {
          variant: "outline",
          size: "xs",
          onclick: () => $$props.ctx.previewFile(get(f)),
          children: ($$anchor4, $$slotProps) => {
            next();
            var text_18 = text("预览");
            append($$anchor4, text_18);
          },
          $$slots: { default: true }
        });
        var node_21 = sibling(node_20, 2);
        {
          let $0 = user_derived(() => `/api/files/${get(f).id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`);
          Button(node_21, {
            variant: "outline",
            size: "xs",
            get href() {
              return get($0);
            },
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_19 = text("下载");
              append($$anchor4, text_19);
            },
            $$slots: { default: true }
          });
        }
        var node_22 = sibling(node_21, 2);
        {
          var consequent_14 = ($$anchor4) => {
            Button($$anchor4, {
              variant: "ghost",
              size: "xs",
              onclick: () => toStamp(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_20 = text("导入章库");
                append($$anchor5, text_20);
              },
              $$slots: { default: true }
            });
          };
          var d_4 = user_derived(() => isImg(get(f)) && mine(get(f)));
          if_block(node_22, ($$render) => {
            if (get(d_4)) $$render(consequent_14);
          });
        }
        var node_23 = sibling(node_22, 2);
        {
          var consequent_15 = ($$anchor4) => {
            Button($$anchor4, {
              variant: "ghost",
              size: "xs",
              class: "ml-auto text-destructive hover:bg-destructive/10 hover:text-destructive",
              onclick: () => del(get(f)),
              children: ($$anchor5, $$slotProps) => {
                next();
                var text_21 = text("删除");
                append($$anchor5, text_21);
              },
              $$slots: { default: true }
            });
          };
          var d_5 = user_derived(() => mine(get(f)));
          if_block(node_23, ($$render) => {
            if (get(d_5)) $$render(consequent_15);
          });
        }
        reset(div_18);
        reset(div_13);
        template_effect(
          ($0, $1) => {
            set_attribute(div_16, "title", get(f).name);
            set_text(text_14, get(f).name);
            set_text(text_15, `${$0 ?? ""} KB · ${$1 ?? ""} `);
          },
          [
            () => (get(f).size / 1024).toFixed(0),
            () => String(get(f).created_at).slice(0, 10)
          ]
        );
        delegated("click", div_14, () => $$props.ctx.previewFile(get(f)));
        delegated("keydown", div_14, (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            $$props.ctx.previewFile(get(f));
          }
        });
        append($$anchor3, div_13);
      });
      reset(div_12);
      append($$anchor2, div_12);
    };
    if_block(node_8, ($$render) => {
      if (get(error)) $$render(consequent_2);
      else if (get(loading) && !get(list).length) $$render(consequent_3, 1);
      else if (!get(list).length) $$render(consequent_4, 2);
      else if (get(view) === "list") $$render(consequent_10, 3);
      else $$render(alternate_3, -1);
    });
  }
  reset(div_5);
  reset(div);
  delegated("change", input_1, onUpload);
  append($$anchor, div);
  pop();
}
delegate(["change", "click", "keydown"]);
export {
  Files as default
};
