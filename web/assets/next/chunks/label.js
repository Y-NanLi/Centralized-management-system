/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, j as attribute_effect, d as cn, n as snippet, r as rest_props } from "./button.js";
import { c as push, b as append, p as pop, f as from_html, e as child, y as noop, r as reset } from "./mount.js";
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "for",
  "children"
]);
var root = from_html(`<label><!></label>`);
function Label($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), htmlFor = prop($$props, "for", 3, ""), rest = rest_props($$props, rest_excludes);
  var label = root();
  attribute_effect(label, ($0) => ({ for: htmlFor(), class: $0, ...rest }), [
    () => cn("text-[12.5px] font-medium text-foreground/80", className())
  ]);
  var node = child(label);
  snippet(node, () => $$props.children ?? noop);
  reset(label);
  append($$anchor, label);
  pop();
}
export {
  Label as L
};
