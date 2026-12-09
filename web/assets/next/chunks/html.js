/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { t as template_effect, v as active_effect, aw as set_inner_html, ax as get_last_child, ay as get_first_child, az as remove_effect_dom, aA as create_element, an as insert_before, aB as NAMESPACE_SVG, aC as NAMESPACE_MATHML } from "./mount.js";
import { h as assign_nodes } from "./disclose-version.js";
function html(node, get_value, is_controlled = false, svg = false, mathml = false, skip_warning = false, location) {
  var anchor = node;
  var value = "";
  if (is_controlled) {
    var parent_node = (
      /** @type {Element} */
      node
    );
  }
  template_effect(() => {
    var effect = (
      /** @type {Effect} */
      active_effect
    );
    if (value === (value = get_value() ?? "")) {
      return;
    }
    if (is_controlled && true) {
      effect.nodes = null;
      set_inner_html(
        parent_node,
        /** @type {string} */
        value
      );
      if (value !== "") {
        assign_nodes(
          /** @type {TemplateNode} */
          get_first_child(parent_node),
          /** @type {TemplateNode} */
          get_last_child(parent_node)
        );
      }
      return;
    }
    if (effect.nodes !== null) {
      remove_effect_dom(
        effect.nodes.start,
        /** @type {TemplateNode} */
        effect.nodes.end
      );
      effect.nodes = null;
    }
    if (value === "") return;
    var ns = svg ? NAMESPACE_SVG : mathml ? NAMESPACE_MATHML : void 0;
    var wrapper = (
      /** @type {HTMLTemplateElement | SVGElement | MathMLElement} */
      create_element(svg ? "svg" : mathml ? "math" : "template", ns)
    );
    set_inner_html(
      wrapper,
      /** @type {any} */
      value
    );
    var node2 = svg || mathml ? wrapper : (
      /** @type {HTMLTemplateElement} */
      wrapper.content
    );
    assign_nodes(
      /** @type {TemplateNode} */
      get_first_child(node2),
      /** @type {TemplateNode} */
      get_last_child(node2)
    );
    if (svg || mathml) {
      while (get_first_child(node2)) {
        insert_before(
          anchor,
          /** @type {TemplateNode} */
          get_first_child(node2)
        );
      }
    } else {
      insert_before(anchor, node2);
    }
  });
}
export {
  html as h
};
