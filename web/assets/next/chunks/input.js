/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, j as attribute_effect, d as cn, r as rest_props } from "./button.js";
import { c as push, b as append, p as pop, f as from_html } from "./mount.js";
import { b as bind_value } from "./input2.js";
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "value",
  "type",
  "placeholder",
  "disabled"
]);
var root = from_html(`<input/>`);
function Input($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), value = prop($$props, "value", 15, ""), type = prop($$props, "type", 3, "text"), placeholder = prop($$props, "placeholder", 3, ""), disabled = prop($$props, "disabled", 3, false), rest = rest_props($$props, rest_excludes);
  var input = root();
  attribute_effect(
    input,
    ($0) => ({
      type: type(),
      placeholder: placeholder(),
      disabled: disabled(),
      class: $0,
      ...rest
    }),
    [
      () => cn("h-9 w-full rounded-[7px] border border-input bg-card px-3 text-[13px] text-foreground", "placeholder:text-muted-foreground/70", "transition-[border-color,box-shadow] duration-150", "focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/15", "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70", className())
    ],
    void 0,
    void 0,
    void 0,
    true
  );
  bind_value(input, value);
  append($$anchor, input);
  pop();
}
export {
  Input as I
};
