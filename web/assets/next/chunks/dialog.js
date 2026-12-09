/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { g as prop, i as if_block, n as snippet, a as set, c as clsx, d as cn, e as set_class, f as set_attribute, s as state } from "./button.js";
import { o as onMount } from "./index-client.js";
import { h as delegate, c as push, l as comment, i as first_child, b as append, p as pop, e as child, o as only_child, s as sibling, r as reset, y as noop, g as get, t as template_effect, j as set_text, m as delegated, f as from_html } from "./mount.js";
import { b as bind_this } from "./this.js";
var root = from_html(`<div class="mt-0.5 text-[12px] text-muted-foreground"> </div>`);
var root_1 = from_html(`<div class="flex items-center justify-end gap-2 border-t border-border bg-muted/60 px-5 py-3"><!></div>`);
var root_2 = from_html(`<div class="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-[#0b1220]/40 p-5 backdrop-blur-[3px]" role="presentation"><div role="dialog" aria-modal="true" tabindex="-1"><div class="flex items-start gap-3 border-b border-border px-5 py-3.5"><div class="min-w-0 flex-1"><div class="text-[14.5px] font-semibold text-foreground"> </div> <!></div> <button type="button" class="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="关闭"><svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"></path></svg></button></div> <div class="max-h-[calc(100vh-190px)] overflow-y-auto px-5 py-4 thin-scroll"><!></div> <!></div></div>`);
function Dialog($$anchor, $$props) {
  push($$props, true);
  let open = prop($$props, "open", 3, true), title = prop($$props, "title", 3, ""), desc = prop($$props, "desc", 3, ""), wide = prop($$props, "wide", 3, false);
  let box = state(null);
  onMount(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        $$props.onclose?.();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent_2 = ($$anchor2) => {
      var div = root_2();
      var div_1 = child(div);
      var div_2 = child(div_1);
      var div_3 = child(div_2);
      var div_4 = child(div_3);
      var text = only_child(div_4, true);
      var node_1 = sibling(div_4, 2);
      {
        var consequent = ($$anchor3) => {
          var div_5 = root();
          var text_1 = only_child(div_5, true);
          template_effect(() => set_text(text_1, desc()));
          append($$anchor3, div_5);
        };
        if_block(node_1, ($$render) => {
          if (desc()) $$render(consequent);
        });
      }
      reset(div_3);
      var button = sibling(div_3, 2);
      reset(div_2);
      var div_6 = sibling(div_2, 2);
      var node_2 = child(div_6);
      snippet(node_2, () => $$props.children ?? noop);
      reset(div_6);
      var node_3 = sibling(div_6, 2);
      {
        var consequent_1 = ($$anchor3) => {
          var div_7 = root_1();
          var node_4 = child(div_7);
          snippet(node_4, () => $$props.footer);
          reset(div_7);
          append($$anchor3, div_7);
        };
        if_block(node_3, ($$render) => {
          if ($$props.footer) $$render(consequent_1);
        });
      }
      reset(div_1);
      bind_this(div_1, ($$value) => set(box, $$value), () => get(box));
      reset(div);
      template_effect(
        ($0) => {
          set_class(div_1, 1, $0);
          set_attribute(div_1, "aria-label", title());
          set_text(text, title());
        },
        [
          () => clsx(cn("my-auto w-full overflow-hidden rounded-xl border border-white/85 bg-white/82 backdrop-blur-2xl shadow-[0_30px_70px_-30px_rgba(15,23,42,.36),0_2px_6px_rgba(16,24,40,.06)]", wide() ? "max-w-[780px]" : "max-w-[540px]"))
        ]
      );
      delegated("click", div, (e) => {
        if (e.target === e.currentTarget) $$props.onclose?.();
      });
      delegated("click", button, () => $$props.onclose?.());
      append($$anchor2, div);
    };
    if_block(node, ($$render) => {
      if (open()) $$render(consequent_2);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Dialog as D
};
