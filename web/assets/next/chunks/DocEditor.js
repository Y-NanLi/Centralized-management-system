/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { c as comment, i as if_block, a as append, b as set, s as state, f as from_html } from "./disclose-version.js";
import { o as onMount } from "./index-client.js";
import { a as user_effect, f as first_child, p as pop, b as push, g as get, d as delegate, s as sibling, t as template_effect, h as set_text, i as delegated, e as child, o as only_child, j as event } from "./mount.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
var root = from_html(`<div class="card"><div class="tiny" style="color:#c0392b"> </div> <div style="margin-top:10px;display:flex;gap:8px"><button class="btn sm">重新加载</button> <button class="btn sm">返回单据列表</button></div></div>`);
var root_1 = from_html(`<iframe class="tpl-frame" allow="clipboard-write; clipboard-read"></iframe>`);
var root_2 = from_html(`<div class="tiny" style="text-align:center;line-height:1.9;max-width:420px">生成器 12 秒还没打开，多半是浏览器还在用旧页面缓存。<br/> 按 <b>Ctrl + F5</b> 强制刷新一次通常就好；还不行就点下面『返回单据列表』再来。 <div style="margin-top:10px;display:flex;gap:8px;justify-content:center"><button class="btn sm">强制重试</button> <button class="btn sm">返回单据列表</button></div></div>`);
var root_3 = from_html(`<span class="tpl-spin"></span><span> </span>`, 1);
var root_4 = from_html(`<div> </div>`);
var root_5 = from_html(`<div class="tpl-overlay"><!> <div><!></div> <!></div>`);
function DocEditor($$anchor, $$props) {
  push($$props, true);
  let label = state("单据");
  let frameSrc = state("");
  let loading = state(true);
  let stalled = state(false);
  let badge = state("");
  let badgeCls = state("");
  let failed = state("");
  function withTimeout(p, ms, what) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => reject(new Error(`${what}超过 ${Math.round(ms / 1e3)} 秒没响应，多半是浏览器还在用旧缓存，按 Ctrl+F5 强制刷新一次`)), ms);
      p.then(
        (v) => {
          clearTimeout(t);
          resolve(v);
        },
        (e) => {
          clearTimeout(t);
          reject(e);
        }
      );
    });
  }
  let alive = true;
  let currentId = 0;
  let currentTitle = "";
  let tplCache = null;
  let editorCache = null;
  async function legacyTpl() {
    if (!tplCache) tplCache = await import(
      /* @vite-ignore */
      "/assets/js/template-editor.js"
    );
    return tplCache;
  }
  async function legacyEditor() {
    if (!editorCache) editorCache = await import(
      /* @vite-ignore */
      "/assets/js/editor.js"
    );
    return editorCache;
  }
  async function buildEd() {
    const m = await legacyEditor();
    const id = $$props.params?.get("id");
    if (id) {
      const d = await $$props.ctx.api("/documents/" + id);
      if (d.locked && $$props.params?.get("print") !== "1") {
        $$props.ctx.toast("该单据已生成下游单据，金额和明细已锁定；请在详情页修改状态或备注", true);
        $$props.ctx.nav("#/doc?id=" + d.id);
        return null;
      }
      const w = d.warehouse_status || "none";
      if (d.type === "delivery") {
        if (w === "pending") {
          $$props.ctx.toast($$props.ctx.state.user?.role === "warehouse" ? "请先在仓库打单页接收这张送货单" : "已提交仓库，接收前只能撤回，不能编辑", true);
          $$props.ctx.nav("#/doc?id=" + d.id);
          return null;
        }
        if ((w === "received" || w === "done") && $$props.ctx.state.user?.role !== "warehouse") {
          $$props.ctx.toast("仓库流程中的送货单只能由仓库账号编辑", true);
          $$props.ctx.nav("#/doc?id=" + d.id);
          return null;
        }
      }
      return {
        id: d.id,
        type: d.type,
        payload: d.payload,
        status: d.status,
        doc_date: d.doc_date,
        doc_no: d.doc_no,
        title: d.title,
        remark: d.remark,
        company_id: d.company_id,
        owner_name: d.owner_name,
        updated_at: d.updated_at,
        locked: !!d.locked
      };
    }
    const me = $$props.ctx.state.user || {};
    const type = me.role === "warehouse" ? "delivery" : $$props.params?.get("type") || "quote";
    const defCo = me.def_company ? ($$props.ctx.state.companies || []).find((c) => c.id === Number(me.def_company)) : null;
    const company = defCo || ($$props.ctx.state.companies || [])[0];
    if (!company) throw new Error("还没有公司主体，请先在基础资料里添加公司");
    const payload = m.blankPayload(type, company);
    const noPreview = await $$props.ctx.api(`/number/next?type=${type}&company_id=${company.id}`);
    payload.no = noPreview.doc_no;
    if (type === "delivery") {
      payload.maker = me.name || me.username || "";
      payload.agent = me.def_agent || "";
    }
    if (payload.cust) {
      if (type === "contract" && me.def_addr) payload.cust.addr = me.def_addr;
      if (me.phone) payload.cust.phone = me.phone;
      payload._def_addr = me.def_addr || "";
      payload._def_phone = me.phone || "";
    }
    return {
      id: 0,
      type,
      payload,
      status: "draft",
      doc_date: $$props.ctx.today(),
      doc_no: noPreview.doc_no,
      title: "",
      remark: "",
      company_id: company.id
    };
  }
  function onMessage(ev) {
    if (!alive) return;
    if (ev.origin !== location.origin) return;
    const d = ev.data || {};
    if (d.source !== "central-template") return;
    const tpl = tplCache;
    if (!tpl) return;
    const type = edType;
    if (d.docType && d.docType !== type) return;
    if (d.type === "ready") {
      set(loading, false);
      return;
    }
    if (d.type === "draft") {
      if (!tpl.autoSaveOn()) return;
      if (!edLocked) tpl.saveDraft(type, d.id || currentId, d.state, d.savedAt);
      if (d.savedAt) {
        set(badge, "本地草稿已暂存 " + new Date(d.savedAt).toLocaleTimeString("zh-CN", { hour12: false }));
        set(badgeCls, "");
      }
      return;
    }
    if (d.type === "saved") {
      const oldId = currentId;
      currentId = Number(d.id) || currentId;
      if (d.title) currentTitle = d.title;
      tpl.removeDraft(type, oldId);
      tpl.removeDraft(type, currentId);
      set(badge, "已保存到系统");
      set(badgeCls, "saved");
      try {
        const meta = JSON.parse(localStorage.getItem("__central_template_meta") || "{}") || {};
        meta.docId = currentId;
        if (currentTitle != null) meta.title = currentTitle;
        localStorage.setItem("__central_template_meta", JSON.stringify(meta));
      } catch {
      }
      if (currentId) history.replaceState(null, "", `#/doc?id=${currentId}`);
      return;
    }
    if (d.type === "close") {
      if (Number(d.id)) currentId = Number(d.id);
      alive = false;
      $$props.ctx.nav(currentId ? `#/doc?id=${currentId}&t=${Date.now()}` : "#/docs");
    }
  }
  let edType = "quote";
  let edLocked = false;
  function onFrameLoad() {
    setTimeout(
      () => {
        if (alive) set(loading, false);
      },
      900
    );
  }
  onMount(async () => {
    let tpl = null;
    let ed = null;
    try {
      tpl = await withTimeout(legacyTpl(), 8e3, "编辑器模块加载");
      ed = await withTimeout(buildEd(), 12e3, "单据数据准备");
    } catch (e) {
      set(failed, e?.message || String(e), true);
      $$props.ctx.toast(get(failed), true);
      set(loading, false);
      return;
    }
    if (!ed) {
      set(loading, false);
      return;
    }
    edType = ed.type;
    edLocked = !!ed.locked;
    currentId = Number(ed.id) || 0;
    currentTitle = ed.title || "";
    set(label, $$props.ctx.typeLabel(ed.type), true);
    const autoPrint = $$props.params?.get("print") === "1";
    let recovered = null;
    tpl.cleanupDrafts();
    if (ed.locked) tpl.removeDraft(ed.type, ed.id);
    const localDraft = ed.locked ? null : tpl.readDraft(ed.type, ed.id);
    if (localDraft) {
      if (ed.id && ed.updated_at && Number(localDraft.savedAt) <= Date.parse(ed.updated_at)) {
        tpl.removeDraft(ed.type, ed.id);
      } else {
        const action = await tpl.askRecoverDraft(ed, localDraft);
        if (action === "restore") recovered = localDraft.state;
        else if (action === "discard") tpl.removeDraft(ed.type, ed.id);
      }
    }
    try {
      await withTimeout(tpl.seedCompanies(), 8e3, "公司主体读取");
      tpl.seed(ed, autoPrint, recovered);
    } catch (e) {
      set(failed, e.message || String(e), true);
      $$props.ctx.toast(get(failed), true);
      set(loading, false);
      return;
    }
    set(badge, tpl.autoSaveOn() ? "本地草稿自动保存已开启" : "本地草稿自动保存已关闭", true);
    if (recovered) {
      set(badge, "已恢复本地草稿，保存后写入系统");
      set(badgeCls, "restored");
    }
    set(frameSrc, `/templates/${ed.type}.html?central=1&doc=${Number(ed.id) || 0}&company_id=${Number(ed.company_id) || 0}&_=${Date.now()}`);
    window.addEventListener("message", onMessage);
    setTimeout(
      () => {
        if (alive && get(loading)) set(stalled, true);
      },
      12e3
    );
    $$props.onReady?.();
  });
  user_effect(() => () => {
    alive = false;
    window.removeEventListener("message", onMessage);
  });
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var div = root();
      var div_1 = child(div);
      var text = only_child(div_1);
      var div_2 = sibling(div_1, 2);
      var button = child(div_2);
      var button_1 = sibling(button, 2);
      template_effect(() => set_text(text, `编辑器打不开：${get(failed) ?? ""}`));
      delegated("click", button, () => location.reload());
      delegated("click", button_1, () => $$props.ctx.nav("#/docs"));
      append($$anchor2, div);
    };
    var alternate_1 = ($$anchor2) => {
      var div_3 = root_5();
      var node_1 = child(div_3);
      {
        var consequent_1 = ($$anchor3) => {
          var iframe = root_1();
          template_effect(() => {
            set_attribute(iframe, "title", `${get(label)}生成器`);
            set_attribute(iframe, "src", get(frameSrc));
          });
          event("load", iframe, onFrameLoad);
          append($$anchor3, iframe);
        };
        if_block(node_1, ($$render) => {
          if (get(frameSrc)) $$render(consequent_1);
        });
      }
      var div_4 = sibling(node_1, 2);
      let classes;
      var node_2 = child(div_4);
      {
        var consequent_2 = ($$anchor3) => {
          var div_5 = root_2();
          var div_6 = sibling(child(div_5), 5);
          var button_2 = child(div_6);
          var button_3 = sibling(button_2, 2);
          delegated("click", button_2, () => location.reload());
          delegated("click", button_3, () => $$props.ctx.nav("#/docs"));
          append($$anchor3, div_5);
        };
        var alternate = ($$anchor3) => {
          var fragment_1 = root_3();
          var span = sibling(first_child(fragment_1));
          var text_1 = only_child(span);
          template_effect(() => set_text(text_1, `正在打开${get(label) ?? ""}生成器…`));
          append($$anchor3, fragment_1);
        };
        if_block(node_2, ($$render) => {
          if (get(stalled)) $$render(consequent_2);
          else $$render(alternate, -1);
        });
      }
      var node_3 = sibling(div_4, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_7 = root_4();
          let classes_1;
          var text_2 = only_child(div_7, true);
          template_effect(() => {
            classes_1 = set_class(div_7, 1, "draft-badge", null, classes_1, {
              restored: get(badgeCls) === "restored",
              saved: get(badgeCls) === "saved"
            });
            set_text(text_2, get(badge));
          });
          append($$anchor3, div_7);
        };
        if_block(node_3, ($$render) => {
          if (get(badge)) $$render(consequent_3);
        });
      }
      template_effect(() => classes = set_class(div_4, 1, "tpl-loading", null, classes, { hide: !get(loading) && !get(stalled) }));
      append($$anchor2, div_3);
    };
    if_block(node, ($$render) => {
      if (get(failed)) $$render(consequent);
      else $$render(alternate_1, -1);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  DocEditor as default
};
