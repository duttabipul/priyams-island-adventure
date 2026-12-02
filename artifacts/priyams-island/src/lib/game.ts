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
const STORAGE_KEY = 'priyams-island-progress-v1';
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
  const completed = [...new Set(data.completed.filter((id): id is string => typeof id === 'string' && activities.some(activity => activity.id === id)))];
  const unlocked: PieceId[] = ['castle'];
  // Never restore more purchases than the saved earned shells can pay for.
  for (const piece of pieces) {
    if (piece.cost > 0 && data.unlocked.includes(piece.id) && (unlocked.length - 1) * 2 + piece.cost <= completed.length) unlocked.push(piece.id);
  }
  const placements: Record<string, PieceId> = {};
  for (const spot of spots) {
    const id = (data.placements as Record<string, unknown>)[spot.id];
    if (unlocked.includes(id as PieceId)) placements[spot.id] = id as PieceId;
  }
  return { version: 1, opened: data.opened, celebrated: data.celebrated && completed.length === activities.length, completed, unlocked, placements };
}
export function loadProgress(): { state: GameState; error: string | null } {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return { state: saved ? validateProgress(JSON.parse(saved)) : initialState(), error: null };
  } catch {
    return { state: initialState(), error: 'We could not read your saved island. You can play, but check that browser storage is allowed.' };
  }
}
export function saveProgress(state: GameState): string | null {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return null;
  } catch {
    return 'Your island could not be saved. Keep this page open and allow browser storage to save your progress.';
  }
}
export function resetProgress(): { state: GameState; error: string | null } {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return { state: initialState(), error: null };
  } catch {
    return { state: initialState(), error: 'The saved island could not be reset. Please allow browser storage and try again.' };
  }
}
