"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import {
  BaronPrimaryButton,
  BaronSecondaryButton,
  BaronSpeakerButton,
  BaronTaskNarrator,
} from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { FunComputer } from "@/components/baron/FunComputer";
import { NugiBaronLogo } from "@/components/baron/NugiBaronLogo";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { speakBaron } from "@/lib/portal/baron-speak";
import { stagePath } from "@/lib/portal/baron-content";
import { cn } from "@/lib/utils";

export const MouseMeadowScreen = () => {
  const router = useRouter();
  const { progress, completeStage, setMouseMeadowStep, advanceAdventure } = useBaronLearning();
  const step = progress.mouseMeadowStep;
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (step < 2) setMouseMeadowStep(2);
  }, [setMouseMeadowStep, step]);

  const onClickStar = () => {
    setClicked(true);
  };

  const onNext = () => {
    if (!clicked) return;
    if (step < 4) {
      setMouseMeadowStep(step + 1);
      setClicked(false);
      return;
    }
    completeStage("tap-computer", { stars: 1, sticker: "mouse", word: "click", creation: "Mouse path drawing" });
    advanceAdventure(9);
    router.push("/student/adventure");
  };

  return (
    <PracticeChrome
      title="Mouse meadow"
      stars={progress.stars}
      trail={[
        { label: "Point", state: "done" },
        { label: "Click", state: "current" },
        { label: "Drag", state: "locked" },
      ]}
      stepLabel={`${Math.min(step, 4)} of 4`}
      backHref="/student/lessons/hello-computer"
      nextDisabled={!clicked}
      onNext={onNext}
      nextLabel={step >= 4 ? "Finish Play" : "Next"}
    >
      <div className="mb-4 flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={cn("h-2 flex-1 rounded-full", i < step ? "bg-[var(--baron-midnight)]" : "bg-[var(--baron-pebble)]")} />
        ))}
      </div>
      <h2 className="baron-display mb-4 text-center text-[24px] font-semibold md:text-[26px]">Click the star.</h2>
      <div className="flex min-h-[280px] w-full max-w-3xl flex-col items-center justify-center gap-6 rounded-[28px] bg-[var(--baron-blueberry)]/40 p-6 md:flex-row">
        <div className="flex flex-col items-center gap-2">
          <Pixel size="sm" />
          <span className="rounded-full bg-white px-3 py-1 font-black">Your turn!</span>
        </div>
        <button
          type="button"
          onClick={onClickStar}
          className={cn(
            "flex size-40 items-center justify-center rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] shadow-[0_5px_0_0_var(--baron-shadow)]",
            clicked && "ring-4 ring-[var(--baron-mint)]",
          )}
          aria-label="Click the star"
        >
          <img src="/baron/icons/star.svg" alt="" className="size-20" />
        </button>
      </div>
      {clicked ? (
        <p className="mt-4 rounded-[20px] bg-[var(--baron-mint)] px-4 py-3 font-black">You did it!</p>
      ) : (
        <p className="mt-4 font-extrabold text-[#788295]">Tap to practise. Use a mouse if you have one.</p>
      )}
    </PracticeChrome>
  );
};

const KEYBOARD_FIND_CHOICES = [
  { id: "mouse", label: "Mouse", icon: "/baron/devices/mouse.svg", correct: false, fun: false },
  { id: "computer", label: "Computer", icon: "/baron/devices/computer.svg", correct: false, fun: true },
  { id: "keyboard", label: "Keyboard", icon: "/baron/icons/keyboard.svg", correct: true, fun: false },
  { id: "book", label: "Book", icon: "/baron/icons/book.svg", correct: false, fun: false },
] as const;

const SPACE_BAR_FIND_CHOICES = [
  { id: "mouse", label: "Mouse", icon: "/baron/devices/mouse.svg", correct: false, fun: false },
  { id: "star", label: "Star", icon: "/baron/icons/star.svg", correct: false, fun: false },
  { id: "space-bar", label: "Space bar", icon: "/baron/icons/space-bar.svg", correct: true, fun: false },
  { id: "flower", label: "Flower", icon: "/baron/icons/flower.svg", correct: false, fun: false },
] as const;

type CoveTask = "keyboard" | "space-bar";

