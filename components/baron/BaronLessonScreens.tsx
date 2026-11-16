"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  getBaronLesson,
  stagePath,
  type BaronLessonStageId,
} from "@/lib/portal/baron-curriculum";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPageHeader, BaronPrimaryButton, ProgressStep } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { FunComputer } from "@/components/baron/FunComputer";
import { ConfettiBurst } from "@/components/baron/ConfettiBurst";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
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

export const IslandAdventureView = ({ child }: { child: BaronChild }) => {
  const { progress } = useBaronLearning();
  const islands = [
    { id: "hello-computer", label: "Meet the Computer", href: "/student/lessons/hello-computer", ready: true },
    { id: "mouse-meadow", label: "Mouse meadow", href: "/student/activities/mouse-meadow", ready: progress.completedStages.includes("tap-computer" as never) || progress.completedStages.includes("play" as never) },
    { id: "keyboard-cove", label: "Keyboard cove", href: "/student/activities/keyboard-cove", ready: progress.completedStages.includes("draw-computer" as never) || progress.completedStages.includes("do" as never) },
    { id: "safety-garden", label: "Safety garden", href: "/student/activities/safety-garden", ready: progress.completedStages.includes("treasure-trail" as never) || progress.completedStages.includes("review" as never) },
    { id: "picture-words", label: "Picture words", href: "/student/picture-words", ready: progress.knownWords.length > 0 },
    { id: "garden", label: "Our growing garden", href: "/student/together", ready: true },
  ];

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader
        title="Our island adventure"
        backHref="/student"
        speakText={`${child.name}'s sea path. Pick an island that is open. Start with Meet the Computer.`}
      />
      <p className="relative z-10 text-center font-extrabold">
        {child.name}&apos;s sea path · pick an island
      </p>
      <div className="relative z-10 mx-auto grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-3">
        {islands.map((island, index) => (
          <Link
            key={island.id}
            href={island.ready ? island.href : "#"}
            onClick={() => {
              if (!island.ready) return;
              unlockBaronAudio();
              playBaronSfx(island.id === "garden" ? "garden" : island.id === "picture-words" ? "pages" : "map");
            }}
            className={cn(
              "baron-interactive flex min-h-[140px] flex-col items-center justify-center rounded-[28px] border-[3px] border-[var(--baron-midnight)] p-4 text-center",
              island.ready ? "bg-[var(--baron-sunshine)] shadow-[0_5px_0_0_var(--baron-shadow)]" : "bg-[#e6e9ef] opacity-60 pointer-events-none",
              index === 0 && "bg-[var(--baron-blueberry)]",
            )}
          >
            <img src="/baron/scenery/shore.svg" alt="" className="mb-2 h-12 w-full object-cover opacity-70" />
            <span className="baron-display text-xl font-semibold">{island.label}</span>
            <span className="mt-1 text-sm font-black">{island.ready ? "Open" : "Locked"}</span>
          </Link>
        ))}
      </div>
      <div className="relative z-10 flex justify-center">
        <Pixel size="md" />
      </div>
    </div>
  );
};

