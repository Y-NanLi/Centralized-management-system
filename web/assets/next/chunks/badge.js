/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, j as attribute_effect, d as cn, i as if_block, n as snippet, r as rest_props } from "./button.js";
import { c as push, e as child, s as sibling, y as noop, r as reset, b as append, p as pop, f as from_html } from "./mount.js";
const badgeVariants = {
  default: "border-transparent bg-primary/10 text-primary",
  secondary: "border-transparent bg-secondary text-secondary-foreground",
  outline: "border-border text-muted-foreground",
  success: "border-transparent bg-success/12 text-success",
  warning: "border-transparent bg-warning/14 text-warning",
  danger: "border-transparent bg-destructive/10 text-destructive",
  info: "border-transparent bg-[#2f6fd0]/10 text-[#2f6fd0]"
};
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "variant",
  "dot",
  "children"
]);
var root = from_html(`<span class="size-1.5 rounded-full bg-current opacity-80"></span>`);
var root_1 = from_html(`<span><!> <!></span>`);
function Badge($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), variant = prop($$props, "variant", 3, "default"), dot = prop($$props, "dot", 3, false), rest = rest_props($$props, rest_excludes);
  var span = root_1();
  attribute_effect(span, ($0) => ({ class: $0, ...rest }), [
    () => cn("inline-flex items-center gap-1 whitespace-nowrap rounded-[6px] border px-2 py-0.5 text-[11.5px] font-medium leading-5 transition-colors", badgeVariants[variant()], className())
  ]);
  var node = child(span);
  {
    var consequent = ($$anchor2) => {
      var span_1 = root();
      append($$anchor2, span_1);
    };
    if_block(node, ($$render) => {
      if (dot()) $$render(consequent);
    });
  }
  var node_1 = sibling(node, 2);
  snippet(node_1, () => $$props.children ?? noop);
  reset(span);
  append($$anchor, span);
  pop();
}
export {
  Badge as B
};
