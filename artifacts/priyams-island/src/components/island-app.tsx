import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, Check, Eraser, Hammer, Lightbulb, Lock, Mail, RotateCcw, Settings, Sparkles, Undo2, X, Compass } from 'lucide-react';
import {
  activities,
  pieces,
  spots,
  createProgressStore,
  STORAGE_KEY,
  shellBalance,
  isCorrect,
  completeActivity,
  purchasePiece,
  placePiece,
  clearSpot,
  type Activity,
  type GameState,
  type PieceId,
} from '@/lib/game';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { EnvelopeArt, IslandScene, PictureArt, PieceArt, ShellIcon } from './art';
import { GIFT_LETTER, ISLAND_SUBTITLE, SETTING_NOTE } from '@/lib/island-copy';

type View = { name: 'home' } | { name: 'explore' } | { name: 'play'; id: string } | { name: 'build' };

const kindLabel: Record<Activity['kind'], string> = { picture: 'Picture match', missing: 'Missing word', order: 'Word order' };

function BabaLetter() {
  return <p className="whitespace-pre-line font-display text-lg leading-relaxed text-[#1d4b5c] sm:text-xl" data-testid="text-baba-letter">{GIFT_LETTER}</p>;
}

function Btn({ children, onClick, tone = 'primary', className = '', disabled, testId, label }: {
  children: ReactNode; onClick?: () => void; tone?: 'primary' | 'coral' | 'sand' | 'ghost'; className?: string; disabled?: boolean; testId: string; label?: string;
}) {
  const tones = {
    primary: 'bg-[#178a8a] text-[#fffaf0] shadow-[0_5px_0_#0f5f66]',
    coral: 'bg-[#f07a5f] text-[#fffaf0] shadow-[0_5px_0_#c2533c]',
    sand: 'bg-[#fbe3ad] text-[#1d4b5c] shadow-[0_5px_0_#d9a85d]',
    ghost: 'bg-[#fffaf0]/80 text-[#1d4b5c] shadow-[0_4px_0_#e2c999] border-2 border-[#ecd6a8]',
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      data-testid={testId}
      className={`press font-display inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-lg font-semibold focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b] active:shadow-none disabled:cursor-not-allowed disabled:opacity-45 disabled:active:translate-y-0 ${tones[tone]} ${className}`}
    >
      {children}
    </button>
  );
}

function ShellCount({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fffaf0] px-3 py-1.5 font-display text-lg font-semibold text-[#1d4b5c] shadow-[0_3px_0_#e2c999]" data-testid="text-shell-balance">
      <ShellIcon className="h-6 w-6" />
      {n} <span className="sr-only">shells</span>
    </span>
  );
}

