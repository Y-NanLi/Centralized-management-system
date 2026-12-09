/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set, c as comment } from "./disclose-version.js";
import { o as onMount } from "./index-client.js";
import { f as first_child, t as template_effect, i as delegated, p as pop, b as push, s as sibling, e as child, g as get, h as set_text, o as only_child, c as user_derived, d as delegate } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_style } from "./style.js";
import { b as bind_value } from "./input.js";
import { p as prop } from "./props.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<label class="btn primary" for="upStampFile">+ 上传电子章（可多选）</label> <input type="file" id="upStampFile" multiple="" accept="image/png,image/jpeg,image/webp" hidden=""/>`, 1);
var root_1 = from_html(`<div class="stamp-acts"><button class="btn sm">重命名</button> <button class="btn sm">裁剪</button> <label class="btn sm">换图</label> <input type="file" accept="image/png,image/jpeg,image/webp" hidden=""/> <button class="btn sm danger">删除</button></div>`);
var root_2 = from_html(`<div class="tiny" style="margin-top:8px">仅上传人和管理员可修改 / 删除</div>`);
var root_3 = from_html(`<div class="stamp-card"><div class="stamp-thumb" title="点击预览章图" role="presentation"><img loading="lazy"/></div> <div class="stamp-meta"><b> </b> <span> </span></div> <!></div>`);
var root_4 = from_html(`<div class="stamp-grid"></div>`);
var root_5 = from_html(`<div class="empty"><b>还没有共享电子章</b>点右上角上传，报价单和合同盖章时就能选择</div>`);
var root_6 = from_html(`<div style="padding:0 16px 16px"><!></div>`);
var root_7 = from_html(`<th>上传人</th>`);
var root_8 = from_html(`<td class="tiny"> </td>`);
var root_9 = from_html(`<span class="badge accepted">已盖章</span> <div class="tiny" style="margin-top:4px"> </div>`, 1);
var root_10 = from_html(`<span class="badge closed">待盖章</span>`);
var root_11 = from_html(`<a href="#" style="margin-left:8px">盖章</a> <a href="#" style="margin-left:8px">盖骑缝章</a> <a href="#" style="margin-left:8px">重命名</a> <a style="margin-left:8px">下载</a> <a href="#" style="color:#c0392b;margin-left:8px">删除</a>`, 1);
var root_12 = from_html(`<a style="margin-left:8px">下载</a>`);
var root_13 = from_html(`<tr><td><b> </b><div class="tiny"> </div></td><td class="tiny"> </td><!><td class="tiny"><!></td><td class="nowrap"><a href="#">预览</a> <!></td></tr>`);
var root_14 = from_html(`<tr><td><div class="empty"><b>还没有上传合同</b>点上面「上传待盖章 PDF」，上传后就能盖单章或骑缝章</div></td></tr>`);
var root_15 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存</button>`, 1);
var root_16 = from_html(`<div class="field" style="margin:0"><label>名称</label><input class="input" maxlength="40"/></div>`);
var root_17 = from_html(`<div class="field" style="margin:0"><label>名称</label><input class="input" maxlength="80"/></div>`);
var root_18 = from_html(`<!> <div class="card"><div class="toolbar stamp-lib-head" title="点这里展开或收起章库" role="presentation"><span class="stamp-lib-caret">▾</span> <span>电子章库 · 共 <b> </b> 枚</span> <div class="spacer"></div> <span class="tiny">上传时会自动去白底、裁掉空白边，统一成透明 PNG</span> <span class="stamp-lib-toggle"> </span></div> <!></div> <div class="card" style="margin-top:16px"><div class="card-sub" style="padding:14px 16px 0"><b> </b> <div class="tiny" style="margin-top:4px">上传客户发来的合同 PDF → 选章 → 盖单章或骑缝章；文件保存在上传人自己的文件库里，可重命名、可下载。只支持 PDF，Word 请先另存为 PDF。</div></div> <div class="toolbar" style="padding:10px 16px"><label class="btn primary" for="upPdfFile">+ 上传待盖章 PDF</label> <input type="file" id="upPdfFile" multiple="" accept="application/pdf,.pdf" hidden=""/></div> <table class="tb"><thead><tr><th>文件</th><th>页数</th><!><th>状态</th><th>操作</th></tr></thead><tbody></tbody></table></div> <!> <!>`, 1);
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
  var fragment = root_18();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = root();
      var input_1 = sibling(first_child(fragment_1), 2);
      delegated("change", input_1, onUploadStamps);
      append($$anchor2, fragment_1);
    };
    PageHead(node, {
      title: "文件盖章",
      desc: "电子章全系统共用；客户发来的合同在这里上传后，选一枚章盖单章或骑缝章，盖完可直接下载",
      actions,
      $$slots: { actions: true }
    });
  }
  var div = sibling(node, 2);
  var div_1 = child(div);
  var span = child(div_1);
  let styles;
  var span_1 = sibling(span, 2);
  var b = sibling(child(span_1));
  var text = only_child(b, true);
  var span_2 = sibling(span_1, 6);
  var text_1 = only_child(span_2, true);
  var node_1 = sibling(div_1, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var div_2 = root_6();
      var node_2 = child(div_2);
      {
        var consequent_1 = ($$anchor3) => {
          var div_3 = root_4();
          each(div_3, 21, () => get(stamps), (s) => s.id, ($$anchor4, s) => {
            var div_4 = root_3();
            var div_5 = child(div_4);
            var img = only_child(div_5);
            var div_6 = sibling(div_5, 2);
            var b_1 = child(div_6);
            var text_2 = only_child(b_1, true);
            var span_3 = sibling(b_1, 2);
            var text_3 = only_child(span_3);
            var node_3 = sibling(div_6, 2);
            {
              var consequent = ($$anchor5) => {
                var div_7 = root_1();
                var button = child(div_7);
                var button_1 = sibling(button, 2);
                var label = sibling(button_1, 2);
                var input_2 = sibling(label, 2);
                var button_2 = sibling(input_2, 2);
                template_effect(() => {
                  set_attribute(label, "for", `img${get(s).id}`);
                  set_attribute(input_2, "id", `img${get(s).id}`);
                });
                delegated("click", button, () => askRenameStamp(get(s)));
                delegated("click", button_1, () => crop(get(s)));
                delegated("change", input_2, (e) => changeImage(get(s), e));
                delegated("click", button_2, () => delStamp(get(s)));
                append($$anchor5, div_7);
              };
              var d_1 = user_derived(() => canManage(get(s)));
              var alternate = ($$anchor5) => {
                var div_8 = root_2();
                append($$anchor5, div_8);
              };
              if_block(node_3, ($$render) => {
                if (get(d_1)) $$render(consequent);
                else $$render(alternate, -1);
              });
            }
            template_effect(
              ($0, $1) => {
                set_attribute(img, "src", $0);
                set_attribute(img, "alt", get(s).name);
                set_attribute(b_1, "title", get(s).name);
                set_text(text_2, get(s).name);
                set_text(text_3, `${get(isAdmin) ? `上传人：${get(s).owner_name || get(s).owner_username || "—"} · ` : ""}${$1 ?? ""}`);
              },
              [
                () => ctx().fileUrl(get(s).file_id),
                () => String(get(s).created_at || "").slice(0, 10)
              ]
            );
            delegated("click", div_5, () => previewStamp(get(s)));
            append($$anchor4, div_4);
          });
          append($$anchor3, div_3);
        };
        var alternate_1 = ($$anchor3) => {
          var div_9 = root_5();
          append($$anchor3, div_9);
        };
        if_block(node_2, ($$render) => {
          if (get(stamps).length) $$render(consequent_1);
          else $$render(alternate_1, -1);
        });
      }
      append($$anchor2, div_2);
    };
    if_block(node_1, ($$render) => {
      if (get(libOpen)) $$render(consequent_2);
    });
  }
  var div_10 = sibling(div, 2);
  var div_11 = child(div_10);
  var b_2 = child(div_11);
  var text_4 = only_child(b_2);
  var div_12 = sibling(div_11, 2);
  var input_3 = sibling(child(div_12), 2);
  var table = sibling(div_12, 2);
  var thead = child(table);
  var tr = child(thead);
  var node_4 = sibling(child(tr), 2);
  {
    var consequent_3 = ($$anchor2) => {
      var th = root_7();
      append($$anchor2, th);
    };
    if_block(node_4, ($$render) => {
      if (get(isAdmin)) $$render(consequent_3);
    });
  }
  var tbody = sibling(thead);
  each(
    tbody,
    21,
    () => get(docs),
    (d) => d.id,
    ($$anchor2, d) => {
      var tr_1 = root_13();
      var td = child(tr_1);
      var b_3 = child(td);
      var text_5 = only_child(b_3, true);
      var div_13 = sibling(b_3);
      var text_6 = only_child(div_13);
      var td_1 = sibling(td);
      var text_7 = only_child(td_1);
      var node_5 = sibling(td_1);
      {
        var consequent_4 = ($$anchor3) => {
          var td_2 = root_8();
          var text_8 = only_child(td_2, true);
          template_effect(() => set_text(text_8, get(d).owner_name || get(d).owner_username || "—"));
          append($$anchor3, td_2);
        };
        if_block(node_5, ($$render) => {
          if (get(isAdmin)) $$render(consequent_4);
        });
      }
      var td_3 = sibling(node_5);
      var node_6 = child(td_3);
      {
        var consequent_5 = ($$anchor3) => {
          var fragment_2 = root_9();
          var div_14 = sibling(first_child(fragment_2), 2);
          var text_9 = only_child(div_14);
          template_effect(($0) => set_text(text_9, `${(get(d).stamp_name || "") ?? ""} · ${get(d).mode === "seam" ? "骑缝章" : "单章"} · ${$0 ?? ""}`), [
            () => String(get(d).stamped_at || "").slice(0, 16).replace("T", " ")
          ]);
          append($$anchor3, fragment_2);
        };
        var alternate_2 = ($$anchor3) => {
          var span_4 = root_10();
          append($$anchor3, span_4);
        };
        if_block(node_6, ($$render) => {
          if (get(d).result_file_id) $$render(consequent_5);
          else $$render(alternate_2, -1);
        });
      }
      var td_4 = sibling(td_3);
      var a = child(td_4);
      var node_7 = sibling(a, 2);
      {
        var consequent_6 = ($$anchor3) => {
          var fragment_3 = root_11();
          var a_1 = first_child(fragment_3);
          var a_2 = sibling(a_1, 2);
          var a_3 = sibling(a_2, 2);
          var a_4 = sibling(a_3, 2);
          var a_5 = sibling(a_4, 2);
          template_effect(($0) => set_attribute(a_4, "href", $0), [
            () => `/api/stampdocs/${get(d).id}/download?token=${encodeURIComponent(ctx().state.token || "")}`
          ]);
          delegated("click", a_1, (e) => {
            e.preventDefault();
            stampDoc(get(d), "single");
          });
          delegated("click", a_2, (e) => {
            e.preventDefault();
            stampDoc(get(d), "seam");
          });
          delegated("click", a_3, (e) => {
            e.preventDefault();
            askRenameDoc(get(d));
          });
          delegated("click", a_5, (e) => {
            e.preventDefault();
            delDoc(get(d));
          });
          append($$anchor3, fragment_3);
        };
        var d_2 = user_derived(() => canUseDoc(get(d)));
        var alternate_3 = ($$anchor3) => {
          var a_6 = root_12();
          template_effect(($0) => set_attribute(a_6, "href", $0), [
            () => `/api/stampdocs/${get(d).id}/download?token=${encodeURIComponent(ctx().state.token || "")}`
          ]);
          append($$anchor3, a_6);
        };
        if_block(node_7, ($$render) => {
          if (get(d_2)) $$render(consequent_6);
          else $$render(alternate_3, -1);
        });
      }
      template_effect(
        ($0) => {
          set_text(text_5, get(d).title);
          set_text(text_6, `${get(d).file_name ?? ""} · ${$0 ?? ""}`);
          set_text(text_7, `${(get(d).pages || "—") ?? ""} 页`);
        },
        [() => sizeText(get(d).file_size)]
      );
      delegated("click", a, (e) => {
        e.preventDefault();
        previewDoc(get(d));
      });
      append($$anchor2, tr_1);
    },
    ($$anchor2) => {
      var fragment_4 = comment();
      var node_8 = first_child(fragment_4);
      {
        var consequent_7 = ($$anchor3) => {
          var tr_2 = root_14();
          var td_5 = only_child(tr_2);
          template_effect(() => set_attribute(td_5, "colspan", get(isAdmin) ? 5 : 4));
          append($$anchor3, tr_2);
        };
        if_block(node_8, ($$render) => {
          if (!get(loading)) $$render(consequent_7);
        });
      }
      append($$anchor2, fragment_4);
    }
  );
  var node_9 = sibling(div_10, 2);
  {
    var consequent_8 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_6 = root_15();
          var button_3 = first_child(fragment_6);
          var button_4 = sibling(button_3, 2);
          delegated("click", button_3, () => {
            set(renameStamp, null);
          });
          delegated("click", button_4, doRenameStamp);
          append($$anchor3, fragment_6);
        };
        Modal($$anchor2, {
          title: "重命名电子章",
          onclose: () => {
            set(renameStamp, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_15 = root_16();
            var input_4 = sibling(child(div_15));
            bind_value(input_4, () => get(renameName), ($$value) => set(renameName, $$value));
            append($$anchor3, div_15);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_9, ($$render) => {
      if (get(renameStamp)) $$render(consequent_8);
    });
  }
  var node_10 = sibling(node_9, 2);
  {
    var consequent_9 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_8 = root_15();
          var button_5 = first_child(fragment_8);
          var button_6 = sibling(button_5, 2);
          delegated("click", button_5, () => {
            set(renameDoc, null);
          });
          delegated("click", button_6, doRenameDoc);
          append($$anchor3, fragment_8);
        };
        Modal($$anchor2, {
          title: "重命名",
          onclose: () => {
            set(renameDoc, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_16 = root_17();
            var input_5 = sibling(child(div_16));
            bind_value(input_5, () => get(renameDocTitle), ($$value) => set(renameDocTitle, $$value));
            append($$anchor3, div_16);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_10, ($$render) => {
      if (get(renameDoc)) $$render(consequent_9);
    });
  }
  template_effect(() => {
    styles = set_style(span, "", styles, { transform: get(libOpen) ? "" : "rotate(-90deg)" });
    set_text(text, get(stamps).length);
    set_text(text_1, get(libOpen) ? "收起" : "展开");
    set_text(text_4, `合同盖章（${get(docs).length ?? ""}）`);
  });
  delegated("click", div_1, toggleLib);
  delegated("change", input_3, onUploadPdfs);
  append($$anchor, fragment);
  pop();
}
delegate(["change", "click"]);
export {
  Stamps as default
};