export const TapComputerView = () => {
  const router = useRouter();
  const { completeStage, canEnter } = useBaronLearning();
  const choices = [
    { id: "computer", label: "Computer", icon: "/baron/devices/computer.svg", correct: true, fun: true },
    { id: "flower", label: "Flower", icon: "/baron/icons/flower.svg", correct: false, fun: false },
    { id: "mouse", label: "Mouse", icon: "/baron/devices/mouse.svg", correct: true, fun: false },
    { id: "star", label: "Star", icon: "/baron/icons/star.svg", correct: false, fun: false },
    { id: "chest", label: "Chest", icon: "/baron/icons/chest.svg", correct: false, fun: false },
    { id: "computer2", label: "Screen", icon: "/baron/devices/computer.svg", correct: true, fun: true },
  ];
  const [picked, setPicked] = useState<string[]>([]);
  const needed = choices.filter((c) => c.correct).map((c) => c.id);
  const complete = needed.every((id) => picked.includes(id));

  useEffect(() => {
    if (!canEnter("tap-computer" as never) && !canEnter("play" as never)) {
      router.replace(stagePath(lesson.id, "watch"));
    }
  }, [canEnter, router]);

  const toggle = (id: string, correct: boolean) => {
    unlockBaronAudio();
    if (!correct) {
      playBaronSfx("error-soft");
      return;
    }
    playBaronSfx("tap");
    setPicked((current) => (current.includes(id) ? current : [...current, id]));
  };

  return (
    <LessonFrame
      title="Tap a computer"
      backHref={`/student/lessons/${lesson.id}`}
      speakText={lesson.stages[1].prompt}
    >
      <p className="mb-4 text-center text-lg font-extrabold">{lesson.stages[1].prompt}</p>
      <div className="grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-3">
        {choices.map((choice) => {
          const selected = picked.includes(choice.id);
          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => toggle(choice.id, choice.correct)}
              className={cn(
                "baron-interactive flex flex-col items-center gap-2 rounded-[24px] border-2 border-[var(--baron-midnight)] bg-white p-4",
                selected && "bg-[var(--baron-mint)]",
                !choice.correct && picked.length && "opacity-60",
              )}
            >
              {choice.fun ? (
                <FunComputer size="sm" interactive={false} />
              ) : (
                <img src={choice.icon} alt="" className="size-16 object-contain" />
              )}
              <span className="font-black">{choice.label}</span>
            </button>
          );
        })}
      </div>
      {complete ? <p className="mt-4 font-black text-[#178a56]">You did it!</p> : null}
      <BaronPrimaryButton
        className="mt-4"
        disabled={!complete}
        sound="success"
        onClick={() => {
          playBaronSfx("success");
          completeStage("tap-computer" as never, { stars: 1, sticker: "computer", word: "tap", creation: "Tap a computer" });
          router.push(stagePath(lesson.id, "draw-computer"));
        }}
      >
        Next: Draw a computer
      </BaronPrimaryButton>
    </LessonFrame>
  );
};

export const DrawComputerView = () => {
  const router = useRouter();
  const { completeStage } = useBaronLearning();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [hasMarks, setHasMarks] = useState(false);
  const canvasW = 900;
  const canvasH = 520;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#FFFBF3";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#263451";
    ctx.lineWidth = 6;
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

  return (
    <LessonFrame
      title="Draw a computer"
      backHref={stagePath(lesson.id, "tap-computer")}
      speakText={lesson.stages[2].prompt}
    >
      <p className="mb-4 text-center text-lg font-extrabold md:text-xl">{lesson.stages[2].prompt}</p>
      <div className="flex w-full max-w-5xl flex-col items-center gap-4">
        <canvas
          ref={canvasRef}
          width={canvasW}
          height={canvasH}
          className="aspect-[900/520] w-full touch-none rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] shadow-[0_5px_0_0_var(--baron-shadow)]"
          onPointerDown={(e) => {
            const ctx = canvasRef.current?.getContext("2d");
            if (!ctx) return;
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
        />
        <Pixel size="md" />
      </div>
      <BaronPrimaryButton
        className="mt-4"
        disabled={!hasMarks}
        onClick={() => {
          completeStage("draw-computer" as never, { stars: 1, word: "draw", creation: "Draw a computer", hat: "party" });
          router.push(stagePath(lesson.id, "star-time"));
        }}
      >
        Next: Star time
      </BaronPrimaryButton>
    </LessonFrame>
  );
};

export const StarTimeView = () => {
  const router = useRouter();
  const { completeStage, progress } = useBaronLearning();
  const [claimed, setClaimed] = useState(progress.completedStages.includes("star-time" as never) || progress.completedStages.includes("star" as never));

  return (
    <LessonFrame
      title="Star time"
      backHref={stagePath(lesson.id, "draw-computer")}
      speakText={lesson.stages[3].prompt}
    >
      <div className="relative flex min-h-[320px] w-full max-w-2xl flex-col items-center justify-center overflow-hidden rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-blueberry)]/30 p-6">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="pointer-events-none absolute size-3 rounded-full bg-[var(--baron-sunshine)]"
            style={{ left: `${(i * 17) % 100}%`, top: `${(i * 29) % 100}%`, opacity: 0.8 }}
          />
        ))}
        <button
          type="button"
          onClick={() => {
            if (claimed) return;
            unlockBaronAudio();
            playBaronSfx("star");
            completeStage("star-time" as never, { stars: 2, sticker: "star", hat: "party" });
            setClaimed(true);
          }}
          className="baron-interactive relative z-10 flex flex-col items-center gap-3 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-10 py-8 shadow-[0_5px_0_0_var(--baron-shadow)]"
        >
          <img src="/baron/icons/star.svg" alt="" className={cn("size-24", !claimed && "animate-bounce")} />
          <p className="baron-display text-[32px] font-semibold">{claimed ? "Star collected!" : "Tap for Star time"}</p>
        </button>
        <Pixel size="sm" className="relative z-10 mt-4" />
      </div>
      <BaronPrimaryButton className="mt-4" disabled={!claimed} onClick={() => router.push(stagePath(lesson.id, "treasure-trail"))}>
        Next: Treasure trail
      </BaronPrimaryButton>
    </LessonFrame>
  );
};