function Island({ placements, onSpot, selectedSpotHint, interactive }: {
  placements: Record<string, PieceId>; onSpot?: (spotId: string) => void; selectedSpotHint?: boolean; interactive?: boolean;
}) {
  return (
    <div className="relative mx-auto aspect-[10/7] w-full max-w-3xl overflow-hidden rounded-[2rem] border-4 border-[#fffaf0] shadow-[0_18px_40px_-18px_#13839a]" data-testid="island">
      <IslandScene />
      {spots.map((s) => {
        const piece = placements[s.id];
        return (
          <div key={s.id} className="absolute" style={{ left: `${s.x}%`, top: `${s.y}%`, width: '15%' }}>
            {interactive && (
              <button
                type="button"
                onClick={() => onSpot?.(s.id)}
                data-testid={`button-spot-${s.id}`}
                aria-label={piece ? `${s.label}: ${pieces.find((p) => p.id === piece)?.name}. Tap to change.` : `${s.label}: empty spot. Tap to place.`}
                className="absolute left-0 top-0 z-10 flex aspect-square w-[78%] min-w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b]"
              >
                <span className={`absolute inset-[18%] rounded-full border-[3px] border-dashed ${piece ? 'border-[#fffaf0]/60' : 'border-[#178a8a] bg-[#fffaf0]/45'} ${selectedSpotHint && !piece ? 'anim-ring' : ''}`} />
              </button>
            )}
            {piece && (
              <div key={piece} className="anim-pop pointer-events-none absolute left-0 top-0 w-full" style={{ transform: 'translate(-50%,-80%)' }}>
                <PieceArt id={piece} className="w-full drop-shadow-[0_3px_0_rgba(150,100,40,.25)]" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function GiftOpening({ onEnter }: { onEnter: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center px-5 py-10 text-center">
      <p className="anim-rise font-display text-lg font-semibold tracking-wide text-[#178a8a]">A gift for you</p>
      <h1 className="anim-rise mt-1 font-display text-4xl font-bold text-[#1d4b5c] sm:text-5xl" style={{ animationDelay: '.1s' }}>Priyam’s Island Adventure</h1>
      <div className="relative mt-8 w-full max-w-md" style={{ perspective: 800 }}>
        {open && (
          <div className="anim-letter relative z-10 mx-4 -mb-16 rounded-3xl border-2 border-[#ecd6a8] bg-[#fffaf0] p-7 text-left shadow-[0_10px_30px_-12px_#b9853f]" data-testid="text-letter">
            <BabaLetter />
          </div>
        )}
        <div className={open ? 'opacity-90' : 'anim-bob'}><EnvelopeArt open={open} /></div>
      </div>
      <div className="mt-8">
        {!open ? (
          <Btn tone="coral" testId="button-open-gift" onClick={() => setOpen(true)} className="px-8 text-xl"><Mail className="h-6 w-6" /> Open my gift</Btn>
        ) : (
          <Btn testId="button-enter-island" onClick={onEnter} className="anim-rise px-8 text-xl" >Enter my island</Btn>
        )}
      </div>
    </main>
  );
}

function Home({ state, go }: { state: GameState; go: (v: View) => void }) {
  const castlePlaced = Object.values(state.placements).includes('castle');
  return (
    <div className="anim-rise mx-auto max-w-3xl space-y-4" data-testid="island-home">
      <div>
        <h1 className="font-display text-3xl font-bold text-[#1d4b5c] sm:text-4xl">Priyam’s Island</h1>
        <p className="mt-1 text-base text-[#3d6b78] sm:text-lg" data-testid="text-island-subtitle">{ISLAND_SUBTITLE}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2" data-testid="home-actions">
        <Btn testId="button-explore" onClick={() => go({ name: 'explore' })} className="min-h-16 text-xl"><Compass className="h-6 w-6" /> Explore &amp; Learn</Btn>
        <Btn tone="coral" testId="button-build" onClick={() => go({ name: 'build' })} className="min-h-16 text-xl"><Hammer className="h-6 w-6" /> Build My Castle</Btn>
      </div>
      {!castlePlaced && (
        <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-[#ffe7a3] p-3" data-testid="banner-place-castle">
          <PieceArt id="castle" className="h-11 w-11 shrink-0" />
          <p className="min-w-0 flex-1 text-base font-bold text-[#1d4b5c]">Your first castle is free!</p>
          <Btn tone="coral" testId="button-place-castle" onClick={() => go({ name: 'build' })} className="px-3 text-base">Place my castle</Btn>
        </div>
      )}
      <Island placements={state.placements} />
      <p className="text-center text-sm text-[#3d6b78]" data-testid="text-setting-note">{SETTING_NOTE}</p>
    </div>
  );
}

function Explore({ state, go }: { state: GameState; go: (v: View) => void }) {
  return (
    <div className="anim-rise space-y-6">
      <BackBar go={go} />
      <div>
        <h1 className="font-display text-3xl font-bold text-[#1d4b5c] sm:text-4xl">Explore &amp; Learn</h1>
        <p className="mt-1 text-lg text-[#3d6b78]">Each new activity you finish finds you one shell. No hurry, ever.</p>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {activities.map((a, i) => {
          const done = state.completed.includes(a.id);
          return (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => go({ name: 'play', id: a.id })}
                data-testid={`button-activity-${a.id}`}
                className={`press flex w-full items-center gap-4 rounded-3xl border-2 p-4 text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b] ${done ? 'border-[#9fe0d6] bg-[#e4f7f2] shadow-[0_4px_0_#9fe0d6]' : 'border-[#ecd6a8] bg-[#fffaf0] shadow-[0_4px_0_#e2c999]'}`}
              >
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-xl font-bold ${done ? 'bg-[#178a8a] text-[#fffaf0]' : 'bg-[#fbe3ad] text-[#1d4b5c]'}`}>
                  {done ? <Check className="h-6 w-6" aria-label="Done" /> : i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-extrabold uppercase tracking-wider text-[#f07a5f]">{kindLabel[a.kind]}</span>
                  <span className="block font-display text-xl font-semibold text-[#1d4b5c]">{a.title}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function BackBar({ go, to = { name: 'home' }, label = 'Island' }: { go: (v: View) => void; to?: View; label?: string }) {
  return <Btn tone="ghost" testId="button-back" onClick={() => go(to)} className="px-4"><ArrowLeft className="h-5 w-5" /> {label}</Btn>;
}

function Play({ activity, state, onSolved, go }: { activity: Activity; state: GameState; onSolved: (id: string) => void; go: (v: View) => void }) {
  const wasDone = useRef(state.completed.includes(activity.id));
  const [picked, setPicked] = useState<number[]>([]);
  const [status, setStatus] = useState<'idle' | 'wrong' | 'right'>('idle');
  const [shakeKey, setShakeKey] = useState(0);
  const choices = activity.choices ?? [];
  const idx = activities.findIndex((a) => a.id === activity.id);
  const next = activities[idx + 1];

  const check = (answer: string[]) => {
    if (isCorrect(activity, answer)) {
      setStatus('right');
      onSolved(activity.id);
    } else {
      setStatus('wrong');
      setShakeKey((k) => k + 1);
    }
  };

  const choiceBtn = (c: string, i: number) => (
    <button
      key={`${c}-${i}`}
      type="button"
      disabled={status === 'right'}
      onClick={() => check([c])}
      data-testid={`button-choice-${i}`}
      className="press min-h-16 rounded-2xl border-2 border-[#ecd6a8] bg-[#fffaf0] px-5 py-3 font-display text-2xl font-semibold text-[#1d4b5c] shadow-[0_5px_0_#e2c999] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b] active:shadow-none disabled:opacity-60"
    >
      {c}
    </button>
  );

  return (
    <div className="anim-rise mx-auto max-w-2xl space-y-6">
      <BackBar go={go} to={{ name: 'explore' }} label="Activities" />
      <div>
        <p className="text-sm font-extrabold uppercase tracking-wider text-[#f07a5f]">{kindLabel[activity.kind]} · {idx + 1} of {activities.length}</p>
        <h1 className="font-display text-3xl font-bold text-[#1d4b5c]">{activity.title}</h1>
        <p className="mt-2 text-xl font-bold text-[#3d6b78]" data-testid="text-instruction">{activity.instruction}</p>
      </div>

      <section className="rounded-[2rem] bg-[#e4f7f2] p-5 sm:p-7">
        {activity.kind === 'picture' && activity.picture && (
          <>
            <PictureArt kind={activity.picture} className="mx-auto mb-6 h-44 w-44 sm:h-56 sm:w-56" />
            <div className="grid grid-cols-2 gap-4">{choices.map(choiceBtn)}</div>
          </>
        )}
        {activity.kind === 'missing' && (
          <>
            <p className="mb-6 text-center font-display text-3xl leading-snug text-[#1d4b5c]" data-testid="text-prompt">
              {(activity.prompt ?? '').split(/_{2,}/).map((part, i, arr) => (
                <span key={i}>{part}{i < arr.length - 1 && <span className="mx-1 inline-block min-w-20 border-b-4 border-dashed border-[#f07a5f] align-baseline">{status === 'right' ? activity.answer[0] : '\u00a0'}</span>}</span>
              ))}
            </p>
            <div className="grid grid-cols-2 gap-4">{choices.map(choiceBtn)}</div>
          </>
        )}
        {activity.kind === 'order' && (
          <>
            <div className="mb-5 flex min-h-20 flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-[#178a8a]/50 bg-[#fffaf0] p-3" data-testid="text-sentence" aria-live="polite">
              {picked.length === 0 ? <span className="px-2 text-lg text-[#3d6b78]">Tap the words below in order.</span> :
                picked.map((i) => <span key={i} className="rounded-xl bg-[#178a8a] px-3 py-2 font-display text-2xl font-semibold text-[#fffaf0]">{choices[i]}</span>)}
            </div>
            <div className="flex flex-wrap gap-3">
              {choices.map((w, i) => (
                <button key={i} type="button" disabled={picked.includes(i) || status === 'right'}
                  onClick={() => { setPicked((p) => (p.includes(i) ? p : [...p, i])); setStatus('idle'); }}
                  data-testid={`button-word-${i}`}
                  className="press min-h-14 rounded-2xl border-2 border-[#ecd6a8] bg-[#fffaf0] px-5 font-display text-2xl font-semibold text-[#1d4b5c] shadow-[0_5px_0_#e2c999] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b] active:shadow-none disabled:opacity-30">
                  {w}
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Btn tone="ghost" testId="button-undo" disabled={!picked.length || status === 'right'} onClick={() => { setPicked((p) => p.slice(0, -1)); setStatus('idle'); }}><Undo2 className="h-5 w-5" /> Undo</Btn>
              <Btn tone="ghost" testId="button-clear" disabled={!picked.length || status === 'right'} onClick={() => { setPicked([]); setStatus('idle'); }}><X className="h-5 w-5" /> Clear</Btn>
              <Btn testId="button-check" className="ml-auto" disabled={picked.length !== choices.length || status === 'right'} onClick={() => check(picked.map((i) => choices[i]))}><Check className="h-5 w-5" /> Check</Btn>
            </div>
          </>
        )}
      </section>

      <div aria-live="polite">
        {status === 'wrong' && (
          <div key={shakeKey} className="anim-shake flex gap-3 rounded-3xl bg-[#ffe7a3] p-5" data-testid="text-hint">
            <Lightbulb className="h-7 w-7 shrink-0 text-[#c2533c]" />
            <p className="text-lg font-bold text-[#1d4b5c]">Almost! {activity.hint} Try again — take your time.</p>
          </div>
        )}
        {status === 'right' && (
          <div className="anim-rise flex flex-col gap-4 rounded-3xl bg-[#178a8a] p-5 text-[#fffaf0] sm:flex-row sm:items-center" data-testid="text-success">
            <ShellIcon className="anim-bob h-14 w-14 shrink-0" />
            <p className="flex-1 font-display text-2xl font-semibold">
              {wasDone.current ? 'Yes! You remembered it. (You already found this shell.)' : 'Yes! You found a shell!'}
            </p>
            {next ? <Btn tone="sand" testId="button-next" onClick={() => go({ name: 'play', id: next.id })}>Next</Btn>
              : <Btn tone="sand" testId="button-done" onClick={() => go({ name: 'explore' })}>All activities</Btn>}
          </div>
        )}
      </div>
    </div>
  );
}

function Builder({ state, setState, go }: { state: GameState; setState: (f: (s: GameState) => GameState) => void; go: (v: View) => void }) {
  const [selected, setSelected] = useState<PieceId | 'erase' | null>(() => (Object.values(state.placements).includes('castle') ? null : 'castle'));
  const [note, setNote] = useState<string | null>(null);
  const balance = shellBalance(state);

  const onSpot = (spotId: string) => {
    if (!selected) { setNote('First pick a piece below, then tap a spot.'); return; }
    if (selected === 'erase') { setState((s) => clearSpot(s, spotId)); setNote('Spot cleared.'); return; }
    const sel = selected;
    setState((s) => placePiece(s, sel, spotId));
    setNote(`${pieces.find((p) => p.id === sel)?.name} placed!`);
  };

  const buy = (id: PieceId) => {
    setState((s) => purchasePiece(s, id));
    setSelected(id);
    setNote(`${pieces.find((p) => p.id === id)?.name} unlocked and added to your island! Tap any spot to move or add more.`);
  };

  return (
    <div className="anim-rise space-y-6">
      <BackBar go={go} />
      <div>
        <h1 className="font-display text-3xl font-bold text-[#1d4b5c] sm:text-4xl">Build My Castle</h1>
        <p className="mt-1 text-lg text-[#3d6b78]">Pick a piece, then tap a dashed circle on the sand. Your pieces can be used again and again for free.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          <Island placements={state.placements} interactive onSpot={onSpot} selectedSpotHint={!!selected && selected !== 'erase'} />
          <p className="min-h-7 text-center text-lg font-bold text-[#178a8a]" aria-live="polite" data-testid="text-builder-note">{note}</p>
        </div>
        <div className="space-y-5">
          <section className="rounded-3xl border-2 border-[#ecd6a8] bg-[#fffaf0] p-4">
            <h2 className="mb-3 font-display text-xl font-semibold text-[#1d4b5c]">My pieces</h2>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-4">
              {pieces.filter((p) => state.unlocked.includes(p.id)).map((p) => (
                <button key={p.id} type="button" onClick={() => setSelected(p.id)} aria-pressed={selected === p.id} aria-label={`Select ${p.name}`}
                  data-testid={`button-select-${p.id}`}
                  className={`press flex aspect-square min-h-14 items-center justify-center rounded-2xl border-[3px] p-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b] ${selected === p.id ? 'border-[#f07a5f] bg-[#ffe7a3]' : 'border-transparent bg-[#e4f7f2]'}`}>
                  <PieceArt id={p.id} className="h-full w-full" />
                </button>
              ))}
              <button type="button" onClick={() => setSelected('erase')} aria-pressed={selected === 'erase'} aria-label="Clear a spot"
                data-testid="button-select-erase"
                className={`press flex aspect-square min-h-14 flex-col items-center justify-center rounded-2xl border-[3px] text-xs font-extrabold text-[#1d4b5c] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b] ${selected === 'erase' ? 'border-[#f07a5f] bg-[#ffe7a3]' : 'border-transparent bg-[#f4e9d4]'}`}>
                <Eraser className="h-7 w-7" /> Clear
              </button>
            </div>
          </section>
          <section className="rounded-3xl border-2 border-[#ecd6a8] bg-[#fffaf0] p-4">
            <div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl font-semibold text-[#1d4b5c]">Shell shop</h2><ShellCount n={balance} /></div>
            <ul className="space-y-2">
              {pieces.filter((p) => p.cost > 0).map((p) => (
                <li key={p.id} data-testid={`shop-item-${p.id}`} className="flex items-center gap-3 rounded-2xl bg-[#f4e9d4]/60 p-2">
                  <PieceArt id={p.id} className="h-14 w-14 shrink-0" />
                  <span className="min-w-0 flex-1 font-display text-lg font-semibold text-[#1d4b5c]">{p.name}</span>
                  {state.unlocked.includes(p.id) ? (
                    <span data-testid={`text-owned-${p.id}`} className="shrink-0 whitespace-nowrap rounded-full bg-[#e4f7f2] px-3 py-2 font-display text-base font-semibold text-[#178a8a]">Owned ✓</span>
                  ) : (
                    <Btn tone={balance >= p.cost ? 'coral' : 'ghost'} testId={`button-buy-${p.id}`} disabled={balance < p.cost} onClick={() => buy(p.id)} className="shrink-0 px-3 text-base" label={`Unlock ${p.name} for ${p.cost} shells`}>
                      {balance < p.cost && <Lock className="h-4 w-4" />}<ShellIcon className="h-5 w-5" /> {p.cost}
                    </Btn>
                  )}
                </li>
              ))}
              {pieces.every((p) => state.unlocked.includes(p.id)) && <li className="p-2 text-lg font-bold text-[#178a8a]">You unlocked everything! Keep decorating.</li>}
            </ul>
            {balance < 2 && !pieces.every((p) => state.unlocked.includes(p.id)) && (
              <button type="button" onClick={() => go({ name: 'explore' })} data-testid="link-earn-shells" className="mt-3 text-base font-extrabold text-[#178a8a] underline underline-offset-4">Find more shells in Explore &amp; Learn</button>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default function IslandApp() {
  const [store] = useState(() => createProgressStore(() => localStorage));
  const [boot] = useState(() => store.load());
  const [state, setStateRaw] = useState<GameState>(boot.state);
  const [loadError, setLoadError] = useState<string | null>(boot.error);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [view, setView] = useState<View>({ name: 'home' });
  const [letterOpen, setLetterOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const lastState = useRef(state);

  const setState = (f: (s: GameState) => GameState) => setStateRaw(f);

  useEffect(() => {
    if (lastState.current === state || loadError) return;
    const error = store.save(state);
    setSaveError(error);
    if (!error) lastState.current = state;
    if (store.blocked) setLoadError(error);
  }, [state, store, loadError]);

  useEffect(() => {
    const changed = (event: StorageEvent) => {
      if (event.storageArea === localStorage && (event.key === STORAGE_KEY || event.key === null)) {
        setLoadError('The saved island changed in another tab or window. Try loading again before continuing so progress is not overwritten.');
      }
    };
    window.addEventListener('storage', changed);
    return () => window.removeEventListener('storage', changed);
  }, []);

  const retryLoad = () => {
    const result = store.load();
    if (!result.error) {
      lastState.current = result.state;
      setStateRaw(result.state);
      setSaveError(null);
      setView({ name: 'home' });
    }
    setLoadError(result.error);
  };

  const go = (v: View) => { setView(v); window.scrollTo({ top: 0 }); };
  const balance = shellBalance(state);
  const allDone = useMemo(() => activities.every((a) => state.completed.includes(a.id)), [state.completed]);
  const showCelebration = allDone && !state.celebrated;

  const doReset = () => {
    const r = store.reset();
    if (r.error) {
      setSaveError(r.error);
      setConfirmReset(false);
      setSettingsOpen(false);
      return;
    }
    lastState.current = r.state;
    setStateRaw(r.state);
    setLoadError(r.error);
    setSaveError(null);
    setConfirmReset(false);
    setSettingsOpen(false);
    setView({ name: 'home' });
  };

  const errorBanner = (loadError || saveError) && (
    <div role="alert" className="mx-auto mb-4 max-w-5xl rounded-2xl border-2 border-[#c2533c] bg-[#ffe1d8] p-4 font-bold text-[#7a2a1a]" data-testid="text-storage-error">
      {saveError ? `Progress could not be saved: ${saveError}` : `Saved progress could not be loaded: ${loadError}`}
    </div>
  );

  if (loadError) {
    return (
      <main className="mx-auto flex min-h-[100dvh] max-w-lg flex-col justify-center gap-5 px-5 py-10">
        <h1 className="font-display text-3xl font-bold text-[#1d4b5c]">Your saved island is protected</h1>
        <p role="alert" data-testid="text-load-error" className="text-lg text-[#3d6b78]">{loadError}</p>
        <p className="text-base text-[#3d6b78]">We won’t start a new island or replace your save while loading is blocked.</p>
        <Btn testId="button-retry-load" onClick={retryLoad}>Try loading again</Btn>
      </main>
    );
  }

  if (!state.opened) {
    return <>{errorBanner}<GiftOpening onEnter={() => setState((s) => ({ ...s, opened: true }))} /></>;
  }

  const activity = view.name === 'play' ? activities.find((a) => a.id === view.id) : undefined;

  return (
    <div className="min-h-[100dvh] overflow-x-hidden">
      <header className="sticky top-0 z-30 border-b-2 border-[#ecd6a8] bg-[#fdf3dc]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
          <button type="button" onClick={() => go({ name: 'home' })} data-testid="link-home" className="mr-auto flex items-center gap-2 rounded-xl font-display text-xl font-bold text-[#1d4b5c] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ffd36b]">
            <PieceArt id="palm" className="h-9 w-9" /> <span className="hidden sm:inline">Priyam’s Island</span>
          </button>
          <ShellCount n={balance} />
          <span className="rounded-full bg-[#e4f7f2] px-3 py-1.5 font-display text-lg font-semibold text-[#178a8a]" data-testid="text-completed-count">{state.completed.length}/{activities.length}<span className="sr-only"> activities done</span></span>
          <Btn tone="ghost" testId="button-letter" onClick={() => setLetterOpen(true)} className="min-h-11 px-3 text-base"><Mail className="h-5 w-5" /><span className="hidden sm:inline">Letter from Baba</span><span className="sr-only sm:hidden">Letter from Baba</span></Btn>
          <Btn tone="ghost" testId="button-settings" onClick={() => setSettingsOpen(true)} className="min-h-11 px-3" label="Settings"><Settings className="h-5 w-5" /></Btn>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6 sm:py-8">
        {errorBanner}
        {view.name === 'home' && <Home state={state} go={go} />}
        {view.name === 'explore' && <Explore state={state} go={go} />}
        {view.name === 'play' && activity && <Play key={activity.id} activity={activity} state={state} go={go} onSolved={(id) => setState((s) => completeActivity(s, id))} />}
        {view.name === 'build' && <Builder state={state} setState={setState} go={go} />}
      </main>

      <Dialog open={letterOpen} onOpenChange={setLetterOpen}>
        <DialogContent className="max-h-[85dvh] max-w-md overflow-y-auto rounded-3xl border-2 border-[#ecd6a8] bg-[#fffaf0]">
          <DialogTitle className="font-display text-2xl text-[#178a8a]">Letter from Baba</DialogTitle>
          <DialogDescription asChild>
            <div>
              <BabaLetter />
            </div>
          </DialogDescription>
          <Btn testId="button-close-letter" onClick={() => setLetterOpen(false)}>Back to my island</Btn>
        </DialogContent>
      </Dialog>

      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-sm rounded-3xl border-2 border-[#ecd6a8] bg-[#fffaf0]">
          <DialogTitle className="font-display text-2xl text-[#1d4b5c]">Settings</DialogTitle>
          <DialogDescription className="text-base text-[#3d6b78]">Progress is saved in this browser on this device, for this website address. Preview and published URLs have separate saves; progress does not transfer automatically.</DialogDescription>
          <Btn tone="coral" testId="button-reset" onClick={() => setConfirmReset(true)}><RotateCcw className="h-5 w-5" /> Start over</Btn>
        </DialogContent>
      </Dialog>

      <AlertDialog open={confirmReset} onOpenChange={setConfirmReset}>
        <AlertDialogContent className="rounded-3xl border-2 border-[#ecd6a8] bg-[#fffaf0]">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl text-[#1d4b5c]">Start the island over?</AlertDialogTitle>
            <AlertDialogDescription className="text-base text-[#3d6b78]">This removes all shells, finished activities, unlocked pieces and your castle. The gift will be wrapped again.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-reset" className="min-h-12 rounded-2xl text-lg">Keep my island</AlertDialogCancel>
            <AlertDialogAction data-testid="button-confirm-reset" onClick={doReset} className="min-h-12 rounded-2xl bg-[#c2533c] text-lg text-[#fffaf0] hover:bg-[#a8432e]">Yes, start over</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showCelebration} onOpenChange={(o) => { if (!o) setState((s) => ({ ...s, celebrated: true })); }}>
        <DialogContent className="max-w-md overflow-hidden rounded-3xl border-4 border-[#ffd36b] bg-[#e4f7f2] text-center">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-full">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="anim-confetti absolute top-0 h-3 w-2 rounded-sm" style={{ left: `${(i * 7.3) % 100}%`, animationDelay: `${(i % 5) * 0.4}s`, background: ['#f07a5f', '#ffd36b', '#178a8a', '#f8b4a6'][i % 4] }} />
            ))}
          </div>
          <Sparkles className="mx-auto h-10 w-10 text-[#f07a5f]" />
          <DialogTitle className="font-display text-3xl text-[#1d4b5c]">All 12 done, Priyam!</DialogTitle>
          <DialogDescription className="text-lg font-bold text-[#3d6b78]">You read every one. Your island is proud of you — and so is Baba. Keep building as long as you like.</DialogDescription>
          <Btn tone="coral" testId="button-close-celebration" onClick={() => setState((s) => ({ ...s, celebrated: true }))}>Keep playing</Btn>
        </DialogContent>
      </Dialog>
    </div>
  );
}
