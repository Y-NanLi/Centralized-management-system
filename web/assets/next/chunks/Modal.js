/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { i as if_block, a as append, c as comment, f as from_html } from "./disclose-version.js";
import { d as delegate, b as push, j as event, $ as $window, s as sibling, t as template_effect, i as delegated, p as pop, e as child, f as first_child } from "./mount.js";
import { p as prop, s as snippet } from "./props.js";
import { h as html } from "./html.js";
import { s as set_class } from "./class.js";
var root = from_html(`<button class="btn">关闭</button>`);
var root_1 = from_html(`<div class="overlay" role="presentation"><div role="dialog" aria-modal="true"><div class="m-head"><h3></h3> <div class="x" role="button" tabindex="-1" aria-label="关闭">×</div></div> <div class="m-body"><!></div> <div class="m-foot"><!></div></div></div>`);
function Modal($$anchor, $$props) {
  push($$props, true);
  let title = prop($$props, "title", 3, ""), wide = prop($$props, "wide", 3, false);
  function onKeydown(e) {
    if (e.key === "Escape") $$props.onclose();
  }
  var div = root_1();
  event("keydown", $window, onKeydown);
  var div_1 = child(div);
  var div_2 = child(div_1);
  var h3 = child(div_2);
  html(h3, title, true);
  var div_3 = sibling(h3, 2);
  var div_4 = sibling(div_2, 2);
  var node = child(div_4);
  snippet(node, () => $$props.children);
  var div_5 = sibling(div_4, 2);
  var node_1 = child(div_5);
  {
    var consequent = ($$anchor2) => {
      var fragment = comment();
      var node_2 = first_child(fragment);
      snippet(node_2, () => $$props.footer);
      append($$anchor2, fragment);
    };
    var alternate = ($$anchor2) => {
      var button = root();
      delegated("click", button, function(...$$args) {
        $$props.onclose?.apply(this, $$args);
      });
      append($$anchor2, button);
    };
    if_block(node_1, ($$render) => {
      if ($$props.footer) $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  template_effect(() => set_class(div_1, 1, `modal ${wide() ? "wide" : ""}`));
  delegated("click", div, (e) => {
    if (e.target === e.currentTarget) $$props.onclose();
  });
  delegated("click", div_3, function(...$$args) {
    $$props.onclose?.apply(this, $$args);
  });
  append($$anchor, div);
  pop();
}
delegate(["click"]);
export {
  Modal as M
};
