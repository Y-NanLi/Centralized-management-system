/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { c as comment, i as if_block, a as append, b as set, s as state, f as from_html } from "./disclose-version.js";
import { o as onMount } from "./index-client.js";
import { f as first_child, p as pop, b as push, g as get, d as delegate, t as template_effect, h as set_text, s as sibling, e as child, i as delegated, o as only_child } from "./mount.js";
import { h as html } from "./html.js";
var root = from_html(`<div class="card"><div class="tiny" style="color:#c0392b"> </div></div>`);
var root_1 = from_html(`<div class="card"><div class="tiny">正在准备打印视图…</div></div>`);
var root_2 = from_html(`<div class="print-wrap"><div class="print-bar no-print"><button class="btn primary">打印 / 另存为 PDF</button> <button class="btn">返回</button> <div class="spacer"></div> <span class="tiny">纸张 A4 · 纵向 · 缩放 100% · 页边距「无」· 关闭页眉页脚 · 默认文件名 <b> </b></span></div> <!></div>`);
function Print($$anchor, $$props) {
  push($$props, true);
  let sheet = state("");
  let fname = state("");
  let title = state("打印");
  let err = state("");
  let doc = null;
  let coreCache = null;
  let printCache = null;
  async function legacyCore() {
    if (!coreCache) coreCache = await import(
      /* @vite-ignore */
      "/assets/js/core.js"
    );
    return coreCache;
  }
  async function legacyPrint() {
    if (!printCache) printCache = await import(
      /* @vite-ignore */
      "/assets/js/print.js"
    );
    return printCache;
  }
  async function printNow() {
    const core = await legacyCore();
    core.withDocFileTitle(get(fname), () => window.print());
  }
  function back() {
    if (doc && doc.id) $$props.ctx.nav("#/doc?id=" + doc.id);
    else $$props.ctx.nav("#/docs");
  }
  onMount(async () => {
    const id = $$props.params?.get("id") || "";
    if (!id) {
      set(err, "缺少单据编号");
      $$props.onReady?.();
      return;
    }
    try {
      const d = await $$props.ctx.api("/documents/" + id);
      doc = d;
      const co = ($$props.ctx.state.companies || []).find((c) => c.id === d.company_id) || ($$props.ctx.state.companies || [])[0];
      const mod = await legacyPrint();
      set(sheet, mod.sheetHtml(d, co), true);
      const custName = d.payload && d.payload.cust && d.payload.cust.name || d.customer_name || "";
      const core = await legacyCore();
      set(fname, core.docFileName(d.type, custName, d.doc_no), true);
      set(title, (core.typeLabel ? core.typeLabel(d.type) : "单据") + " / 打印");
      document.title = get(fname);
    } catch (e) {
      set(err, e.message || String(e), true);
    }
    $$props.onReady?.();
  });
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var div = root();
      var div_1 = child(div);
      var text = only_child(div_1);
      template_effect(() => set_text(text, `打印页读取失败：${get(err) ?? ""}`));
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_1();
      append($$anchor2, div_2);
    };
    var alternate = ($$anchor2) => {
      var div_3 = root_2();
      var div_4 = child(div_3);
      var button = child(div_4);
      var button_1 = sibling(button, 2);
      var span = sibling(button_1, 4);
      var b = sibling(child(span));
      var text_1 = only_child(b, true);
      var node_1 = sibling(div_4, 2);
      html(node_1, () => get(sheet));
      template_effect(() => set_text(text_1, get(fname)));
      delegated("click", button, printNow);
      delegated("click", button_1, back);
      append($$anchor2, div_3);
    };
    if_block(node, ($$render) => {
      if (get(err)) $$render(consequent);
      else if (!get(sheet)) $$render(consequent_1, 1);
      else $$render(alternate, -1);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Print as default
};
