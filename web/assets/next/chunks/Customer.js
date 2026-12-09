/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { s as state, p as proxy, i as if_block, a as append, f as from_html, b as set, c as comment } from "./disclose-version.js";
import { u as untrack, a as user_effect, f as first_child, p as pop, b as push, g as get, s as sibling, d as delegate, e as child, t as template_effect, h as set_text, o as only_child, i as delegated, c as user_derived, j as event } from "./mount.js";
import { e as each } from "./each.js";
import { s as set_attribute } from "./attributes2.js";
import { s as set_class } from "./class.js";
import { b as bind_value } from "./input.js";
import { b as bind_this } from "./this.js";
import { p as prop } from "./props.js";
import { P as PageHead } from "./PageHead.js";
import { M as Modal } from "./Modal.js";
var root = from_html(`<div class="card"><div class="empty"><b>加载失败</b> </div></div>`);
var root_1 = from_html(`<div class="card"><div class="empty" style="padding:24px">正在加载客户…</div></div>`);
var root_2 = from_html(`<button class="btn">编辑资料</button> <div class="tiny">查看成员客户时不提供新建单据入口</div>`, 1);
var root_3 = from_html(`<button class="btn">编辑资料</button> <button class="btn primary">给该客户报价</button> <button class="btn">新建合同</button>`, 1);
var root_4 = from_html(`<div style="white-space:pre-wrap;line-height:1.85;font-size:14px"> </div>`);
var root_5 = from_html(`<div class="empty" style="padding:16px">还没有备注，点右上角“编辑资料”添加付款方式、账期、成本加点等信息</div>`);
var root_6 = from_html(`<button class="btn sm danger">移除</button>`);
var root_7 = from_html(`<div class="file-row"><div class="fi"> </div> <div class="t"><b> </b><span> </span></div> <a class="btn sm" target="_blank">查看</a> <a class="btn sm">下载</a> <!></div>`);
var root_8 = from_html(`<div class="empty" style="padding:14px">还没有附件</div>`);
var root_9 = from_html(`<div style="margin-top:12px" role="button" tabindex="0">点击或拖入文件上传（单个 ≤ 100MB）</div> <input type="file" multiple="" hidden=""/>`, 1);
var root_10 = from_html(`<tr class="clickable"><td><span> </span></td><td class="mono"> </td><td> </td><td class="right"> </td><td><span> </span></td><td class="tiny"> </td></tr>`);
var root_11 = from_html(`<tr><td colspan="6"><div class="empty">还没有单据</div></td></tr>`);
var root_12 = from_html(`<!> <div class="stat-grid" style="grid-template-columns:repeat(4,1fr)"><div class="stat"><div class="k">单据总数</div><div class="v"> </div><div class="bar"></div></div> <div class="stat"><div class="k">合同金额</div><div class="v"> </div><div class="bar"></div></div> <div class="stat"><div class="k">报价单</div><div class="v"> </div><div class="bar"></div></div> <div class="stat"><div class="k">送货单</div><div class="v"> </div><div class="bar"></div></div></div> <div class="card" style="margin-top:14px"><h3>客户备注</h3> <!></div> <div class="card" style="margin-top:14px"><h3>客户附件 <span class="tiny">付款资料 / 客户信息 / 合同扫描件等</span></h3> <div class="files"></div> <!></div> <div class="card" style="margin-top:14px"><h3>往来单据</h3> <table class="tb"><thead><tr><th>类型</th><th>编号</th><th>标题</th><th class="right">金额</th><th>状态</th><th>日期</th></tr></thead><tbody></tbody></table></div>`, 1);
var root_13 = from_html(`<button class="btn">取消</button> <button class="btn primary">保存</button>`, 1);
var root_14 = from_html(`<div class="grid2"><div class="field"><label>客户名称 *</label><input class="input"/></div> <div class="field"><label>联系人</label><input class="input"/></div> <div class="field"><label>电话</label><input class="input"/></div> <div class="field"><label>传真</label><input class="input"/></div> <div class="field" style="grid-column:1/-1"><label>地址</label><input class="input"/></div> <div class="field"><label>税号</label><input class="input"/></div> <div class="field" style="grid-column:1/-1"><label>备注</label> <textarea class="input" rows="4" style="min-height:90px;resize:vertical" placeholder="例如：付款方式、账期、成本加点、开票要求等"></textarea></div></div>`);
var root_15 = from_html(`<!> <!>`, 1);
function Customer($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const me = user_derived(() => ctx().state.user);
  const id = untrack(() => $$props.params.get("id"));
  const owner = untrack(() => ctx().state.user?.role === "admin" ? $$props.params.get("owner") || "" : "");
  let d = state(null);
  let error = state("");
  let loading = state(true);
  let editing = state(null);
  let cf = state(proxy({
    name: "",
    contact: "",
    phone: "",
    fax: "",
    addr: "",
    tax_no: "",
    note: ""
  }));
  let saving = state(false);
  let fileInput = state(void 0);
  let dragOn = state(false);
  const canManage = user_derived(() => !!get(d) && (get(me)?.role === "admin" || Number(get(d).created_by) === Number(get(me)?.id)));
  const subLine = user_derived(() => get(d) ? [get(d).addr, get(d).contact, get(d).phone].filter(Boolean).join(" · ") : "");
  async function load() {
    set(loading, true);
    set(error, "");
    try {
      set(d, await ctx().api("/customers/" + id), true);
    } catch (e) {
      set(error, String(e?.message || e || "加载失败"), true);
    } finally {
      set(loading, false);
      $$props.onReady?.();
    }
  }
  user_effect(() => {
    load();
  });
  function openEdit() {
    set(
      cf,
      {
        name: String(get(d).name || ""),
        contact: String(get(d).contact || ""),
        phone: String(get(d).phone || ""),
        fax: String(get(d).fax || ""),
        addr: String(get(d).addr || ""),
        tax_no: String(get(d).tax_no || ""),
        note: String(get(d).note || "")
      },
      true
    );
    set(editing, get(d), true);
  }
  async function save() {
    set(saving, true);
    try {
      await ctx().api("/customers/" + get(d).id, { method: "PUT", body: { ...get(cf) } });
      ctx().state.customers = await ctx().api("/customers");
      set(editing, null);
      ctx().toast("已保存");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    } finally {
      set(saving, false);
    }
  }
  async function removeFile(f) {
    if (!await ctx().confirmBox("从客户档案移除该附件？文件仍保留在文件库。")) return;
    try {
      await ctx().api(`/customers/${get(d).id}/files/${f.id}`, { method: "DELETE" });
      ctx().toast("已移除");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function upload(files) {
    const arr = Array.from(files || []);
    if (!arr.length) return;
    const fd = new FormData();
    arr.forEach((f) => fd.append("file", f));
    try {
      await ctx().api("/customers/" + get(d).id + "/files", { method: "POST", body: fd });
      ctx().toast("已上传 " + arr.length + " 个文件");
      await load();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  function onPick(e) {
    const input = e.currentTarget;
    const files = input.files;
    input.value = "";
    upload(files);
  }
  function onDrop(e) {
    e.preventDefault();
    set(dragOn, false);
    if (e.dataTransfer && e.dataTransfer.files.length) upload(e.dataTransfer.files);
  }
  function fileMark(f) {
    if (/^image\//.test(f.mime || "")) return "IMG";
    return String((f.name || "").split(".").pop() || "FILE").slice(0, 4).toUpperCase();
  }
  function stampOf(v) {
    return String(v || "").slice(0, 16).replace("T", " ");
  }
  var fragment = root_15();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var div = root();
      var div_1 = child(div);
      var text = sibling(child(div_1), 1, true);
      template_effect(() => set_text(text, get(error)));
      append($$anchor2, div);
    };
    var consequent_1 = ($$anchor2) => {
      var div_2 = root_1();
      append($$anchor2, div_2);
    };
    var consequent_6 = ($$anchor2) => {
      var fragment_1 = root_12();
      var node_1 = first_child(fragment_1);
      {
        const actions = ($$anchor3) => {
          var fragment_2 = comment();
          var node_2 = first_child(fragment_2);
          {
            var consequent_2 = ($$anchor4) => {
              var fragment_3 = root_2();
              var button = first_child(fragment_3);
              delegated("click", button, openEdit);
              append($$anchor4, fragment_3);
            };
            var alternate = ($$anchor4) => {
              var fragment_4 = root_3();
              var button_1 = first_child(fragment_4);
              var button_2 = sibling(button_1, 2);
              var button_3 = sibling(button_2, 2);
              delegated("click", button_1, openEdit);
              delegated("click", button_2, () => ctx().nav("#/doc/new?type=quote"));
              delegated("click", button_3, () => ctx().nav("#/doc/new?type=contract"));
              append($$anchor4, fragment_4);
            };
            if_block(node_2, ($$render) => {
              if (owner) $$render(consequent_2);
              else $$render(alternate, -1);
            });
          }
          append($$anchor3, fragment_2);
        };
        PageHead(node_1, {
          get title() {
            return get(d).name;
          },
          get desc() {
            return get(subLine);
          },
          actions,
          $$slots: { actions: true }
        });
      }
      var div_3 = sibling(node_1, 2);
      var div_4 = child(div_3);
      var div_5 = sibling(child(div_4));
      var text_1 = only_child(div_5, true);
      var div_6 = sibling(div_4, 2);
      var div_7 = sibling(child(div_6));
      var text_2 = only_child(div_7);
      var div_8 = sibling(div_6, 2);
      var div_9 = sibling(child(div_8));
      var text_3 = only_child(div_9, true);
      var div_10 = sibling(div_8, 2);
      var div_11 = sibling(child(div_10));
      var text_4 = only_child(div_11, true);
      var div_12 = sibling(div_3, 2);
      var node_3 = sibling(child(div_12), 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_13 = root_4();
          var text_5 = only_child(div_13, true);
          template_effect(() => set_text(text_5, get(d).note));
          append($$anchor3, div_13);
        };
        var alternate_1 = ($$anchor3) => {
          var div_14 = root_5();
          append($$anchor3, div_14);
        };
        if_block(node_3, ($$render) => {
          if (get(d).note) $$render(consequent_3);
          else $$render(alternate_1, -1);
        });
      }
      var div_15 = sibling(div_12, 2);
      var div_16 = sibling(child(div_15), 2);
      each(
        div_16,
        21,
        () => get(d).files || [],
        (f) => f.id,
        ($$anchor3, f) => {
          var div_17 = root_7();
          var div_18 = child(div_17);
          var text_6 = only_child(div_18, true);
          var div_19 = sibling(div_18, 2);
          var b = child(div_19);
          var text_7 = only_child(b, true);
          var span = sibling(b);
          var text_8 = only_child(span);
          var a = sibling(div_19, 2);
          var a_1 = sibling(a, 2);
          var node_4 = sibling(a_1, 2);
          {
            var consequent_4 = ($$anchor4) => {
              var button_4 = root_6();
              delegated("click", button_4, () => removeFile(get(f)));
              append($$anchor4, button_4);
            };
            if_block(node_4, ($$render) => {
              if (get(canManage)) $$render(consequent_4);
            });
          }
          template_effect(
            ($0, $1, $2, $3, $4) => {
              set_text(text_6, $0);
              set_text(text_7, get(f).name);
              set_text(text_8, `${$1 ?? ""} KB · ${$2 ?? ""}`);
              set_attribute(a, "href", $3);
              set_attribute(a_1, "href", $4);
            },
            [
              () => fileMark(get(f)),
              () => (Number(get(f).size) / 1024).toFixed(0),
              () => stampOf(get(f).created_at),
              () => ctx().fileUrl(get(f).id),
              () => `/api/files/${get(f).id}/download?token=${encodeURIComponent(ctx().state.token || "")}`
            ]
          );
          append($$anchor3, div_17);
        },
        ($$anchor3) => {
          var div_20 = root_8();
          append($$anchor3, div_20);
        }
      );
      var node_5 = sibling(div_16, 2);
      {
        var consequent_5 = ($$anchor3) => {
          var fragment_5 = root_9();
          var div_21 = first_child(fragment_5);
          let classes;
          var input_1 = sibling(div_21, 2);
          bind_this(input_1, ($$value) => set(fileInput, $$value), () => get(fileInput));
          template_effect(() => classes = set_class(div_21, 1, "drop", null, classes, { on: get(dragOn) }));
          delegated("click", div_21, () => get(fileInput)?.click());
          event("dragover", div_21, (e) => {
            e.preventDefault();
            set(dragOn, true);
          });
          event("dragleave", div_21, () => {
            set(dragOn, false);
          });
          event("drop", div_21, onDrop);
          delegated("change", input_1, onPick);
          append($$anchor3, fragment_5);
        };
        if_block(node_5, ($$render) => {
          if (get(canManage)) $$render(consequent_5);
        });
      }
      var div_22 = sibling(div_15, 2);
      var table = sibling(child(div_22), 2);
      var tbody = sibling(child(table));
      each(
        tbody,
        21,
        () => get(d).documents,
        (x) => x.id,
        ($$anchor3, x) => {
          var tr = root_10();
          var td = child(tr);
          var span_1 = child(td);
          var text_9 = only_child(span_1, true);
          var td_1 = sibling(td);
          var text_10 = only_child(td_1, true);
          var td_2 = sibling(td_1);
          var text_11 = only_child(td_2, true);
          var td_3 = sibling(td_2);
          var text_12 = only_child(td_3);
          var td_4 = sibling(td_3);
          var span_2 = child(td_4);
          var text_13 = only_child(span_2, true);
          var td_5 = sibling(td_4);
          var text_14 = only_child(td_5, true);
          template_effect(
            ($0, $1, $2) => {
              set_class(span_1, 1, `type-tag ${get(x).type ?? ""}`);
              set_text(text_9, $0);
              set_text(text_10, get(x).doc_no);
              set_text(text_11, get(x).title);
              set_text(text_12, `￥${$1 ?? ""}`);
              set_class(span_2, 1, `badge ${get(x).status ?? ""}`);
              set_text(text_13, $2);
              set_text(text_14, get(x).doc_date);
            },
            [
              () => ctx().typeLabel(get(x).type),
              () => ctx().fmt(get(x).amount),
              () => ctx().statusLabel(get(x).type, get(x).status)
            ]
          );
          delegated("click", tr, () => ctx().nav("#/doc?id=" + get(x).id));
          append($$anchor3, tr);
        },
        ($$anchor3) => {
          var tr_1 = root_11();
          append($$anchor3, tr_1);
        }
      );
      template_effect(
        ($0) => {
          set_text(text_1, get(d).stats.documents);
          set_text(text_2, `￥${$0 ?? ""}`);
          set_text(text_3, get(d).stats.quote_count);
          set_text(text_4, get(d).stats.delivery_count);
        },
        [() => ctx().fmt(get(d).stats.contract_amount)]
      );
      append($$anchor2, fragment_1);
    };
    if_block(node, ($$render) => {
      if (get(error)) $$render(consequent);
      else if (get(loading) && !get(d)) $$render(consequent_1, 1);
      else if (get(d)) $$render(consequent_6, 2);
    });
  }
  var node_6 = sibling(node, 2);
  {
    var consequent_7 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_7 = root_13();
          var button_5 = first_child(fragment_7);
          var button_6 = sibling(button_5, 2);
          template_effect(() => button_6.disabled = get(saving));
          delegated("click", button_5, () => {
            set(editing, null);
          });
          delegated("click", button_6, save);
          append($$anchor3, fragment_7);
        };
        Modal($$anchor2, {
          title: "编辑客户",
          wide: true,
          onclose: () => {
            set(editing, null);
          },
          footer,
          children: ($$anchor3, $$slotProps) => {
            var div_23 = root_14();
            var div_24 = child(div_23);
            var input_2 = sibling(child(div_24));
            var div_25 = sibling(div_24, 2);
            var input_3 = sibling(child(div_25));
            var div_26 = sibling(div_25, 2);
            var input_4 = sibling(child(div_26));
            var div_27 = sibling(div_26, 2);
            var input_5 = sibling(child(div_27));
            var div_28 = sibling(div_27, 2);
            var input_6 = sibling(child(div_28));
            var div_29 = sibling(div_28, 2);
            var input_7 = sibling(child(div_29));
            var div_30 = sibling(div_29, 2);
            var textarea = sibling(child(div_30), 2);
            bind_value(input_2, () => get(cf).name, ($$value) => get(cf).name = $$value);
            bind_value(input_3, () => get(cf).contact, ($$value) => get(cf).contact = $$value);
            bind_value(input_4, () => get(cf).phone, ($$value) => get(cf).phone = $$value);
            bind_value(input_5, () => get(cf).fax, ($$value) => get(cf).fax = $$value);
            bind_value(input_6, () => get(cf).addr, ($$value) => get(cf).addr = $$value);
            bind_value(input_7, () => get(cf).tax_no, ($$value) => get(cf).tax_no = $$value);
            bind_value(textarea, () => get(cf).note, ($$value) => get(cf).note = $$value);
            append($$anchor3, div_23);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_6, ($$render) => {
      if (get(editing)) $$render(consequent_7);
    });
  }
  append($$anchor, fragment);
  pop();
}
delegate(["click", "change"]);
export {
  Customer as default
};
