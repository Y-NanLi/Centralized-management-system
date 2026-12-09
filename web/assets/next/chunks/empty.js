/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, j as attribute_effect, d as cn, i as if_block, n as snippet, r as rest_props } from "./button.js";
import { c as push, e as child, s as sibling, o as only_child, y as noop, r as reset, t as template_effect, j as set_text, b as append, p as pop, f as from_html, Z as from_svg } from "./mount.js";
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "title",
  "desc",
  "icon",
  "children"
]);
var root = from_svg(`<svg class="mb-1 size-7 text-muted-foreground/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"></rect><path d="M3 9h18M8 4v5"></path></svg>`);
var root_1 = from_html(`<div class="max-w-[46ch] text-[12px] leading-relaxed text-muted-foreground"> </div>`);
var root_2 = from_html(`<div><!> <div class="text-[13px] font-medium text-foreground/70"> </div> <!> <!></div>`);
function Empty($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), title = prop($$props, "title", 3, "还没有数据"), desc = prop($$props, "desc", 3, ""), icon = prop($$props, "icon", 3, false), rest = rest_props($$props, rest_excludes);
  var div = root_2();
  attribute_effect(div, ($0) => ({ class: $0, ...rest }), [
    () => cn("flex flex-col items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-muted/40 px-6 py-9 text-center", className())
  ]);
  var node = child(div);
  {
    var consequent = ($$anchor2) => {
      var svg = root();
      append($$anchor2, svg);
    };
    if_block(node, ($$render) => {
      if (icon()) $$render(consequent);
    });
  }
  var div_1 = sibling(node, 2);
  var text = only_child(div_1, true);
  var node_1 = sibling(div_1, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_1();
      var text_1 = only_child(div_2, true);
      template_effect(() => set_text(text_1, desc()));
      append($$anchor2, div_2);
    };
    if_block(node_1, ($$render) => {
      if (desc()) $$render(consequent_1);
    });
  }
  var node_2 = sibling(node_1, 2);
  snippet(node_2, () => $$props.children ?? noop);
  reset(div);
  template_effect(() => set_text(text, title()));
  append($$anchor, div);
  pop();
}
export {
  Empty as E
};
