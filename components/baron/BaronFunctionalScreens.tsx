"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  baronLesson,
  baronPrintables,
  stagePath,
  type BaronChild,
  type BaronLessonStage,
} from "@/lib/portal/baron-content";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { QuizActivity, StageGate, StarActivity, WatchActivity } from "@/components/baron/BaronActivities";
import {
  KeyboardCoveScreen,
  MouseMeadowScreen,
  SafetyGardenScreen,
} from "@/components/baron/BaronWorldActivities";
import { BaronTreasureView } from "@/components/baron/BaronTreasureView";
import { BaronPageHeader, BaronPrimaryButton, ProgressStep } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { ConfettiBurst } from "@/components/baron/ConfettiBurst";
import { playBaronSfx, startBaronMusic, stopBaronMusic, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/portal/actions";

const stageLabels: Record<BaronLessonStage, string> = {
  watch: "Watch",
  play: "Play",
  do: "Do",
  star: "Star",
  review: "Review",
  quiz: "Quiz",
  "tap-computer": "Tap a computer",
  "draw-computer": "Draw a computer",
  "star-time": "Star time",
  "treasure-trail": "Treasure trail",
};

export const BaronLessonStageView = ({ stage }: { stage: BaronLessonStage; child: BaronChild }) => {
  const { stageState } = useBaronLearning();
  const immersive = stage === "play" || stage === "do" || stage === "review";

  if (immersive) {
    return (
      <StageGate stage={stage}>
        {stage === "play" ? <MouseMeadowScreen /> : null}
        {stage === "do" ? <KeyboardCoveScreen /> : null}
        {stage === "review" ? <SafetyGardenScreen /> : null}
      </StageGate>
    );
  }

  return (
    <Screen title={baronLesson.title} backHref="/student/lessons/hello-computer">
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {(["watch", "play", "do", "star"] as BaronLessonStage[]).map((s) => (
          <ProgressStep key={s} label={stageLabels[s]} state={stageState(s)} />
        ))}
      </div>
      <StageGate stage={stage}>
        {stage === "watch" ? <WatchActivity /> : null}
        {stage === "star" ? <StarActivity /> : null}
        {stage === "quiz" ? <QuizActivity /> : null}
      </StageGate>
    </Screen>
  );
};

export const BaronQuizResultsView = ({ child }: { child: BaronChild }) => {
  const { progress } = useBaronLearning();
  const score = progress.quizScore;
  return (
    <Screen title="Quiz results" backHref={stagePath("quiz")}>
      <div className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-mint)] p-8 text-center">
        <p className="baron-display text-[26px] font-semibold">
          {score && score.correct === score.total ? "You did it!" : "Great trying!"}
        </p>
        <p className="mt-3 text-base font-extrabold">
          {child.name} got {score?.correct ?? 0} of {score?.total ?? 3}
        </p>
        <p className="mt-2 font-black">{progress.stars} stars saved</p>
      </div>
      <Pixel size="md" />
      <div className="flex flex-wrap justify-center gap-3">
        <BaronPrimaryButton
          href="/student/certificate"
          onClick={() => {
            unlockBaronAudio();
          }}
        >
          See certificate
        </BaronPrimaryButton>
        <Link href="/student/chest" className="baron-btn-secondary" onClick={() => playBaronSfx("coins")}>
          Open chest
        </Link>
      </div>
    </Screen>
  );
};

export const BaronChestView = ({ child }: { child: BaronChild }) => <BaronTreasureView child={child} />;

