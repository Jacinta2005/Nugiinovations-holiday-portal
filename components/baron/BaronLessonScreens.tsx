"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getBaronLesson,
  stagePath,
  type BaronLessonStageId,
} from "@/lib/portal/baron-curriculum";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import {
  BaronPageHeader,
  BaronPrimaryButton,
  BaronSecondaryButton,
  BaronSpeakerButton,
  BaronTaskNarrator,
  ProgressStep,
} from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { FunComputer } from "@/components/baron/FunComputer";
import { ConfettiBurst } from "@/components/baron/ConfettiBurst";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { speakBaron } from "@/lib/portal/baron-speak";
import { cn } from "@/lib/utils";
import type { BaronChild } from "@/lib/portal/baron-content";

const lesson = getBaronLesson("hello-computer");

const stageOrder = lesson.stages.map((s) => s.id);

export const MeetTheComputerView = () => {
  const { stageState, currentStage, progress } = useBaronLearning();
  const stones = Array.from({ length: 15 }, (_, i) => i);
  const unlocked = Math.min(15, progress.completedStages.length * 3 + 1);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader
        title="Meet the Computer"
        backHref="/student/adventure"
        speakText={`${lesson.title}. ${lesson.stages[0].prompt} Tap Continue lesson when you are ready.`}
      />
      <div className="relative z-10 grid flex-1 gap-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white/90 p-5">
          <p className="baron-display mb-4 text-2xl font-semibold">{lesson.title}</p>
          <div className="relative min-h-[320px] rounded-[24px] bg-[var(--baron-mint)]/40 p-4">
            <div className="flex flex-wrap gap-3">
              {stones.map((stone) => (
                <div
                  key={stone}
                  className={cn(
                    "flex size-12 items-center justify-center rounded-full border-2 border-[var(--baron-midnight)] font-black",
                    stone < unlocked ? "bg-[var(--baron-sunshine)]" : "bg-[#e6e9ef] opacity-50",
                  )}
                >
                  {stone + 1}
                </div>
              ))}
            </div>
            <Pixel size="sm" className="mt-6" />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {lesson.stages.slice(0, 4).map((stage) => (
              <ProgressStep key={stage.id} label={stage.title} state={stageState(stage.id as never)} />
            ))}
          </div>
          <div className="mt-4 flex justify-center">
            <BaronPrimaryButton href={stagePath(lesson.id, (progress.lessonComplete ? "you-did-it" : currentStage) as never)}>
              {progress.lessonComplete ? "You did it!" : "Continue lesson"}
            </BaronPrimaryButton>
          </div>
        </div>
        <div className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-5">
          <p className="baron-display text-2xl font-semibold">Picture words</p>
          <div className="mt-4 grid gap-3">
            {lesson.pictureWords.slice(0, 4).map((word) => (
              <div key={word.id} className="rounded-[20px] border-2 border-[var(--baron-pebble)] bg-white p-3">
                <p className="font-black text-lg">{word.label}</p>
                <p className="text-sm font-bold text-[#788295]">{word.hint}</p>
              </div>
            ))}
          </div>
          <Link
            href="/student/picture-words"
            className="baron-btn-secondary mt-4 inline-flex w-full"
            onClick={() => {
              unlockBaronAudio();
              playBaronSfx("pages");
            }}
          >
            Open picture words
          </Link>
        </div>
      </div>
    </div>
  );
};

/** 15 stepping-stone islands — serpentine path like the Figma map. */
const ADVENTURE_ISLANDS = [
  { n: 1, href: "/student/lessons/hello-computer/watch", label: "Watch" },
  { n: 2, href: "/student/lessons/hello-computer/tap-computer", label: "Tap" },
  { n: 3, href: "/student/lessons/hello-computer/draw-computer", label: "Draw" },
  { n: 4, href: "/student/lessons/hello-computer/star-time", label: "Star" },
  { n: 5, href: "/student/treasure-trail", label: "Trail" },
  { n: 6, href: "/student/lessons/hello-computer/quiz", label: "Quiz" },
  { n: 7, href: "/student/lessons/hello-computer/you-did-it", label: "You did it" },
  { n: 8, href: "/student/certificate", label: "Certificate" },
  { n: 9, href: "/student/activities/mouse-meadow", label: "Mouse meadow" },
  { n: 10, href: "/student/activities/keyboard-cove", label: "Keyboard & space" },
  { n: 11, href: "/student/activities/safety-garden", label: "Safety garden" },
  { n: 12, href: "/student/picture-words", label: "Picture words" },
  { n: 13, href: "/student/creations", label: "Creations" },
  { n: 14, href: "/student/chest", label: "Treasures" },
  { n: 15, href: "/student/together", label: "Garden" },
] as const;

