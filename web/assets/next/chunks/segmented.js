/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, c as clsx, d as cn, e as set_class } from "./button.js";
import { c as push, t as template_effect, b as append, p as pop, r as reset, f as from_html, o as only_child, g as get, j as set_text, m as delegated, h as delegate } from "./mount.js";
import { e as each } from "./each.js";
var root = from_html(`<button type="button"> </button>`);
var root_1 = from_html(`<div></div>`);
function Segmented($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), value = prop($$props, "value", 15, ""), options = prop($$props, "options", 19, () => []), size = prop($$props, "size", 3, "default");
  var div = root_1();
  each(div, 21, options, (it) => it.value, ($$anchor2, it) => {
    var button = root();
    var text = only_child(button, true);
    template_effect(
      ($0) => {
        set_class(button, 1, $0);
        set_text(text, get(it).label);
      },
      [
        () => clsx(cn("rounded-[7px] font-medium text-muted-foreground transition-colors", size() === "sm" ? "h-6 px-2.5 text-[12px]" : "h-7 px-3 text-[12.5px]", "hover:text-foreground", value() === get(it).value && "bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.1)]"))
      ]
    );
    delegated("click", button, () => {
      value(get(it).value);
      $$props.onchange?.(get(it).value);
    });
    append($$anchor2, button);
  });
  reset(div);
  template_effect(($0) => set_class(div, 1, $0), [
    () => clsx(cn("inline-flex items-center gap-0.5 rounded-[9px] border border-border bg-secondary/70 p-[3px]", className()))
  ]);
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Segmented as S
};
