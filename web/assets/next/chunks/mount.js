/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
const DEV = false;
var is_array = Array.isArray;
var index_of = Array.prototype.indexOf;
var includes = Array.prototype.includes;
var array_from = Array.from;
var define_property = Object.defineProperty;
var get_descriptor = Object.getOwnPropertyDescriptor;
var get_descriptors = Object.getOwnPropertyDescriptors;
var object_prototype = Object.prototype;
var array_prototype = Array.prototype;
var get_prototype_of = Object.getPrototypeOf;
var is_extensible = Object.isExtensible;
const noop = () => {
};
function run_all(arr) {
  for (var i = 0; i < arr.length; i++) {
    arr[i]();
  }
}
function deferred() {
  var resolve;
  var reject;
  var promise = new Promise((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
function to_array(value, n) {
  if (Array.isArray(value)) {
    return value;
  }
  if (n === void 0) {
    return Array.from(value);
  }
  if (!(Symbol.iterator in Object(value))) {
    const length = Math.min(
      n,
      /** @type {ArrayLike<T>} */
      value.length
    );
    return Array.from({ length }, (_, i) => (
      /** @type {ArrayLike<T>} */
      value[i]
    ));
  }
  const array = [];
  for (
    const element of
    /** @type {Iterable<T>} */
    value
  ) {
    array.push(element);
    if (array.length === n) break;
  }
  return array;
}
const DERIVED = 1 << 1;
const EFFECT = 1 << 2;
const RENDER_EFFECT = 1 << 3;
const MANAGED_EFFECT = 1 << 24;
const BLOCK_EFFECT = 1 << 4;
const BRANCH_EFFECT = 1 << 5;
const ROOT_EFFECT = 1 << 6;
const BOUNDARY_EFFECT = 1 << 7;
const PAUSED = 1 << 8;
const CONNECTED = 1 << 9;
const CLEAN = 1 << 10;
const DIRTY = 1 << 11;
const MAYBE_DIRTY = 1 << 12;
const INERT = 1 << 13;
const DESTROYED = 1 << 14;
const REACTION_RAN = 1 << 15;
const DESTROYING = 1 << 25;
const EFFECT_TRANSPARENT = 1 << 16;
const EAGER_EFFECT = 1 << 17;
const HEAD_EFFECT = 1 << 18;
const EFFECT_PRESERVED = 1 << 19;
const USER_EFFECT = 1 << 20;
const EFFECT_OFFSCREEN = 1 << 25;
const REACTION_IS_UPDATING = 1 << 21;
const ASYNC = 1 << 22;
const ERROR_VALUE = 1 << 23;
const HAS_ABORT_CONTROLLER = 1 << 27;
const ASSIGNED = 1 << 26;
const STATE_SYMBOL = /* @__PURE__ */ Symbol("$state");
const COMPONENT_SYMBOL = /* @__PURE__ */ Symbol("component");
const LEGACY_PROPS = /* @__PURE__ */ Symbol("legacy props");
const ATTRIBUTES_CACHE = /* @__PURE__ */ Symbol("attributes");
const CLASS_CACHE = /* @__PURE__ */ Symbol("class");
const STYLE_CACHE = /* @__PURE__ */ Symbol("style");
const TEXT_CACHE = /* @__PURE__ */ Symbol("text");
const FORM_RESET_HANDLER = /* @__PURE__ */ Symbol("form reset");
const HMR_ANCHOR = /* @__PURE__ */ Symbol("hmr anchor");
const IS_XHTML = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
const TEXT_NODE = 3;
const COMMENT_NODE = 8;
const EACH_ITEM_REACTIVE = 1;
const EACH_INDEX_REACTIVE = 1 << 1;
const EACH_IS_CONTROLLED = 1 << 2;
const EACH_IS_ANIMATED = 1 << 3;
const EACH_ITEM_IMMUTABLE = 1 << 4;
const PROPS_IS_IMMUTABLE = 1;
const PROPS_IS_UPDATED = 1 << 2;
const PROPS_IS_BINDABLE = 1 << 3;
const PROPS_IS_LAZY_INITIAL = 1 << 4;
const TEMPLATE_FRAGMENT = 1;
const HYDRATION_START = "[";
const HYDRATION_START_ELSE = "[!";
const HYDRATION_START_FAILED = "[?";
const HYDRATION_END = "]";
const HYDRATION_ERROR = {};
const UNINITIALIZED = /* @__PURE__ */ Symbol("uninitialized");
const NAMESPACE_HTML = "http://www.w3.org/1999/xhtml";
const NAMESPACE_SVG = "http://www.w3.org/2000/svg";
const NAMESPACE_MATHML = "http://www.w3.org/1998/Math/MathML";
const ATTACHMENT_KEY = "@attach";
function derived_inert() {
  {
    console.warn(`https://svelte.dev/e/derived_inert`);
  }
}
function hydration_mismatch(location2) {
  {
    console.warn(`https://svelte.dev/e/hydration_mismatch`);
  }
}
function select_multiple_invalid_value() {
  {
    console.warn(`https://svelte.dev/e/select_multiple_invalid_value`);
  }
}
function svelte_boundary_reset_noop() {
  {
    console.warn(`https://svelte.dev/e/svelte_boundary_reset_noop`);
  }
}
let hydrating = false;
function set_hydrating(value) {
  hydrating = value;
}
let hydrate_node;
function set_hydrate_node(node) {
  if (node === null) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return hydrate_node = node;
}
function hydrate_next() {
  return set_hydrate_node(/* @__PURE__ */ get_next_sibling(hydrate_node));
}
function reset(node) {
  if (!hydrating) return;
  if (/* @__PURE__ */ get_next_sibling(hydrate_node) !== null) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  hydrate_node = node;
}
function next(count = 1) {
  if (hydrating) {
    var i = count;
    var node = hydrate_node;
    while (i--) {
      node = /** @type {TemplateNode} */
      /* @__PURE__ */ get_next_sibling(node);
    }
    hydrate_node = node;
  }
}
function skip_nodes(remove = true) {
  var depth = 0;
  var node = hydrate_node;
  while (true) {
    if (node_type(node) === COMMENT_NODE) {
      var data = get_node_value(node) ?? "";
      if (data === HYDRATION_END) {
        if (depth === 0) return node;
        depth -= 1;
      } else if (data === HYDRATION_START || data === HYDRATION_START_ELSE || // "[?" followed by the serialized error, for failed boundaries
      data.startsWith(HYDRATION_START_FAILED) || // "[1", "[2", etc. for if blocks
      data[0] === "[" && !isNaN(Number(data.slice(1)))) {
        depth += 1;
      }
    }
    var next2 = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ get_next_sibling(node)
    );
    if (remove) remove_node(node);
    node = next2;
  }
}
function read_hydration_instruction(node) {
  if (!node || node_type(node) !== COMMENT_NODE) {
    hydration_mismatch();
    throw HYDRATION_ERROR;
  }
  return get_node_value(node) ?? "";
}
function equals(value) {
  return value === this.v;
}
function safe_not_equal(a, b) {
  return a != a ? b == b : a !== b || a !== null && typeof a === "object" || typeof a === "function";
}
function safe_equals(value) {
  return !safe_not_equal(value, this.v);
}
function each_key_duplicate(a, b, value) {
  {
    throw new Error(`https://svelte.dev/e/each_key_duplicate`);
  }
}
function effect_in_teardown(rune) {
  {
    throw new Error(`https://svelte.dev/e/effect_in_teardown`);
  }
}
function effect_in_unowned_derived() {
  {
    throw new Error(`https://svelte.dev/e/effect_in_unowned_derived`);
  }
}
function effect_orphan(rune) {
  {
    throw new Error(`https://svelte.dev/e/effect_orphan`);
  }
}
function effect_update_depth_exceeded() {
  {
    throw new Error(`https://svelte.dev/e/effect_update_depth_exceeded`);
  }
}
function invalid_bundler_config() {
  {
    throw new Error(`https://svelte.dev/e/invalid_bundler_config`);
  }
}
function props_invalid_value(key) {
  {
    throw new Error(`https://svelte.dev/e/props_invalid_value`);
  }
}
function state_descriptors_fixed() {
  {
    throw new Error(`https://svelte.dev/e/state_descriptors_fixed`);
  }
}
function state_prototype_fixed() {
  {
    throw new Error(`https://svelte.dev/e/state_prototype_fixed`);
  }
}
function state_unsafe_mutation() {
  {
    throw new Error(`https://svelte.dev/e/state_unsafe_mutation`);
  }
}
function svelte_boundary_reset_onerror() {
  {
    throw new Error(`https://svelte.dev/e/svelte_boundary_reset_onerror`);
  }
}
let async_mode_flag = false;
let tracing_mode_flag = false;
let custom_renderers_flag = false;
let micro_tasks = [];
function run_micro_tasks() {
  var tasks = micro_tasks;
  micro_tasks = [];
  run_all(tasks);
}
function queue_micro_task(fn) {
  if (micro_tasks.length === 0 && !is_flushing_sync) {
    var tasks = micro_tasks;
    queueMicrotask(() => {
      if (tasks === micro_tasks) run_micro_tasks();
    });
  }
  micro_tasks.push(fn);
}
function flush_tasks() {
  while (micro_tasks.length > 0) {
    run_micro_tasks();
  }
}
const STATUS_MASK = -7169;
function set_signal_status(signal, status) {
  signal.f = signal.f & STATUS_MASK | status;
}
function update_derived_status(derived2) {
  if ((derived2.f & CONNECTED) !== 0 || derived2.edges === null) {
    set_signal_status(derived2, CLEAN);
  } else {
    set_signal_status(derived2, MAYBE_DIRTY);
  }
}
let component_context = null;
function set_component_context(context) {
  component_context = context;
}
function push(props, runes = false, fn) {
  component_context = {
    p: component_context,
    i: false,
    c: null,
    e: null,
    s: props,
    x: null,
    r: (
      /** @type {Effect} */
      active_effect
    ),
    l: null
  };
}
function pop(component) {
  var context = (
    /** @type {ComponentContext} */
    component_context
  );
  var effects = context.e;
  if (effects !== null) {
    context.e = null;
    for (var fn of effects) {
      create_user_effect(fn);
    }
  }
  context.i = true;
  component_context = context.p;
  return mark_as_component(component);
}
function mark_as_component(component = {}) {
  define_property(component, COMPONENT_SYMBOL, { value: true });
  return component;
}
function is_runes() {
  return true;
}
let current_renderer = null;
function flatten(blockers, sync, async, fn) {
  var deriveds = sync.map(derived);
  {
    fn(deriveds);
    return;
  }
}
function merge_target(batch) {
  while (batch.merged !== null) batch = batch.merged;
  return batch;
}
// @__NO_SIDE_EFFECTS__
function derived(fn) {
  var flags2 = DERIVED | DIRTY;
  if (active_effect !== null) {
    active_effect.f |= EFFECT_PRESERVED;
  }
  const signal = {
    ctx: component_context,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals,
    f: flags2,
    fn,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      UNINITIALIZED
    ),
    wv: 0,
    parent: active_effect,
    ac: null
  };
  return signal;
}
const OBSOLETE = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function user_derived(fn) {
  const d = /* @__PURE__ */ derived(fn);
  push_reaction_value(d);
  return d;
}
// @__NO_SIDE_EFFECTS__
function derived_safe_equal(fn) {
  const signal = /* @__PURE__ */ derived(fn);
  signal.equals = safe_equals;
  return signal;
}
function destroy_derived_effects(derived2) {
  var effects = derived2.effects;
  if (effects !== null) {
    derived2.effects = null;
    for (var i = 0; i < effects.length; i += 1) {
      destroy_effect(
        /** @type {Effect} */
        effects[i]
      );
    }
  }
}
function execute_derived(derived2) {
  var prev_active_effect = active_effect;
  var parent = derived2.parent;
  if (!is_destroying_effect && parent !== null && derived2.v !== UNINITIALIZED && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (parent.f & (DESTROYED | INERT)) !== 0) {
    derived_inert();
    update_derived_status(derived2);
    return derived2.v;
  }
  set_active_effect(parent);
  try {
    destroy_derived_effects(derived2);
    return update_reaction(derived2);
  } finally {
    set_active_effect(prev_active_effect);
  }
}
function update_derived(signal) {
  var derived2 = (
    /** @type {Derived} */
    signal
  );
  if (!is_dirty(derived2)) return;
  var records = view_batch?.records;
  var record = records?.get(derived2);
  if (record !== void 0 && is_current(record.deps, record.dv)) {
    records.delete(derived2);
    promote_record(derived2, record);
  } else {
    execute_derived(derived2);
  }
}
function get_view(derived2) {
  var cache = (
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    view_cache
  );
  var entry = cache.get(derived2);
  if (entry !== void 0) return entry;
  if (derived_checks !== null && (derived2.f & CONNECTED) === 0) {
    entry = get_view_check(derived2);
    if (entry !== void 0) return entry;
  }
  var checks_version = derived_checks_version;
  var batch = (
    /** @type {Batch} */
    view_batch
  );
  var written = (
    /** @type {Map<Value, BatchValue>} */
    batch_values.get(derived2)
  );
  var held = written ?? derived2;
  var assigned = written === void 0 ? (derived2.f & ASSIGNED) !== 0 : written.assigned;
  var record = (
    /** @type {DerivedRecord | undefined} */
    batch.get_record(derived2)
  );
  if (assigned && !changed_since((record ?? derived2).deps, held.wv)) {
    entry = held;
  } else if (record !== void 0 && is_current(record.deps, record.dv)) {
    entry = record;
  } else if (written === void 0 && !assigned && derived2.dv !== null && is_current(derived2.deps, derived2.dv)) {
    entry = derived2;
  } else {
    execute_derived(derived2);
    entry = /** @type {DerivedRecord | undefined} */
    batch.records?.get(derived2) ?? derived2;
  }
  if ((derived2.f & CONNECTED) !== 0) {
    cache.set(derived2, entry);
  } else if (derived_checks !== null) {
    set_view_check(derived2, entry, checks_version);
  }
  return entry;
}
function freeze_derived_effects(derived2) {
  if (derived2.effects === null) return;
  for (const e of derived2.effects) {
    if (e.teardown || (e.f & HAS_ABORT_CONTROLLER) !== 0) {
      e.teardown?.();
      if (e.fn !== null) e.teardown = noop;
      remove_reactions(e);
      destroy_effect_children(e);
    }
  }
}
function unfreeze_derived_effects(derived2) {
  if (derived2.effects === null) return;
  for (const e of derived2.effects) {
    if (e.teardown && e.fn !== null) {
      update_effect(e);
    }
  }
}
let first_batch = null;
let last_batch = null;
let current_batch = null;
let processing_batch = null;
let teardown_context = null;
function set_teardown_context(context) {
  teardown_context = context;
}
function push_teardown_context(values) {
  var context = teardown_context = {
    reverted_values: new Map(teardown_context?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: teardown_context
  };
  for (const [source2, value] of values ?? []) context.reverted_values.set(source2, value);
  return context;
}
function teardown_write(source2) {
  for (var context = teardown_context; context !== null; context = context.parent) {
    context.reverted_values.delete(source2);
    context.derived_cache.clear();
  }
}
let batch_values = null;
let view_cache = null;
let view_batch = null;
let last_scheduled_effect = null;
var rebases = /* @__PURE__ */ new Set();
const pending_boundaries = /* @__PURE__ */ new Set();
let is_flushing_sync = false;
let collected_effects = null;
let legacy_updates = null;
var flush_count = 0;
var seen = null;
var count_deps = 0;
let uid = 1;
let last_processed = null;
class Batch {
  id = uid++;
  /** True as soon as `#process` was called */
  started = false;
  linked = true;
  /** @type {Batch | null} */
  prev = null;
  /** @type {Batch | null} */
  next = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values (and their versions) of any sources that are updated in this batch,
   * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
   * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
   * the value is an error
   * @type {Map<Value, BatchValue>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
   * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
   * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
   * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
   * @type {Map<Value, BatchValue>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * Results of reactions that belong to this batch rather than to the real world:
   * deriveds evaluated in this batch's view of the world with values that are not the
   * latest ones, and block/async effects that ran while this batch was processed.
   * Effect records become global state when the batch commits (see `promote_record`)
   * @type {Map<Reaction, BatchRecord> | null}
   */
  records = null;
  /**
   * Earlier batches whose changes are part of this batch's view of the world, because
   * they intersect with it (this batch will be merged into them, see `#merge`)
   * @type {Batch[]}
   */
  folded = [];
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
   * Each callback maps to the writes that apply in the teardowns it causes, if it was added
   * while block effects re-ran eagerly (see `eager_block_writes`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
   */
  #commit_callbacks = /* @__PURE__ */ new Map();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * (see `#commit_callbacks`)
   * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
   */
  #discard_callbacks = /* @__PURE__ */ new Map();
  /**
   * Async effects that are currently in flight
   * @type {Map<Effect, number>}
   */
  #pending = /* @__PURE__ */ new Map();
  /**
   * Effects whose async work settled, waiting to be removed from `#pending`
   * when this batch starts processing (so another batch flushing first doesn't
   * treat this batch's boundary work as rendered before it flushes)
   * @type {Effect[]}
   */
  #decremented = [];
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #deferred = null;
  /**
   * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
   * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
   * was deferred because it has pending work (see `#defer_effects`)
   * @type {Map<Effect, number>}
   */
  #unprocessed = /* @__PURE__ */ new Map();
  /**
   * Effects that were scheduled in this batch but not yet 'resolved' into the
   * root effects that need to be flushed. Resolving — the upwards traversal that
   * marks the path to each effect on the shared effect tree (see #resolve) — is
   * deferred until the batch is processed, so that the markers are created and
   * consumed within a single traversal. Scheduling into other batches (which can
   * happen concurrently, e.g. while a batch is committed) can therefore never
   * observe (and be confused by) this batch's markers.
   * May contain duplicates — deduplication happens during resolving
   * @type {Effect[]}
   */
  #scheduled = [];
  /**
   * Branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `#process`
   * @type {Set<Effect>}
   */
  #skipped_branches = /* @__PURE__ */ new Set();
  /**
   * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
   * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
   * @type {Set<Effect>}
   */
  #unskipped_branches = /* @__PURE__ */ new Set();
  is_fork = false;
  /**
   * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
   * continues as part of that one
   * @type {Batch | null}
   */
  merged = null;
  /**
   * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
   * Requests belong to this batch because a synchronous derived can abort outside traversal,
   * before an unrelated batch is processed (e.g. a fork being committed).
   * @type {Set<Batch>}
   */
  merge_requests = /* @__PURE__ */ new Set();
  #committed = false;
  #decrement_queued = false;
  constructor() {
    if (last_batch === null) {
      first_batch = last_batch = this;
    } else {
      last_batch.next = this;
      this.prev = last_batch;
    }
    last_batch = this;
  }
  #is_deferred() {
    return false;
  }
  /**
   * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
   * @param {Effect} effect
   */
  #skips(effect2) {
    return this.#skipped_branches.has(effect2) || (effect2.f & EFFECT_OFFSCREEN) !== 0 && !this.#unskipped_branches.has(effect2);
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(effect2) {
    for (var e = (
      /** @type {Effect | null} */
      effect2
    ); e !== null; e = e.parent) {
      if (this.#skips(e)) return true;
    }
    return false;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(effect2, root2 = null) {
    return false;
  }
  /**
   * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
   * @param {Effect} root
   */
  is_boundary_ready(root2) {
    return true;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(effect2) {
    this.#skipped_branches.add(effect2);
    this.#unskipped_branches.delete(effect2);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(effect2) {
    if (this.#skipped_branches.delete(effect2) || !this.#unskipped_branches.has(effect2) && ((effect2.f & EFFECT_OFFSCREEN) !== 0 || this.folded.some((batch) => batch.#skipped_branches.has(effect2)))) {
      this.revalidate_branch(effect2);
    }
    this.#unskipped_branches.add(effect2);
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(effect2) {
    this.#unskipped_branches.add(effect2);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(effect2) {
    for (var e = effect2.first; e !== null; e = e.next) {
      var flags2 = e.f;
      if ((flags2 & (DESTROYED | INERT)) === 0 && !this.#skips(e)) {
        if ((flags2 & (BRANCH_EFFECT | ROOT_EFFECT | EAGER_EFFECT)) === 0 && e.fn !== null) {
          this.schedule(e, MAYBE_DIRTY);
        }
        this.revalidate_branch(e);
      }
    }
  }
  /**
   * Convert the effects that were scheduled in this batch into the root effects
   * that need to be traversed, marking the path to each effect (by clearing the
   * `CLEAN` flag on ancestor branches) so that the traversal can find them.
   * This happens right before traversal rather than at scheduling time, so that
   * the markers left on the (shared) effect tree are created and consumed within
   * a single traversal — scheduling into other batches can never observe them
   * @returns {Effect[]}
   */
  #resolve() {
    var roots = [];
    for (const effect2 of this.#scheduled) {
      if ((effect2.f & DESTROYED) !== 0 || (effect2.f & (DIRTY | MAYBE_DIRTY)) === 0) continue;
      var e = effect2;
      var covered = false;
      while (e.parent !== null) {
        e = e.parent;
        var flags2 = e.f;
        if ((flags2 & (ROOT_EFFECT | BRANCH_EFFECT)) !== 0) {
          if ((flags2 & CLEAN) === 0) {
            covered = true;
            break;
          }
          e.f ^= CLEAN;
        }
      }
      if (!covered) {
        roots.push(e);
      }
    }
    this.#scheduled = [];
    return roots;
  }
  #process() {
    var batch = this;
    while (batch !== null) {
      batch = batch.#process_step();
    }
  }
  /**
   * Processes this batch and returns the batch that needs to be processed next, if any
   * @returns {Batch | null}
   */
  #process_step() {
    current_batch = processing_batch = this;
    if (this.#decremented.length > 0) {
      for (const effect2 of this.#decremented) {
        var count = this.#pending.get(effect2) ?? 0;
        if (count <= 1) {
          this.#pending.delete(effect2);
        } else {
          this.#pending.set(effect2, count - 1);
        }
      }
      this.#decremented.length = 0;
    }
    teardown_context?.derived_cache.clear();
    this.started = true;
    last_processed = this.id;
    if (this.#unprocessed.size > 0) {
      for (const [e, status] of this.#unprocessed) this.#add(e, status);
      this.#unprocessed.clear();
    }
    this.activate();
    var effects = collected_effects = [];
    var render_effects = [];
    var updates = legacy_updates = [];
    while (this.#scheduled.length > 0) {
      if (flush_count++ > 1e3) {
        this.#unlink();
        infinite_loop_guard();
      }
      for (const root2 of this.#resolve()) {
        try {
          this.#traverse(root2, effects, render_effects);
        } catch (e) {
          reset_branch(root2, true);
          if (!this.#is_deferred()) this.discard();
          throw e;
        }
      }
      if (this.#scheduled.length > 0) {
        for (const effect2 of render_effects) this.#scheduled.push(effect2);
        for (const effect2 of effects) this.#scheduled.push(effect2);
        render_effects.length = 0;
        effects.length = 0;
      }
    }
    current_batch = null;
    if (updates.length > 0) {
      var batch = Batch.ensure();
      for (const e of updates) {
        if ((e.f & CLEAN) === 0) batch.schedule(e, MAYBE_DIRTY);
      }
    }
    collected_effects = null;
    legacy_updates = null;
    if (this.merge_requests.size > 0) {
      const sorted = Array.from(this.merge_requests, merge_target).filter((batch2) => batch2 !== this && batch2.linked && !batch2.is_fork).sort((a, b) => a.id - b.id);
      this.merge_requests.clear();
      if (sorted.length > 0) {
        this.#defer_effects(render_effects);
        this.#defer_effects(effects);
        var target = this;
        var i = sorted.length;
        while (i--) {
          var earlier = sorted[i];
          if (earlier === target) continue;
          earlier.#merge(target);
          target = earlier;
        }
        return target;
      }
    }
    if (this.#is_deferred()) {
      this.#defer_effects(render_effects);
      this.#defer_effects(effects);
      for (const e of this.#skipped_branches) {
        reset_branch(e);
      }
      if (updates.length > 0) {
        return (
          /** @type {Batch} */
          /** @type {unknown} */
          current_batch
        );
      }
      return null;
    }
    const earlier_batch = this.#find_earlier_batch();
    if (earlier_batch) {
      this.#defer_effects(render_effects);
      this.#defer_effects(effects);
      earlier_batch.#merge(this);
      return earlier_batch;
    }
    this.#release_records(true);
    this.#run_callbacks(this.#commit_callbacks);
    var was_flushing_effects = is_flushing_effects;
    var previous_captured_writes = captured_writes;
    try {
      is_flushing_effects = true;
      var earlier_writes = flush_queued_effects(render_effects);
      if (custom_renderers_flag && before_effects !== null) ;
      flush_queued_effects(effects, earlier_writes);
    } finally {
      is_flushing_effects = was_flushing_effects;
      captured_writes = previous_captured_writes;
    }
    this.#deferred?.resolve();
    var next_batch = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      current_batch
    );
    if (this.#pending.size === 0 && (this.#scheduled.length === 0 || next_batch !== null)) {
      this.#unlink();
    }
    if (next_batch !== null) {
      if (teardown_context !== null) {
        for (const [source2, snapshot] of teardown_context.reverted_values) {
          if (next_batch.previous.get(source2)?.wv !== snapshot.wv) {
            teardown_context.reverted_values.delete(source2);
          }
        }
      }
    }
    return next_batch;
  }
  /**
   * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
   * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
   * of their dependencies differ from the ones they last saw (in this batch's view of the world)
   * @param {Iterable<Source>} sources
   */
  #revalidate(sources) {
    return;
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #traverse(root2, effects, render_effects) {
    root2.f ^= CLEAN;
    var effect2 = root2.first;
    while (effect2 !== null) {
      var flags2 = effect2.f;
      var is_branch = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) !== 0;
      var is_skippable_branch = is_branch && (flags2 & CLEAN) !== 0;
      var skip = is_skippable_branch || (flags2 & (INERT | EAGER_EFFECT)) !== 0 || this.#skips(effect2);
      if (!skip && effect2.fn !== null) {
        if (is_branch) {
          effect2.f ^= CLEAN;
        } else if ((flags2 & EFFECT) !== 0) {
          effects.push(effect2);
        } else if (is_dirty(effect2)) {
          update_effect(effect2);
        }
        var child2 = effect2.first;
        if (child2 !== null) {
          effect2 = child2;
          continue;
        }
      }
      while (effect2 !== null) {
        var next2 = effect2.next;
        if (next2 !== null) {
          effect2 = next2;
          break;
        }
        effect2 = effect2.parent;
      }
    }
  }
  #find_earlier_batch() {
    for (var batch = this.prev; batch !== null; batch = batch.prev) {
      if (!batch.is_fork && this.#intersects(batch)) return batch;
    }
    return null;
  }
  /** @param {Batch} batch */
  #intersects(batch) {
    for (const source2 of this.current.keys()) {
      if (batch.current.has(source2)) return true;
    }
    return false;
  }
  /**
   * Take over the writes of a later batch that depends on this one, because it finished first
   * or aborted one of this batch's runs.
   * Values it produced (async results, deriveds) remain valid; block effects select their
   * branches again for this batch, if needed (their selections are keyed by batch)
   * @param {Batch} batch
   */
  #merge(batch) {
    for (const target of batch.merge_requests) this.merge_requests.add(target);
    batch.merge_requests.clear();
    for (const [source2, entry] of batch.current) {
      if (!this.previous.has(source2)) {
        const previous = batch.previous.get(source2);
        if (previous) this.previous.set(source2, previous);
      }
      this.current.set(source2, entry);
    }
    for (const [effect2, deferred2] of batch.async_deriveds) {
      const d = this.async_deriveds.get(effect2);
      if (d && d !== deferred2) deferred2.promise.then(d.resolve, d.reject);
      this.async_deriveds.set(effect2, deferred2);
    }
    for (const [reaction, record] of batch.records ?? []) {
      if ((reaction.f & BLOCK_EFFECT) === 0) {
        this.records?.get(reaction);
        (this.records ??= /* @__PURE__ */ new Map()).set(reaction, record);
        batch.records?.delete(reaction);
      }
    }
    batch.async_deriveds.clear();
    if (batch.#pending.size > 0) {
      for (const [effect2, count] of batch.#pending) {
        this.#pending.set(effect2, (this.#pending.get(effect2) ?? 0) + count);
      }
      batch.#pending.clear();
    }
    if (batch.#decremented.length > 0) {
      for (const effect2 of batch.#decremented) {
        this.#decremented.push(effect2);
      }
      batch.#decremented.length = 0;
    }
    if (batch.#unprocessed.size > 0) {
      for (const [effect2, status] of batch.#unprocessed) {
        this.#add_dirty_effect(effect2, status);
      }
      batch.#unprocessed.clear();
    }
    const discard = () => batch.discard();
    this.oncommit(discard);
    this.ondiscard(discard);
    batch.merged = this;
    batch.#unlink();
  }
  /**
   * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  #add_dirty_effect(effect2, status) {
    if (status === DIRTY || this.#unprocessed.get(effect2) !== DIRTY) {
      this.#unprocessed.set(effect2, status);
    }
  }
  /**
   * @param {Effect[]} effects
   */
  #defer_effects(effects) {
    for (var i = 0; i < effects.length; i += 1) {
      var effect2 = effects[i];
      var status = effect2.f & (DIRTY | MAYBE_DIRTY);
      if (status !== 0) {
        this.#add_dirty_effect(effect2, effect2.dv === null ? MAYBE_DIRTY : status);
        set_signal_status(effect2, CLEAN);
      }
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(source2, value, same, error = false, updated_during_traversal = null) {
    var previous = this.previous.get(source2);
    var later = later_writer(this, source2);
    if (previous === void 0) {
      previous = later?.previous.get(source2);
      if (previous === void 0 && (source2.v !== UNINITIALIZED || (source2.f & (DERIVED | ASYNC)) === 0)) {
        previous = {
          v: source2.v,
          wv: source2.wv,
          e: (source2.f & ERROR_VALUE) !== 0,
          assigned: (source2.f & ASSIGNED) !== 0
        };
      }
      if (previous !== void 0) this.previous.set(source2, previous);
    }
    if (is_destroying_effect) {
      teardown_write(source2);
    } else if (previous !== void 0) {
      teardown_context?.reverted_values.set(source2, previous);
      teardown_context?.derived_cache.clear();
    }
    var entry = {
      v: value,
      wv: same ? source2.wv : increment_write_version(),
      e: error,
      // a write to a derived is an assignment
      assigned: (source2.f & DERIVED) !== 0,
      async: (source2.f & ASYNC) !== 0
    };
    this.current.set(source2, entry);
    if (is_flushing_effects) {
      (captured_writes ??= /* @__PURE__ */ new Set()).add(source2);
    }
    batch_values?.set(source2, entry);
    if (same) invalidate_derived_checks();
    view_cache?.delete(
      /** @type {Derived} */
      source2
    );
    if (!this.is_fork && later !== null) later.previous.set(source2, entry);
    if (!this.is_fork && !same && later === null) {
      apply(source2, entry);
    }
    if (!same) {
      seen = null;
      count_deps = 0;
      this.mark(source2, DIRTY, updated_during_traversal);
      seen = null;
    }
  }
  deactivate() {
    current_batch = processing_batch = batch_values = view_cache = view_batch = null;
  }
  flush() {
    var context = push_teardown_context(this.previous);
    try {
      this.#process();
      if (rebases.size > 0) {
        for (const batch of rebases) {
          rebases.delete(batch);
          if (batch.linked && !batch.#decrement_queued) {
            batch.#process();
          }
        }
      }
    } finally {
      flush_count = 0;
      last_scheduled_effect = null;
      collected_effects = null;
      legacy_updates = null;
      teardown_context = context.parent;
      this.deactivate();
    }
  }
  discard() {
    this.#run_callbacks(this.#discard_callbacks);
    for (const deferred2 of this.async_deriveds.values()) {
      deferred2.reject(OBSOLETE);
    }
    this.#unlink();
    this.#deferred?.resolve();
  }
  #commit() {
    return;
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
    return;
  }
  /**
   * @param {Effect} effect
   */
  increment(effect2) {
    return;
  }
  /**
   * @param {Effect} effect
   */
  decrement(effect2) {
    return;
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(fn) {
    this.#commit_callbacks.set(fn, eager_block_writes?.size ? eager_block_writes : null);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(fn) {
    this.#discard_callbacks.set(fn, eager_block_writes?.size ? eager_block_writes : null);
  }
  /**
   * Runs the commit/discard callbacks.
   * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
   * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
   * run's view, like they would have during the run: of the values that the current teardown context
   * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
   * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
   * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>} callbacks
   */
  #run_callbacks(callbacks) {
    untrack(() => {
      for (const [fn, writes] of callbacks) {
        if (writes === null) {
          fn(this);
          continue;
        }
        var context = push_teardown_context();
        for (const [source2, write] of writes) {
          if (context.reverted_values.has(source2)) context.reverted_values.set(source2, write);
        }
        try {
          fn(this);
        } finally {
          teardown_context = context.parent;
        }
      }
    });
    callbacks.clear();
  }
  settled() {
    return (this.#deferred ??= deferred()).promise;
  }
  static ensure() {
    if (current_batch === null) {
      const batch = current_batch = new Batch();
      if (processing_batch === null && !is_flushing_sync) {
        queue_micro_task(() => {
          if (!batch.started) {
            batch.flush();
          }
        });
      }
    }
    return current_batch;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    current_batch = this;
    view_batch = this;
    if (last_processed !== this.id) last_processed = null;
    {
      batch_values = view_cache = null;
      return;
    }
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(reaction) {
    var record = this.records?.get(reaction);
    var i = this.folded.length;
    while (record === void 0 && i--) {
      record = this.folded[i].records?.get(reaction);
    }
    return record;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(signal, status, updated_during_traversal = null) {
    var reactions = signal.reactions;
    if (reactions === null) return;
    var length = reactions.length;
    count_deps += length;
    if (count_deps > 1e5 && seen === null) seen = /* @__PURE__ */ new Set();
    if (seen !== null) {
      if (seen.has(signal)) return;
      seen.add(signal);
    }
    for (var i = 0; i < length; i++) {
      var reaction = reactions[i];
      var flags2 = reaction.f;
      var not_dirty = (flags2 & DIRTY) === 0;
      if ((flags2 & DERIVED) !== 0) {
        if (not_dirty) {
          set_signal_status(reaction, status);
        }
        var derived2 = (
          /** @type {Derived} */
          reaction
        );
        view_cache?.delete(derived2);
        this.mark(derived2, MAYBE_DIRTY, updated_during_traversal);
      } else if (not_dirty) {
        var effect2 = (
          /** @type {Effect} */
          reaction
        );
        if ((flags2 & BLOCK_EFFECT) !== 0 && eager_block_effects !== null) {
          set_signal_status(effect2, status);
          eager_block_effects.add(effect2);
        }
        if (updated_during_traversal !== null) {
          set_signal_status(effect2, status);
          updated_during_traversal.push(effect2);
        } else {
          this.schedule(effect2, status);
        }
      }
    }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed. Its status only applies right
   * away if this is the batch that the current flush processes (next), or if a reaction is running (which
   * may have read what changed). Otherwise, whether an effect is dirty depends on this batch's view of the
   * world, so other batches (which may be processed first) mustn't see it: it is kept with this batch until
   * it is processed, and then checked against the exact versions of its dependencies (i.e. MAYBE_DIRTY)
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(effect2, status) {
    last_scheduled_effect = effect2;
    if (view_batch !== null && view_batch !== this && effect2 !== active_reaction) {
      this.#add_dirty_effect(
        effect2,
        (effect2.f & REACTION_IS_UPDATING) !== 0 ? status : MAYBE_DIRTY
      );
      return;
    }
    if (processing_batch !== this && active_reaction === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        this.#add_dirty_effect(effect2, MAYBE_DIRTY);
        return;
      }
      status = MAYBE_DIRTY;
    }
    this.#add(effect2, status);
  }
  /**
   * @param {Effect} effect
   * @param {number} status
   */
  #add(effect2, status) {
    if ((effect2.f & DIRTY) === 0) {
      set_signal_status(effect2, status);
    }
    this.#scheduled.push(effect2);
  }
  /** @param {boolean} commit whether the effects' runs become global state */
  #release_records(commit = false) {
    var records = this.records;
    if (records === null) return;
    this.records = null;
    for (const [reaction, record] of records) {
      if ((reaction.f & (DERIVED | DESTROYED)) === 0) {
        var replaced = (reaction.f & ASYNC) !== 0 && is_outdated(record) && !is_outdated(reaction);
        if (commit && !replaced) {
          promote_record(reaction, record);
          if ((reaction.f & ASYNC) !== 0) {
            for (let b = first_batch; b !== null; b = b.next) {
              if (b !== this && !b.records?.has(reaction)) {
                b.async_deriveds.get(
                  /** @type {Effect} */
                  reaction
                )?.reject(OBSOLETE);
              }
            }
          }
        }
        prune_edges(reaction);
      }
    }
  }
  /**
   * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
   * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
   * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
   */
  #move_to_front() {
    return;
  }
  #unlink() {
    if (!this.linked) return;
    var prev = this.prev;
    var next2 = this.next;
    if (prev === null) {
      first_batch = next2;
    } else {
      prev.next = next2;
    }
    if (next2 === null) {
      last_batch = prev;
    } else {
      next2.prev = prev;
    }
    this.linked = false;
    this.#release_records();
  }
}
let before_effects = null;
function flushSync(fn) {
  var was_flushing_sync = is_flushing_sync;
  var previous_view_batch = view_batch !== current_batch ? view_batch : null;
  is_flushing_sync = true;
  try {
    var result;
    if (fn) ;
    while (true) {
      flush_tasks();
      if (current_batch === null) {
        return (
          /** @type {T} */
          result
        );
      }
      current_batch.flush();
    }
  } finally {
    is_flushing_sync = was_flushing_sync;
    view_batch = previous_view_batch;
  }
}
function infinite_loop_guard() {
  try {
    effect_update_depth_exceeded();
  } catch (error) {
    invoke_error_boundary(error, last_scheduled_effect);
  }
}
var is_flushing_effects = false;
var captured_writes = null;
let eager_block_effects = null;
let eager_block_writes = null;
function defer_if_pending(effect2) {
  if ((effect2.f & (EFFECT | REACTION_RAN)) !== EFFECT) return false;
  for (var boundary = effect2.b; boundary !== null; boundary = boundary.parent) {
    if (boundary.is_pending) {
      boundary.defer_effect(effect2);
      return true;
    }
  }
  return false;
}
function flush_queued_effects(effects, earlier_writes = null) {
  var length = effects.length;
  if (length === 0) return earlier_writes;
  var i = 0;
  while (i < length) {
    var effect2 = effects[i++];
    if ((effect2.f & (DESTROYED | INERT)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !current_batch?.is_skipped(effect2) && !defer_if_pending(effect2) && is_dirty(effect2)) {
      eager_block_effects = /* @__PURE__ */ new Set();
      var version = write_version;
      update_effect(effect2);
      if (effect2.edges === null && effect2.first === null && effect2.nodes === null && effect2.teardown === null && effect2.ac === null) {
        unlink_effect(effect2);
      }
      if (eager_block_effects?.size > 0) {
        var previous_teardown_context = teardown_context;
        if (earlier_writes !== null) push_teardown_context(earlier_writes);
        var previous_eager_block_writes = eager_block_writes;
        eager_block_writes = new Map(earlier_writes);
        try {
          for (const e of eager_block_effects) {
            if ((e.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e)) continue;
            const ordered_effects = [e];
            let ancestor = e.parent;
            while (ancestor !== null) {
              if (eager_block_effects.has(ancestor)) {
                eager_block_effects.delete(ancestor);
                ordered_effects.push(ancestor);
              }
              ancestor = ancestor.parent;
            }
            for (let j = ordered_effects.length - 1; j >= 0; j--) {
              const e2 = ordered_effects[j];
              if ((e2.f & (DESTROYED | INERT)) !== 0 || current_batch?.is_skipped(e2)) continue;
              update_effect(e2);
            }
          }
        } finally {
          eager_block_writes = previous_eager_block_writes;
          eager_block_effects?.clear();
          teardown_context = previous_teardown_context;
        }
      }
      if (write_version !== version && current_batch !== null && captured_writes !== null) {
        for (const value of captured_writes) {
          var write = current_batch.current.get(value);
          if (write !== void 0 && write.wv > version) {
            (earlier_writes ??= /* @__PURE__ */ new Map()).set(value, write);
          }
        }
      }
    }
    captured_writes?.clear();
  }
  eager_block_effects = null;
  return earlier_writes;
}
function later_writer(batch, source2) {
  var later = batch.next;
  while (later !== null && (later.is_fork || !later.current.has(source2))) {
    later = later.next;
  }
  return later;
}
function apply(source2, entry) {
  invalidate_derived_checks();
  source2.v = entry.v;
  source2.wv = entry.wv;
  source2.f = entry.e ? source2.f | ERROR_VALUE : source2.f & ~ERROR_VALUE;
  if ((source2.f & DERIVED) !== 0) {
    source2.f |= ASSIGNED;
    update_derived_status(
      /** @type {Derived} */
      source2
    );
  }
}
function reset_branch(effect2, force = false) {
  if (!force && (effect2.f & BRANCH_EFFECT) !== 0 && (effect2.f & CLEAN) !== 0) {
    return;
  }
  set_signal_status(effect2, CLEAN);
  var e = effect2.first;
  while (e !== null) {
    reset_branch(e, force);
    e = e.next;
  }
}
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
  var initial_source = (prop2, descriptor) => with_parent(() => {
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
      defineProperty(_, prop2, descriptor) {
        if (!("value" in descriptor) || descriptor.configurable === false || descriptor.enumerable === false || descriptor.writable === false) {
          state_descriptors_fixed();
        }
        check_mutation(version);
        var s = sources.get(prop2);
        if (s === void 0) {
          with_parent(() => {
            var s2 = /* @__PURE__ */ state(descriptor.value);
            sources.set(prop2, s2);
            return s2;
          });
        } else {
          unchecked_set(s, descriptor.value, true);
        }
        return true;
      },
      deleteProperty(target, prop2) {
        check_mutation(version);
        var s = sources.get(prop2);
        if (s === void 0 && prop2 in target) {
          s = initial_source(prop2, get_descriptor(target, prop2));
          sources.set(prop2, s);
        }
        if (s !== void 0) {
          unchecked_set(s, UNINITIALIZED);
          unchecked_increment(version);
        }
        return true;
      },
      get(target, prop2, receiver) {
        if (prop2 === STATE_SYMBOL) {
          return value;
        }
        var s = sources.get(prop2);
        var exists = prop2 in target;
        if (s === void 0 && (!exists || get_descriptor(target, prop2)?.writable)) {
          s = with_parent(() => {
            var p = proxy(exists ? target[prop2] : UNINITIALIZED);
            var s2 = /* @__PURE__ */ state(p);
            return s2;
          });
          sources.set(prop2, s);
        }
        if (s !== void 0) {
          var v = get(s);
          return v === UNINITIALIZED ? void 0 : v;
        }
        return Reflect.get(target, prop2, receiver);
      },
      getOwnPropertyDescriptor(target, prop2) {
        this.has?.(target, prop2);
        var descriptor = Reflect.getOwnPropertyDescriptor(target, prop2);
        var s = sources.get(prop2);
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
      has(target, prop2) {
        if (prop2 === STATE_SYMBOL) {
          return true;
        }
        var s = sources.get(prop2);
        var has = s === void 0 && Reflect.has(target, prop2);
        if (s !== void 0 || (active_effect !== null || active_reaction !== null) && (!has || get_descriptor(target, prop2)?.writable)) {
          if (s === void 0) {
            s = with_parent(() => {
              var p = has ? proxy(target[prop2]) : UNINITIALIZED;
              var s2 = /* @__PURE__ */ state(p);
              return s2;
            });
            sources.set(prop2, s);
          }
          var value2 = get(s);
          return value2 !== UNINITIALIZED;
        }
        return has;
      },
      set(target, prop2, value2, receiver) {
        check_mutation(version);
        var s = sources.get(prop2);
        var has = prop2 in target;
        if (is_proxied_array && prop2 === "length") {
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
        var descriptor = get_descriptor(target, prop2);
        if (s === void 0) {
          if (!has || descriptor?.writable) {
            s = initial_source(prop2, descriptor);
            unchecked_set(s, proxy(value2));
            sources.set(prop2, s);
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
          if (is_proxied_array && typeof prop2 === "string") {
            var ls = (
              /** @type {Source<number>} */
              sources.get("length")
            );
            var n = Number(prop2);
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
var $window;
var first_child_getter = invalid_bundler_config;
var next_sibling_getter = invalid_bundler_config;
function init_operations() {
  if ($window !== void 0) {
    return;
  }
  $window = window;
  var element_prototype = Element.prototype;
  var node_prototype = Node.prototype;
  var text_prototype = Text.prototype;
  first_child_getter = get_descriptor(node_prototype, "firstChild").get;
  next_sibling_getter = get_descriptor(node_prototype, "nextSibling").get;
  if (is_extensible(element_prototype)) {
    element_prototype[CLASS_CACHE] = void 0;
    element_prototype[ATTRIBUTES_CACHE] = null;
    element_prototype[STYLE_CACHE] = void 0;
    element_prototype.__e = void 0;
  }
  if (is_extensible(text_prototype)) {
    text_prototype[TEXT_CACHE] = void 0;
  }
}
function create_text(value) {
  return document.createTextNode(value);
}
function create_hydration_text() {
  return document.createTextNode("");
}
function create_anchor() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function get_first_child(node) {
  return (
    /** @type {TemplateNode | null} */
    first_child_getter.call(node)
  );
}
// @__NO_SIDE_EFFECTS__
function get_next_sibling(node) {
  return (
    /** @type {TemplateNode | null} */
    next_sibling_getter.call(node)
  );
}
function child(node, is_text) {
  if (!hydrating) {
    return /* @__PURE__ */ get_first_child(node);
  }
  var child2 = /* @__PURE__ */ get_first_child(hydrate_node);
  if (child2 === null) {
    child2 = /** @type {TemplateNode} */
    append_child(hydrate_node, create_hydration_text());
  } else if (is_text && node_type(child2) !== TEXT_NODE) {
    var text2 = create_hydration_text();
    insert_before(child2, text2);
    set_hydrate_node(text2);
    return text2;
  }
  if (is_text) {
    merge_text_nodes(
      /** @type {Text} */
      child2
    );
  }
  set_hydrate_node(child2);
  return child2;
}
function first_child(node, is_text = false) {
  if (!hydrating) {
    var first = /* @__PURE__ */ get_first_child(node);
    if (is_comment(first) && get_node_value(first) === "") return /* @__PURE__ */ get_next_sibling(first);
    return first;
  }
  if (is_text) {
    if (node_type(hydrate_node) !== TEXT_NODE) {
      var text2 = create_hydration_text();
      if (hydrate_node) insert_before(hydrate_node, text2);
      set_hydrate_node(text2);
      return text2;
    }
    merge_text_nodes(
      /** @type {Text} */
      hydrate_node
    );
  }
  return hydrate_node;
}
function only_child(node, is_text = false) {
  if (!hydrating) {
    return /* @__PURE__ */ get_first_child(node);
  }
  var first = child(node, is_text);
  reset(node);
  return first;
}
function sibling(node, count = 1, is_text = false) {
  let next_sibling = hydrating ? hydrate_node : node;
  var last_sibling;
  while (count--) {
    last_sibling = next_sibling;
    next_sibling = /** @type {TemplateNode} */
    /* @__PURE__ */ get_next_sibling(next_sibling);
  }
  if (!hydrating) {
    return next_sibling;
  }
  if (is_text) {
    if (node_type(next_sibling) !== TEXT_NODE) {
      var text2 = create_hydration_text();
      if (next_sibling === null) {
        if (last_sibling) insert_after(last_sibling, text2);
      } else {
        insert_before(next_sibling, text2);
      }
      set_hydrate_node(text2);
      return text2;
    }
    merge_text_nodes(
      /** @type {Text} */
      next_sibling
    );
  }
  set_hydrate_node(next_sibling);
  return next_sibling;
}
function clear_text_content(node) {
  node.textContent = "";
}
function should_defer_append() {
  if (eager_block_writes === null) return false;
  var flags2 = (
    /** @type {Effect} */
    active_effect.f
  );
  return (flags2 & REACTION_RAN) !== 0;
}
function create_element(tag, namespace, is2) {
  if (namespace == null || namespace === NAMESPACE_HTML) {
    return (
      /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
      is2 ? document.createElement(tag, { is: is2 }) : document.createElement(tag)
    );
  }
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    is2 ? document.createElementNS(namespace, tag, { is: is2 }) : document.createElementNS(namespace, tag)
  );
}
function create_fragment() {
  return document.createDocumentFragment();
}
function create_comment(data = "") {
  return document.createComment(data);
}
function set_attribute$1(element, key, value = "") {
  if (key.startsWith("xlink:")) {
    element.setAttributeNS("http://www.w3.org/1999/xlink", key, value);
    return;
  }
  return element.setAttribute(key, value);
}
function merge_text_nodes(text2) {
  if (
    /** @type {string} */
    text2.nodeValue.length < 65536
  ) {
    return;
  }
  let next2 = text2.nextSibling;
  while (next2 !== null && node_type(next2) === TEXT_NODE) {
    next2.remove();
    text2.nodeValue += /** @type {string} */
    next2.nodeValue;
    next2 = text2.nextSibling;
  }
}
function is_comment(node) {
  return node instanceof Comment;
}
function node_type(node) {
  if (node == null) return void 0;
  return node.nodeType;
}
function node_name(node) {
  return node.nodeName;
}
function get_last_child(node) {
  return (
    /** @type {TemplateNode | null} */
    node.lastChild
  );
}
function get_parent_node(node) {
  return (
    /** @type {TemplateNode | null} */
    node.parentNode
  );
}
function append_child(parent, child2) {
  return parent.appendChild(child2);
}
function insert_before(ref_node, new_node) {
  ref_node.before(new_node);
}
function insert_after(ref_node, new_node) {
  ref_node.after(new_node);
}
function remove_node(node) {
  node.remove();
}
function remove_child(parent, child2) {
  return (
    /** @type {ChildNode} */
    parent.removeChild(child2)
  );
}
function set_node_value(node, value) {
  node.nodeValue = value;
}
function get_node_value(node) {
  return node.nodeValue;
}
function set_element_value(element, value) {
  element.value = value ?? "";
}
function set_element_checked(element, checked) {
  element.checked = checked;
}
function set_element_default_value(element, value) {
  const existing_value = element.value;
  element.defaultValue = value;
  element.value = existing_value;
}
function set_element_default_checked(element, checked) {
  const existing_value = element.checked;
  element.defaultChecked = checked;
  element.checked = existing_value;
}
function get_attribute(element, name) {
  return element.getAttribute(name);
}
function remove_attribute(element, name) {
  element.removeAttribute(name);
}
function has_attribute(element, name) {
  return element.hasAttribute(name);
}
function set_inner_html(element, value) {
  element.innerHTML = value;
}
function import_node(node, deep) {
  return document.importNode(node, deep);
}
function add_event_listener(target, type, handler, options) {
  target.addEventListener(type, handler, options);
}
function remove_event_listener(target, type, handler, options) {
  target.removeEventListener(type, handler, options);
}
function dispatch_event(target, event2) {
  return target.dispatchEvent(event2);
}
function style_set_property(element, property, value, priority) {
  element.style.setProperty(property, value, priority);
}
function style_remove_property(element, property) {
  element.style.removeProperty(property);
}
function set_css_text(element, value) {
  element.style.cssText = value;
}
function class_list_toggle(element, name, force) {
  element.classList.toggle(name, force);
}
function handle_error(error) {
  var effect2 = active_effect;
  if (effect2 === null) {
    return error;
  }
  if ((effect2.f & REACTION_RAN) === 0 && (effect2.f & EFFECT) === 0) {
    throw error;
  }
  invoke_error_boundary(error, effect2);
}
function invoke_error_boundary(error, effect2) {
  if (error === HYDRATION_ERROR) {
    throw error;
  }
  if (effect2 !== null && (effect2.f & DESTROYED) !== 0) {
    return;
  }
  while (effect2 !== null) {
    if ((effect2.f & BOUNDARY_EFFECT) !== 0 && (effect2.f & (DESTROYED | DESTROYING)) === 0) {
      if ((effect2.f & REACTION_RAN) === 0) {
        throw error;
      }
      try {
        effect2.b.error(error);
        return;
      } catch (e) {
        error = e;
      }
    }
    effect2 = effect2.parent;
  }
  throw error;
}
function validate_effect(rune) {
  if (active_effect === null) {
    if (active_reaction === null) {
      effect_orphan();
    }
    effect_in_unowned_derived();
  }
  if (is_destroying_effect) {
    effect_in_teardown();
  }
}
function push_effect(effect2, parent_effect) {
  var parent_last = parent_effect.last;
  if (parent_last === null) {
    parent_effect.last = parent_effect.first = effect2;
  } else {
    parent_last.next = effect2;
    effect2.prev = parent_last;
    parent_effect.last = effect2;
  }
}
function create_effect(type, fn) {
  var parent = active_effect;
  if (parent !== null && (parent.f & INERT) !== 0) {
    type |= INERT;
  }
  var effect2 = {
    ctx: component_context,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: type | DIRTY | CONNECTED,
    first: null,
    fn,
    last: null,
    next: null,
    parent,
    b: parent && parent.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: current_renderer
  };
  var e = effect2;
  if ((type & EFFECT) !== 0) {
    if (collected_effects !== null) {
      collected_effects.push(effect2);
    } else {
      Batch.ensure().schedule(effect2, DIRTY);
    }
  } else if (fn !== null) {
    try {
      update_effect(effect2);
    } catch (e2) {
      destroy_effect(effect2);
      throw e2;
    }
    if (e.edges === null && e.teardown === null && e.nodes === null && e.first === e.last && // either `null`, or a singular child
    (e.f & EFFECT_PRESERVED) === 0) {
      e = e.first;
      if ((type & BLOCK_EFFECT) !== 0 && (type & EFFECT_TRANSPARENT) !== 0 && e !== null) {
        e.f |= EFFECT_TRANSPARENT;
      }
    }
  }
  if (e !== null) {
    e.parent = parent;
    if (parent !== null) {
      push_effect(e, parent);
    }
    if (active_reaction !== null && (active_reaction.f & DERIVED) !== 0 && (type & ROOT_EFFECT) === 0) {
      var derived2 = (
        /** @type {Derived} */
        active_reaction
      );
      (derived2.effects ??= []).push(e);
    }
  }
  return effect2;
}
function effect_tracking() {
  return active_reaction !== null && !untracking;
}
function teardown(fn) {
  const effect2 = create_effect(RENDER_EFFECT, null);
  set_signal_status(effect2, CLEAN);
  effect2.teardown = fn;
  return effect2;
}
function user_effect(fn) {
  validate_effect();
  var flags2 = (
    /** @type {Effect} */
    active_effect.f
  );
  var defer = !active_reaction && (flags2 & BRANCH_EFFECT) !== 0 && component_context !== null && !component_context.i;
  if (defer) {
    var context = (
      /** @type {ComponentContext} */
      component_context
    );
    (context.e ??= []).push(fn);
  } else {
    return create_user_effect(fn);
  }
}
function create_user_effect(fn) {
  return create_effect(EFFECT | USER_EFFECT, fn);
}
function component_root(fn) {
  Batch.ensure();
  const effect2 = create_effect(ROOT_EFFECT | EFFECT_PRESERVED, fn);
  return (options = {}) => {
    return new Promise((fulfil) => {
      if (options.outro) {
        pause_effect(effect2, () => {
          destroy_effect(effect2);
          fulfil(void 0);
        });
      } else {
        destroy_effect(effect2);
        fulfil(void 0);
      }
    });
  };
}
function effect(fn) {
  return create_effect(EFFECT, fn);
}
function render_effect(fn, flags2 = 0) {
  return create_effect(RENDER_EFFECT | flags2, fn);
}
function template_effect(fn, sync = [], async = [], blockers = []) {
  flatten(blockers, sync, async, (values) => {
    create_effect(RENDER_EFFECT, () => {
      fn(...values.map(get));
    });
  });
}
function block(fn, flags2 = 0) {
  var effect2 = create_effect(BLOCK_EFFECT | flags2, fn);
  return effect2;
}
function managed(fn, flags2 = 0) {
  var effect2 = create_effect(MANAGED_EFFECT | flags2, fn);
  return effect2;
}
function branch(fn) {
  return create_effect(BRANCH_EFFECT | EFFECT_PRESERVED, fn);
}
function execute_effect_teardown(effect2) {
  var teardown2 = effect2.teardown;
  if (teardown2 !== null) {
    const previously_destroying_effect = is_destroying_effect;
    const previous_teardown_version = teardown_version;
    const previous_teardown_context = teardown_context;
    const previous_reaction = active_reaction;
    set_is_destroying_effect(true);
    set_active_reaction(null);
    try {
      teardown2.call(null);
    } catch (error) {
      invoke_error_boundary(error, effect2.parent);
    } finally {
      set_is_destroying_effect(previously_destroying_effect, previous_teardown_version);
      set_teardown_context(previous_teardown_context);
      set_active_reaction(previous_reaction);
    }
  }
}
function destroy_effect_children(signal, remove_dom = false) {
  var effect2 = signal.first;
  signal.first = signal.last = null;
  while (effect2 !== null) {
    var next2 = effect2.next;
    if ((effect2.f & ROOT_EFFECT) !== 0) {
      effect2.parent = null;
    } else {
      destroy_effect(effect2, remove_dom);
    }
    effect2 = next2;
  }
}
function destroy_block_effect_children(signal) {
  var effect2 = signal.first;
  while (effect2 !== null) {
    var next2 = effect2.next;
    if ((effect2.f & BRANCH_EFFECT) === 0) {
      destroy_effect(effect2);
    }
    effect2 = next2;
  }
}
function destroy_effect(effect2, remove_dom = true) {
  var removed = false;
  try {
    if ((remove_dom || (effect2.f & HEAD_EFFECT) !== 0) && effect2.nodes !== null && effect2.nodes.end !== null) {
      remove_effect_dom(
        effect2.nodes.start,
        /** @type {TemplateNode} */
        effect2.nodes.end
      );
      removed = true;
    }
    effect2.f |= DESTROYING;
    destroy_effect_children(effect2, remove_dom && !removed);
    remove_reactions(effect2);
    var transitions = effect2.nodes && effect2.nodes.t;
    if (transitions !== null) {
      for (const transition of transitions) {
        transition.stop();
      }
    }
    execute_effect_teardown(effect2);
  } finally {
  }
  effect2.f ^= DESTROYING;
  effect2.f |= DESTROYED;
  var parent = effect2.parent;
  if (parent !== null && parent.first !== null) {
    unlink_effect(effect2);
  }
  effect2.next = effect2.prev = effect2.teardown = effect2.ctx = effect2.deps = effect2.dv = effect2.edges = effect2.fn = effect2.nodes = effect2.ac = effect2.b = effect2.r = null;
}
function remove_effect_dom(node, end) {
  while (node !== null) {
    var next2 = node === end ? null : /* @__PURE__ */ get_next_sibling(node);
    remove_node(
      /** @type {ChildNode} */
      node
    );
    node = next2;
  }
}
function unlink_effect(effect2) {
  var parent = effect2.parent;
  var prev = effect2.prev;
  var next2 = effect2.next;
  if (prev !== null) prev.next = next2;
  if (next2 !== null) next2.prev = prev;
  if (parent !== null) {
    if (parent.first === effect2) parent.first = next2;
    if (parent.last === effect2) parent.last = prev;
  }
}
function pause_effect(effect2, callback, destroy = true) {
  var transitions = [];
  effect2.f |= PAUSED;
  pause_children(effect2, transitions, true);
  var fn = () => {
    if (destroy) destroy_effect(effect2);
    if (callback) callback();
  };
  var remaining = transitions.length;
  if (remaining > 0) {
    var context = teardown_context;
    var check = () => {
      if (!--remaining) {
        var previous_context = teardown_context;
        try {
          if (context) {
            context.derived_cache.clear();
            set_teardown_context(context);
          }
          fn();
        } finally {
          if (context) set_teardown_context(previous_context);
        }
      }
    };
    for (var transition of transitions) {
      transition.out(check);
    }
  } else {
    fn();
  }
}
function pause_children(effect2, transitions, local) {
  if ((effect2.f & INERT) !== 0) return;
  effect2.f ^= INERT;
  var t = effect2.nodes && effect2.nodes.t;
  if (t !== null) {
    for (const transition of t) {
      if (transition.is_global || local) {
        transitions.push(transition);
      }
    }
  }
  var child2 = effect2.first;
  while (child2 !== null) {
    var sibling2 = child2.next;
    if ((child2.f & ROOT_EFFECT) === 0) {
      var transparent = (child2.f & EFFECT_TRANSPARENT) !== 0 || // If this is a branch effect without a block effect parent,
      // it means the parent block effect was pruned. In that case,
      // transparency information was transferred to the branch effect.
      (child2.f & BRANCH_EFFECT) !== 0 && (effect2.f & BLOCK_EFFECT) !== 0;
      pause_children(child2, transitions, transparent ? local : false);
    }
    child2 = sibling2;
  }
}
function resume_effect(effect2) {
  effect2.f &= ~PAUSED;
  resume_children(effect2, true);
}
function resume_children(effect2, local) {
  if ((effect2.f & PAUSED) !== 0) return;
  if ((effect2.f & INERT) === 0) return;
  effect2.f ^= INERT;
  var needs_reveal = async_mode_flag;
  if ((effect2.f & CLEAN) === 0 || needs_reveal) {
    Batch.ensure().schedule(effect2, MAYBE_DIRTY);
  }
  var child2 = effect2.first;
  while (child2 !== null) {
    var sibling2 = child2.next;
    var transparent = (child2.f & EFFECT_TRANSPARENT) !== 0 || (child2.f & BRANCH_EFFECT) !== 0;
    resume_children(child2, transparent ? local : false);
    child2 = sibling2;
  }
  var t = effect2.nodes && effect2.nodes.t;
  if (t !== null) {
    for (const transition of t) {
      if (transition.is_global || local) {
        transition.in();
      }
    }
  }
}
function move_effect(effect2, fragment) {
  if (!effect2.nodes) return;
  try {
    var node = effect2.nodes.start;
    var end = effect2.nodes.end;
    while (node !== null) {
      var next2 = node === end ? null : /* @__PURE__ */ get_next_sibling(node);
      append_child(fragment, node);
      node = next2;
    }
  } finally {
  }
}
function autofocus(dom, value) {
  if (value) {
    const body = document.body;
    dom.autofocus = true;
    queue_micro_task(() => {
      if (document.activeElement === body) {
        dom.focus();
      }
    });
  }
}
function remove_textarea_child(dom) {
  if (hydrating && /* @__PURE__ */ get_first_child(dom) !== null) {
    clear_text_content(dom);
  }
}
let listening_to_form_reset = false;
function add_form_reset_listener() {
  if (!listening_to_form_reset) {
    listening_to_form_reset = true;
    add_event_listener(
      document,
      "reset",
      (evt) => {
        Promise.resolve().then(() => {
          if (!evt.defaultPrevented) {
            for (
              const e of
              /**@type {HTMLFormElement} */
              evt.target.elements
            ) {
              e[FORM_RESET_HANDLER]?.();
            }
          }
        });
      },
      // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
      { capture: true }
    );
  }
}
function without_reactive_context(fn) {
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  set_active_reaction(null);
  set_active_effect(null);
  try {
    return fn();
  } finally {
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
  }
}
function listen_to_event_and_reset_event(element, event2, handler, on_reset = handler) {
  element.addEventListener(event2, () => without_reactive_context(handler));
  const prev = (
    /** @type {any} */
    element[FORM_RESET_HANDLER]
  );
  if (prev) {
    element[FORM_RESET_HANDLER] = () => {
      prev();
      on_reset(true);
    };
  } else {
    element[FORM_RESET_HANDLER] = () => on_reset(true);
  }
  add_form_reset_listener();
}
let is_destroying_effect = false;
let teardown_version = 0;
function set_is_destroying_effect(value, version = write_version) {
  is_destroying_effect = value;
  teardown_version = version;
}
let teardown_run = { v: void 0, wv: 0, e: false, assigned: false };
let active_reaction = null;
let untracking = false;
function set_active_reaction(reaction) {
  active_reaction = reaction;
}
let active_effect = null;
function set_active_effect(effect2) {
  active_effect = effect2;
}
let current_sources = null;
function push_reaction_value(value) {
  if (active_reaction !== null && ((active_reaction.f & REACTION_IS_UPDATING) !== 0 || (active_reaction.f & DERIVED) !== 0)) {
    (current_sources ??= /* @__PURE__ */ new Set()).add(value);
  }
}
let new_deps = null;
let skipped_deps = 0;
let view_read_versions = null;
let untracked_writes = null;
function set_untracked_writes(value) {
  untracked_writes = value;
}
let write_version = 1;
let read_version = 0;
let update_version = read_version;
function set_update_version(value) {
  update_version = value;
}
let checked_deps = 0;
let derived_checks = null;
let derived_checks_version = 0;
function invalidate_derived_checks() {
  if (checked_deps !== 0) {
    derived_checks?.clear();
    derived_checks_version++;
  }
}
function end_derived_checks() {
  checked_deps = 0;
  derived_checks = null;
}
function get_view_check(derived2) {
  if (derived_checks === null) return;
  var check = derived_checks.get(derived2);
  if (check && check.entry.wv === check.wv) return check.entry;
}
function set_view_check(derived2, entry, version) {
  if (derived_checks !== null && version === derived_checks_version) {
    derived_checks.set(derived2, { entry, wv: entry.wv });
  }
}
function increment_write_version(is_derived = false) {
  if (!is_derived) invalidate_derived_checks();
  return ++write_version;
}
function version_of(signal) {
  if (batch_values === null) {
    update_derived(signal);
    return signal.wv;
  }
  if ((signal.f & DERIVED) !== 0) {
    return get_view(
      /** @type {Derived} */
      signal
    ).wv;
  }
  return (batch_values.get(signal) ?? signal).wv;
}
function is_current(deps, dv) {
  if (deps !== null) {
    if (checked_deps !== 0 && batch_values !== null) {
      checked_deps += dv.length;
      if (checked_deps > 1e5) derived_checks ??= /* @__PURE__ */ new Map();
    }
    for (var i = 0; i < dv.length; i++) {
      if (version_of(deps[i]) !== dv[i]) return false;
    }
  }
  return true;
}
function changed_since(deps, wv, unchanged = null) {
  if (deps !== null) {
    for (var i = 0; i < deps.length; i++) {
      var dep = deps[i];
      if ((dep.f & DERIVED) === 0) {
        if (version_of(dep) > wv) return true;
        continue;
      }
      var run = (
        /** @type {Derived} */
        dep
      );
      if (batch_values === null) {
        update_derived(
          /** @type {Derived} */
          dep
        );
      } else {
        run = get_view(
          /** @type {Derived} */
          dep
        );
      }
      if (run.wv > wv) {
        var assigned = run === dep ? (dep.f & ASSIGNED) !== 0 : !("dv" in run);
        if (assigned) return true;
        if (unchanged === null) {
          unchanged = /* @__PURE__ */ new Set();
        } else if (unchanged.has(run)) {
          continue;
        }
        if (changed_since(
          /** @type {DerivedRecord} */
          run.deps,
          wv,
          unchanged
        )) {
          return true;
        }
        unchanged.add(run);
      }
    }
  }
  return false;
}
function run_of(reaction) {
  return (reaction.f & (BLOCK_EFFECT | ASYNC)) !== 0 && view_batch?.get_record(reaction) || reaction;
}
function is_dirty(reaction) {
  var flags2 = reaction.f;
  if ((flags2 & (DIRTY | MAYBE_DIRTY)) === 0) {
    return false;
  }
  if ((flags2 & ASSIGNED) !== 0) {
    if (changed_since(reaction.deps, reaction.wv)) return true;
  } else if ((flags2 & DIRTY) !== 0) {
    return true;
  } else {
    var run = run_of(reaction);
    var deps = run.deps;
    var dv = run.dv;
    if (dv === null) return true;
    if (batch_values === null) {
      var checking = checked_deps !== 0;
      var checks_version = derived_checks_version;
      if (checking) {
        checked_deps += dv.length;
        if (checked_deps > 1e5) {
          derived_checks ??= /* @__PURE__ */ new Map();
          if ((flags2 & CONNECTED) === 0 && derived_checks.get(
            /** @type {Derived} */
            reaction
          ) === null) {
            return false;
          }
        }
      }
      for (var i = 0, length = dv.length; i < length; i++) {
        var dependency = (
          /** @type {Value[]} */
          deps[i]
        );
        update_derived(dependency);
        if (dependency.wv !== dv[i]) return true;
      }
      if (checking && (flags2 & (CONNECTED | DERIVED)) === DERIVED && checks_version === derived_checks_version) {
        derived_checks?.set(
          /** @type {Derived} */
          reaction,
          null
        );
      }
    } else if (!is_current(deps, dv)) {
      return true;
    }
  }
  if ((flags2 & CONNECTED) !== 0) {
    set_signal_status(reaction, CLEAN);
  }
  return false;
}
function schedule_possible_effect_self_invalidation(value, effect2, seen2) {
  var reactions = value.reactions;
  if (reactions === null) return;
  if (current_sources !== null && current_sources.has(value)) {
    return;
  }
  for (var i = 0; i < reactions.length; i++) {
    var reaction = reactions[i];
    if ((reaction.f & DERIVED) !== 0) {
      var derived2 = (
        /** @type {Derived} */
        reaction
      );
      seen2 ??= /* @__PURE__ */ new Set();
      if (seen2.has(derived2)) continue;
      seen2.add(derived2);
      schedule_possible_effect_self_invalidation(derived2, effect2, seen2);
    } else if (effect2 === reaction) {
      var batch = (
        /** @type {Batch} */
        current_batch
      );
      batch.schedule(effect2, seen2 === void 0 ? DIRTY : MAYBE_DIRTY);
    }
  }
}
let abort_controller = null;
function is_outdated({ deps, dv }) {
  return dv === null || dv.some((version, i) => (
    /** @type {Value[]} */
    deps[i].wv !== version
  ));
}
function is_recorded_effect(flags2) {
  if ((flags2 & ASYNC) === 0 && (flags2 & (BLOCK_EFFECT | REACTION_RAN)) !== (BLOCK_EFFECT | REACTION_RAN)) {
    return false;
  }
  return view_batch !== null && view_batch === current_batch;
}
function update_reaction(reaction) {
  var previous_deps = new_deps;
  var previous_skipped_deps = skipped_deps;
  var previous_view_read_versions = view_read_versions;
  var previous_untracked_writes = untracked_writes;
  var previous_reaction = active_reaction;
  var previous_sources = current_sources;
  var previous_component_context = component_context;
  var previous_untracking = untracking;
  var previous_update_version = update_version;
  var flags2 = reaction.f;
  new_deps = /** @type {null | Value[]} */
  null;
  skipped_deps = 0;
  view_read_versions = null;
  untracked_writes = null;
  active_reaction = (flags2 & (BRANCH_EFFECT | ROOT_EFFECT)) === 0 ? reaction : null;
  current_sources = null;
  set_component_context(reaction.ctx);
  untracking = false;
  update_version = ++read_version;
  var previous_abort_controller = abort_controller;
  abort_controller = null;
  try {
    reaction.f |= REACTION_IS_UPDATING;
    var fn = (
      /** @type {Function} */
      reaction.fn
    );
    var result = fn();
    reaction.f |= REACTION_RAN;
    update_dependencies(reaction, flags2, result, false);
    if (is_runes() && untracked_writes !== null && !untracking && // bail out if the effect didn't read anything
    (new_deps !== null || skipped_deps > 0) && (reaction.f & (DERIVED | MAYBE_DIRTY | DIRTY)) === 0) {
      for (var i = 0; i < /** @type {Source[]} */
      untracked_writes.length; i++) {
        schedule_possible_effect_self_invalidation(
          untracked_writes[i],
          /** @type {Effect} */
          reaction
        );
      }
    }
    if (previous_reaction !== null && previous_reaction !== reaction) {
      read_version++;
      if (previous_reaction.deps !== null) {
        for (let i2 = 0; i2 < previous_skipped_deps; i2 += 1) {
          previous_reaction.deps[i2].rv = read_version;
        }
      }
      if (previous_deps !== null) {
        for (const dep of previous_deps) {
          dep.rv = read_version;
        }
      }
      if (untracked_writes !== null) {
        if (previous_untracked_writes === null) {
          previous_untracked_writes = untracked_writes;
        } else {
          previous_untracked_writes.push(.../** @type {Source[]} */
          untracked_writes);
        }
      }
    }
    return result;
  } catch (error) {
    var value = error;
    try {
      value = handle_error(error);
    } finally {
      update_dependencies(reaction, flags2, value, value === error);
    }
    return value;
  } finally {
    abort_controller?.signal;
    reaction.f ^= REACTION_IS_UPDATING;
    new_deps = previous_deps;
    skipped_deps = previous_skipped_deps;
    view_read_versions = previous_view_read_versions;
    untracked_writes = previous_untracked_writes;
    active_reaction = previous_reaction;
    current_sources = previous_sources;
    set_component_context(previous_component_context);
    untracking = previous_untracking;
    update_version = previous_update_version;
    abort_controller = previous_abort_controller;
  }
}
function update_dependencies(reaction, flags2, value, error) {
  var deps = reaction.deps;
  var length = skipped_deps + (new_deps === null ? 0 : new_deps.length);
  var dv = reaction.dv;
  if ((reaction.f & DESTROYED) !== 0) {
    return;
  }
  if ((flags2 & DERIVED) !== 0 && is_destroying_effect) {
    var wv = 0;
    for (var j = 0; j < length; j++) {
      var dep = j < skipped_deps ? (
        /** @type {Value[]} */
        deps[j]
      ) : (
        /** @type {Value[]} */
        new_deps[j - skipped_deps]
      );
      wv = Math.max(wv, teardown_version_of(dep));
    }
    teardown_run = {
      v: value,
      wv,
      e: error,
      assigned: (flags2 & ASSIGNED) !== 0
    };
    return;
  }
  if ((flags2 & DERIVED) !== 0 && batch_values === null && first_batch !== null && first_batch.next !== null) {
    keep_global_run(
      /** @type {Derived} */
      reaction,
      flags2
    );
  }
  if (new_deps === null && batch_values === null && dv !== null && length === deps?.length && reaction.edges === deps && (flags2 & (BLOCK_EFFECT | ASYNC)) === 0) {
    for (var i = 0; i < length; i++) dv[i] = deps[i].wv;
    if (dv.length !== length) dv.length = length;
    if ((flags2 & DERIVED) !== 0) set_derived_value(
      /** @type {Derived} */
      reaction,
      value,
      error
    );
    return;
  }
  update_record(reaction, flags2, length, value, error);
}
function set_derived_value(derived2, value, error) {
  var flags2 = derived2.f & ~ASSIGNED;
  if (error || (flags2 & ERROR_VALUE) !== 0 || !derived2.equals(value)) {
    derived2.v = value;
    derived2.wv = increment_write_version(true);
    flags2 = error ? flags2 | ERROR_VALUE : flags2 & ~ERROR_VALUE;
  }
  derived2.f = flags2;
  update_derived_status(derived2);
}
function update_record(reaction, flags2, length, value, error) {
  var should_record = is_recorded_effect(flags2);
  if (batch_values !== null && (flags2 & DERIVED) !== 0) {
    var written = batch_values.get(
      /** @type {Derived} */
      reaction
    );
    if (written !== void 0 && written.wv !== /** @type {Derived} */
    reaction.wv) {
      should_record = true;
    }
  }
  var deps = reaction.deps;
  var read = deps;
  if (new_deps !== null || skipped_deps !== deps?.length) {
    read = skipped_deps === 0 ? new_deps : (
      /** @type {Value[]} */
      deps.slice(0, skipped_deps).concat(new_deps ?? [])
    );
  }
  var dv = !should_record && batch_values === null && reaction.dv !== null ? reaction.dv : [];
  for (var i = 0; i < length; i++) {
    var dep = (
      /** @type {Value[]} */
      read[i]
    );
    dv[i] = seen_version(dep);
    if (batch_values !== null && (flags2 & DERIVED) !== 0 && (dv[i] !== dep.wv || (dep.f & (DERIVED | CLEAN)) === DERIVED)) {
      should_record = true;
    }
  }
  if (dv.length !== length) dv.length = length;
  if (!should_record && batch_values !== null && (flags2 & DERIVED) !== 0) {
    keep_global_run(
      /** @type {Derived} */
      reaction,
      flags2
    );
  }
  var keep = should_record || has_batch_record(reaction);
  var tracking = effect_tracking() && (reaction.f & CONNECTED) !== 0;
  var edges = reaction.edges;
  if (should_record && edges !== null) {
    if (new_deps !== null) {
      reaction.edges = edges = edges.slice();
      for (dep of new_deps) {
        if (!includes.call(edges, dep)) {
          edges.push(dep);
          if (tracking) (dep.reactions ??= []).push(reaction);
        }
      }
    }
  } else if (!keep && edges === deps) {
    if (edges !== null) {
      for (i = skipped_deps; i < edges.length; i++) remove_reaction(reaction, edges[i]);
    }
    if (tracking && new_deps !== null) {
      for (dep of new_deps) (dep.reactions ??= []).push(reaction);
    }
    reaction.edges = read;
  } else {
    var added = new Set(read);
    if (keep) {
      for (var b = first_batch; b !== null; b = b.next) {
        for (dep of b.records?.get(reaction)?.deps ?? []) added.add(dep);
      }
    }
    var next2 = keep ? Array.from(added) : read;
    for (dep of edges ?? []) {
      if (!added.delete(dep)) remove_reaction(reaction, dep);
    }
    if (tracking) {
      for (dep of added) (dep.reactions ??= []).push(reaction);
    }
    reaction.edges = next2;
  }
  if (should_record) {
    var batch = (
      /** @type {Batch} */
      view_batch
    );
    (batch.records ??= /* @__PURE__ */ new Map()).set(
      reaction,
      (flags2 & DERIVED) !== 0 ? {
        deps: read,
        dv,
        v: value,
        e: error,
        wv: derived_version(
          /** @type {Derived} */
          reaction,
          batch,
          value,
          error
        ),
        ac: abort_controller
      } : { deps: read, dv, ac: abort_controller }
    );
  } else {
    reaction.deps = read;
    reaction.dv = dv;
    if ((flags2 & DERIVED) !== 0) {
      set_derived_value(
        /** @type {Derived} */
        reaction,
        value,
        error
      );
      view_batch?.records?.delete(reaction);
    }
  }
}
function keep_global_run(derived2, flags2) {
  var dv = derived2.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    dv === null || dv.length === 0 || // an assigned value isn't a run, see `get_view`
    (flags2 & ASSIGNED) !== 0
  ) {
    return;
  }
  var record;
  for (var batch = first_batch; batch !== null; batch = batch.next) {
    if (batch !== view_batch && !batch.records?.has(derived2)) {
      {
        record ??= {
          deps: derived2.deps,
          dv: dv.slice(),
          v: derived2.v,
          wv: derived2.wv,
          e: (flags2 & ERROR_VALUE) !== 0
        };
        (batch.records ??= /* @__PURE__ */ new Map()).set(derived2, record);
      }
    }
  }
}
function seen_version(signal) {
  if (batch_values === null) return signal.wv;
  if ((signal.f & DERIVED) !== 0) {
    var cache = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      view_cache
    );
    var cached = cache.get(
      /** @type {Derived} */
      signal
    );
    if (cached !== void 0) return cached.wv;
    return view_read_versions?.get(
      /** @type {Derived} */
      signal
    ) ?? -1;
  }
  return (batch_values.get(signal) ?? signal).wv;
}
function derived_version(derived2, batch, value, error) {
  if (!error) {
    var previous = (
      /** @type {DerivedRecord | undefined} */
      batch.get_record(derived2)
    );
    if (previous !== void 0 && !previous.e && derived2.equals.call(previous, value)) {
      return previous.wv;
    }
    if ((derived2.f & ERROR_VALUE) === 0 && derived2.equals(value)) return derived2.wv;
  }
  return increment_write_version(true);
}
function promote_record(reaction, record) {
  reaction.deps = record.deps;
  reaction.dv = (reaction.f & DERIVED) !== 0 ? record.dv.slice() : record.dv;
  if ((reaction.f & DERIVED) !== 0) {
    var derived2 = (
      /** @type {Derived} */
      reaction
    );
    derived2.v = record.v;
    derived2.wv = /** @type {number} */
    record.wv;
    derived2.f = (record.e ? derived2.f | ERROR_VALUE : derived2.f & ~ERROR_VALUE) & ~ASSIGNED;
    update_derived_status(derived2);
  }
  reaction.ac = record.ac ?? null;
  record.ac = null;
}
function has_batch_record(reaction) {
  for (var batch = first_batch; batch !== null; batch = batch.next) {
    if (batch.records?.has(reaction)) return true;
  }
  return false;
}
function prune_edges(effect2) {
  var edges = effect2.edges;
  var deps = effect2.deps;
  if (edges === deps || has_batch_record(effect2)) return;
  for (
    var dep of
    /** @type {Value[]} */
    edges
  ) {
    if (deps === null || !includes.call(deps, dep)) remove_reaction(effect2, dep);
  }
  effect2.edges = deps;
}
function add_reaction(signal, reaction) {
  var reactions = signal.reactions ??= [];
  if (!includes.call(reactions, reaction)) reactions.push(reaction);
}
function remove_reaction(signal, dependency) {
  let reactions = dependency.reactions;
  if (reactions !== null) {
    var index2 = index_of.call(reactions, signal);
    if (index2 !== -1) {
      var new_length = reactions.length - 1;
      if (new_length === 0) {
        reactions = dependency.reactions = null;
      } else {
        reactions[index2] = reactions[new_length];
        reactions.pop();
      }
    }
  }
  if (reactions === null && (dependency.f & DERIVED) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (new_deps === null || !includes.call(new_deps, dependency))) {
    var derived2 = (
      /** @type {Derived} */
      dependency
    );
    if ((derived2.f & CONNECTED) !== 0) {
      derived2.f ^= CONNECTED;
      view_cache?.delete(derived2);
    }
    if (derived2.v !== UNINITIALIZED) {
      update_derived_status(derived2);
    }
    freeze_derived_effects(derived2);
    remove_reactions(derived2);
  }
}
function remove_reactions(signal) {
  var dependencies = signal.edges;
  if (dependencies === null) return;
  for (var i = 0; i < dependencies.length; i++) {
    remove_reaction(signal, dependencies[i]);
  }
}
function update_effect(effect2) {
  var flags2 = effect2.f;
  if ((flags2 & DESTROYED) !== 0) {
    return;
  }
  set_signal_status(effect2, CLEAN);
  var previous_effect = active_effect;
  active_effect = effect2;
  try {
    if ((flags2 & (BLOCK_EFFECT | MANAGED_EFFECT)) !== 0) {
      destroy_block_effect_children(effect2);
    } else {
      destroy_effect_children(effect2);
    }
    execute_effect_teardown(effect2);
    var teardown2 = update_reaction(effect2);
    effect2.teardown = typeof teardown2 === "function" ? teardown2 : null;
    effect2.wv = write_version;
    var dep;
    if (DEV && tracing_mode_flag && (effect2.f & DIRTY) !== 0 && effect2.edges !== null) ;
  } finally {
    active_effect = previous_effect;
  }
}
async function tick() {
  await Promise.resolve();
  flushSync();
}
function get(signal) {
  var flags2 = signal.f;
  var is_derived = (flags2 & DERIVED) !== 0;
  var should_connect = false;
  var late_reader = null;
  if (active_reaction !== null && !untracking) {
    var destroyed = active_effect !== null && (active_effect.f & DESTROYED) !== 0;
    if (!destroyed && (current_sources === null || !current_sources.has(signal))) {
      should_connect = is_derived && (signal.f & CONNECTED) === 0 && (active_reaction.f & CONNECTED) !== 0;
      var deps = active_reaction.deps;
      if ((active_reaction.f & REACTION_IS_UPDATING) !== 0) {
        if (signal.rv < read_version) {
          signal.rv = read_version;
          if (new_deps === null && deps !== null && deps[skipped_deps] === signal) {
            skipped_deps++;
          } else if (new_deps === null) {
            new_deps = [signal];
          } else {
            new_deps.push(signal);
          }
        }
      } else {
        late_reader = active_reaction;
        var edges = active_reaction.edges;
        if (edges === null || !includes.call(edges, signal)) {
          active_reaction.edges = edges === null ? [signal] : [...edges, signal];
        }
        add_reaction(signal, active_reaction);
      }
    }
  }
  if (is_destroying_effect) {
    var held = teardown_view(signal);
    if (held !== void 0) {
      if (held.e) throw held.v;
      return held.v;
    }
  }
  var view;
  if (is_derived) {
    var derived2 = (
      /** @type {Derived} */
      signal
    );
    var is_new = (derived2.f & REACTION_RAN) === 0;
    if (should_connect) {
      derived2.f |= CONNECTED;
    }
    if ((flags2 & CONNECTED) === 0 && !is_new && checked_deps === 0) {
      checked_deps = 1;
      try {
        if (batch_values === null) {
          update_derived(derived2);
        } else {
          view = get_view(derived2);
        }
      } finally {
        end_derived_checks();
      }
    } else if (batch_values === null) {
      update_derived(derived2);
    } else {
      view = get_view(derived2);
    }
    if (view !== void 0 && (derived2.f & CONNECTED) === 0 && active_reaction !== null && !untracking && (active_reaction.f & REACTION_IS_UPDATING) !== 0) {
      var seen2 = (view_read_versions ??= /* @__PURE__ */ new Map()).get(derived2);
      view_read_versions.set(derived2, seen2 === void 0 || seen2 === view.wv ? view.wv : -1);
    }
    if (should_connect && !is_new) {
      unfreeze_derived_effects(derived2);
      reconnect(derived2);
    }
  } else if (batch_values !== null) {
    view = batch_values.get(signal);
  }
  if (late_reader !== null) {
    record_late_read(late_reader, signal, view === void 0 ? signal.wv : view.wv);
  }
  if (view !== void 0 && view !== signal) {
    if (view.e) throw view.v;
    return view.v;
  }
  if ((signal.f & ERROR_VALUE) !== 0) {
    throw signal.v;
  }
  return signal.v;
}
function record_late_read(reaction, signal, version) {
  var run = run_of(reaction);
  var deps = run.deps;
  if (run.dv !== null && (deps === null || !includes.call(deps, signal))) {
    run.deps = deps === null ? [signal] : [...deps, signal];
    run.dv.push(version);
  }
}
function reconnect(derived2) {
  derived2.f |= CONNECTED;
  if (derived2.edges === null) return;
  for (const dep of derived2.edges) {
    add_reaction(dep, derived2);
    if ((dep.f & DERIVED) !== 0 && (dep.f & CONNECTED) === 0) {
      unfreeze_derived_effects(
        /** @type {Derived} */
        dep
      );
      reconnect(
        /** @type {Derived} */
        dep
      );
    }
  }
}
function teardown_view(signal) {
  var written = signal.wv > teardown_version ? void 0 : teardown_context?.reverted_values.get(signal);
  if ((signal.f & DERIVED) === 0) return written;
  var derived2 = (
    /** @type {Derived} */
    signal
  );
  var cache = (teardown_context ?? push_teardown_context()).derived_cache;
  var record = cache.get(derived2);
  if (record !== void 0) return record;
  var held = written ?? batch_values?.get(derived2);
  var assigned = held === void 0 ? (derived2.f & ASSIGNED) !== 0 : held.assigned;
  var dv = held === void 0 && !assigned ? derived2.dv : null;
  var deps = derived2.deps ?? [];
  var holds = assigned || dv !== null;
  var length = dv?.length ?? deps.length;
  held ??= {
    v: derived2.v,
    wv: derived2.wv,
    e: (derived2.f & ERROR_VALUE) !== 0,
    assigned: (derived2.f & ASSIGNED) !== 0
  };
  for (var i = 0; holds && i < length; i++) {
    var version = teardown_version_of(deps[i]);
    holds = dv === null ? version <= held.wv : version === dv[i];
  }
  if (holds) {
    record = held;
  } else {
    execute_derived(derived2);
    record = teardown_run;
    if (held.wv < record.wv && !held.e && !record.e && derived2.equals.call(held, record.v)) {
      record.wv = held.wv;
    }
  }
  cache.set(derived2, record);
  return record;
}
function teardown_version_of(signal) {
  return (teardown_view(signal) ?? batch_values?.get(signal) ?? signal).wv;
}
function untrack(fn) {
  var previous_untracking = untracking;
  try {
    untracking = true;
    return fn();
  } finally {
    untracking = previous_untracking;
  }
}
function is_capture_event(name) {
  return name.endsWith("capture") && name !== "gotpointercapture" && name !== "lostpointercapture";
}
const DELEGATED_EVENTS = [
  "beforeinput",
  "click",
  "change",
  "dblclick",
  "contextmenu",
  "focusin",
  "focusout",
  "input",
  "keydown",
  "keyup",
  "mousedown",
  "mousemove",
  "mouseout",
  "mouseover",
  "mouseup",
  "pointerdown",
  "pointermove",
  "pointerout",
  "pointerover",
  "pointerup",
  "touchend",
  "touchmove",
  "touchstart"
];
function can_delegate_event(event_name) {
  return DELEGATED_EVENTS.includes(event_name);
}
const ATTRIBUTE_ALIASES = {
  // no `class: 'className'` because we handle that separately
  formnovalidate: "formNoValidate",
  ismap: "isMap",
  nomodule: "noModule",
  playsinline: "playsInline",
  readonly: "readOnly",
  defaultvalue: "defaultValue",
  defaultchecked: "defaultChecked",
  srcobject: "srcObject",
  novalidate: "noValidate",
  allowfullscreen: "allowFullscreen",
  disablepictureinpicture: "disablePictureInPicture",
  disableremoteplayback: "disableRemotePlayback"
};
function normalize_attribute(name) {
  name = name.toLowerCase();
  return ATTRIBUTE_ALIASES[name] ?? name;
}
const PASSIVE_EVENTS = ["touchstart", "touchmove"];
function is_passive_event(name) {
  return PASSIVE_EVENTS.includes(name);
}
const event_symbol = /* @__PURE__ */ Symbol("events");
const propagation_stopped_at = /* @__PURE__ */ Symbol("propagation stopped at");
const all_registered_events = /* @__PURE__ */ new Set();
const root_event_handles = /* @__PURE__ */ new Set();
function replay_events(dom) {
  if (!hydrating) return;
  remove_attribute(dom, "onload");
  remove_attribute(dom, "onerror");
  const event2 = dom.__e;
  if (event2 !== void 0) {
    dom.__e = void 0;
    queueMicrotask(() => {
      if (dom.isConnected) {
        dispatch_event(dom, event2);
      }
    });
  }
}
function create_event(event_name, dom, handler, options = {}) {
  function target_handler(...args) {
    var event2 = (
      /** @type {Event} */
      args[0]
    );
    if (!options.capture) {
      handle_event_propagation.call(dom, event2);
    }
    if (options.capture || event2[propagation_stopped_at] !== dom) {
      return without_reactive_context(() => {
        return handler?.call(this, event2);
      });
    }
  }
  add_event_listener(dom, event_name, target_handler, options);
  return target_handler;
}
function event(event_name, dom, handler, capture, passive) {
  var options = { capture, passive };
  var target_handler = create_event(event_name, dom, handler, options);
  if (
    // if there's a renderer we will never add to body, window or document.
    dom === document.body || // @ts-ignore
    dom === window || // @ts-ignore
    dom === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
    dom instanceof HTMLMediaElement
  ) {
    teardown(() => {
      remove_event_listener(dom, event_name, target_handler, options);
    });
  }
}
function delegated(event_name, element, handler) {
  (element[event_symbol] ??= {})[event_name] = handler;
}
function delegate(events) {
  for (var i = 0; i < events.length; i++) {
    all_registered_events.add(events[i]);
  }
  for (var fn of root_event_handles) {
    fn(events);
  }
}
const delegated_listeners = /* @__PURE__ */ new Map();
function listen_to_delegated_events(target) {
  var registered_events = /* @__PURE__ */ new Set();
  var event_handle = (events) => {
    for (var i = 0; i < events.length; i++) {
      var event_name = events[i];
      if (registered_events.has(event_name)) continue;
      registered_events.add(event_name);
      var passive = is_passive_event(event_name);
      for (const node of [target, document]) {
        var counts = delegated_listeners.get(node);
        if (counts === void 0) {
          counts = /* @__PURE__ */ new Map();
          delegated_listeners.set(node, counts);
        }
        var count = counts.get(event_name);
        if (count === void 0) {
          node.addEventListener(event_name, handle_event_propagation, { passive });
          counts.set(event_name, 1);
        } else {
          counts.set(event_name, count + 1);
        }
      }
    }
  };
  event_handle(array_from(all_registered_events));
  root_event_handles.add(event_handle);
  return () => {
    for (var event_name of registered_events) {
      for (const node of [target, document]) {
        var counts = (
          /** @type {Map<string, number>} */
          delegated_listeners.get(node)
        );
        var count = (
          /** @type {number} */
          counts.get(event_name)
        );
        if (--count == 0) {
          node.removeEventListener(event_name, handle_event_propagation);
          counts.delete(event_name);
          if (counts.size === 0) {
            delegated_listeners.delete(node);
          }
        } else {
          counts.set(event_name, count);
        }
      }
    }
    root_event_handles.delete(event_handle);
  };
}
let last_propagated_event = null;
let last_propagated_event_clear_scheduled = false;
function handle_event_propagation(event2) {
  var handler_element = this;
  var was_stopped = event2.cancelBubble;
  if (was_stopped && event2[propagation_stopped_at] === handler_element) return;
  if (!was_stopped) {
    delete event2[propagation_stopped_at];
  }
  var owner_document = (
    /** @type {Node} */
    handler_element.ownerDocument
  );
  var event_name = event2.type;
  var path = event2.composedPath?.() || [];
  var current_target = (
    /** @type {null | Element} */
    path[0] || event2.target
  );
  last_propagated_event = event2;
  if (!last_propagated_event_clear_scheduled) {
    last_propagated_event_clear_scheduled = true;
    setTimeout(() => {
      last_propagated_event_clear_scheduled = false;
      last_propagated_event = null;
    });
  }
  var path_idx = 0;
  var handled_at = last_propagated_event === event2 && event2[event_symbol];
  if (handled_at) {
    var at_idx = path.indexOf(handled_at);
    if (at_idx !== -1 && (handler_element === document || handler_element === /** @type {any} */
    window)) {
      event2[event_symbol] = handler_element;
      return;
    }
    var handler_idx = path.indexOf(handler_element);
    if (handler_idx === -1) {
      return;
    }
    if (at_idx <= handler_idx) {
      path_idx = at_idx;
    }
  }
  current_target = /** @type {Element} */
  path[path_idx] || event2.target;
  if (current_target === handler_element) return;
  define_property(event2, "currentTarget", {
    configurable: true,
    get() {
      return current_target || owner_document;
    }
  });
  var previous_reaction = active_reaction;
  var previous_effect = active_effect;
  set_active_reaction(null);
  set_active_effect(null);
  try {
    var throw_error;
    var other_errors = [];
    while (current_target !== null) {
      if (current_target === handler_element) break;
      try {
        var delegated2 = current_target[event_symbol]?.[event_name];
        if (delegated2 != null && (!/** @type {any} */
        current_target.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
        // -> the target could not have been disabled because it emits the event in the first place
        event2.target === current_target)) {
          delegated2.call(current_target, event2);
        }
      } catch (error) {
        if (throw_error) {
          other_errors.push(error);
        } else {
          throw_error = error;
        }
      }
      if (event2.cancelBubble) {
        if (!was_stopped) {
          event2[propagation_stopped_at] = handler_element;
        }
        break;
      }
      path_idx++;
      current_target = path_idx < path.length ? (
        /** @type {Element} */
        path[path_idx]
      ) : null;
    }
    if (throw_error) {
      for (let error of other_errors) {
        queueMicrotask(() => {
          throw error;
        });
      }
      throw throw_error;
    }
  } finally {
    current_target = null;
    event2[event_symbol] = handler_element;
    delete event2.currentTarget;
    set_active_reaction(previous_reaction);
    set_active_effect(previous_effect);
  }
}
const policy = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (html2) => {
      return html2;
    }
  })
);
function create_trusted_html(html2) {
  return (
    /** @type {string} */
    policy?.createHTML(html2) ?? html2
  );
}
function create_fragment_from_html(html2) {
  var elem = create_element("template");
  set_inner_html(elem, create_trusted_html(html2.replaceAll("<!>", "<!---->")));
  return elem.content;
}
function assign_nodes(start, end) {
  var effect2 = (
    /** @type {Effect} */
    active_effect
  );
  if (effect2.nodes === null) {
    effect2.nodes = { start, end, a: null, t: null };
  }
}
// @__NO_SIDE_EFFECTS__
function from_html(content, flags2) {
  var is_fragment = (flags2 & TEMPLATE_FRAGMENT) !== 0;
  var node;
  var has_start = !content.startsWith("<!>");
  return () => {
    if (hydrating) {
      assign_nodes(hydrate_node, null);
      return hydrate_node;
    }
    if (node === void 0) {
      node = create_fragment_from_html(has_start ? content : "<!>" + content);
      if (!is_fragment) node = /** @type {TemplateNode} */
      /* @__PURE__ */ get_first_child(node);
    }
    var clone = (
      /** @type {TemplateNode} */
      import_node(node, true)
    );
    if (is_fragment) {
      var start = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ get_first_child(clone)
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
// @__NO_SIDE_EFFECTS__
function from_namespace(content, flags2, ns = "svg") {
  var has_start = !content.startsWith("<!>");
  var wrapped = `<${ns}>${has_start ? content : "<!>" + content}</${ns}>`;
  var node;
  return () => {
    if (hydrating) {
      assign_nodes(hydrate_node, null);
      return hydrate_node;
    }
    if (!node) {
      var fragment = (
        /** @type {DocumentFragment} */
        create_fragment_from_html(wrapped)
      );
      var root2 = (
        /** @type {Element} */
        /* @__PURE__ */ get_first_child(fragment)
      );
      {
        node = /** @type {Element} */
        /* @__PURE__ */ get_first_child(root2);
      }
    }
    var clone = (
      /** @type {TemplateNode} */
      import_node(node, true)
    );
    {
      assign_nodes(clone, clone);
    }
    return clone;
  };
}
// @__NO_SIDE_EFFECTS__
function from_svg(content, flags2) {
  return /* @__PURE__ */ from_namespace(content, flags2, "svg");
}
function text(value = "") {
  if (!hydrating) {
    var t = create_text(value + "");
    assign_nodes(t, t);
    return t;
  }
  var node = hydrate_node;
  if (node_type(node) !== TEXT_NODE) {
    insert_before(node, node = create_hydration_text());
    set_hydrate_node(node);
  } else {
    merge_text_nodes(
      /** @type {Text} */
      node
    );
  }
  assign_nodes(node, node);
  return node;
}
function comment() {
  if (hydrating) {
    assign_nodes(hydrate_node, null);
    return hydrate_node;
  }
  var frag = create_fragment();
  var start = create_comment("");
  var anchor = create_anchor();
  append_child(frag, start);
  append_child(frag, anchor);
  assign_nodes(start, anchor);
  return frag;
}
function append(anchor, dom) {
  if (hydrating) {
    var effect2 = (
      /** @type {Effect & { nodes: EffectNodes }} */
      active_effect
    );
    if ((effect2.f & REACTION_RAN) === 0 || effect2.nodes.end === null) {
      effect2.nodes.end = hydrate_node;
    }
    hydrate_next();
    return;
  }
  if (anchor === null) {
    return;
  }
  insert_before(
    anchor,
    /** @type {Node} */
    dom
  );
}
var flags = EFFECT_TRANSPARENT | EFFECT_PRESERVED;
class Boundary {
  /** @type {Boundary | null} */
  parent;
  is_pending = false;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #anchor;
  /** @type {TemplateNode | null} */
  #hydrate_open = hydrating ? hydrate_node : null;
  /** @type {BoundaryProps} */
  #props;
  /** @type {((anchor: Node) => void)} */
  #children;
  /** @type {Effect} */
  #effect;
  /** @type {Effect | null} */
  #main_effect = null;
  /** @type {Effect | null} */
  #pending_effect = null;
  /** @type {Effect | null} */
  #failed_effect = null;
  /** @type {DocumentFragment | null} */
  #offscreen_fragment = null;
  /**
   * The number of pending async deriveds/expressions. Public so that `pending()` can
   * create the `effect_pending` source with the current count
   */
  local_pending_count = 0;
  #pending_count_update_queued = false;
  /**
   * User effects created inside this boundary. They will run when the boundary is revealed
   * @type {Effect[]}
   */
  #effects = [];
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes. Created and cleared by `pending()` (outside the class, so
   * that `createSubscriber` is tree-shaken when `$effect.pending()` is unused)
   * @type {Source<number> | null}
   */
  effect_pending = null;
  /**
   * Subscribes the current reaction to `effect_pending`. Created by `pending()` on first use
   * @type {(() => void) | null}
   */
  effect_pending_subscriber = null;
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(node, props, children, transform_error) {
    this.#anchor = node;
    this.#props = props;
    this.#children = (anchor) => {
      var effect2 = (
        /** @type {Effect} */
        active_effect
      );
      effect2.b = this;
      effect2.f |= BOUNDARY_EFFECT;
      children(anchor);
    };
    this.parent = /** @type {Effect} */
    active_effect.b;
    this.transform_error = transform_error ?? this.parent?.transform_error ?? ((e) => e);
    this.#effect = block(() => {
      if (hydrating) {
        const comment_data = read_hydration_instruction(
          /** @type {TemplateNode} */
          this.#hydrate_open
        );
        hydrate_next();
        const server_rendered_failed = comment_data.startsWith(HYDRATION_START_FAILED);
        if (server_rendered_failed) {
          const serialized_error = JSON.parse(comment_data.slice(HYDRATION_START_FAILED.length));
          this.#hydrate_failed_content(serialized_error);
        } else {
          this.#hydrate_resolved_content();
        }
      } else {
        this.#render();
      }
    }, flags);
    if (hydrating) {
      this.#anchor = hydrate_node;
    }
  }
  #hydrate_resolved_content() {
    var was_hydrating = hydrating;
    try {
      this.#main_effect = branch(() => this.#children(this.#anchor));
    } catch (error) {
      if (was_hydrating) set_hydrating(true);
      this.error(error);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #hydrate_failed_content(error) {
    const failed = this.#props.failed;
    const { reset: reset2, invoke_onerror } = this.#create_reset(error);
    queue_micro_task(invoke_onerror);
    if (!failed) return;
    this.#failed_effect = branch(() => {
      failed(
        this.#anchor,
        () => error,
        () => reset2
      );
    });
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #create_reset(error) {
    var did_reset = false;
    var calling_on_error = false;
    const reset2 = () => {
      if (this.#is_destroyed()) return;
      if (did_reset) {
        svelte_boundary_reset_noop();
        return;
      }
      did_reset = true;
      if (calling_on_error) {
        svelte_boundary_reset_onerror();
      }
      if (this.#failed_effect !== null) {
        pause_effect(this.#failed_effect, () => {
          this.#failed_effect = null;
        });
      }
      this.#run(() => {
        this.#render();
      });
    };
    const invoke_onerror = () => {
      if (this.#is_destroyed()) return;
      try {
        calling_on_error = true;
        this.#props.onerror?.(error, reset2);
        calling_on_error = false;
      } catch (err) {
        invoke_error_boundary(err, this.#effect && this.#effect.parent);
      }
    };
    return { reset: reset2, invoke_onerror };
  }
  #is_destroyed() {
    return (this.#effect.f & (DESTROYED | DESTROYING)) !== 0;
  }
  #hydrate_pending_content() {
    this.#props.pending;
    return;
  }
  #render() {
    try {
      this.local_pending_count = 0;
      this.#main_effect = branch(() => {
        this.#children(this.#anchor);
      });
      const pending = async_mode_flag ? this.#props.pending : void 0;
      var batch = Batch.ensure();
      var fragment;
      if (pending && !this.is_ready(batch)) ;
    } catch (error) {
      this.error(error);
    }
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(effect2) {
    this.#effects.push(effect2);
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #run(fn) {
    var previous_effect = active_effect;
    var previous_reaction = active_reaction;
    var previous_ctx = component_context;
    set_active_effect(this.#effect);
    set_active_reaction(this.#effect);
    set_component_context(this.#effect.ctx);
    try {
      Batch.ensure();
      return fn();
    } finally {
      set_active_effect(previous_effect);
      set_active_reaction(previous_reaction);
      set_component_context(previous_ctx);
    }
  }
  /**
   * @param {Batch} batch
   */
  is_ready(batch) {
    return batch.is_boundary_ready(
      /** @type {Effect} */
      this.#main_effect
    );
  }
  reveal() {
    this.is_pending = false;
    if (this.#pending_effect) {
      pause_effect(this.#pending_effect, () => {
        this.#pending_effect = null;
      });
    }
    if (this.#offscreen_fragment) {
      try {
        insert_before(this.#anchor, this.#offscreen_fragment);
        this.#offscreen_fragment = null;
      } finally {
      }
    }
  }
  /**
   * @param {Effect[]} queue
   */
  queue_effects(queue) {
    for (const effect2 of this.#effects) {
      set_signal_status(effect2, DIRTY);
      queue.push(effect2);
    }
    this.#effects.length = 0;
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(d) {
    return;
  }
  /** @param {unknown} error */
  error(error) {
    if (error === HYDRATION_ERROR) {
      throw error;
    }
    {
      throw error;
    }
  }
  /**
   * @param {unknown} error
   */
  #handle_error(error) {
    return;
  }
}
function set_text(text2, value) {
  var str = value == null ? "" : typeof value === "object" ? `${value}` : value;
  if (str !== /** @type {any} */
  (text2[TEXT_CACHE] ??= get_node_value(text2))) {
    text2[TEXT_CACHE] = str;
    set_node_value(text2, `${str}`);
  }
}
function mount(component, options) {
  return _mount(component, options);
}
function _mount(Component, options) {
  return _mount_inner(Component, options);
}
function _mount_inner(Component, { target, anchor, props = {}, events, context, intro = true, transformError, renderer }) {
  var component = void 0;
  var unmount2 = component_root(() => {
    var anchor_node = anchor ?? /** @type {Text} */
    append_child(
      /** @type {Node} */
      target,
      create_anchor()
    );
    new Boundary(
      /** @type {TemplateNode} */
      anchor_node,
      {
        pending: () => {
        }
      },
      (anchor_node2) => {
        push({});
        var ctx = (
          /** @type {ComponentContext} */
          component_context
        );
        if (context) ctx.c = context;
        if (events) {
          props.$$events = events;
        }
        if (hydrating) {
          assign_nodes(
            /** @type {TemplateNode} */
            anchor_node2,
            null
          );
        }
        component = Component(anchor_node2, props) || mark_as_component();
        if (hydrating) {
          active_effect.nodes.end = hydrate_node;
          if (hydrate_node === null || node_type(hydrate_node) !== COMMENT_NODE || get_node_value(hydrate_node) !== HYDRATION_END) {
            hydration_mismatch();
            throw HYDRATION_ERROR;
          }
        }
        pop();
      },
      transformError
    );
    var stop_listening = renderer ? null : listen_to_delegated_events(
      /** @type {EventTarget} */
      target
    );
    return () => {
      stop_listening?.();
      if (anchor_node !== anchor) {
        var parent = get_parent_node(
          /** @type {Node} */
          anchor_node
        );
        if (parent) remove_child(
          parent,
          /** @type {ChildNode} */
          anchor_node
        );
      }
    };
  });
  mounted_components.set(component, unmount2);
  return component;
}
let mounted_components = /* @__PURE__ */ new WeakMap();
function unmount(component, options) {
  const fn = mounted_components.get(component);
  if (fn) {
    mounted_components.delete(component);
    return fn(options);
  }
  return Promise.resolve();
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
      for (const [k, effect2] of this.#onscreen) {
        if (k === key || this.#outroing.has(k)) continue;
        const on_destroy = () => {
          const keys = Array.from(this.#batches.values());
          if (keys.includes(k)) {
            var fragment = create_fragment();
            move_effect(effect2, fragment);
            append_child(fragment, create_anchor());
            this.#offscreen.set(k, { effect: effect2, fragment });
          } else {
            destroy_effect(effect2);
          }
          this.#outroing.delete(k);
          this.#onscreen.delete(k);
        };
        if (this.#transition || !onscreen) {
          this.#outroing.add(k);
          pause_effect(effect2, on_destroy, false);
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
        var effect2 = branch(() => fn(target));
        effect2.f |= EFFECT_OFFSCREEN;
        batch.unskip_new_effect(effect2);
        this.#offscreen.set(key, { effect: effect2, fragment });
      } else {
        this.#onscreen.set(
          key,
          branch(() => fn(this.anchor))
        );
      }
    }
    this.#batches.set(batch, key);
    if (defer) {
      for (const [k, effect3] of this.#onscreen) {
        if (k === key) {
          batch.unskip_effect(effect3);
        } else {
          batch.skip_effect(effect3);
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
      if (hydrating) {
        this.anchor = hydrate_node;
      }
      this.#commit(batch);
    }
  }
}
function if_block(node, fn, elseif = false) {
  var marker;
  if (hydrating) {
    marker = hydrate_node;
    hydrate_next();
  }
  var branches = new BranchManager(node);
  var flags2 = elseif ? EFFECT_TRANSPARENT : 0;
  function update_branch(key, fn2) {
    if (hydrating) {
      var data = read_hydration_instruction(
        /** @type {TemplateNode} */
        marker
      );
      if (key !== parseInt(data.substring(1))) {
        var anchor = skip_nodes();
        set_hydrate_node(anchor);
        branches.anchor = anchor;
        set_hydrating(false);
        branches.ensure(key, fn2);
        set_hydrating(true);
        return;
      }
    }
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
  }, flags2);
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
function append_styles(styles, important = false) {
  var separator = important ? " !important;" : ";";
  var css = "";
  for (var key of Object.keys(styles)) {
    var value = styles[key];
    if (value != null && value !== "") {
      css += " " + key + ": " + value + separator;
    }
  }
  return css;
}
function to_css_name(name) {
  if (name[0] !== "-" || name[1] !== "-") {
    return name.toLowerCase();
  }
  return name;
}
function to_style(value, styles) {
  if (styles) {
    var new_style = "";
    var normal_styles;
    var important_styles;
    if (Array.isArray(styles)) {
      normal_styles = styles[0];
      important_styles = styles[1];
    } else {
      normal_styles = styles;
    }
    if (value) {
      value = String(value).replaceAll(/\/\*.*?\*\//g, "").trim();
      var in_str = false;
      var in_apo = 0;
      var in_comment = false;
      var reserved_names = [];
      if (normal_styles) {
        reserved_names.push(...Object.keys(normal_styles).map(to_css_name));
      }
      if (important_styles) {
        reserved_names.push(...Object.keys(important_styles).map(to_css_name));
      }
      var start_index = 0;
      var name_index = -1;
      const len = value.length;
      for (var i = 0; i < len; i++) {
        var c = value[i];
        if (in_comment) {
          if (c === "/" && value[i - 1] === "*") {
            in_comment = false;
          }
        } else if (in_str) {
          if (in_str === c) {
            in_str = false;
          }
        } else if (c === "/" && value[i + 1] === "*") {
          in_comment = true;
        } else if (c === '"' || c === "'") {
          in_str = c;
        } else if (c === "(") {
          in_apo++;
        } else if (c === ")") {
          in_apo--;
        }
        if (!in_comment && in_str === false && in_apo === 0) {
          if (c === ":" && name_index === -1) {
            name_index = i;
          } else if (c === ";" || i === len - 1) {
            if (name_index !== -1) {
              var name = to_css_name(value.substring(start_index, name_index).trim());
              if (!reserved_names.includes(name)) {
                if (c !== ";") {
                  i++;
                }
                var property = value.substring(start_index, i).trim();
                new_style += " " + property + ";";
              }
            }
            start_index = i + 1;
            name_index = -1;
          }
        }
      }
    }
    if (normal_styles) {
      new_style += append_styles(normal_styles);
    }
    if (important_styles) {
      new_style += append_styles(important_styles, true);
    }
    new_style = new_style.trim();
    return new_style === "" ? null : new_style;
  }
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
    let effect2 = to_destroy[i];
    pause_effect(
      effect2,
      () => {
        if (group) {
          group.pending.delete(effect2);
          group.done.add(effect2);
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
          done.push(effect2);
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
    for (const effect2 of done) {
      group.pending.delete(effect2);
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
function is_outroing(state2, effect2) {
  if (state2.outrogroups !== null) {
    for (const group of state2.outrogroups) {
      if (group.pending.has(effect2) || group.done.has(effect2)) return true;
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
function each(node, flags2, get_collection, get_key, render_fn, fallback_fn = null) {
  var anchor = node;
  var items = /* @__PURE__ */ new Map();
  var is_controlled = (flags2 & EACH_IS_CONTROLLED) !== 0;
  if (is_controlled) {
    var parent_node = (
      /** @type {Element} */
      node
    );
    anchor = hydrating ? set_hydrate_node(/* @__PURE__ */ get_first_child(parent_node)) : (
      /** @type {Text} */
      append_child(parent_node, create_anchor())
    );
  }
  if (hydrating) {
    hydrate_next();
  }
  var fallback = null;
  var each_array = /* @__PURE__ */ derived_safe_equal(() => {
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
      reconcile(state2, array, anchor, flags2, get_key);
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
    var effect3 = state2.effect.last;
    while (effect3 !== null) {
      var prev = effect3.prev;
      if ((effect3.f & BRANCH_EFFECT) !== 0 && effect3 !== fallback) {
        if ((effect3.f & EFFECT_OFFSCREEN) === 0) break;
        selected ??= selected_effects(state2);
        if (!selected.has(effect3) && !is_outroing(state2, effect3)) {
          destroy_effect(effect3);
        }
      }
      effect3 = prev;
    }
  }
  var effect2 = block(() => {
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
          flags2,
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
  var state2 = { effect: effect2, flags: flags2, items, pending, outrogroups: null, fallback };
  first_run = false;
  if (hydrating) {
    anchor = hydrate_node;
  }
}
function skip_to_branch(effect2) {
  while (effect2 !== null && (effect2.f & BRANCH_EFFECT) === 0) {
    effect2 = effect2.next;
  }
  return effect2;
}
function reconcile(state2, array, anchor, flags2, get_key) {
  var is_animated = (flags2 & EACH_IS_ANIMATED) !== 0;
  var length = array.length;
  var items = state2.items;
  var current = skip_to_branch(state2.effect.first);
  var seen2;
  var prev = null;
  var to_animate;
  var matched = [];
  var stashed = [];
  var value;
  var key;
  var effect2;
  var i;
  if (is_animated) {
    for (i = 0; i < length; i += 1) {
      value = array[i];
      key = get_key(value, i);
      effect2 = /** @type {EachItem} */
      items.get(key).e;
      if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
        effect2.nodes?.a?.measure();
        (to_animate ??= /* @__PURE__ */ new Set()).add(effect2);
      }
    }
  }
  for (i = 0; i < length; i += 1) {
    value = array[i];
    key = get_key(value, i);
    effect2 = /** @type {EachItem} */
    items.get(key).e;
    if (state2.outrogroups !== null) {
      for (const group of state2.outrogroups) {
        group.pending.delete(effect2);
        group.done.delete(effect2);
      }
    }
    if ((effect2.f & INERT) !== 0) {
      resume_effect(effect2);
      if (is_animated) {
        effect2.nodes?.a?.unfix();
        (to_animate ??= /* @__PURE__ */ new Set()).delete(effect2);
      }
    }
    if ((effect2.f & EFFECT_OFFSCREEN) !== 0) {
      effect2.f ^= EFFECT_OFFSCREEN;
      if (effect2 === current) {
        move(effect2, null, anchor);
      } else {
        var next2 = prev ? prev.next : current;
        if (effect2 === state2.effect.last) {
          state2.effect.last = effect2.prev;
        }
        if (effect2.prev) effect2.prev.next = effect2.next;
        if (effect2.next) effect2.next.prev = effect2.prev;
        link(state2, prev, effect2);
        link(state2, effect2, next2);
        move(effect2, next2, anchor);
        prev = effect2;
        matched = [];
        stashed = [];
        current = skip_to_branch(prev.next);
        continue;
      }
    }
    if (effect2 !== current) {
      if (seen2 !== void 0 && seen2.has(effect2)) {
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
            seen2.delete(stashed[j]);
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
          seen2.delete(effect2);
          move(effect2, current, anchor);
          link(state2, effect2.prev, effect2.next);
          link(state2, effect2, prev === null ? state2.effect.first : prev.next);
          link(state2, prev, effect2);
          prev = effect2;
        }
        continue;
      }
      matched = [];
      stashed = [];
      while (current !== null && current !== effect2) {
        (seen2 ??= /* @__PURE__ */ new Set()).add(current);
        stashed.push(current);
        current = skip_to_branch(current.next);
      }
      if (current === null) {
        continue;
      }
    }
    if ((effect2.f & EFFECT_OFFSCREEN) === 0) {
      matched.push(effect2);
    }
    prev = effect2;
    current = skip_to_branch(effect2.next);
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
  if (current !== null || seen2 !== void 0) {
    var to_destroy = [];
    if (seen2 !== void 0) {
      for (effect2 of seen2) {
        if ((effect2.f & INERT) === 0) {
          to_destroy.push(effect2);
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
      var controlled_anchor = (flags2 & EACH_IS_CONTROLLED) !== 0 && length === 0 ? anchor : null;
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
      for (effect2 of to_animate) {
        effect2.nodes?.a?.apply();
      }
    });
  }
}
function create_item(items, anchor, value, key, index2, render_fn, flags2, get_collection) {
  var v = (flags2 & EACH_ITEM_REACTIVE) !== 0 ? (flags2 & EACH_ITEM_IMMUTABLE) === 0 ? /* @__PURE__ */ mutable_source(value, false, false) : source(value) : null;
  var i = (flags2 & EACH_INDEX_REACTIVE) !== 0 ? source(index2) : null;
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
function move(effect2, next2, anchor) {
  if (!effect2.nodes) return;
  var node = effect2.nodes.start;
  var end = effect2.nodes.end;
  var dest = next2 && (next2.f & EFFECT_OFFSCREEN) === 0 ? (
    /** @type {EffectNodes} */
    next2.nodes.start
  ) : anchor;
  while (node !== null) {
    var next_node = (
      /** @type {TemplateNode} */
      /* @__PURE__ */ get_next_sibling(node)
    );
    insert_before(dest, node);
    if (node === end) {
      return;
    }
    node = next_node;
  }
}
function link(state2, prev, next2) {
  if (prev === null) {
    state2.effect.first = next2;
  } else {
    prev.next = next2;
  }
  if (next2 === null) {
    state2.effect.last = prev;
  } else {
    next2.prev = prev;
  }
}
function html(node, get_value, is_controlled = false, svg = false, mathml = false, skip_warning = false, location2) {
  var anchor = node;
  var value = "";
  if (is_controlled) {
    var parent_node = (
      /** @type {Element} */
      node
    );
    if (hydrating) {
      anchor = set_hydrate_node(/* @__PURE__ */ get_first_child(parent_node));
    }
  }
  template_effect(() => {
    var effect2 = (
      /** @type {Effect} */
      active_effect
    );
    if (value === (value = get_value() ?? "")) {
      if (hydrating) hydrate_next();
      return;
    }
    if (is_controlled && !hydrating) {
      effect2.nodes = null;
      set_inner_html(
        parent_node,
        /** @type {string} */
        value
      );
      if (value !== "") {
        assign_nodes(
          /** @type {TemplateNode} */
          /* @__PURE__ */ get_first_child(parent_node),
          /** @type {TemplateNode} */
          get_last_child(parent_node)
        );
      }
      return;
    }
    if (effect2.nodes !== null) {
      remove_effect_dom(
        effect2.nodes.start,
        /** @type {TemplateNode} */
        effect2.nodes.end
      );
      effect2.nodes = null;
    }
    if (value === "") return;
    if (hydrating) {
      get_node_value(hydrate_node);
      var next2 = hydrate_next();
      var last = next2;
      while (next2 !== null && (node_type(next2) !== COMMENT_NODE || get_node_value(next2) !== "")) {
        last = next2;
        next2 = /* @__PURE__ */ get_next_sibling(next2);
      }
      if (next2 === null) {
        hydration_mismatch();
        throw HYDRATION_ERROR;
      }
      assign_nodes(hydrate_node, last);
      anchor = set_hydrate_node(next2);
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
      /* @__PURE__ */ get_first_child(node2),
      /** @type {TemplateNode} */
      get_last_child(node2)
    );
    if (svg || mathml) {
      while (/* @__PURE__ */ get_first_child(node2)) {
        insert_before(
          anchor,
          /** @type {TemplateNode} */
          /* @__PURE__ */ get_first_child(node2)
        );
      }
    } else {
      insert_before(anchor, node2);
    }
  });
}
function snippet(node, get_snippet, ...args) {
  var branches = new BranchManager(node);
  block(() => {
    const snippet2 = get_snippet() ?? null;
    branches.ensure(snippet2, snippet2 && ((anchor) => snippet2(anchor, ...args)));
  }, EFFECT_TRANSPARENT);
}
function action(dom, action2, get_value) {
  effect(() => {
    var payload = untrack(() => action2(dom, get_value?.()) || {});
    if (payload?.destroy) {
      return () => (
        /** @type {Function} */
        payload.destroy()
      );
    }
  });
}
function attach(node, get_fn) {
  var fn = void 0;
  var e;
  managed(() => {
    if (fn !== (fn = get_fn())) {
      if (e) {
        destroy_effect(e);
        e = null;
      }
      if (fn) {
        e = branch(() => {
          effect(() => (
            /** @type {(node: Element) => void} */
            fn(node)
          ));
        });
      }
    }
  });
}
function set_class(dom, is_html, value, hash, prev_classes, next_classes) {
  var prev = (
    /** @type {any} */
    dom[CLASS_CACHE]
  );
  if (hydrating || prev !== value || prev === void 0 || // for edge case of `class={undefined}`
  // custom renderers only deal in attributes, so rather than toggling individual classes
  // (which would mean editing the `class` attribute), always set the whole thing
  custom_renderers_flag) {
    var next_class_name = to_class(value, hash, next_classes);
    if (!hydrating || next_class_name !== get_attribute(dom, "class")) {
      if (next_class_name == null) {
        remove_attribute(dom, "class");
      } else if (is_html) {
        dom.className = next_class_name;
      } else {
        set_attribute$1(dom, "class", next_class_name);
      }
    }
    dom[CLASS_CACHE] = value;
  } else if (next_classes && prev_classes !== next_classes) {
    for (var key in next_classes) {
      var is_present = !!next_classes[key];
      if (prev_classes == null || is_present !== !!prev_classes[key]) {
        class_list_toggle(
          /** @type {HTMLElement} */
          dom,
          key,
          is_present
        );
      }
    }
  }
  return next_classes;
}
function update_styles(dom, prev = {}, next2, priority) {
  for (var key in next2) {
    var value = next2[key];
    if (prev[key] !== value) {
      if (next2[key] == null) {
        style_remove_property(
          /** @type {HTMLElement} */
          dom,
          key
        );
      } else {
        style_set_property(
          /** @type {HTMLElement} */
          dom,
          key,
          value,
          priority
        );
      }
    }
  }
}
function set_style(dom, value, prev_styles, next_styles) {
  var prev = (
    /** @type {any} */
    dom[STYLE_CACHE]
  );
  if (hydrating || prev !== value || custom_renderers_flag) {
    var next_style_attr = to_style(value, next_styles);
    if (!hydrating || next_style_attr !== get_attribute(dom, "style")) {
      if (next_style_attr == null) {
        remove_attribute(dom, "style");
      } else {
        set_css_text(
          /** @type {HTMLElement} */
          dom,
          next_style_attr
        );
      }
    }
    dom[STYLE_CACHE] = value;
  } else if (next_styles) {
    if (Array.isArray(next_styles)) {
      update_styles(dom, prev_styles?.[0], next_styles[0]);
      update_styles(dom, prev_styles?.[1], next_styles[1], "important");
    } else {
      update_styles(dom, prev_styles, next_styles);
    }
  }
  return next_styles;
}
function set_selected(option, selected) {
  if (selected) {
    if (!has_attribute(option, "selected")) {
      set_attribute$1(option, "selected", "");
    }
  } else {
    remove_attribute(option, "selected");
  }
}
function set_default_select_value(select, value) {
  var mounting = !("__defaultValue" in select);
  if (!mounting && select.__defaultValue === value) return;
  select.__defaultValue = value;
  apply_default_select_value(select, !mounting || "__value" in select);
}
function apply_default_select_value(select, preserve) {
  var value = select.__defaultValue;
  var multiple = select.multiple;
  var values = multiple ? value ?? [] : null;
  if (multiple && !is_array(values)) return;
  var index2 = select.selectedIndex;
  var selected = preserve && multiple ? new Set(select.selectedOptions) : null;
  for (var option of select.options) {
    var option_value = get_option_value(option);
    set_selected(
      option,
      multiple ? (
        /** @type {any[]} */
        values.includes(option_value)
      ) : is(option_value, value)
    );
  }
  if (!preserve) return;
  if (selected !== null) {
    for (option of select.options) {
      var was_selected = selected.has(option);
      if (option.selected !== was_selected) option.selected = was_selected;
    }
  } else if (select.selectedIndex !== index2) {
    select.selectedIndex = index2;
  }
}
function select_option(select, value, mounting = false) {
  if (select.multiple) {
    if (value == void 0) {
      return;
    }
    if (!is_array(value)) {
      return select_multiple_invalid_value();
    }
    for (var option of select.options) {
      option.selected = value.includes(get_option_value(option));
    }
    return;
  }
  for (option of select.options) {
    var option_value = get_option_value(option);
    if (is(option_value, value)) {
      option.selected = true;
      return;
    }
  }
  if (!mounting || value !== void 0) {
    select.selectedIndex = -1;
  }
}
function init_select(select) {
  var observer = new MutationObserver((entries) => {
    if (entries.every(is_selectedcontent_mutation)) return;
    if ("__defaultValue" in select) {
      apply_default_select_value(select, false);
    }
    if ("__value" in select) {
      select_option(select, select.__value);
    }
  });
  observer.observe(select, {
    // Listen to option element changes
    childList: true,
    subtree: true,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: true,
    attributeFilter: ["value"]
  });
  teardown(() => {
    observer.disconnect();
  });
}
function bind_select_value(select, get2, set2 = get2) {
  var batches = /* @__PURE__ */ new WeakSet();
  var mounting = true;
  listen_to_event_and_reset_event(select, "change", (is_reset) => {
    var query = is_reset ? "[selected]" : ":checked";
    var value;
    if (select.multiple) {
      value = [].map.call(select.querySelectorAll(query), get_option_value);
    } else {
      var selected_option = select.querySelector(query) ?? // will fall back to first non-disabled option if no option is selected
      select.querySelector("option:not([disabled])");
      value = selected_option && get_option_value(selected_option);
    }
    set2(value);
    select.__value = value;
    if (current_batch !== null) {
      batches.add(current_batch);
    }
  });
  effect(() => {
    var value = get2();
    if (select === document.activeElement) {
      if (batches.has(
        /** @type {Batch} */
        view_batch
      )) {
        return;
      }
    }
    select_option(select, value, mounting);
    if (mounting && value === void 0) {
      var selected_option = select.querySelector(":checked");
      if (selected_option !== null) {
        value = get_option_value(selected_option);
        set2(value);
      }
    }
    select.__value = value;
    mounting = false;
  });
}
function get_option_value(option) {
  if ("__value" in option) {
    return option.__value;
  } else {
    return option.value;
  }
}
function is_selectedcontent_mutation(entry) {
  if (
    /** @type {Element} */
    entry.target.closest("selectedcontent") !== null
  ) {
    return true;
  }
  if (entry.type === "childList") {
    var nodes = [...entry.addedNodes, ...entry.removedNodes];
    return nodes.length > 0 && nodes.every((node) => node.nodeName === "SELECTEDCONTENT");
  }
  return false;
}
const CLASS = /* @__PURE__ */ Symbol("class");
const STYLE = /* @__PURE__ */ Symbol("style");
const IS_CUSTOM_ELEMENT = /* @__PURE__ */ Symbol("is custom element");
const IS_HTML = /* @__PURE__ */ Symbol("is html");
const LINK_TAG = IS_XHTML ? "link" : "LINK";
const INPUT_TAG = IS_XHTML ? "input" : "INPUT";
const OPTION_TAG = IS_XHTML ? "option" : "OPTION";
const SELECT_TAG = IS_XHTML ? "select" : "SELECT";
function remove_input_defaults(input) {
  if (!hydrating) return;
  var already_removed = false;
  var remove_defaults = () => {
    if (already_removed) return;
    already_removed = true;
    if (has_attribute(input, "value")) {
      var value = input.value;
      set_attribute(input, "value", null);
      input.value = value;
    }
    if (has_attribute(input, "checked")) {
      var checked = input.checked;
      set_attribute(input, "checked", null);
      input.checked = checked;
    }
  };
  input[FORM_RESET_HANDLER] = remove_defaults;
  queue_micro_task(remove_defaults);
  add_form_reset_listener();
}
function set_value(element, value) {
  var attributes = get_attributes(element);
  if (attributes.value === (attributes.value = // treat null and undefined the same for the initial value
  value ?? void 0) || // Only skip when `value` is a string (e.g. `<input>` / `<textarea>`): numeric
  // getters like `progress.value` and `meter.value` return a clamped number (or `0`
  // when unset), so `element.value === value` can match even when the underlying
  // attribute is stale or missing.
  typeof value === "string" && /** @type {any} */
  element.value === value) {
    return;
  }
  set_element_value(element, value);
}
function set_checked(element, checked) {
  var attributes = get_attributes(element);
  if (attributes.checked === (attributes.checked = // treat null and undefined the same for the initial value
  checked ?? void 0)) {
    return;
  }
  set_element_checked(element, checked);
}
function set_attribute(element, attribute, value, skip_warning) {
  var attributes = get_attributes(element);
  if (hydrating) {
    attributes[attribute] = get_attribute(element, attribute);
    if (attribute === "src" || attribute === "srcset" || attribute === "href" && node_name(element) === LINK_TAG) {
      return;
    }
  }
  var previous = attributes[attribute];
  if (previous === (attributes[attribute] = value)) return;
  if (value == null) {
    remove_attribute(element, attribute);
  } else if (typeof value !== "string" && get_setters(element).has(attribute)) {
    element[attribute] = value;
  } else if (
    // while hydrating, skip a number or boolean whose string the server already rendered
    !(hydrating && (typeof value === "number" || typeof value === "boolean") && previous === String(value))
  ) {
    set_attribute$1(element, attribute, value);
  }
}
function set_attributes(element, prev, next2, css_hash, should_remove_defaults = false, skip_warning = false) {
  if (hydrating && should_remove_defaults && node_name(element) === INPUT_TAG) {
    if (!("defaultValue" in next2 || "defaultChecked" in next2)) {
      remove_input_defaults(
        /** @type {HTMLInputElement} */
        element
      );
    }
  }
  var attributes = get_attributes(element);
  var is_custom_element = attributes[IS_CUSTOM_ELEMENT];
  var preserve_attribute_case = !attributes[IS_HTML];
  let is_hydrating_custom_element = hydrating && is_custom_element;
  if (is_hydrating_custom_element) {
    set_hydrating(false);
  }
  var current = prev || {};
  var is_option_element = node_name(element) === OPTION_TAG;
  var is_select_element = node_name(element) === SELECT_TAG;
  try {
    for (var key in prev) {
      if (!(key in next2) && key[0] + key[1] !== "$$") {
        next2[key] = null;
      }
    }
    if (next2.class) {
      next2.class = clsx(next2.class);
    } else if (css_hash || next2[CLASS]) {
      next2.class = null;
    }
    if (next2[STYLE]) {
      next2.style ??= null;
    }
    var setters = get_setters(element);
    if (
      // the following logic only makes sense in a DOM environment
      current_renderer == null && node_name(element) === INPUT_TAG && "type" in next2 && ("value" in next2 || "__value" in next2)
    ) {
      var type = next2.type;
      if (type !== current.type || type === void 0 && element.hasAttribute("type")) {
        current.type = type;
        set_attribute(element, "type", type, skip_warning);
      }
    }
    for (const key2 in next2) {
      let value = next2[key2];
      if (is_option_element && key2 === "value" && value == null) {
        element.value = element.__value = "";
        current[key2] = value;
        continue;
      }
      if (key2 === "class") {
        var is_html = current_renderer == null && element.namespaceURI === NAMESPACE_HTML;
        set_class(element, is_html, value, css_hash, prev?.[CLASS], next2[CLASS]);
        current[key2] = value;
        current[CLASS] = next2[CLASS];
        continue;
      }
      if (key2 === "style") {
        set_style(element, value, prev?.[STYLE], next2[STYLE]);
        current[key2] = value;
        current[STYLE] = next2[STYLE];
        continue;
      }
      var prev_value = current[key2];
      if (value === prev_value && !(value === void 0 && has_attribute(element, key2))) {
        continue;
      }
      current[key2] = value;
      var prefix = key2[0] + key2[1];
      if (prefix === "$$") continue;
      if (prefix !== "on" && key2.length > 2 && prefix.toLowerCase() === "on") continue;
      if (prefix === "on") {
        const opts = {};
        const event_handle_key = "$$" + key2;
        let event_name = key2.slice(2);
        var is_delegated = current_renderer == null && can_delegate_event(event_name);
        if (is_capture_event(event_name)) {
          event_name = event_name.slice(0, -7);
          opts.capture = true;
        }
        if (!is_delegated && prev_value) {
          if (value != null) continue;
          remove_event_listener(element, event_name, current[event_handle_key], opts);
          current[event_handle_key] = null;
        }
        if (is_delegated) {
          delegated(event_name, element, value);
          delegate([event_name]);
        } else if (value != null) {
          let handle = function(...args) {
            current[key2].apply(this, args);
          };
          current[event_handle_key] = create_event(event_name, element, handle, opts);
        }
      } else if (key2 === "style") {
        set_attribute(element, key2, value);
      } else if (key2 === "autofocus") {
        if (current_renderer == null) {
          autofocus(
            /** @type {HTMLElement} */
            element,
            Boolean(value)
          );
        }
      } else if (!is_custom_element && (key2 === "__value" || key2 === "value" && value != null)) {
        element.__value = value;
        if (prev_value == null || current_renderer != null || // Only skip when `value` is a string (see `set_value` for why numeric getters
        // like `progress.value` and `meter.value` cannot use this shortcut)
        typeof value !== "string" || // @ts-ignore
        element.value !== value) {
          set_element_value(element, value);
        }
      } else if (key2 === "selected" && is_option_element) {
        set_selected(
          /** @type {HTMLOptionElement} */
          element,
          value
        );
      } else {
        var name = key2;
        if (!preserve_attribute_case) {
          name = normalize_attribute(name);
        }
        var is_default = name === "defaultValue" || name === "defaultChecked";
        if (is_select_element && name === "defaultValue") continue;
        if (value == null && !is_custom_element && !is_default) {
          attributes[key2] = null;
          if ((name === "value" || name === "checked") && current_renderer == null) {
            let input = (
              /** @type {HTMLInputElement} */
              element
            );
            const use_default = prev === void 0;
            if (name === "value") {
              let previous = input.defaultValue;
              remove_attribute(input, name);
              set_element_default_value(input, previous);
              set_element_value(input, input.__value = use_default ? previous : null);
            } else {
              let previous = input.defaultChecked;
              remove_attribute(input, name);
              set_element_default_checked(input, previous);
              set_element_checked(input, use_default ? previous : false);
            }
          } else {
            remove_attribute(element, key2);
            if (name === "value") {
              element.__value = null;
            }
          }
        } else if (is_default && current_renderer != null) ;
        else if (is_default || (is_custom_element || typeof value !== "string") && setters.has(name)) {
          element[name] = value;
          if (name in attributes) attributes[name] = UNINITIALIZED;
        } else if (current_renderer != null || typeof value !== "function") {
          set_attribute(element, name, value, skip_warning);
        }
      }
    }
  } finally {
    if (is_hydrating_custom_element) {
      set_hydrating(true);
    }
  }
  return current;
}
function attribute_effect(element, fn, sync = [], async = [], blockers = [], css_hash, should_remove_defaults = false, skip_warning = false) {
  flatten(blockers, sync, async, (values) => {
    var prev = void 0;
    var effects = {};
    var is_select = node_name(element) === SELECT_TAG;
    var inited = false;
    managed(() => {
      var next2 = fn(...values.map(get));
      var current = set_attributes(
        element,
        prev,
        next2,
        css_hash,
        should_remove_defaults,
        skip_warning
      );
      if (inited && is_select) {
        var select2 = (
          /** @type {HTMLSelectElement} */
          element
        );
        if ("defaultValue" in next2) {
          set_default_select_value(select2, next2.defaultValue);
        }
        if ("value" in next2) {
          select_option(select2, next2.value);
        }
      }
      for (let symbol of Object.getOwnPropertySymbols(effects)) {
        if (!next2[symbol]) destroy_effect(effects[symbol]);
      }
      for (let symbol of Object.getOwnPropertySymbols(next2)) {
        var n = next2[symbol];
        if (symbol.description === ATTACHMENT_KEY && (!prev || n !== prev[symbol])) {
          if (effects[symbol]) destroy_effect(effects[symbol]);
          effects[symbol] = branch(() => attach(element, () => n));
        }
        current[symbol] = n;
      }
      prev = current;
    });
    if (is_select) {
      var select = (
        /** @type {HTMLSelectElement} */
        element
      );
      effect(() => {
        var attrs = (
          /** @type {Record<string | symbol, any>} */
          prev
        );
        if ("defaultValue" in attrs) {
          set_default_select_value(select, attrs.defaultValue);
        }
        select_option(select, attrs.value, true);
        init_select(select);
      });
    }
    inited = true;
  });
}
function get_attributes(element) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    element[ATTRIBUTES_CACHE] ??= {
      [IS_CUSTOM_ELEMENT]: node_name(element).includes("-"),
      [IS_HTML]: element.namespaceURI === NAMESPACE_HTML
    }
  );
}
var setters_cache = /* @__PURE__ */ new Map();
function get_setters(element) {
  var is2 = get_attribute(element, "is");
  var cache_key = is2 || node_name(element);
  var setters = setters_cache.get(cache_key);
  if (setters) return setters;
  setters = /* @__PURE__ */ new Set();
  if (!customElements || !(is2 || cache_key.includes("-")) || customElements.get(is2 || cache_key.toLowerCase())) {
    setters_cache.set(cache_key, setters);
  }
  var descriptors;
  var proto = element;
  var element_proto = Element.prototype;
  while (element_proto !== proto) {
    descriptors = get_descriptors(proto);
    for (var key in descriptors) {
      if (descriptors[key].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      key !== "innerHTML" && key !== "textContent" && key !== "innerText") {
        setters.add(key);
      }
    }
    proto = get_prototype_of(proto);
  }
  return setters;
}
function bind_value(input, get2, set2 = get2) {
  var batches = /* @__PURE__ */ new WeakSet();
  listen_to_event_and_reset_event(input, "input", async (is_reset) => {
    var value = is_reset ? input.defaultValue : input.value;
    value = is_numberlike_input(input) ? to_number(value) : value;
    set2(value);
    if (current_batch !== null) {
      batches.add(current_batch);
    }
    await tick();
    if (value !== (value = get2())) {
      var start = input.selectionStart;
      var end = input.selectionEnd;
      var length = input.value.length;
      input.value = value ?? "";
      if (end !== null) {
        var new_length = input.value.length;
        if (start === end && end === length && new_length > length) {
          input.selectionStart = new_length;
          input.selectionEnd = new_length;
        } else {
          input.selectionStart = start;
          input.selectionEnd = Math.min(end, new_length);
        }
      }
    }
  });
  if (
    // If we are hydrating and the value has since changed,
    // then use the updated value from the input instead.
    hydrating && input.defaultValue !== input.value || // If defaultValue is set, then value == defaultValue
    // TODO Svelte 6: remove input.value check and set to empty string?
    untrack(get2) == null && input.value
  ) {
    set2(is_numberlike_input(input) ? to_number(input.value) : input.value);
    if (current_batch !== null) {
      batches.add(current_batch);
    }
  }
  render_effect(() => {
    var value = get2();
    if (input === document.activeElement) {
      if (batches.has(
        /** @type {Batch} */
        view_batch
      )) {
        return;
      }
    }
    if (is_numberlike_input(input) && value === to_number(input.value)) {
      return;
    }
    if (input.type === "date" && !value && !input.value) {
      return;
    }
    if (value !== input.value) {
      input.value = value ?? "";
    }
  });
}
function bind_checked(input, get2, set2 = get2) {
  listen_to_event_and_reset_event(input, "change", (is_reset) => {
    var value = is_reset ? input.defaultChecked : input.checked;
    set2(value);
  });
  if (
    // If we are hydrating and the value has since changed,
    // then use the update value from the input instead.
    hydrating && input.defaultChecked !== input.checked || // If defaultChecked is set, then checked == defaultChecked
    untrack(get2) == null
  ) {
    set2(input.checked);
  }
  render_effect(() => {
    var value = get2();
    input.checked = Boolean(value);
  });
}
function is_numberlike_input(input) {
  var type = input.type;
  return type === "number" || type === "range";
}
function to_number(value) {
  return value === "" ? null : +value;
}
function is_bound_this(bound_value, element_or_component) {
  return bound_value === element_or_component || bound_value?.[STATE_SYMBOL] === element_or_component;
}
function bind_this(element_or_component = mark_as_component(), update, get_value, get_parts) {
  var component_effect = (
    /** @type {ComponentContext} */
    component_context.r
  );
  var parent = (
    /** @type {Effect} */
    active_effect
  );
  effect(() => {
    var old_parts;
    var parts;
    render_effect(() => {
      old_parts = parts;
      parts = [];
      untrack(() => {
        if (!is_bound_this(get_value(...parts), element_or_component)) {
          update(element_or_component, ...parts);
          if (old_parts && is_bound_this(get_value(...old_parts), element_or_component)) {
            update(null, ...old_parts);
          }
        }
      });
    });
    return () => {
      let p = parent;
      while (p !== component_effect && p.parent !== null && p.parent.f & DESTROYING) {
        p = p.parent;
      }
      const teardown2 = () => {
        if (parts && is_bound_this(get_value(...parts), element_or_component)) {
          update(null, ...parts);
        }
      };
      const original_teardown = p.teardown;
      p.teardown = () => {
        teardown2();
        original_teardown?.();
      };
    };
  });
  return element_or_component;
}
let is_store_binding = false;
function capture_store_binding(fn) {
  var previous_is_store_binding = is_store_binding;
  try {
    is_store_binding = false;
    return [fn(), is_store_binding];
  } finally {
    is_store_binding = previous_is_store_binding;
  }
}
const rest_props_handler = {
  get(target, key) {
    if (target.exclude.has(key)) return;
    return target.props[key];
  },
  set(target, key) {
    return false;
  },
  getOwnPropertyDescriptor(target, key) {
    if (target.exclude.has(key)) return;
    if (key in target.props) {
      return {
        enumerable: true,
        configurable: true,
        value: target.props[key]
      };
    }
  },
  has(target, key) {
    if (target.exclude.has(key)) return false;
    return key in target.props;
  },
  ownKeys(target) {
    return Reflect.ownKeys(target.props).filter((key) => !target.exclude.has(key));
  }
};
// @__NO_SIDE_EFFECTS__
function rest_props(props, exclude, name) {
  return new Proxy({ props, exclude }, rest_props_handler);
}
function prop(props, key, flags2, fallback) {
  var runes = true;
  var bindable = (flags2 & PROPS_IS_BINDABLE) !== 0;
  var lazy = (flags2 & PROPS_IS_LAZY_INITIAL) !== 0;
  var fallback_value = (
    /** @type {V} */
    fallback
  );
  var fallback_dirty = true;
  var fallback_signal = (
    /** @type {Derived<V> | undefined} */
    void 0
  );
  var get_fallback = () => {
    if (lazy && runes) {
      fallback_signal ??= /* @__PURE__ */ derived(
        /** @type {() => V} */
        fallback
      );
      return get(fallback_signal);
    }
    if (fallback_dirty) {
      fallback_dirty = false;
      fallback_value = lazy ? untrack(
        /** @type {() => V} */
        fallback
      ) : (
        /** @type {V} */
        fallback
      );
    }
    return fallback_value;
  };
  let setter;
  if (bindable) {
    var is_entry_props = STATE_SYMBOL in props || LEGACY_PROPS in props;
    setter = get_descriptor(props, key)?.set ?? (is_entry_props && key in props ? (v) => props[key] = v : void 0);
  }
  var initial_value;
  var is_store_sub = false;
  if (bindable) {
    [initial_value, is_store_sub] = capture_store_binding(() => (
      /** @type {V} */
      props[key]
    ));
  } else {
    initial_value = /** @type {V} */
    props[key];
  }
  if (initial_value === void 0 && fallback !== void 0) {
    initial_value = get_fallback();
    if (setter) {
      props_invalid_value();
      setter(initial_value);
    }
  }
  var getter;
  {
    getter = () => {
      var value = (
        /** @type {V} */
        props[key]
      );
      if (value === void 0) return get_fallback();
      fallback_dirty = true;
      return value;
    };
  }
  if ((flags2 & PROPS_IS_UPDATED) === 0) {
    return getter;
  }
  if (setter) {
    var legacy_parent = props.$$legacy;
    return (
      /** @type {() => V} */
      (function(value, mutation) {
        if (arguments.length > 0) {
          if (!mutation || legacy_parent || is_store_sub) {
            setter(mutation ? getter() : value);
          }
          return value;
        }
        return getter();
      })
    );
  }
  var overridden = false;
  var d = ((flags2 & PROPS_IS_IMMUTABLE) !== 0 ? derived : derived_safe_equal)(() => {
    overridden = false;
    return getter();
  });
  if (bindable) get(d);
  var parent_effect = (
    /** @type {Effect} */
    active_effect
  );
  return (
    /** @type {() => V} */
    (function(value, mutation) {
      if (arguments.length > 0) {
        const new_value = mutation ? get(d) : bindable ? proxy(value) : value;
        set(d, new_value);
        overridden = true;
        if (fallback_value !== void 0) {
          fallback_value = new_value;
        }
        return value;
      }
      if (is_destroying_effect && overridden || (parent_effect.f & DESTROYED) !== 0) {
        return d.v;
      }
      return get(d);
    })
  );
}
init_operations();
const PUBLIC_VERSION = "5";
if (typeof window !== "undefined") {
  ((globalThis.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(PUBLIC_VERSION);
}
const shellStore = proxy({ active: "", crumb: "", topbarHidden: false, user: null });
function setShellNav(active, crumb) {
  shellStore.active = active || "";
  shellStore.crumb = crumb || "";
}
function setShellCrumb(crumb) {
  shellStore.crumb = crumb || "";
}
function setShellTopbar(hidden) {
  shellStore.topbarHidden = !!hidden;
}
function setShellUser(u) {
  shellStore.user = u ? { ...u } : null;
}
var root$5 = /* @__PURE__ */ from_html(`<div class="off-side off-editing svelte-3xbw6c" role="dialog" aria-label="修改同步服务器地址"><span class="off-tag svelte-3xbw6c">同步服务器</span> <input class="off-input svelte-3xbw6c" type="url" placeholder="http://192.168.1.10:9000" spellcheck="false"/> <div class="off-side-actions svelte-3xbw6c"><button type="button" class="off-btn svelte-3xbw6c"> </button> <button type="button" class="off-btn off-btn-ghost svelte-3xbw6c">取消</button></div></div>`);
var root_1$3 = /* @__PURE__ */ from_html(`<span class="off-tag svelte-3xbw6c">离线模式</span> <span class="off-state svelte-3xbw6c">使用本机数据</span>`, 1);
var root_2$2 = /* @__PURE__ */ from_html(`<span class="off-tag svelte-3xbw6c">离线客户端</span> <span class="off-state svelte-3xbw6c">在线 · 云端数据</span>`, 1);
var root_3$2 = /* @__PURE__ */ from_html(`<button type="button" class="off-new svelte-3xbw6c">有新版本</button>`);
var root_4$1 = /* @__PURE__ */ from_html(`<b class="svelte-3xbw6c"> </b>`);
var root_5$1 = /* @__PURE__ */ from_html(`<!> <span class="off-sep svelte-3xbw6c">·</span> <div class="off-warn svelte-3xbw6c">服务器恢复后自动上传并切回云端</div>`, 1);
var root_6$1 = /* @__PURE__ */ from_html(` <span class="off-sep svelte-3xbw6c">·</span>使用云端数据`, 1);
var root_7$1 = /* @__PURE__ */ from_html(`<button type="button" class="off-btn svelte-3xbw6c"> </button>`);
var root_8$1 = /* @__PURE__ */ from_html(`<div role="status"><div class="off-side-row svelte-3xbw6c"><span class="off-dot svelte-3xbw6c"></span> <!> <!></div> <div class="off-side-info svelte-3xbw6c"><!></div> <div class="off-side-actions svelte-3xbw6c"><!> <button type="button" class="off-btn off-btn-ghost svelte-3xbw6c" title="修改同步服务器地址">改地址</button> <button type="button" class="off-btn off-btn-ghost off-btn-quit svelte-3xbw6c" title="退出离线客户端">退出</button></div></div>`);
var root_9$1 = /* @__PURE__ */ from_html(`<div class="brand-mark has-img"><img alt=""/></div>`);
var root_10 = /* @__PURE__ */ from_html(`<div class="brand-mark"> </div>`);
var root_11 = /* @__PURE__ */ from_html(`<i class="brand-ver"> </i>`);
var root_12 = /* @__PURE__ */ from_html(`<button type="button" class="tb-clear svelte-3xbw6c" aria-label="清空搜索" title="清空">×</button>`);
var root_13 = /* @__PURE__ */ from_html(`<div class="tb-empty svelte-3xbw6c">搜索中…</div>`);
var root_14 = /* @__PURE__ */ from_html(`<div class="tb-empty svelte-3xbw6c">搜索失败，稍后再试</div>`);
var root_15 = /* @__PURE__ */ from_html(`<div class="tb-empty svelte-3xbw6c"> </div>`);
var root_16 = /* @__PURE__ */ from_html(`<button type="button"><b class="svelte-3xbw6c"> </b> <span class="tb-sub svelte-3xbw6c"> </span></button>`);
var root_17 = /* @__PURE__ */ from_html(`<div class="tb-grp svelte-3xbw6c">单据 <span class="svelte-3xbw6c"> </span></div> <!>`, 1);
var root_18 = /* @__PURE__ */ from_html(`<div class="tb-grp svelte-3xbw6c">客户 <span class="svelte-3xbw6c"> </span></div> <!>`, 1);
var root_19 = /* @__PURE__ */ from_html(`<div class="tb-grp svelte-3xbw6c">货品 <span class="svelte-3xbw6c"> </span></div> <!>`, 1);
var root_20 = /* @__PURE__ */ from_html(`<div class="tb-grp svelte-3xbw6c">文件 <span class="svelte-3xbw6c"> </span></div> <!>`, 1);
var root_21 = /* @__PURE__ */ from_html(`<div class="tb-list svelte-3xbw6c"><!> <!> <!> <!></div> <div class="tb-foot svelte-3xbw6c"><button type="button" class="svelte-3xbw6c"> </button></div>`, 1);
var root_22 = /* @__PURE__ */ from_html(`<div class="tb-panel svelte-3xbw6c" role="listbox" aria-label="搜索结果"><!></div>`);
var root_23 = /* @__PURE__ */ from_html(`<a><span class="ic"></span> </a>`);
var root_24 = /* @__PURE__ */ from_html(`<a><i class="dot"></i> </a>`);
var root_25 = /* @__PURE__ */ from_html(`<div><button type="button"><span class="ic"></span> <svg class="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 3.7 5 6.7 8 3.7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path></svg></button> <div class="nav-sub"></div></div>`);
var root_26 = /* @__PURE__ */ from_html(`<div class="off-inbar svelte-3xbw6c"><!></div>`);
var root_27 = /* @__PURE__ */ from_html(`<img/>`);
var root_28 = /* @__PURE__ */ from_html(`<a class="out" href="#/login">登录</a>`);
var root_29 = /* @__PURE__ */ from_html(`<button class="out" type="button" style="background:none;border:0;padding:0;font:inherit;color:inherit">退出</button>`);
var root_30 = /* @__PURE__ */ from_html(`<div class="off-mobile svelte-3xbw6c"><!></div>`);
var root_31 = /* @__PURE__ */ from_html(`<div class="off-bye svelte-3xbw6c" role="alertdialog" aria-label="离线客户端已退出"><div class="off-bye-card svelte-3xbw6c"><b class="svelte-3xbw6c">离线客户端已退出</b> <p class="svelte-3xbw6c">可以关闭本页面了。数据仍保存在本机，未上传的改动会在下次打开后自动上传。</p></div></div>`);
var root_32 = /* @__PURE__ */ from_html(`<div><aside class="sidebar"><button class="nav-toggle" type="button" aria-label="菜单"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><g class="ic-menu"><path d="M2 4.5h14M2 9h14M2 13.5h14" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path></g><g class="ic-x"><path d="M4.2 4.2l9.6 9.6M13.8 4.2l-9.6 9.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path></g></svg></button> <div class="brand"><!> <div class="brand-text"><b> </b> <span> </span> <!></div></div> <div class="tb-search svelte-3xbw6c"><form class="tb-input svelte-3xbw6c"><svg class="tb-glass svelte-3xbw6c" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5 21 21"></path></svg> <input placeholder="搜单号 / 客户 / 货品 / 文件" aria-label="全局搜索" autocomplete="off" spellcheck="false" class="svelte-3xbw6c"/> <!></form> <!></div> <nav class="nav"></nav> <!> <div class="userbox"><button type="button" title="个人中心" aria-label="个人中心"><!></button> <a class="who" href="#/me" title="个人中心" style="color:inherit;text-decoration:none"><b> </b> <span> </span></a> <!></div></aside> <!> <div class="main"><div class="topbar"><div class="crumb"> </div> <div class="spacer"></div> <div class="tiny"> </div></div> <div class="content svelte-3xbw6c" id="view"></div></div></div> <!>`, 1);
function Shell($$anchor, $$props) {
  push($$props, true);
  const offStatusCard = ($$anchor2) => {
    var fragment = comment();
    var node_1 = first_child(fragment);
    {
      var consequent = ($$anchor3) => {
        var div = root$5();
        var input = sibling(child(div), 2);
        remove_input_defaults(input);
        var div_1 = sibling(input, 2);
        var button = child(div_1);
        var text2 = only_child(button, true);
        var button_1 = sibling(button, 2);
        reset(div_1);
        reset(div);
        template_effect(() => {
          button.disabled = get(offSaving);
          set_text(text2, get(offSaving) ? "保存中…" : "保存");
        });
        delegated("keydown", input, (e) => {
          if (e.key === "Enter") saveOffServer();
          if (e.key === "Escape") set(offEditing, false);
        });
        bind_value(input, () => get(offUrl), ($$value) => set(offUrl, $$value));
        delegated("click", button, saveOffServer);
        delegated("click", button_1, () => set(offEditing, false));
        append($$anchor3, div);
      };
      var alternate_3 = ($$anchor3) => {
        var div_2 = root_8$1();
        let classes;
        var div_3 = child(div_2);
        var span = child(div_3);
        var node_2 = sibling(span, 2);
        {
          var consequent_1 = ($$anchor4) => {
            var fragment_1 = root_1$3();
            next(2);
            append($$anchor4, fragment_1);
          };
          var alternate = ($$anchor4) => {
            var fragment_2 = root_2$2();
            next(2);
            append($$anchor4, fragment_2);
          };
          if_block(node_2, ($$render) => {
            if (get(off).mode === "local") $$render(consequent_1);
            else $$render(alternate, -1);
          });
        }
        var node_3 = sibling(node_2, 2);
        {
          var consequent_2 = ($$anchor4) => {
            var button_2 = root_3$2();
            template_effect(() => set_attribute(button_2, "title", `服务器已是 v${get(off).server_version ?? ""}，当前客户端 v${get(off).version ?? ""}，建议重新生成客户端升级`));
            delegated("click", button_2, explainNewVersion);
            append($$anchor4, button_2);
          };
          if_block(node_3, ($$render) => {
            if (get(offOutdated)) $$render(consequent_2);
          });
        }
        reset(div_3);
        var div_4 = sibling(div_3, 2);
        var node_4 = child(div_4);
        {
          var consequent_4 = ($$anchor4) => {
            var fragment_3 = root_5$1();
            var node_5 = first_child(fragment_3);
            {
              var consequent_3 = ($$anchor5) => {
                var b_1 = root_4$1();
                var text_1 = only_child(b_1);
                template_effect(() => set_text(text_1, `待上传 ${get(off).pending_total ?? ""} 条`));
                append($$anchor5, b_1);
              };
              var alternate_1 = ($$anchor5) => {
                var text_2 = text("本机改动已全部上传");
                append($$anchor5, text_2);
              };
              if_block(node_5, ($$render) => {
                if (get(off).pending_total > 0) $$render(consequent_3);
                else $$render(alternate_1, -1);
              });
            }
            var text_3 = sibling(node_5, 3);
            next();
            template_effect(($0) => set_text(text_3, `上次上传：${$0 ?? ""} `), [
              () => get(off).last_sync ? $$props.ctx.dt(get(off).last_sync) : "从未"
            ]);
            append($$anchor4, fragment_3);
          };
          var alternate_2 = ($$anchor4) => {
            var fragment_4 = root_6$1();
            var text_4 = first_child(fragment_4);
            next(2);
            template_effect(($0) => set_text(text_4, `上次上传：${$0 ?? ""} `), [
              () => get(off).last_sync ? $$props.ctx.dt(get(off).last_sync) : "从未"
            ]);
            append($$anchor4, fragment_4);
          };
          if_block(node_4, ($$render) => {
            if (get(off).mode === "local") $$render(consequent_4);
            else $$render(alternate_2, -1);
          });
        }
        reset(div_4);
        var div_5 = sibling(div_4, 2);
        var node_6 = child(div_5);
        {
          var consequent_5 = ($$anchor4) => {
            var button_3 = root_7$1();
            var text_5 = only_child(button_3, true);
            template_effect(() => {
              button_3.disabled = get(offSyncing);
              set_text(text_5, get(offSyncing) ? "上传中…" : get(off).pending_total > 0 ? "上传本机改动" : "重试连接");
            });
            delegated("click", button_3, uploadLocal);
            append($$anchor4, button_3);
          };
          if_block(node_6, ($$render) => {
            if (get(off).mode === "local") $$render(consequent_5);
          });
        }
        var button_4 = sibling(node_6, 2);
        var button_5 = sibling(button_4, 2);
        reset(div_5);
        reset(div_2);
        template_effect(() => {
          classes = set_class(div_2, 1, "off-side svelte-3xbw6c", null, classes, { "off-down": get(off).mode === "local" });
          set_attribute(div_2, "aria-label", get(off).mode === "local" ? "离线模式，使用本机数据" : "在线，使用云端数据");
          set_attribute(span, "title", get(off).mode === "local" ? "服务器连不上" : "服务器在线");
        });
        delegated("click", button_4, startEditServer);
        delegated("click", button_5, quitOffline);
        append($$anchor3, div_2);
      };
      if_block(node_1, ($$render) => {
        if (get(offEditing)) $$render(consequent);
        else $$render(alternate_3, -1);
      });
    }
    append($$anchor2, fragment);
  };
  let nav = prop($$props, "nav", 19, () => []);
  const NAV_OPEN_KEY = "crm_nav_open_v1";
  function navOpenMap() {
    try {
      return JSON.parse(localStorage.getItem(NAV_OPEN_KEY) || "{}") || {};
    } catch {
      return {};
    }
  }
  function navSaveOpen(key, open) {
    const m = navOpenMap();
    m[key] = open;
    try {
      localStorage.setItem(NAV_OPEN_KEY, JSON.stringify(m));
    } catch {
    }
  }
  let openMap = proxy(navOpenMap());
  let mobileOpen = /* @__PURE__ */ state(false);
  const me = /* @__PURE__ */ user_derived(() => shellStore.user || $$props.ctx.state.user);
  const role = /* @__PURE__ */ user_derived(() => get(me) && get(me).role || "");
  const isGuest = /* @__PURE__ */ user_derived(() => get(role) === "guest");
  const isWh = /* @__PURE__ */ user_derived(() => get(role) === "warehouse");
  const hideSettings = /* @__PURE__ */ user_derived(() => ["guest", "sales"].includes(get(role)));
  const brand = /* @__PURE__ */ user_derived(() => $$props.ctx.state.meta && $$props.ctx.state.meta.brand || $$props.ctx.state.brand || {});
  const sysName = /* @__PURE__ */ user_derived(() => get(brand).sys_name || "CRM系统");
  const sysSub = /* @__PURE__ */ user_derived(() => get(brand).sys_sub || "报价 · 合同 · 送货单");
  const brandMark = /* @__PURE__ */ user_derived(() => get(brand).sys_mark || String(get(sysName)).slice(0, 3).toUpperCase());
  const ver = /* @__PURE__ */ user_derived(() => $$props.ctx.state.meta && $$props.ctx.state.meta.version ? "v" + $$props.ctx.state.meta.version : "");
  const userName = /* @__PURE__ */ user_derived(() => get(me) && (get(me).name || get(me).username) || "");
  const userInitial = /* @__PURE__ */ user_derived(() => String(get(userName) || "?").slice(0, 1));
  const topInfo = /* @__PURE__ */ user_derived(() => get(role) === "admin" ? "管理员：默认查看全部成员工作台，可按成员切换" : get(isWh) ? "仓库账号：只显示交到仓库的送货单，可接收、编辑、打印、完成" : "当前只显示你自己的客户、货品、单据和文件");
  const items = /* @__PURE__ */ user_derived(() => {
    const src = (nav() || []).filter((n) => {
      if (get(isWh)) return n.key === "warehouse";
      return (!n.admin || get(role) === "admin") && (!n.warehouse || ["admin", "warehouse"].includes(get(role))) && (!get(hideSettings) || n.key !== "settings");
    });
    return src.map((n) => n.children ? {
      ...n,
      kids: n.children.filter((c) => !c.admin || get(role) === "admin")
    } : n).filter((n) => !n.children || n.kids.length > 0);
  });
  const isOpen = (key) => openMap[key] !== false;
  const kidsActive = (n) => !!(n.kids && n.kids.some((c) => c.key === shellStore.active));
  function toggleGroup(key) {
    const next2 = !isOpen(key);
    openMap[key] = next2;
    navSaveOpen(key, next2);
  }
  function go(hash) {
    set(mobileOpen, false);
    $$props.ctx.nav(hash);
  }
  user_effect(() => {
    const close = () => {
      set(mobileOpen, false);
    };
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  });
  let kw = /* @__PURE__ */ state("");
  let panelOpen = /* @__PURE__ */ state(false);
  let searching = /* @__PURE__ */ state(false);
  let hits = /* @__PURE__ */ state(null);
  let box = /* @__PURE__ */ state(void 0);
  let panelStyle = /* @__PURE__ */ state("");
  let timer = null;
  let askSeq = 0;
  const q0 = /* @__PURE__ */ user_derived(() => get(kw).trim());
  const hitTotal = /* @__PURE__ */ user_derived(() => get(hits) ? get(hits).counts.docs + get(hits).counts.customers + get(hits).counts.products + get(hits).counts.files : 0);
  const hitRows = /* @__PURE__ */ user_derived(() => {
    const out = [];
    if (!get(hits)) return out;
    for (const d of get(hits).docs || []) out.push({ kind: "doc", hit: d });
    for (const c of get(hits).customers || []) out.push({ kind: "customer", hit: c });
    for (const p of get(hits).products || []) out.push({ kind: "product", hit: p });
    for (const f of get(hits).files || []) out.push({ kind: "file", hit: f });
    return out;
  });
  let active = /* @__PURE__ */ state(-1);
  function rowIndex(kind, id) {
    return get(hitRows).findIndex((r2) => r2.kind === kind && Number(r2.hit.id) === Number(id));
  }
  function scrollActive() {
    const rows = document.querySelectorAll(".tb-panel .tb-row");
    const el = rows[get(active)];
    if (el) el.scrollIntoView({ block: "nearest" });
  }
  function onKwInput() {
    clearTimeout(timer);
    if (!get(q0)) {
      set(hits, null);
      set(panelOpen, false);
      set(searching, false);
      return;
    }
    placePanel();
    set(panelOpen, true);
    set(active, -1);
    timer = setTimeout(() => void runSearch(get(q0)), 220);
  }
  function toBody(node) {
    document.body.appendChild(node);
    return {
      destroy() {
        node.remove();
      }
    };
  }
  function placePanel() {
    if (!get(box)) return;
    const r2 = get(box).getBoundingClientRect();
    const w = Math.max(330, Math.min(430, window.innerWidth - 24));
    const left = Math.max(8, Math.min(r2.left, window.innerWidth - w - 8));
    set(panelStyle, `top:${Math.round(r2.bottom + 6)}px;left:${Math.round(left)}px;width:${Math.round(w)}px;`);
  }
  async function runSearch(q) {
    const mine = ++askSeq;
    set(searching, true);
    try {
      const r2 = await $$props.ctx.api("/search?q=" + encodeURIComponent(q));
      if (mine !== askSeq) return;
      set(hits, r2, true);
      set(active, -1);
    } catch {
      if (mine === askSeq) set(hits, null);
    } finally {
      if (mine === askSeq) set(searching, false);
    }
  }
  function clearKw() {
    set(kw, "");
    set(hits, null);
    set(panelOpen, false);
    set(searching, false);
  }
  function docSub(d) {
    const t = $$props.ctx.typeLabel ? $$props.ctx.typeLabel(d.type) : String(d.type || "");
    const title = d.title && d.title !== t ? d.title : "";
    const who = d.customer_name || title || "";
    return who ? t + " · " + who : t;
  }
  function searchAll(e) {
    e?.preventDefault();
    const q = get(q0);
    if (!q) return;
    set(panelOpen, false);
    go("#/docs?q=" + encodeURIComponent(q));
  }
  function pick(hit, kind) {
    set(panelOpen, false);
    if (kind === "doc") go("#/doc?id=" + hit.id);
    else if (kind === "customer") go("#/customer?id=" + hit.id);
    else if (kind === "product") go("#/products?q=" + encodeURIComponent(hit.spec || hit.name));
    else go("#/files?q=" + encodeURIComponent(hit.name));
  }
  user_effect(() => {
    const onDown = (e) => {
      if (!get(panelOpen)) return;
      const t = e.target;
      if (get(box) && get(box).contains(t)) return;
      if (t && t.closest && t.closest(".tb-panel")) return;
      set(panelOpen, false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  });
  let off = /* @__PURE__ */ state(null);
  let offSyncing = /* @__PURE__ */ state(false);
  let offEditing = /* @__PURE__ */ state(false);
  let offUrl = /* @__PURE__ */ state("");
  let offSaving = /* @__PURE__ */ state(false);
  let offQuit = /* @__PURE__ */ state(false);
  let offNewTipShown = false;
  let offLastMode = "";
  let offPendingToastShown = false;
  const OFF_TICK_MS = 4e3;
  const OFF_REFRESH_PATHS = [
    "/dashboard",
    "/customers",
    "/customer",
    "/docs",
    "/products",
    "/warehouse",
    "/files",
    "/recycle",
    "/logs",
    "/stamps"
  ];
  function verNewer(a, b) {
    const pa = String(a || "").split(".").map((x) => parseInt(x, 10) || 0);
    const pb = String(b || "").split(".").map((x) => parseInt(x, 10) || 0);
    for (let i = 0; i < 3; i++) {
      const x = pa[i] || 0, y = pb[i] || 0;
      if (x !== y) return x > y;
    }
    return false;
  }
  const offOutdated = /* @__PURE__ */ user_derived(() => !!(get(off) && get(off).version && get(off).server_version && verNewer(get(off).server_version, get(off).version)));
  function canAutoRefresh() {
    if (document.querySelector('.overlay, .off-bye, [role="dialog"]')) return false;
    const ae = document.activeElement;
    if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT" || ae.isContentEditable)) return false;
    const p = location.hash.replace(/^#/, "").split("?")[0] || "/dashboard";
    return OFF_REFRESH_PATHS.includes(p);
  }
  function reloadWithToast(msg, isErr = false) {
    try {
      sessionStorage.setItem("off_mode_toast", JSON.stringify({ msg, isErr }));
    } catch {
    }
    setTimeout(() => location.reload(), 500);
  }
  const modeOf = (d) => d && d.mode === "cloud" ? "cloud" : "local";
  async function loadOffline() {
    if (!$$props.ctx.state.user || get(isGuest)) {
      set(off, null);
      offLastMode = "";
      return null;
    }
    let next2 = null;
    try {
      const r2 = await fetch("/api/offline/status", {
        headers: { Authorization: "Bearer " + ($$props.ctx.state.token || "") }
      });
      if (!r2.ok) {
        set(off, null);
        return null;
      }
      const j = await r2.json();
      next2 = j && j.ok && j.data && j.data.offline ? j.data : null;
    } catch {
      next2 = null;
      set(off, null);
    }
    if (!next2) {
      set(off, null);
      return null;
    }
    const nextMode = modeOf(next2);
    const prevMode = offLastMode;
    set(off, next2, true);
    if (!offPendingToastShown) {
      offPendingToastShown = true;
      try {
        const raw = sessionStorage.getItem("off_mode_toast");
        if (raw) {
          sessionStorage.removeItem("off_mode_toast");
          const t = JSON.parse(raw);
          if (t && t.msg) $$props.ctx.toast(String(t.msg), !!t.isErr);
        }
      } catch {
      }
    }
    if (next2.version && next2.server_version && verNewer(next2.server_version, next2.version) && !offNewTipShown) {
      offNewTipShown = true;
      $$props.ctx.toast(next2.hot_capable ? `客户端有新版本：服务器已是 v${next2.server_version}，当前客户端 v${next2.version}，关闭后重新双击客户端图标会自动更新` : `客户端有新版本：服务器已是 v${next2.server_version}，当前客户端 v${next2.version}，回网页重新点「生成客户端」即可升级`);
    }
    if (!prevMode) {
      offLastMode = nextMode;
    } else if (prevMode !== nextMode) {
      offLastMode = nextMode;
      if (nextMode === "cloud") {
        const up = next2.last_upload || {};
        const pushed = up.pushed ? Object.values(up.pushed).reduce((a, b) => a + (Number(b) || 0), 0) : 0;
        const recent = up.at && Date.now() - Date.parse(up.at) < 6e4;
        reloadWithToast(recent && pushed ? `服务器已恢复在线，离线改动已上传 ${pushed} 条，已切回云端数据` : "服务器已恢复在线，已切回云端数据");
      } else {
        const msg = "服务器连不上，已切换到本机离线数据，照常使用；恢复在线后自动上传离线改动并切回云端";
        if (canAutoRefresh()) reloadWithToast(msg);
        else $$props.ctx.toast(msg, true);
      }
    }
    return get(off);
  }
  async function uploadLocal() {
    if (get(offSyncing)) return null;
    set(offSyncing, true);
    try {
      const r2 = await fetch("/api/offline/sync", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + ($$props.ctx.state.token || "")
        },
        body: "{}"
      });
      const j = await r2.json().catch(() => null);
      if (!r2.ok || !j || !j.ok) throw new Error(j && j.error || "HTTP " + r2.status);
      const d = j.data || {};
      const pushed = d.pushed_total || 0;
      const badN = d.failed ? d.failed.length : 0;
      let tip = pushed > 0 ? `本机改动已上传 ${pushed} 条，已切回云端数据` : "服务器在线，已切回云端数据";
      if (badN) tip += `，${badN} 条失败`;
      set(offSyncing, false);
      reloadWithToast(tip);
      return d;
    } catch (e) {
      $$props.ctx.toast(String(e.message || e), true);
      await loadOffline();
      return null;
    } finally {
      set(offSyncing, false);
    }
  }
  function startEditServer() {
    set(offUrl, get(off) && get(off).server_url || "", true);
    set(offEditing, true);
  }
  async function saveOffServer() {
    if (get(offSaving)) return;
    set(offSaving, true);
    try {
      const r2 = await fetch("/api/offline/config", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + ($$props.ctx.state.token || "")
        },
        body: JSON.stringify({ server_url: get(offUrl) })
      });
      const j = await r2.json().catch(() => null);
      if (!r2.ok || !j || !j.ok) throw new Error(j && j.error || "HTTP " + r2.status);
      set(offEditing, false);
      $$props.ctx.toast("同步服务器地址已改为 " + (j.data && j.data.server_url || get(offUrl)));
      await loadOffline();
    } catch (e) {
      $$props.ctx.toast(String(e.message || e), true);
    } finally {
      set(offSaving, false);
    }
  }
  async function quitOffline() {
    const ok = await $$props.ctx.confirmBox("退出离线客户端？未上传的改动仍保存在本机，下次双击 exe 会自动上传。", "退出客户端");
    if (!ok) return;
    try {
      await fetch("/api/offline/exit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + ($$props.ctx.state.token || "")
        },
        body: "{}"
      });
      set(offQuit, true);
    } catch (e) {
      $$props.ctx.toast(String(e.message || e), true);
    }
  }
  async function explainNewVersion() {
    await $$props.ctx.confirmBox(
      get(off)?.hot_capable ? `服务器已经是 v${get(off)?.server_version}，当前客户端还是 v${get(off)?.version}。这个客户端支持热更新：点「退出」或关闭客户端后重新双击客户端图标，会自动从服务器拉取新版代码并生效，不用重新下载 exe；本机数据不会丢，改过的服务器地址也会保留。` : `服务器已经是 v${get(off)?.server_version}，当前客户端还是 v${get(off)?.version}。请回到网页版（系统设置 / 仓库打单 / 工作台右上角）重新点「生成客户端（.exe）」下载新版，覆盖旧 exe 即可；本机数据不会丢，改过的服务器地址也会保留。`,
      "知道了"
    );
  }
  user_effect(() => {
    const who = $$props.ctx.state.user && !get(isGuest) ? $$props.ctx.state.user.id : 0;
    if (!who) return;
    let stopped = false;
    let busy = false;
    let timer2 = null;
    const loop = async () => {
      if (stopped || busy) return;
      busy = true;
      try {
        await loadOffline();
      } finally {
        busy = false;
      }
      if (stopped) return;
      clearTimeout(timer2);
      timer2 = setTimeout(loop, OFF_TICK_MS);
    };
    const wake = () => {
      if (stopped || busy || document.visibilityState === "hidden") return;
      clearTimeout(timer2);
      loop();
    };
    loadOffline();
    timer2 = setTimeout(loop, OFF_TICK_MS);
    window.addEventListener("focus", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      stopped = true;
      clearTimeout(timer2);
      window.removeEventListener("focus", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  });
  var fragment_5 = root_32();
  var div_6 = first_child(fragment_5);
  let classes_1;
  var aside = child(div_6);
  var button_6 = child(aside);
  var div_7 = sibling(button_6, 2);
  var node_7 = child(div_7);
  {
    var consequent_6 = ($$anchor2) => {
      var div_8 = root_9$1();
      var img = only_child(div_8);
      template_effect(() => set_attribute(img, "src", get(brand).sys_logo));
      append($$anchor2, div_8);
    };
    var alternate_4 = ($$anchor2) => {
      var div_9 = root_10();
      var text_6 = only_child(div_9, true);
      template_effect(() => set_text(text_6, get(brandMark)));
      append($$anchor2, div_9);
    };
    if_block(node_7, ($$render) => {
      if (get(brand).sys_logo) $$render(consequent_6);
      else $$render(alternate_4, -1);
    });
  }
  var div_10 = sibling(node_7, 2);
  var b_2 = child(div_10);
  var text_7 = only_child(b_2, true);
  var span_1 = sibling(b_2, 2);
  var text_8 = only_child(span_1, true);
  var node_8 = sibling(span_1, 2);
  {
    var consequent_7 = ($$anchor2) => {
      var i_1 = root_11();
      var text_9 = only_child(i_1, true);
      template_effect(() => set_text(text_9, get(ver)));
      append($$anchor2, i_1);
    };
    if_block(node_8, ($$render) => {
      if (get(ver)) $$render(consequent_7);
    });
  }
  reset(div_10);
  reset(div_7);
  var div_11 = sibling(div_7, 2);
  var form = child(div_11);
  var input_1 = sibling(child(form), 2);
  remove_input_defaults(input_1);
  var node_9 = sibling(input_1, 2);
  {
    var consequent_8 = ($$anchor2) => {
      var button_7 = root_12();
      delegated("click", button_7, clearKw);
      append($$anchor2, button_7);
    };
    if_block(node_9, ($$render) => {
      if (get(kw)) $$render(consequent_8);
    });
  }
  reset(form);
  var node_10 = sibling(form, 2);
  {
    var consequent_16 = ($$anchor2) => {
      var div_12 = root_22();
      var node_11 = child(div_12);
      {
        var consequent_9 = ($$anchor3) => {
          var div_13 = root_13();
          append($$anchor3, div_13);
        };
        var consequent_10 = ($$anchor3) => {
          var div_14 = root_14();
          append($$anchor3, div_14);
        };
        var consequent_11 = ($$anchor3) => {
          var div_15 = root_15();
          var text_10 = only_child(div_15);
          template_effect(() => set_text(text_10, `没有匹配「${get(q0) ?? ""}」的内容`));
          append($$anchor3, div_15);
        };
        var alternate_5 = ($$anchor3) => {
          var fragment_6 = root_21();
          var div_16 = first_child(fragment_6);
          var node_12 = child(div_16);
          {
            var consequent_12 = ($$anchor4) => {
              var fragment_7 = root_17();
              var div_17 = first_child(fragment_7);
              var span_2 = sibling(child(div_17));
              var text_11 = only_child(span_2, true);
              reset(div_17);
              var node_13 = sibling(div_17, 2);
              each(node_13, 17, () => get(hits).docs, (d) => d.id, ($$anchor5, d) => {
                var button_8 = root_16();
                let classes_2;
                var b_3 = child(button_8);
                var text_12 = only_child(b_3, true);
                var span_3 = sibling(b_3, 2);
                var text_13 = only_child(span_3, true);
                reset(button_8);
                template_effect(
                  ($0, $1) => {
                    classes_2 = set_class(button_8, 1, "tb-row svelte-3xbw6c", null, classes_2, { on: $0 });
                    set_text(text_12, get(d).doc_no);
                    set_text(text_13, $1);
                  },
                  [
                    () => get(active) === rowIndex("doc", get(d).id),
                    () => docSub(get(d))
                  ]
                );
                event("mouseenter", button_8, () => set(active, rowIndex("doc", get(d).id), true));
                delegated("click", button_8, () => pick(get(d), "doc"));
                append($$anchor5, button_8);
              });
              template_effect(() => set_text(text_11, get(hits).counts.docs));
              append($$anchor4, fragment_7);
            };
            if_block(node_12, ($$render) => {
              if (get(hits).docs.length) $$render(consequent_12);
            });
          }
          var node_14 = sibling(node_12, 2);
          {
            var consequent_13 = ($$anchor4) => {
              var fragment_8 = root_18();
              var div_18 = first_child(fragment_8);
              var span_4 = sibling(child(div_18));
              var text_14 = only_child(span_4, true);
              reset(div_18);
              var node_15 = sibling(div_18, 2);
              each(node_15, 17, () => get(hits).customers, (c) => c.id, ($$anchor5, c) => {
                var button_9 = root_16();
                let classes_3;
                var b_4 = child(button_9);
                var text_15 = only_child(b_4, true);
                var span_5 = sibling(b_4, 2);
                var text_16 = only_child(span_5, true);
                reset(button_9);
                template_effect(
                  ($0) => {
                    classes_3 = set_class(button_9, 1, "tb-row svelte-3xbw6c", null, classes_3, { on: $0 });
                    set_text(text_15, get(c).name);
                    set_text(text_16, get(c).contact || get(c).phone || get(c).short_name || "—");
                  },
                  [() => get(active) === rowIndex("customer", get(c).id)]
                );
                event("mouseenter", button_9, () => set(active, rowIndex("customer", get(c).id), true));
                delegated("click", button_9, () => pick(get(c), "customer"));
                append($$anchor5, button_9);
              });
              template_effect(() => set_text(text_14, get(hits).counts.customers));
              append($$anchor4, fragment_8);
            };
            if_block(node_14, ($$render) => {
              if (get(hits).customers.length) $$render(consequent_13);
            });
          }
          var node_16 = sibling(node_14, 2);
          {
            var consequent_14 = ($$anchor4) => {
              var fragment_9 = root_19();
              var div_19 = first_child(fragment_9);
              var span_6 = sibling(child(div_19));
              var text_17 = only_child(span_6, true);
              reset(div_19);
              var node_17 = sibling(div_19, 2);
              each(node_17, 17, () => get(hits).products, (p) => p.id, ($$anchor5, p) => {
                var button_10 = root_16();
                let classes_4;
                var b_5 = child(button_10);
                var text_18 = only_child(b_5, true);
                var span_7 = sibling(b_5, 2);
                var text_19 = only_child(span_7);
                reset(button_10);
                template_effect(
                  ($0, $1) => {
                    classes_4 = set_class(button_10, 1, "tb-row svelte-3xbw6c", null, classes_4, { on: $0 });
                    set_text(text_18, get(p).name);
                    set_text(text_19, `${(get(p).spec || "—") ?? ""} · ￥${$1 ?? ""}`);
                  },
                  [
                    () => get(active) === rowIndex("product", get(p).id),
                    () => $$props.ctx.fmt ? $$props.ctx.fmt(get(p).price) : get(p).price
                  ]
                );
                event("mouseenter", button_10, () => set(active, rowIndex("product", get(p).id), true));
                delegated("click", button_10, () => pick(get(p), "product"));
                append($$anchor5, button_10);
              });
              template_effect(() => set_text(text_17, get(hits).counts.products));
              append($$anchor4, fragment_9);
            };
            if_block(node_16, ($$render) => {
              if (get(hits).products.length) $$render(consequent_14);
            });
          }
          var node_18 = sibling(node_16, 2);
          {
            var consequent_15 = ($$anchor4) => {
              var fragment_10 = root_20();
              var div_20 = first_child(fragment_10);
              var span_8 = sibling(child(div_20));
              var text_20 = only_child(span_8, true);
              reset(div_20);
              var node_19 = sibling(div_20, 2);
              each(node_19, 17, () => get(hits).files, (f) => f.id, ($$anchor5, f) => {
                var button_11 = root_16();
                let classes_5;
                var b_6 = child(button_11);
                var text_21 = only_child(b_6, true);
                var span_9 = sibling(b_6, 2);
                var text_22 = only_child(span_9);
                reset(button_11);
                template_effect(
                  ($0, $1) => {
                    classes_5 = set_class(button_11, 1, "tb-row svelte-3xbw6c", null, classes_5, { on: $0 });
                    set_text(text_21, get(f).name);
                    set_text(text_22, `${$1 ?? ""} KB`);
                  },
                  [
                    () => get(active) === rowIndex("file", get(f).id),
                    () => Math.max(1, Math.round((get(f).size || 0) / 1024))
                  ]
                );
                event("mouseenter", button_11, () => set(active, rowIndex("file", get(f).id), true));
                delegated("click", button_11, () => pick(get(f), "file"));
                append($$anchor5, button_11);
              });
              template_effect(() => set_text(text_20, get(hits).counts.files));
              append($$anchor4, fragment_10);
            };
            if_block(node_18, ($$render) => {
              if (get(hits).files.length) $$render(consequent_15);
            });
          }
          reset(div_16);
          var div_21 = sibling(div_16, 2);
          var button_12 = child(div_21);
          var text_23 = only_child(button_12);
          reset(div_21);
          template_effect(() => set_text(text_23, `在单据里查看「${get(q0) ?? ""}」的全部结果`));
          delegated("click", button_12, searchAll);
          append($$anchor3, fragment_6);
        };
        if_block(node_11, ($$render) => {
          if (get(searching) && !get(hits)) $$render(consequent_9);
          else if (!get(hits)) $$render(consequent_10, 1);
          else if (get(hitTotal) === 0) $$render(consequent_11, 2);
          else $$render(alternate_5, -1);
        });
      }
      reset(div_12);
      action(div_12, ($$node) => toBody?.($$node));
      template_effect(() => set_style(div_12, get(panelStyle)));
      append($$anchor2, div_12);
    };
    if_block(node_10, ($$render) => {
      if (get(panelOpen) && get(q0)) $$render(consequent_16);
    });
  }
  reset(div_11);
  bind_this(div_11, ($$value) => set(box, $$value), () => get(box));
  var nav_1 = sibling(div_11, 2);
  each(nav_1, 21, () => get(items), (n) => n.key, ($$anchor2, n) => {
    var fragment_11 = comment();
    var node_20 = first_child(fragment_11);
    {
      var consequent_17 = ($$anchor3) => {
        var a_1 = root_23();
        let classes_6;
        var span_10 = child(a_1);
        html(span_10, () => get(n).icon, true);
        reset(span_10);
        var text_24 = sibling(span_10, 1, true);
        reset(a_1);
        template_effect(() => {
          classes_6 = set_class(a_1, 1, "nav-item", null, classes_6, { active: shellStore.active === get(n).key });
          set_attribute(a_1, "data-nav", get(n).key);
          set_attribute(a_1, "href", get(n).href);
          set_text(text_24, get(n).label);
        });
        delegated("click", a_1, () => set(mobileOpen, false));
        append($$anchor3, a_1);
      };
      var alternate_6 = ($$anchor3) => {
        var div_22 = root_25();
        let classes_7;
        var button_13 = child(div_22);
        let classes_8;
        var span_11 = child(button_13);
        html(span_11, () => get(n).icon, true);
        reset(span_11);
        var text_25 = sibling(span_11);
        next();
        reset(button_13);
        var div_23 = sibling(button_13, 2);
        each(div_23, 21, () => get(n).kids, (c) => c.key, ($$anchor4, c) => {
          var a_2 = root_24();
          let classes_9;
          var text_26 = sibling(child(a_2), 1, true);
          reset(a_2);
          template_effect(() => {
            classes_9 = set_class(a_2, 1, "nav-item sub", null, classes_9, { active: shellStore.active === get(c).key });
            set_attribute(a_2, "data-nav", get(c).key);
            set_attribute(a_2, "href", get(c).href);
            set_text(text_26, get(c).label);
          });
          delegated("click", a_2, () => set(mobileOpen, false));
          append($$anchor4, a_2);
        });
        reset(div_23);
        reset(div_22);
        template_effect(
          ($0, $1, $2) => {
            classes_7 = set_class(div_22, 1, "nav-group", null, classes_7, { open: $0 });
            set_attribute(div_22, "data-navgroup", get(n).key);
            classes_8 = set_class(button_13, 1, "nav-group-head", null, classes_8, { active: $1 });
            set_attribute(button_13, "aria-expanded", $2);
            set_text(text_25, `${get(n).label ?? ""} `);
          },
          [
            () => isOpen(get(n).key),
            () => kidsActive(get(n)),
            () => isOpen(get(n).key)
          ]
        );
        delegated("click", button_13, () => toggleGroup(get(n).key));
        append($$anchor3, div_22);
      };
      if_block(node_20, ($$render) => {
        if (!get(n).children) $$render(consequent_17);
        else $$render(alternate_6, -1);
      });
    }
    append($$anchor2, fragment_11);
  });
  reset(nav_1);
  var node_21 = sibling(nav_1, 2);
  {
    var consequent_18 = ($$anchor2) => {
      var div_24 = root_26();
      var node_22 = child(div_24);
      offStatusCard(node_22);
      reset(div_24);
      append($$anchor2, div_24);
    };
    if_block(node_21, ($$render) => {
      if (get(off) && !get(offQuit)) $$render(consequent_18);
    });
  }
  var div_25 = sibling(node_21, 2);
  var button_14 = child(div_25);
  let classes_10;
  var node_23 = child(button_14);
  {
    var consequent_19 = ($$anchor2) => {
      var img_1 = root_27();
      template_effect(
        ($0) => {
          set_attribute(img_1, "src", $0);
          set_attribute(img_1, "alt", get(userName));
        },
        [() => $$props.ctx.avatarUrl(get(me).id, get(me).avatar)]
      );
      append($$anchor2, img_1);
    };
    var alternate_7 = ($$anchor2) => {
      var text_27 = text();
      template_effect(() => set_text(text_27, get(userInitial)));
      append($$anchor2, text_27);
    };
    if_block(node_23, ($$render) => {
      if (get(me) && get(me).avatar) $$render(consequent_19);
      else $$render(alternate_7, -1);
    });
  }
  reset(button_14);
  var a_3 = sibling(button_14, 2);
  var b_7 = child(a_3);
  var text_28 = only_child(b_7, true);
  var span_12 = sibling(b_7, 2);
  var text_29 = only_child(span_12);
  reset(a_3);
  var node_24 = sibling(a_3, 2);
  {
    var consequent_20 = ($$anchor2) => {
      var a_4 = root_28();
      append($$anchor2, a_4);
    };
    var alternate_8 = ($$anchor2) => {
      var button_15 = root_29();
      delegated("click", button_15, () => $$props.ctx.logout());
      append($$anchor2, button_15);
    };
    if_block(node_24, ($$render) => {
      if (get(isGuest)) $$render(consequent_20);
      else $$render(alternate_8, -1);
    });
  }
  reset(div_25);
  reset(aside);
  var node_25 = sibling(aside, 2);
  {
    var consequent_21 = ($$anchor2) => {
      var div_26 = root_30();
      var node_26 = child(div_26);
      offStatusCard(node_26);
      reset(div_26);
      append($$anchor2, div_26);
    };
    if_block(node_25, ($$render) => {
      if (get(off) && !get(offQuit)) $$render(consequent_21);
    });
  }
  var div_27 = sibling(node_25, 2);
  var div_28 = child(div_27);
  var div_29 = child(div_28);
  var text_30 = only_child(div_29, true);
  var div_30 = sibling(div_29, 4);
  var text_31 = only_child(div_30, true);
  reset(div_28);
  next(2);
  reset(div_27);
  reset(div_6);
  var node_27 = sibling(div_6, 2);
  {
    var consequent_22 = ($$anchor2) => {
      var div_31 = root_31();
      append($$anchor2, div_31);
    };
    if_block(node_27, ($$render) => {
      if (get(offQuit)) $$render(consequent_22);
    });
  }
  template_effect(
    ($0) => {
      classes_1 = set_class(div_6, 1, "shell svelte-3xbw6c", null, classes_1, { "nav-open": get(mobileOpen), "has-off": !!get(off) });
      set_attribute(button_6, "aria-expanded", get(mobileOpen));
      set_text(text_7, get(sysName));
      set_text(text_8, get(isWh) ? "仓库打单" : get(sysSub));
      classes_10 = set_class(button_14, 1, "avatar", null, classes_10, { "has-img": !!(get(me) && get(me).avatar) });
      set_text(text_28, get(userName));
      set_text(text_29, `${$0 ?? ""}${get(isGuest) ? " · 免登录" : ""}`);
      set_attribute(div_28, "hidden", shellStore.topbarHidden);
      set_text(text_30, shellStore.crumb || "工作台");
      set_text(text_31, get(topInfo));
    },
    [() => $$props.ctx.roleLabel(get(role))]
  );
  delegated("click", button_6, () => set(mobileOpen, !get(mobileOpen)));
  event("submit", form, searchAll);
  delegated("input", input_1, onKwInput);
  event("focus", input_1, () => {
    if (get(q0)) {
      placePanel();
      set(panelOpen, true);
    }
  });
  delegated("keydown", input_1, (e) => {
    if (e.key === "Escape") {
      set(panelOpen, false);
      e.currentTarget.blur();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!get(hitRows).length) return;
      e.preventDefault();
      const n = get(hitRows).length;
      set(
        active,
        e.key === "ArrowDown" ? (get(active) + 1) % n : get(active) <= 0 ? n - 1 : get(active) - 1,
        true
      );
      scrollActive();
      return;
    }
    if (e.key === "Enter" && get(active) >= 0 && get(hitRows)[get(active)]) {
      const r2 = get(hitRows)[get(active)];
      e.preventDefault();
      pick(r2.hit, r2.kind);
    }
  });
  bind_value(input_1, () => get(kw), ($$value) => set(kw, $$value));
  delegated("click", button_14, () => go("#/me"));
  append($$anchor, fragment_5);
  pop();
}
delegate(["keydown", "click", "input"]);
const concatArrays = (array1, array2) => {
  const combinedArray = new Array(array1.length + array2.length);
  for (let i = 0; i < array1.length; i++) {
    combinedArray[i] = array1[i];
  }
  for (let i = 0; i < array2.length; i++) {
    combinedArray[array1.length + i] = array2[i];
  }
  return combinedArray;
};
const createClassValidatorObject = (classGroupId, validator) => ({
  classGroupId,
  validator
});
const createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
  nextPart,
  validators,
  classGroupId
});
const CLASS_PART_SEPARATOR = "-";
const EMPTY_CONFLICTS = [];
const ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
const createClassGroupUtils = (config) => {
  const classMap = createClassMap(config);
  const {
    conflictingClassGroups,
    conflictingClassGroupModifiers
  } = config;
  const getClassGroupId = (className) => {
    if (className.startsWith("[") && className.endsWith("]")) {
      return getGroupIdForArbitraryProperty(className);
    }
    const classParts = className.split(CLASS_PART_SEPARATOR);
    const startIndex = classParts[0] === "" && classParts.length > 1 ? 1 : 0;
    return getGroupRecursive(classParts, startIndex, classMap);
  };
  const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
    if (hasPostfixModifier) {
      const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
      const baseConflicts = conflictingClassGroups[classGroupId];
      if (modifierConflicts) {
        if (baseConflicts) {
          return concatArrays(baseConflicts, modifierConflicts);
        }
        return modifierConflicts;
      }
      return baseConflicts || EMPTY_CONFLICTS;
    }
    return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
  };
  return {
    getClassGroupId,
    getConflictingClassGroupIds
  };
};
const getGroupRecursive = (classParts, startIndex, classPartObject) => {
  const classPathsLength = classParts.length - startIndex;
  if (classPathsLength === 0) {
    return classPartObject.classGroupId;
  }
  const currentClassPart = classParts[startIndex];
  const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
  if (nextClassPartObject) {
    const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
    if (result) return result;
  }
  const validators = classPartObject.validators;
  if (validators === null) {
    return void 0;
  }
  const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
  const validatorsLength = validators.length;
  for (let i = 0; i < validatorsLength; i++) {
    const validatorObj = validators[i];
    if (validatorObj.validator(classRest)) {
      return validatorObj.classGroupId;
    }
  }
  return void 0;
};
const getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
  const content = className.slice(1, -1);
  const colonIndex = content.indexOf(":");
  const property = content.slice(0, colonIndex);
  return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
})();
const createClassMap = (config) => {
  const {
    theme,
    classGroups
  } = config;
  return processClassGroups(classGroups, theme);
};
const processClassGroups = (classGroups, theme) => {
  const classMap = createClassPartObject();
  for (const classGroupId in classGroups) {
    const group = classGroups[classGroupId];
    processClassesRecursively(group, classMap, classGroupId, theme);
  }
  return classMap;
};
const processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
  const len = classGroup.length;
  for (let i = 0; i < len; i++) {
    const classDefinition = classGroup[i];
    processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
  }
};
const processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
  if (typeof classDefinition === "string") {
    processStringDefinition(classDefinition, classPartObject, classGroupId);
    return;
  }
  if (typeof classDefinition === "function") {
    processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
    return;
  }
  processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
};
const processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
  const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
  classPartObjectToEdit.classGroupId = classGroupId;
};
const processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
  if (isThemeGetter(classDefinition)) {
    processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
    return;
  }
  if (classPartObject.validators === null) {
    classPartObject.validators = [];
  }
  classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
};
const processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
  const entries = Object.entries(classDefinition);
  const len = entries.length;
  for (let i = 0; i < len; i++) {
    const [key, value] = entries[i];
    processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
  }
};
const getPart = (classPartObject, path) => {
  let current = classPartObject;
  const parts = path.split(CLASS_PART_SEPARATOR);
  const len = parts.length;
  for (let i = 0; i < len; i++) {
    const part = parts[i];
    let next2 = current.nextPart.get(part);
    if (!next2) {
      next2 = createClassPartObject();
      current.nextPart.set(part, next2);
    }
    current = next2;
  }
  return current;
};
const isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
const createLruCache = (maxCacheSize) => {
  if (maxCacheSize < 1) {
    return {
      get: () => void 0,
      set: () => {
      }
    };
  }
  let cacheSize = 0;
  let cache = /* @__PURE__ */ Object.create(null);
  let previousCache = /* @__PURE__ */ Object.create(null);
  const update = (key, value) => {
    cache[key] = value;
    cacheSize++;
    if (cacheSize > maxCacheSize) {
      cacheSize = 0;
      previousCache = cache;
      cache = /* @__PURE__ */ Object.create(null);
    }
  };
  return {
    get(key) {
      let value = cache[key];
      if (value !== void 0) {
        return value;
      }
      if ((value = previousCache[key]) !== void 0) {
        update(key, value);
        return value;
      }
    },
    set(key, value) {
      if (key in cache) {
        cache[key] = value;
      } else {
        update(key, value);
      }
    }
  };
};
const IMPORTANT_MODIFIER = "!";
const MODIFIER_SEPARATOR = ":";
const EMPTY_MODIFIERS = [];
const createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
  modifiers,
  hasImportantModifier,
  baseClassName,
  maybePostfixModifierPosition,
  isExternal
});
const createParseClassName = (config) => {
  const {
    prefix,
    experimentalParseClassName
  } = config;
  let parseClassName = (className) => {
    const modifiers = [];
    let bracketDepth = 0;
    let parenDepth = 0;
    let modifierStart = 0;
    let postfixModifierPosition;
    const len = className.length;
    for (let index2 = 0; index2 < len; index2++) {
      const currentCharacter = className[index2];
      if (bracketDepth === 0 && parenDepth === 0) {
        if (currentCharacter === MODIFIER_SEPARATOR) {
          modifiers.push(className.slice(modifierStart, index2));
          modifierStart = index2 + 1;
          continue;
        }
        if (currentCharacter === "/") {
          postfixModifierPosition = index2;
          continue;
        }
      }
      if (currentCharacter === "[") bracketDepth++;
      else if (currentCharacter === "]") bracketDepth--;
      else if (currentCharacter === "(") parenDepth++;
      else if (currentCharacter === ")") parenDepth--;
      else if (currentCharacter === "\\") index2++;
      else if (currentCharacter === '"' || currentCharacter === "'") {
        while (++index2 < len) {
          const quotedCharacter = className[index2];
          if (quotedCharacter === "\\") index2++;
          else if (quotedCharacter === currentCharacter) break;
        }
      }
    }
    const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
    let baseClassName = baseClassNameWithImportantModifier;
    let hasImportantModifier = false;
    if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
      baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
      hasImportantModifier = true;
    } else if (
      /**
       * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
       * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
       */
      baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)
    ) {
      baseClassName = baseClassNameWithImportantModifier.slice(1);
      hasImportantModifier = true;
    }
    const importantModifierOffset = hasImportantModifier && baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER) ? IMPORTANT_MODIFIER.length : 0;
    const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart - importantModifierOffset : void 0;
    return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
  };
  if (prefix) {
    const fullPrefix = prefix + MODIFIER_SEPARATOR;
    const parseClassNameOriginal = parseClassName;
    parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
  }
  if (experimentalParseClassName) {
    const parseClassNameOriginal = parseClassName;
    parseClassName = (className) => experimentalParseClassName({
      className,
      parseClassName: parseClassNameOriginal
    });
  }
  return parseClassName;
};
const createSortModifiers = (config) => {
  const modifierWeights = /* @__PURE__ */ new Map();
  config.orderSensitiveModifiers.forEach((mod, index2) => {
    modifierWeights.set(mod, 1e6 + index2);
  });
  return (modifiers) => {
    const result = [];
    let currentSegment = [];
    for (let i = 0; i < modifiers.length; i++) {
      const modifier = modifiers[i];
      const isArbitrary = modifier[0] === "[";
      const isOrderSensitive = modifierWeights.has(modifier);
      if (isArbitrary || isOrderSensitive) {
        if (currentSegment.length > 0) {
          currentSegment.sort();
          result.push(...currentSegment);
          currentSegment = [];
        }
        result.push(modifier);
      } else {
        currentSegment.push(modifier);
      }
    }
    if (currentSegment.length > 0) {
      currentSegment.sort();
      result.push(...currentSegment);
    }
    return result;
  };
};
const createConfigUtils = (config) => ({
  cache: createLruCache(config.cacheSize),
  parseClassName: createParseClassName(config),
  sortModifiers: createSortModifiers(config),
  postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
  ...createClassGroupUtils(config)
});
const createPostfixLookupClassGroupIds = (config) => {
  const lookup = /* @__PURE__ */ Object.create(null);
  const classGroupIds = config.postfixLookupClassGroups;
  if (classGroupIds) {
    for (let i = 0; i < classGroupIds.length; i++) {
      lookup[classGroupIds[i]] = true;
    }
  }
  return lookup;
};
const SPLIT_CLASSES_REGEX = /\s+/;
const mergeClassList = (classList, configUtils) => {
  const {
    parseClassName,
    getClassGroupId,
    getConflictingClassGroupIds,
    sortModifiers,
    postfixLookupClassGroupIds
  } = configUtils;
  const classGroupsInConflict = [];
  const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
  let result = "";
  for (let index2 = classNames.length - 1; index2 >= 0; index2 -= 1) {
    const originalClassName = classNames[index2];
    const {
      isExternal,
      modifiers,
      hasImportantModifier,
      baseClassName,
      maybePostfixModifierPosition
    } = parseClassName(originalClassName);
    if (isExternal) {
      result = originalClassName + (result.length > 0 ? " " + result : result);
      continue;
    }
    let hasPostfixModifier = !!maybePostfixModifierPosition;
    let classGroupId;
    if (hasPostfixModifier) {
      const baseClassNameWithoutPostfix = baseClassName.substring(0, maybePostfixModifierPosition);
      classGroupId = getClassGroupId(baseClassNameWithoutPostfix);
      const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
      if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
        classGroupId = classGroupIdWithPostfix;
        hasPostfixModifier = false;
      }
    } else {
      classGroupId = getClassGroupId(baseClassName);
    }
    if (!classGroupId) {
      if (!hasPostfixModifier) {
        result = originalClassName + (result.length > 0 ? " " + result : result);
        continue;
      }
      classGroupId = getClassGroupId(baseClassName);
      if (!classGroupId) {
        result = originalClassName + (result.length > 0 ? " " + result : result);
        continue;
      }
      hasPostfixModifier = false;
    }
    const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
    const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
    const classId = modifierId + classGroupId;
    if (classGroupsInConflict.indexOf(classId) > -1) {
      continue;
    }
    classGroupsInConflict.push(classId);
    const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
    for (let i = 0; i < conflictGroups.length; ++i) {
      const group = conflictGroups[i];
      classGroupsInConflict.push(modifierId + group);
    }
    result = originalClassName + (result.length > 0 ? " " + result : result);
  }
  return result;
};
const twJoin = (...classLists) => {
  let index2 = 0;
  let argument;
  let resolvedValue;
  let string = "";
  while (index2 < classLists.length) {
    if (argument = classLists[index2++]) {
      if (resolvedValue = toValue(argument)) {
        string && (string += " ");
        string += resolvedValue;
      }
    }
  }
  return string;
};
const toValue = (mix) => {
  if (typeof mix === "string") {
    return mix;
  }
  let resolvedValue;
  let string = "";
  for (let k = 0; k < mix.length; k++) {
    if (mix[k]) {
      if (resolvedValue = toValue(mix[k])) {
        string && (string += " ");
        string += resolvedValue;
      }
    }
  }
  return string;
};
const createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
  let configUtils;
  let cacheGet;
  let cacheSet;
  let functionToCall;
  const initTailwindMerge = (classList) => {
    const config = createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst());
    configUtils = createConfigUtils(config);
    cacheGet = configUtils.cache.get;
    cacheSet = configUtils.cache.set;
    functionToCall = tailwindMerge;
    return tailwindMerge(classList);
  };
  const tailwindMerge = (classList) => {
    const cachedResult = cacheGet(classList);
    if (cachedResult) {
      return cachedResult;
    }
    const result = mergeClassList(classList, configUtils);
    cacheSet(classList, result);
    return result;
  };
  functionToCall = initTailwindMerge;
  return (...args) => functionToCall(twJoin(...args));
};
const fallbackThemeArr = [];
const fromTheme = (key) => {
  const themeGetter = (theme) => theme[key] || fallbackThemeArr;
  themeGetter.isThemeGetter = true;
  themeGetter.themeKey = key;
  return themeGetter;
};
const arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
const arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
const fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
const tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
const lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/;
const fontRelativeLengthRegex = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/;
const colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i;
const maskPositionRegex = /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i;
const shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
const imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
const isFraction = (value) => fractionRegex.test(value);
const isNumber = (value) => !!value && !Number.isNaN(Number(value));
const isInteger = (value) => !!value && Number.isInteger(Number(value));
const isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
const isTshirtSize = (value) => tshirtUnitRegex.test(value);
const isAny = () => true;
const isLengthOnly = (value) => (
  // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
  // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
  // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
  (lengthUnitRegex.test(value) || fontRelativeLengthRegex.test(value)) && !colorFunctionRegex.test(value)
);
const isMaskPosition = (value) => (
  // Mask stops default to positions for variables and non-color CSS functions, including angles, so color functions need to be excluded explicitly.
  maskPositionRegex.test(value) && !colorFunctionRegex.test(value)
);
const isNever = () => false;
const isShadow = (value) => shadowRegex.test(value);
const isImage = (value) => imageRegex.test(value);
const isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
const isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
const isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
const isArbitraryValue = (value) => arbitraryValueRegex.test(value);
const isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
const isArbitraryMaskPosition = (value) => getIsArbitraryValue(value, isLabelMaskPosition, isMaskPosition);
const isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
const isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
const isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
const isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
const isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
const isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
const isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
const isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
const isArbitraryVariableMaskPosition = (value) => getIsArbitraryVariable(value, isLabelMaskPosition, true);
const isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
const isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
const isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
const isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
const isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
const isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
const getIsArbitraryValue = (value, testLabel, testValue) => {
  const result = arbitraryValueRegex.exec(value);
  if (result) {
    if (result[1]) {
      return testLabel(result[1]);
    }
    return testValue(result[2]);
  }
  return false;
};
const getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
  const result = arbitraryVariableRegex.exec(value);
  if (result) {
    if (result[1]) {
      return testLabel(result[1]);
    }
    return shouldMatchNoLabel;
  }
  return false;
};
const isLabelPosition = (label) => label === "position" || label === "percentage";
const isLabelImage = (label) => label === "image" || label === "url";
const isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
const isLabelLength = (label) => label === "length";
const isLabelMaskPosition = (label) => label !== "color";
const isLabelNumber = (label) => label === "number";
const isLabelFamilyName = (label) => label === "family-name";
const isLabelWeight = (label) => label === "number" || label === "weight";
const isLabelShadow = (label) => label === "shadow";
const getDefaultConfig = () => {
  const themeColor = fromTheme("color");
  const themeFont = fromTheme("font");
  const themeText = fromTheme("text");
  const themeFontWeight = fromTheme("font-weight");
  const themeTracking = fromTheme("tracking");
  const themeLeading = fromTheme("leading");
  const themeBreakpoint = fromTheme("breakpoint");
  const themeContainer = fromTheme("container");
  const themeSpacing = fromTheme("spacing");
  const themeRadius = fromTheme("radius");
  const themeShadow = fromTheme("shadow");
  const themeInsetShadow = fromTheme("inset-shadow");
  const themeTextShadow = fromTheme("text-shadow");
  const themeDropShadow = fromTheme("drop-shadow");
  const themeBlur = fromTheme("blur");
  const themePerspective = fromTheme("perspective");
  const themeAspect = fromTheme("aspect");
  const themeEase = fromTheme("ease");
  const themeAnimate = fromTheme("animate");
  const scaleBreak = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"];
  const scalePosition = () => [
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "top-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-top",
    "top-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-top",
    "bottom-right",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "right-bottom",
    "bottom-left",
    // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
    "left-bottom"
  ];
  const scalePositionWithArbitrary = () => [...scalePosition(), isArbitraryVariable, isArbitraryValue];
  const scaleOverflow = () => ["auto", "hidden", "clip", "visible", "scroll"];
  const scaleOverscroll = () => ["auto", "contain", "none"];
  const scaleUnambiguousSpacing = () => [isArbitraryVariable, isArbitraryValue, themeSpacing];
  const scaleInset = () => [isFraction, "full", "auto", ...scaleUnambiguousSpacing()];
  const scaleGridTemplateColsRows = () => [isInteger, "none", "subgrid", isArbitraryVariable, isArbitraryValue];
  const scaleGridColRowStartAndEnd = () => ["auto", {
    span: ["full", isInteger, isArbitraryVariable, isArbitraryValue]
  }, isInteger, isArbitraryVariable, isArbitraryValue];
  const scaleGridColRowStartOrEnd = () => [isInteger, "auto", isArbitraryVariable, isArbitraryValue];
  const scaleGridAutoColsRows = () => ["auto", "min", "max", "fr", isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleAlignPrimaryAxis = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"];
  const scaleAlignSecondaryAxis = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"];
  const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
  const scaleSizing = () => [isFraction, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
  const scaleSizingInline = () => [themeContainer, isFraction, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...scaleUnambiguousSpacing()];
  const scaleSizingBlock = () => [isFraction, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
  const scaleColor = () => [themeColor, isArbitraryVariable, isArbitraryValue];
  const scaleBgPosition = () => [...scalePosition(), isArbitraryVariablePosition, isArbitraryPosition, {
    position: [isArbitraryVariable, isArbitraryValue]
  }];
  const scaleBgRepeat = () => ["no-repeat", {
    repeat: ["", "x", "y", "space", "round"]
  }];
  const scaleBgSize = () => ["auto", "cover", "contain", isArbitraryVariableSize, isArbitrarySize, {
    size: [isArbitraryVariable, isArbitraryValue]
  }];
  const scaleGradientStopPosition = () => [isPercent, isArbitraryVariableLength, isArbitraryLength];
  const scaleRadius = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    "full",
    themeRadius,
    isArbitraryVariable,
    isArbitraryValue
  ];
  const scaleBorderWidth = () => ["", isNumber, isArbitraryVariableLength, isArbitraryLength];
  const scaleLineStyle = () => ["solid", "dashed", "dotted", "double"];
  const scaleBlendMode = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
  const scaleMaskImagePosition = () => [isNumber, isPercent, isArbitraryVariableMaskPosition, isArbitraryMaskPosition];
  const scaleBlur = () => [
    // Deprecated since Tailwind CSS v4.0.0
    "",
    "none",
    themeBlur,
    isArbitraryVariable,
    isArbitraryValue
  ];
  const scaleRotate = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleScale = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleSkew = () => [isNumber, isArbitraryVariable, isArbitraryValue];
  const scaleTranslate = () => [isFraction, "full", ...scaleUnambiguousSpacing()];
  return {
    cacheSize: 500,
    theme: {
      animate: ["spin", "ping", "pulse", "bounce"],
      aspect: ["video"],
      blur: [isTshirtSize],
      breakpoint: [isTshirtSize],
      color: [isAny],
      container: [isTshirtSize],
      "drop-shadow": [isTshirtSize],
      ease: ["in", "out", "in-out"],
      font: [isAnyNonArbitrary],
      "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
      "inset-shadow": [isTshirtSize],
      leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
      perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
      radius: [isTshirtSize],
      shadow: [isTshirtSize],
      spacing: ["px", isNumber],
      text: [isTshirtSize],
      "text-shadow": [isTshirtSize],
      tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
    },
    classGroups: {
      // --------------
      // --- Layout ---
      // --------------
      /**
       * Aspect Ratio
       * @see https://tailwindcss.com/docs/aspect-ratio
       */
      aspect: [{
        aspect: ["auto", "square", isFraction, isArbitraryValue, isArbitraryVariable, themeAspect]
      }],
      /**
       * Container
       * @see https://tailwindcss.com/docs/container
       * @deprecated since Tailwind CSS v4.0.0
       */
      container: ["container"],
      /**
       * Container Type
       * @see https://tailwindcss.com/docs/responsive-design#container-queries
       */
      "container-type": [{
        "@container": ["", "normal", "size", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Container Name
       * @see https://tailwindcss.com/docs/responsive-design#named-containers
       */
      "container-named": [isNamedContainerQuery],
      /**
       * Columns
       * @see https://tailwindcss.com/docs/columns
       */
      columns: [{
        columns: [isNumber, "auto", isArbitraryValue, isArbitraryVariable, themeContainer]
      }],
      /**
       * Break After
       * @see https://tailwindcss.com/docs/break-after
       */
      "break-after": [{
        "break-after": scaleBreak()
      }],
      /**
       * Break Before
       * @see https://tailwindcss.com/docs/break-before
       */
      "break-before": [{
        "break-before": scaleBreak()
      }],
      /**
       * Break Inside
       * @see https://tailwindcss.com/docs/break-inside
       */
      "break-inside": [{
        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
      }],
      /**
       * Box Decoration Break
       * @see https://tailwindcss.com/docs/box-decoration-break
       */
      "box-decoration": [{
        "box-decoration": ["slice", "clone"]
      }],
      /**
       * Box Sizing
       * @see https://tailwindcss.com/docs/box-sizing
       */
      box: [{
        box: ["border", "content"]
      }],
      /**
       * Display
       * @see https://tailwindcss.com/docs/display
       */
      display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
      /**
       * Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      sr: ["sr-only"],
      /**
       * Not Screen Reader Only
       * @see https://tailwindcss.com/docs/display#screen-reader-only
       */
      "not-sr": ["not-sr-only"],
      /**
       * Floats
       * @see https://tailwindcss.com/docs/float
       */
      float: [{
        float: ["right", "left", "none", "start", "end"]
      }],
      /**
       * Clear
       * @see https://tailwindcss.com/docs/clear
       */
      clear: [{
        clear: ["left", "right", "both", "none", "start", "end"]
      }],
      /**
       * Isolation
       * @see https://tailwindcss.com/docs/isolation
       */
      isolation: ["isolate", "isolation-auto"],
      /**
       * Contain
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      contain: [{
        contain: ["none", "content", "strict", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Contain Size
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-size": [{
        contain: ["size", "inline-size"]
      }],
      /**
       * Contain Layout
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-layout": ["contain-layout"],
      /**
       * Contain Paint
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-paint": ["contain-paint"],
      /**
       * Contain Style
       * @see https://github.com/tailwindlabs/tailwindcss/pull/12993
       */
      "contain-style": ["contain-style"],
      /**
       * Object Fit
       * @see https://tailwindcss.com/docs/object-fit
       */
      "object-fit": [{
        object: ["contain", "cover", "fill", "none", "scale-down"]
      }],
      /**
       * Object Position
       * @see https://tailwindcss.com/docs/object-position
       */
      "object-position": [{
        object: scalePositionWithArbitrary()
      }],
      /**
       * Overflow
       * @see https://tailwindcss.com/docs/overflow
       */
      overflow: [{
        overflow: scaleOverflow()
      }],
      /**
       * Overflow X
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-x": [{
        "overflow-x": scaleOverflow()
      }],
      /**
       * Overflow Y
       * @see https://tailwindcss.com/docs/overflow
       */
      "overflow-y": [{
        "overflow-y": scaleOverflow()
      }],
      /**
       * Overscroll Behavior
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      overscroll: [{
        overscroll: scaleOverscroll()
      }],
      /**
       * Overscroll Behavior X
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-x": [{
        "overscroll-x": scaleOverscroll()
      }],
      /**
       * Overscroll Behavior Y
       * @see https://tailwindcss.com/docs/overscroll-behavior
       */
      "overscroll-y": [{
        "overscroll-y": scaleOverscroll()
      }],
      /**
       * Position
       * @see https://tailwindcss.com/docs/position
       */
      position: ["static", "fixed", "absolute", "relative", "sticky"],
      /**
       * Inset
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      inset: [{
        inset: scaleInset()
      }],
      /**
       * Inset Inline
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-x": [{
        "inset-x": scaleInset()
      }],
      /**
       * Inset Block
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-y": [{
        "inset-y": scaleInset()
      }],
      /**
       * Inset Inline Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-s` in next major release
       */
      start: [{
        "inset-s": scaleInset(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        start: scaleInset()
      }],
      /**
       * Inset Inline End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       * @todo class group will be renamed to `inset-e` in next major release
       */
      end: [{
        "inset-e": scaleInset(),
        /**
         * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
         * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
         */
        end: scaleInset()
      }],
      /**
       * Inset Block Start
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-bs": [{
        "inset-bs": scaleInset()
      }],
      /**
       * Inset Block End
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      "inset-be": [{
        "inset-be": scaleInset()
      }],
      /**
       * Top
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      top: [{
        top: scaleInset()
      }],
      /**
       * Right
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      right: [{
        right: scaleInset()
      }],
      /**
       * Bottom
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      bottom: [{
        bottom: scaleInset()
      }],
      /**
       * Left
       * @see https://tailwindcss.com/docs/top-right-bottom-left
       */
      left: [{
        left: scaleInset()
      }],
      /**
       * Visibility
       * @see https://tailwindcss.com/docs/visibility
       */
      visibility: ["visible", "invisible", "collapse"],
      /**
       * Z-Index
       * @see https://tailwindcss.com/docs/z-index
       */
      z: [{
        z: [isInteger, "auto", isArbitraryVariable, isArbitraryValue]
      }],
      // ------------------------
      // --- Flexbox and Grid ---
      // ------------------------
      /**
       * Flex Basis
       * @see https://tailwindcss.com/docs/flex-basis
       */
      basis: [{
        basis: [isFraction, "full", "auto", themeContainer, ...scaleUnambiguousSpacing()]
      }],
      /**
       * Flex Direction
       * @see https://tailwindcss.com/docs/flex-direction
       */
      "flex-direction": [{
        flex: ["row", "row-reverse", "col", "col-reverse"]
      }],
      /**
       * Flex Wrap
       * @see https://tailwindcss.com/docs/flex-wrap
       */
      "flex-wrap": [{
        flex: ["nowrap", "wrap", "wrap-reverse"]
      }],
      /**
       * Flex
       * @see https://tailwindcss.com/docs/flex
       */
      flex: [{
        flex: [isNumber, isFraction, "auto", "initial", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Flex Grow
       * @see https://tailwindcss.com/docs/flex-grow
       */
      grow: [{
        grow: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Flex Shrink
       * @see https://tailwindcss.com/docs/flex-shrink
       */
      shrink: [{
        shrink: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Order
       * @see https://tailwindcss.com/docs/order
       */
      order: [{
        order: [isInteger, "first", "last", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Grid Template Columns
       * @see https://tailwindcss.com/docs/grid-template-columns
       */
      "grid-cols": [{
        "grid-cols": scaleGridTemplateColsRows()
      }],
      /**
       * Grid Column Start / End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start-end": [{
        col: scaleGridColRowStartAndEnd()
      }],
      /**
       * Grid Column Start
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-start": [{
        "col-start": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Column End
       * @see https://tailwindcss.com/docs/grid-column
       */
      "col-end": [{
        "col-end": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Template Rows
       * @see https://tailwindcss.com/docs/grid-template-rows
       */
      "grid-rows": [{
        "grid-rows": scaleGridTemplateColsRows()
      }],
      /**
       * Grid Row Start / End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start-end": [{
        row: scaleGridColRowStartAndEnd()
      }],
      /**
       * Grid Row Start
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-start": [{
        "row-start": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Row End
       * @see https://tailwindcss.com/docs/grid-row
       */
      "row-end": [{
        "row-end": scaleGridColRowStartOrEnd()
      }],
      /**
       * Grid Auto Flow
       * @see https://tailwindcss.com/docs/grid-auto-flow
       */
      "grid-flow": [{
        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
      }],
      /**
       * Grid Auto Columns
       * @see https://tailwindcss.com/docs/grid-auto-columns
       */
      "auto-cols": [{
        "auto-cols": scaleGridAutoColsRows()
      }],
      /**
       * Grid Auto Rows
       * @see https://tailwindcss.com/docs/grid-auto-rows
       */
      "auto-rows": [{
        "auto-rows": scaleGridAutoColsRows()
      }],
      /**
       * Gap
       * @see https://tailwindcss.com/docs/gap
       */
      gap: [{
        gap: scaleUnambiguousSpacing()
      }],
      /**
       * Gap X
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-x": [{
        "gap-x": scaleUnambiguousSpacing()
      }],
      /**
       * Gap Y
       * @see https://tailwindcss.com/docs/gap
       */
      "gap-y": [{
        "gap-y": scaleUnambiguousSpacing()
      }],
      /**
       * Justify Content
       * @see https://tailwindcss.com/docs/justify-content
       */
      "justify-content": [{
        justify: [...scaleAlignPrimaryAxis(), "normal"]
      }],
      /**
       * Justify Items
       * @see https://tailwindcss.com/docs/justify-items
       */
      "justify-items": [{
        "justify-items": [...scaleAlignSecondaryAxis(), "normal"]
      }],
      /**
       * Justify Self
       * @see https://tailwindcss.com/docs/justify-self
       */
      "justify-self": [{
        "justify-self": ["auto", ...scaleAlignSecondaryAxis()]
      }],
      /**
       * Align Content
       * @see https://tailwindcss.com/docs/align-content
       */
      "align-content": [{
        content: ["normal", ...scaleAlignPrimaryAxis()]
      }],
      /**
       * Align Items
       * @see https://tailwindcss.com/docs/align-items
       */
      "align-items": [{
        items: [...scaleAlignSecondaryAxis(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Align Self
       * @see https://tailwindcss.com/docs/align-self
       */
      "align-self": [{
        self: ["auto", ...scaleAlignSecondaryAxis(), {
          baseline: ["", "last"]
        }]
      }],
      /**
       * Place Content
       * @see https://tailwindcss.com/docs/place-content
       */
      "place-content": [{
        "place-content": scaleAlignPrimaryAxis()
      }],
      /**
       * Place Items
       * @see https://tailwindcss.com/docs/place-items
       */
      "place-items": [{
        "place-items": [...scaleAlignSecondaryAxis(), "baseline"]
      }],
      /**
       * Place Self
       * @see https://tailwindcss.com/docs/place-self
       */
      "place-self": [{
        "place-self": ["auto", ...scaleAlignSecondaryAxis()]
      }],
      // Spacing
      /**
       * Padding
       * @see https://tailwindcss.com/docs/padding
       */
      p: [{
        p: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Inline
       * @see https://tailwindcss.com/docs/padding
       */
      px: [{
        px: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Block
       * @see https://tailwindcss.com/docs/padding
       */
      py: [{
        py: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Inline Start
       * @see https://tailwindcss.com/docs/padding
       */
      ps: [{
        ps: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Inline End
       * @see https://tailwindcss.com/docs/padding
       */
      pe: [{
        pe: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Block Start
       * @see https://tailwindcss.com/docs/padding
       */
      pbs: [{
        pbs: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Block End
       * @see https://tailwindcss.com/docs/padding
       */
      pbe: [{
        pbe: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Top
       * @see https://tailwindcss.com/docs/padding
       */
      pt: [{
        pt: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Right
       * @see https://tailwindcss.com/docs/padding
       */
      pr: [{
        pr: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Bottom
       * @see https://tailwindcss.com/docs/padding
       */
      pb: [{
        pb: scaleUnambiguousSpacing()
      }],
      /**
       * Padding Left
       * @see https://tailwindcss.com/docs/padding
       */
      pl: [{
        pl: scaleUnambiguousSpacing()
      }],
      /**
       * Margin
       * @see https://tailwindcss.com/docs/margin
       */
      m: [{
        m: scaleMargin()
      }],
      /**
       * Margin Inline
       * @see https://tailwindcss.com/docs/margin
       */
      mx: [{
        mx: scaleMargin()
      }],
      /**
       * Margin Block
       * @see https://tailwindcss.com/docs/margin
       */
      my: [{
        my: scaleMargin()
      }],
      /**
       * Margin Inline Start
       * @see https://tailwindcss.com/docs/margin
       */
      ms: [{
        ms: scaleMargin()
      }],
      /**
       * Margin Inline End
       * @see https://tailwindcss.com/docs/margin
       */
      me: [{
        me: scaleMargin()
      }],
      /**
       * Margin Block Start
       * @see https://tailwindcss.com/docs/margin
       */
      mbs: [{
        mbs: scaleMargin()
      }],
      /**
       * Margin Block End
       * @see https://tailwindcss.com/docs/margin
       */
      mbe: [{
        mbe: scaleMargin()
      }],
      /**
       * Margin Top
       * @see https://tailwindcss.com/docs/margin
       */
      mt: [{
        mt: scaleMargin()
      }],
      /**
       * Margin Right
       * @see https://tailwindcss.com/docs/margin
       */
      mr: [{
        mr: scaleMargin()
      }],
      /**
       * Margin Bottom
       * @see https://tailwindcss.com/docs/margin
       */
      mb: [{
        mb: scaleMargin()
      }],
      /**
       * Margin Left
       * @see https://tailwindcss.com/docs/margin
       */
      ml: [{
        ml: scaleMargin()
      }],
      /**
       * Space Between X
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x": [{
        "space-x": scaleUnambiguousSpacing()
      }],
      /**
       * Space Between X Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-x-reverse": ["space-x-reverse"],
      /**
       * Space Between Y
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y": [{
        "space-y": scaleUnambiguousSpacing()
      }],
      /**
       * Space Between Y Reverse
       * @see https://tailwindcss.com/docs/margin#adding-space-between-children
       */
      "space-y-reverse": ["space-y-reverse"],
      // --------------
      // --- Sizing ---
      // --------------
      /**
       * Size
       * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
       */
      size: [{
        size: scaleSizing()
      }],
      /**
       * Inline Size
       * @see https://tailwindcss.com/docs/inline-size
       */
      "inline-size": [{
        inline: ["auto", ...scaleSizingInline()]
      }],
      /**
       * Min-Inline Size
       * @see https://tailwindcss.com/docs/min-inline-size
       */
      "min-inline-size": [{
        "min-inline": ["auto", ...scaleSizingInline()]
      }],
      /**
       * Max-Inline Size
       * @see https://tailwindcss.com/docs/max-inline-size
       */
      "max-inline-size": [{
        "max-inline": ["none", ...scaleSizingInline()]
      }],
      /**
       * Block Size
       * @see https://tailwindcss.com/docs/block-size
       */
      "block-size": [{
        block: ["auto", ...scaleSizingBlock()]
      }],
      /**
       * Min-Block Size
       * @see https://tailwindcss.com/docs/min-block-size
       */
      "min-block-size": [{
        "min-block": ["auto", ...scaleSizingBlock()]
      }],
      /**
       * Max-Block Size
       * @see https://tailwindcss.com/docs/max-block-size
       */
      "max-block-size": [{
        "max-block": ["none", ...scaleSizingBlock()]
      }],
      /**
       * Width
       * @see https://tailwindcss.com/docs/width
       */
      w: [{
        w: [themeContainer, "screen", ...scaleSizing()]
      }],
      /**
       * Min-Width
       * @see https://tailwindcss.com/docs/min-width
       */
      "min-w": [{
        "min-w": [
          themeContainer,
          "screen",
          /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "none",
          ...scaleSizing()
        ]
      }],
      /**
       * Max-Width
       * @see https://tailwindcss.com/docs/max-width
       */
      "max-w": [{
        "max-w": [
          themeContainer,
          "screen",
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          "prose",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          {
            screen: [themeBreakpoint]
          },
          ...scaleSizing()
        ]
      }],
      /**
       * Height
       * @see https://tailwindcss.com/docs/height
       */
      h: [{
        h: ["screen", "lh", ...scaleSizing()]
      }],
      /**
       * Min-Height
       * @see https://tailwindcss.com/docs/min-height
       */
      "min-h": [{
        "min-h": ["screen", "lh", "none", ...scaleSizing()]
      }],
      /**
       * Max-Height
       * @see https://tailwindcss.com/docs/max-height
       */
      "max-h": [{
        "max-h": ["screen", "lh", "none", ...scaleSizing()]
      }],
      // ------------------
      // --- Typography ---
      // ------------------
      /**
       * Font Size
       * @see https://tailwindcss.com/docs/font-size
       */
      "font-size": [{
        text: ["base", themeText, isArbitraryVariableLength, isArbitraryLength]
      }],
      /**
       * Font Smoothing
       * @see https://tailwindcss.com/docs/font-smoothing
       */
      "font-smoothing": ["antialiased", "subpixel-antialiased"],
      /**
       * Font Style
       * @see https://tailwindcss.com/docs/font-style
       */
      "font-style": ["italic", "not-italic"],
      /**
       * Font Weight
       * @see https://tailwindcss.com/docs/font-weight
       */
      "font-weight": [{
        font: [themeFontWeight, isArbitraryVariableWeight, isArbitraryWeight]
      }],
      /**
       * Font Stretch
       * @see https://tailwindcss.com/docs/font-stretch
       */
      "font-stretch": [{
        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", isPercent, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Font Family
       * @see https://tailwindcss.com/docs/font-family
       */
      "font-family": [{
        font: [isArbitraryVariableFamilyName, isArbitraryFamilyName, themeFont]
      }],
      /**
       * Font Feature Settings
       * @see https://tailwindcss.com/docs/font-feature-settings
       */
      "font-features": [{
        "font-features": [isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-normal": ["normal-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-ordinal": ["ordinal"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-slashed-zero": ["slashed-zero"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-figure": ["lining-nums", "oldstyle-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-spacing": ["proportional-nums", "tabular-nums"],
      /**
       * Font Variant Numeric
       * @see https://tailwindcss.com/docs/font-variant-numeric
       */
      "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
      /**
       * Letter Spacing
       * @see https://tailwindcss.com/docs/letter-spacing
       */
      tracking: [{
        tracking: [themeTracking, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Line Clamp
       * @see https://tailwindcss.com/docs/line-clamp
       */
      "line-clamp": [{
        "line-clamp": [isNumber, "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Line Height
       * @see https://tailwindcss.com/docs/line-height
       */
      leading: [{
        leading: [
          "none",
          /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
          themeLeading,
          ...scaleUnambiguousSpacing()
        ]
      }],
      /**
       * List Style Image
       * @see https://tailwindcss.com/docs/list-style-image
       */
      "list-image": [{
        "list-image": ["none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * List Style Position
       * @see https://tailwindcss.com/docs/list-style-position
       */
      "list-style-position": [{
        list: ["inside", "outside"]
      }],
      /**
       * List Style Type
       * @see https://tailwindcss.com/docs/list-style-type
       */
      "list-style-type": [{
        list: ["disc", "decimal", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Text Alignment
       * @see https://tailwindcss.com/docs/text-align
       */
      "text-alignment": [{
        text: ["left", "center", "right", "justify", "start", "end"]
      }],
      /**
       * Placeholder Color
       * @deprecated since Tailwind CSS v3.0.0
       * @see https://v3.tailwindcss.com/docs/placeholder-color
       */
      "placeholder-color": [{
        placeholder: scaleColor()
      }],
      /**
       * Text Color
       * @see https://tailwindcss.com/docs/text-color
       */
      "text-color": [{
        text: scaleColor()
      }],
      /**
       * Text Decoration
       * @see https://tailwindcss.com/docs/text-decoration
       */
      "text-decoration": ["underline", "overline", "line-through", "no-underline"],
      /**
       * Text Decoration Style
       * @see https://tailwindcss.com/docs/text-decoration-style
       */
      "text-decoration-style": [{
        decoration: [...scaleLineStyle(), "wavy"]
      }],
      /**
       * Text Decoration Thickness
       * @see https://tailwindcss.com/docs/text-decoration-thickness
       */
      "text-decoration-thickness": [{
        decoration: [isNumber, "from-font", "auto", isArbitraryVariableLength, isArbitraryVariablePosition, isArbitraryLength]
      }],
      /**
       * Text Decoration Color
       * @see https://tailwindcss.com/docs/text-decoration-color
       */
      "text-decoration-color": [{
        decoration: scaleColor()
      }],
      /**
       * Text Underline Offset
       * @see https://tailwindcss.com/docs/text-underline-offset
       */
      "underline-offset": [{
        "underline-offset": [isNumber, "auto", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Text Transform
       * @see https://tailwindcss.com/docs/text-transform
       */
      "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
      /**
       * Text Overflow
       * @see https://tailwindcss.com/docs/text-overflow
       */
      "text-overflow": ["text-ellipsis", "text-clip"],
      /**
       * Truncate
       * @see https://tailwindcss.com/docs/text-overflow
       */
      truncate: ["truncate"],
      /**
       * Text Wrap
       * @see https://tailwindcss.com/docs/text-wrap
       */
      "text-wrap": [{
        text: ["wrap", "nowrap", "balance", "pretty"]
      }],
      /**
       * Text Indent
       * @see https://tailwindcss.com/docs/text-indent
       */
      indent: [{
        indent: scaleUnambiguousSpacing()
      }],
      /**
       * Tab Size
       * @see https://tailwindcss.com/docs/tab-size
       */
      "tab-size": [{
        tab: [isInteger, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Vertical Alignment
       * @see https://tailwindcss.com/docs/vertical-align
       */
      "vertical-align": [{
        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Whitespace
       * @see https://tailwindcss.com/docs/whitespace
       */
      whitespace: [{
        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
      }],
      /**
       * Word Break
       * @see https://tailwindcss.com/docs/word-break
       */
      break: [{
        break: ["normal", "words", "all", "keep"]
      }],
      /**
       * Overflow Wrap
       * @see https://tailwindcss.com/docs/overflow-wrap
       */
      wrap: [{
        wrap: ["break-word", "anywhere", "normal"]
      }],
      /**
       * Hyphens
       * @see https://tailwindcss.com/docs/hyphens
       */
      hyphens: [{
        hyphens: ["none", "manual", "auto"]
      }],
      /**
       * Content
       * @see https://tailwindcss.com/docs/content
       */
      content: [{
        content: ["none", isArbitraryVariable, isArbitraryValue]
      }],
      // -------------------
      // --- Backgrounds ---
      // -------------------
      /**
       * Background Attachment
       * @see https://tailwindcss.com/docs/background-attachment
       */
      "bg-attachment": [{
        bg: ["fixed", "local", "scroll"]
      }],
      /**
       * Background Clip
       * @see https://tailwindcss.com/docs/background-clip
       */
      "bg-clip": [{
        "bg-clip": ["border", "padding", "content", "text"]
      }],
      /**
       * Background Origin
       * @see https://tailwindcss.com/docs/background-origin
       */
      "bg-origin": [{
        "bg-origin": ["border", "padding", "content"]
      }],
      /**
       * Background Position
       * @see https://tailwindcss.com/docs/background-position
       */
      "bg-position": [{
        bg: scaleBgPosition()
      }],
      /**
       * Background Repeat
       * @see https://tailwindcss.com/docs/background-repeat
       */
      "bg-repeat": [{
        bg: scaleBgRepeat()
      }],
      /**
       * Background Size
       * @see https://tailwindcss.com/docs/background-size
       */
      "bg-size": [{
        bg: scaleBgSize()
      }],
      /**
       * Background Image
       * @see https://tailwindcss.com/docs/background-image
       */
      "bg-image": [{
        bg: ["none", {
          linear: [{
            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
          }, isInteger, isArbitraryVariable, isArbitraryValue],
          radial: ["", isArbitraryVariable, isArbitraryValue],
          conic: ["", isInteger, isArbitraryVariable, isArbitraryValue]
        }, isArbitraryVariableImage, isArbitraryImage]
      }],
      /**
       * Background Color
       * @see https://tailwindcss.com/docs/background-color
       */
      "bg-color": [{
        bg: scaleColor()
      }],
      /**
       * Gradient Color Stops From Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from-pos": [{
        from: scaleGradientStopPosition()
      }],
      /**
       * Gradient Color Stops Via Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via-pos": [{
        via: scaleGradientStopPosition()
      }],
      /**
       * Gradient Color Stops To Position
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to-pos": [{
        to: scaleGradientStopPosition()
      }],
      /**
       * Gradient Color Stops From
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-from": [{
        from: scaleColor()
      }],
      /**
       * Gradient Color Stops Via
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-via": [{
        via: scaleColor()
      }],
      /**
       * Gradient Color Stops To
       * @see https://tailwindcss.com/docs/gradient-color-stops
       */
      "gradient-to": [{
        to: scaleColor()
      }],
      // ---------------
      // --- Borders ---
      // ---------------
      /**
       * Border Radius
       * @see https://tailwindcss.com/docs/border-radius
       */
      rounded: [{
        rounded: scaleRadius()
      }],
      /**
       * Border Radius Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-s": [{
        "rounded-s": scaleRadius()
      }],
      /**
       * Border Radius End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-e": [{
        "rounded-e": scaleRadius()
      }],
      /**
       * Border Radius Top
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-t": [{
        "rounded-t": scaleRadius()
      }],
      /**
       * Border Radius Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-r": [{
        "rounded-r": scaleRadius()
      }],
      /**
       * Border Radius Bottom
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-b": [{
        "rounded-b": scaleRadius()
      }],
      /**
       * Border Radius Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-l": [{
        "rounded-l": scaleRadius()
      }],
      /**
       * Border Radius Start Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ss": [{
        "rounded-ss": scaleRadius()
      }],
      /**
       * Border Radius Start End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-se": [{
        "rounded-se": scaleRadius()
      }],
      /**
       * Border Radius End End
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-ee": [{
        "rounded-ee": scaleRadius()
      }],
      /**
       * Border Radius End Start
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-es": [{
        "rounded-es": scaleRadius()
      }],
      /**
       * Border Radius Top Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tl": [{
        "rounded-tl": scaleRadius()
      }],
      /**
       * Border Radius Top Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-tr": [{
        "rounded-tr": scaleRadius()
      }],
      /**
       * Border Radius Bottom Right
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-br": [{
        "rounded-br": scaleRadius()
      }],
      /**
       * Border Radius Bottom Left
       * @see https://tailwindcss.com/docs/border-radius
       */
      "rounded-bl": [{
        "rounded-bl": scaleRadius()
      }],
      /**
       * Border Width
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w": [{
        border: scaleBorderWidth()
      }],
      /**
       * Border Width Inline
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-x": [{
        "border-x": scaleBorderWidth()
      }],
      /**
       * Border Width Block
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-y": [{
        "border-y": scaleBorderWidth()
      }],
      /**
       * Border Width Inline Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-s": [{
        "border-s": scaleBorderWidth()
      }],
      /**
       * Border Width Inline End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-e": [{
        "border-e": scaleBorderWidth()
      }],
      /**
       * Border Width Block Start
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-bs": [{
        "border-bs": scaleBorderWidth()
      }],
      /**
       * Border Width Block End
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-be": [{
        "border-be": scaleBorderWidth()
      }],
      /**
       * Border Width Top
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-t": [{
        "border-t": scaleBorderWidth()
      }],
      /**
       * Border Width Right
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-r": [{
        "border-r": scaleBorderWidth()
      }],
      /**
       * Border Width Bottom
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-b": [{
        "border-b": scaleBorderWidth()
      }],
      /**
       * Border Width Left
       * @see https://tailwindcss.com/docs/border-width
       */
      "border-w-l": [{
        "border-l": scaleBorderWidth()
      }],
      /**
       * Divide Width X
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x": [{
        "divide-x": scaleBorderWidth()
      }],
      /**
       * Divide Width X Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-x-reverse": ["divide-x-reverse"],
      /**
       * Divide Width Y
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y": [{
        "divide-y": scaleBorderWidth()
      }],
      /**
       * Divide Width Y Reverse
       * @see https://tailwindcss.com/docs/border-width#between-children
       */
      "divide-y-reverse": ["divide-y-reverse"],
      /**
       * Border Style
       * @see https://tailwindcss.com/docs/border-style
       */
      "border-style": [{
        border: [...scaleLineStyle(), "hidden", "none"]
      }],
      /**
       * Divide Style
       * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
       */
      "divide-style": [{
        divide: [...scaleLineStyle(), "hidden", "none"]
      }],
      /**
       * Border Color
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color": [{
        border: scaleColor()
      }],
      /**
       * Border Color Inline
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-x": [{
        "border-x": scaleColor()
      }],
      /**
       * Border Color Block
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-y": [{
        "border-y": scaleColor()
      }],
      /**
       * Border Color Inline Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-s": [{
        "border-s": scaleColor()
      }],
      /**
       * Border Color Inline End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-e": [{
        "border-e": scaleColor()
      }],
      /**
       * Border Color Block Start
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-bs": [{
        "border-bs": scaleColor()
      }],
      /**
       * Border Color Block End
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-be": [{
        "border-be": scaleColor()
      }],
      /**
       * Border Color Top
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-t": [{
        "border-t": scaleColor()
      }],
      /**
       * Border Color Right
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-r": [{
        "border-r": scaleColor()
      }],
      /**
       * Border Color Bottom
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-b": [{
        "border-b": scaleColor()
      }],
      /**
       * Border Color Left
       * @see https://tailwindcss.com/docs/border-color
       */
      "border-color-l": [{
        "border-l": scaleColor()
      }],
      /**
       * Divide Color
       * @see https://tailwindcss.com/docs/divide-color
       */
      "divide-color": [{
        divide: scaleColor()
      }],
      /**
       * Outline Style
       * @see https://tailwindcss.com/docs/outline-style
       */
      "outline-style": [{
        outline: [...scaleLineStyle(), "none", "hidden"]
      }],
      /**
       * Outline Offset
       * @see https://tailwindcss.com/docs/outline-offset
       */
      "outline-offset": [{
        "outline-offset": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Outline Width
       * @see https://tailwindcss.com/docs/outline-width
       */
      "outline-w": [{
        outline: ["", isNumber, isArbitraryVariableLength, isArbitraryLength]
      }],
      /**
       * Outline Color
       * @see https://tailwindcss.com/docs/outline-color
       */
      "outline-color": [{
        outline: scaleColor()
      }],
      // ---------------
      // --- Effects ---
      // ---------------
      /**
       * Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow
       */
      shadow: [{
        shadow: [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          // Deprecated since Tailwind CSS v4.0.0
          "inner",
          "none",
          themeShadow,
          isArbitraryVariableShadow,
          isArbitraryShadow
        ]
      }],
      /**
       * Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
       */
      "shadow-color": [{
        shadow: scaleColor()
      }],
      /**
       * Inset Box Shadow
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
       */
      "inset-shadow": [{
        "inset-shadow": ["none", themeInsetShadow, isArbitraryVariableShadow, isArbitraryShadow]
      }],
      /**
       * Inset Box Shadow Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
       */
      "inset-shadow-color": [{
        "inset-shadow": scaleColor()
      }],
      /**
       * Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
       */
      "ring-w": [{
        ring: scaleBorderWidth()
      }],
      /**
       * Ring Width Inset
       * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-w-inset": ["ring-inset"],
      /**
       * Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
       */
      "ring-color": [{
        ring: scaleColor()
      }],
      /**
       * Ring Offset Width
       * @see https://v3.tailwindcss.com/docs/ring-offset-width
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-w": [{
        "ring-offset": [isNumber, isArbitraryLength]
      }],
      /**
       * Ring Offset Color
       * @see https://v3.tailwindcss.com/docs/ring-offset-color
       * @deprecated since Tailwind CSS v4.0.0
       * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
       */
      "ring-offset-color": [{
        "ring-offset": scaleColor()
      }],
      /**
       * Inset Ring Width
       * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
       */
      "inset-ring-w": [{
        "inset-ring": scaleBorderWidth()
      }],
      /**
       * Inset Ring Color
       * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
       */
      "inset-ring-color": [{
        "inset-ring": scaleColor()
      }],
      /**
       * Text Shadow
       * @see https://tailwindcss.com/docs/text-shadow
       */
      "text-shadow": [{
        "text-shadow": ["none", themeTextShadow, isArbitraryVariableShadow, isArbitraryShadow]
      }],
      /**
       * Text Shadow Color
       * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
       */
      "text-shadow-color": [{
        "text-shadow": scaleColor()
      }],
      /**
       * Opacity
       * @see https://tailwindcss.com/docs/opacity
       */
      opacity: [{
        opacity: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Mix Blend Mode
       * @see https://tailwindcss.com/docs/mix-blend-mode
       */
      "mix-blend": [{
        "mix-blend": [...scaleBlendMode(), "plus-darker", "plus-lighter"]
      }],
      /**
       * Background Blend Mode
       * @see https://tailwindcss.com/docs/background-blend-mode
       */
      "bg-blend": [{
        "bg-blend": scaleBlendMode()
      }],
      /**
       * Mask Clip
       * @see https://tailwindcss.com/docs/mask-clip
       */
      "mask-clip": [{
        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
      }, "mask-no-clip"],
      /**
       * Mask Composite
       * @see https://tailwindcss.com/docs/mask-composite
       */
      "mask-composite": [{
        mask: ["add", "subtract", "intersect", "exclude"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image-linear-pos": [{
        "mask-linear": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      "mask-image-linear-from-pos": [{
        "mask-linear-from": scaleMaskImagePosition()
      }],
      "mask-image-linear-to-pos": [{
        "mask-linear-to": scaleMaskImagePosition()
      }],
      "mask-image-linear-from-color": [{
        "mask-linear-from": scaleColor()
      }],
      "mask-image-linear-to-color": [{
        "mask-linear-to": scaleColor()
      }],
      "mask-image-t-from-pos": [{
        "mask-t-from": scaleMaskImagePosition()
      }],
      "mask-image-t-to-pos": [{
        "mask-t-to": scaleMaskImagePosition()
      }],
      "mask-image-t-from-color": [{
        "mask-t-from": scaleColor()
      }],
      "mask-image-t-to-color": [{
        "mask-t-to": scaleColor()
      }],
      "mask-image-r-from-pos": [{
        "mask-r-from": scaleMaskImagePosition()
      }],
      "mask-image-r-to-pos": [{
        "mask-r-to": scaleMaskImagePosition()
      }],
      "mask-image-r-from-color": [{
        "mask-r-from": scaleColor()
      }],
      "mask-image-r-to-color": [{
        "mask-r-to": scaleColor()
      }],
      "mask-image-b-from-pos": [{
        "mask-b-from": scaleMaskImagePosition()
      }],
      "mask-image-b-to-pos": [{
        "mask-b-to": scaleMaskImagePosition()
      }],
      "mask-image-b-from-color": [{
        "mask-b-from": scaleColor()
      }],
      "mask-image-b-to-color": [{
        "mask-b-to": scaleColor()
      }],
      "mask-image-l-from-pos": [{
        "mask-l-from": scaleMaskImagePosition()
      }],
      "mask-image-l-to-pos": [{
        "mask-l-to": scaleMaskImagePosition()
      }],
      "mask-image-l-from-color": [{
        "mask-l-from": scaleColor()
      }],
      "mask-image-l-to-color": [{
        "mask-l-to": scaleColor()
      }],
      "mask-image-x-from-pos": [{
        "mask-x-from": scaleMaskImagePosition()
      }],
      "mask-image-x-to-pos": [{
        "mask-x-to": scaleMaskImagePosition()
      }],
      "mask-image-x-from-color": [{
        "mask-x-from": scaleColor()
      }],
      "mask-image-x-to-color": [{
        "mask-x-to": scaleColor()
      }],
      "mask-image-y-from-pos": [{
        "mask-y-from": scaleMaskImagePosition()
      }],
      "mask-image-y-to-pos": [{
        "mask-y-to": scaleMaskImagePosition()
      }],
      "mask-image-y-from-color": [{
        "mask-y-from": scaleColor()
      }],
      "mask-image-y-to-color": [{
        "mask-y-to": scaleColor()
      }],
      "mask-image-radial": [{
        "mask-radial": [isArbitraryVariable, isArbitraryValue]
      }],
      "mask-image-radial-from-pos": [{
        "mask-radial-from": scaleMaskImagePosition()
      }],
      "mask-image-radial-to-pos": [{
        "mask-radial-to": scaleMaskImagePosition()
      }],
      "mask-image-radial-from-color": [{
        "mask-radial-from": scaleColor()
      }],
      "mask-image-radial-to-color": [{
        "mask-radial-to": scaleColor()
      }],
      "mask-image-radial-shape": [{
        mask: ["circle", "ellipse"]
      }],
      "mask-image-radial-size": [{
        "mask-radial": [{
          closest: ["side", "corner"],
          farthest: ["side", "corner"]
        }]
      }],
      "mask-image-radial-pos": [{
        "mask-radial-at": scalePositionWithArbitrary()
      }],
      "mask-image-conic-pos": [{
        "mask-conic": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      "mask-image-conic-from-pos": [{
        "mask-conic-from": scaleMaskImagePosition()
      }],
      "mask-image-conic-to-pos": [{
        "mask-conic-to": scaleMaskImagePosition()
      }],
      "mask-image-conic-from-color": [{
        "mask-conic-from": scaleColor()
      }],
      "mask-image-conic-to-color": [{
        "mask-conic-to": scaleColor()
      }],
      /**
       * Mask Mode
       * @see https://tailwindcss.com/docs/mask-mode
       */
      "mask-mode": [{
        mask: ["alpha", "luminance", "match"]
      }],
      /**
       * Mask Origin
       * @see https://tailwindcss.com/docs/mask-origin
       */
      "mask-origin": [{
        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
      }],
      /**
       * Mask Position
       * @see https://tailwindcss.com/docs/mask-position
       */
      "mask-position": [{
        mask: scaleBgPosition()
      }],
      /**
       * Mask Repeat
       * @see https://tailwindcss.com/docs/mask-repeat
       */
      "mask-repeat": [{
        mask: scaleBgRepeat()
      }],
      /**
       * Mask Size
       * @see https://tailwindcss.com/docs/mask-size
       */
      "mask-size": [{
        mask: scaleBgSize()
      }],
      /**
       * Mask Type
       * @see https://tailwindcss.com/docs/mask-type
       */
      "mask-type": [{
        "mask-type": ["alpha", "luminance"]
      }],
      /**
       * Mask Image
       * @see https://tailwindcss.com/docs/mask-image
       */
      "mask-image": [{
        mask: ["none", isArbitraryVariable, isArbitraryValue]
      }],
      // ---------------
      // --- Filters ---
      // ---------------
      /**
       * Filter
       * @see https://tailwindcss.com/docs/filter
       */
      filter: [{
        filter: [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          isArbitraryVariable,
          isArbitraryValue
        ]
      }],
      /**
       * Blur
       * @see https://tailwindcss.com/docs/blur
       */
      blur: [{
        blur: scaleBlur()
      }],
      /**
       * Brightness
       * @see https://tailwindcss.com/docs/brightness
       */
      brightness: [{
        brightness: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Contrast
       * @see https://tailwindcss.com/docs/contrast
       */
      contrast: [{
        contrast: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Drop Shadow
       * @see https://tailwindcss.com/docs/drop-shadow
       */
      "drop-shadow": [{
        "drop-shadow": [
          // Deprecated since Tailwind CSS v4.0.0
          "",
          "none",
          themeDropShadow,
          isArbitraryVariableShadow,
          isArbitraryShadow
        ]
      }],
      /**
       * Drop Shadow Color
       * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
       */
      "drop-shadow-color": [{
        "drop-shadow": scaleColor()
      }],
      /**
       * Grayscale
       * @see https://tailwindcss.com/docs/grayscale
       */
      grayscale: [{
        grayscale: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Hue Rotate
       * @see https://tailwindcss.com/docs/hue-rotate
       */
      "hue-rotate": [{
        "hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Invert
       * @see https://tailwindcss.com/docs/invert
       */
      invert: [{
        invert: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Saturate
       * @see https://tailwindcss.com/docs/saturate
       */
      saturate: [{
        saturate: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Sepia
       * @see https://tailwindcss.com/docs/sepia
       */
      sepia: [{
        sepia: ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Filter
       * @see https://tailwindcss.com/docs/backdrop-filter
       */
      "backdrop-filter": [{
        "backdrop-filter": [
          // Deprecated since Tailwind CSS v3.0.0
          "",
          "none",
          isArbitraryVariable,
          isArbitraryValue
        ]
      }],
      /**
       * Backdrop Blur
       * @see https://tailwindcss.com/docs/backdrop-blur
       */
      "backdrop-blur": [{
        "backdrop-blur": scaleBlur()
      }],
      /**
       * Backdrop Brightness
       * @see https://tailwindcss.com/docs/backdrop-brightness
       */
      "backdrop-brightness": [{
        "backdrop-brightness": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Contrast
       * @see https://tailwindcss.com/docs/backdrop-contrast
       */
      "backdrop-contrast": [{
        "backdrop-contrast": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Grayscale
       * @see https://tailwindcss.com/docs/backdrop-grayscale
       */
      "backdrop-grayscale": [{
        "backdrop-grayscale": ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Hue Rotate
       * @see https://tailwindcss.com/docs/backdrop-hue-rotate
       */
      "backdrop-hue-rotate": [{
        "backdrop-hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Invert
       * @see https://tailwindcss.com/docs/backdrop-invert
       */
      "backdrop-invert": [{
        "backdrop-invert": ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Opacity
       * @see https://tailwindcss.com/docs/backdrop-opacity
       */
      "backdrop-opacity": [{
        "backdrop-opacity": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Saturate
       * @see https://tailwindcss.com/docs/backdrop-saturate
       */
      "backdrop-saturate": [{
        "backdrop-saturate": [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Backdrop Sepia
       * @see https://tailwindcss.com/docs/backdrop-sepia
       */
      "backdrop-sepia": [{
        "backdrop-sepia": ["", isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      // --------------
      // --- Tables ---
      // --------------
      /**
       * Border Collapse
       * @see https://tailwindcss.com/docs/border-collapse
       */
      "border-collapse": [{
        border: ["collapse", "separate"]
      }],
      /**
       * Border Spacing
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing": [{
        "border-spacing": scaleUnambiguousSpacing()
      }],
      /**
       * Border Spacing X
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-x": [{
        "border-spacing-x": scaleUnambiguousSpacing()
      }],
      /**
       * Border Spacing Y
       * @see https://tailwindcss.com/docs/border-spacing
       */
      "border-spacing-y": [{
        "border-spacing-y": scaleUnambiguousSpacing()
      }],
      /**
       * Table Layout
       * @see https://tailwindcss.com/docs/table-layout
       */
      "table-layout": [{
        table: ["auto", "fixed"]
      }],
      /**
       * Caption Side
       * @see https://tailwindcss.com/docs/caption-side
       */
      caption: [{
        caption: ["top", "bottom"]
      }],
      // ---------------------------------
      // --- Transitions and Animation ---
      // ---------------------------------
      /**
       * Transition Property
       * @see https://tailwindcss.com/docs/transition-property
       */
      transition: [{
        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Transition Behavior
       * @see https://tailwindcss.com/docs/transition-behavior
       */
      "transition-behavior": [{
        transition: ["normal", "discrete"]
      }],
      /**
       * Transition Duration
       * @see https://tailwindcss.com/docs/transition-duration
       */
      duration: [{
        duration: [isNumber, "initial", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Transition Timing Function
       * @see https://tailwindcss.com/docs/transition-timing-function
       */
      ease: [{
        ease: ["linear", "initial", themeEase, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Transition Delay
       * @see https://tailwindcss.com/docs/transition-delay
       */
      delay: [{
        delay: [isNumber, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Animation
       * @see https://tailwindcss.com/docs/animation
       */
      animate: [{
        animate: ["none", themeAnimate, isArbitraryVariable, isArbitraryValue]
      }],
      // ------------------
      // --- Transforms ---
      // ------------------
      /**
       * Backface Visibility
       * @see https://tailwindcss.com/docs/backface-visibility
       */
      backface: [{
        backface: ["hidden", "visible"]
      }],
      /**
       * Perspective
       * @see https://tailwindcss.com/docs/perspective
       */
      perspective: [{
        perspective: [themePerspective, isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Perspective Origin
       * @see https://tailwindcss.com/docs/perspective-origin
       */
      "perspective-origin": [{
        "perspective-origin": scalePositionWithArbitrary()
      }],
      /**
       * Rotate
       * @see https://tailwindcss.com/docs/rotate
       */
      rotate: [{
        rotate: scaleRotate()
      }],
      /**
       * Rotate X
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-x": [{
        "rotate-x": scaleRotate()
      }],
      /**
       * Rotate Y
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-y": [{
        "rotate-y": scaleRotate()
      }],
      /**
       * Rotate Z
       * @see https://tailwindcss.com/docs/rotate
       */
      "rotate-z": [{
        "rotate-z": scaleRotate()
      }],
      /**
       * Scale
       * @see https://tailwindcss.com/docs/scale
       */
      scale: [{
        scale: scaleScale()
      }],
      /**
       * Scale X
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-x": [{
        "scale-x": scaleScale()
      }],
      /**
       * Scale Y
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-y": [{
        "scale-y": scaleScale()
      }],
      /**
       * Scale Z
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-z": [{
        "scale-z": scaleScale()
      }],
      /**
       * Scale 3D
       * @see https://tailwindcss.com/docs/scale
       */
      "scale-3d": ["scale-3d"],
      /**
       * Skew
       * @see https://tailwindcss.com/docs/skew
       */
      skew: [{
        skew: scaleSkew()
      }],
      /**
       * Skew X
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-x": [{
        "skew-x": scaleSkew()
      }],
      /**
       * Skew Y
       * @see https://tailwindcss.com/docs/skew
       */
      "skew-y": [{
        "skew-y": scaleSkew()
      }],
      /**
       * Transform
       * @see https://tailwindcss.com/docs/transform
       */
      transform: [{
        transform: [isArbitraryVariable, isArbitraryValue, "", "none", "gpu", "cpu"]
      }],
      /**
       * Transform Origin
       * @see https://tailwindcss.com/docs/transform-origin
       */
      "transform-origin": [{
        origin: scalePositionWithArbitrary()
      }],
      /**
       * Transform Style
       * @see https://tailwindcss.com/docs/transform-style
       */
      "transform-style": [{
        transform: ["3d", "flat"]
      }],
      /**
       * Transform Box
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "transform-box": [{
        transform: ["content", "border", "fill", "stroke", "view"]
      }],
      /**
       * Translate
       * @see https://tailwindcss.com/docs/translate
       */
      translate: [{
        translate: scaleTranslate()
      }],
      /**
       * Translate X
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-x": [{
        "translate-x": scaleTranslate()
      }],
      /**
       * Translate Y
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-y": [{
        "translate-y": scaleTranslate()
      }],
      /**
       * Translate Z
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-z": [{
        "translate-z": scaleTranslate()
      }],
      /**
       * Translate None
       * @see https://tailwindcss.com/docs/translate
       */
      "translate-none": ["translate-none"],
      /**
       * Translate 3D
       * @see https://github.com/tailwindlabs/tailwindcss/pull/13248
       */
      "translate-3d": ["translate-3d"],
      /**
       * Zoom
       * @see https://tailwindcss.com/docs/zoom
       */
      zoom: [{
        zoom: [isInteger, isArbitraryVariable, isArbitraryValue]
      }],
      // ---------------------
      // --- Interactivity ---
      // ---------------------
      /**
       * Accent Color
       * @see https://tailwindcss.com/docs/accent-color
       */
      accent: [{
        accent: scaleColor()
      }],
      /**
       * Appearance
       * @see https://tailwindcss.com/docs/appearance
       */
      appearance: [{
        appearance: ["none", "auto"]
      }],
      /**
       * Caret Color
       * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
       */
      "caret-color": [{
        caret: scaleColor()
      }],
      /**
       * Color Scheme
       * @see https://tailwindcss.com/docs/color-scheme
       */
      "color-scheme": [{
        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
      }],
      /**
       * Cursor
       * @see https://tailwindcss.com/docs/cursor
       */
      cursor: [{
        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", isArbitraryVariable, isArbitraryValue]
      }],
      /**
       * Field Sizing
       * @see https://tailwindcss.com/docs/field-sizing
       */
      "field-sizing": [{
        "field-sizing": ["fixed", "content"]
      }],
      /**
       * Pointer Events
       * @see https://tailwindcss.com/docs/pointer-events
       */
      "pointer-events": [{
        "pointer-events": ["auto", "none"]
      }],
      /**
       * Resize
       * @see https://tailwindcss.com/docs/resize
       */
      resize: [{
        resize: ["none", "", "y", "x"]
      }],
      /**
       * Scroll Behavior
       * @see https://tailwindcss.com/docs/scroll-behavior
       */
      "scroll-behavior": [{
        scroll: ["auto", "smooth"]
      }],
      /**
       * Scrollbar Thumb Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-thumb-color": [{
        "scrollbar-thumb": scaleColor()
      }],
      /**
       * Scrollbar Track Color
       * @see https://tailwindcss.com/docs/scrollbar-color
       */
      "scrollbar-track-color": [{
        "scrollbar-track": scaleColor()
      }],
      /**
       * Scrollbar Gutter
       * @see https://tailwindcss.com/docs/scrollbar-gutter
       */
      "scrollbar-gutter": [{
        "scrollbar-gutter": ["auto", "stable", "both"]
      }],
      /**
       * Scrollbar Width
       * @see https://tailwindcss.com/docs/scrollbar-width
       */
      "scrollbar-w": [{
        scrollbar: ["auto", "thin", "none"]
      }],
      /**
       * Scroll Margin
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-m": [{
        "scroll-m": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Inline
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mx": [{
        "scroll-mx": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Block
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-my": [{
        "scroll-my": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Inline Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ms": [{
        "scroll-ms": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Inline End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-me": [{
        "scroll-me": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Block Start
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbs": [{
        "scroll-mbs": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Block End
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mbe": [{
        "scroll-mbe": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Top
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mt": [{
        "scroll-mt": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Right
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mr": [{
        "scroll-mr": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Bottom
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-mb": [{
        "scroll-mb": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Margin Left
       * @see https://tailwindcss.com/docs/scroll-margin
       */
      "scroll-ml": [{
        "scroll-ml": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-p": [{
        "scroll-p": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Inline
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-px": [{
        "scroll-px": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Block
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-py": [{
        "scroll-py": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Inline Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-ps": [{
        "scroll-ps": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Inline End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pe": [{
        "scroll-pe": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Block Start
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbs": [{
        "scroll-pbs": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Block End
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pbe": [{
        "scroll-pbe": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Top
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pt": [{
        "scroll-pt": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Right
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pr": [{
        "scroll-pr": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Bottom
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pb": [{
        "scroll-pb": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Padding Left
       * @see https://tailwindcss.com/docs/scroll-padding
       */
      "scroll-pl": [{
        "scroll-pl": scaleUnambiguousSpacing()
      }],
      /**
       * Scroll Snap Align
       * @see https://tailwindcss.com/docs/scroll-snap-align
       */
      "snap-align": [{
        snap: ["start", "end", "center", "align-none"]
      }],
      /**
       * Scroll Snap Stop
       * @see https://tailwindcss.com/docs/scroll-snap-stop
       */
      "snap-stop": [{
        snap: ["normal", "always"]
      }],
      /**
       * Scroll Snap Type
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-type": [{
        snap: ["none", "x", "y", "both"]
      }],
      /**
       * Scroll Snap Type Strictness
       * @see https://tailwindcss.com/docs/scroll-snap-type
       */
      "snap-strictness": [{
        snap: ["mandatory", "proximity"]
      }],
      /**
       * Touch Action
       * @see https://tailwindcss.com/docs/touch-action
       */
      touch: [{
        touch: ["auto", "none", "manipulation"]
      }],
      /**
       * Touch Action X
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-x": [{
        "touch-pan": ["x", "left", "right"]
      }],
      /**
       * Touch Action Y
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-y": [{
        "touch-pan": ["y", "up", "down"]
      }],
      /**
       * Touch Action Pinch Zoom
       * @see https://tailwindcss.com/docs/touch-action
       */
      "touch-pz": ["touch-pinch-zoom"],
      /**
       * User Select
       * @see https://tailwindcss.com/docs/user-select
       */
      select: [{
        select: ["none", "text", "all", "auto"]
      }],
      /**
       * Will Change
       * @see https://tailwindcss.com/docs/will-change
       */
      "will-change": [{
        "will-change": ["auto", "scroll", "contents", "transform", isArbitraryVariable, isArbitraryValue]
      }],
      // -----------
      // --- SVG ---
      // -----------
      /**
       * Fill
       * @see https://tailwindcss.com/docs/fill
       */
      fill: [{
        fill: ["none", ...scaleColor()]
      }],
      /**
       * Stroke Width
       * @see https://tailwindcss.com/docs/stroke-width
       */
      "stroke-w": [{
        stroke: [isNumber, isArbitraryVariableLength, isArbitraryLength, isArbitraryNumber]
      }],
      /**
       * Stroke
       * @see https://tailwindcss.com/docs/stroke
       */
      stroke: [{
        stroke: ["none", ...scaleColor()]
      }],
      // ---------------------
      // --- Accessibility ---
      // ---------------------
      /**
       * Forced Color Adjust
       * @see https://tailwindcss.com/docs/forced-color-adjust
       */
      "forced-color-adjust": [{
        "forced-color-adjust": ["auto", "none"]
      }]
    },
    conflictingClassGroups: {
      "container-named": ["container-type"],
      overflow: ["overflow-x", "overflow-y"],
      overscroll: ["overscroll-x", "overscroll-y"],
      inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
      "inset-x": ["start", "end", "right", "left"],
      "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
      flex: ["basis", "grow", "shrink"],
      gap: ["gap-x", "gap-y"],
      "place-content": ["align-content", "justify-content"],
      "place-items": ["align-items", "justify-items"],
      "place-self": ["align-self", "justify-self"],
      p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
      px: ["ps", "pe", "pr", "pl"],
      py: ["pbs", "pbe", "pt", "pb"],
      m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
      mx: ["ms", "me", "mr", "ml"],
      my: ["mbs", "mbe", "mt", "mb"],
      size: ["w", "h"],
      // Kept for compatibility although Tailwind CSS v4 doesn't need it: font sizes without a line-height modifier don't override an earlier `leading-*` class (see `conflictingClassGroupModifiers` below). Removing it in v3.7.1 changed merge results that projects relied on, so it was restored and stays until the next major version. Overriding it with an empty array opts into the Tailwind CSS v4 behavior, see the configuration docs.
      "font-size": ["leading"],
      "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
      "fvn-ordinal": ["fvn-normal"],
      "fvn-slashed-zero": ["fvn-normal"],
      "fvn-figure": ["fvn-normal"],
      "fvn-spacing": ["fvn-normal"],
      "fvn-fraction": ["fvn-normal"],
      "line-clamp": ["display", "overflow"],
      // Tailwind emits `truncate` before the `overflow`, `text-overflow` and `whitespace` utilities, so keeping an earlier `overflow-x-auto` or `whitespace-normal` undoes part of it. A later one is meant to override just its own property.
      truncate: ["text-overflow", "overflow", "overflow-x", "overflow-y", "whitespace"],
      // Tailwind emits these utilities after `sr-only`, so keeping an earlier `relative` or `p-4` undoes the hide. Removing them is safe because `not-sr-only` resets the same properties when the element is revealed.
      // Border width and min/max sizes stay independent because `not-sr-only` doesn't reset them, so they still apply once the element is revealed. While hidden they don't undo the hide: the element is absolutely positioned and clipped away.
      // `not-sr-only` only conflicts with `sr-only`: Tailwind emits these utilities after it too, so an earlier `relative` or `p-4` is meant to apply once the element is visible.
      sr: ["not-sr", "position", "size", "w", "h", "p", "px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl", "m", "mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml", "overflow", "overflow-x", "overflow-y", "whitespace"],
      "not-sr": ["sr"],
      rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
      "rounded-s": ["rounded-ss", "rounded-es"],
      "rounded-e": ["rounded-se", "rounded-ee"],
      "rounded-t": ["rounded-tl", "rounded-tr"],
      "rounded-r": ["rounded-tr", "rounded-br"],
      "rounded-b": ["rounded-br", "rounded-bl"],
      "rounded-l": ["rounded-tl", "rounded-bl"],
      "border-spacing": ["border-spacing-x", "border-spacing-y"],
      "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
      "border-w-x": ["border-w-s", "border-w-e", "border-w-r", "border-w-l"],
      "border-w-y": ["border-w-bs", "border-w-be", "border-w-t", "border-w-b"],
      "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
      "border-color-x": ["border-color-s", "border-color-e", "border-color-r", "border-color-l"],
      "border-color-y": ["border-color-bs", "border-color-be", "border-color-t", "border-color-b"],
      "mask-image-x-from-pos": ["mask-image-r-from-pos", "mask-image-l-from-pos"],
      "mask-image-x-to-pos": ["mask-image-r-to-pos", "mask-image-l-to-pos"],
      "mask-image-x-from-color": ["mask-image-r-from-color", "mask-image-l-from-color"],
      "mask-image-x-to-color": ["mask-image-r-to-color", "mask-image-l-to-color"],
      "mask-image-y-from-pos": ["mask-image-t-from-pos", "mask-image-b-from-pos"],
      "mask-image-y-to-pos": ["mask-image-t-to-pos", "mask-image-b-to-pos"],
      "mask-image-y-from-color": ["mask-image-t-from-color", "mask-image-b-from-color"],
      "mask-image-y-to-color": ["mask-image-t-to-color", "mask-image-b-to-color"],
      translate: ["translate-x", "translate-y", "translate-none"],
      "translate-none": ["translate", "translate-x", "translate-y", "translate-z", "translate-3d"],
      "translate-x": ["translate-none"],
      "translate-y": ["translate-none"],
      "translate-z": ["translate-none"],
      // `translate-3d` only switches the `translate` property to all three axis variables, so it composes with the axis utilities like `scale-3d` does with the scale ones. Only `translate-none` sets the property to something else.
      "translate-3d": ["translate-none"],
      "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
      "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
      "scroll-my": ["scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mb"],
      "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
      "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
      "scroll-py": ["scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pb"],
      contain: ["contain-size", "contain-layout", "contain-paint", "contain-style"],
      "contain-size": ["contain"],
      "contain-layout": ["contain"],
      "contain-paint": ["contain"],
      "contain-style": ["contain"],
      touch: ["touch-x", "touch-y", "touch-pz"],
      "touch-x": ["touch"],
      "touch-y": ["touch"],
      "touch-pz": ["touch"]
    },
    conflictingClassGroupModifiers: {
      // Only a font size with a line-height modifier like `text-lg/7` sets `line-height` directly. Without a modifier, font sizes don't conflict with `leading-*` in Tailwind CSS v4: arbitrary ones only set `font-size`, and the theme ones set `line-height: var(--tw-leading, …)`, so an earlier `leading-*` keeps applying. This entry is what's left when the `font-size` conflict in `conflictingClassGroups` is removed.
      "font-size": ["leading"]
    },
    postfixLookupClassGroups: ["container-type"],
    orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
  };
};
const twMerge = /* @__PURE__ */ createTailwindMerge(getDefaultConfig);
function cn(...inputs) {
  return twMerge(clsx$1(inputs));
}
function money(n) {
  const v = Number(n) || 0;
  return "￥" + v.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
var rest_excludes$3 = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "padded",
  "title",
  "desc",
  "children",
  "headerAction"
]);
var root$4 = /* @__PURE__ */ from_html(`<div class="text-[13.5px] font-semibold text-foreground"> </div>`);
var root_1$2 = /* @__PURE__ */ from_html(`<div class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground"> </div>`);
var root_2$1 = /* @__PURE__ */ from_html(`<div class="flex items-start gap-3 border-b border-border px-[18px] py-3.5"><div class="min-w-0 flex-1"><!> <!></div> <!></div> <div class="p-[18px]"><!></div>`, 1);
var root_3$1 = /* @__PURE__ */ from_html(`<div><!></div>`);
function Card($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), padded = prop($$props, "padded", 3, true), title = prop($$props, "title", 3, ""), desc = prop($$props, "desc", 3, ""), rest = /* @__PURE__ */ rest_props($$props, rest_excludes$3);
  var div = root_3$1();
  attribute_effect(div, ($0) => ({ class: $0, ...rest }), [
    () => cn("rounded-lg border border-white/70 bg-white/62 backdrop-blur-xl shadow-[0_12px_34px_-20px_rgba(15,23,42,.3),0_1px_2px_rgba(16,24,40,.04)]", padded() && !title() && !desc() && "p-[18px]", className())
  ]);
  var node = child(div);
  {
    var consequent_2 = ($$anchor2) => {
      var fragment = root_2$1();
      var div_1 = first_child(fragment);
      var div_2 = child(div_1);
      var node_1 = child(div_2);
      {
        var consequent = ($$anchor3) => {
          var div_3 = root$4();
          var text2 = only_child(div_3, true);
          template_effect(() => set_text(text2, title()));
          append($$anchor3, div_3);
        };
        if_block(node_1, ($$render) => {
          if (title()) $$render(consequent);
        });
      }
      var node_2 = sibling(node_1, 2);
      {
        var consequent_1 = ($$anchor3) => {
          var div_4 = root_1$2();
          var text_1 = only_child(div_4, true);
          template_effect(() => set_text(text_1, desc()));
          append($$anchor3, div_4);
        };
        if_block(node_2, ($$render) => {
          if (desc()) $$render(consequent_1);
        });
      }
      reset(div_2);
      var node_3 = sibling(div_2, 2);
      snippet(node_3, () => $$props.headerAction ?? noop);
      reset(div_1);
      var div_5 = sibling(div_1, 2);
      var node_4 = child(div_5);
      snippet(node_4, () => $$props.children ?? noop);
      reset(div_5);
      append($$anchor2, fragment);
    };
    var alternate = ($$anchor2) => {
      var fragment_1 = comment();
      var node_5 = first_child(fragment_1);
      snippet(node_5, () => $$props.children ?? noop);
      append($$anchor2, fragment_1);
    };
    if_block(node, ($$render) => {
      if (title() || desc() || $$props.headerAction) $$render(consequent_2);
      else $$render(alternate, -1);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
var rest_excludes$2 = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "value",
  "type",
  "placeholder",
  "disabled"
]);
var root$3 = /* @__PURE__ */ from_html(`<input/>`);
function Input($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), value = prop($$props, "value", 15, ""), type = prop($$props, "type", 3, "text"), placeholder = prop($$props, "placeholder", 3, ""), disabled = prop($$props, "disabled", 3, false), rest = /* @__PURE__ */ rest_props($$props, rest_excludes$2);
  var input = root$3();
  attribute_effect(
    input,
    ($0) => ({
      type: type(),
      placeholder: placeholder(),
      disabled: disabled(),
      class: $0,
      ...rest
    }),
    [
      () => cn("h-9 w-full rounded-[7px] border border-input bg-card px-3 text-[13px] text-foreground", "placeholder:text-muted-foreground/70", "transition-[border-color,box-shadow] duration-150", "focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/15", "disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-70", className())
    ],
    void 0,
    void 0,
    void 0,
    true
  );
  bind_value(input, value);
  append($$anchor, input);
  pop();
}
var rest_excludes$1 = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "for",
  "children"
]);
var root$2 = /* @__PURE__ */ from_html(`<label><!></label>`);
function Label($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), htmlFor = prop($$props, "for", 3, ""), rest = /* @__PURE__ */ rest_props($$props, rest_excludes$1);
  var label = root$2();
  attribute_effect(label, ($0) => ({ for: htmlFor(), class: $0, ...rest }), [
    () => cn("text-[12.5px] font-medium text-foreground/80", className())
  ]);
  var node = child(label);
  snippet(node, () => $$props.children ?? noop);
  reset(label);
  append($$anchor, label);
  pop();
}
const base = "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-[13px] font-medium transition-[color,background-color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 select-none";
const buttonVariants = {
  default: "bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(16,24,40,.08)] hover:bg-primary/92",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/70",
  outline: "border border-border bg-card text-foreground shadow-[0_1px_2px_rgba(16,24,40,.04)] hover:bg-muted",
  ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  link: "text-primary underline-offset-4 hover:underline"
};
const buttonSizes = {
  default: "h-9 px-3.5",
  sm: "h-8 rounded-[7px] px-2.5 text-[12.5px]",
  xs: "h-7 rounded-[6px] px-2 text-[12px]",
  lg: "h-10 rounded-[10px] px-5 text-[13.5px]",
  icon: "h-9 w-9",
  "icon-sm": "h-7 w-7 rounded-[6px]"
};
function buttonClass(variant, size, extra = "") {
  return [
    base,
    buttonVariants[variant || "default"],
    buttonSizes[size || "default"],
    extra
  ].filter(Boolean).join(" ");
}
var rest_excludes = /* @__PURE__ */ new Set([
  "$$slots",
  "$$events",
  "$$legacy",
  "class",
  "variant",
  "size",
  "href",
  "type",
  "disabled",
  "children",
  "onclick"
]);
var root$1 = /* @__PURE__ */ from_html(`<a><!></a>`);
var root_1$1 = /* @__PURE__ */ from_html(`<button><!></button>`);
function Button($$anchor, $$props) {
  push($$props, true);
  let className = prop($$props, "class", 3, ""), variant = prop($$props, "variant", 3, "default"), size = prop($$props, "size", 3, "default"), href = prop($$props, "href", 3, ""), type = prop($$props, "type", 3, "button"), disabled = prop($$props, "disabled", 3, false), rest = /* @__PURE__ */ rest_props($$props, rest_excludes);
  const cls = /* @__PURE__ */ user_derived(() => buttonClass(variant(), size(), className()));
  var fragment = comment();
  var node = first_child(fragment);
  {
    var consequent = ($$anchor2) => {
      var a = root$1();
      attribute_effect(a, () => ({ href: href(), class: get(cls), ...rest }));
      var node_1 = child(a);
      snippet(node_1, () => $$props.children ?? noop);
      reset(a);
      append($$anchor2, a);
    };
    var alternate = ($$anchor2) => {
      var button = root_1$1();
      attribute_effect(button, () => ({
        type: type(),
        disabled: disabled(),
        class: get(cls),
        onclick: $$props.onclick,
        ...rest
      }));
      var node_2 = child(button);
      snippet(node_2, () => $$props.children ?? noop);
      reset(button);
      append($$anchor2, button);
    };
    if_block(node, ($$render) => {
      if (href()) $$render(consequent);
      else $$render(alternate, -1);
    });
  }
  append($$anchor, fragment);
  pop();
}
var root = /* @__PURE__ */ from_html(`<div class="login-logo has-img"><img alt=""/></div>`);
var root_1 = /* @__PURE__ */ from_html(`<div class="login-logo"> </div>`);
var root_2 = /* @__PURE__ */ from_html(`<div class="login-err" role="alert"> </div>`);
var root_3 = /* @__PURE__ */ from_html(`<div class="login-note" style="margin-top:0;margin-bottom:12px;text-align:left"> </div>`);
var root_4 = /* @__PURE__ */ from_html(`<div class="field"><!> <!></div>`);
var root_5 = /* @__PURE__ */ from_html(`<div class="field"><!> <!></div> <div class="field"><!> <!></div>`, 1);
var root_6 = /* @__PURE__ */ from_html(`<div class="login-note">用「用户名 + 密码」登录；密码忘了找管理员在用户管理里重置。<br/> 原来免密登录的账号还没设过密码，输入用户名后会提示先设一个新密码，设好即可登录。<br/> 每个人只能看到自己的工作台和单据；新注册账号默认业务员。</div>`);
var root_7 = /* @__PURE__ */ from_html(`<div class="login-note">登录不需要密码，凭用户名识别身份。用户名支持中文、字母、数字、下划线、点或短横。<br/> 每个人只能看到自己的工作台和单据；注册后默认为业务员，没有系统设置和用户管理；仓库账号只进入仓库打单。</div>`);
var root_8 = /* @__PURE__ */ from_html(`<div class="login-brand"><!> <div><h1> </h1></div></div> <div class="sub"> </div> <!> <!> <form novalidate=""><div class="field"><!> <!></div> <!> <!> <!> <!> <div class="flex gap-2.5 mt-2.5"><!> <!></div></form> <!>`, 1);
var root_9 = /* @__PURE__ */ from_html(`<div class="login-wrap"><!></div>`);
function Login($$anchor, $$props) {
  push($$props, true);
  let mode = prop($$props, "mode", 3, "login"), msg = prop($$props, "msg", 3, ""), confirm = prop($$props, "confirm", 3, null);
  const brand = /* @__PURE__ */ user_derived(() => $$props.ctx.state && $$props.ctx.state.brand || {});
  const sysName = /* @__PURE__ */ user_derived(() => get(brand).sys_name || "CRM系统");
  const sysSub = /* @__PURE__ */ user_derived(() => get(brand).sys_sub || "报价单 · 销售合同 · 送货单 一体化管理");
  const needPwd = /* @__PURE__ */ user_derived(() => get(brand).auth_mode === "password");
  const logoMark = /* @__PURE__ */ user_derived(() => get(brand).sys_mark || String(get(sysName)).slice(0, 2));
  let modeSel = /* @__PURE__ */ state(proxy(untrack(() => mode() === "register" ? "register" : "login")));
  let ticket = /* @__PURE__ */ state(proxy(untrack(() => confirm() && confirm().ticket ? String(confirm().ticket) : "")));
  let setPwdTicket = /* @__PURE__ */ state("");
  let errMsg = /* @__PURE__ */ state(proxy(untrack(() => msg() || "")));
  let infoMsg = /* @__PURE__ */ state("");
  let username = /* @__PURE__ */ state("");
  let password = /* @__PURE__ */ state("");
  let pwd2 = /* @__PURE__ */ state("");
  let displayName = /* @__PURE__ */ state("");
  let phone = /* @__PURE__ */ state("");
  let busy = /* @__PURE__ */ state(false);
  const isConfirm = /* @__PURE__ */ user_derived(() => !!get(ticket));
  const isSetPwd = /* @__PURE__ */ user_derived(() => !!get(setPwdTicket));
  const reg = /* @__PURE__ */ user_derived(() => get(modeSel) === "register" && !get(isConfirm) && !get(isSetPwd));
  function backToLogin() {
    set(setPwdTicket, "");
    set(password, "");
    set(pwd2, "");
    set(errMsg, "");
    set(infoMsg, "");
  }
  async function submit(e) {
    e.preventDefault();
    if (get(busy)) return;
    if (get(isSetPwd)) {
      if (get(password).length < 4) {
        set(errMsg, "密码至少 4 位");
        return;
      }
      if (get(password).length > 64) {
        set(errMsg, "密码不要超过 64 位");
        return;
      }
      if (get(password) !== get(pwd2)) {
        set(errMsg, "两次输入的密码不一致");
        return;
      }
      set(busy, true);
      set(errMsg, "");
      try {
        const r2 = await $$props.ctx.api("/auth/login/set-password", {
          method: "POST",
          body: { ticket: get(setPwdTicket), password: get(password) }
        });
        await $$props.ctx.enterSystem(r2, false);
      } catch (err) {
        set(errMsg, String(err && err.message || err || "设置密码失败"), true);
      } finally {
        set(busy, false);
      }
      return;
    }
    const uname = get(username).trim();
    if (!uname) {
      set(errMsg, "请填写用户名");
      return;
    }
    set(busy, true);
    set(errMsg, "");
    try {
      if (get(isConfirm)) {
        const r3 = await $$props.ctx.api("/auth/login/confirm", {
          method: "POST",
          body: { ticket: get(ticket), username: uname }
        });
        if (r3 && r3.needConfirm) {
          set(ticket, String(r3.ticket || get(ticket)), true);
          set(errMsg, "该用户不存在");
          set(username, "");
          return;
        }
        await $$props.ctx.enterSystem(r3, false);
        return;
      }
      const body = { username: uname };
      if (get(needPwd)) body.password = get(password);
      if (get(reg)) {
        body.name = get(displayName);
        body.phone = get(phone);
      }
      const r2 = await $$props.ctx.api(get(reg) ? "/auth/register" : "/auth/login", { method: "POST", body });
      if (r2 && r2.needConfirm) {
        set(ticket, String(r2.ticket || ""), true);
        set(modeSel, "login");
        set(errMsg, "该用户不存在");
        set(username, "");
        return;
      }
      if (r2 && r2.needSetPassword) {
        set(setPwdTicket, String(r2.ticket || ""), true);
        set(modeSel, "login");
        set(password, "");
        set(pwd2, "");
        set(errMsg, "");
        set(infoMsg, `账号「${r2.username || uname}」还没设过登录密码，请设置一个新密码（至少 4 位），设好会自动登录`);
        return;
      }
      await $$props.ctx.enterSystem(r2, get(reg));
    } catch (err) {
      set(errMsg, String(err && err.message || err || "登录失败"), true);
    } finally {
      set(busy, false);
    }
  }
  function toRegister() {
    set(errMsg, "");
    set(infoMsg, "");
    set(modeSel, "register");
  }
  function toLogin() {
    set(errMsg, "");
    set(infoMsg, "");
    set(modeSel, "login");
  }
  function guest() {
    if (get(busy)) return;
    set(busy, true);
    Promise.resolve($$props.ctx.startGuest()).finally(() => {
      set(busy, false);
    });
  }
  var div = root_9();
  var node = child(div);
  Card(node, {
    class: "login-card",
    padded: false,
    children: ($$anchor2, $$slotProps) => {
      var fragment = root_8();
      var div_1 = first_child(fragment);
      var node_1 = child(div_1);
      {
        var consequent = ($$anchor3) => {
          var div_2 = root();
          var img = only_child(div_2);
          template_effect(() => set_attribute(img, "src", get(brand).sys_logo));
          append($$anchor3, div_2);
        };
        var alternate = ($$anchor3) => {
          var div_3 = root_1();
          var text2 = only_child(div_3, true);
          template_effect(() => set_text(text2, get(logoMark)));
          append($$anchor3, div_3);
        };
        if_block(node_1, ($$render) => {
          if (get(brand).sys_logo) $$render(consequent);
          else $$render(alternate, -1);
        });
      }
      var div_4 = sibling(node_1, 2);
      var h1 = child(div_4);
      var text_1 = only_child(h1, true);
      reset(div_4);
      reset(div_1);
      var div_5 = sibling(div_1, 2);
      var text_2 = only_child(div_5, true);
      var node_2 = sibling(div_5, 2);
      {
        var consequent_1 = ($$anchor3) => {
          var div_6 = root_2();
          var text_3 = only_child(div_6, true);
          template_effect(() => set_text(text_3, get(errMsg)));
          append($$anchor3, div_6);
        };
        if_block(node_2, ($$render) => {
          if (get(errMsg)) $$render(consequent_1);
        });
      }
      var node_3 = sibling(node_2, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var div_7 = root_3();
          var text_4 = only_child(div_7, true);
          template_effect(() => set_text(text_4, get(infoMsg)));
          append($$anchor3, div_7);
        };
        if_block(node_3, ($$render) => {
          if (get(infoMsg) && !get(errMsg)) $$render(consequent_2);
        });
      }
      var form = sibling(node_3, 2);
      var div_8 = child(form);
      var node_4 = child(div_8);
      Label(node_4, {
        for: "lg-user",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_5 = text("用户名");
          append($$anchor3, text_5);
        },
        $$slots: { default: true }
      });
      var node_5 = sibling(node_4, 2);
      Input(node_5, {
        id: "lg-user",
        name: "username",
        get disabled() {
          return get(isSetPwd);
        },
        autocomplete: "username",
        autocapitalize: "none",
        autocorrect: "off",
        spellcheck: "false",
        placeholder: "支持中文，2–24 位",
        autofocus: true,
        class: "bg-white/80",
        get value() {
          return get(username);
        },
        set value($$value) {
          set(username, $$value, true);
        }
      });
      reset(div_8);
      var node_6 = sibling(div_8, 2);
      {
        var consequent_3 = ($$anchor3) => {
          var div_9 = root_4();
          var node_7 = child(div_9);
          Label(node_7, {
            for: "lg-pwd",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_6 = text();
              template_effect(() => set_text(text_6, get(isSetPwd) ? "新密码（至少 4 位）" : "密码"));
              append($$anchor4, text_6);
            },
            $$slots: { default: true }
          });
          var node_8 = sibling(node_7, 2);
          {
            let $0 = /* @__PURE__ */ user_derived(() => get(reg) || get(isSetPwd) ? "new-password" : "current-password");
            let $1 = /* @__PURE__ */ user_derived(() => get(reg) || get(isSetPwd) ? "至少 4 位" : "登录密码");
            Input(node_8, {
              id: "lg-pwd",
              name: "password",
              type: "password",
              get autocomplete() {
                return get($0);
              },
              get placeholder() {
                return get($1);
              },
              class: "bg-white/80",
              get value() {
                return get(password);
              },
              set value($$value) {
                set(password, $$value, true);
              }
            });
          }
          reset(div_9);
          append($$anchor3, div_9);
        };
        if_block(node_6, ($$render) => {
          if (get(needPwd) && !get(isConfirm)) $$render(consequent_3);
        });
      }
      var node_9 = sibling(node_6, 2);
      {
        var consequent_4 = ($$anchor3) => {
          var div_10 = root_4();
          var node_10 = child(div_10);
          Label(node_10, {
            for: "lg-pwd2",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_7 = text("确认新密码");
              append($$anchor4, text_7);
            },
            $$slots: { default: true }
          });
          var node_11 = sibling(node_10, 2);
          Input(node_11, {
            id: "lg-pwd2",
            name: "password2",
            type: "password",
            autocomplete: "new-password",
            placeholder: "再输一遍新密码",
            class: "bg-white/80",
            get value() {
              return get(pwd2);
            },
            set value($$value) {
              set(pwd2, $$value, true);
            }
          });
          reset(div_10);
          append($$anchor3, div_10);
        };
        if_block(node_9, ($$render) => {
          if (get(isSetPwd)) $$render(consequent_4);
        });
      }
      var node_12 = sibling(node_9, 2);
      {
        var consequent_5 = ($$anchor3) => {
          var fragment_2 = root_5();
          var div_11 = first_child(fragment_2);
          var node_13 = child(div_11);
          Label(node_13, {
            for: "lg-name",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_8 = text("显示名称");
              append($$anchor4, text_8);
            },
            $$slots: { default: true }
          });
          var node_14 = sibling(node_13, 2);
          Input(node_14, {
            id: "lg-name",
            name: "name",
            placeholder: "留空则与用户名相同",
            class: "bg-white/80",
            get value() {
              return get(displayName);
            },
            set value($$value) {
              set(displayName, $$value, true);
            }
          });
          reset(div_11);
          var div_12 = sibling(div_11, 2);
          var node_15 = child(div_12);
          Label(node_15, {
            for: "lg-phone",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_9 = text("电话（可选）");
              append($$anchor4, text_9);
            },
            $$slots: { default: true }
          });
          var node_16 = sibling(node_15, 2);
          Input(node_16, {
            id: "lg-phone",
            name: "phone",
            placeholder: "联系电话",
            class: "bg-white/80",
            get value() {
              return get(phone);
            },
            set value($$value) {
              set(phone, $$value, true);
            }
          });
          reset(div_12);
          append($$anchor3, fragment_2);
        };
        if_block(node_12, ($$render) => {
          if (get(reg)) $$render(consequent_5);
        });
      }
      var node_17 = sibling(node_12, 2);
      Button(node_17, {
        type: "submit",
        size: "lg",
        class: "w-full",
        get disabled() {
          return get(busy);
        },
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_10 = text();
          template_effect(() => set_text(text_10, get(isSetPwd) ? "设置密码并登录" : get(reg) ? "注 册 并 登 录" : "登 录"));
          append($$anchor3, text_10);
        },
        $$slots: { default: true }
      });
      var div_13 = sibling(node_17, 2);
      var node_18 = child(div_13);
      {
        var consequent_6 = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            class: "flex-1",
            onclick: backToLogin,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_11 = text("返回登录");
              append($$anchor4, text_11);
            },
            $$slots: { default: true }
          });
        };
        var consequent_7 = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            class: "flex-1",
            onclick: toLogin,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_12 = text("返回登录");
              append($$anchor4, text_12);
            },
            $$slots: { default: true }
          });
        };
        var alternate_1 = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            class: "flex-1",
            onclick: toRegister,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_13 = text("注册新账号");
              append($$anchor4, text_13);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_18, ($$render) => {
          if (get(isSetPwd)) $$render(consequent_6);
          else if (get(reg)) $$render(consequent_7, 1);
          else $$render(alternate_1, -1);
        });
      }
      var node_19 = sibling(node_18, 2);
      {
        var consequent_8 = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            class: "flex-1",
            get disabled() {
              return get(busy);
            },
            onclick: guest,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_14 = text("临时游客模式");
              append($$anchor4, text_14);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_19, ($$render) => {
          if (!get(needPwd) && !get(isSetPwd)) $$render(consequent_8);
        });
      }
      reset(div_13);
      reset(form);
      var node_20 = sibling(form, 2);
      {
        var consequent_9 = ($$anchor3) => {
          var div_14 = root_6();
          append($$anchor3, div_14);
        };
        var alternate_2 = ($$anchor3) => {
          var div_15 = root_7();
          append($$anchor3, div_15);
        };
        if_block(node_20, ($$render) => {
          if (get(needPwd)) $$render(consequent_9);
          else $$render(alternate_2, -1);
        });
      }
      template_effect(() => {
        set_text(text_1, get(sysName));
        set_text(text_2, get(sysSub));
      });
      event("submit", form, submit);
      append($$anchor2, fragment);
    },
    $$slots: { default: true }
  });
  reset(div);
  append($$anchor, div);
  pop();
}
function mountShell(target, ctx, nav) {
  const app = mount(Shell, { target, props: { ctx, nav } });
  return () => {
    unmount(app);
  };
}
function mountLogin(target, ctx, props = {}) {
  const app = mount(Login, { target, props: { ctx, ...props } });
  return () => {
    unmount(app);
  };
}
const loaders = {
  dashboard: () => import("./Dashboard.js"),
  products: () => import("./Products.js"),
  files: () => import("./Files.js"),
  users: () => import("./Users.js"),
  logs: () => import("./Logs.js"),
  recycle: () => import("./Recycle.js"),
  warehouse: () => import("./Warehouse.js"),
  docs: () => import("./Docs.js"),
  doc: () => import("./Doc.js"),
  customers: () => import("./Customers.js"),
  customer: () => import("./Customer.js"),
  me: () => import("./Profile.js"),
  finance: () => import("./Finance.js"),
  cost: () => import("./Cost.js"),
  costEdit: () => import("./CostEdit.js"),
  settings: () => import("./Settings.js"),
  stamps: () => import("./Stamps.js"),
  print: () => import("./Print.js"),
  docEditor: () => import("./DocEditor.js"),
  setup: () => import("./Setup.js")
};
function hasPage(name) {
  return Object.prototype.hasOwnProperty.call(loaders, name);
}
function pageNames() {
  return Object.keys(loaders);
}
async function mountPage(name, target, ctx, params, onReady) {
  const loader = loaders[name];
  if (!loader) throw new Error("试点包没有这个页面：" + name);
  const mod = await loader();
  const Comp = mod.default;
  const app = mount(Comp, { target, props: { ctx, params, onReady } });
  return () => {
    unmount(app);
  };
}
export {
  tick as $,
  set_style as A,
  Button as B,
  Card as C,
  comment as D,
  money as E,
  delegated as F,
  set_attribute as G,
  text as H,
  prop as I,
  Input as J,
  event as K,
  Label as L,
  bind_this as M,
  to_array as N,
  index as O,
  from_svg as P,
  snippet as Q,
  noop as R,
  set_selected as S,
  remove_textarea_child as T,
  attribute_effect as U,
  bind_value as V,
  rest_props as W,
  remove_input_defaults as X,
  set_value as Y,
  bind_checked as Z,
  set_checked as _,
  user_effect as a,
  replay_events as a0,
  set_hydrating as a1,
  create_comment as a2,
  hydrating as a3,
  set_hydrate_node as a4,
  create_element as a5,
  create_trusted_html as a6,
  bind_select_value as a7,
  component_context as a8,
  hasPage as a9,
  mountLogin as aa,
  mountPage as ab,
  mountShell as ac,
  pageNames as ad,
  setShellCrumb as ae,
  setShellNav as af,
  setShellTopbar as ag,
  setShellUser as ah,
  append as b,
  pop as c,
  push as d,
  set as e,
  from_html as f,
  get as g,
  user_derived as h,
  if_block as i,
  child as j,
  delegate as k,
  first_child as l,
  sibling as m,
  each as n,
  only_child as o,
  proxy as p,
  set_text as q,
  reset as r,
  state as s,
  template_effect as t,
  untrack as u,
  html as v,
  next as w,
  clsx as x,
  cn as y,
  set_class as z
};
