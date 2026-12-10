/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { a3 as hydrating, a4 as set_hydrate_node, t as template_effect, a5 as get_first_child, a6 as hydrate_next, a0 as active_effect, a7 as set_inner_html, a8 as assign_nodes, a9 as get_last_child, aa as remove_effect_dom, ab as get_node_value, ac as hydrate_node, ad as node_type, ae as COMMENT_NODE, af as get_next_sibling, ag as hydration_mismatch, ah as HYDRATION_ERROR, ai as create_element, aj as insert_before, ak as NAMESPACE_SVG, al as NAMESPACE_MATHML } from "./mount.js";
function html(node, get_value, is_controlled = false, svg = false, mathml = false, skip_warning = false, location) {
  var anchor = node;
  var value = "";
  if (is_controlled) {
    var parent_node = (
      /** @type {Element} */
      node
    );
    if (hydrating) {
      anchor = set_hydrate_node(get_first_child(parent_node));
    }
  }
  template_effect(() => {
    var effect = (
      /** @type {Effect} */
      active_effect
    );
    if (value === (value = get_value() ?? "")) {
      if (hydrating) hydrate_next();
      return;
    }
    if (is_controlled && !hydrating) {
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
    if (hydrating) {
      get_node_value(hydrate_node);
      var next = hydrate_next();
      var last = next;
      while (next !== null && (node_type(next) !== COMMENT_NODE || get_node_value(next) !== "")) {
        last = next;
        next = get_next_sibling(next);
      }
      if (next === null) {
        hydration_mismatch();
        throw HYDRATION_ERROR;
      }
      assign_nodes(hydrate_node, last);
      anchor = set_hydrate_node(next);
      return;
    }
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
