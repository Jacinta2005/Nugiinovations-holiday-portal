import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/portal/Logo";
import { Button } from "@/components/ui/Button";
import { classArtSrc, classCards, classOrder, classSlug } from "@/lib/portal/class-login";

const Spark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path d="M12 1.2 14.2 9 22 11.2 14.2 13.6 12 21.6 9.8 13.6 2 11.2 9.8 9 12 1.2Z" fill="currentColor" />
  </svg>
);


const C = { x: 140, y: 108 }; 
const PLANET_R = 70;
const RING = { rx: 128, ry: 26, tilt: -14 };


const onRing = (deg: number) => {
  const t = (deg * Math.PI) / 180;
  return { x: C.x + RING.rx * Math.cos(t), y: C.y + RING.ry * Math.sin(t) };
};


const beads: [number, number][] = [
  [4, 7.5],
  [20, 4.5],
  [30, 4],
  [158, 3.5],
  [166, 4.5],
  [174, 3.5],
];

// Purple "land" patches, each with a lighter top edge like the reference art.
const patches = [
  "M74 76 C84 64 102 66 106 77 C110 88 98 93 90 91 C82 89 78 97 71 93 Z",
  "M80 126 C93 118 108 127 105 140 C102 152 90 150 84 158 C77 150 71 136 80 126 Z",
  "M153 149 C165 141 183 147 181 159 C179 171 163 168 157 174 C149 168 145 156 153 149 Z",
  "M176 66 C187 57 205 62 208 74 C200 79 192 75 186 83 C179 81 172 76 176 66 Z",
];

const Planet = () => (
  <svg viewBox="0 0 280 216" className="w-[280px] overflow-visible">
    <defs>
      <linearGradient id="planet-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#b54fd1" />
        <stop offset="100%" stopColor="#e52fff" />
      </linearGradient>
      <radialGradient id="planet-light" cx="32%" cy="26%" r="70%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
        <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>
      <clipPath id="planet-clip">
        <circle cx={C.x} cy={C.y} r={PLANET_R} />
      </clipPath>
      <clipPath id="ring-front">
        <rect x="-20" y={C.y} width="320" height="140" />
      </clipPath>
      <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.4" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter id="planet-halo" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
      {/* Gentle sway of the ring. Both halves use the same animation so they stay joined. */}
      <style>{`
        .planet-ring {
          transform-box: view-box;
          transform-origin: ${C.x}px ${C.y}px;
          animation: planet-ring-sway 7s ease-in-out infinite;
        }
        @keyframes planet-ring-sway {
          0%, 100% { transform: translateY(0) rotate(${RING.tilt}deg); }
          50% { transform: translateY(-2px) rotate(${RING.tilt + 5}deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .planet-ring { animation: none; }
        }
      `}</style>
    </defs>

    {/* Back half of the ring (the planet covers it where they overlap) */}
    <g className="planet-ring" transform={`rotate(${RING.tilt} ${C.x} ${C.y})`} filter="url(#soft-glow)">
      <ellipse cx={C.x} cy={C.y} rx={RING.rx} ry={RING.ry} fill="none" stroke="#f3d27a" strokeWidth="3" />
    </g>

    {/* Purple glow around the planet */}
    <circle cx={C.x} cy={C.y} r={PLANET_R + 4} fill="#c64bff" opacity="0.55" filter="url(#planet-halo)" />

    {/* The planet */}
    <g clipPath="url(#planet-clip)">
      <circle cx={C.x} cy={C.y} r={PLANET_R} fill="url(#planet-body)" />
      {patches.map((d) => (
        <g key={d}>
          <path d={d} fill="#e2c6f6" opacity="0.85" />
          <path d={d} fill="#8d4fe0" transform="translate(1.5 4)" />
        </g>
      ))}
      <path d="M92 50 C118 66 150 56 176 64 C190 68 200 62 208 56" fill="none" stroke="#f3a8fb" strokeWidth="1.6" opacity="0.5" />
      <path d="M150 40 C160 56 174 60 198 60" fill="none" stroke="#f3a8fb" strokeWidth="1.4" opacity="0.45" />
      <circle cx={C.x} cy={C.y} r={PLANET_R} fill="url(#planet-light)" />
    </g>
    <circle cx={C.x} cy={C.y} r={PLANET_R - 0.5} fill="none" stroke="#f6b6ff" strokeOpacity="0.35" strokeWidth="1" />

    {/* Front half of the ring, with its little moons */}
    <g className="planet-ring" transform={`rotate(${RING.tilt} ${C.x} ${C.y})`} filter="url(#soft-glow)">
      <g clipPath="url(#ring-front)">
        <ellipse cx={C.x} cy={C.y} rx={RING.rx} ry={RING.ry} fill="none" stroke="#f3d27a" strokeWidth="3" />
      </g>
      {beads.map(([deg, r]) => {
        const p = onRing(deg);
        return <circle key={deg} cx={p.x} cy={p.y} r={r} fill="#f6d98a" />;
      })}
    </g>

    <text
      textAnchor="middle"
      className="font-display font-semibold"
      fill="#ffffff"
      stroke="#6a1f8f"
      strokeOpacity="0.35"
      strokeWidth="3"
      paintOrder="stroke"
      fontSize="22"
    >
      <tspan x={C.x} y={C.y - 28}>
        Ready,
      </tspan>
      <tspan x={C.x} y={C.y - 1}>
        set, grow!
      </tspan>
    </text>
  </svg>
);

