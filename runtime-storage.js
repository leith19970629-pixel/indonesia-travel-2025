(() => {
  "use strict";
  const STORAGE_VERSION = 1;
  const DEFAULT_KEY_PREFIX = "travel-plan:runtime:v1";
  const RECORD_COLLECTIONS = Object.freeze(["bills", "travelers", "todos", "tickets"]);
  const SUPPORTED_COLLECTIONS = new Set([...RECORD_COLLECTIONS, "settings"]);
  function deepClone(value) { if (value === undefined) return undefined; return JSON.parse(JSON.stringify(value)); }
  function emptySnapshot() { return { version: STORAGE_VERSION, settings: null, bills: [], travelers: [], todos: [], tickets: [], updatedAt: new Date().toISOString() }; }
  function normalizeSnapshot(raw) {
    const fallback = emptySnapshot();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return fallback;
    return { ...raw, version: Number.isSafeInteger(raw.version) ? raw.version : STORAGE_VERSION, settings: raw.settings && typeof raw.settings === "object" && !Array.isArray(raw.settings) ? deepClone(raw.settings) : null, bills: Array.isArray(raw.bills) ? deepClone(raw.bills) : [], travelers: Array.isArray(raw.travelers) ? deepClone(raw.travelers) : [], todos: Array.isArray(raw.todos) ? deepClone(raw.todos) : [], tickets: Array.isArray(raw.tickets) ? deepClone(raw.tickets) : [], updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : fallback.updatedAt };
  }
  function normalizeMode(mode) { return String(mode || "").trim().toLowerCase() === "d1" ? "d1" : "local"; }
  function normalizeTripId(value) { const tripId = String(value || "").trim(); return tripId || "default-trip"; }
  function makeStorageKey(tripId, prefix = DEFAULT_KEY_PREFIX) { return `${String(prefix || DEFAULT_KEY_PREFIX)}:${encodeURIComponent(normalizeTripId(tripId))}`; }
  function createLocalAdapter(options = {}) {
    const tripId = normalizeTripId(options.tripId);
    const storageKey = options.storageKey || makeStorageKey(tripId, options.storageKeyPrefix);
    let storage = (() => { try { return globalThis.localStorage || null; } catch { return null; } })();
    let memorySnapshot = null;
    let queue = Promise.resolve();
    function readStoredSnapshot() {
      if (!storage) return memorySnapshot ? normalizeSnapshot(memorySnapshot) : emptySnapshot();
      try { const serialized = storage.getItem(storageKey); if (!serialized) return memorySnapshot ? normalizeSnapshot(memorySnapshot) : emptySnapshot(); memorySnapshot = normalizeSnapshot(JSON.parse(serialized)); return normalizeSnapshot(memorySnapshot); }
      catch (e) { console.warn("RuntimeStorage read failed", e); storage = null; return memorySnapshot ? normalizeSnapshot(memorySnapshot) : emptySnapshot(); }
    }
    function persistSnapshot(snapshot) { const normalized = normalizeSnapshot(snapshot); memorySnapshot = normalized; if (storage) { try { storage.setItem(storageKey, JSON.stringify(normalized)); } catch (e) { storage = null; } } return normalizeSnapshot(normalized); }
    function enqueue(op) { const p = queue.then(op, op); queue = p.catch(() => {}); return p; }
    return { mode: "local", tripId, storageKey, async load() { return readStoredSnapshot(); }, async save(snapshot) { return enqueue(() => { const stored = readStoredSnapshot(); const incoming = normalizeSnapshot(snapshot); ["bills","travelers","todos","tickets"].forEach(c => { stored[c] = deepClone(incoming[c]); }); stored.version = STORAGE_VERSION; stored.updatedAt = incoming.updatedAt; const saved = persistSnapshot(stored); Object.assign(snapshot, saved); return saved; }); }, async applyChange(collection, value, op = "upsert") { return enqueue(() => { const current = readStoredSnapshot(); if (collection === "settings") { current.settings = op === "delete" ? null : deepClone(value || {}); } else { const id = String(typeof value === "object" && value !== null ? value.id || "" : value || "").trim(); if (!id) throw new Error("records require a stable id"); const idx = current[collection].findIndex(item => String(item?.id || "") === id); if (op === "delete") { if (idx >= 0) current[collection].splice(idx, 1); } else { const record = { ...deepClone(value), id }; if (idx >= 0) current[collection][idx] = record; else current[collection].push(record); } } current.version = STORAGE_VERSION; current.updatedAt = new Date().toISOString(); return persistSnapshot(current); }); } };
  }
  function createAdapter(options = {}) { return normalizeMode(options.mode) === "d1" ? createLocalAdapter(options) : createLocalAdapter(options); }
  const publicApi = Object.freeze({ createAdapter, createLocalAdapter: createLocalAdapter, emptySnapshot, makeStorageKey, normalizeSnapshot });
  if (typeof module === "object" && module.exports) module.exports = publicApi;
  if (typeof window !== "undefined") window.TravelRuntimeStorage = publicApi;
})();
