/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { i as if_block, a as append, f as from_html, c as comment } from "./disclose-version.js";
import { s as sibling, e as child, f as first_child } from "./mount.js";
import { p as prop, s as snippet } from "./props.js";
import { h as html } from "./html.js";
var root = from_html(`<div class="desc"></div>`);
var root_1 = from_html(`<div class="actions"><!></div>`);
var root_2 = from_html(`<div class="page-head"><div><h2></h2> <!></div> <!></div>`);
function PageHead($$anchor, $$props) {
  let title = prop($$props, "title", 3, ""), desc = prop($$props, "desc", 3, ""), raw = prop($$props, "raw", 3, false);
  var div = root_2();
  var div_1 = child(div);
  var h2 = child(div_1);
  html(h2, title, true);
  var node = sibling(h2, 2);
  {
    var consequent = ($$anchor2) => {
      var div_2 = root();
      html(div_2, desc, true);
      append($$anchor2, div_2);
    };
    if_block(node, ($$render) => {
      if (desc()) $$render(consequent);
    });
  }
  var node_1 = sibling(div_1, 2);
  {
    var consequent_2 = ($$anchor2) => {
      var fragment = comment();
      var node_2 = first_child(fragment);
      {
        var consequent_1 = ($$anchor3) => {
          var fragment_1 = comment();
          var node_3 = first_child(fragment_1);
          snippet(node_3, () => $$props.actions);
          append($$anchor3, fragment_1);
        };
        var alternate = ($$anchor3) => {
          var div_3 = root_1();
          var node_4 = child(div_3);
          snippet(node_4, () => $$props.actions);
          append($$anchor3, div_3);
        };
        if_block(node_2, ($$render) => {
          if (raw()) $$render(consequent_1);
          else $$render(alternate, -1);
        });
      }
      append($$anchor2, fragment);
    };
    if_block(node_1, ($$render) => {
      if ($$props.actions) $$render(consequent_2);
    });
  }
  append($$anchor, div);
}
export {
  PageHead as P
};
