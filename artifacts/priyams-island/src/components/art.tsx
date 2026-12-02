import type { PieceId } from '@/lib/game';

const INK = '#1d4b5c';

export function PieceArt({ id, className }: { id: PieceId; className?: string }) {
  const common = { viewBox: '0 0 100 100', className, 'aria-hidden': true } as const;
  switch (id) {
    case 'castle':
      return (
        <svg {...common}>
          <ellipse cx="50" cy="92" rx="40" ry="6" fill="#c99a5b" opacity=".45" />
          <path d="M14 90V48h10v-8h8v8h8V40h8v8h4v-8h8v8h8v-8h8v8h0v42z" fill="#f2c77e" stroke="#b9853f" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M34 90V34h-4v-8h8v6h6v-6h8v6h6v-6h8v8h-4v56" fill="#f6d391" stroke="#b9853f" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M42 90V74a8 8 0 0 1 16 0v16z" fill="#8a5a2b" />
          <rect x="44" y="44" width="5" height="8" rx="2.5" fill="#8a5a2b" />
          <rect x="52" y="44" width="5" height="8" rx="2.5" fill="#8a5a2b" />
          <circle cx="22" cy="66" r="2" fill="#d9a85d" /><circle cx="78" cy="70" r="2" fill="#d9a85d" />
        </svg>
      );
    case 'tower':
      return (
        <svg {...common}>
          <ellipse cx="50" cy="92" rx="24" ry="5" fill="#c99a5b" opacity=".45" />
          <path d="M32 90L36 34h28l4 56z" fill="#f6d391" stroke="#b9853f" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M30 36L50 8l20 28z" fill="#f07a5f" stroke="#c2533c" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="45" y="48" width="10" height="14" rx="5" fill="#8a5a2b" />
          <path d="M36 74h28" stroke="#d9a85d" strokeWidth="2" strokeDasharray="4 4" />
        </svg>
      );
    case 'flag':
      return (
        <svg {...common}>
          <ellipse cx="40" cy="92" rx="16" ry="4" fill="#c99a5b" opacity=".45" />
          <path d="M28 90h24l-4-12H32z" fill="#f2c77e" stroke="#b9853f" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 78V12" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <path className="anim-sway" d="M42 14c12-4 20 6 34 2v24c-14 4-22-6-34-2z" fill="#f07a5f" stroke="#c2533c" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="58" cy="26" r="5" fill="#ffe7a3" />
        </svg>
      );
    case 'shells':
      return (
        <svg {...common}>
          <ellipse cx="50" cy="88" rx="38" ry="6" fill="#c99a5b" opacity=".4" />
          <ShellShape x={16} y={50} s={0.42} fill="#f8b4a6" />
          <ShellShape x={44} y={40} s={0.5} fill="#ffe1c2" />
          <path d="M70 84c-6 0-8-10 2-18 8-6 18 4 12 12-3 4-8 6-14 6z" fill="#f4d8ef" stroke="#b77aa5" strokeWidth="2.5" />
        </svg>
      );
    case 'palm':
      return (
        <svg {...common}>
          <ellipse cx="54" cy="93" rx="22" ry="4" fill="#c99a5b" opacity=".45" />
          <path d="M52 92c2-24 0-46-6-62" stroke="#9b6a3a" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M52 92c2-24 0-46-6-62" stroke="#c89663" strokeWidth="2" strokeDasharray="3 6" fill="none" />
          <g className="anim-sway">
            <path d="M46 30C34 18 18 20 8 30c14-4 26-2 38 0z" fill="#2fa37a" />
            <path d="M46 30C56 14 74 12 90 22c-16 0-30 2-44 8z" fill="#3cb98a" />
            <path d="M46 30C40 40 28 50 22 64c8-14 16-24 24-34z" fill="#2fa37a" />
            <path d="M46 30c10 6 22 18 26 32-6-12-16-22-26-32z" fill="#269069" />
            <path d="M46 30C44 18 48 8 58 4c-6 8-10 16-12 26z" fill="#3cb98a" />
          </g>
          <circle cx="44" cy="32" r="4" fill="#7a4e26" /><circle cx="50" cy="33" r="4" fill="#8a5a2b" />
        </svg>
      );
    case 'turtle':
      return (
        <svg {...common}>
          <ellipse cx="50" cy="88" rx="30" ry="5" fill="#c99a5b" opacity=".45" />
          <TurtleShape />
        </svg>
      );
    case 'boat':
      return (
        <svg {...common}>
          <ellipse cx="50" cy="90" rx="38" ry="5" fill="#2bb5b0" opacity=".45" />
          <BoatShape />
        </svg>
      );
  }
}

