/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, i as if_block, c as clsx, d as cn, e as set_class, n as snippet } from "./button.js";
import { c as push, e as child, o as only_child, s as sibling, r as reset, t as template_effect, g as get, j as set_text, b as append, p as pop, d as user_derived, l as comment, i as first_child, k as text, f as from_html } from "./mount.js";
var root = from_html(`<div class="mt-1.5 text-[11.5px] text-muted-foreground"> </div>`);
var root_1 = from_html(`<div><div class="text-[12px] text-muted-foreground"> </div> <div class="mt-1.5 flex items-baseline gap-1 text-[27px] font-semibold leading-none tracking-tight text-foreground tabular-nums"><!></div> <!> <div></div></div>`);
function Stat($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), label = prop($$props, "label", 3, ""), value = prop($$props, "value", 3, ""), sub = prop($$props, "sub", 3, ""), tone = prop($$props, "tone", 3, "primary");
  const bar = user_derived(() => tone() === "warning" ? "from-warning/85 via-warning/15 to-transparent" : tone() === "success" ? "from-success/85 via-success/15 to-transparent" : tone() === "muted" ? "from-border via-border/40 to-transparent" : "from-primary/80 via-primary/12 to-transparent");
  var div = root_1();
  var div_1 = child(div);
  var text$1 = only_child(div_1, true);
  var div_2 = sibling(div_1, 2);
  var node = child(div_2);
  {
    var consequent = ($$anchor2) => {
      var fragment = comment();
      var node_1 = first_child(fragment);
      snippet(node_1, () => $$props.children);
      append($$anchor2, fragment);
    };
    var alternate = ($$anchor2) => {
      var text_1 = text();
      template_effect(() => set_text(text_1, value()));
      append($$anchor2, text_1);
    };
    if_block(node, ($$render) => {
      if ($$props.children) $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  reset(div_2);
  var node_2 = sibling(div_2, 2);
  {
    var consequent_1 = ($$anchor2) => {
      var div_3 = root();
      var text_2 = only_child(div_3, true);
      template_effect(() => set_text(text_2, sub()));
      append($$anchor2, div_3);
    };
    if_block(node_2, ($$render) => {
      if (sub()) $$render(consequent_1);
    });
  }
  var div_4 = sibling(node_2, 2);
  reset(div);
  template_effect(
    ($0, $1) => {
      set_class(div, 1, $0);
      set_text(text$1, label());
      set_class(div_4, 1, $1);
    },
    [
      () => clsx(cn("relative overflow-hidden rounded-lg border border-white/70 bg-white/62 backdrop-blur-xl shadow-[0_12px_34px_-20px_rgba(15,23,42,.3)] px-[18px] pb-4 pt-3.5", "shadow-[0_1px_2px_rgba(16,24,40,.04)] transition-shadow duration-150 hover:shadow-[0_4px_14px_-8px_rgba(16,24,40,.18)]", className())),
      () => clsx(cn("absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r", get(bar)))
    ]
  );
  append($$anchor, div);
  pop();
}
export {
  Stat as S
};
