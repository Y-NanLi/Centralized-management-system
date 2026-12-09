/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { r as remove_attribute, A as set_attribute$1, L as ATTRIBUTES_CACHE, N as NAMESPACE_HTML, M as node_name, O as get_attribute, P as get_prototype_of, Q as get_descriptors } from "./mount.js";
const IS_CUSTOM_ELEMENT = /* @__PURE__ */ Symbol("is custom element");
const IS_HTML = /* @__PURE__ */ Symbol("is html");
function set_attribute(element, attribute, value, skip_warning) {
  var attributes = get_attributes(element);
  var previous = attributes[attribute];
  if (previous === (attributes[attribute] = value)) return;
  if (value == null) {
    remove_attribute(element, attribute);
  } else if (typeof value !== "string" && get_setters(element).has(attribute)) {
    element[attribute] = value;
  } else {
    set_attribute$1(element, attribute, value);
  }
}
function get_attributes(element) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    element[ATTRIBUTES_CACHE] ??= {
      [IS_CUSTOM_ELEMENT]: node_name(element).includes("-"),
      [IS_HTML]: element.namespaceURI === NAMESPACE_HTML
    }
  );
}
var setters_cache = /* @__PURE__ */ new Map();
function get_setters(element) {
  var is = get_attribute(element, "is");
  var cache_key = is || node_name(element);
  var setters = setters_cache.get(cache_key);
  if (setters) return setters;
  setters = /* @__PURE__ */ new Set();
  if (!customElements || !(is || cache_key.includes("-")) || customElements.get(is || cache_key.toLowerCase())) {
    setters_cache.set(cache_key, setters);
  }
  var descriptors;
  var proto = element;
  var element_proto = Element.prototype;
  while (element_proto !== proto) {
    descriptors = get_descriptors(proto);
    for (var key in descriptors) {
      if (descriptors[key].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      key !== "innerHTML" && key !== "textContent" && key !== "innerText") {
        setters.add(key);
      }
    }
    proto = get_prototype_of(proto);
  }
  return setters;
}
export {
  set_attribute as s
};
