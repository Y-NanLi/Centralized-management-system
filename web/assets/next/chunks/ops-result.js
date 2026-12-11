/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { k as delegate, d as push, H as prop, D as comment, l as first_child, i as if_block, g as get, b as append, c as pop, h as user_derived, j as child, m as sibling, o as only_child, r as reset, n as each, t as template_effect, q as set_text, G as set_attribute, F as delegated, f as from_html, s as state, e as set } from "./mount.js";
var root = from_html(`<span class="text-muted-foreground"> </span>`);
var root_1 = from_html(`<li class="flex items-start gap-2 rounded-md bg-card/70 px-2 py-1.5"><span class="mt-[1px] w-[18px] shrink-0 text-right text-[11px] tabular-nums text-muted-foreground"> </span> <span class="min-w-0 flex-1"><b class="block truncate font-medium text-foreground"> </b> <span class="mt-0.5 block text-[11.5px] leading-relaxed text-destructive/90"> </span></span></li>`);
var root_2 = from_html(`<div class="rounded-xl border border-destructive/35 bg-destructive/[.045] px-3.5 py-3 text-[12.5px]" role="alert" aria-label="批量操作结果"><div class="flex flex-wrap items-center gap-x-2.5 gap-y-1.5"><span class="inline-flex size-[18px] shrink-0 items-center justify-center rounded-full bg-destructive/12 text-[11px] font-bold text-destructive">!</span> <span class="font-medium text-foreground"> </span> <!> <div class="ml-auto flex items-center gap-1.5"><button type="button" class="rounded-[6px] border border-border bg-card px-2 py-1 text-[11.5px] text-foreground/75 transition-colors hover:text-foreground"> </button> <button type="button" class="rounded-[6px] px-2 py-1 text-[11.5px] text-muted-foreground transition-colors hover:text-foreground">关闭</button></div></div> <ul class="thin-scroll mt-2 max-h-[190px] space-y-1 overflow-y-auto pr-1"></ul></div>`);
function Ops_result($$anchor, $$props) {
  push($$props, true);
  let title = prop($$props, "title", 3, "批量操作"), done = prop($$props, "done", 3, 0), total = prop($$props, "total", 3, 0), unit = prop($$props, "unit", 3, "个"), failed = prop($$props, "failed", 19, () => []);
  let copied = state(false);
  const rows = user_derived(() => failed() || []);
  const failText = user_derived(() => get(rows).map((x, i) => `${i + 1}. ${x.name || (x.id ? "#" + x.id : "未命名")} — ${x.reason}`).join("\n"));
  async function copyAll() {
    try {
      await navigator.clipboard.writeText(get(failText));
      set(copied, true);
      setTimeout(() => set(copied, false), 2e3);
    } catch {
      set(copied, false);
    }
  }
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent_1 = ($$anchor2) => {
      var div = root_2();
      var div_1 = child(div);
      var span = sibling(child(div_1), 2);
      var text = only_child(span);
      var node_1 = sibling(span, 2);
      {
        var consequent = ($$anchor3) => {
          var span_1 = root();
          var text_1 = only_child(span_1);
          template_effect(() => set_text(text_1, `（另有 ${total() - done() - get(rows).length} ${unit() ?? ""}未处理）`));
          append($$anchor3, span_1);
        };
        if_block(node_1, ($$render) => {
          if (total() > done() + get(rows).length) $$render(consequent);
        });
      }
      var div_2 = sibling(node_1, 2);
      var button = child(div_2);
      var text_2 = only_child(button, true);
      var button_1 = sibling(button, 2);
      reset(div_2);
      reset(div_1);
      var ul = sibling(div_1, 2);
      each(ul, 23, () => get(rows), (x, i) => x.id ?? i, ($$anchor3, x, i) => {
        var li = root_1();
        var span_2 = child(li);
        var text_3 = only_child(span_2, true);
        var span_3 = sibling(span_2, 2);
        var b = child(span_3);
        var text_4 = only_child(b, true);
        var span_4 = sibling(b, 2);
        var text_5 = only_child(span_4, true);
        reset(span_3);
        reset(li);
        template_effect(() => {
          set_text(text_3, get(i) + 1);
          set_attribute(b, "title", get(x).name || "");
          set_text(text_4, get(x).name || (get(x).id ? "#" + get(x).id : "未命名"));
          set_text(text_5, get(x).reason);
        });
        append($$anchor3, li);
      });
      reset(ul);
      reset(div);
      template_effect(() => {
        set_text(text, `${title() ?? ""}：成功 ${done() ?? ""} ${unit() ?? ""}，${get(rows).length ?? ""} ${unit() ?? ""}没成功`);
        set_text(text_2, get(copied) ? "已复制" : "复制清单");
      });
      delegated("click", button, copyAll);
      delegated("click", button_1, function(...$$args) {
        $$props.onclose?.apply(this, $$args);
      });
      append($$anchor2, div);
    };
    if_block(node, ($$render) => {
      if (get(rows).length) $$render(consequent_1);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click"]);
export {
  Ops_result as O
};
