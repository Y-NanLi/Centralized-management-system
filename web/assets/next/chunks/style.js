/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { t as to_style } from "./attributes.js";
import { G as STYLE_CACHE, H as custom_renderers_flag, y as remove_attribute, I as set_css_text } from "./mount.js";
function set_style(dom, value, prev_styles, next_styles) {
  var prev = (
    /** @type {any} */
    dom[STYLE_CACHE]
  );
  if (prev !== value || custom_renderers_flag) {
    var next_style_attr = to_style(value);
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
  }
  return next_styles;
}
export {
  set_style as s
};