export const IslandAdventureView = ({ child }: { child: BaronChild }) => {
  const router = useRouter();
  const { progress } = useBaronLearning();

  // Complete island N → unlock N+1. adventureIsland = highest finished.
  const completed = Math.min(15, Math.max(0, progress.adventureIsland || 0));
  const playHere = Math.min(15, completed + 1);

  const islandState = (n: number): "finished" | "play" | "locked" => {
    if (n <= completed) return "finished";
    if (n === playHere) return "play";
    return "locked";
  };

  const gridOrder = [
    [1, 2, 3, 4, 5],
    [10, 9, 8, 7, 6],
    [11, 12, 13, 14, 15],
  ];

  return (
    <div
      className="relative -mx-4 -mb-4 flex min-h-[calc(100dvh-2rem)] flex-1 flex-col overflow-hidden px-3 md:-mx-8 md:-mb-8 md:min-h-[calc(100dvh-4rem)] md:px-6"
      style={{ background: "#B6C5FF" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -right-10 -top-16 size-52 rounded-full bg-[var(--baron-sunshine)] md:size-72" />
        <div className="absolute -bottom-24 -right-12 size-60 rounded-full bg-[var(--baron-sunshine)] md:size-80" />
        <img src="/baron/scenery/cloud-1.svg" alt="" className="absolute left-[3%] top-[10%] h-12 opacity-95 md:h-20" />
        <img src="/baron/scenery/cloud-2.svg" alt="" className="absolute left-[30%] top-[6%] h-10 opacity-90 md:h-14" />
        <img src="/baron/scenery/cloud-1.svg" alt="" className="absolute right-[24%] top-[14%] h-11 opacity-85 md:h-16" />
        {[20, 38, 56, 74].map((top) => (
          <svg key={top} className="absolute left-[4%] w-[92%] opacity-40" style={{ top: `${top}%` }} viewBox="0 0 400 24" fill="none">
            <path d="M0 12 Q 50 2 100 12 T 200 12 T 300 12 T 400 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ))}
      </div>

      <div className="relative z-10 shrink-0 pt-1">
        <BaronPageHeader
          title="Our island adventure"
          backHref="/student"
          speakText={`${child.name}, this map tracks your lessons. Checks are finished. The yellow island is play here. Locks are coming next.`}
          autoSpeak={false}
        />
      </div>

      <div className="relative z-10 flex shrink-0 flex-wrap items-center justify-center gap-6 py-1 text-base font-black text-[var(--baron-midnight)] md:gap-12 md:text-lg">
        <span className="flex items-center gap-2">
          <span className="inline-block size-4 rotate-45 rounded-[2px] bg-[var(--baron-mint-border)]" />
          Finished
        </span>
        <span className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-[7px] border-2 border-[var(--baron-midnight)] bg-[#D6DBFF]">
            <img src="/baron/icons/pointer.svg" alt="" className="size-3.5" />
          </span>
          Play here
        </span>
        <span className="flex items-center gap-2">
          <img src="/baron/scenery/cloud-1.svg" alt="" className="h-6 w-10 object-contain" />
          Coming next
        </span>
      </div>

      {/* Map fills remaining viewport between legend and footer */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] min-h-0 flex-1 flex-col justify-center py-2">
        <svg
          className="pointer-events-none absolute left-[2%] top-[8%] h-[78%] w-[96%]"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M9 12 H91 Q96 12 96 18 V30 Q96 36 91 36 H9 Q4 36 4 42 V54 Q4 60 9 60 H91"
            fill="none"
            stroke="white"
            strokeWidth="1.4"
            strokeDasharray="2.4 2.2"
            strokeLinecap="round"
            opacity="0.95"
          />
        </svg>

        <div className="relative grid h-full min-h-[420px] grid-rows-3 content-between gap-y-[clamp(1.5rem,4.5vh,3.5rem)] py-2 md:min-h-[520px]">
          {gridOrder.map((row, rowIndex) => (
            <div key={rowIndex} className="grid grid-cols-5 items-center justify-items-center gap-x-[clamp(0.25rem,1.5vw,1.25rem)]">
              {row.map((n) => {
                const island = ADVENTURE_ISLANDS[n - 1];
                const state = islandState(n);
                const open = state !== "locked";
                return (
                  <button
                    key={n}
                    type="button"
                    disabled={!open}
                    aria-label={`${island.label}, island ${n}, ${state}`}
                    onClick={() => {
                      unlockBaronAudio();
                      if (!open) {
                        playBaronSfx("lock");
                        return;
                      }
                      playBaronSfx(state === "finished" ? "sparkle" : "map");
                      router.push(island.href);
                    }}
                    className={cn(
                      "relative flex w-[clamp(4.75rem,14vw,8.5rem)] flex-col items-center",
                      open ? "baron-interactive" : "cursor-default",
                    )}
                  >
                    {state === "finished" ? (
                      <img
                        src="/baron/icons/star.svg"
                        alt=""
                        className="absolute -right-1 -top-2 z-20 size-5 md:-right-2 md:-top-3 md:size-7"
                      />
                    ) : null}

                    <div
                      className={cn(
                        "relative w-full rounded-[50%] border-[3px] border-[var(--baron-midnight)] pt-[78%] md:border-[4px]",
                        state === "play"
                          ? "bg-[#F0C85A] shadow-[0_0_0_10px_rgba(255,218,120,0.5)]"
                          : "bg-[#E8E4D4]",
                      )}
                    >
                      <div
                        className={cn(
                          "absolute inset-x-[5%] bottom-[20%] top-0 flex items-center justify-center rounded-[50%] border-[3px] border-[var(--baron-midnight)] md:border-[4px]",
                          state === "play" ? "bg-[var(--baron-sunshine)]" : "bg-[var(--baron-mint)]",
                        )}
                      >
                        <div className="flex size-[clamp(2.25rem,5.5vw,3.25rem)] items-center justify-center rounded-[12px] border-[3px] border-[var(--baron-midnight)] bg-[#D6DBFF] md:rounded-[14px]">
                          {state === "finished" ? (
                            <img src="/baron/icons/check.svg" alt="" className="size-[55%]" />
                          ) : state === "play" ? (
                            <img src="/baron/icons/pointer.svg" alt="" className="size-[55%]" />
                          ) : (
                            <img src="/baron/icons/lock.svg" alt="" className="size-[55%] opacity-80" />
                          )}
                        </div>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "mt-1 text-[clamp(0.95rem,2.2vw,1.35rem)] font-black leading-none",
                        state === "locked" ? "text-[var(--baron-midnight)]/30" : "text-[var(--baron-midnight)]",
                      )}
                    >
                      {n}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex shrink-0 items-end justify-center gap-3 pb-4 md:gap-4 md:pb-5">
        <Pixel size="sm" interactive={false} className="!h-[88px] !w-[96px] md:!h-[110px] md:!w-[118px]" />
        <p className="baron-display pb-2 text-xl font-semibold text-[var(--baron-midnight)] md:pb-3 md:text-[24px]">
          Choose an island
        </p>
      </div>
    </div>
  );
};

const TAP_CHOICES = [
  { id: "computer", label: "Computer", icon: "/baron/devices/computer.svg", correct: true, fun: true },
  { id: "mouse", label: "Mouse", icon: "/baron/devices/mouse.svg", correct: false, fun: false },
  { id: "keyboard", label: "Keyboard", icon: "/baron/icons/keyboard.svg", correct: false, fun: false },
  { id: "book", label: "Book", icon: "/baron/icons/book.svg", correct: false, fun: false },
  { id: "butterfly", label: "Butterfly", icon: "/baron/icons/butterfly.svg", correct: false, fun: false },
  { id: "circle", label: "Circle", icon: "/baron/icons/circle-outline.svg", correct: false, fun: false },
  { id: "hat", label: "Hat", icon: "/baron/icons/hat.svg", correct: false, fun: false },
  { id: "chest", label: "Chest", icon: "/baron/icons/chest.svg", correct: false, fun: false },
] as const;

export const TapComputerView = () => {
  const router = useRouter();
  const { completeStage, canEnter, stageState, progress } = useBaronLearning();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"idle" | "success" | "retry">("idle");
  const [earnedStar, setEarnedStar] = useState(false);
  const doneRef = useRef(false);

  const prompt = "Tap the Computer. Find the friendly computer and tap it.";

  useEffect(() => {
    if (!canEnter("tap-computer" as never) && !canEnter("play" as never)) {
      router.replace(stagePath(lesson.id, "watch"));
    }
  }, [canEnter, router]);

  const onPick = (id: string, correct: boolean) => {
    if (doneRef.current) return;
    unlockBaronAudio();
    setSelectedId(id);

    if (!correct) {
      playBaronSfx("error-soft");
      setFeedback("retry");
      speakBaron("Try again. Look together.", progress.settings.volume, { chime: false, style: "task" });
      return;
    }

    playBaronSfx("success");
    setFeedback("success");
    setEarnedStar(true);
    doneRef.current = true;
    completeStage("tap-computer" as never, {
      stars: 1,
      sticker: "computer",
      word: "tap",
      creation: "Tap a computer",
    });
    speakBaron("You did it! Computer!", progress.settings.volume, { chime: false, style: "cheer" });
  };

  const starFilled =
    earnedStar ||
    progress.completedStages.includes("tap-computer") ||
    progress.completedStages.includes("play");

  return (
    <div className="relative z-10 flex flex-1 flex-col gap-3 md:gap-4">
      {/* Header */}
      <div className="relative flex h-[56px] w-full items-center">
        <BaronSecondaryButton href={stagePath(lesson.id, "watch")} className="relative z-10 w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="pointer-events-none absolute inset-x-0 text-center baron-display text-2xl font-semibold text-[var(--baron-midnight)] md:text-[28px]">
          Tap the Computer
        </h1>
        <div className="relative z-10 ml-auto">
          <BaronSpeakerButton />
        </div>
        <BaronTaskNarrator text={prompt} onceKey="tap-the-computer" />
      </div>

      {/* Progress + stars */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex flex-1 flex-wrap justify-center gap-3 md:gap-5">
          <ProgressStep label="Watch" state={stageState("watch")} />
          <ProgressStep label="Play" state={stageState("tap-computer")} />
          <ProgressStep label="Do" state={stageState("draw-computer")} />
          <ProgressStep label="Star" state={stageState("star-time")} />
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-2 shadow-[0_3px_0_rgba(38,52,81,0.06)]">
          {[0, 1, 2].map((i) => (
            <img
              key={i}
              src="/baron/icons/star.svg"
              alt=""
              className={cn("size-7 md:size-8", i === 0 && starFilled ? "opacity-100" : "opacity-35")}
            />
          ))}
        </div>
      </div>

      {/* Grid + Pixel */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center gap-3 md:gap-6">
        <div className="grid w-full max-w-[640px] grid-cols-4 gap-3 md:gap-4">
          {TAP_CHOICES.map((choice) => {
            const selected = selectedId === choice.id;
            const correctPick = selected && choice.correct;
            const wrongPick = selected && !choice.correct;
            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => onPick(choice.id, choice.correct)}
                disabled={feedback === "success" && !choice.correct}
                className={cn(
                  "baron-interactive aspect-square rounded-[24px] border-[3px] border-[var(--baron-midnight)] bg-white p-2 shadow-[0_4px_0_0_rgba(38,52,81,0.08)] md:rounded-[28px] md:p-3",
                  correctPick && "bg-[var(--baron-sunshine)] shadow-[0_5px_0_0_var(--baron-shadow)]",
                  wrongPick && "bg-[var(--baron-peach)]",
                )}
                aria-label={choice.label}
              >
                <span className="flex h-full w-full items-center justify-center">
                  {choice.fun ? (
                    <FunComputer size="sm" interactive={false} />
                  ) : (
                    <img src={choice.icon} alt="" className="size-[68%] max-h-16 object-contain md:size-[72%] md:max-h-20" />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative hidden shrink-0 sm:block">
          <span
            className="baron-display absolute -left-1 top-2 text-3xl font-semibold text-[var(--baron-midnight)] md:-left-2 md:text-4xl"
            aria-hidden
          >
            ?
          </span>
          <Pixel size="md" interactive={false} className="!h-[160px] !w-[170px] md:!h-[200px] md:!w-[212px]" />
        </div>
      </div>

      {/* Pass / fail feedback — only one shows based on the pick */}
      <div className="flex min-h-[72px] flex-col items-center justify-end gap-3 pb-1">
        {feedback === "success" ? (
          <>
            <div className="flex min-h-[64px] w-full max-w-md items-center gap-3 rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-mint)] px-4 py-3 shadow-[0_4px_0_0_rgba(38,52,81,0.08)]">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white">
                <img src="/baron/icons/sparkle-burst.svg" alt="" className="size-6" />
              </span>
              <div className="leading-tight">
                <p className="baron-display text-lg font-semibold md:text-xl">You did it!</p>
                <p className="text-sm font-extrabold text-[var(--baron-midnight)]/80">Computer!</p>
              </div>
            </div>
            <BaronPrimaryButton
              className="w-[280px] max-w-full"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx("click-primary");
                router.push(stagePath(lesson.id, "draw-computer"));
              }}
            >
              Next: Draw a computer
            </BaronPrimaryButton>
          </>
        ) : null}

        {feedback === "retry" ? (
          <div className="flex min-h-[64px] w-full max-w-md items-center gap-3 rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-peach)] px-4 py-3 shadow-[0_4px_0_0_rgba(38,52,81,0.08)]">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white">
              <img src="/baron/icons/refresh.svg" alt="" className="size-6" />
            </span>
            <div className="leading-tight">
              <p className="baron-display text-lg font-semibold md:text-xl">Try again</p>
              <p className="text-sm font-extrabold text-[var(--baron-midnight)]/80">Look together</p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const DrawComputerView = () => {
  const router = useRouter();
  const { completeStage, stageState } = useBaronLearning();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [hasMarks, setHasMarks] = useState(false);
  const canvasW = 720;
  const canvasH = 420;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#263451";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const clearBoard = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    unlockBaronAudio();
    playBaronSfx("click-soft");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#263451";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    setHasMarks(false);
  };

  return (
    <div className="flex flex-1 flex-col gap-3">
      <BaronPageHeader
        title="Draw a computer"
        backHref={stagePath(lesson.id, "tap-computer")}
        speakText="Draw a computer. Use your finger or mouse on the white board. When you are finished, tap I did it!"
        autoSpeak={false}
      />

      {/* Figma progress: Watch · Play · Do · Star */}
      <div className="relative z-10 flex flex-wrap justify-center gap-3 md:gap-5">
        <ProgressStep label="Watch" state={stageState("watch")} />
        <ProgressStep label="Play" state={stageState("tap-computer")} />
        <ProgressStep label="Do" state={stageState("draw-computer")} />
        <ProgressStep label="Star" state={stageState("star-time")} />
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4">
        <div className="relative flex w-full max-w-5xl items-end justify-center px-1 md:px-2">
          {/* Drawing kid on the left — reaches toward the board */}
          <img
            src="/baron/illustrations/drawing-kid.svg"
            alt=""
            className="pointer-events-none absolute bottom-8 left-0 z-20 w-[88px] object-contain sm:static sm:mb-8 sm:w-[130px] md:mb-10 md:w-[170px] lg:w-[190px]"
          />

          {/* Peach base + white drawing board (matches Figma board-on-platform) */}
          <div className="relative z-10 mx-auto w-full max-w-[420px] sm:max-w-[480px] md:max-w-[560px]">
            <div className="absolute -inset-x-2 bottom-0 top-6 rounded-[26px] bg-[var(--baron-peach)] sm:-inset-x-4 sm:top-8 sm:rounded-[32px]" />
            <div className="relative rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-white p-2 shadow-[0_5px_0_0_var(--baron-shadow)] sm:rounded-[28px] sm:p-3">
              <canvas
                ref={canvasRef}
                width={canvasW}
                height={canvasH}
                className="aspect-[720/420] w-full touch-none rounded-[16px] bg-white sm:rounded-[20px]"
                onPointerDown={(e) => {
                  const ctx = canvasRef.current?.getContext("2d");
                  if (!ctx) return;
                  unlockBaronAudio();
                  setDrawing(true);
                  const p = pos(e);
                  ctx.beginPath();
                  ctx.moveTo(p.x, p.y);
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  if (!drawing) return;
                  const ctx = canvasRef.current?.getContext("2d");
                  if (!ctx) return;
                  const p = pos(e);
                  ctx.lineTo(p.x, p.y);
                  ctx.stroke();
                  setHasMarks(true);
                }}
                onPointerUp={() => setDrawing(false)}
                onPointerCancel={() => setDrawing(false)}
              />
            </div>
            <div className="relative z-10 mt-2 flex justify-end">
              <button type="button" onClick={clearBoard} className="text-sm font-black underline opacity-80">
                Clear board
              </button>
            </div>
          </div>

          {/* Pixel waving on the right */}
          <div className="pointer-events-none absolute bottom-6 right-0 z-20 sm:static sm:mb-6 md:mb-8">
            <Pixel
              size="sm"
              interactive={false}
              className="!h-[110px] !w-[118px] sm:!h-[150px] sm:!w-[160px] md:!h-[200px] md:!w-[210px]"
            />
          </div>
        </div>

        <BaronPrimaryButton
          className="w-[220px] md:w-[260px]"
          disabled={!hasMarks}
          sound="success"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("success");
            completeStage("draw-computer" as never, {
              stars: 1,
              word: "draw",
              creation: "Draw a computer",
              hat: "party",
            });
            router.push(stagePath(lesson.id, "star-time"));
          }}
        >
          I did it!
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

export const StarTimeView = () => {
  const router = useRouter();
  const { completeStage, progress } = useBaronLearning();
  const [claimed, setClaimed] = useState(
    progress.completedStages.includes("star-time" as never) || progress.completedStages.includes("star" as never),
  );
  const [burst, setBurst] = useState(false);

  const claim = () => {
    if (claimed) return;
    unlockBaronAudio();
    playBaronSfx("star");
    completeStage("star-time" as never, { stars: 2, sticker: "star", hat: "party" });
    setClaimed(true);
    setBurst(true);
  };

  return (
    <div className="relative z-10 flex flex-1 flex-col">
      <BaronPageHeader
        title="Star time!"
        backHref={stagePath(lesson.id, "draw-computer")}
        speakText="Star time! One discovery. Brilliant! Collect your star and new hat, then tap Next."
      />

      {burst ? <ConfettiBurst active count={56} /> : null}

      <div className="relative mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-6 px-1 py-2">
        <div className="flex w-full flex-col items-center gap-6 md:flex-row md:items-center md:justify-center md:gap-8 lg:gap-10">
          <Pixel size="lg" className="!h-[200px] !w-[212px] md:!h-[240px] md:!w-[254px]" />

          <button
            type="button"
            onClick={claim}
            aria-label={claimed ? "Star collected" : "Collect your star"}
            className={cn(
              "baron-interactive relative flex size-[220px] shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] shadow-[0_6px_0_0_var(--baron-shadow)] md:size-[260px]",
              !claimed && "baron-bounce-soft",
            )}
          >
            <div className="flex size-[88px] items-center justify-center rounded-full border-[3px] border-[var(--baron-midnight)] bg-white md:size-[100px]">
              <img src="/baron/icons/star.svg" alt="" className="size-12 md:size-14" />
            </div>
            <p className="mt-3 text-sm font-extrabold text-[var(--baron-midnight)] md:text-base">One discovery</p>
            <p className="baron-display text-[28px] font-semibold text-[var(--baron-midnight)] md:text-[34px]">
              Brilliant!
            </p>
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="flex size-[120px] items-center justify-center rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] shadow-[0_5px_0_0_var(--baron-shadow)] md:size-[136px] md:rounded-[32px]">
              <img src="/baron/icons/hat.svg" alt="" className="size-16 md:size-[72px]" />
            </div>
            <p className="baron-display text-lg font-semibold text-[var(--baron-midnight)] md:text-xl">New hat!</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pb-2 pt-1 md:gap-4">
        <button
          type="button"
          onClick={claim}
          disabled={claimed}
          className={cn(
            "baron-btn-primary min-w-[132px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)]",
            claimed && "pointer-events-none opacity-60",
          )}
        >
          {claimed ? "Collected" : "Collect"}
          <img src="/baron/icons/star.svg" alt="" className="size-5" />
        </button>
        <BaronPrimaryButton
          className="min-w-[132px]"
          disabled={!claimed}
          onClick={() => router.push(stagePath(lesson.id, "quiz"))}
        >
          Next
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

/** Standalone review game — not part of the Hello Computer lesson sequence. */
export const TreasureTrailView = () => {
  const { completeStage } = useBaronLearning();

  const trailStops = [
    { id: "computer", n: 1, icon: "/baron/devices/computer.svg", label: "Computer" },
    { id: "mouse", n: 2, icon: "/baron/devices/mouse.svg", label: "Mouse" },
    { id: "keyboard", n: 3, icon: "/baron/icons/keyboard.svg", label: "Keyboard" },
    { id: "pencil", n: 4, icon: "/baron/icons/pencil.svg", label: "Pencil" },
    { id: "chest", n: 5, icon: "/baron/icons/chest.svg", label: "Chest" },
  ] as const;

  /** Even S-curve in the upper band — leaves clear room for Pixel below */
  const stopSpots = [
    { left: "8%", top: "22%" },
    { left: "28%", top: "14%" },
    { left: "48%", top: "24%" },
    { left: "68%", top: "12%" },
    { left: "88%", top: "20%" },
  ];

  const challenges = [
    { id: 1, prompt: "Find the computer", answer: "computer", options: ["computer", "flower", "chest"] },
    { id: 2, prompt: "Find the mouse", answer: "mouse", options: ["star", "mouse", "flower"] },
    { id: 3, prompt: "Find the keyboard", answer: "keyboard", options: ["keyboard", "star", "computer"] },
    { id: 4, prompt: "Find the treasure", answer: "chest", options: ["mouse", "pencil", "chest"] },
  ];
  const icons: Record<string, string> = {
    computer: "/baron/devices/computer.svg",
    mouse: "/baron/devices/mouse.svg",
    keyboard: "/baron/icons/keyboard.svg",
    pencil: "/baron/icons/pencil.svg",
    star: "/baron/icons/star.svg",
    chest: "/baron/icons/chest.svg",
    flower: "/baron/icons/flower.svg",
  };

  const [mode, setMode] = useState<"map" | "play">("map");
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState<"ok" | "no" | null>(null);
  const challenge = challenges[Math.min(step, challenges.length - 1)];
  const finished = step >= challenges.length;

  const stopState = (index: number): "done" | "current" | "locked" => {
    if (finished) return "done";
    if (mode === "map") {
      if (index === 0) return "current";
      return "locked";
    }
    if (index < step) return "done";
    if (index === step && index < 4) return "current";
    if (index === 4) return step >= 4 ? "current" : "locked";
    return "locked";
  };

  const awardRun = () => {
    completeStage("treasure-trail" as never, {
      stars: 1,
      sticker: "chest",
      word: "star",
      creation: "Treasure trail",
    });
  };

  const resetRun = () => {
    setMode("map");
    setStep(0);
    setFeedback(null);
  };

  const TrailBackdrop = ({ children }: { children: ReactNode }) => (
    <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col">
      {/* Sits on WorldScenery — rich hills/shore/trees, no flat card fill */}
      <div className="relative flex min-h-[460px] flex-1 flex-col overflow-hidden md:min-h-[520px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <img src="/baron/scenery/hill-distant.svg" alt="" className="absolute bottom-[18%] left-[-14%] h-[58%] w-[75%] max-w-none object-cover opacity-95" />
          <img src="/baron/scenery/hill-meadow.svg" alt="" className="absolute bottom-[12%] right-[-12%] h-[62%] w-[78%] max-w-none object-cover" />
          <img src="/baron/scenery/shore.svg" alt="" className="absolute bottom-0 left-[-8%] h-[42%] w-[116%] max-w-none object-cover" />
          <img src="/baron/scenery/trail.svg" alt="" className="absolute bottom-[4%] left-0 h-[20%] w-full object-contain opacity-90" />
          <img src="/baron/scenery/tree-1.svg" alt="" className="absolute bottom-[30%] left-1 h-[26%] w-auto" />
          <img src="/baron/scenery/tree-1.svg" alt="" className="absolute bottom-[26%] right-2 h-[24%] w-auto" />
          <img src="/baron/scenery/tree-2.svg" alt="" className="absolute bottom-[16%] right-[12%] h-[18%] w-auto" />
          <img src="/baron/scenery/tree-2.svg" alt="" className="absolute bottom-[22%] left-[18%] h-[14%] w-auto opacity-90" />
          <img src="/baron/scenery/flower.svg" alt="" className="baron-bounce-soft absolute bottom-[10%] left-[10%] h-12 w-auto" />
          <img src="/baron/scenery/flower.svg" alt="" className="baron-bounce-soft absolute bottom-[14%] left-[30%] h-11 w-auto [animation-delay:0.35s]" />
          <img src="/baron/scenery/flower.svg" alt="" className="baron-bounce-soft absolute bottom-[11%] right-[22%] h-12 w-auto [animation-delay:0.7s]" />
          <img src="/baron/devices/computer.svg" alt="" className="absolute bottom-[8%] left-[14%] size-11 opacity-90 md:size-12" />
          <img src="/baron/devices/mouse.svg" alt="" className="baron-bounce-soft absolute bottom-[7%] right-[16%] size-12 md:size-14 [animation-delay:0.5s]" />
        </div>
        {children}
      </div>
    </div>
  );

  return (
    <div className="relative z-10 flex flex-1 flex-col gap-3">
      <BaronPageHeader
        title="Treasure trail"
        backHref="/student"
        speakText="Treasure trail. A fun review game. Find the treasure! Match the pictures along the path."
      />

      {mode === "map" && !finished ? (
        <>
          <TrailBackdrop>
            {/* Path only in the top band */}
            <svg
              className="pointer-events-none absolute inset-x-[3%] top-[8%] h-[34%] w-[94%]"
              viewBox="0 0 100 30"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M5 22 C 16 20, 20 8, 30 7 S 44 18, 50 16 S 64 5, 70 6 S 84 16, 95 12"
                fill="none"
                stroke="white"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>

            {trailStops.map((stop, index) => {
              const state = stopState(index);
              const spot = stopSpots[index];
              const isChest = stop.id === "chest";
              return (
                <div
                  key={stop.id}
                  className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
                  style={{ left: spot.left, top: spot.top }}
                >
                  <div
                    className={cn(
                      "flex items-center justify-center rounded-[18px] border-[3px] border-[var(--baron-midnight)] bg-white shadow-[0_4px_0_rgba(38,52,81,0.12)]",
                      isChest ? "size-[72px] bg-[var(--baron-sunshine)] md:size-[84px]" : "size-[60px] md:size-[68px]",
                      state === "current" && !isChest && "ring-4 ring-[var(--baron-blueberry)]/70",
                      state === "locked" && !isChest && "opacity-75 grayscale-[30%]",
                    )}
                  >
                    <img
                      src={stop.icon}
                      alt=""
                      className={cn("object-contain", isChest ? "size-11 md:size-12" : "size-9 md:size-10")}
                    />
                  </div>
                  {!isChest ? (
                    <div className="flex items-center gap-1.5">
                      <div
                        className={cn(
                          "flex size-8 items-center justify-center border-2 border-[var(--baron-midnight)]",
                          state === "done" && "rounded-full bg-[var(--baron-mint)]",
                          state === "current" && "rounded-[10px] bg-[var(--baron-blueberry)]",
                          state === "locked" && "rounded-full bg-[#e6e9ef]",
                        )}
                      >
                        {state === "done" ? (
                          <img src="/baron/icons/check.svg" alt="" className="size-4" />
                        ) : state === "current" ? (
                          <img src="/baron/icons/pointer.svg" alt="" className="size-4" />
                        ) : (
                          <img src="/baron/icons/lock.svg" alt="" className="size-3.5 opacity-70" />
                        )}
                      </div>
                      <span
                        className={cn(
                          "text-base font-black",
                          state === "locked" ? "text-[var(--baron-midnight)]/35" : "text-[var(--baron-midnight)]",
                        )}
                      >
                        {stop.n}
                      </span>
                    </div>
                  ) : null}
                </div>
              );
            })}

            {/* Pixel zone — clear of the path */}
            <div className="absolute inset-x-0 bottom-4 z-10 flex flex-col items-center gap-1 md:bottom-6">
              <p className="baron-display rounded-full bg-white/85 px-4 py-1.5 text-xl font-semibold shadow-sm md:text-[24px]">
                Find the treasure!
              </p>
              <div className="relative">
                <img src="/baron/pixel/twinkles.svg" alt="" className="pointer-events-none absolute -left-4 -top-1 h-10 w-auto" />
                <img src="/baron/pixel/twinkles.svg" alt="" className="pointer-events-none absolute -right-3 top-2 h-8 w-auto rotate-12" />
                <Pixel size="md" interactive={false} className="!h-[180px] !w-[190px] md:!h-[210px] md:!w-[220px]" />
              </div>
            </div>
          </TrailBackdrop>

          <div className="flex justify-center pb-1">
            <BaronPrimaryButton
              className="w-[280px]"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx("trail");
                setMode("play");
                setStep(0);
              }}
            >
              Let&apos;s play
            </BaronPrimaryButton>
          </div>
        </>
      ) : null}

      {mode === "play" && !finished ? (
        <TrailBackdrop>
          {/* Mini trail progress across the top */}
          <div className="relative z-10 mx-auto mt-3 flex w-fit justify-center gap-2 rounded-[24px] bg-white/75 px-4 py-3 shadow-[0_4px_0_rgba(38,52,81,0.08)] backdrop-blur-sm md:gap-3 md:px-5">
            {trailStops.slice(0, 4).map((stop, index) => {
              const state = stopState(index);
              return (
                <div key={stop.id} className="flex flex-col items-center gap-1">
                  <div
                    className={cn(
                      "flex size-12 items-center justify-center rounded-[14px] border-[3px] border-[var(--baron-midnight)] bg-white md:size-14",
                      state === "done" && "bg-[var(--baron-mint)]",
                      state === "current" && "bg-[var(--baron-blueberry)] ring-4 ring-[var(--baron-sunshine)]/70",
                      state === "locked" && "opacity-50",
                    )}
                  >
                    <img src={stop.icon} alt="" className="size-7 object-contain md:size-8" />
                  </div>
                  <span className="text-xs font-black md:text-sm">{stop.n}</span>
                </div>
              );
            })}
            <div className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex size-12 items-center justify-center rounded-[14px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] md:size-14",
                  step < 4 && "opacity-50",
                )}
              >
                <img src="/baron/icons/chest.svg" alt="" className="size-7 md:size-8" />
              </div>
            </div>
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-4 pb-6 pt-2">
            <p className="baron-display rounded-full bg-white/80 px-4 py-1.5 text-center text-xl font-semibold md:text-[24px]">
              {challenge.prompt}
            </p>
            <div className="grid w-full max-w-xl grid-cols-3 gap-3 md:gap-4">
              {challenge.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    unlockBaronAudio();
                    if (option === challenge.answer) {
                      playBaronSfx(option === "chest" ? "coins" : "success");
                      setFeedback("ok");
                      window.setTimeout(() => {
                        setFeedback(null);
                        setStep((s) => s + 1);
                      }, 450);
                    } else {
                      playBaronSfx("error-soft");
                      setFeedback("no");
                    }
                  }}
                  className={cn(
                    "baron-interactive flex flex-col items-center gap-2 rounded-[24px] border-[3px] border-[var(--baron-midnight)] bg-white/95 p-4 shadow-[0_5px_0_0_var(--baron-shadow)] md:p-5",
                    feedback === "ok" && option === challenge.answer && "bg-[var(--baron-mint)]",
                    feedback === "no" && option !== challenge.answer && "opacity-80",
                  )}
                >
                  <img src={icons[option]} alt="" className="size-14 object-contain md:size-16" />
                  <span className="font-black capitalize">{option}</span>
                </button>
              ))}
            </div>
            {feedback === "ok" ? <p className="font-black text-[#178a56]">You did it!</p> : null}
            {feedback === "no" ? <p className="font-black text-[#9a4b2c]">Gentle try again</p> : null}
            <Pixel size="sm" interactive={false} className="!h-[110px] !w-[120px]" />
          </div>
        </TrailBackdrop>
      ) : null}

      {finished ? (
        <TrailBackdrop>
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-3 px-4 py-8">
            <ConfettiBurst active count={56} />
            <img src="/baron/icons/chest.svg" alt="" className="size-28 baron-bounce-soft md:size-32" />
            <p className="baron-display text-[24px] font-semibold">Treasure reached!</p>
            <p className="font-extrabold text-[#178a56]">Great review — the chest is open</p>
            <Pixel size="sm" interactive={false} />
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <BaronPrimaryButton
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("coins");
                  awardRun();
                  resetRun();
                }}
              >
                Play again
              </BaronPrimaryButton>
              <BaronPrimaryButton
                href="/student/map"
                sound="map"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("coins");
                  awardRun();
                }}
              >
                Island map
              </BaronPrimaryButton>
            </div>
          </div>
        </TrailBackdrop>
      ) : null}
    </div>
  );
};

export const YouDidItView = ({ child }: { child: BaronChild }) => {
  const router = useRouter();
  const { progress, advanceAdventure } = useBaronLearning();
  const score = progress.quizScore;
  const starCount = Math.min(3, Math.max(1, score?.correct ?? progress.stars ?? 1));
  const task = `You did it, ${child.name}! Great exploring. You earned a Computer explorer badge. Collect your rewards!`;

  useEffect(() => {
    advanceAdventure(7);
  }, [advanceAdventure]);

  const collect = () => {
    unlockBaronAudio();
    playBaronSfx("star");
    advanceAdventure(7);
    router.push("/student/certificate");
  };

  return (
    <div className="relative z-10 flex flex-1 flex-col items-center">
      <BaronPageHeader
        title="You did it!"
        backHref={stagePath(lesson.id, "quiz")}
        speakText={task}
        speakStyle="cheer"
      />

      <ConfettiBurst active count={64} />

      <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 px-2 py-4 md:gap-8">
        {/* Three star rewards */}
        <div className="flex flex-wrap items-start justify-center gap-4 md:gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex w-[88px] flex-col items-center gap-2 md:w-[100px]">
              <div
                className={cn(
                  "flex size-[72px] items-center justify-center rounded-full border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] shadow-[0_4px_0_0_var(--baron-shadow)] md:size-[84px]",
                  i < starCount ? "baron-bounce-soft" : "opacity-40 grayscale",
                )}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <img src="/baron/icons/star.svg" alt="" className="size-9 md:size-10" />
              </div>
              <p className="text-center text-xs font-extrabold text-[var(--baron-midnight)] md:text-sm">
                Great exploring
              </p>
            </div>
          ))}
        </div>

        {/* Pixel + new badge */}
        <div className="flex w-full max-w-3xl flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-center sm:gap-10 md:gap-14">
          <Pixel size="lg" className="!h-[200px] !w-[212px] md:!h-[240px] md:!w-[254px]" />

          <div className="flex flex-col items-center gap-2">
            <div className="flex size-[120px] items-center justify-center rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] shadow-[0_5px_0_0_var(--baron-shadow)] md:size-[140px] md:rounded-[32px]">
              <img src="/baron/icons/pointer.svg" alt="" className="size-14 md:size-16" />
            </div>
            <p className="text-sm font-extrabold text-[var(--baron-midnight)] md:text-base">Computer explorer</p>
            <p className="baron-display text-xl font-semibold text-[var(--baron-midnight)] md:text-2xl">New badge!</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-2 pt-1">
        <button
          type="button"
          onClick={collect}
          className="baron-btn-primary h-[56px] min-w-[180px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-8 text-lg"
        >
          Collect
          <img src="/baron/icons/star.svg" alt="" className="size-5" />
        </button>
      </div>
    </div>
  );
};

export const PictureWordsView = () => {
  const { progress, learnWord, advanceAdventure } = useBaronLearning();
  const volume = progress.settings.volume;
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <BaronPageHeader
        title="Picture words"
        backHref="/student/adventure"
        speakText="Picture words. Look. Listen. Say. Tap a picture to hear the word."
        autoSpeak={false}
      />
      <div className="relative z-10 mx-auto grid w-full max-w-4xl flex-1 grid-cols-2 content-center gap-3 self-center sm:gap-4 md:grid-cols-3 md:gap-5">
        {lesson.pictureWords.map((word) => {
          const known = progress.knownWords.includes(word.id);
          const active = activeId === word.id;
          return (
            <button
              key={word.id}
              type="button"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx(known ? "click-soft" : "pages");
                setActiveId(word.id);
                learnWord(word.id);
                advanceAdventure(12);
                speakBaron(word.label, volume, { chime: false, style: "word" });
              }}
              className={cn(
                "baron-interactive flex aspect-[5/4] flex-col items-center justify-center gap-2 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white px-3 py-4 shadow-[0_5px_0_0_var(--baron-shadow)] md:gap-3 md:rounded-[32px]",
                known && "bg-[var(--baron-sunshine)]/35",
                active && "bg-[var(--baron-blueberry)]/50",
              )}
              aria-label={`Hear ${word.label}`}
            >
              <img src={word.icon} alt="" className="size-14 object-contain md:size-20" />
              <span className="baron-display text-xl font-semibold md:text-xl">{word.label}</span>
            </button>
          );
        })}
      </div>
      <div className="relative z-10 flex flex-wrap items-end justify-center gap-4 pb-1 md:justify-between md:px-6">
        <div className="flex items-end gap-3">
          <Pixel size="md" />
          <p className="baron-display pb-2 text-2xl font-semibold md:text-[22px]">Look. Listen. Say.</p>
        </div>
        <BaronPrimaryButton href="/student" className="w-[200px] md:w-[240px]">
          Done
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

const GARDEN_GOAL = 50;

/** Progress points from stars, stages, words, and petals — shown as the garden meter. */
const gardenScore = (progress: {
  stars: number;
  completedStages: string[];
  knownWords: string[];
  creations: string[];
  teamPetals: number;
  lessonComplete: boolean;
}) => {
  const stagePts = progress.completedStages.length * 3;
  const wordPts = progress.knownWords.length * 2;
  const creationPts = progress.creations.length * 2;
  const petalPts = progress.teamPetals;
  const lessonBonus = progress.lessonComplete ? 5 : 0;
  return Math.min(
    GARDEN_GOAL,
    progress.stars + stagePts + wordPts + creationPts + petalPts + lessonBonus,
  );
};

export const GrowingGardenView = () => {
  const { progress, currentStage } = useBaronLearning();
  const score = gardenScore(progress);
  const pct = Math.round((score / GARDEN_GOAL) * 100);
  const bloomCount = Math.min(5, Math.max(1, Math.ceil((score / GARDEN_GOAL) * 5)));
  const full = score >= GARDEN_GOAL;
  const continueHref = progress.lessonComplete
    ? "/student/map"
    : stagePath(lesson.id, currentStage as never);

  // Growing curve — each bloom a different height so the bed feels alive
  const blooms = [
    { label: "Watch", h: 118, sprout: 54 },
    { label: "Tap", h: 142, sprout: 58 },
    { label: "Draw", h: 168, sprout: 62 },
    { label: "Star", h: 152, sprout: 56 },
    { label: "Quiz", h: 186, sprout: 64 },
  ];

  return (
    <div className="relative z-10 flex min-h-0 flex-1 flex-col">
      <BaronPageHeader
        title="Our growing garden"
        backHref="/student"
        speakText={`Our growing garden. We grow together. You have ${score} out of ${GARDEN_GOAL} progress points. Every try helps. Keep growing!`}
      />

      <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-5 px-3 py-3 md:gap-7 md:py-4">
        {/* Garden sign — progress with personality */}
        <div className="relative z-10 flex w-full max-w-[460px] flex-col items-center">
          <div className="w-full rounded-[26px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-5 py-4 shadow-[0_5px_0_0_var(--baron-shadow)] md:rounded-[30px] md:px-6 md:py-5">
            <p className="baron-display text-center text-xl font-semibold text-[var(--baron-midnight)] md:text-2xl">
              We grow together
            </p>
            <div className="relative mt-3 flex h-11 items-center overflow-hidden rounded-full border-[3px] border-[var(--baron-midnight)] bg-white">
              <div
                className="absolute inset-y-0 left-0 bg-[var(--baron-mint)] transition-all duration-700"
                style={{ width: `${Math.max(pct, 12)}%` }}
              />
              <div className="relative z-10 ml-auto mr-1.5 flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5">
                <img src="/baron/icons/flower.svg?v=2" alt="" className="h-5 w-auto object-contain" />
                <span className="text-sm font-black tabular-nums text-[var(--baron-midnight)]">
                  {score} / {GARDEN_GOAL}
                </span>
              </div>
            </div>
            {full ? (
              <p className="mt-2 text-center text-sm font-black text-[var(--baron-midnight)]">Garden complete!</p>
            ) : null}
          </div>
          <div className="h-8 w-4 rounded-b-md bg-[var(--baron-midnight)]" aria-hidden />
        </div>

        {/* Hero: Pixel cheers beside a living flower bed */}
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-center sm:gap-6 md:gap-10">
          <div className="flex flex-col items-center gap-2">
            <div className="relative rounded-[20px] border-[3px] border-[var(--baron-midnight)] bg-white px-4 py-2 shadow-[0_4px_0_0_rgba(38,52,81,0.1)]">
              <p className="text-sm font-black text-[var(--baron-midnight)] md:text-base">
                <span className="mr-1 text-[#e86b8a]" aria-hidden>
                  ♡
                </span>
                Every try helps
              </p>
              <span
                className="absolute -bottom-2 left-1/2 size-3 -translate-x-1/2 rotate-45 border-b-[3px] border-r-[3px] border-[var(--baron-midnight)] bg-white"
                aria-hidden
              />
            </div>
            <Pixel size="lg" className="!h-[190px] !w-[200px] md:!h-[230px] md:!w-[244px]" />
          </div>

          <div className="relative w-full max-w-md">
            {/* Soft trail behind the bed */}
            <img
              src="/baron/scenery/trail.svg"
              alt=""
              className="pointer-events-none absolute -bottom-1 left-1/2 h-14 w-[120%] -translate-x-1/2 object-contain opacity-80"
            />

            <div className="relative z-10 flex flex-col items-center">
              <div className="flex items-end justify-center gap-1 px-2 sm:gap-2 md:gap-3">
                {blooms.map((bloom, i) => {
                  const grown = i < bloomCount;
                  const height = grown ? bloom.h : bloom.sprout;
                  return (
                    <div key={bloom.label} className="flex w-[56px] flex-col items-center sm:w-[64px] md:w-[72px]">
                      <div
                        className={cn("flex items-end justify-center", grown && "baron-bounce-soft")}
                        style={{ height: bloom.h, animationDelay: `${i * 0.14}s` }}
                      >
                        <img
                          src="/baron/icons/flower.svg?v=2"
                          alt=""
                          className={cn(
                            "w-full max-w-[70px] object-contain object-bottom transition-all duration-500",
                            !grown && "opacity-40 grayscale",
                          )}
                          style={{ height }}
                        />
                      </div>
                      <span
                        className={cn(
                          "mt-1 text-[11px] font-extrabold md:text-xs",
                          grown ? "text-[var(--baron-midnight)]" : "text-[var(--baron-midnight)]/40",
                        )}
                      >
                        {bloom.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Soil mound — plants the stems into the world */}
              <svg
                className="relative z-0 -mt-1 w-[min(100%,380px)]"
                viewBox="0 0 380 28"
                fill="none"
                aria-hidden
              >
                <ellipse cx="190" cy="18" rx="178" ry="12" fill="#C6F4D6" stroke="#263451" strokeWidth="3" />
                <ellipse cx="190" cy="16" rx="150" ry="7" fill="#9ED9B8" opacity="0.55" />
              </svg>

              <img
                src="/baron/devices/computer.svg"
                alt=""
                className="absolute -left-1 bottom-6 size-11 opacity-95 md:-left-3 md:size-12"
              />
            </div>
          </div>
        </div>

        <BaronPrimaryButton
          href={continueHref}
          className="relative z-10 h-[56px] w-[min(100%,300px)] text-lg md:w-[320px]"
          sound="garden"
        >
          {full ? "See your map" : "Keep growing"}
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

const LessonFrame = ({
  title,
  backHref,
  children,
  speakText,
}: {
  title: string;
  backHref: string;
  children: React.ReactNode;
  speakText?: string;
}) => (
  <div className="flex flex-1 flex-col gap-6">
    <BaronPageHeader title={title} backHref={backHref} speakText={speakText || title} />
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center">{children}</div>
  </div>
);

export const lessonStageIds = stageOrder as BaronLessonStageId[];
