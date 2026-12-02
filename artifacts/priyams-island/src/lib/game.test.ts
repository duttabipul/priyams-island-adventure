import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activities, pieces, spots, initialState, isCorrect, shellBalance, completeActivity, purchasePiece, placePiece, clearSpot, saveProgress, loadProgress, resetProgress } from './game.ts';

// Browser storage substitute lets the actual persistence code run without a UI.
const saved = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
    removeItem: (key: string) => saved.delete(key),
  },
});

test('all twelve activity answers and word choices are consistent', () => {
  assert.equal(activities.length, 12);
  assert.equal(new Set(activities.map(a => a.id)).size, 12);
  for (const kind of ['picture', 'missing', 'order']) assert.equal(activities.filter(a => a.kind === kind).length, 4);
  for (const activity of activities) {
    assert.equal(isCorrect(activity, activity.answer), true);
    assert.equal(isCorrect(activity, []), false);
    assert.equal(isCorrect(activity, ['wrong']), false);
    for (const word of activity.answer) assert.ok(activity.choices?.includes(word));
    if (activity.kind === 'order') assert.notDeepEqual(activity.choices, activity.answer);
  }
});

test('first completion alone awards a shell; invalid IDs earn nothing', () => {
  let state = initialState();
  assert.equal(shellBalance(state), 0);
  assert.deepEqual(state.unlocked, ['castle']);
  state = completeActivity(state, activities[0]!.id);
  assert.equal(shellBalance(state), 1);
  assert.equal(completeActivity(state, activities[0]!.id), state);
  assert.equal(completeActivity(state, 'not-an-activity'), state);
});

test('six purchases cost exactly twelve shells and cannot double-charge', () => {
  let state = initialState();
  assert.equal(purchasePiece(state, 'tower'), state);
  for (const activity of activities) state = completeActivity(state, activity.id);
  assert.equal(shellBalance(state), 12);
  for (const piece of pieces.filter(p => p.cost > 0)) {
    const before = shellBalance(state);
    state = purchasePiece(state, piece.id);
    assert.equal(shellBalance(state), before - 2);
    assert.ok(Object.values(state.placements).includes(piece.id));
    assert.equal(purchasePiece(state, piece.id), state);
  }
  assert.equal(state.unlocked.length, 7);
  assert.equal(shellBalance(state), 0);
});

test('free placement, reuse, replacement, clearing, and full-island purchase', () => {
  let state = initialState();
  for (const spot of spots) state = placePiece(state, 'castle', spot.id);
  assert.equal(Object.keys(state.placements).length, 7);
  assert.equal(shellBalance(state), 0);
  assert.equal(placePiece(state, 'tower', spots[0]!.id), state);
  assert.equal(placePiece(state, 'castle', 'invalid'), state);
  state = completeActivity(completeActivity(state, activities[0]!.id), activities[1]!.id);
  state = purchasePiece(state, 'tower');
  assert.ok(Object.values(state.placements).includes('tower'));
  state = placePiece(state, 'tower', spots[1]!.id);
  state = placePiece(state, 'tower', spots[2]!.id);
  assert.equal(shellBalance(state), 0);
  state = clearSpot(state, spots[1]!.id);
  assert.equal(state.placements[spots[1]!.id], undefined);
});

test('saved progress restores exact state and confirmed reset clears it', () => {
  let state = { ...initialState(), opened: true };
  for (const activity of activities) state = completeActivity(state, activity.id);
  state = purchasePiece(state, 'turtle');
  state = placePiece(state, 'castle', 'middle');
  state = { ...state, celebrated: true };
  assert.equal(saveProgress(state), null);
  assert.deepEqual(loadProgress(), { state, error: null });
  assert.deepEqual(resetProgress(), { state: initialState(), error: null });
  assert.deepEqual(loadProgress().state, initialState());
});

test('storage failure reports an explicit error', () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')!;
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('Blocked'); } });
  assert.ok(saveProgress(initialState()));
  assert.ok(loadProgress().error);
  assert.ok(resetProgress().error);
  Object.defineProperty(globalThis, 'localStorage', descriptor);
});
