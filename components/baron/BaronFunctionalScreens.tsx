"use client";

import Link from "next/link";
import {
  baronLesson,
  baronPrintables,
  baronWords,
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

export const BaronUnitMapView = ({ child }: { child: BaronChild }) => {
  const { progress, currentStage } = useBaronLearning();
  return (
    <Screen title="Unit map" backHref="/student">
      <p className="baron-display text-center text-2xl font-semibold md:text-[32px]">
        {child.name}&apos;s adventure path
      </p>
      <div className="mx-auto grid w-full max-w-3xl gap-4 md:grid-cols-2">
        <Link
          href="/student/lessons/hello-computer"
          className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6 text-center text-xl font-black shadow-[0_5px_0_0_var(--baron-shadow)]"
        >
          Meet the Computer
          <span className="mt-2 block text-sm font-extrabold text-[#788295]">
            {progress.lessonComplete ? "Complete" : `Now: ${stageLabels[currentStage]}`}
          </span>
        </Link>
        {[
          {
            label: "Mouse meadow",
            href: stagePath("play"),
            ready: progress.completedStages.includes("watch") || progress.completedStages.includes("play"),
          },
          {
            label: "Keyboard cove",
            href: stagePath("do"),
            ready: progress.completedStages.includes("play") || progress.completedStages.includes("do"),
          },
          {
            label: "Safety garden",
            href: stagePath("review"),
            ready: progress.completedStages.includes("star") || progress.completedStages.includes("review"),
          },
        ].map((item) =>
          item.ready ? (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6 text-center text-xl font-black shadow-[0_5px_0_0_var(--baron-shadow)]"
            >
              {item.label}
              <span className="mt-2 block text-sm font-extrabold text-[#788295]">Open</span>
            </Link>
          ) : (
            <div
              key={item.label}
              className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6 text-center text-xl font-black opacity-50"
            >
              {item.label}
              <span className="mt-2 block text-sm font-extrabold text-[#788295]">Locked</span>
            </div>
          ),
        )}
      </div>
      <BaronPrimaryButton href={stagePath(currentStage)}>Continue lesson</BaronPrimaryButton>
    </Screen>
  );
};

export const BaronLessonHubView = () => {
  const { stageState, currentStage, progress } = useBaronLearning();
  return (
    <Screen title={baronLesson.unitTitle} backHref="/student/map">
      <Pixel size="md" />
      <p className="baron-display max-w-xl text-center text-[28px] font-semibold md:text-[32px]">
        {baronLesson.title}
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        {(["watch", "play", "do", "star"] as BaronLessonStage[]).map((stage) => (
          <ProgressStep key={stage} label={stageLabels[stage]} state={stageState(stage)} />
        ))}
      </div>
      <BaronPrimaryButton href={progress.lessonComplete ? "/student/certificate" : stagePath(currentStage)}>
        {progress.lessonComplete ? "View certificate" : `Continue ${stageLabels[currentStage]}`}
      </BaronPrimaryButton>
    </Screen>
  );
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
        <p className="baron-display text-[40px] font-semibold">
          {score && score.correct === score.total ? "You did it!" : "Great trying!"}
        </p>
        <p className="mt-3 text-xl font-extrabold">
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

export const BaronWordWallView = () => {
  const { progress } = useBaronLearning();
  return (
    <Screen title="Word wall" backHref="/student">
      <div className="grid w-full max-w-3xl gap-4 md:grid-cols-2">
        {baronWords.map((word) => {
          const known = progress.knownWords.includes(word.id);
          return (
            <div
              key={word.id}
              className={cn(
                "rounded-[28px] border-2 border-[var(--baron-midnight)] p-6",
                known ? "bg-[var(--baron-sunshine)]" : "bg-white opacity-60",
              )}
            >
              <p className="baron-display text-[32px] font-semibold">{word.label}</p>
              <p className="mt-2 font-extrabold">{word.hint}</p>
              <p className="mt-2 text-sm font-black">{known ? "Learned" : "Not yet"}</p>
            </div>
          );
        })}
      </div>
      <BaronPrimaryButton href="/student/creations">My Creations</BaronPrimaryButton>
    </Screen>
  );
};

export const BaronCreationsView = ({ child }: { child: BaronChild }) => {
  const { progress } = useBaronLearning();
  const items = progress.creations.length
    ? progress.creations
    : ["No creations yet — finish Play, Do or Review"];
  return (
    <Screen title="My Creations" backHref="/student/word-wall">
      <p className="baron-display text-center text-[28px] font-semibold">{child.name}&apos;s gallery</p>
      <div className="grid w-full max-w-3xl gap-4 md:grid-cols-2">
        {items.map((title) => (
          <div key={title} className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6">
            <div className="mb-4 flex aspect-video items-center justify-center rounded-2xl bg-[var(--baron-paper)]">
              <img src="/baron/devices/computer.svg" alt="" className="size-16 opacity-70" />
            </div>
            <p className="font-black">{title}</p>
          </div>
        ))}
      </div>
    </Screen>
  );
};

export const BaronTogetherView = () => {
  const { progress, addTeamPetal } = useBaronLearning();
  return (
    <Screen title="Class team goal" backHref="/student">
      <img src="/baron/icons/flower.svg" alt="" className="h-48 w-auto" />
      <p className="baron-display max-w-xl text-center text-[32px] font-semibold">
        Water the class flower together
      </p>
      <p className="text-center text-lg font-extrabold">{progress.teamPetals} of 5 petals grown</p>
      <div className="flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "size-8 rounded-full border-2 border-[var(--baron-midnight)]",
              i < progress.teamPetals ? "bg-[var(--baron-mint)]" : "bg-white",
            )}
          />
        ))}
      </div>
      <BaronPrimaryButton onClick={addTeamPetal} disabled={progress.teamPetals >= 5}>
        {progress.teamPetals >= 5 ? "Garden full!" : "Add a petal"}
      </BaronPrimaryButton>
    </Screen>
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
          <p className="baron-display text-[28px] font-semibold">{child.name}&apos;s discoveries</p>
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
  const { progress } = useBaronLearning();
  const celebrated = progress.lessonComplete;

  return (
    <div className="flex flex-1 flex-col gap-6">
      <BaronPageHeader title="Certificate" backHref="/student/progress" autoSpeak={false} />
      {celebrated ? <ConfettiBurst active count={180} /> : null}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
        <div className="relative w-full max-w-3xl rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-8">
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex-1 text-center">
              <img src="/brand/ni-logo.png" alt="Nugi Innovations" className="mx-auto h-12 w-auto" />
              <p className="baron-display mt-4 text-[36px] font-semibold">Well done, {child.name}!</p>
              <p className="mt-3 font-extrabold">
                {celebrated
                  ? "Completed Lesson 1: Hello, Computer!"
                  : "Keep going — finish the quiz to unlock this certificate."}
              </p>
              <p className="mt-2 font-black">{progress.stars} stars</p>
              {celebrated ? (
                <p className="mt-3 text-lg font-black text-[#178a56]">You did an amazing job!</p>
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
              <p className="text-xl font-black">Volume</p>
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
          ["/student/together", "Class team goal"],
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
    <Screen title="Parent corner" backHref="/student/settings">
      <div className="w-full max-w-3xl rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-6">
        <p className="baron-display text-[28px] font-semibold">Grown-up check</p>
        <p className="mt-2 font-extrabold">
          {child.name} has {progress.stars} stars · lesson {progress.lessonComplete ? "complete" : "in progress"}
        </p>
      </div>
      <div className="grid w-full max-w-3xl gap-4 md:grid-cols-2">
        <div className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-mint)] p-6">
          <p className="baron-display text-2xl font-semibold">At-home tips</p>
          <p className="mt-3 font-extrabold">Sit together for Watch, then let them lead Play and Do.</p>
        </div>
        <div className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-6">
          <p className="baron-display text-2xl font-semibold">Printable activities</p>
          <div className="mt-4 space-y-3">
            {baronPrintables.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 rounded-[20px] bg-white px-4 py-3">
                <span className="font-black">{item.title}</span>
                <span className="rounded-[16px] bg-[var(--baron-blueberry)] px-3 py-2 text-sm font-black opacity-60">
                  PDF soon
                </span>
              </div>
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
        <p className="baron-display text-[28px] font-semibold">{child.name}</p>
      </div>
      <div className="grid w-full max-w-3xl gap-4 md:grid-cols-3">
        {[
          ["Lessons done", progress.lessonComplete ? 1 : 0],
          ["Stars", progress.stars],
          ["Stickers", progress.unlockedStickers.length],
        ].map(([label, value]) => (
          <div key={String(label)} className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 text-center">
            <p className="text-sm font-black text-[#788295]">{label}</p>
            <p className="baron-display mt-2 text-[32px] font-semibold">{value}</p>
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
    <Screen title="Welcome back" backHref="/student/who">
      <img src={child.avatar} alt="" className="size-28" />
      <p className="baron-display text-center text-[40px] font-semibold">Welcome back, {child.name}!</p>
      <div className="flex items-center gap-3 rounded-[20px] bg-[var(--baron-sunshine)] px-4 py-3">
        <img src="/baron/icons/star.svg" alt="" className="size-10" />
        <span className="baron-display text-[28px] font-semibold">{progress.stars} stars saved</span>
      </div>
      <BaronPrimaryButton href={stagePath(currentStage)}>Continue adventure</BaronPrimaryButton>
    </Screen>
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
      <p className="text-xl font-black">{label}</p>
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
