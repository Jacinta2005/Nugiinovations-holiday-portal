"use client";

import Link from "next/link";
import { type BaronChild } from "@/lib/portal/baron-content";
import { helloComputerLesson, stagePath } from "@/lib/portal/baron-curriculum";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPageHeader, BaronPrimaryButton, ProgressStep } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { FunComputer } from "@/components/baron/FunComputer";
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
      <BaronPageHeader title={`Hello, ${child.name}!`} backHref="/student/who" speakText={task} />
      <div className="relative z-10 flex flex-wrap items-center gap-4 md:gap-6">
        <div className="flex w-20 flex-col items-center gap-2">
          <img src={child.avatar} alt="" className="size-20 rounded-full object-contain" />
          <span className="baron-display text-[28px] font-semibold">{child.name}</span>
        </div>
        <button
          type="button"
          className="baron-interactive flex items-center gap-4 rounded-[20px] bg-[var(--baron-sunshine)] p-4"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("star");
          }}
        >
          <img src="/baron/icons/star.svg" alt="" className="size-8 baron-bounce-soft" />
          <span className="baron-display text-[28px] font-semibold">{progress.stars}</span>
        </button>
        <Link
          href="/student/chest"
          aria-label="Open treasure chest"
          className="baron-interactive"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("coins");
          }}
        >
          <img src="/baron/icons/chest.svg" alt="" className="size-20" />
        </Link>
        <FunComputer size="sm" />
      </div>
      <div className="relative z-10 flex flex-1 flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-center lg:gap-12">
        <Pixel size="lg" />
        <div className="flex w-full max-w-[520px] flex-col items-center gap-6">
          <div className="relative w-full">
            <div className="absolute left-1/2 top-20 h-[120px] w-6 -translate-x-1/2 rounded-xl bg-[var(--baron-midnight)]" />
            <div className="relative z-10 flex flex-col items-center gap-4 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] p-6">
              <h2 className="baron-display text-center text-[28px] font-semibold md:text-[32px]">
                {helloComputerLesson.title}
              </h2>
              <BaronPrimaryButton href={continueHref} className="w-full max-w-[336px]">
                {progress.lessonComplete ? "You did it!" : progress.completedStages.length ? "Continue" : "Play"}
              </BaronPrimaryButton>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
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
            className="font-black underline"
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
          className="baron-interactive flex w-40 flex-col items-center gap-2"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("garden");
          }}
        >
          <img src="/baron/icons/flower.svg" alt="" className="h-[180px] w-[128px] object-contain" />
          <span className="baron-display text-2xl font-semibold">Garden</span>
          <span className="font-black">{progress.teamPetals}/5 flowers</span>
        </Link>
      </div>
    </div>
  );
};