export const ClassPicker = () => (
  <div className="flex min-h-screen flex-col bg-[#f6f4ef] text-ink">
    <header className="relative overflow-hidden bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 pt-6 md:px-10 md:pt-8">
        <Logo src="/NI.png" className="h-12 px-0 md:h-14" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-32 md:px-10 md:pt-10 md:pb-40">
        <p className="inline-flex rounded-full bg-[#1c2a5c] px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-gold">
          LEARN. PLAY. DISCOVER.
        </p>
        <h1 className="mt-5 max-w-xl font-display text-5xl leading-[1.02] font-semibold md:text-7xl">
          Holiday program
          <span className="block text-gold">portal.</span>
        </h1>
        <p className="mt-4 max-w-md text-base text-white/75 md:text-lg">Your next big adventure starts with your class.</p>
        <div className="pointer-events-none absolute top-2 right-6 hidden lg:block" aria-hidden>
          <Spark className="absolute -top-1 left-12 size-7 text-gold" />
          <Spark className="absolute right-2 bottom-2 size-4 text-[#d9ccf7]" />
          <Planet />
        </div>
      </div>
    </header>

    <div className="relative z-10 mx-auto -mt-24 grid w-full max-w-6xl gap-5 px-5 md:-mt-28 md:grid-cols-3 md:px-10">
      {classOrder.map((tier) => {
        const card = classCards[tier];
        return (
          <article key={tier} className="flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_18px_40px_rgba(16,29,73,0.08)]">
            <div className={`grid h-52 place-items-center ${card.wash}`}>
              <img src={classArtSrc[card.art]} alt="" className="h-40 w-auto" />
            </div>
            <div className="flex flex-1 flex-col px-6 pt-5 pb-6">
              <h2 className="font-display text-[28px] font-semibold">{card.title}</h2>
              <p className="mt-1 text-sm text-muted">{card.tagline}</p>
              <Button
                href={`/login/${classSlug[tier]}`}
                full
                className="mt-5 h-12 justify-between rounded-full bg-ink px-5 text-white hover:bg-primary-hover"
              >
                {card.action}
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </article>
        );
      })}
    </div>

    <footer className="mx-auto mt-auto w-full max-w-6xl px-5 pt-16 pb-8 md:px-10">
      <div className="flex flex-col gap-3 border-t border-[#e6e1d6] pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>Small steps today. Big discoveries tomorrow.</p>
        <p>Need a hand? Ask your tutor.</p>
      </div>
    </footer>
  </div>
);
