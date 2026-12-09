/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, i as if_block, c as clsx, d as cn, e as set_class, n as snippet } from "./button.js";
import { t as template_effect, b as append, p as pop, c as push, j as set_text, f as from_html, o as only_child, e as child, s as sibling, r as reset } from "./mount.js";
var root = from_html(`<p class="mt-1 text-[12.5px] leading-relaxed text-muted-foreground"> </p>`);
var root_1 = from_html(`<div class="flex flex-wrap items-center gap-2"><!></div>`);
var root_2 = from_html(`<div><div class="min-w-0"><h2 class="text-[21px] font-semibold leading-tight tracking-tight text-foreground"> </h2> <!></div> <!></div>`);
function Page_head($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), title = prop($$props, "title", 3, ""), desc = prop($$props, "desc", 3, "");
  var div = root_2();
  var div_1 = child(div);
  var h2 = child(div_1);
  var text = only_child(h2, true);
  var node = sibling(h2, 2);
  {
    var consequent = ($$anchor2) => {
      var p = root();
      var text_1 = only_child(p, true);
      template_effect(() => set_text(text_1, desc()));
      append($$anchor2, p);
    };
    if_block(node, ($$render) => {
      if (desc()) $$render(consequent);
    });
  }
  reset(div_1);
  var node_1 = sibling(div_1, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_1();
      var node_2 = child(div_2);
      snippet(node_2, () => $$props.children);
      reset(div_2);
      append($$anchor2, div_2);
    };
    if_block(node_1, ($$render) => {
      if ($$props.children) $$render(consequent_1);
    });
  }
  reset(div);
  template_effect(
    ($0) => {
      set_class(div, 1, $0);
      set_text(text, title());
    },
    [
      () => clsx(cn("mb-4 flex flex-wrap items-start justify-between gap-3", className()))
    ]
  );
  append($$anchor, div);
  pop();
}
export {
  Page_head as P
};
