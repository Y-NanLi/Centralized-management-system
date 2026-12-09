/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { k as to_class } from "./disclose-version.js";
import { J as CLASS_CACHE, w as custom_renderers_flag, x as remove_attribute, K as class_list_toggle } from "./mount.js";
function set_class(dom, is_html, value, hash, prev_classes, next_classes) {
  var prev = (
    /** @type {any} */
    dom[CLASS_CACHE]
  );
  if (prev !== value || prev === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  custom_renderers_flag) {
    var next_class_name = to_class(value, hash, next_classes);
    {
      if (next_class_name == null) {
        remove_attribute(dom, "class");
      } else {
        dom.className = next_class_name;
      }
    }
    dom[CLASS_CACHE] = value;
  } else if (next_classes && prev_classes !== next_classes) {
    for (var key in next_classes) {
      var is_present = !!next_classes[key];
      if (prev_classes == null || is_present !== !!prev_classes[key]) {
        class_list_toggle(
          /** @type {HTMLElement} */
          dom,
          key,
          is_present
        );
      }
    }
  }
  return next_classes;
}
export {
  set_class as s
};