function ShellShape({ x, y, s, fill }: { x: number; y: number; s: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M50 90L12 40C20 12 80 12 88 40z" fill={fill} stroke="#c0705e" strokeWidth="5" strokeLinejoin="round" />
      <path d="M50 88L30 26M50 88L50 18M50 88L70 26M50 88L18 42M50 88L82 42" stroke="#c0705e" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 90h20l-4 8H44z" fill={fill} stroke="#c0705e" strokeWidth="5" strokeLinejoin="round" />
    </g>
  );
}

function TurtleShape() {
  return (
    <g>
      <ellipse cx="22" cy="54" rx="10" ry="8" fill="#7ccf9c" stroke="#2e7d5b" strokeWidth="2.5" />
      <circle cx="19" cy="52" r="1.8" fill={INK} />
      <path d="M34 36l-8-10M34 70l-8 10M70 36l8-10M70 70l8 10" stroke="#2e7d5b" strokeWidth="8" strokeLinecap="round" />
      <path d="M34 36l-8-10M34 70l-8 10M70 36l8-10M70 70l8 10" stroke="#7ccf9c" strokeWidth="4" strokeLinecap="round" />
      <path d="M84 53l8 2" stroke="#2e7d5b" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="54" cy="53" rx="28" ry="22" fill="#3a9e74" stroke="#2e7d5b" strokeWidth="2.5" />
      <path d="M54 33l10 10-4 14H48l-4-14zM48 57l-8 12M60 57l8 12M44 43l-14 4M64 43l14 4" fill="#57b98a" stroke="#2e7d5b" strokeWidth="2" strokeLinejoin="round" />
    </g>
  );
}

function BoatShape() {
  return (
    <g>
      <path d="M50 12v58" stroke={INK} strokeWidth="3" />
      <path d="M53 14c16 12 22 30 22 50H53z" fill="#fff6e2" stroke="#c9b48a" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M47 22c-10 10-16 24-18 42h18z" fill="#f07a5f" stroke="#c2533c" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 70h76l-10 16H22z" fill="#2c6f8a" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M18 76h64" stroke="#ffe7a3" strokeWidth="3" />
    </g>
  );
}

export function PictureArt({ kind, className }: { kind: 'shell' | 'wave' | 'boat' | 'turtle'; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={`A picture of a ${kind}`}>
      <rect width="100" height="100" rx="18" fill="#dff6f2" />
      {kind === 'shell' && <ShellShape x={18} y={16} s={0.64} fill="#ffd2bd" />}
      {kind === 'wave' && (
        <g>
          <path d="M6 66c14-34 46-48 66-30 10 9 6 22-4 20 4-10-8-14-14-6-8 10-2 24 12 24H6z" fill="#2bb5b0" stroke="#1d7f8a" strokeWidth="3" strokeLinejoin="round" />
          <path d="M6 86c10-6 20-6 30 0s20 6 30 0 20-6 28 0v8H6z" fill="#7fd8d2" />
          <circle cx="78" cy="22" r="9" fill="#ffd36b" />
        </g>
      )}
      {kind === 'boat' && <g transform="translate(0 4)"><BoatShape /><path d="M6 90c10-4 20-4 30 0s20 4 30 0 20-4 28 0" stroke="#2bb5b0" strokeWidth="3" fill="none" /></g>}
      {kind === 'turtle' && <TurtleShape />}
    </svg>
  );
}

export function ShellIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <ShellShape x={0} y={0} s={1} fill="#ffd2bd" />
    </svg>
  );
}

