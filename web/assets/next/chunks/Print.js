/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { i as if_block, a as set, s as state, B as Button } from "./button.js";
import { o as onMount } from "./index-client.js";
import { l as comment, i as first_child, b as append, p as pop, c as push, g as get, e as child, r as reset, n as next, k as text, s as sibling, o as only_child, t as template_effect, j as set_text, f as from_html } from "./mount.js";
import { h as html } from "./html.js";
import { C as Card } from "./card.js";
import { E as Empty } from "./empty.js";
var root = from_html(`<div class="ui-v2"><!></div>`);
var root_1 = from_html(`<div class="print-wrap"><div class="print-bar no-print ui-v2"><!> <!> <div class="spacer"></div> <span class="text-[11.5px] text-muted-foreground">纸张 A4 · 纵向 · 缩放 100% · 页边距「无」· 关闭页眉页脚 · 默认文件名 <b class="text-foreground"> </b></span></div> <!></div>`);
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
      var node_1 = child(div);
      Card(node_1, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, {
            title: "打印页读取失败",
            get desc() {
              return get(err);
            },
            icon: true
          });
        },
        $$slots: { default: true }
      });
      reset(div);
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_1 = root();
      var node_2 = child(div_1);
      Card(node_2, {
        children: ($$anchor3, $$slotProps) => {
          Empty($$anchor3, { title: "正在准备打印视图…" });
        },
        $$slots: { default: true }
      });
      reset(div_1);
      append($$anchor2, div_1);
    };
    var alternate = ($$anchor2) => {
      var div_2 = root_1();
      var div_3 = child(div_2);
      var node_3 = child(div_3);
      Button(node_3, {
        onclick: printNow,
        children: ($$anchor3, $$slotProps) => {
          next();
          var text$1 = text("打印 / 另存为 PDF");
          append($$anchor3, text$1);
        },
        $$slots: { default: true }
      });
      var node_4 = sibling(node_3, 2);
      Button(node_4, {
        variant: "outline",
        onclick: back,
        children: ($$anchor3, $$slotProps) => {
          next();
          var text_1 = text("返回");
          append($$anchor3, text_1);
        },
        $$slots: { default: true }
      });
      var span = sibling(node_4, 4);
      var b = sibling(child(span));
      var text_2 = only_child(b, true);
      reset(span);
      reset(div_3);
      var node_5 = sibling(div_3, 2);
      html(node_5, () => get(sheet));
      reset(div_2);
      template_effect(() => set_text(text_2, get(fname)));
      append($$anchor2, div_2);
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
export {
  Print as default
};
