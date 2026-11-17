"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPrimaryButton, BaronSecondaryButton, BaronSpeakerButton } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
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

export const KeyboardCoveScreen = () => {
  const router = useRouter();
  const { progress, completeStage, setKeyboardCoveStep, advanceAdventure } = useBaronLearning();
  const step = progress.keyboardCoveStep;
  const [pressedSpace, setPressedSpace] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        setPressedSpace(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (step < 3) setKeyboardCoveStep(3);
  }, [setKeyboardCoveStep, step]);

  const onNext = () => {
    if (!pressedSpace) return;
    completeStage("draw-computer", { stars: 1, word: "type", creation: "Keyboard rainbow", hat: "party" });
    advanceAdventure(10);
    router.push("/student/adventure");
  };

  const rows = [
    ["Q", "W", "E", "R", "T", "Y"],
    ["A", "S", "D", "F", "G", "H"],
    ["Z", "X", "C", "V", "B", "N"],
  ];

  return (
    <PracticeChrome
      title="Keyboard cove"
      stars={progress.stars}
      trail={[
        { label: "Mouse meadow", state: "done" },
        { label: "Keyboard cove", state: "current" },
        { label: "Safety garden", state: "locked" },
      ]}
      stepLabel="3 of 4"
      backHref={stagePath("play")}
      nextDisabled={!pressedSpace}
      onNext={onNext}
      nextLabel="Next"
      grownUps
    >
      <div className="mb-4 flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className={cn("h-2 flex-1 rounded-full", i < 3 ? "bg-[var(--baron-midnight)]" : "bg-[var(--baron-pebble)]")} />
        ))}
      </div>
      <h2 className="baron-display text-center text-[24px] font-semibold">Find the space bar.</h2>
      <p className="mb-4 text-center font-extrabold">It makes a gap between words.</p>
      <div className="flex w-full max-w-4xl flex-col gap-4 lg:flex-row">
        <div className="flex-1 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-4">
          <p className="mb-4 rounded-[16px] bg-[var(--baron-paper)] px-4 py-3 text-center text-base font-black">
            Hi {pressedSpace ? " " : "·"} Pixel!
          </p>
          <div className="space-y-2">
            {rows.map((row) => (
              <div key={row.join("-")} className="flex justify-center gap-1.5">
                {row.map((key) => (
                  <span
                    key={key}
                    className="flex size-10 items-center justify-center rounded-xl border-2 border-[var(--baron-pebble)] bg-white text-sm font-black md:size-12"
                  >
                    {key}
                  </span>
                ))}
              </div>
            ))}
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setPressedSpace(true)}
                className={cn(
                  "flex h-12 w-[70%] max-w-md items-center justify-center rounded-2xl border-2 border-[var(--baron-midnight)] font-black shadow-[0_4px_0_0_var(--baron-shadow)]",
                  pressedSpace ? "bg-[var(--baron-mint)]" : "bg-[var(--baron-blueberry)]",
                )}
              >
                {pressedSpace ? "✓ Space" : "Space"}
              </button>
            </div>
          </div>
          <p className="mt-3 text-center text-sm font-bold text-[#788295]">Tap it or press it on your keyboard.</p>
        </div>
        {pressedSpace ? (
          <div className="flex w-full flex-col items-center justify-center gap-3 rounded-[28px] bg-[var(--baron-sunshine)] p-5 lg:w-56">
            <Pixel size="sm" />
            <p className="baron-display text-center text-2xl font-semibold">Space superstar!</p>
            <span className="rounded-full bg-white px-3 py-1 font-black">+1 discovery</span>
          </div>
        ) : null}
      </div>
      {pressedSpace ? (
        <div className="mt-4 w-full max-w-4xl rounded-[20px] bg-[var(--baron-mint)] px-4 py-3 text-center font-black">
          You did it! A space makes room between words.
        </div>
      ) : null}
    </PracticeChrome>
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
        <img src="/brand/ni-logo.png" alt="Nugi Innovations" className="h-8 w-auto" />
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
