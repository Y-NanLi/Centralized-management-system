/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { k as delegate, d as push, H as prop, j as child, i as if_block, r as reset, t as template_effect, x as clsx, y as cn, G as set_attribute, z as set_class, F as delegated, b as append, c as pop, f as from_html, P as from_svg, D as comment, l as first_child, o as only_child, m as sibling, Q as snippet, R as noop, q as set_text } from "./mount.js";
var root$1 = from_svg(`<svg class="size-[11px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12"></path></svg>`);
var root_1 = from_svg(`<svg class="size-[11px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.6 4.3 4.4L19 6.6"></path></svg>`);
var root_2 = from_html(`<button type="button" role="checkbox"><!></button>`);
function Check($$anchor, $$props) {
  push($$props, true);
  let checked = prop($$props, "checked", 3, false), indeterminate = prop($$props, "indeterminate", 3, false), disabled = prop($$props, "disabled", 3, false), label = prop($$props, "label", 3, "选择"), className = prop($$props, "class", 3, "");
  var button = root_2();
  var node = child(button);
  {
    var consequent = ($$anchor2) => {
      var svg = root$1();
      append($$anchor2, svg);
    };
    var consequent_1 = ($$anchor2) => {
      var svg_1 = root_1();
      append($$anchor2, svg_1);
    };
    if_block(node, ($$render) => {
      if (indeterminate()) $$render(consequent);
      else if (checked()) $$render(consequent_1, 1);
    });
  }
  reset(button);
  template_effect(
    ($0) => {
      set_attribute(button, "aria-checked", indeterminate() ? "mixed" : checked());
      set_attribute(button, "aria-label", label());
      button.disabled = disabled();
      set_class(button, 1, $0);
    },
    [
      () => clsx(cn(
        "grid size-[19px] shrink-0 place-items-center overflow-hidden p-0 rounded-[6px] border transition-[background-color,border-color,box-shadow] duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        checked() || indeterminate() ? "border-primary bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(47,111,208,.28)]" : "border-[#c6ccd8] bg-card shadow-[inset_0_1px_2px_rgba(16,24,40,.06)] hover:border-primary/55 hover:bg-card",
        disabled() && "cursor-not-allowed opacity-45",
        className()
      ))
    ]
  );
  delegated("click", button, (e) => {
    e.stopPropagation();
    if (!disabled()) $$props.onchange?.(!checked());
  });
  append($$anchor, button);
  pop();
}
delegate(["click"]);
var root = from_html(`<div class="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg border border-primary/30 bg-primary/[.055] px-3 py-2 text-[12.5px]" role="status" aria-label="多选操作"><span class="font-medium text-foreground"> </span> <button type="button" class="text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline disabled:opacity-50"> </button> <button type="button" class="text-muted-foreground underline-offset-2 transition-colors hover:text-foreground hover:underline">取消选择</button> <div class="ml-auto flex flex-wrap items-center gap-1.5"><!></div></div>`);
function Bulkbar($$anchor, $$props) {
  let count = prop($$props, "count", 3, 0), total = prop($$props, "total", 3, 0), unit = prop($$props, "unit", 3, "项");
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var div = root();
      var span = child(div);
      var text = only_child(span);
      var button = sibling(span, 2);
      var text_1 = only_child(button);
      var button_1 = sibling(button, 2);
      var div_1 = sibling(button_1, 2);
      var node_1 = child(div_1);
      snippet(node_1, () => $$props.children ?? noop);
      reset(div_1);
      reset(div);
      template_effect(() => {
        set_text(text, `已选 ${count() ?? ""} ${unit() ?? ""}`);
        button.disabled = count() >= total();
        set_text(text_1, `全选 ${total() ?? ""} ${unit() ?? ""}`);
      });
      delegated("click", button, function(...$$args) {
        $$props.onall?.apply(this, $$args);
      });
      delegated("click", button_1, function(...$$args) {
        $$props.onclear?.apply(this, $$args);
      });
      append($$anchor2, div);
    };
    if_block(node, ($$render) => {
      if (count() > 0) $$render(consequent);
    });
  }
  append($$anchor, fragment);
}
delegate(["click"]);
export {
  Bulkbar as B,
  Check as C
};
