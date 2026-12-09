/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, j as attribute_effect, d as cn, c as clsx, e as set_class, q as bind_select_value, r as rest_props, n as snippet } from "./button.js";
import { $ as set_hydrating, a0 as create_comment, F as hydrating, r as reset, G as set_hydrate_node, V as create_element, a1 as create_trusted_html, c as push, t as template_effect, b as append, p as pop, e as child, f as from_html, l as comment, i as first_child, y as noop, n as next } from "./mount.js";
let supported = null;
function is_supported() {
  if (supported === null) {
    var select = create_element("select");
    select.innerHTML = create_trusted_html("<option><span>t</span></option>");
    supported = /** @type {Element} */
    select.firstChild?.firstChild?.nodeType === 1;
  }
  return supported;
}
function customizable_select(element, rich_fn) {
  var was_hydrating = hydrating;
  if (!is_supported()) {
    set_hydrating(false);
    element.textContent = "";
    element.append(create_comment(""));
  }
  try {
    rich_fn();
  } finally {
    if (was_hydrating) {
      if (hydrating) {
        reset(element);
      } else {
        set_hydrating(true);
        set_hydrate_node(element);
      }
    }
  }
}
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "value",
  "disabled",
  "children"
]);
var root = from_html(`<div><select><!></select> <svg class="pointer-events-none absolute right-2.5 size-3.5 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></div>`);
function Select($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), value = prop($$props, "value", 15, ""), disabled = prop($$props, "disabled", 3, false), rest = rest_props($$props, rest_excludes);
  var div = root();
  var select = child(div);
  attribute_effect(select, ($0) => ({ disabled: disabled(), class: $0, ...rest }), [
    () => cn("h-9 w-full appearance-none rounded-[7px] border border-input bg-card pl-3 pr-8 text-[13px] text-foreground", "transition-[border-color,box-shadow] duration-150", "focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/15", "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70")
  ]);
  customizable_select(select, () => {
    var anchor = child(select);
    var fragment = comment();
    var node = first_child(fragment);
    snippet(node, () => $$props.children ?? noop);
    append(anchor, fragment);
  });
  next(2);
  reset(div);
  template_effect(($0) => set_class(div, 1, $0), [
    () => clsx(cn("relative inline-flex items-center", className()))
  ]);
  bind_select_value(select, value);
  append($$anchor, div);
  pop();
}
export {
  Select as S
};