export const KeyboardCoveScreen = () => {
  const router = useRouter();
  const { progress, completeStage, setKeyboardCoveStep, advanceAdventure } = useBaronLearning();
  const [task, setTask] = useState<CoveTask>(progress.keyboardCoveStep >= 3 ? "space-bar" : "keyboard");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"idle" | "success" | "retry">("idle");
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    if (progress.keyboardCoveStep < 2) setKeyboardCoveStep(2);
  }, [progress.keyboardCoveStep, setKeyboardCoveStep]);

  const choices = task === "keyboard" ? KEYBOARD_FIND_CHOICES : SPACE_BAR_FIND_CHOICES;
  const title = task === "keyboard" ? "Find the keyboard" : "Find the space bar";
  const prompt =
    task === "keyboard"
      ? "Find the keyboard. Take a look, then choose the keyboard."
      : "Find the space bar. It is the long key that makes a space between words.";
  const successLabel = task === "keyboard" ? "Keyboard!" : "Space bar!";
  // 2 lit at keyboard start → 3 after keyboard → 4 after space bar
  const litStars = task === "space-bar" ? (passed ? 4 : 3) : passed ? 3 : 2;

  const onChoose = () => {
    if (!selectedId || passed) return;
    unlockBaronAudio();
    const choice = choices.find((c) => c.id === selectedId);
    if (!choice) return;

    if (!choice.correct) {
      playBaronSfx("error-soft");
      setFeedback("retry");
      speakBaron("Try again. Take a look.", progress.settings.volume, { chime: false, style: "task" });
      return;
    }

    playBaronSfx("success");
    setFeedback("success");
    setPassed(true);

    if (task === "keyboard") {
      setKeyboardCoveStep(3);
      completeStage("draw-computer", { stars: 1, word: "type", creation: "Find the keyboard", hat: "party" });
      speakBaron("You did it! That is the keyboard.", progress.settings.volume, { chime: false, style: "cheer" });
      return;
    }

    setKeyboardCoveStep(4);
    completeStage("draw-computer", { stars: 1, word: "type", creation: "Find the space bar", sticker: "keyboard" });
    speakBaron("You did it! That is the space bar.", progress.settings.volume, { chime: false, style: "cheer" });
  };

  const onNext = () => {
    unlockBaronAudio();
    playBaronSfx("click-primary");
    if (task === "keyboard") {
      setTask("space-bar");
      setSelectedId(null);
      setFeedback("idle");
      setPassed(false);
      return;
    }
    advanceAdventure(10);
    router.push("/student/activities/safety-garden");
  };

  return (
    <div className="relative z-10 flex flex-1 flex-col">
      <div className="relative flex h-[56px] w-full shrink-0 items-center">
        <BaronSecondaryButton href="/student/activities/mouse-meadow" className="relative z-10 w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="pointer-events-none absolute inset-x-0 text-center baron-display text-2xl font-semibold text-[var(--baron-midnight)] md:text-[28px]">
          {title}
        </h1>
        <div className="relative z-10 ml-auto">
          <BaronSpeakerButton />
        </div>
        <BaronTaskNarrator text={prompt} onceKey={`find-${task}`} />
      </div>

      <div className="flex justify-center gap-2 py-2 md:gap-3 md:py-3">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="flex size-11 items-center justify-center rounded-[14px] border-2 border-[var(--baron-pebble)] bg-white shadow-[0_3px_0_0_rgba(38,52,81,0.06)] md:size-12 md:rounded-[16px]"
          >
            <img
              src="/baron/icons/star.svg"
              alt=""
              className={cn("size-6 md:size-7", i < litStars ? "opacity-100" : "opacity-30")}
            />
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6 py-2 md:gap-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
          {choices.map((choice) => {
            const selected = selectedId === choice.id;
            const wrong = feedback === "retry" && selected;
            const correct = feedback === "success" && selected;
            return (
              <button
                key={choice.id}
                type="button"
                disabled={passed}
                onClick={() => {
                  if (passed) return;
                  unlockBaronAudio();
                  playBaronSfx("pop");
                  setSelectedId(choice.id);
                  setFeedback("idle");
                }}
                className={cn(
                  "baron-interactive flex aspect-square items-center justify-center rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-3 shadow-[0_5px_0_0_var(--baron-shadow)] md:rounded-[32px] md:p-4",
                  selected && !wrong && !correct && "bg-[var(--baron-blueberry)]/50",
                  correct && "bg-[var(--baron-sunshine)]",
                  wrong && "bg-[var(--baron-peach)]",
                )}
                aria-label={choice.label}
                aria-pressed={selected}
              >
                {"fun" in choice && choice.fun ? (
                  <FunComputer size="sm" interactive={false} />
                ) : (
                  <img src={choice.icon} alt="" className="size-[70%] max-h-24 object-contain" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-end justify-center gap-3 md:gap-4">
          <div className="relative">
            <span
              className="baron-display absolute -right-1 top-0 text-2xl font-semibold text-[var(--baron-midnight)] md:text-3xl"
              aria-hidden
            >
              ?
            </span>
            <Pixel size="md" interactive={false} className="!h-[140px] !w-[148px] md:!h-[168px] md:!w-[178px]" />
          </div>
          <p className="baron-display mb-8 text-xl font-semibold text-[var(--baron-midnight)] md:mb-10 md:text-2xl">
            Take a look
          </p>
        </div>

        {feedback === "success" ? (
          <div className="mx-auto flex min-h-[56px] w-full max-w-md items-center gap-3 rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-mint)] px-4 py-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
              <img src="/baron/icons/sparkle-burst.svg" alt="" className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="baron-display text-lg font-semibold">You did it!</p>
              <p className="text-sm font-extrabold text-[var(--baron-midnight)]/80">{successLabel}</p>
            </div>
          </div>
        ) : null}

        {feedback === "retry" ? (
          <div className="mx-auto flex min-h-[56px] w-full max-w-md items-center gap-3 rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-peach)] px-4 py-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white">
              <img src="/baron/icons/refresh.svg" alt="" className="size-5" />
            </span>
            <div className="leading-tight">
              <p className="baron-display text-lg font-semibold">Try again</p>
              <p className="text-sm font-extrabold text-[var(--baron-midnight)]/80">Take a look</p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex shrink-0 justify-center gap-3 pb-3">
        {passed ? (
          <BaronPrimaryButton className="h-[56px] w-[min(100%,320px)] text-lg md:w-[336px]" onClick={onNext}>
            {task === "keyboard" ? "Next: Space bar" : "Next"}
          </BaronPrimaryButton>
        ) : (
          <BaronPrimaryButton
            className="h-[56px] w-[min(100%,320px)] text-lg md:w-[336px]"
            disabled={!selectedId}
            onClick={onChoose}
          >
            Choose
          </BaronPrimaryButton>
        )}
      </div>
    </div>
  );
};

export const SafetyGardenScreen = () => {
  const router = useRouter();
  const { progress, completeStage, advanceAdventure } = useBaronLearning();
  const [choice, setChoice] = useState<"safe" | "share" | null>(null);
  const wrong = choice === "share";
  const correct = choice === "safe";

  const onNext = () => {
    if (!correct) return;
    completeStage("treasure-trail", { stars: 1, word: "mouse", creation: "Safety garden poster", hat: "leaf" });
    advanceAdventure(11);
    router.push("/student/adventure");
  };

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="relative z-10 flex items-center gap-4">
        <BaronSecondaryButton href={stagePath("star-time")} className="w-[144px]">
          Back
        </BaronSecondaryButton>
        <h1 className="baron-display flex-1 text-xl font-semibold md:text-[26px]">Safety garden</h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-[20px] bg-[var(--baron-sunshine)] px-3 py-2 font-black">
            <img src="/baron/icons/star.svg" alt="" className="size-6" />
            {progress.stars}
          </div>
          <BaronSpeakerButton />
        </div>
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center gap-5 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-6">
        <p className="baron-display text-center text-[22px] font-semibold">Who can see your screen?</p>
        <div className="grid w-full gap-3">
          <button
            type="button"
            onClick={() => setChoice("safe")}
            className={cn(
              "rounded-[20px] border-2 px-4 py-4 text-left text-sm font-black",
              correct ? "border-[var(--baron-midnight)] bg-[var(--baron-mint)]" : "border-[var(--baron-pebble)] bg-white",
            )}
          >
            People I know and trust
          </button>
          <button
            type="button"
            onClick={() => setChoice("share")}
            className={cn(
              "rounded-[20px] border-2 px-4 py-4 text-left text-sm font-black",
              wrong ? "border-[var(--baron-midnight)] bg-[var(--baron-peach)]" : "border-[var(--baron-pebble)] bg-white",
            )}
          >
            Anyone on the internet
          </button>
        </div>
        {wrong ? (
          <div className="w-full rounded-[20px] bg-[var(--baron-peach)] px-4 py-4 text-center">
            <p className="baron-display text-2xl font-semibold">Gentle try again</p>
            <p className="mt-1 font-extrabold">We only share with trusted grown-ups.</p>
            <Pixel size="sm" className="mx-auto mt-3" />
          </div>
        ) : null}
        {correct ? (
          <div className="w-full rounded-[20px] bg-[var(--baron-mint)] px-4 py-4 text-center font-black">You did it!</div>
        ) : null}
        <BaronPrimaryButton onClick={onNext} disabled={!correct} className="w-full max-w-[280px]">
          Next: Quiz
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

const PracticeChrome = ({
  title,
  stars,
  trail,
  stepLabel,
  backHref,
  nextDisabled,
  onNext,
  nextLabel,
  children,
  grownUps = false,
}: {
  title: string;
  stars: number;
  trail: { label: string; state: "done" | "current" | "locked" }[];
  stepLabel: string;
  backHref: string;
  nextDisabled: boolean;
  onNext: () => void;
  nextLabel: string;
  children: React.ReactNode;
  grownUps?: boolean;
}) => (
  <div className="relative z-10 flex flex-1 flex-col gap-4 lg:flex-row">
    <aside className="w-full shrink-0 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white/90 p-4 lg:w-56">
      <div className="mb-4 flex items-center gap-2">
        <NugiBaronLogo compact />
      </div>
      <p className="mb-3 text-xs font-black tracking-wide text-[#788295]">YOUR TRAIL</p>
      <div className="space-y-2">
        {trail.map((item) => (
          <div
            key={item.label}
            className={cn(
              "flex items-center gap-3 rounded-[18px] border-2 px-3 py-3 font-black",
              item.state === "current" && "border-[var(--baron-midnight)] bg-[var(--baron-blueberry)]",
              item.state === "done" && "border-[var(--baron-mint-border)] bg-[var(--baron-mint)]",
              item.state === "locked" && "border-[var(--baron-pebble)] bg-[#e6e9ef] text-[#788295]",
            )}
          >
            {item.state === "done" ? <img src="/baron/icons/check.svg" alt="" className="size-5" /> : null}
            {item.state === "locked" ? <img src="/baron/icons/lock.svg" alt="" className="size-5" /> : null}
            {item.state === "current" ? <img src="/baron/icons/pointer.svg" alt="" className="size-5" /> : null}
            {item.label}
          </div>
        ))}
      </div>
      <Link href="/student" className="mt-4 inline-flex rounded-2xl border-2 border-[var(--baron-pebble)] bg-white px-3 py-2 font-black">
        Home
      </Link>
      {grownUps ? (
        <Link href="/student/parent" className="mt-3 flex items-center gap-2 font-black text-sm">
          <img src="/baron/icons/grown-ups.svg" alt="" className="size-5" />
          Grown-ups
        </Link>
      ) : null}
    </aside>
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="mb-4 flex items-center gap-3">
        <BaronSecondaryButton href={backHref} className="w-[120px]">
          Back
        </BaronSecondaryButton>
        <p className="flex-1 text-center font-black text-[#788295]">{title}</p>
        <div className="flex items-center gap-2 rounded-[20px] bg-[var(--baron-sunshine)] px-3 py-2 font-black">
          <img src="/baron/icons/star.svg" alt="" className="size-6" />
          {stars}
        </div>
        <BaronSpeakerButton />
      </div>
      <div className="flex flex-1 flex-col items-center rounded-[28px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-paper)]/95 p-4 md:p-6">
        {children}
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <span className="font-black">{stepLabel}</span>
        <BaronPrimaryButton onClick={onNext} disabled={nextDisabled} className="min-w-[160px]">
          {nextLabel}
        </BaronPrimaryButton>
      </div>
    </div>
  </div>
);