/** The central island scene. Pieces/spots are layered on top by the Island component. */
export function IslandScene() {
  return (
    <svg viewBox="0 0 1000 700" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="sea" cx="50%" cy="55%" r="70%">
          <stop offset="0" stopColor="#5fe0d4" />
          <stop offset=".55" stopColor="#25b5b4" />
          <stop offset="1" stopColor="#13839a" />
        </radialGradient>
        <radialGradient id="sand" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#fbe3ad" />
          <stop offset="1" stopColor="#eec27c" />
        </radialGradient>
      </defs>
      <rect width="1000" height="700" fill="url(#sea)" />
      <g className="anim-wave" stroke="#c9fbf3" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".7">
        <path d="M40 60q20-14 40 0t40 0" /><path d="M820 80q20-14 40 0t40 0" />
        <path d="M60 640q20-14 40 0t40 0" /><path d="M860 620q20-14 40 0t40 0" />
        <path d="M430 40q20-14 40 0t40 0" />
      </g>
      <path d="M500 95C760 90 975 200 965 380S780 680 500 672 20 580 32 380 240 100 500 95z" fill="#8ee9de" opacity=".7" />
      <path className="anim-wave" d="M500 120C740 116 945 215 935 382S760 652 500 645 58 560 66 382 260 124 500 120z" fill="none" stroke="#f4fffb" strokeWidth="9" strokeDasharray="30 18" opacity=".85" />
      <path d="M500 140C730 136 920 225 910 384S750 630 500 624 86 548 94 384 270 144 500 140z" fill="url(#sand)" stroke="#e2ad62" strokeWidth="4" />
      <g fill="#e0ae69" opacity=".55">
        <circle cx="300" cy="300" r="4" /><circle cx="680" cy="260" r="3" /><circle cx="760" cy="470" r="4" /><circle cx="230" cy="480" r="3" /><circle cx="520" cy="560" r="4" /><circle cx="420" cy="230" r="3" />
      </g>
      <g transform="translate(110 150)">
        <path d="M30 120c4-40 0-70-10-96" stroke="#9b6a3a" strokeWidth="10" strokeLinecap="round" fill="none" />
        <g className="anim-sway"><path d="M20 24C2 6-22 8-36 22c20-6 38-4 56 2zM20 24C34 2 60 0 80 14c-22-2-42 2-60 10zM20 24c14 10 30 26 34 44-8-16-20-30-34-44zM20 24C12 38-2 50-10 68 2 50 12 38 20 24z" fill="#2fa37a" /></g>
      </g>
      <g transform="translate(830 170) scale(-.85 .85)">
        <path d="M30 120c4-40 0-70-10-96" stroke="#9b6a3a" strokeWidth="10" strokeLinecap="round" fill="none" />
        <g className="anim-sway"><path d="M20 24C2 6-22 8-36 22c20-6 38-4 56 2zM20 24C34 2 60 0 80 14c-22-2-42 2-60 10zM20 24c14 10 30 26 34 44-8-16-20-30-34-44z" fill="#3cb98a" /></g>
      </g>
      <g transform="translate(900 40)"><circle r="34" fill="#ffd36b" /><circle r="46" fill="#ffd36b" opacity=".25" /></g>
    </svg>
  );
}

export function EnvelopeArt({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 320 220" className="w-full" aria-hidden="true">
      <rect x="10" y="40" width="300" height="170" rx="16" fill="#f6d391" stroke="#b9853f" strokeWidth="4" />
      <path d="M10 200l130-80q20-12 40 0l130 80" fill="#f2c77e" stroke="#b9853f" strokeWidth="4" strokeLinejoin="round" />
      <path d="M14 56l146 90 146-90" fill="none" stroke="#b9853f" strokeWidth="3" opacity=".4" />
      <g style={{ transformOrigin: '160px 44px', transformBox: 'view-box', transition: 'transform .7s ease', transform: open ? 'rotateX(180deg)' : 'none' }}>
        <path d="M14 44l146 100L306 44z" fill="#fbe3ad" stroke="#b9853f" strokeWidth="4" strokeLinejoin="round" />
      </g>
      {!open && (
        <g transform="translate(160 132)">
          <circle r="26" fill="#f07a5f" stroke="#c2533c" strokeWidth="3" />
          <g transform="translate(-14 -16) scale(.28)"><ShellShape x={0} y={0} s={1} fill="#ffe1c2" /></g>
        </g>
      )}
    </svg>
  );
}