export const TreasureTrailView = () => {
  const router = useRouter();
  const { completeStage, stageState } = useBaronLearning();
  const trailStops = [
    { id: "watch", label: "1", icon: "/baron/devices/computer.svg" },
    { id: "tap-computer", label: "2", icon: "/baron/devices/mouse.svg" },
    { id: "draw-computer", label: "3", icon: "/baron/icons/map.svg" },
    { id: "star-time", label: "4", icon: "/baron/icons/star.svg" },
    { id: "chest", label: "5", icon: "/baron/icons/chest.svg" },
  ] as const;
  const challenges = [
    { id: 1, prompt: "Find the computer", answer: "computer", options: ["computer", "flower", "chest"] },
    { id: 2, prompt: "Find the mouse", answer: "mouse", options: ["star", "mouse", "flower"] },
    { id: 3, prompt: "Find the star", answer: "star", options: ["chest", "star", "computer"] },
    { id: 4, prompt: "Find the treasure", answer: "chest", options: ["mouse", "flower", "chest"] },
  ];
  const icons: Record<string, string> = {
    computer: "/baron/devices/computer.svg",
    mouse: "/baron/devices/mouse.svg",
    star: "/baron/icons/star.svg",
    chest: "/baron/icons/chest.svg",
    flower: "/baron/icons/flower.svg",
  };
  const [mode, setMode] = useState<"map" | "play">("map");
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState<"ok" | "no" | null>(null);
  const challenge = challenges[step];
  const finished = step >= challenges.length;

  return (
    <LessonFrame
      title="Treasure trail"
      backHref={stagePath(lesson.id, "star-time")}
      speakText={`${lesson.stages[4].prompt} Find the treasure!`}
    >
      {mode === "map" && !finished ? (
        <div className="flex w-full max-w-4xl flex-col items-center gap-6">
          <div className="relative w-full min-h-[280px] overflow-hidden rounded-[32px] bg-white/20 p-4 md:min-h-[340px] md:p-8">
            <div className="absolute left-[6%] right-[6%] top-[42%] h-7 rounded-full bg-[var(--baron-paper)] opacity-95" />
            <div className="relative z-10 flex flex-wrap items-end justify-between gap-3 pt-6">
              {trailStops.map((stop, index) => {
                const state =
                  stop.id === "chest"
                    ? finished
                      ? "done"
                      : step > 0
                        ? "current"
                        : "locked"
                    : stageState(stop.id as never);
                return (
                  <div
                    key={stop.id}
                    className="flex flex-col items-center gap-2"
                    style={{ marginTop: index % 2 === 0 ? 0 : 28 }}
                  >
                    <div
                      className={cn(
                        "flex size-16 items-center justify-center rounded-[20px] border-[3px] border-[var(--baron-midnight)] bg-white md:size-20",
                        stop.id === "chest" && "bg-[var(--baron-sunshine)]",
                      )}
                    >
                      <img src={stop.icon} alt="" className="size-10 object-contain md:size-12" />
                    </div>
                    <div
                      className={cn(
                        "flex size-9 items-center justify-center rounded-full border-2 border-[var(--baron-midnight)] text-sm font-black",
                        state === "done" && "bg-[var(--baron-mint)]",
                        state === "current" && "bg-[var(--baron-blueberry)]",
                        state === "locked" && "bg-[#e6e9ef]",
                      )}
                    >
                      {state === "done" ? (
                        <img src="/baron/icons/check.svg" alt="" className="size-4" />
                      ) : state === "locked" ? (
                        <img src="/baron/icons/lock.svg" alt="" className="size-4" />
                      ) : (
                        <img src="/baron/icons/pointer.svg" alt="" className="size-4" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-end gap-3">
                <Pixel size="md" />
                <p className="baron-display text-2xl font-semibold md:text-[32px]">Find the treasure!</p>
              </div>
            </div>
          </div>
          <BaronPrimaryButton className="w-[280px]" onClick={() => setMode("play")}>
            Let&apos;s play
          </BaronPrimaryButton>
        </div>
      ) : null}

      {mode === "play" && !finished ? (
        <>
          <div className="mb-3 flex w-full max-w-2xl gap-2">
            {challenges.map((c, i) => (
              <div key={c.id} className={cn("h-3 flex-1 rounded-full", i <= step ? "bg-[var(--baron-midnight)]" : "bg-[var(--baron-pebble)]")} />
            ))}
          </div>
          <p className="baron-display mb-4 text-center text-[28px] font-semibold">{challenge.prompt}</p>
          <div className="grid w-full max-w-2xl grid-cols-3 gap-3">
            {challenge.options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  unlockBaronAudio();
                  if (option === challenge.answer) {
                    playBaronSfx("success");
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
                className="baron-interactive flex flex-col items-center gap-2 rounded-[24px] border-2 border-[var(--baron-midnight)] bg-white p-4"
              >
                <img src={icons[option]} alt="" className="size-14 object-contain" />
                <span className="font-black capitalize">{option}</span>
              </button>
            ))}
          </div>
          {feedback === "ok" ? <p className="mt-3 font-black text-[#178a56]">You did it!</p> : null}
          {feedback === "no" ? <p className="mt-3 font-black text-[#9a4b2c]">Gentle try again</p> : null}
        </>
      ) : null}

      {finished ? (
        <>
          <img src="/baron/icons/chest.svg" alt="" className="size-28" />
          <p className="baron-display text-[32px] font-semibold">Treasure reached!</p>
          <BaronPrimaryButton
            onClick={() => {
              completeStage("treasure-trail" as never, { stars: 1, sticker: "chest", word: "star", creation: "Treasure trail" });
              router.push(stagePath(lesson.id, "quiz"));
            }}
          >
            Next: Quiz
          </BaronPrimaryButton>
        </>
      ) : null}
    </LessonFrame>
  );
};

export const YouDidItView = ({ child }: { child: BaronChild }) => {
  const { progress } = useBaronLearning();
  const score = progress.quizScore;
  const task = `You did it, ${child.name}! You scored ${score?.correct ?? 0} out of ${score?.total ?? 3}. You have ${progress.stars} stars. Open your certificate to celebrate!`;

  return (
    <LessonFrame title="You did it!" backHref={stagePath(lesson.id, "quiz")} speakText={task}>
      <ConfettiBurst active count={180} />
      <div className="relative w-full max-w-2xl rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-mint)] p-8 text-center">
        <p className="baron-display relative z-10 text-[44px] font-semibold">You did it!</p>
        <p className="relative z-10 mt-3 text-xl font-extrabold">
          {child.name} scored {score?.correct ?? 0}/{score?.total ?? 3}
        </p>
        <p className="relative z-10 mt-2 font-black">{progress.stars} stars saved</p>
        <Pixel size="md" className="relative z-10 mx-auto mt-4" />
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <BaronPrimaryButton
          href="/student/certificate"
          onClick={() => {
            unlockBaronAudio();
          }}
        >
          Certificate
        </BaronPrimaryButton>
        <Link
          href="/student/chest"
          className="baron-btn-secondary"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("coins");
          }}
        >
          My treasures
        </Link>
      </div>
    </LessonFrame>
  );
};

export const PictureWordsView = () => {
  const { progress, learnWord } = useBaronLearning();
  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader
        title="Picture words"
        backHref="/student/adventure"
        speakText="Picture words. Tap each word card to learn it. Grow your word garden!"
      />
      <div className="relative z-10 grid w-full max-w-4xl grid-cols-2 gap-4 self-center md:grid-cols-3">
        {lesson.pictureWords.map((word) => {
          const known = progress.knownWords.includes(word.id);
          return (
            <button
              key={word.id}
              type="button"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx(known ? "click-soft" : "pages");
                learnWord(word.id);
              }}
              className={cn(
                "baron-interactive rounded-[28px] border-2 border-[var(--baron-midnight)] p-5 text-left",
                known ? "bg-[var(--baron-sunshine)]" : "bg-white",
              )}
            >
              <p className="baron-display text-[28px] font-semibold">{word.label}</p>
              <p className="mt-2 font-extrabold">{word.hint}</p>
              <p className="mt-2 text-sm font-black">{known ? "Learned" : "Tap to learn"}</p>
            </button>
          );
        })}
      </div>
      <Pixel size="sm" className="relative z-10 self-center" />
    </div>
  );
};

