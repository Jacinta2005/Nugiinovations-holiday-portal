"use client";

import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { FireStatus } from "@/lib/portal/streak";

// Outline of the little flame character: round belly, a tall tip on top and a small tip on the left.
// The three shapes share the same points; only the tips move, so the flame can morph between them.
const flame = (leftTip: string, mainCtrl: string, mainTip: string) =>
  `M24 46C14.2 46 8 39.2 8 30.6C8 23.8 11.6 18.6 ${leftTip}C15.4 17.8 16.8 20 19 21.2C18.2 14.6 ${mainCtrl} ${mainTip}C27.4 9 30.6 12.6 34.4 16.8C38 20.8 40 25.2 40 30.4C40 39.2 33.8 46 24 46Z`;

const body = flame("15.2 14.4", "21.8 8.4", "28 3.4"); // resting
const leanRight = flame("14.6 15.4", "22.8 7.6", "29.8 2.2"); // tip stretches up and right, left tip dips
const leanLeft = flame("15.8 12.8", "21 9", "26.4 4.6"); // tip settles left, left tip flares up
const tallFlick = flame("15 14", "22.2 7", "28.4 1.6"); // quick tall flick

// Uneven timing so it reads as a living flame rather than a loop.
const flameShapes = [body, leanRight, tallFlick, body, leanLeft, body].join(";");
const flameTimes = "0;0.18;0.34;0.52;0.78;1";

/** True when the user has asked their device for less motion. */
const useReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
};

/** The flame mascot. Earned days are full colour and flicker like fire; days still to come are faded grey. */
export const StreakFire = ({ status, label, index = 0 }: { status: FireStatus; label: string; index?: number }) => {
  const earned = status === "done" || status === "active";
  // Each fire needs its own gradient ids, because there are seven on the page (and seven more in the modal).
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const reducedMotion = useReducedMotion();
  const animate = earned && !reducedMotion;
  // Start each fire at a different point in its flicker so neighbours never move in step.
  const begin = `${-(index * 0.37).toFixed(2)}s`;

  return (
    <span className="flex flex-col items-center gap-1">
      <svg
        viewBox="0 0 48 54"
        className={cn(
          "size-9 overflow-visible sm:size-11",
          earned ? (status === "active" ? "streak-fire-active" : "streak-fire-flicker") : "streak-fire-waiting",
        )}
        style={earned ? { animationDelay: begin } : undefined}
        aria-hidden
      >
        <defs>
          <radialGradient id={`${uid}-fill`} cx="50%" cy="66%" r="62%">
            <stop offset="0%" stopColor="#ffc24a" />
            <stop offset="55%" stopColor="#ff8a1f" />
            <stop offset="100%" stopColor="#f4511e" />
          </radialGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe08a" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffe08a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Arms */}
        <path d="M9.4 32.5 5 37.6M38.6 32.5 43 37.6" stroke="#f0641e" strokeWidth="1.8" strokeLinecap="round" />
        {/* Legs and feet */}
        <path d="M20 45.2v5.4M28 45.2v5.4" stroke="#f0641e" strokeWidth="1.8" strokeLinecap="round" />
        <ellipse cx="18.6" cy="51.2" rx="2.6" ry="1.2" fill="#f0641e" />
        <ellipse cx="29.4" cy="51.2" rx="2.6" ry="1.2" fill="#f0641e" />

        {/* Body with a warm glow in the belly */}
        <path d={body} fill={`url(#${uid}-fill)`}>
          {animate && (
            <animate
              attributeName="d"
              values={flameShapes}
              keyTimes={flameTimes}
              dur="1.9s"
              begin={begin}
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1;0.45 0 0.55 1"
            />
          )}
        </path>
        <ellipse cx="24" cy="36" rx="11" ry="8.5" fill={`url(#${uid}-glow)`}>
          {animate && (
            <animate attributeName="opacity" values="1;0.65;0.95;0.75;1" dur="1.3s" begin={begin} repeatCount="indefinite" />
          )}
        </ellipse>
        <path d="M14.6 21.8c-1.8 2.6-2.8 5-2.8 7.8" stroke="#fff3d6" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" fill="none" />

        {/* Eyebrows */}
        <path d="M15.8 21.8q2.6-1.8 5 -.4M27.2 21.4q2.4-1.4 5 .4" stroke="#8a2d0c" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        {/* Eyes: white, big brown pupils, sparkle */}
        <circle cx="19" cy="28.4" r="5" fill="#fff" />
        <circle cx="29" cy="28.4" r="5" fill="#fff" />
        <circle cx="19.6" cy="29.2" r="3.4" fill="#6b2a10" />
        <circle cx="29.6" cy="29.2" r="3.4" fill="#6b2a10" />
        <circle cx="20.9" cy="27.7" r="1.3" fill="#fff" />
        <circle cx="30.9" cy="27.7" r="1.3" fill="#fff" />
        <circle cx="18.6" cy="30.6" r="0.6" fill="#fff" />
        <circle cx="28.6" cy="30.6" r="0.6" fill="#fff" />

        {/* Open smile with a tongue */}
        <path d="M19.2 35.4q4.8 6.2 9.6 0Z" fill="#7a2310" />
        <path d="M21.6 38.3q2.4-1.6 4.8 0q-2.4 1.6-4.8 0Z" fill="#ff8a6a" />
      </svg>
      <span className={cn("text-xs font-semibold", earned ? "text-[#d26a12]" : "text-subtle")}>{label}</span>
    </span>
  );
};

export const StreakFireRow = ({ days }: { days: { key: string; label: string; status: FireStatus }[] }) => (
  <div className="flex items-end justify-between gap-1">
    {days.map((day, index) => (
      <StreakFire key={day.key} status={day.status} label={day.label} index={index} />
    ))}
  </div>
);