export const BaronCreationsView = ({ child }: { child: BaronChild }) => {
  const { progress, advanceAdventure } = useBaronLearning();
  const items = progress.creations;
  const empty = items.length === 0;

  useEffect(() => {
    advanceAdventure(13);
  }, [advanceAdventure]);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader
        title="My Creations"
        backHref="/student/adventure"
        speakText={`${child.name}'s gallery. Finish Draw, Trail, or activities to hang new art on the wall.`}
      />
      <p className="relative z-10 text-center font-extrabold text-[#788295]">{child.name}&apos;s gallery wall</p>
      <div className="relative z-10 mx-auto w-full max-w-4xl flex-1">
        <div className="relative min-h-[320px] overflow-hidden rounded-[32px] border-[3px] border-[var(--baron-midnight)]/20 bg-[var(--baron-paper)] p-5 md:p-8">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(38,52,81,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(38,52,81,0.08) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          {empty ? (
            <div className="relative z-10 flex h-full min-h-[280px] flex-col items-center justify-center gap-4 text-center">
              <Pixel size="md" />
              <p className="baron-display text-xl font-semibold">No art yet</p>
              <p className="max-w-md font-extrabold text-[#788295]">
                Finish Draw a computer or Treasure trail to hang your first creation.
              </p>
              <BaronPrimaryButton href="/student/lessons/hello-computer/draw-computer">
                Go draw
              </BaronPrimaryButton>
            </div>
          ) : (
            <div className="relative z-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((title, index) => (
                <div
                  key={`${title}-${index}`}
                  className="rotate-[-1deg] rounded-[24px] border-[3px] border-[var(--baron-midnight)] bg-white p-4 shadow-[0_5px_0_0_var(--baron-shadow)] odd:rotate-[1.5deg]"
                >
                  <div className="mb-3 flex aspect-[4/3] items-center justify-center rounded-[18px] bg-[var(--baron-blueberry)]/40">
                    <img
                      src={index % 2 === 0 ? "/baron/devices/computer.svg" : "/baron/icons/star.svg"}
                      alt=""
                      className="size-16 object-contain"
                    />
                  </div>
                  <p className="text-center font-black">{title}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const BaronProgressView = ({ child }: { child: BaronChild }) => {
  const { progress, stageState, currentStage } = useBaronLearning();
  const milestones = [
    { id: "watch", label: "Watch" },
    { id: "tap-computer", label: "Tap" },
    { id: "draw-computer", label: "Draw" },
    { id: "star-time", label: "Star" },
    { id: "treasure-trail", label: "Trail" },
    { id: "quiz", label: "Quiz" },
  ] as const;
  return (
    <Screen
      title="My progress"
      backHref="/student"
      speakText={`${child.name}'s discoveries. You have ${progress.stars} stars. Tap Keep learning to continue your current task.`}
    >
      <div className="flex items-center gap-4">
        <img src={child.avatar} alt="" className="size-20" />
        <div>
          <p className="baron-display text-xl font-semibold">{child.name}&apos;s discoveries</p>
          <p className="font-extrabold flex items-center gap-2">
            <img src="/baron/icons/star.svg" alt="" className="size-6" />
            {progress.stars} stars saved
          </p>
        </div>
      </div>
      <div className="flex w-full max-w-4xl flex-wrap justify-center gap-4">
        {milestones.map((m) => (
          <ProgressStep key={m.id} label={m.label} state={stageState(m.id)} />
        ))}
      </div>
      <BaronPrimaryButton href={progress.lessonComplete ? "/student/certificate" : stagePath(currentStage as never)}>
        {progress.lessonComplete ? "Certificate" : "Keep learning"}
      </BaronPrimaryButton>
      <Pixel size="sm" />
    </Screen>
  );
};

export const BaronCertificateView = ({ child }: { child: BaronChild }) => {
  const { progress, advanceAdventureThrough } = useBaronLearning();
  const celebrated = progress.lessonComplete;

  useEffect(() => {
    if (celebrated) advanceAdventureThrough(8);
  }, [advanceAdventureThrough, celebrated]);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader title="Certificate" backHref="/student/adventure" autoSpeak={false} />
      {celebrated ? <ConfettiBurst active count={180} /> : null}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
        <div className="relative w-full max-w-3xl rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-8">
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex-1 text-center">
              <img src="/brand/ni-logo.png" alt="Nugi Innovations" className="mx-auto h-12 w-auto" />
              <p className="baron-display mt-4 text-[24px] font-semibold">Well done, {child.name}!</p>
              <p className="mt-3 font-extrabold">
                {celebrated
                  ? "Completed Lesson 1: Hello, Computer!"
                  : "Keep going — finish the quiz to unlock this certificate."}
              </p>
              <p className="mt-2 font-black">{progress.stars} stars</p>
              {celebrated ? (
                <p className="mt-3 text-sm font-black text-[#178a56]">You did an amazing job!</p>
              ) : null}
            </div>
            <Pixel size="md" />
          </div>
        </div>
        {!celebrated ? (
          <BaronPrimaryButton href={stagePath("quiz")}>Finish quiz</BaronPrimaryButton>
        ) : (
          <BaronPrimaryButton href="/student">Back home</BaronPrimaryButton>
        )}
      </div>
    </div>
  );
};

export const BaronSettingsView = () => {
  const { progress, updateSettings, resetLesson } = useBaronLearning();
  const s = progress.settings;
  return (
    <Screen
      title="Settings"
      backHref="/student"
      speakText="Settings. Turn read-aloud tasks on to hear instructions. Use the speaker for background music. Adjust volume here."
    >
      <div className="w-full max-w-3xl space-y-4 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6">
        <ToggleRow
          label="Read-aloud tasks"
          description="Hear each task spoken out loud"
          value={s.readAloud ? "On" : "Off"}
          onClick={() => updateSettings({ readAloud: !s.readAloud })}
        />
        <ToggleRow
          label="Game sounds"
          description="Button clicks, coins, pages, cheers"
          value={s.soundsMuted ? "Muted" : "On"}
          onClick={() => updateSettings({ soundsMuted: !s.soundsMuted })}
        />
        <ToggleRow
          label="Background music"
          description="Also toggled by the speaker button (top right)"
          value={s.musicMuted ? "Off" : "On"}
          onClick={() => {
            if (s.musicMuted) {
              startBaronMusic();
              updateSettings({ musicMuted: false });
            } else {
              stopBaronMusic();
              updateSettings({ musicMuted: true });
            }
          }}
        />
        <div className="border-b border-[var(--baron-pebble)] py-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-base font-black">Volume</p>
              <p className="text-sm font-bold text-[#788295]">How loud should sounds be?</p>
            </div>
            <span className="font-black">{s.volume}</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={s.volume}
            onChange={(e) => updateSettings({ volume: Number(e.target.value) })}
            className="w-full accent-[var(--baron-blueberry)]"
          />
          <p className="mt-2 text-xs font-bold text-[#788295]">
            Tip: Aa hears the task · speaker plays or mutes background music
          </p>
        </div>
        <ToggleRow
          label="Reminders"
          description="Gentle nudges to come back"
          value={s.reminders ? "On" : "Off"}
          onClick={() => updateSettings({ reminders: !s.reminders })}
        />
        <ToggleRow
          label="Text size"
          description="Bigger words for little readers"
          value={s.textSize === "large" ? "Large" : "Normal"}
          onClick={() => updateSettings({ textSize: s.textSize === "large" ? "normal" : "large" })}
        />
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <BaronPrimaryButton href="/student/parent">Grown-up corner</BaronPrimaryButton>
        <button type="button" className="baron-btn-secondary" onClick={resetLesson}>
          Reset lesson
        </button>
        <form action={signOut}>
          <button type="submit" className="baron-btn-secondary">
            Sign out
          </button>
        </form>
      </div>
      <div className="grid w-full max-w-3xl grid-cols-2 gap-3 md:grid-cols-3">
        {[
          ["/student/welcome-back", "Welcome back"],
          ["/student/break", "Break time"],
          ["/student/offline", "Offline"],
          ["/student/certificate", "Certificate"],
          ["/student/together", "Growing garden"],
          ["/student/creations", "My Creations"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="rounded-[20px] border-2 border-[var(--baron-pebble)] bg-white px-3 py-3 text-center font-black"
          >
            {label}
          </Link>
        ))}
      </div>
    </Screen>
  );
};

export const BaronParentView = ({ child }: { child: BaronChild }) => {
  const { progress } = useBaronLearning();
  return (
    <Screen
      title="Parent corner"
      backHref="/student/settings"
      speakText={`Grown-up corner for ${child.name}. Read tips and open printable sheets.`}
    >
      <div className="w-full max-w-3xl rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6">
        <p className="baron-display text-xl font-semibold">Grown-up check</p>
        <p className="mt-2 font-extrabold">
          {child.name} has {progress.stars} stars · lesson {progress.lessonComplete ? "complete" : "in progress"}
        </p>
      </div>
      <div className="grid w-full max-w-3xl gap-4 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-mint)] p-6">
          <p className="baron-display text-2xl font-semibold">At-home tips</p>
          <p className="mt-3 font-extrabold">Sit together for Watch, then let them lead Tap and Draw.</p>
        </div>
        <div className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-6">
          <p className="baron-display text-2xl font-semibold">Printable activities</p>
          <div className="mt-4 space-y-3">
            {baronPrintables.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="baron-interactive flex items-center justify-between gap-3 rounded-[20px] bg-white px-4 py-3"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("pages");
                }}
              >
                <span>
                  <span className="block font-black">{item.title}</span>
                  <span className="text-sm font-bold text-[#788295]">{item.blurb}</span>
                </span>
                <span className="rounded-[16px] bg-[var(--baron-blueberry)] px-3 py-2 text-sm font-black">
                  Open
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <BaronPrimaryButton href="/student/parent/progress">Progress dashboard</BaronPrimaryButton>
    </Screen>
  );
};

export const BaronParentProgressView = ({ child }: { child: BaronChild }) => {
  const { progress } = useBaronLearning();
  const skills = [
    { id: "point", label: "Pointing", progress: Math.min(100, progress.completedStages.includes("play") ? 80 : 20) },
    { id: "click", label: "Clicking", progress: Math.min(100, progress.completedStages.includes("do") ? 70 : 15) },
    { id: "listen", label: "Listening", progress: Math.min(100, progress.completedStages.includes("watch") ? 75 : 10) },
  ];
  return (
    <Screen title="Parent progress" backHref="/student/parent">
      <div className="flex flex-wrap items-center gap-4">
        <img src={child.avatar} alt="" className="size-16" />
        <p className="baron-display text-xl font-semibold">{child.name}</p>
      </div>
      <div className="grid w-full max-w-3xl gap-4 md:grid-cols-3">
        {[
          ["Lessons done", progress.lessonComplete ? 1 : 0],
          ["Stars", progress.stars],
          ["Stickers", progress.unlockedStickers.length],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 text-center">
            <p className="text-sm font-black text-[#788295]">{label}</p>
            <p className="baron-display mt-2 text-[22px] font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="w-full max-w-3xl space-y-4 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6">
        {skills.map((skill) => (
          <div key={skill.id}>
            <div className="mb-2 flex justify-between font-black">
              <span>{skill.label}</span>
              <span>{skill.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-[var(--baron-pebble)]">
              <div className="h-2 rounded-full bg-[var(--baron-blueberry)]" style={{ width: `${skill.progress}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Screen>
  );
};

export const BaronWelcomeBackView = ({ child }: { child: BaronChild }) => {
  const { progress, currentStage } = useBaronLearning();
  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader
        title="Welcome back"
        backHref="/student/who"
        speakText={`Welcome back, ${child.name}! You have ${progress.stars} stars saved. Continue your adventure.`}
      />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
        <div className="relative flex w-full max-w-xl flex-col items-center gap-5 overflow-hidden rounded-[36px] border-[3px] border-[var(--baron-midnight)]/20 bg-gradient-to-b from-[var(--baron-sunshine)]/60 to-[var(--baron-mint)]/50 p-8 text-center">
          <img src="/baron/scenery/cloud-1.svg" alt="" className="absolute left-6 top-4 h-10 opacity-80" />
          <img src={child.avatar} alt="" className="relative z-10 size-28 rounded-full border-[3px] border-[var(--baron-midnight)] bg-white object-contain" />
          <p className="baron-display relative z-10 text-[26px] font-semibold">Welcome back, {child.name}!</p>
          <div className="relative z-10 flex items-center gap-3 rounded-[20px] bg-white/90 px-4 py-3">
            <img src="/baron/icons/star.svg" alt="" className="size-10" />
            <span className="baron-display text-xl font-semibold">{progress.stars} stars saved</span>
          </div>
          <Pixel size="md" />
        </div>
        <BaronPrimaryButton href={stagePath(currentStage)} className="w-[300px]">
          Continue adventure
        </BaronPrimaryButton>
      </div>
    </div>
  );
};

const ToggleRow = ({
  label,
  description,
  value,
  onClick,
}: {
  label: string;
  description: string;
  value: string;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={() => {
      playBaronSfx("click-select");
      onClick();
    }}
    className="baron-interactive flex w-full items-center justify-between gap-4 border-b border-[var(--baron-pebble)] py-4 text-left last:border-0"
  >
    <div>
      <p className="text-base font-black">{label}</p>
      <p className="text-sm font-bold text-[#788295]">{description}</p>
    </div>
    <span className="rounded-full bg-[var(--baron-mint)] px-4 py-2 font-black">{value}</span>
  </button>
);

const Screen = ({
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
    <BaronPageHeader title={title} backHref={backHref} speakText={speakText} />
    <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">{children}</div>
  </div>
);
