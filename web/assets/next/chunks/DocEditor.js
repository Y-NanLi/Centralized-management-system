/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { a as user_effect, y as comment, l as first_child, i as if_block, b as append, c as pop, d as push, e as set, g as get, s as state, j as child, C as Card, m as sibling, o as only_child, B as Button, v as next, w as text, r as reset, t as template_effect, q as set_text, E as set_class, f as from_html, G as set_attribute, J as event, an as replay_events } from "./mount.js";
import { o as onMount } from "./index-client.js";
var root = from_html(`<div class="flex items-start gap-3"><div class="grid size-9 shrink-0 place-items-center rounded-full bg-destructive/10 text-destructive"><svg class="size-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16.5v.01"></path></svg></div> <div class="min-w-0 flex-1"><div class="text-[13.5px] font-semibold text-foreground">编辑器打不开</div> <p class="mt-1 text-[12px] leading-relaxed text-muted-foreground"> </p> <div class="mt-3 flex flex-wrap gap-2"><!> <!></div></div></div>`);
var root_1 = from_html(`<div class="ui-v2"><!></div>`);
var root_2 = from_html(`<iframe class="tpl-frame" allow="clipboard-write; clipboard-read"></iframe>`);
var root_3 = from_html(`<div class="ui-v2 w-full max-w-[460px] rounded-xl border border-border bg-card px-5 py-4 text-center shadow-[0_18px_50px_-24px_rgba(15,23,42,.35)]"><div class="text-[13.5px] font-semibold text-foreground">生成器 12 秒还没打开</div> <p class="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">多半是浏览器还在用旧页面缓存。按 <b class="text-foreground">Ctrl + F5</b> 强制刷新一次通常就好；还不行就返回单据列表再来。</p> <div class="mt-3 flex justify-center gap-2"><!> <!></div></div>`);
var root_4 = from_html(`<span class="tpl-spin"></span><span> </span>`, 1);
var root_5 = from_html(`<div> </div>`);
var root_6 = from_html(`<div class="tpl-overlay"><!> <div><!></div> <!></div>`);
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
        /* 客户档案跟行字段一起带给生成器：payload.cust 被写坏时靠它兜回详情页看到的客户 */
        customer_name: d.customer_name || "",
        customer_short: d.customer_short || "",
        customer_contact: d.customer_contact || "",
        customer_phone: d.customer_phone || "",
        customer_fax: d.customer_fax || "",
        customer_addr: d.customer_addr || "",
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
      var div = root_1();
      var node_1 = child(div);
      Card(node_1, {
        children: ($$anchor3, $$slotProps) => {
          var div_1 = root();
          var div_2 = sibling(child(div_1), 2);
          var p_1 = sibling(child(div_2), 2);
          var text$1 = only_child(p_1, true);
          var div_3 = sibling(p_1, 2);
          var node_2 = child(div_3);
          Button(node_2, {
            size: "sm",
            onclick: () => location.reload(),
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_1 = text("重新加载");
              append($$anchor4, text_1);
            },
            $$slots: { default: true }
          });
          var node_3 = sibling(node_2, 2);
          Button(node_3, {
            variant: "outline",
            size: "sm",
            onclick: () => $$props.ctx.nav("#/docs"),
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_2 = text("返回单据列表");
              append($$anchor4, text_2);
            },
            $$slots: { default: true }
          });
          reset(div_3);
          reset(div_2);
          reset(div_1);
          template_effect(() => set_text(text$1, get(failed)));
          append($$anchor3, div_1);
        },
        $$slots: { default: true }
      });
      reset(div);
      append($$anchor2, div);
    };
    var alternate_1 = ($$anchor2) => {
      var div_4 = root_6();
      var node_4 = child(div_4);
      {
        var consequent_1 = ($$anchor3) => {
          var iframe = root_2();
          template_effect(() => {
            set_attribute(iframe, "title", `${get(label)}生成器`);
            set_attribute(iframe, "src", get(frameSrc));
          });
          event("load", iframe, onFrameLoad);
          replay_events(iframe);
          append($$anchor3, iframe);
        };
        if_block(node_4, ($$render) => {
          if (get(frameSrc)) $$render(consequent_1);
        });
      }
      var div_5 = sibling(node_4, 2);
      let classes;
      var node_5 = child(div_5);
      {
        var consequent_2 = ($$anchor3) => {
          var div_6 = root_3();
          var div_7 = sibling(child(div_6), 4);
          var node_6 = child(div_7);
          Button(node_6, {
            size: "sm",
            onclick: () => location.reload(),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_3 = text("强制重试");
              append($$anchor4, text_3);
            },
            $$slots: { default: true }
          });
          var node_7 = sibling(node_6, 2);
          Button(node_7, {
            variant: "outline",
            size: "sm",
            onclick: () => $$props.ctx.nav("#/docs"),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_4 = text("返回单据列表");
              append($$anchor4, text_4);
            },
            $$slots: { default: true }
          });
          reset(div_7);
          reset(div_6);
          append($$anchor3, div_6);
        };
        var alternate = ($$anchor3) => {
          var fragment_1 = root_4();
          var span = sibling(first_child(fragment_1));
          var text_5 = only_child(span);
          template_effect(() => set_text(text_5, `正在打开${get(label) ?? ""}生成器…`));
          append($$anchor3, fragment_1);
        };
        if_block(node_5, ($$render) => {
          if (get(stalled)) $$render(consequent_2);
          else $$render(alternate, -1);
        });
      }
      reset(div_5);
      var node_8 = sibling(div_5, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_8 = root_5();
          let classes_1;
          var text_6 = only_child(div_8, true);
          template_effect(() => {
            classes_1 = set_class(div_8, 1, "draft-badge", null, classes_1, {
              restored: get(badgeCls) === "restored",
              saved: get(badgeCls) === "saved"
            });
            set_text(text_6, get(badge));
          });
          append($$anchor3, div_8);
        };
        if_block(node_8, ($$render) => {
          if (get(badge)) $$render(consequent_3);
        });
      }
      reset(div_4);
      template_effect(() => classes = set_class(div_5, 1, "tpl-loading", null, classes, { hide: !get(loading) && !get(stalled) }));
      append($$anchor2, div_4);
    };
    if_block(node, ($$render) => {
      if (get(failed)) $$render(consequent);
      else $$render(alternate_1, -1);
    });
  }
  append($$anchor, fragment);
  pop();
}
export {
  DocEditor as default
};
