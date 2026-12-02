export type PieceId = 'castle' | 'tower' | 'flag' | 'shells' | 'palm' | 'turtle' | 'boat';
export const pieces: { id: PieceId; name: string; cost: number }[] = [
  { id: 'castle', name: 'My first castle', cost: 0 },
  { id: 'tower', name: 'Castle tower', cost: 2 },
  { id: 'flag', name: 'Adventure flag', cost: 2 },
  { id: 'shells', name: 'Seashell garden', cost: 2 },
  { id: 'palm', name: 'Little palm tree', cost: 2 },
  { id: 'turtle', name: 'Turtle friend', cost: 2 },
  { id: 'boat', name: 'Little sailboat', cost: 2 },
];
export const spots = [
  { id: 'back-left', x: 34, y: 48, label: 'Back left' },
  { id: 'back-middle', x: 50, y: 42, label: 'Back middle' },
  { id: 'back-right', x: 66, y: 48, label: 'Back right' },
  { id: 'middle-left', x: 24, y: 62, label: 'Middle left' },
  { id: 'middle', x: 50, y: 61, label: 'Castle center' },
  { id: 'middle-right', x: 76, y: 62, label: 'Middle right' },
  { id: 'front', x: 50, y: 79, label: 'Front beach' },
];
export type Activity = {
  id: string;
  kind: 'picture' | 'missing' | 'order';
  title: string;
  instruction: string;
  picture?: 'shell' | 'wave' | 'boat' | 'turtle';
  prompt?: string;
  choices?: string[];
  answer: string[];
  hint: string;
};
export const activities: Activity[] = [
  { id: 'shell-picture', kind: 'picture', title: 'A beach treasure', instruction: 'Tap the word that matches the picture.', picture: 'shell', choices: ['boat', 'shell', 'tree'], answer: ['shell'], hint: 'You can find this little treasure in the sand. Its name starts with sh.' },
  { id: 'wave-picture', kind: 'picture', title: 'Hello, ocean!', instruction: 'Tap the word that matches the picture.', picture: 'wave', choices: ['wave', 'sand', 'sun'], answer: ['wave'], hint: 'It rolls through the sea and splashes on the beach. It starts with w.' },
  { id: 'boat-picture', kind: 'picture', title: 'Set sail', instruction: 'Tap the word that matches the picture.', picture: 'boat', choices: ['shell', 'bird', 'boat'], answer: ['boat'], hint: 'We can sail on the water in this. It starts with b.' },
  { id: 'turtle-picture', kind: 'picture', title: 'An island friend', instruction: 'Tap the word that matches the picture.', picture: 'turtle', choices: ['turtle', 'boat', 'crab'], answer: ['turtle'], hint: 'This animal carries a shell on its back. It starts with t.' },
  { id: 'warm-sand', kind: 'missing', title: 'Toes in the sand', instruction: 'Choose the missing word.', prompt: 'The sand is ___.', choices: ['warm', 'swim', 'boat'], answer: ['warm'], hint: 'Think about how sand feels under your feet on a sunny day.' },
  { id: 'blue-boat', kind: 'missing', title: 'A little voyage', instruction: 'Choose the missing word.', prompt: 'The boat can ___.', choices: ['shell', 'sail', 'sand'], answer: ['sail'], hint: 'A boat moves on the water. Another word for this is sail.' },
  { id: 'turtle-swims', kind: 'missing', title: 'Swim with a friend', instruction: 'Choose the missing word.', prompt: 'The turtle ___ in the sea.', choices: ['flies', 'reads', 'swims'], answer: ['swims'], hint: 'The turtle moves through water using its flippers. It swims!' },
  { id: 'build-castle', kind: 'missing', title: 'Castle dreams', instruction: 'Choose the missing word.', prompt: 'I build a castle with ___.', choices: ['clouds', 'sand', 'waves'], answer: ['sand'], hint: 'You scoop this from the beach into your bucket.' },
  { id: 'see-shell', kind: 'order', title: 'A tiny discovery', instruction: 'Tap the words to make a sentence.', choices: ['shell.', 'see', 'I', 'a'], answer: ['I', 'see', 'a', 'shell.'], hint: 'Start with “I”, then say what you see: “see a shell.”' },
  { id: 'waves-splash', kind: 'order', title: 'Splash, splash!', instruction: 'Tap the words to make a sentence.', choices: ['splash.', 'waves', 'The'], answer: ['The', 'waves', 'splash.'], hint: 'Start with “The”. What splashes? The waves!' },
  { id: 'boat-blue', kind: 'order', title: 'Colors at sea', instruction: 'Tap the words to make a sentence.', choices: ['blue.', 'is', 'boat', 'The'], answer: ['The', 'boat', 'is', 'blue.'], hint: 'Start with “The boat”, then tell its color: “is blue.”' },
  { id: 'love-beach', kind: 'order', title: 'My happy place', instruction: 'Tap the words to make a sentence.', choices: ['beach.', 'the', 'love', 'I'], answer: ['I', 'love', 'the', 'beach.'], hint: 'Start with “I love”, then say the place: “the beach.”' },
];
export type GameState = {
  version: 1;
  opened: boolean;
  completed: string[];
  unlocked: PieceId[];
  placements: Record<string, PieceId>;
  celebrated: boolean;
};
export const STORAGE_KEY = 'priyams-island-progress-v1';
export function initialState(): GameState {
  return { version: 1, opened: false, completed: [], unlocked: ['castle'], placements: {}, celebrated: false };
}
export function shellBalance(state: GameState): number {
  return state.completed.length - pieces.filter(piece => state.unlocked.includes(piece.id)).reduce((sum, piece) => sum + piece.cost, 0);
}
export function isCorrect(activity: Activity, answer: string[]): boolean {
  return answer.length === activity.answer.length && answer.every((word, index) => word === activity.answer[index]);
}
export function completeActivity(state: GameState, id: string): GameState {
  if (!activities.some(activity => activity.id === id) || state.completed.includes(id)) return state;
  return { ...state, completed: [...state.completed, id] };
}
export function placePiece(state: GameState, id: PieceId, spotId: string): GameState {
  if (!state.unlocked.includes(id) || !spots.some(spot => spot.id === spotId)) return state;
  return { ...state, placements: { ...state.placements, [spotId]: id } };
}
export function clearSpot(state: GameState, spotId: string): GameState {
  if (!Object.hasOwn(state.placements, spotId)) return state;
  const placements = { ...state.placements };
  delete placements[spotId];
  return { ...state, placements };
}
export function purchasePiece(state: GameState, id: PieceId): GameState {
  const piece = pieces.find(candidate => candidate.id === id);
  if (!piece || state.unlocked.includes(id) || shellBalance(state) < piece.cost) return state;
  // Seven spots fit the free castle and all six purchases. If Priyam filled
  // them with reused pieces, replace one repeat rather than hide the purchase.
  const empty = spots.find(spot => !state.placements[spot.id]);
  const duplicate = spots.find(spot => Object.values(state.placements).filter(value => value === state.placements[spot.id]).length > 1);
  const spotId = (empty ?? duplicate ?? spots[0])!.id;
  return { ...state, unlocked: [...state.unlocked, id], placements: { ...state.placements, [spotId]: id } };
}
function validateProgress(value: unknown): GameState {
  if (!value || typeof value !== 'object') throw new Error('Invalid progress');
  const data = value as Record<string, unknown>;
  if (data.version !== 1 || typeof data.opened !== 'boolean' || typeof data.celebrated !== 'boolean' || !Array.isArray(data.completed) || !Array.isArray(data.unlocked) || !data.placements || typeof data.placements !== 'object' || Array.isArray(data.placements)) throw new Error('Invalid progress');
  // Reject incompatible data instead of silently pruning purchases/progress
  // and later saving that reduced state over the original.
  const completed = data.completed as string[];
  const unlocked = data.unlocked as PieceId[];
  const placements = data.placements as Record<string, PieceId>;
  if (new Set(completed).size !== completed.length || completed.some(id => !activities.some(activity => activity.id === id))
    || new Set(unlocked).size !== unlocked.length || !unlocked.includes('castle')
    || unlocked.some(id => !pieces.some(piece => piece.id === id))
    || Object.entries(placements).some(([spot, id]) => !spots.some(candidate => candidate.id === spot) || !unlocked.includes(id))
    || (data.celebrated && completed.length !== activities.length)) throw new Error('Invalid progress');
  const state: GameState = { version: 1, opened: data.opened, celebrated: data.celebrated, completed: [...completed], unlocked: [...unlocked], placements: { ...placements } };
  if (shellBalance(state) < 0) throw new Error('Invalid shell balance');
  return state;
}

type ProgressStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
type LoadResult = { state: GameState; error: string | null };
const LOAD_ERROR = 'We could not read your saved island. Saving is paused to protect it. Allow browser storage, then try loading again. Your stored data has not been changed.';
const CONFLICT_ERROR = 'The saved island changed in another tab or window. Saving is paused to protect it. Try loading again to use the latest save.';

/** Each app mount owns a store. Tests inject private, in-memory storage. */
export function createProgressStore(getStorage: () => ProgressStorage) {
  let loaded = false;
  let blocked = true;
  let expectedRaw: string | null = null;
  let lastState = initialState();

  const load = (): LoadResult => {
    try {
      const raw = getStorage().getItem(STORAGE_KEY);
      // An empty string is an unreadable existing save, not an absent save.
      const state = raw === null ? initialState() : validateProgress(JSON.parse(raw));
      expectedRaw = raw;
      lastState = state;
      loaded = true;
      blocked = false;
      return { state, error: null };
    } catch {
      blocked = true;
      return { state: initialState(), error: LOAD_ERROR };
    }
  };
  const checkCurrent = (storage: ProgressStorage): string | null => {
    if (!loaded || blocked) return 'Saving is paused. Load your saved island successfully before making changes.';
    if (storage.getItem(STORAGE_KEY) !== expectedRaw) {
      blocked = true;
      return CONFLICT_ERROR;
    }
    return null;
  };
  const save = (state: GameState): string | null => {
    try {
      const storage = getStorage();
      const error = checkCurrent(storage);
      if (error) return error;
      const valid = validateProgress(state);
      if ((lastState.opened && !valid.opened)
        || lastState.completed.some(id => !valid.completed.includes(id))
        || lastState.unlocked.some(id => !valid.unlocked.includes(id))
        || (lastState.celebrated && !valid.celebrated)) {
        blocked = true;
        return 'Saving is paused because this change would remove existing progress. Try loading again. Only a confirmed Start over can reset progress.';
      }
      // Mount, repeated effects, and unchanged state must never rewrite a save.
      if (JSON.stringify(valid) === JSON.stringify(validateProgress(lastState))) return null;
      const raw = JSON.stringify(valid);
      storage.setItem(STORAGE_KEY, raw);
      expectedRaw = raw;
      lastState = valid;
      return null;
    } catch {
      return 'Your island could not be saved. Keep this page open and allow browser storage to save your progress.';
    }
  };
  const reset = (): LoadResult => {
    try {
      const storage = getStorage();
      const error = checkCurrent(storage);
      if (error) return { state: lastState, error };
      // Called only by the explicit, confirmed reset flow, never during load.
      storage.removeItem(STORAGE_KEY);
      expectedRaw = null;
      lastState = initialState();
      return { state: lastState, error: null };
    } catch {
      return { state: lastState, error: 'The saved island could not be reset. Please allow browser storage and try again.' };
    }
  };
  return { load, save, reset, get blocked() { return blocked; } };
}

const defaultStore = createProgressStore(() => localStorage);
export const loadProgress = () => defaultStore.load();
export const saveProgress = (state: GameState) => defaultStore.save(state);
export const resetProgress = () => defaultStore.reset();
