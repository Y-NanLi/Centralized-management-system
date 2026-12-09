/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { t as to_style } from "./attributes.js";
import { G as STYLE_CACHE, H as custom_renderers_flag, E as remove_attribute, I as set_css_text, J as style_remove_property, K as style_set_property } from "./mount.js";
function update_styles(dom, prev = {}, next, priority) {
  for (var key in next) {
    var value = next[key];
    if (prev[key] !== value) {
      if (next[key] == null) {
        style_remove_property(
          /** @type {HTMLElement} */
          dom,
          key
        );
      } else {
        style_set_property(
          /** @type {HTMLElement} */
          dom,
          key,
          value,
          priority
        );
      }
    }
  }
}
function set_style(dom, value, prev_styles, next_styles) {
  var prev = (
    /** @type {any} */
    dom[STYLE_CACHE]
  );
  if (prev !== value || custom_renderers_flag) {
    var next_style_attr = to_style(value, next_styles);
    {
      if (next_style_attr == null) {
        remove_attribute(dom, "style");
      } else {
        set_css_text(
          /** @type {HTMLElement} */
          dom,
          next_style_attr
        );
      }
    }
    dom[STYLE_CACHE] = value;
  } else if (next_styles) {
    if (Array.isArray(next_styles)) {
      update_styles(dom, prev_styles?.[0], next_styles[0]);
      update_styles(dom, prev_styles?.[1], next_styles[1], "important");
    } else {
      update_styles(dom, prev_styles, next_styles);
    }
  }
  return next_styles;
}
export {
  set_style as s
};
