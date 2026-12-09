/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { y as remove_attribute, a4 as set_attribute$1, av as ATTRIBUTES_CACHE, aw as NAMESPACE_HTML, ax as node_name, ay as get_attribute, az as get_prototype_of, aA as get_descriptors, aB as set_element_checked, aC as set_element_value } from "./mount.js";
const IS_CUSTOM_ELEMENT = /* @__PURE__ */ Symbol("is custom element");
const IS_HTML = /* @__PURE__ */ Symbol("is html");
function set_value(element, value) {
  var attributes = get_attributes(element);
  if (attributes.value === (attributes.value = // treat null and undefined the same for the initial value
  value ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
  // getters like `progress.value` and `meter.value` return a clamped number (or `0`
  // when unset), so `element.value === value` can match even when the underlying
  // attribute is stale or missing.
  typeof value === "string" && /** @type {any} */
  element.value === value) {
    return;
  }
  set_element_value(element, value);
}
function set_checked(element, checked) {
  var attributes = get_attributes(element);
  if (attributes.checked === (attributes.checked = // treat null and undefined the same for the initial value
  checked ?? void 0)) {
    return;
  }
  set_element_checked(element, checked);
}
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
  set_checked as a,
  set_value as b,
  set_attribute as s
};
