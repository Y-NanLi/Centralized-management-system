/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, b as set, f as from_html, c as comment, t as text } from "./disclose-version.js";
import { u as untrack, g as get, a as user_effect, f as first_child, i as delegated, j as event, p as pop, b as push, e as child, c as user_derived, s as sibling, t as template_effect, h as set_text, o as only_child, d as delegate, k as to_array } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { b as bind_value } from "./input.js";
import { i as init_select, s as select_option } from "./select.js";
import { b as bind_this } from "./this.js";
import { P as PageHead } from "./PageHead.js";
var root = from_html(`<div class="tiny">正在查看成员文件，上传请切回“全部成员”</div>`);
var root_1 = from_html(`<button class="btn primary">+ 上传文件</button>`);
var root_2 = from_html(`<a> </a>`);
var root_3 = from_html(`<option> </option>`);
var root_4 = from_html(`<select class="input" style="width:150px"><option>全部成员</option><!></select>`);
var root_5 = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_6 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载文件…</div></div>`);
var root_7 = from_html(`<img loading="lazy" alt=""/>`);
var root_8 = from_html(`<span class="ft"> </span>`);
var root_9 = from_html(`<button class="btn sm">导入到章库</button>`);
var root_10 = from_html(`<button class="btn sm danger">删除</button>`);
var root_11 = from_html(`<div class="file-card"><div class="thumb" role="button" tabindex="0" title="点击预览"><!></div> <div class="info"><b> </b> <span> <!> <!></span></div> <div class="acts"><button class="btn sm">预览</button> <a class="btn sm">下载</a> <!> <!></div></div>`);
var root_12 = from_html(`<div class="file-grid"></div>`);
var root_13 = from_html(`<div class="card"><div class="empty"><b>没有文件</b>点右上角上传，或到单据详情里添加附件</div></div>`);
var root_14 = from_html(`<!> <input type="file" multiple="" hidden=""/> <div class="card"><div class="toolbar"><!> <div class="spacer"></div> <!> <form style="display:flex;gap:8px"><div class="search"><input class="input" placeholder="文件名"/></div> <button class="btn">搜索</button></form></div></div> <div style="margin-top:14px"><!></div>`, 1);
function Files($$anchor, $$props) {
  push($$props, true);
  const me = user_derived(() => $$props.ctx.state.user);
  const isAdmin = user_derived(() => get(me)?.role === "admin");
  const isGuest = user_derived(() => get(me)?.role === "guest");
  const cat = untrack(() => $$props.params.get("cat") || "");
  const kw0 = untrack(() => $$props.params.get("q") || "");
  const owner = untrack(() => $$props.ctx.state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  const showOwner = get(isAdmin) && !owner;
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
  var fragment = root_14();
  var node = first_child(fragment);
  {
    const actions = ($$anchor2) => {
      var fragment_1 = comment();
      var node_1 = first_child(fragment_1);
      {
        var consequent = ($$anchor3) => {
          var div = root();
          append($$anchor3, div);
        };
        var alternate = ($$anchor3) => {
          var button = root_1();
          template_effect(() => button.disabled = get(busy));
          delegated("click", button, pickFile);
          append($$anchor3, button);
        };
        if_block(node_1, ($$render) => {
          if (owner) $$render(consequent);
          else $$render(alternate, -1);
        });
      }
      append($$anchor2, fragment_1);
    };
    let $0 = user_derived(() => owner ? "成员文件库" : "文件库");
    let $1 = user_derived(() => owner ? "合同扫描件、发票、送货回单等；管理员查看指定成员的文件" : "合同扫描件、发票、送货回单等；每个账号只看自己的文件，公司 Logo 共用；电子章请到「文件盖章」页管理");
    let $2 = user_derived(() => !!owner);
    PageHead(node, {
      get title() {
        return get($0);
      },
      get desc() {
        return get($1);
      },
      get raw() {
        return get($2);
      },
      actions,
      $$slots: { actions: true }
    });
  }
  var input_1 = sibling(node, 2);
  bind_this(input_1, ($$value) => set(fileInput, $$value), () => get(fileInput));
  var div_1 = sibling(input_1, 2);
  var div_2 = child(div_1);
  var node_2 = child(div_2);
  each(node_2, 17, () => CATS, ([k, l]) => k, ($$anchor2, $$item) => {
    var $$array = user_derived(() => to_array(get($$item), 2));
    let k = () => get($$array)[0];
    let l = () => get($$array)[1];
    var a = root_2();
    var text2 = only_child(a, true);
    template_effect(
      ($0) => {
        set_class(a, 1, `btn sm ${k() === cat ? "primary" : ""}`);
        set_attribute(a, "href", $0);
        set_text(text2, l());
      },
      [() => catHref(k())]
    );
    append($$anchor2, a);
  });
  var node_3 = sibling(node_2, 4);
  {
    var consequent_1 = ($$anchor2) => {
      var select = root_4();
      var option = child(select);
      option.value = option.__value = "";
      var node_4 = sibling(option);
      each(node_4, 17, () => $$props.ctx.state.owners, (o) => o.id, ($$anchor3, o) => {
        var option_1 = root_3();
        var text_1 = only_child(option_1);
        var option_1_value = {};
        template_effect(
          ($0) => {
            set_text(text_1, `${get(o).display_name ?? ""}${get(o).role === "guest" ? "（游客）" : ""}`);
            if (option_1_value !== (option_1_value = $0)) {
              option_1.value = (option_1.__value = option_1_value) ?? "";
            }
          },
          [() => String(get(o).id)]
        );
        append($$anchor3, option_1);
      });
      var select_value;
      init_select(select);
      template_effect(() => {
        if (select_value !== (select_value = owner)) {
          select.value = (select.__value = select_value) ?? "", select_option(select, select_value);
        }
      });
      delegated("change", select, onOwnerChange);
      append($$anchor2, select);
    };
    if_block(node_3, ($$render) => {
      if (get(isAdmin)) $$render(consequent_1);
    });
  }
  var form = sibling(node_3, 2);
  var div_3 = child(form);
  var input_2 = child(div_3);
  var div_4 = sibling(div_1, 2);
  var node_5 = child(div_4);
  {
    var consequent_2 = ($$anchor2) => {
      var div_5 = root_5();
      var div_6 = child(div_5);
      var text_2 = sibling(child(div_6), 1, true);
      template_effect(() => set_text(text_2, get(error)));
      append($$anchor2, div_5);
    };
    var consequent_3 = ($$anchor2) => {
      var div_7 = root_6();
      append($$anchor2, div_7);
    };
    var consequent_9 = ($$anchor2) => {
      var div_8 = root_12();
      each(div_8, 21, () => get(list), (f) => f.id, ($$anchor3, f) => {
        var div_9 = root_11();
        var div_10 = child(div_9);
        var node_6 = child(div_10);
        {
          var consequent_4 = ($$anchor4) => {
            var img = root_7();
            template_effect(($0) => set_attribute(img, "src", $0), [() => $$props.ctx.fileUrl(get(f).id)]);
            append($$anchor4, img);
          };
          var d = user_derived(() => isImg(get(f)));
          var alternate_1 = ($$anchor4) => {
            var span = root_8();
            var text_3 = only_child(span, true);
            template_effect(($0) => set_text(text_3, $0), [() => extLabel(get(f).name)]);
            append($$anchor4, span);
          };
          if_block(node_6, ($$render) => {
            if (get(d)) $$render(consequent_4);
            else $$render(alternate_1, -1);
          });
        }
        var div_11 = sibling(div_10, 2);
        var b = child(div_11);
        var text_4 = only_child(b, true);
        var span_1 = sibling(b, 2);
        var text_5 = child(span_1);
        var node_7 = sibling(text_5);
        {
          var consequent_5 = ($$anchor4) => {
            var text_6 = text();
            template_effect(() => set_text(text_6, `· 关联 ${get(f).doc_count ?? ""}`));
            append($$anchor4, text_6);
          };
          if_block(node_7, ($$render) => {
            if (get(f).doc_count) $$render(consequent_5);
          });
        }
        var node_8 = sibling(node_7, 2);
        {
          var consequent_6 = ($$anchor4) => {
            var text_7 = text();
            template_effect(() => set_text(text_7, `· ${(get(f).owner_name || get(f).owner_username || "—") ?? ""}`));
            append($$anchor4, text_7);
          };
          if_block(node_8, ($$render) => {
            if (showOwner) $$render(consequent_6);
          });
        }
        var div_12 = sibling(div_11, 2);
        var button_1 = child(div_12);
        var a_1 = sibling(button_1, 2);
        var node_9 = sibling(a_1, 2);
        {
          var consequent_7 = ($$anchor4) => {
            var button_2 = root_9();
            delegated("click", button_2, () => toStamp(get(f)));
            append($$anchor4, button_2);
          };
          var d_1 = user_derived(() => isImg(get(f)) && mine(get(f)));
          if_block(node_9, ($$render) => {
            if (get(d_1)) $$render(consequent_7);
          });
        }
        var node_10 = sibling(node_9, 2);
        {
          var consequent_8 = ($$anchor4) => {
            var button_3 = root_10();
            delegated("click", button_3, () => del(get(f)));
            append($$anchor4, button_3);
          };
          var d_2 = user_derived(() => mine(get(f)));
          if_block(node_10, ($$render) => {
            if (get(d_2)) $$render(consequent_8);
          });
        }
        template_effect(
          ($0, $1, $2) => {
            set_attribute(b, "title", get(f).name);
            set_text(text_4, get(f).name);
            set_text(text_5, `${$0 ?? ""} KB · ${$1 ?? ""} `);
            set_attribute(a_1, "href", $2);
          },
          [
            () => (get(f).size / 1024).toFixed(0),
            () => String(get(f).created_at).slice(0, 10),
            () => `/api/files/${get(f).id}/download?token=${encodeURIComponent($$props.ctx.state.token || "")}`
          ]
        );
        delegated("click", div_10, () => $$props.ctx.previewFile(get(f)));
        delegated("click", button_1, () => $$props.ctx.previewFile(get(f)));
        append($$anchor3, div_9);
      });
      append($$anchor2, div_8);
    };
    var alternate_2 = ($$anchor2) => {
      var div_13 = root_13();
      append($$anchor2, div_13);
    };
    if_block(node_5, ($$render) => {
      if (get(error)) $$render(consequent_2);
      else if (get(loading) && !get(list).length) $$render(consequent_3, 1);
      else if (get(list).length) $$render(consequent_9, 2);
      else $$render(alternate_2, -1);
    });
  }
  delegated("change", input_1, onUpload);
  event("submit", form, search);
  bind_value(input_2, () => get(kw), ($$value) => set(kw, $$value));
  append($$anchor, fragment);
  pop();
}
delegate(["click", "change"]);
export {
  Files as default
};
