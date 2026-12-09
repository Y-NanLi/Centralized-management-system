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
function hydration_mismatch(location) {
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
  for (const [source, value] of values ?? []) context.reverted_values.set(source, value);
  return context;
}
function teardown_write(source) {
  for (var context = teardown_context; context !== null; context = context.parent) {
    context.reverted_values.delete(source);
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
  is_blocked_by(effect2, root = null) {
    return false;
  }
  /**
   * Whether `root` (a boundary's `#main_effect`) exists and has no blocking pending async work in this batch's view
   * @param {Effect} root
   */
  is_boundary_ready(root) {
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
      for (const root of this.#resolve()) {
        try {
          this.#traverse(root, effects, render_effects);
        } catch (e) {
          reset_branch(root, true);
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
        for (const [source, snapshot] of teardown_context.reverted_values) {
          if (next_batch.previous.get(source)?.wv !== snapshot.wv) {
            teardown_context.reverted_values.delete(source);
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
  #traverse(root, effects, render_effects) {
    root.f ^= CLEAN;
    var effect2 = root.first;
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
    for (const source of this.current.keys()) {
      if (batch.current.has(source)) return true;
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
    for (const [source, entry] of batch.current) {
      if (!this.previous.has(source)) {
        const previous = batch.previous.get(source);
        if (previous) this.previous.set(source, previous);
      }
      this.current.set(source, entry);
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
  capture(source, value, same, error = false, updated_during_traversal = null) {
    var previous = this.previous.get(source);
    var later = later_writer(this, source);
    if (previous === void 0) {
      previous = later?.previous.get(source);
      if (previous === void 0 && (source.v !== UNINITIALIZED || (source.f & (DERIVED | ASYNC)) === 0)) {
        previous = {
          v: source.v,
          wv: source.wv,
          e: (source.f & ERROR_VALUE) !== 0,
          assigned: (source.f & ASSIGNED) !== 0
        };
      }
      if (previous !== void 0) this.previous.set(source, previous);
    }
    if (is_destroying_effect) {
      teardown_write(source);
    } else if (previous !== void 0) {
      teardown_context?.reverted_values.set(source, previous);
      teardown_context?.derived_cache.clear();
    }
    var entry = {
      v: value,
      wv: same ? source.wv : increment_write_version(),
      e: error,
      // a write to a derived is an assignment
      assigned: (source.f & DERIVED) !== 0,
      async: (source.f & ASYNC) !== 0
    };
    this.current.set(source, entry);
    if (is_flushing_effects) {
      (captured_writes ??= /* @__PURE__ */ new Set()).add(source);
    }
    batch_values?.set(source, entry);
    if (same) invalidate_derived_checks();
    view_cache?.delete(
      /** @type {Derived} */
      source
    );
    if (!this.is_fork && later !== null) later.previous.set(source, entry);
    if (!this.is_fork && !same && later === null) {
      apply(source, entry);
    }
    if (!same) {
      seen = null;
      count_deps = 0;
      this.mark(source, DIRTY, updated_during_traversal);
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
        for (const [source, write] of writes) {
          if (context.reverted_values.has(source)) context.reverted_values.set(source, write);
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
function later_writer(batch, source) {
  var later = batch.next;
  while (later !== null && (later.is_fork || !later.current.has(source))) {
    later = later.next;
  }
  return later;
}
function apply(source, entry) {
  invalidate_derived_checks();
  source.v = entry.v;
  source.wv = entry.wv;
  source.f = entry.e ? source.f | ERROR_VALUE : source.f & ~ERROR_VALUE;
  if ((source.f & DERIVED) !== 0) {
    source.f |= ASSIGNED;
    update_derived_status(
      /** @type {Derived} */
      source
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
function create_element(tag, namespace, is) {
  if (namespace == null || namespace === NAMESPACE_HTML) {
    return (
      /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
      is ? document.createElement(tag, { is }) : document.createElement(tag)
    );
  }
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    is ? document.createElementNS(namespace, tag, { is }) : document.createElementNS(namespace, tag)
  );
}
function create_fragment() {
  return document.createDocumentFragment();
}
function create_comment(data = "") {
  return document.createComment(data);
}
function set_attribute(element, key, value = "") {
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
    var index = index_of.call(reactions, signal);
    if (index !== -1) {
      var new_length = reactions.length - 1;
      if (new_length === 0) {
        reactions = dependency.reactions = null;
      } else {
        reactions[index] = reactions[new_length];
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
      var root = (
        /** @type {Element} */
        /* @__PURE__ */ get_first_child(fragment)
      );
      {
        node = /** @type {Element} */
        /* @__PURE__ */ get_first_child(root);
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
  set_hydrating as $,
  effect as A,
  mark_as_component as B,
  render_effect as C,
  active_effect as D,
  DESTROYING as E,
  hydrating as F,
  set_hydrate_node as G,
  get_first_child as H,
  hydrate_next as I,
  set_inner_html as J,
  assign_nodes as K,
  get_last_child as L,
  remove_effect_dom as M,
  get_node_value as N,
  hydrate_node as O,
  node_type as P,
  COMMENT_NODE as Q,
  get_next_sibling as R,
  STATE_SYMBOL as S,
  hydration_mismatch as T,
  HYDRATION_ERROR as U,
  create_element as V,
  insert_before as W,
  NAMESPACE_SVG as X,
  NAMESPACE_MATHML as Y,
  from_svg as Z,
  replay_events as _,
  user_effect as a,
  state_prototype_fixed as a$,
  create_comment as a0,
  create_trusted_html as a1,
  listen_to_event_and_reset_event as a2,
  current_batch as a3,
  view_batch as a4,
  append_child as a5,
  create_anchor as a6,
  block as a7,
  EACH_IS_CONTROLLED as a8,
  read_hydration_instruction as a9,
  ERROR_VALUE as aA,
  Batch as aB,
  DERIVED as aC,
  DIRTY as aD,
  ASSIGNED as aE,
  execute_derived as aF,
  batch_values as aG,
  push_reaction_value as aH,
  legacy_updates as aI,
  CLEAN as aJ,
  ROOT_EFFECT as aK,
  untracked_writes as aL,
  set_untracked_writes as aM,
  is_destroying_effect as aN,
  teardown_write as aO,
  active_reaction as aP,
  untracking as aQ,
  EAGER_EFFECT as aR,
  is_runes as aS,
  BLOCK_EFFECT as aT,
  ASYNC as aU,
  current_sources as aV,
  state_unsafe_mutation as aW,
  safe_equals as aX,
  COMPONENT_SYMBOL as aY,
  object_prototype as aZ,
  array_prototype as a_,
  HYDRATION_START_ELSE as aa,
  skip_nodes as ab,
  should_defer_append as ac,
  HYDRATION_END as ad,
  EFFECT_OFFSCREEN as ae,
  branch as af,
  each_key_duplicate as ag,
  derived_safe_equal as ah,
  is_array as ai,
  array_from as aj,
  EACH_ITEM_REACTIVE as ak,
  EACH_ITEM_IMMUTABLE as al,
  EACH_INDEX_REACTIVE as am,
  DESTROYED as an,
  resume_effect as ao,
  pause_effect as ap,
  INERT as aq,
  queue_micro_task as ar,
  BRANCH_EFFECT as as,
  destroy_effect as at,
  EACH_IS_ANIMATED as au,
  get_parent_node as av,
  clear_text_content as aw,
  create_fragment as ax,
  move_effect as ay,
  equals as az,
  append as b,
  UNINITIALIZED as b0,
  get_descriptor as b1,
  state_descriptors_fixed as b2,
  get_prototype_of as b3,
  teardown_version as b4,
  teardown_context as b5,
  update_version as b6,
  set_active_reaction as b7,
  set_update_version as b8,
  current_renderer as b9,
  is_capture_event as bA,
  remove_event_listener as bB,
  create_event as bC,
  autofocus as bD,
  set_element_value as bE,
  normalize_attribute as bF,
  set_element_default_value as bG,
  set_element_default_checked as bH,
  set_element_checked as bI,
  FORM_RESET_HANDLER as bJ,
  add_form_reset_listener as bK,
  props_invalid_value as bL,
  PROPS_IS_UPDATED as bM,
  PROPS_IS_BINDABLE as bN,
  PROPS_IS_IMMUTABLE as bO,
  derived as bP,
  PROPS_IS_LAZY_INITIAL as bQ,
  LEGACY_PROPS as bR,
  init_operations as bS,
  hasPage as bT,
  mountPage as bU,
  pageNames as bV,
  DEV as ba,
  HMR_ANCHOR as bb,
  remove_node as bc,
  EFFECT_TRANSPARENT as bd,
  managed as be,
  CLASS_CACHE as bf,
  custom_renderers_flag as bg,
  remove_attribute as bh,
  get_attribute as bi,
  set_attribute as bj,
  class_list_toggle as bk,
  STYLE_CACHE as bl,
  set_css_text as bm,
  style_remove_property as bn,
  style_set_property as bo,
  select_multiple_invalid_value as bp,
  teardown as bq,
  has_attribute as br,
  flatten as bs,
  node_name as bt,
  IS_XHTML as bu,
  ATTRIBUTES_CACHE as bv,
  NAMESPACE_HTML as bw,
  ATTACHMENT_KEY as bx,
  get_descriptors as by,
  can_delegate_event as bz,
  push as c,
  user_derived as d,
  child as e,
  from_html as f,
  get as g,
  delegate as h,
  first_child as i,
  set_text as j,
  text as k,
  comment as l,
  delegated as m,
  next as n,
  only_child as o,
  pop as p,
  event as q,
  reset as r,
  sibling as s,
  template_effect as t,
  untrack as u,
  to_array as v,
  remove_textarea_child as w,
  tick as x,
  noop as y,
  component_context as z
};