export const GrowingGardenView = () => {
  const { progress, addTeamPetal } = useBaronLearning();
  const grown = Math.min(50, progress.teamPetals * 10 + progress.stars);
  const full = progress.teamPetals >= 5;

  return (
    <div className="flex flex-1 flex-col gap-4">
      <BaronPageHeader
        title="Our growing garden"
        backHref="/student"
        speakText="Our growing garden. We grow together. Every try helps."
      />
      <div className="relative z-10 mx-auto w-full max-w-xl text-center">
        <p className="font-extrabold text-[#788295]">We grow together</p>
        <div className="mt-2 flex items-center gap-3">
          <div className="h-4 flex-1 overflow-hidden rounded-full bg-white/70">
            <div
              className="h-full rounded-full bg-[var(--baron-mint)] transition-all"
              style={{ width: `${Math.min(100, (grown / 50) * 100)}%` }}
            />
          </div>
          <span className="flex items-center gap-1 font-black">
            <img src="/baron/icons/flower.svg" alt="" className="size-5" />
            {grown} / 50
          </span>
        </div>
      </div>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4">
        <div className="relative flex min-h-[260px] w-full max-w-4xl items-end justify-center gap-2 overflow-hidden rounded-[32px] bg-white/20 p-6 md:min-h-[320px]">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[var(--baron-mint)]/40 to-transparent" />
          {Array.from({ length: 5 }).map((_, i) => (
            <img
              key={i}
              src="/baron/icons/flower.svg"
              alt=""
              className={cn(
                "relative z-10 w-14 object-contain transition-all md:w-24",
                i < progress.teamPetals ? "opacity-100 translate-y-0" : "opacity-25 grayscale translate-y-4",
              )}
              style={{ marginBottom: `${(i % 3) * 12}px` }}
            />
          ))}
          <div className="absolute bottom-4 left-6 z-10 flex items-end gap-3">
            <Pixel size="md" />
            <img src="/baron/devices/computer.svg" alt="" className="size-14 md:size-16" />
          </div>
        </div>
        <p className="flex items-center gap-2 font-extrabold">
          <span aria-hidden>♥</span> Every try helps
        </p>
        <BaronPrimaryButton onClick={addTeamPetal} disabled={full} className="w-[280px]">
          {full ? "Garden full!" : "Keep growing"}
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
