/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { ae as equals, af as ERROR_VALUE, ag as Batch, ah as DERIVED, ai as DIRTY, aj as ASSIGNED, ak as execute_derived, al as batch_values, am as push_reaction_value, an as legacy_updates, q as active_effect, ao as CLEAN, ap as BRANCH_EFFECT, aq as ROOT_EFFECT, ar as untracked_writes, as as set_untracked_writes, ac as is_destroying_effect, at as teardown_write, au as active_reaction, av as untracking, aw as EAGER_EFFECT, ax as is_runes, ay as BLOCK_EFFECT, az as ASYNC, aA as current_sources, aB as state_unsafe_mutation, aC as safe_equals, S as STATE_SYMBOL, aD as COMPONENT_SYMBOL, aE as object_prototype, aF as array_prototype, aG as state_prototype_fixed, g as get, aH as UNINITIALIZED, a3 as get_descriptor, aI as state_descriptors_fixed, P as get_prototype_of, C as is_array, aJ as teardown_version, aK as teardown_context, aL as update_version, aM as set_active_reaction, aN as set_update_version, Y as create_element, U as set_inner_html, Z as insert_before, aO as create_fragment, aP as create_comment, aQ as create_anchor, aR as append_child, W as get_first_child, aS as import_node, V as get_last_child, aT as TEMPLATE_FRAGMENT, aU as create_text, aV as current_renderer, aW as resume_effect, aX as DEV, aY as HMR_ANCHOR, aZ as remove_node, a_ as EFFECT_OFFSCREEN, a$ as move_effect, b0 as destroy_effect, b1 as pause_effect, b2 as should_defer_append, b3 as branch, B as current_batch, a1 as block, a2 as EFFECT_TRANSPARENT, b4 as EACH_IS_CONTROLLED, b5 as each_key_duplicate, aa as derived_safe_equal, b6 as array_from, b7 as EACH_ITEM_REACTIVE, b8 as EACH_ITEM_IMMUTABLE, b9 as EACH_INDEX_REACTIVE, a6 as DESTROYED, ba as INERT, bb as queue_micro_task, bc as EACH_IS_ANIMATED, bd as get_parent_node, be as clear_text_content, bf as get_next_sibling, bg as init_operations } from "./mount.js";
function source(v, stack) {
  var signal = {
    f: 0,
    v,
    reactions: null,
    equals,
    rv: 0,
    wv: 0
  };
  return signal;
}
// @__NO_SIDE_EFFECTS__
function state(v, stack) {
  const s = source(v);
  push_reaction_value(s);
  return s;
}
// @__NO_SIDE_EFFECTS__
function mutable_source(initial_value, immutable = false, trackable = true) {
  const s = source(initial_value);
  if (!immutable) {
    s.equals = safe_equals;
  }
  return s;
}
function check_mutation(source2) {
  if (active_reaction !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!untracking || (active_reaction.f & EAGER_EFFECT) !== 0) && is_runes() && (active_reaction.f & (DERIVED | BLOCK_EFFECT | ASYNC | EAGER_EFFECT)) !== 0 && (current_sources === null || !current_sources.has(source2))) {
    state_unsafe_mutation();
  }
}
function set(source2, value, should_proxy = false) {
  check_mutation(source2);
  return unchecked_set(source2, value, should_proxy);
}
function unchecked_set(source2, value, should_proxy = false) {
  let new_value = should_proxy ? proxy(value) : value;
  return internal_set(source2, new_value, legacy_updates);
}
function internal_set(source2, value, updated_during_traversal = null) {
  var same = source2.equals(value) && (source2.f & ERROR_VALUE) === 0;
  var entry = batch_values?.get(source2);
  if (!same || entry !== void 0 && (entry.e || !source2.equals.call(entry, value))) {
    var batch = Batch.ensure();
    if ((source2.f & (DERIVED | DIRTY | ASSIGNED)) === (DERIVED | DIRTY)) {
      execute_derived(
        /** @type {Derived} */
        source2
      );
    }
    batch.capture(source2, value, same, false, updated_during_traversal);
    if (active_effect !== null && (active_effect.f & CLEAN) !== 0 && (active_effect.f & (BRANCH_EFFECT | ROOT_EFFECT)) === 0) {
      if (untracked_writes === null) {
        set_untracked_writes([source2]);
      } else {
        untracked_writes.push(source2);
      }
    }
  } else if (is_destroying_effect) {
    teardown_write(source2);
  }
  return value;
}
function unchecked_increment(source2) {
  unchecked_set(source2, source2.v + 1);
}
function batch_value(source2) {
  return (batch_values?.get(source2) ?? source2).v;
}
function observed_value(source2) {
  var entry = is_destroying_effect && source2.wv <= teardown_version ? teardown_context?.reverted_values.get(source2) : void 0;
  return (entry ?? batch_values?.get(source2) ?? source2).v;
}
function proxy(value) {
  if (typeof value !== "object" || value === null || STATE_SYMBOL in value || COMPONENT_SYMBOL in value) {
    return value;
  }
  const prototype = get_prototype_of(value);
  if (prototype !== object_prototype && prototype !== array_prototype) {
    return value;
  }
  var sources = /* @__PURE__ */ new Map();
  var is_proxied_array = is_array(value);
  var version = /* @__PURE__ */ state(0);
  var parent_version = update_version;
  var with_parent = (fn) => {
    if (update_version === parent_version) {
      return fn();
    }
    var reaction = active_reaction;
    var version2 = update_version;
    set_active_reaction(null);
    set_update_version(parent_version);
    var result = fn();
    set_active_reaction(reaction);
    set_update_version(version2);
    return result;
  };
  if (is_proxied_array) {
    sources.set("length", /* @__PURE__ */ state(
      /** @type {any[]} */
      value.length
    ));
  }
  var initial_source = (prop, descriptor) => with_parent(() => {
    var value2 = descriptor?.writable ? descriptor.value : UNINITIALIZED;
    var s = /* @__PURE__ */ state(value2);
    try {
      s.v = proxy(value2);
    } catch {
    }
    return s;
  });
  return new Proxy(
    /** @type {any} */
    value,
    {
      defineProperty(_, prop, descriptor) {
        if (!("value" in descriptor) || descriptor.configurable === false || descriptor.enumerable === false || descriptor.writable === false) {
          state_descriptors_fixed();
        }
        check_mutation(version);
        var s = sources.get(prop);
        if (s === void 0) {
          with_parent(() => {
            var s2 = /* @__PURE__ */ state(descriptor.value);
            sources.set(prop, s2);
            return s2;
          });
        } else {
          unchecked_set(s, descriptor.value, true);
        }
        return true;
      },
      deleteProperty(target, prop) {
        check_mutation(version);
        var s = sources.get(prop);
        if (s === void 0 && prop in target) {
          s = initial_source(prop, get_descriptor(target, prop));
          sources.set(prop, s);
        }
        if (s !== void 0) {
          unchecked_set(s, UNINITIALIZED);
          unchecked_increment(version);
        }
        return true;
      },
      get(target, prop, receiver) {
        if (prop === STATE_SYMBOL) {
          return value;
        }
        var s = sources.get(prop);
        var exists = prop in target;
        if (s === void 0 && (!exists || get_descriptor(target, prop)?.writable)) {
          s = with_parent(() => {
            var p = proxy(exists ? target[prop] : UNINITIALIZED);
            var s2 = /* @__PURE__ */ state(p);
            return s2;
          });
          sources.set(prop, s);
        }
        if (s !== void 0) {
          var v = get(s);
          return v === UNINITIALIZED ? void 0 : v;
        }
        return Reflect.get(target, prop, receiver);
      },
      getOwnPropertyDescriptor(target, prop) {
        this.has?.(target, prop);
        var descriptor = Reflect.getOwnPropertyDescriptor(target, prop);
        var s = sources.get(prop);
        if (s !== void 0) {
          var value2 = get(s);
          if (value2 === UNINITIALIZED) {
            return void 0;
          }
          if (descriptor && "value" in descriptor) {
            descriptor.value = value2;
          } else {
            return {
              enumerable: true,
              configurable: true,
              value: value2,
              writable: true
            };
          }
        }
        return descriptor;
      },
      has(target, prop) {
        if (prop === STATE_SYMBOL) {
          return true;
        }
        var s = sources.get(prop);
        var has = s === void 0 && Reflect.has(target, prop);
        if (s !== void 0 || (active_effect !== null || active_reaction !== null) && (!has || get_descriptor(target, prop)?.writable)) {
          if (s === void 0) {
            s = with_parent(() => {
              var p = has ? proxy(target[prop]) : UNINITIALIZED;
              var s2 = /* @__PURE__ */ state(p);
              return s2;
            });
            sources.set(prop, s);
          }
          var value2 = get(s);
          return value2 !== UNINITIALIZED;
        }
        return has;
      },
      set(target, prop, value2, receiver) {
        check_mutation(version);
        var s = sources.get(prop);
        var has = prop in target;
        if (is_proxied_array && prop === "length") {
          for (var i = value2; i < batch_value(
            /** @type {Source<number>} */
            s
          ); i += 1) {
            var other_s = sources.get(i + "");
            if (other_s === void 0 && i in target) {
              other_s = initial_source(i + "", get_descriptor(target, i));
              sources.set(i + "", other_s);
            }
            if (other_s !== void 0) {
              unchecked_set(other_s, UNINITIALIZED);
            }
          }
        }
        var descriptor = get_descriptor(target, prop);
        if (s === void 0) {
          if (!has || descriptor?.writable) {
            s = initial_source(prop, descriptor);
            unchecked_set(s, proxy(value2));
            sources.set(prop, s);
          }
        } else {
          has = batch_value(s) !== UNINITIALIZED;
          var p = with_parent(() => proxy(value2));
          unchecked_set(s, p);
        }
        if (descriptor?.set) {
          descriptor.set.call(receiver, value2);
        }
        if (!has) {
          if (is_proxied_array && typeof prop === "string") {
            var ls = (
              /** @type {Source<number>} */
              sources.get("length")
            );
            var n = Number(prop);
            if (Number.isInteger(n) && n >= batch_value(ls)) {
              unchecked_set(ls, n + 1);
            }
          }
          unchecked_increment(version);
        }
        return true;
      },
      ownKeys(target) {
        get(version);
        var own_keys = Reflect.ownKeys(target).filter((key2) => {
          var source3 = sources.get(key2);
          return source3 === void 0 || observed_value(source3) !== UNINITIALIZED;
        });
        for (var [key, source2] of sources) {
          if (observed_value(source2) !== UNINITIALIZED && !(key in target)) {
            own_keys.push(key);
          }
        }
        return own_keys;
      },
      setPrototypeOf() {
        state_prototype_fixed();
      }
    }
  );
}
function get_proxied_value(value) {
  try {
    if (value !== null && typeof value === "object" && STATE_SYMBOL in value) {
      return value[STATE_SYMBOL];
    }
  } catch {
  }
  return value;
}
function is(a, b) {
  return Object.is(get_proxied_value(a), get_proxied_value(b));
}
const policy = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (html) => {
      return html;
    }
  })
);
function create_trusted_html(html) {
  return (
    /** @type {string} */
    policy?.createHTML(html) ?? html
  );
}
function create_fragment_from_html(html) {
  var elem = create_element("template");
  set_inner_html(elem, create_trusted_html(html.replaceAll("<!>", "<!---->")));
  return elem.content;
}
function assign_nodes(start, end) {
  var effect = (
    /** @type {Effect} */
    active_effect
  );
  if (effect.nodes === null) {
    effect.nodes = { start, end, a: null, t: null };
  }
}
// @__NO_SIDE_EFFECTS__
function from_html(content, flags) {
  var is_fragment = (flags & TEMPLATE_FRAGMENT) !== 0;
  var node;
  var has_start = !content.startsWith("<!>");
  return () => {
    if (node === void 0) {
      node = create_fragment_from_html(has_start ? content : "<!>" + content);
      if (!is_fragment) node = /** @type {TemplateNode} */
      get_first_child(node);
    }
    var clone = (
      /** @type {TemplateNode} */
      import_node(node, true)
    );
    if (is_fragment) {
      var start = (
        /** @type {TemplateNode} */
        get_first_child(clone)
      );
      var end = (
        /** @type {TemplateNode} */
        get_last_child(clone)
      );
      assign_nodes(start, end);
    } else {
      assign_nodes(clone, clone);
    }
    return clone;
  };
}
function text(value = "") {
  {
    var t = create_text(value + "");
    assign_nodes(t, t);
    return t;
  }
}
function comment() {
  var frag = create_fragment();
  var start = create_comment("");
  var anchor = create_anchor();
  append_child(frag, start);
  append_child(frag, anchor);
  assign_nodes(start, anchor);
  return frag;
}
function append(anchor, dom) {
  if (anchor === null) {
    return;
  }
  insert_before(
    anchor,
    /** @type {Node} */
    dom
  );
}
class BranchManager {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #batches = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #onscreen = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #offscreen = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #outroing = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #transition = true;
  /**
   * The renderer that was active when this BranchManager was created.
   * Needed so that #commit can push the correct renderer when doing DOM operations
   * outside of an effect context (e.g. as a batch commit callback).
   * @type {Renderer | null}
   */
  #renderer = null;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(anchor, transition = true) {
    this.anchor = anchor;
    this.#transition = transition;
    this.#renderer = current_renderer;
  }
  /**
   * @param {Batch} batch
   */
  #commit = (batch) => {
    if (!this.#batches.has(batch)) return;
    try {
      var key = (
        /** @type {Key} */
        this.#batches.get(batch)
      );
      var onscreen = this.#onscreen.get(key);
      if (onscreen) {
        resume_effect(onscreen);
        this.#outroing.delete(key);
      } else {
        var offscreen = this.#offscreen.get(key);
        if (offscreen) {
          resume_effect(offscreen.effect);
          this.#onscreen.set(key, offscreen.effect);
          this.#offscreen.delete(key);
          if (DEV) ;
          remove_node(
            /** @type {ChildNode} */
            get_last_child(offscreen.fragment)
          );
          insert_before(this.anchor, offscreen.fragment);
          onscreen = offscreen.effect;
          onscreen.f &= ~EFFECT_OFFSCREEN;
        }
      }
      this.#discard(batch);
      for (const [k, effect] of this.#onscreen) {
        if (k === key || this.#outroing.has(k)) continue;
        const on_destroy = () => {
          const keys = Array.from(this.#batches.values());
          if (keys.includes(k)) {
            var fragment = create_fragment();
            move_effect(effect, fragment);
            append_child(fragment, create_anchor());
            this.#offscreen.set(k, { effect, fragment });
          } else {
            destroy_effect(effect);
          }
          this.#outroing.delete(k);
          this.#onscreen.delete(k);
        };
        if (this.#transition || !onscreen) {
          this.#outroing.add(k);
          pause_effect(effect, on_destroy, false);
        } else {
          on_destroy();
        }
      }
    } finally {
    }
  };
  /**
   * @param {Batch} batch
   */
  #discard = (batch) => {
    for (const b of this.#batches.keys()) {
      if (b === batch || !b.linked) this.#batches.delete(b);
    }
    const keys = Array.from(this.#batches.values());
    for (const [k, branch2] of this.#offscreen) {
      if (!keys.includes(k)) {
        destroy_effect(branch2.effect);
        this.#offscreen.delete(k);
      }
    }
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(key, fn) {
    var batch = (
      /** @type {Batch} */
      current_batch
    );
    var defer = should_defer_append();
    if (fn && !this.#onscreen.has(key) && !this.#offscreen.has(key)) {
      if (defer) {
        var fragment = create_fragment();
        var target = create_anchor();
        append_child(fragment, target);
        var effect = branch(() => fn(target));
        effect.f |= EFFECT_OFFSCREEN;
        batch.unskip_new_effect(effect);
        this.#offscreen.set(key, { effect, fragment });
      } else {
        this.#onscreen.set(
          key,
          branch(() => fn(this.anchor))
        );
      }
    }
    this.#batches.set(batch, key);
    if (defer) {
      for (const [k, effect2] of this.#onscreen) {
        if (k === key) {
          batch.unskip_effect(effect2);
        } else {
          batch.skip_effect(effect2);
        }
      }
      for (const [k, branch2] of this.#offscreen) {
        if (k === key) {
          batch.unskip_effect(branch2.effect);
        } else {
          batch.skip_effect(branch2.effect);
        }
      }
      batch.oncommit(this.#commit);
      batch.ondiscard(this.#discard);
    } else {
      this.#commit(batch);
    }
  }
}
function if_block(node, fn, elseif = false) {
  var branches = new BranchManager(node);
  var flags = elseif ? EFFECT_TRANSPARENT : 0;
  function update_branch(key, fn2) {
    branches.ensure(key, fn2);
  }
  block(() => {
    var has_branch = false;
    fn((fn2, key = 0) => {
      has_branch = true;
      update_branch(key, fn2);
    });
    if (!has_branch) {
      update_branch(-1, null);
    }
  }, flags);
}
function r(e) {
  var t, f, n = "";
  if ("string" == typeof e || "number" == typeof e) n += e;
  else if ("object" == typeof e) if (Array.isArray(e)) {
    var o = e.length;
    for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
  } else for (f in e) e[f] && (n && (n += " "), n += f);
  return n;
}
function clsx$1() {
  for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
  return n;
}
function clsx(value) {
  if (typeof value === "object") {
    return clsx$1(value);
  } else {
    return value ?? "";
  }
}
const whitespace = [..." 	\n\r\f \v\uFEFF"];
function to_class(value, hash, directives) {
  var classname = value == null ? "" : "" + value;
  if (hash) {
    classname = classname ? classname + " " + hash : hash;
  }
  if (directives) {
    for (var key of Object.keys(directives)) {
      if (directives[key]) {
        classname = classname ? classname + " " + key : key;
      } else if (classname.length) {
        var len = key.length;
        var a = 0;
        while ((a = classname.indexOf(key, a)) >= 0) {
          var b = a + len;
          if ((a === 0 || whitespace.includes(classname[a - 1])) && (b === classname.length || whitespace.includes(classname[b]))) {
            classname = (a === 0 ? "" : classname.substring(0, a)) + classname.substring(b + 1);
          } else {
            a = b;
          }
        }
      }
    }
  }
  return classname === "" ? null : classname;
}
function to_style(value, styles) {
  return value == null ? null : String(value);
}
function index(_, i) {
  return i;
}
function pause_effects(state2, to_destroy, controlled_anchor) {
  var done = [];
  var length = to_destroy.length;
  var group;
  for (var i = 0; i < length; i++) {
    let effect = to_destroy[i];
    pause_effect(
      effect,
      () => {
        if (group) {
          group.pending.delete(effect);
          group.done.add(effect);
          if (group.pending.size === 0) {
            var groups = (
              /** @type {Set<EachOutroGroup>} */
              state2.outrogroups
            );
            destroy_effects(state2, array_from(group.done));
            groups.delete(group);
            if (groups.size === 0) {
              state2.outrogroups = null;
            }
          }
        } else {
          done.push(effect);
        }
      },
      false
    );
  }
  if (done.length === length) {
    var fast_path = controlled_anchor !== null && state2.pending.size === 0;
    if (fast_path) {
      var anchor = (
        /** @type {Element} */
        controlled_anchor
      );
      var parent_node = (
        /** @type {Element} */
        get_parent_node(anchor)
      );
      clear_text_content(parent_node);
      append_child(parent_node, anchor);
      state2.items.clear();
    }
    destroy_effects(state2, to_destroy, !fast_path);
  } else {
    group = {
      pending: new Set(to_destroy),
      done: new Set(done)
    };
    for (const effect of done) {
      group.pending.delete(effect);
    }
    (state2.outrogroups ??= /* @__PURE__ */ new Set()).add(group);
  }
}
function selected_effects(state2) {
  var selected = /* @__PURE__ */ new Set();
  for (const keys of state2.pending.values()) {
    for (const key of keys) {
      selected.add(
        /** @type {EachItem} */
        state2.items.get(key).e
      );
    }
  }
  return selected;
}
function destroy_effects(state2, to_destroy, remove_dom = true) {
  var preserved_effects = state2.pending.size > 0 ? selected_effects(state2) : void 0;
  for (var i = 0; i < to_destroy.length; i++) {
    var e = to_destroy[i];
    if (preserved_effects?.has(e)) {
      e.f |= EFFECT_OFFSCREEN;
      const fragment = create_fragment();
      move_effect(e, fragment);
      if (e !== state2.effect.last) {
        link(state2, e.prev, e.next);
        link(state2, state2.effect.last, e);
        link(state2, e, null);
      }
    } else {
      destroy_effect(to_destroy[i], remove_dom);
    }
  }
}
function is_outroing(state2, effect) {
  if (state2.outrogroups !== null) {
    for (const group of state2.outrogroups) {
      if (group.pending.has(effect) || group.done.has(effect)) return true;
    }
  }
  return false;
}
var offscreen_anchors = /* @__PURE__ */ new WeakMap();
var dom_weak_key = {};
function get_offscreen_anchor() {
  var cached = offscreen_anchors.get(dom_weak_key);
  if (cached) return cached;
  var offscreen_anchor = create_anchor();
  offscreen_anchors.set(dom_weak_key, offscreen_anchor);
  return offscreen_anchor;
}
function each(node, flags, get_collection, get_key, render_fn, fallback_fn = null) {
  var anchor = node;
  var items = /* @__PURE__ */ new Map();
  var is_controlled = (flags & EACH_IS_CONTROLLED) !== 0;
  if (is_controlled) {
    var parent_node = (
      /** @type {Element} */
      node
    );
    anchor = /** @type {Text} */
    append_child(parent_node, create_anchor());
  }
  var fallback = null;
  var each_array = derived_safe_equal(() => {
    var collection = get_collection();
    return (
      /** @type {V[]} */
      is_array(collection) ? collection : collection == null ? [] : array_from(collection)
    );
  });
  var pending = /* @__PURE__ */ new Map();
  var first_run = true;
  function commit(batch) {
    if ((state2.effect.f & DESTROYED) !== 0) {
      return;
    }
    try {
      state2.pending.delete(batch);
      var array = get(each_array);
      state2.fallback = fallback;
      reconcile(state2, array, anchor, flags, get_key);
      if (fallback !== null) {
        if (array.length === 0) {
          if ((fallback.f & EFFECT_OFFSCREEN) === 0) {
            resume_effect(fallback);
          } else {
            fallback.f ^= EFFECT_OFFSCREEN;
            move(fallback, null, anchor);
          }
        } else {
          pause_effect(fallback, () => {
            fallback = null;
          });
        }
      }
    } finally {
    }
    destroy_unselected();
  }
  function discard(batch) {
    state2.pending.delete(batch);
    if ((state2.effect.f & DESTROYED) === 0) {
      destroy_unselected();
    }
  }
  function destroy_unselected() {
    var selected;
    var effect2 = state2.effect.last;
    while (effect2 !== null) {
      var prev = effect2.prev;
      if ((effect2.f & BRANCH_EFFECT) !== 0 && effect2 !== fallback) {
        if ((effect2.f & EFFECT_OFFSCREEN) === 0) break;
        selected ??= selected_effects(state2);
        if (!selected.has(effect2) && !is_outroing(state2, effect2)) {
          destroy_effect(effect2);
        }
      }
      effect2 = prev;
    }
  }
  var effect = block(() => {
    var array = (
      /** @type {V[]} */
      get(each_array)
    );
    var length = array.length;
    var keys = /* @__PURE__ */ new Set();
    var batch = (
      /** @type {Batch} */
      current_batch
    );
    var defer = should_defer_append();
    for (var index2 = 0; index2 < length; index2 += 1) {
      var value = array[index2];
      var key = get_key(value, index2);
      var item = first_run ? null : items.get(key);
      if (item) {
        if (item.v) internal_set(item.v, value);
        if (item.i) internal_set(item.i, index2);
        if (defer) {
          batch.unskip_effect(item.e);
        }
      } else {
        item = create_item(
          items,
          first_run ? anchor : get_offscreen_anchor(),
          value,
          key,
          index2,
          render_fn,
          flags,
          get_collection
        );
        if (!first_run) {
          item.e.f |= EFFECT_OFFSCREEN;
          if (defer) batch.unskip_new_effect(item.e);
        }
        items.set(key, item);
      }
      keys.add(key);
    }
    if (length === 0 && fallback_fn && !fallback) {
      if (first_run) {
        fallback = branch(() => fallback_fn(anchor));
      } else {
        fallback = branch(() => fallback_fn(get_offscreen_anchor()));
        fallback.f |= EFFECT_OFFSCREEN;
        if (defer) batch.unskip_new_effect(fallback);
      }
    }
    if (defer && fallback !== null) {
      if (length === 0) {
        batch.unskip_effect(fallback);
      } else {
        batch.skip_effect(fallback);
      }
    }
    if (length > keys.size) {
      {
        each_key_duplicate();
      }
    }
    if (!first_run) {
      pending.set(batch, keys);
      if (defer) {
        for (const [key2, item2] of items) {
          if (!keys.has(key2)) {
            batch.skip_effect(item2.e);
          }
        }
        batch.oncommit(commit);
        batch.ondiscard(discard);
      } else {
        commit(batch);
      }
    }
    get(each_array);
  });
  var state2 = { effect, flags, items, pending, outrogroups: null, fallback };
  first_run = false;
}
function skip_to_branch(effect) {
  while (effect !== null && (effect.f & BRANCH_EFFECT) === 0) {
    effect = effect.next;
  }
  return effect;
}
function reconcile(state2, array, anchor, flags, get_key) {
  var is_animated = (flags & EACH_IS_ANIMATED) !== 0;
  var length = array.length;
  var items = state2.items;
  var current = skip_to_branch(state2.effect.first);
  var seen;
  var prev = null;
  var to_animate;
  var matched = [];
  var stashed = [];
  var value;
  var key;
  var effect;
  var i;
  if (is_animated) {
    for (i = 0; i < length; i += 1) {
      value = array[i];
      key = get_key(value, i);
      effect = /** @type {EachItem} */
      items.get(key).e;
      if ((effect.f & EFFECT_OFFSCREEN) === 0) {
        effect.nodes?.a?.measure();
        (to_animate ??= /* @__PURE__ */ new Set()).add(effect);
      }
    }
  }
  for (i = 0; i < length; i += 1) {
    value = array[i];
    key = get_key(value, i);
    effect = /** @type {EachItem} */
    items.get(key).e;
    if (state2.outrogroups !== null) {
      for (const group of state2.outrogroups) {
        group.pending.delete(effect);
        group.done.delete(effect);
      }
    }
    if ((effect.f & INERT) !== 0) {
      resume_effect(effect);
      if (is_animated) {
        effect.nodes?.a?.unfix();
        (to_animate ??= /* @__PURE__ */ new Set()).delete(effect);
      }
    }
    if ((effect.f & EFFECT_OFFSCREEN) !== 0) {
      effect.f ^= EFFECT_OFFSCREEN;
      if (effect === current) {
        move(effect, null, anchor);
      } else {
        var next = prev ? prev.next : current;
        if (effect === state2.effect.last) {
          state2.effect.last = effect.prev;
        }
        if (effect.prev) effect.prev.next = effect.next;
        if (effect.next) effect.next.prev = effect.prev;
        link(state2, prev, effect);
        link(state2, effect, next);
        move(effect, next, anchor);
        prev = effect;
        matched = [];
        stashed = [];
        current = skip_to_branch(prev.next);
        continue;
      }
    }
    if (effect !== current) {
      if (seen !== void 0 && seen.has(effect)) {
        if (matched.length < stashed.length) {
          var start = stashed[0];
          var j;
          prev = start.prev;
          var a = matched[0];
          var b = matched[matched.length - 1];
          for (j = 0; j < matched.length; j += 1) {
            move(matched[j], start, anchor);
          }
          for (j = 0; j < stashed.length; j += 1) {
            seen.delete(stashed[j]);
          }
          link(state2, a.prev, b.next);
          link(state2, prev, a);
          link(state2, b, start);
          current = start;
          prev = b;
          i -= 1;
          matched = [];
          stashed = [];
        } else {
          seen.delete(effect);
          move(effect, current, anchor);
          link(state2, effect.prev, effect.next);
          link(state2, effect, prev === null ? state2.effect.first : prev.next);
          link(state2, prev, effect);
          prev = effect;
        }
        continue;
      }
      matched = [];
      stashed = [];
      while (current !== null && current !== effect) {
        (seen ??= /* @__PURE__ */ new Set()).add(current);
        stashed.push(current);
        current = skip_to_branch(current.next);
      }
      if (current === null) {
        continue;
      }
    }
    if ((effect.f & EFFECT_OFFSCREEN) === 0) {
      matched.push(effect);
    }
    prev = effect;
    current = skip_to_branch(effect.next);
  }
  if (state2.outrogroups !== null) {
    for (const group of state2.outrogroups) {
      if (group.pending.size === 0) {
        destroy_effects(state2, array_from(group.done));
        state2.outrogroups?.delete(group);
      }
    }
    if (state2.outrogroups.size === 0) {
      state2.outrogroups = null;
    }
  }
  if (current !== null || seen !== void 0) {
    var to_destroy = [];
    if (seen !== void 0) {
      for (effect of seen) {
        if ((effect.f & INERT) === 0) {
          to_destroy.push(effect);
        }
      }
    }
    while (current !== null) {
      if ((current.f & INERT) === 0 && current !== state2.fallback) {
        to_destroy.push(current);
      }
      current = skip_to_branch(current.next);
    }
    var destroy_length = to_destroy.length;
    if (destroy_length > 0) {
      var controlled_anchor = (flags & EACH_IS_CONTROLLED) !== 0 && length === 0 ? anchor : null;
      if (is_animated) {
        for (i = 0; i < destroy_length; i += 1) {
          var am = to_destroy[i].nodes?.a;
          am?.measure();
          am?.capture_size();
        }
        for (i = 0; i < destroy_length; i += 1) to_destroy[i].nodes?.a?.set_position();
        for (i = 0; i < destroy_length; i += 1) to_destroy[i].nodes?.a?.set_transform();
      }
      pause_effects(state2, to_destroy, controlled_anchor);
    }
  }
  if (is_animated) {
    queue_micro_task(() => {
      if (to_animate === void 0) return;
      for (effect of to_animate) {
        effect.nodes?.a?.apply();
      }
    });
  }
}
function create_item(items, anchor, value, key, index2, render_fn, flags, get_collection) {
  var v = (flags & EACH_ITEM_REACTIVE) !== 0 ? (flags & EACH_ITEM_IMMUTABLE) === 0 ? /* @__PURE__ */ mutable_source(value, false, false) : source(value) : null;
  var i = (flags & EACH_INDEX_REACTIVE) !== 0 ? source(index2) : null;
  return {
    v,
    i,
    e: branch(() => {
      render_fn(anchor, v ?? value, i ?? index2, get_collection);
      return () => {
        items.delete(key);
      };
    })
  };
}
function move(effect, next, anchor) {
  if (!effect.nodes) return;
  var node = effect.nodes.start;
  var end = effect.nodes.end;
  var dest = next && (next.f & EFFECT_OFFSCREEN) === 0 ? (
    /** @type {EffectNodes} */
    next.nodes.start
  ) : anchor;
  while (node !== null) {
    var next_node = (
      /** @type {TemplateNode} */
      get_next_sibling(node)
    );
    insert_before(dest, node);
    if (node === end) {
      return;
    }
    node = next_node;
  }
}
function link(state2, prev, next) {
  if (prev === null) {
    state2.effect.first = next;
  } else {
    prev.next = next;
  }
  if (next === null) {
    state2.effect.last = prev;
  } else {
    next.prev = prev;
  }
}
init_operations();
const PUBLIC_VERSION = "5";
if (typeof window !== "undefined") {
  ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(PUBLIC_VERSION);
}
export {
  BranchManager as B,
  append as a,
  set as b,
  comment as c,
  clsx as d,
  each as e,
  from_html as f,
  index as g,
  to_style as h,
  if_block as i,
  is as j,
  to_class as k,
  assign_nodes as l,
  proxy as p,
  state as s,
  text as t
};
