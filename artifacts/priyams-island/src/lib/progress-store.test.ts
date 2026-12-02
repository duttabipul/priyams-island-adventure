import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createProgressStore, initialState, completeActivity, placePiece, purchasePiece, STORAGE_KEY } from './game.ts';

function harness(raw: string | null = null) {
  const values = new Map<string, string>(raw === null ? [] : [[STORAGE_KEY, raw]]);
  let writes = 0;
  let removals = 0;
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { writes++; values.set(key, value); },
    removeItem: (key: string) => { removals++; values.delete(key); },
  };
  return {
    values, storage, store: createProgressStore(() => storage),
    get writes() { return writes; }, get removals() { return removals; },
  };
}

test('reproduced corrupt-load then play cannot overwrite the existing save', () => {
  for (const raw of ['{broken-existing-save', '', 'null', '{"version":2}']) {
    const h = harness(raw);
    const loaded = h.store.load();
    assert.ok(loaded.error);
    assert.ok(h.store.save({ ...loaded.state, opened: true }));
    assert.ok(h.store.reset().error);
    assert.equal(h.values.get(STORAGE_KEY), raw);
    assert.equal(h.writes, 0);
    assert.equal(h.removals, 0);
  }
});

test('loading valid progress, remounting, and repeated effects never write defaults', () => {
  let state = { ...initialState(), opened: true };
  state = completeActivity(completeActivity(state, 'shell-picture'), 'wave-picture');
  state = placePiece(purchasePiece(state, 'tower'), 'castle', 'middle');
  const raw = JSON.stringify(state, null, 2);
  const h = harness(raw);
  for (let mount = 0; mount < 3; mount++) {
    const store = createProgressStore(() => h.storage);
    const loaded = store.load();
    assert.deepEqual(loaded, { state, error: null });
    assert.equal(store.save(loaded.state), null);
  }
  assert.equal(h.values.get(STORAGE_KEY), raw);
  assert.equal(h.writes, 0);
});

test('loading absence is read-only and save requires successful load', () => {
  const h = harness();
  assert.ok(h.store.save({ ...initialState(), opened: true }));
  assert.equal(h.writes, 0);
  assert.deepEqual(h.store.load(), { state: initialState(), error: null });
  assert.equal(h.store.save(initialState()), null);
  assert.equal(h.writes, 0);
  assert.equal(h.store.save({ ...initialState(), opened: true }), null);
  assert.equal(h.writes, 1);
});

test('read failures pause writes until explicit successful load', () => {
  const h = harness(JSON.stringify({ ...initialState(), opened: true }));
  let unavailable = true;
  const store = createProgressStore(() => {
    if (unavailable) throw new Error('Storage blocked');
    return h.storage;
  });
  assert.ok(store.load().error);
  unavailable = false;
  assert.ok(store.save(initialState()));
  assert.equal(h.writes, 0);
  assert.equal(store.load().state.opened, true);
  assert.equal(store.save(completeActivity({ ...initialState(), opened: true }, 'shell-picture')), null);
  assert.equal(h.writes, 1);
});

test('incompatible saved contents are not silently stripped and rewritten', () => {
  for (const modified of [
    { completed: ['unknown-activity'] },
    { unlocked: ['castle', 'unknown-piece'] },
    { unlocked: ['castle', 'tower'] },
    { placements: { unknown: 'castle' } },
    { completed: ['shell-picture', 'shell-picture'] },
  ]) {
    const raw = JSON.stringify({ ...initialState(), ...modified });
    const h = harness(raw);
    assert.ok(h.store.load().error);
    assert.ok(h.store.save(initialState()));
    assert.equal(h.values.get(STORAGE_KEY), raw);
    assert.equal(h.writes, 0);
  }
});

test('stale tabs cannot replace a newer save or reset it', () => {
  const h = harness();
  const tab2 = createProgressStore(() => h.storage);
  h.store.load();
  tab2.load();
  const newer = completeActivity({ ...initialState(), opened: true }, 'shell-picture');
  assert.equal(h.store.save(newer), null);
  const raw = h.values.get(STORAGE_KEY);
  assert.ok(tab2.save({ ...initialState(), opened: true }));
  assert.ok(tab2.reset().error);
  assert.equal(h.values.get(STORAGE_KEY), raw);
  assert.equal(h.removals, 0);
  assert.deepEqual(tab2.load().state, newer);
});

test('default-state regression is rejected, but explicit reset permits a new game', () => {
  const state = completeActivity({ ...initialState(), opened: true }, 'shell-picture');
  const raw = JSON.stringify(state);
  const h = harness(raw);
  h.store.load();
  assert.ok(h.store.save(initialState()));
  assert.equal(h.values.get(STORAGE_KEY), raw);
  h.store.load();
  assert.deepEqual(h.store.reset(), { state: initialState(), error: null });
  assert.equal(h.removals, 1);
  assert.equal(h.store.save({ ...initialState(), opened: true }), null);
  assert.deepEqual(createProgressStore(() => h.storage).load().state, { ...initialState(), opened: true });
});

test('quota failures retain the old save and the unsaved change can be retried', () => {
  const h = harness();
  let full = true;
  const store = createProgressStore(() => ({
    ...h.storage,
    setItem: (key, value) => { if (full) throw new Error('Quota'); h.storage.setItem(key, value); },
  }));
  store.load();
  const state = { ...initialState(), opened: true };
  assert.ok(store.save(state));
  assert.equal(h.values.has(STORAGE_KEY), false);
  full = false;
  assert.equal(store.save(state), null);
  assert.deepEqual(createProgressStore(() => h.storage).load().state, state);
});
