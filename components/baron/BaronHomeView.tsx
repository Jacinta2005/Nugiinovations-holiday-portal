"use client";

import Link from "next/link";
import { type BaronChild } from "@/lib/portal/baron-content";
import { helloComputerLesson, stagePath } from "@/lib/portal/baron-curriculum";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPageHeader, BaronPrimaryButton, ProgressStep } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { NugiBaronLogo } from "@/components/baron/NugiBaronLogo";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";

export const BaronHomeView = ({ child }: { child: BaronChild }) => {
  const { progress, stageState, currentStage } = useBaronLearning();
  const continueHref = progress.lessonComplete
    ? "/student/lessons/hello-computer/you-did-it"
    : stagePath("hello-computer", currentStage as never);
  const currentPrompt =
    helloComputerLesson.stages.find((s) => s.id === currentStage)?.prompt ||
    "Tap Play to start your lesson with Pixel.";
  const task = progress.lessonComplete
    ? `Hello, ${child.name}! You finished Lesson 1. Open your certificate or keep exploring.`
    : `Hello, ${child.name}! Your task: ${currentPrompt}`;

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="relative z-10">
        <NugiBaronLogo />
      </div>
      <BaronPageHeader
        title={`Hello, ${child.name}!`}
        backHref="/student/who"
        speakText={task}
        leading={
          <img
            src={child.avatar}
            alt=""
            className="size-10 shrink-0 rounded-full object-contain md:size-12"
          />
        }
      />
      <div className="relative z-10 flex flex-1 flex-col items-center gap-6 lg:flex-row lg:items-end lg:justify-center lg:gap-10">
        <Pixel size="lg" />
        <div className="flex w-full max-w-[480px] flex-col items-center gap-4">
          <div className="flex w-full flex-col items-center">
            <div className="relative z-10 flex w-full flex-col items-center gap-3 rounded-[24px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-5 py-5 shadow-[0_5px_0_0_var(--baron-shadow)]">
              <h2 className="baron-display text-center text-lg font-semibold md:text-xl">
                {helloComputerLesson.title}
              </h2>
              <BaronPrimaryButton href={continueHref} className="w-full max-w-[280px]">
                {progress.lessonComplete ? "You did it!" : progress.completedStages.length ? "Continue" : "Play"}
              </BaronPrimaryButton>
            </div>
            {/* Sign post sits under the board in normal flow so it can't cover Watch/Tap/Draw */}
            <div className="h-10 w-5 rounded-b-lg bg-[var(--baron-midnight)]" aria-hidden />
          </div>
          <div className="flex flex-wrap justify-center gap-3 md:gap-5">
            {(["watch", "tap-computer", "draw-computer"] as const).map((stage) => (
              <ProgressStep
                key={stage}
                label={stage === "tap-computer" ? "Tap" : stage === "draw-computer" ? "Draw" : "Watch"}
                state={stageState(stage)}
              />
            ))}
          </div>
          <Link
            href="/student/adventure"
            className="text-sm font-black underline"
            onClick={() => {
              unlockBaronAudio();
              playBaronSfx("trail");
            }}
          >
            My adventure
          </Link>
        </div>
        <Link
          href="/student/together"
          className="baron-interactive flex w-36 flex-col items-center gap-1"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("garden");
          }}
        >
          <img src="/baron/icons/flower.svg" alt="" className="h-[160px] w-auto object-contain" />
          <span className="baron-display text-lg font-semibold">Garden</span>
          <span className="text-sm font-black">
            {Math.min(
              50,
              progress.stars +
                progress.completedStages.length * 3 +
                progress.knownWords.length * 2 +
                progress.creations.length * 2 +
                progress.teamPetals +
                (progress.lessonComplete ? 5 : 0),
            )}
            /50
          </span>
        </Link>
      </div>
    </div>
  );
};
