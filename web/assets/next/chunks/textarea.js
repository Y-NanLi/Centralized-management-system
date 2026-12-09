/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, j as attribute_effect, d as cn, r as rest_props } from "./button.js";
import { c as push, w as remove_textarea_child, b as append, p as pop, f as from_html } from "./mount.js";
import { b as bind_value } from "./input2.js";
var rest_excludes = /* @__PURE__ */ new Set(["$$slots", "$$events", "$$legacy", "value", "class", "rows"]);
var root = from_html(`<textarea></textarea>`);
function Textarea($$anchor, $$props) {
  push($$props, true);
  let value = prop($$props, "value", 15, ""), cls = prop($$props, "class", 3, ""), rows = prop($$props, "rows", 3, 4), rest = rest_props($$props, rest_excludes);
  var textarea = root();
  remove_textarea_child(textarea);
  attribute_effect(textarea, ($0) => ({ rows: rows(), class: $0, ...rest }), [
    () => cn("w-full resize-y rounded-lg border border-border bg-card px-2.5 py-2 text-[13px] leading-relaxed text-foreground shadow-[inset_0_1px_1px_rgba(15,23,42,.03)] outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-60", cls())
  ]);
  bind_value(textarea, value);
  append($$anchor, textarea);
  pop();
}
export {
  Textarea as T
};
