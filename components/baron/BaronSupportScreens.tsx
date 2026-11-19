"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { BaronPageHeader, BaronPrimaryButton } from "@/components/baron/BaronControls";
import { Pixel, type PixelPose } from "@/components/baron/Pixel";
import { FunComputer } from "@/components/baron/FunComputer";
import { ConfettiBurst } from "@/components/baron/ConfettiBurst";
import { playBaronSfx, stopBaronCheer, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { speakBaron, stopBaronSpeech, type BaronSpeakStyle } from "@/lib/portal/baron-speak";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { cn } from "@/lib/utils";

type StretchId = PixelPose;
type Phase = "pick" | "instruct" | "countdown" | "go" | "cheer";

type StretchDef = {
  id: StretchId;
  label: string;
  icon: "circle" | "star" | "leaf" | "eyes";
  /** Full task instruction — spoken completely before countdown. */
  speak: string;
  action: "tap" | "hold" | "breathe" | "blink";
  /** Short cues spoken during the stretch (TTS-friendly, no ellipsis). */
  beats: string[];
  duration: number;
};

const stretches: StretchDef[] = [
  {
    id: "reach",
    label: "Reach up",
    icon: "circle",
    speak: "Reach up high with Pixel. Tap the big button when your hands are up.",
    action: "tap",
    beats: ["Arms up.", "Higher.", "Keep reaching.", "Hold the stretch."],
    duration: 5000,
  },
  {
    id: "wiggle",
    label: "Wiggle fingers",
    icon: "star",
    speak: "Wiggle your fingers, and tap along with Pixel.",
    action: "tap",
    beats: ["Wiggle.", "Fingers.", "Keep wiggling.", "Almost there."],
    duration: 5000,
  },
  {
    id: "rest",
    label: "Rest your eyes",
    icon: "eyes",
    speak: "Rest your eyes. Tap when you close them. Then tap when you open.",
    action: "blink",
    beats: ["Get ready.", "Close your eyes and tap.", "Keep resting.", "Open gently and tap."],
    duration: 5200,
  },
  {
    id: "breathe",
    label: "Breathe easy",
    icon: "leaf",
    speak: "Breathe with Pixel. Hold the big button as you breathe in and out.",
    action: "breathe",
    beats: ["Breathe in.", "Hold.", "Breathe out.", "Nice and calm."],
    duration: 6500,
  },
];

const TAPS_NEEDED = 6;
const BLINKS_NEEDED = 2;

const StretchIcon = ({ kind, className }: { kind: StretchDef["icon"]; className?: string }) => {
  if (kind === "circle") {
    return (
      <svg viewBox="0 0 24 24" className={cn("size-7", className)} fill="none" aria-hidden>
        <circle cx="12" cy="12" r="8" stroke="#263451" strokeWidth="2.5" />
      </svg>
    );
  }
  if (kind === "star") return <img src="/baron/icons/star.svg" alt="" className={cn("size-7", className)} />;
  if (kind === "eyes") {
    return (
      <svg viewBox="0 0 28 16" className={cn("h-5 w-8", className)} fill="none" aria-hidden>
        <ellipse cx="7" cy="8" rx="5" ry="6" stroke="#263451" strokeWidth="2.2" />
        <ellipse cx="21" cy="8" rx="5" ry="6" stroke="#263451" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={cn("size-7", className)} fill="none" aria-hidden>
      <path d="M12 4 C 16 8, 18 12, 12 20 C 6 12, 8 8, 12 4 Z" stroke="#263451" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 8 V 16" stroke="#263451" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};

export const BaronBreakView = () => {
  const { progress } = useBaronLearning();
  const volume = progress.settings.volume;
  const readAloud = progress.settings.readAloud;

  const [done, setDone] = useState<StretchId[]>([]);
  const [phase, setPhase] = useState<Phase>("pick");
  const [activeId, setActiveId] = useState<StretchId | null>(null);
  const [count, setCount] = useState(3);
  const [beat, setBeat] = useState("");
  const [taps, setTaps] = useState(0);
  const [holdPct, setHoldPct] = useState(0);
  const [combo, setCombo] = useState(0);
  const [cheerKey, setCheerKey] = useState(0);
  const [starsEarned, setStarsEarned] = useState(0);

  const followRef = useRef(false);
  const holding = useRef(false);
  const holdTimer = useRef<number | null>(null);
  const doneRef = useRef<StretchId[]>([]);
  const startStretchRef = useRef<(id: StretchId) => void>(() => undefined);
  const speechGen = useRef(0);
  const finishingRef = useRef(false);

  const active = stretches.find((s) => s.id === activeId) || null;
  const allDone = done.length >= stretches.length;
  const pose = phase === "go" || phase === "cheer" ? activeId ?? undefined : undefined;

  useEffect(() => {
    doneRef.current = done;
  }, [done]);

  useEffect(() => () => stopBaronSpeech(), []);

  const clearHold = () => {
    holding.current = false;
    if (holdTimer.current) {
      window.clearTimeout(holdTimer.current);
      holdTimer.current = null;
    }
  };

  /** Speak only when read-aloud is on; always invokes onEnd so flow keeps moving. */
  const speakLine = useCallback(
    (text: string, style: BaronSpeakStyle, onEnd?: () => void) => {
      if (!readAloud) {
        onEnd?.();
        return;
      }
      const gen = speechGen.current;
      speakBaron(text, volume, {
        chime: false,
        style,
        onEnd: () => {
          if (speechGen.current !== gen) return;
          onEnd?.();
        },
      });
    },
    [readAloud, volume],
  );

  const finishStretch = useCallback(
    (id: StretchId) => {
      // Only cheer AFTER the stretch — never while guide cues are still speaking
      if (finishingRef.current) return;
      finishingRef.current = true;
      clearHold();

      // Invalidate guide/countdown loops and cut any in-progress cue immediately
      speechGen.current += 1;
      stopBaronSpeech();
      stopBaronCheer();

      setDone((prev) => {
        const next = prev.includes(id) ? prev : [...prev, id];
        doneRef.current = next;
        return next;
      });
      const completedAll = doneRef.current.length >= stretches.length;
      setPhase("cheer");
      setBeat("You did it!");
      setCheerKey((k) => k + 1);
      setStarsEarned((s) => s + 1);
      unlockBaronAudio();

      let settled = false;
      const afterCheer = () => {
        if (settled) return;
        settled = true;
        finishingRef.current = false;
        setPhase("pick");
        setActiveId(null);
        setTaps(0);
        setHoldPct(0);
        setCombo(0);
        setBeat("");

        if (!followRef.current) return;
        const remaining = stretches.filter((s) => !doneRef.current.includes(s.id));
        if (remaining.length) {
          window.setTimeout(() => startStretchRef.current(remaining[0].id), 400);
        } else {
          followRef.current = false;
          speakLine("Stretch break complete. Great job.", "cheer");
        }
      };

      // Brief gap so the last guide line is fully gone before the cheer
      window.setTimeout(() => {
        playBaronSfx(completedAll ? "celebrate" : "success");
        speakLine(completedAll ? "You did it! Great job!" : "You did it.", "cheer", () => {
          window.setTimeout(afterCheer, 400);
        });
      }, 220);
      window.setTimeout(afterCheer, 3200);
    },
    [speakLine],
  );

  const startStretch = useCallback(
    (id: StretchId) => {
      const stretch = stretches.find((s) => s.id === id);
      if (!stretch) return;
      finishingRef.current = false;
      speechGen.current += 1;
      const gen = speechGen.current;
      stopBaronSpeech();
      stopBaronCheer();
      unlockBaronAudio();
      playBaronSfx("click-soft");
      setActiveId(id);
      setPhase("instruct");
      setCount(3);
      setTaps(0);
      setHoldPct(0);
      setCombo(0);
      setBeat(stretch.label);

      let began = false;
      const beginCountdown = () => {
        if (began || speechGen.current !== gen) return;
        began = true;
        setCount(3);
        setBeat("3");
        setPhase("countdown");
      };

      // Calm guide voice during the task — no cheer SFX/voice until finishStretch
      speakLine(stretch.speak, "task", beginCountdown);
      // Fallback if onEnd never fires (paced for slower stretch voice)
      window.setTimeout(beginCountdown, Math.min(12000, 2800 + stretch.speak.length * 75));
    },
    [speakLine],
  );

  useEffect(() => {
    startStretchRef.current = startStretch;
  }, [startStretch]);

  const speakLineRef = useRef(speakLine);
  speakLineRef.current = speakLine;
  const finishStretchRef = useRef(finishStretch);
  finishStretchRef.current = finishStretch;

  /** Wait for a line to finish (or a safety timeout) before continuing. */
  const speakAndWait = useCallback((text: string, style: BaronSpeakStyle = "playful", waitMs = 2200) => {
    return new Promise<void>((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        resolve();
      };
      speakLineRef.current(text, style, finish);
      window.setTimeout(finish, waitMs);
    });
  }, []);

  // Countdown 3-2-1-Go — each number waits to finish before the next (no overlap / skip bug)
  useEffect(() => {
    if (phase !== "countdown" || !activeId) return;

    let cancelled = false;
    const gen = speechGen.current;
    const stretch = stretches.find((s) => s.id === activeId);

    const run = async () => {
      const steps: { n: number; say: string }[] = [
        { n: 3, say: "Three" },
        { n: 2, say: "Two" },
        { n: 1, say: "One" },
      ];

      for (const step of steps) {
        if (cancelled || speechGen.current !== gen) return;
        setCount(step.n);
        setBeat(String(step.n));
        playBaronSfx("click-soft");
        await speakAndWait(step.say, "task", 1800);
        // Small pause so numbers don't slam together
        await new Promise((r) => window.setTimeout(r, 280));
      }

      if (cancelled || speechGen.current !== gen) return;
      setCount(0);
      setBeat("Go!");
      playBaronSfx("tap");
      await speakAndWait("Go", "task", 1400);

      if (cancelled || speechGen.current !== gen) return;
      setPhase("go");
      setBeat(stretch?.beats[0] || "Go!");
    };

    void run();
    return () => {
      cancelled = true;
      stopBaronSpeech();
    };
  }, [phase, activeId, speakAndWait]);

  // Speak each beat cue during the stretch — calm guide voice only (no cheer style)
  useEffect(() => {
    if (phase !== "go" || !active) return;

    let cancelled = false;
    const gen = speechGen.current;
    const stretchId = active.id;
    const lines = active.beats;

    const run = async () => {
      for (let i = 0; i < lines.length; i += 1) {
        if (cancelled || speechGen.current !== gen) return;
        setBeat(lines[i]);
        await speakAndWait(lines[i], "task", 2800);
        if (i < lines.length - 1) {
          await new Promise((r) => window.setTimeout(r, 350));
        }
      }
      if (cancelled || speechGen.current !== gen) return;
      await new Promise((r) => window.setTimeout(r, 400));
      if (cancelled || speechGen.current !== gen) return;
      finishStretchRef.current(stretchId);
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [phase, active, speakAndWait]);

  const onPlayPadDown = () => {
    if (phase !== "go" || !active || finishingRef.current) return;
    unlockBaronAudio();

    if (active.action === "tap") {
      playBaronSfx("tap");
      setCombo((c) => c + 1);
      setTaps((t) => {
        const next = t + 1;
        if (next >= TAPS_NEEDED) finishStretch(active.id);
        return next;
      });
      return;
    }

    if (active.action === "breathe" || active.action === "hold") {
      holding.current = true;
      playBaronSfx("click-soft");
      const tick = () => {
        if (!holding.current) return;
        setHoldPct((p) => {
          const next = Math.min(100, p + 2.6);
          if (next >= 100) {
            holding.current = false;
            finishStretch(active.id);
          }
          return next;
        });
        holdTimer.current = window.setTimeout(tick, 40);
      };
      tick();
      return;
    }

    if (active.action === "blink") {
      playBaronSfx("click-soft");
      setCombo((c) => c + 1);
      setTaps((t) => {
        const next = t + 1;
        if (next >= BLINKS_NEEDED) finishStretch(active.id);
        return next;
      });
    }
  };

  const onPlayPadUp = () => clearHold();

  const ringPct =
    phase === "go" && active
      ? active.action === "tap"
        ? (taps / TAPS_NEEDED) * 100
        : active.action === "blink"
          ? (taps / BLINKS_NEEDED) * 100
          : active.action === "breathe" || active.action === "hold"
            ? holdPct
            : 0
      : phase === "cheer"
        ? 100
        : 0;

  const stretchBusy = phase === "instruct" || phase === "countdown" || phase === "go" || phase === "cheer";

  /** Figma positions — spread wide around Pixel, not a side column. */
  const linkSlots: Record<StretchId, string> = {
    reach: "left-[2%] top-[18%] sm:left-[6%] sm:top-[16%] md:left-[10%] md:top-[14%]",
    wiggle: "left-[4%] top-[58%] sm:left-[8%] sm:top-[56%] md:left-[12%] md:top-[54%]",
    breathe: "right-[2%] top-[18%] sm:right-[6%] sm:top-[16%] md:right-[10%] md:top-[14%]",
    rest: "right-[3%] top-[58%] sm:right-[8%] sm:top-[56%] md:right-[12%] md:top-[54%]",
  };

  const linkBounceDelay: Record<StretchId, string> = {
    reach: "[animation-delay:0s]",
    breathe: "[animation-delay:0.35s]",
    wiggle: "[animation-delay:0.7s]",
    rest: "[animation-delay:1.05s]",
  };

  const renderStretchLink = (s: StretchDef) => {
    const completed = done.includes(s.id);
    const isLive = activeId === s.id && phase !== "pick";
    const stackIcon = s.id !== "rest";
    const invite = phase === "pick" && !completed && !allDone;
    return (
      <button
        key={s.id}
        type="button"
        disabled={stretchBusy}
        onClick={() => {
          followRef.current = false;
          startStretch(s.id);
        }}
        className={cn(
          "group absolute z-20",
          invite && "baron-interactive",
          linkSlots[s.id],
          stretchBusy && !isLive && "pointer-events-none opacity-30",
        )}
        aria-label={s.label}
      >
        <span
          className={cn(
            "baron-display flex gap-1.5 text-[15px] font-semibold leading-tight sm:gap-2 sm:text-lg md:text-xl",
            stackIcon ? "flex-col items-center" : "flex-row items-center",
            invite && "baron-bounce-soft",
            invite && linkBounceDelay[s.id],
            completed && "text-[var(--baron-midnight)]/50",
            isLive && "text-[var(--baron-blueberry)]",
            !completed && !isLive && "text-[var(--baron-midnight)]",
          )}
        >
          {completed ? (
            <img src="/baron/icons/check.svg" alt="" className="size-5 sm:size-6" />
          ) : (
            <StretchIcon kind={s.icon} className="size-5 opacity-90 sm:size-6" />
          )}
          <span
            className={cn(
              "relative whitespace-nowrap pb-1 transition-[color]",
              completed && "line-through decoration-[var(--baron-midnight)]/25",
            )}
          >
            {s.label}
            <span
              className={cn(
                "absolute inset-x-0 bottom-0 h-[2px] rounded-full transition-opacity",
                isLive && "bg-[var(--baron-blueberry)] opacity-100",
                invite && "bg-[var(--baron-midnight)]/35 opacity-100 baron-twinkle",
                invite && linkBounceDelay[s.id],
                completed && "bg-[var(--baron-mint)] opacity-60",
                !invite && !isLive && !completed && "bg-[var(--baron-midnight)]/20 opacity-100",
                "group-hover:bg-[var(--baron-midnight)] group-hover:opacity-100",
              )}
              aria-hidden
            />
          </span>
        </span>
      </button>
    );
  };

  return (
    <div className="relative z-10 flex flex-1 flex-col gap-2 md:gap-3">
      <BaronPageHeader
        title="Stretch with Pixel"
        backHref="/student"
        speakStyle="task"
        speakText="Stretch with Pixel. Pick a stretch. Listen to each task, then move along."
      />

      {phase !== "pick" || combo > 2 ? (
        <div className="relative mx-auto flex w-full max-w-xl flex-col items-center gap-1">
          {phase !== "pick" ? (
            <div className="flex w-full items-center gap-3">
              <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-[var(--baron-midnight)] bg-white/90">
                <div
                  className="h-full rounded-full bg-[var(--baron-mint)] transition-all duration-500"
                  style={{ width: `${(done.length / stretches.length) * 100}%` }}
                />
              </div>
              <span className="flex shrink-0 items-center gap-1 text-sm font-black">
                <img src="/baron/icons/star.svg" alt="" className="size-5" />
                {starsEarned}
              </span>
              <span className="shrink-0 text-sm font-black">
                {done.length}/{stretches.length}
              </span>
            </div>
          ) : null}
          {combo > 2 && phase === "go" ? (
            <p className="baron-display text-sm font-semibold text-[var(--baron-midnight)]/80">Keep going ×{combo}</p>
          ) : null}
        </div>
      ) : null}

      <div className="relative mx-auto min-h-0 w-full max-w-5xl flex-1">
        <div className="relative h-full min-h-[520px] overflow-hidden md:min-h-[600px]">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <img src="/baron/scenery/hill-distant.svg" alt="" className="absolute bottom-[16%] left-[-14%] h-[58%] w-[75%] max-w-none object-cover" />
            <img src="/baron/scenery/hill-meadow.svg" alt="" className="absolute bottom-[10%] right-[-12%] h-[62%] w-[78%] max-w-none object-cover" />
            <img src="/baron/scenery/shore.svg" alt="" className="absolute bottom-0 left-[-8%] h-[40%] w-[116%] max-w-none object-cover" />
            <img src="/baron/scenery/trail.svg" alt="" className="absolute bottom-[3%] left-0 h-[18%] w-full object-contain opacity-90" />
            <img src="/baron/scenery/tree-1.svg" alt="" className="absolute bottom-[28%] left-1 h-[24%] w-auto" />
            <img src="/baron/scenery/tree-1.svg" alt="" className="absolute bottom-[24%] right-2 h-[22%] w-auto" />
            <img src="/baron/scenery/tree-2.svg" alt="" className="absolute bottom-[14%] right-[12%] h-[16%] w-auto" />
            <img src="/baron/scenery/flower.svg" alt="" className="baron-bounce-soft absolute bottom-[9%] left-[8%] h-12 w-auto" />
            <img src="/baron/scenery/flower.svg" alt="" className="baron-bounce-soft absolute bottom-[12%] left-[26%] h-11 w-auto [animation-delay:0.4s]" />
            <img src="/baron/scenery/flower.svg" alt="" className="baron-bounce-soft absolute bottom-[10%] right-[20%] h-12 w-auto [animation-delay:0.8s]" />
            <img src="/baron/devices/computer.svg" alt="" className="absolute bottom-[7%] left-[12%] size-11 opacity-90" />
            <img src="/baron/devices/mouse.svg" alt="" className="absolute bottom-[6%] right-[14%] size-12 opacity-90 md:size-14" />
          </div>

          {(phase === "cheer" || allDone) && (
            <ConfettiBurst
              active
              count={phase === "cheer" ? 40 : 56}
              replayKey={cheerKey}
              withCheer={false}
            />
          )}

          {/* Spread stretch links around Pixel */}
          {stretches.map((s) => renderStretchLink(s))}

          {/* Pixel + standing pad + dashed halo */}
          <div className="absolute inset-x-0 top-[22%] z-10 flex flex-col items-center md:top-[20%]">
            {(phase === "instruct" || phase === "countdown" || phase === "go" || phase === "cheer") && (
              <p
                className={cn(
                  "baron-display mb-2 max-w-[min(92%,420px)] rounded-full bg-white/95 px-5 py-2 text-center font-semibold shadow-[0_4px_0_rgba(38,52,81,0.1)]",
                  phase === "instruct" && "bg-[var(--baron-blueberry)]/90 text-base md:text-lg",
                  phase === "countdown" && "min-w-[72px] text-4xl md:text-5xl",
                  phase === "go" && "text-xl md:text-2xl",
                  phase === "cheer" && "bg-[var(--baron-sunshine)] text-xl md:text-2xl",
                )}
              >
                {phase === "instruct"
                  ? active?.speak || "Listen…"
                  : phase === "countdown" && count > 0
                    ? count
                    : beat || active?.label}
              </p>
            )}

            <div className="relative flex flex-col items-center">
              {/* Dashed white arc over Pixel (Figma halo) */}
              <svg
                className="pointer-events-none absolute left-1/2 top-[-6%] z-0 h-[58%] w-[92%] -translate-x-1/2 md:top-[-8%]"
                viewBox="0 0 200 100"
                aria-hidden
              >
                <path
                  d="M 18 78 A 82 70 0 0 1 182 78"
                  fill="none"
                  stroke="white"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray="10 12"
                  opacity="0.95"
                />
              </svg>
              <img src="/baron/pixel/twinkles.svg" alt="" className="pointer-events-none absolute -left-6 top-2 z-20 h-10 w-auto md:h-12" />
              <img src="/baron/pixel/twinkles.svg" alt="" className="pointer-events-none absolute -right-4 top-6 z-20 h-8 w-auto rotate-12 md:h-10" />
              <Pixel
                key={`${activeId ?? "idle"}-${phase === "go" ? "go" : "idle"}`}
                size="lg"
                interactive={false}
                sound={false}
                pose={pose}
                onActivate={() => {
                  if (phase === "pick") {
                    const next = stretches.find((s) => !done.includes(s.id));
                    if (next) startStretch(next.id);
                  } else if (phase === "go") {
                    onPlayPadDown();
                    onPlayPadUp();
                  }
                }}
                className="relative z-10 !h-[200px] !w-[216px] md:!h-[248px] md:!w-[268px]"
              />
              {/* Standing pad under feet */}
              <svg
                className="pointer-events-none relative z-0 -mt-1 h-10 w-40 md:-mt-2 md:h-12 md:w-48"
                viewBox="0 0 200 40"
                aria-hidden
              >
                <ellipse cx="100" cy="22" rx="86" ry="13" fill="#BCEBD5" stroke="#263451" strokeWidth="2.5" />
                {phase !== "pick" ? (
                  <ellipse
                    cx="100"
                    cy="22"
                    rx="86"
                    ry="13"
                    fill="none"
                    stroke="#64A98C"
                    strokeWidth="4"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={`${Math.max(0, Math.min(100, ringPct))} 100`}
                    className="transition-[stroke-dasharray] duration-150"
                  />
                ) : null}
              </svg>
            </div>

            {phase === "go" && active ? (
              <button
                type="button"
                className={cn(
                  "baron-interactive mt-3 flex min-h-[68px] w-[min(92%,360px)] select-none items-center justify-center rounded-[28px] border-[3px] border-[var(--baron-midnight)] px-4 py-3 text-center shadow-[0_6px_0_0_var(--baron-shadow)] active:translate-y-1 active:shadow-none",
                  active.action === "tap" && "bg-[var(--baron-blueberry)]",
                  active.action === "breathe" && "bg-[var(--baron-mint)]",
                  active.action === "blink" && "bg-[var(--baron-sunshine)]",
                  active.action === "hold" && "bg-[#FFD6C1]",
                )}
                onPointerDown={(e) => {
                  e.preventDefault();
                  onPlayPadDown();
                }}
                onPointerUp={onPlayPadUp}
                onPointerLeave={onPlayPadUp}
                onPointerCancel={onPlayPadUp}
              >
                <span className="baron-display text-lg font-semibold md:text-xl">
                  {active.action === "tap" && `Tap with me! ${taps}/${TAPS_NEEDED}`}
                  {active.action === "breathe" && (holdPct < 45 ? "Hold — breathe in" : "Keep holding — out")}
                  {active.action === "blink" &&
                    (taps === 0 ? "Tap when you close" : taps === 1 ? "Tap when you open" : "Nice resting!")}
                  {active.action === "hold" && `Hold! ${Math.round(holdPct)}%`}
                </span>
              </button>
            ) : null}

            {allDone && phase === "pick" ? (
              <p className="baron-display mt-3 rounded-full bg-[var(--baron-sunshine)] px-4 py-2 text-lg font-semibold shadow-sm">
                Stretch break complete! +{starsEarned} stars
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pb-1">
        {allDone && phase === "pick" ? (
          <BaronPrimaryButton
            className="w-[220px]"
            onClick={() => {
              unlockBaronAudio();
              playBaronSfx("sparkle");
              followRef.current = false;
              setDone([]);
              doneRef.current = [];
              setStarsEarned(0);
            }}
          >
            Stretch again
          </BaronPrimaryButton>
        ) : null}
        <BaronPrimaryButton
          href="/student"
          className="w-[240px] max-w-full"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx(allDone ? "celebrate" : "success");
          }}
        >
          Back to play
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

export const BaronOfflineView = () => (
  <div className="flex flex-1 flex-col gap-6">
    <BaronPageHeader
      title="Offline"
      backHref="/student"
      speakText="You are offline. Check your connection, then tap Try again. You can still draw while you wait."
    />
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
      <div className="relative w-full max-w-xl overflow-hidden rounded-[36px] border-[3px] border-[var(--baron-midnight)] bg-white p-8 text-center shadow-[0_5px_0_0_var(--baron-shadow)]">
        <img src="/baron/scenery/cloud-2.svg" alt="" className="mx-auto h-12 opacity-70" />
        <FunComputer size="md" className="mx-auto mt-4" />
        <p className="baron-display mt-4 text-[22px] font-semibold">No connection</p>
        <p className="mt-2 font-extrabold text-[#788295]">
          Check the Wi‑Fi, then try again. Or doodle with Pixel while you wait.
        </p>
        <div className="mt-6 flex justify-center">
          <Pixel size="md" />
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <BaronPrimaryButton
          href="/student"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("click-primary");
          }}
        >
          Try again
        </BaronPrimaryButton>
        <BaronPrimaryButton
          href="/student/lessons/hello-computer/draw-computer"
          sound="soft"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("pop");
          }}
        >
          Draw while you wait
        </BaronPrimaryButton>
      </div>
    </div>
  </div>
);
