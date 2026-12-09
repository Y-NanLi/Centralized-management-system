/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, j as attribute_effect, i as if_block, d as cn, r as rest_props, n as snippet } from "./button.js";
import { b as append, p as pop, c as push, f as from_html, e as child, r as reset, i as first_child, s as sibling, y as noop, l as comment, o as only_child, t as template_effect, j as set_text } from "./mount.js";
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "padded",
  "title",
  "desc",
  "children",
  "headerAction"
]);
var root = from_html(`<div class="text-[13.5px] font-semibold text-foreground"> </div>`);
var root_1 = from_html(`<div class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground"> </div>`);
var root_2 = from_html(`<div class="flex items-start gap-3 border-b border-border px-[18px] py-3.5"><div class="min-w-0 flex-1"><!> <!></div> <!></div> <div class="p-[18px]"><!></div>`, 1);
var root_3 = from_html(`<div><!></div>`);
function Card($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), padded = prop($$props, "padded", 3, true), title = prop($$props, "title", 3, ""), desc = prop($$props, "desc", 3, ""), rest = rest_props($$props, rest_excludes);
  var div = root_3();
  attribute_effect(div, ($0) => ({ class: $0, ...rest }), [
    () => cn("rounded-lg border border-white/70 bg-white/62 backdrop-blur-xl shadow-[0_12px_34px_-20px_rgba(15,23,42,.3),0_1px_2px_rgba(16,24,40,.04)]", padded() && !title() && !desc() && "p-[18px]", className())
  ]);
  var node = child(div);
  {
    var consequent_2 = ($$anchor2) => {
      var fragment = root_2();
      var div_1 = first_child(fragment);
      var div_2 = child(div_1);
      var node_1 = child(div_2);
      {
        var consequent = ($$anchor3) => {
          var div_3 = root();
          var text = only_child(div_3, true);
          template_effect(() => set_text(text, title()));
          append($$anchor3, div_3);
        };
        if_block(node_1, ($$render) => {
          if (title()) $$render(consequent);
        });
      }
      var node_2 = sibling(node_1, 2);
      {
        var consequent_1 = ($$anchor3) => {
          var div_4 = root_1();
          var text_1 = only_child(div_4, true);
          template_effect(() => set_text(text_1, desc()));
          append($$anchor3, div_4);
        };
        if_block(node_2, ($$render) => {
          if (desc()) $$render(consequent_1);
        });
      }
      reset(div_2);
      var node_3 = sibling(div_2, 2);
      snippet(node_3, () => $$props.headerAction ?? noop);
      reset(div_1);
      var div_5 = sibling(div_1, 2);
      var node_4 = child(div_5);
      snippet(node_4, () => $$props.children ?? noop);
      reset(div_5);
      append($$anchor2, fragment);
    };
    var alternate = ($$anchor2) => {
      var fragment_1 = comment();
      var node_5 = first_child(fragment_1);
      snippet(node_5, () => $$props.children ?? noop);
      append($$anchor2, fragment_1);
    };
    if_block(node, ($$render) => {
      if (title() || desc() || $$props.headerAction) $$render(consequent_2);
      else $$render(alternate, -1);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
export {
  Card as C
};
