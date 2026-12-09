/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { F as hydrating, G as set_hydrate_node, a5 as append_child, a6 as create_anchor, I as hydrate_next, a7 as block, a8 as EACH_IS_CONTROLLED, H as get_first_child, g as get, a9 as read_hydration_instruction, aa as HYDRATION_START_ELSE, ab as skip_nodes, $ as set_hydrating, ac as should_defer_append, P as node_type, O as hydrate_node, Q as COMMENT_NODE, N as get_node_value, ad as HYDRATION_END, a3 as current_batch, ae as EFFECT_OFFSCREEN, af as branch, ag as each_key_duplicate, ah as derived_safe_equal, ai as is_array, aj as array_from, ak as EACH_ITEM_REACTIVE, al as EACH_ITEM_IMMUTABLE, am as EACH_INDEX_REACTIVE, an as DESTROYED, ao as resume_effect, ap as pause_effect, aq as INERT, ar as queue_micro_task, W as insert_before, as as BRANCH_EFFECT, at as destroy_effect, au as EACH_IS_ANIMATED, av as get_parent_node, aw as clear_text_content, ax as create_fragment, ay as move_effect, R as get_next_sibling } from "./mount.js";
import { t as internal_set, u as mutable_source, v as source } from "./button.js";
function index(_, i) {
  return i;
}
function pause_effects(state, to_destroy, controlled_anchor) {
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
              state.outrogroups
            );
            destroy_effects(state, array_from(group.done));
            groups.delete(group);
            if (groups.size === 0) {
              state.outrogroups = null;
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
    var fast_path = controlled_anchor !== null && state.pending.size === 0;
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
      state.items.clear();
    }
    destroy_effects(state, to_destroy, !fast_path);
  } else {
    group = {
      pending: new Set(to_destroy),
      done: new Set(done)
    };
    for (const effect of done) {
      group.pending.delete(effect);
    }
    (state.outrogroups ??= /* @__PURE__ */ new Set()).add(group);
  }
}
function selected_effects(state) {
  var selected = /* @__PURE__ */ new Set();
  for (const keys of state.pending.values()) {
    for (const key of keys) {
      selected.add(
        /** @type {EachItem} */
        state.items.get(key).e
      );
    }
  }
  return selected;
}
function destroy_effects(state, to_destroy, remove_dom = true) {
  var preserved_effects = state.pending.size > 0 ? selected_effects(state) : void 0;
  for (var i = 0; i < to_destroy.length; i++) {
    var e = to_destroy[i];
    if (preserved_effects?.has(e)) {
      e.f |= EFFECT_OFFSCREEN;
      const fragment = create_fragment();
      move_effect(e, fragment);
      if (e !== state.effect.last) {
        link(state, e.prev, e.next);
        link(state, state.effect.last, e);
        link(state, e, null);
      }
    } else {
      destroy_effect(to_destroy[i], remove_dom);
    }
  }
}
function is_outroing(state, effect) {
  if (state.outrogroups !== null) {
    for (const group of state.outrogroups) {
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
    anchor = hydrating ? set_hydrate_node(get_first_child(parent_node)) : (
      /** @type {Text} */
      append_child(parent_node, create_anchor())
    );
  }
  if (hydrating) {
    hydrate_next();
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
    if ((state.effect.f & DESTROYED) !== 0) {
      return;
    }
    try {
      state.pending.delete(batch);
      var array = get(each_array);
      state.fallback = fallback;
      reconcile(state, array, anchor, flags, get_key);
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
    state.pending.delete(batch);
    if ((state.effect.f & DESTROYED) === 0) {
      destroy_unselected();
    }
  }
  function destroy_unselected() {
    var selected;
    var effect2 = state.effect.last;
    while (effect2 !== null) {
      var prev = effect2.prev;
      if ((effect2.f & BRANCH_EFFECT) !== 0 && effect2 !== fallback) {
        if ((effect2.f & EFFECT_OFFSCREEN) === 0) break;
        selected ??= selected_effects(state);
        if (!selected.has(effect2) && !is_outroing(state, effect2)) {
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
    let mismatch = false;
    if (hydrating) {
      var is_else = read_hydration_instruction(anchor) === HYDRATION_START_ELSE;
      if (is_else !== (length === 0)) {
        anchor = skip_nodes();
        set_hydrate_node(anchor);
        set_hydrating(false);
        mismatch = true;
      }
    }
    var keys = /* @__PURE__ */ new Set();
    var batch = (
      /** @type {Batch} */
      current_batch
    );
    var defer = should_defer_append();
    for (var index2 = 0; index2 < length; index2 += 1) {
      if (hydrating && node_type(hydrate_node) === COMMENT_NODE && get_node_value(hydrate_node) === HYDRATION_END) {
        anchor = /** @type {Comment} */
        hydrate_node;
        mismatch = true;
        set_hydrating(false);
      }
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
    if (hydrating && length > 0) {
      set_hydrate_node(skip_nodes());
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
    if (mismatch) {
      set_hydrating(true);
    }
    get(each_array);
  });
  var state = { effect, flags, items, pending, outrogroups: null, fallback };
  first_run = false;
  if (hydrating) {
    anchor = hydrate_node;
  }
}
function skip_to_branch(effect) {
  while (effect !== null && (effect.f & BRANCH_EFFECT) === 0) {
    effect = effect.next;
  }
  return effect;
}
function reconcile(state, array, anchor, flags, get_key) {
  var is_animated = (flags & EACH_IS_ANIMATED) !== 0;
  var length = array.length;
  var items = state.items;
  var current = skip_to_branch(state.effect.first);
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
    if (state.outrogroups !== null) {
      for (const group of state.outrogroups) {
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
        if (effect === state.effect.last) {
          state.effect.last = effect.prev;
        }
        if (effect.prev) effect.prev.next = effect.next;
        if (effect.next) effect.next.prev = effect.prev;
        link(state, prev, effect);
        link(state, effect, next);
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
          link(state, a.prev, b.next);
          link(state, prev, a);
          link(state, b, start);
          current = start;
          prev = b;
          i -= 1;
          matched = [];
          stashed = [];
        } else {
          seen.delete(effect);
          move(effect, current, anchor);
          link(state, effect.prev, effect.next);
          link(state, effect, prev === null ? state.effect.first : prev.next);
          link(state, prev, effect);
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
  if (state.outrogroups !== null) {
    for (const group of state.outrogroups) {
      if (group.pending.size === 0) {
        destroy_effects(state, array_from(group.done));
        state.outrogroups?.delete(group);
      }
    }
    if (state.outrogroups.size === 0) {
      state.outrogroups = null;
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
      if ((current.f & INERT) === 0 && current !== state.fallback) {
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
      pause_effects(state, to_destroy, controlled_anchor);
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
  var v = (flags & EACH_ITEM_REACTIVE) !== 0 ? (flags & EACH_ITEM_IMMUTABLE) === 0 ? mutable_source(value, false, false) : source(value) : null;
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
function link(state, prev, next) {
  if (prev === null) {
    state.effect.first = next;
  } else {
    prev.next = next;
  }
  if (next === null) {
    state.effect.last = prev;
  } else {
    next.prev = prev;
  }
}
export {
  each as e,
  index as i
};
