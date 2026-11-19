"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  baronLesson,
  baronPrintables,
  stagePath,
  type BaronChild,
  type BaronLessonStage,
} from "@/lib/portal/baron-content";
import { useBaronFamily } from "@/components/baron/BaronFamilyState";
import { useBaronLearning, type BaronChildProgress } from "@/components/baron/BaronLearningState";
import { QuizActivity, StageGate, StarActivity, WatchActivity } from "@/components/baron/BaronActivities";
import {
  KeyboardCoveScreen,
  MouseMeadowScreen,
  SafetyGardenScreen,
} from "@/components/baron/BaronWorldActivities";
import { BaronTreasureView } from "@/components/baron/BaronTreasureView";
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
import { NugiBaronLogo } from "@/components/baron/NugiBaronLogo";
import { playBaronSfx, startBaronMusic, stopBaronMusic, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { helloComputerLesson, stagePath as lessonStagePath } from "@/lib/portal/baron-curriculum";
import { cn } from "@/lib/utils";
import { signOut } from "@/lib/portal/actions";

const BaronSettingsLink = ({ className }: { className?: string }) => (
  <Link
    href="/student/settings"
    className={cn(
      "baron-interactive inline-flex size-12 shrink-0 items-center justify-center rounded-[16px] border-2 border-[var(--baron-pebble)] bg-white shadow-[0_3px_0_0_rgba(38,52,81,0.08)]",
      className,
    )}
    aria-label="Open family settings"
    onClick={() => {
      unlockBaronAudio();
      playBaronSfx("click-soft");
    }}
  >
    <img src="/baron/icons/settings.svg" alt="" className="size-7" />
  </Link>
);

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
  const router = useRouter();
  const { progress } = useBaronLearning();
  const score = progress.quizScore;
  const starCount = Math.min(3, Math.max(1, score?.correct ?? 1));
  const perfect = score && score.correct === score.total;

  const collect = () => {
    unlockBaronAudio();
    playBaronSfx("star");
    router.push("/student/certificate");
  };

  return (
    <div className="relative z-10 flex flex-1 flex-col items-center">
      <BaronPageHeader
        title={perfect ? "You did it!" : "Great trying!"}
        backHref={lessonStagePath("hello-computer", "quiz")}
        speakText={`You did it, ${child.name}! Great exploring. You earned a Computer explorer badge. Collect your rewards!`}
        speakStyle="cheer"
      />

      <ConfettiBurst active count={64} />

      <div className="flex w-full flex-1 flex-col items-center justify-center gap-6 px-2 py-4 md:gap-8">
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

export const BaronChestView = ({ child }: { child: BaronChild }) => <BaronTreasureView child={child} />;

type CreationCard = {
  id: string;
  label: string;
  kind: "computer" | "flower" | "star" | "chest" | "generic";
  tone: "sunshine" | "blueberry" | "mint" | "peach";
};

const creationTone: Record<CreationCard["tone"], string> = {
  sunshine: "bg-[var(--baron-sunshine)] border-[var(--baron-midnight)]",
  blueberry: "bg-[var(--baron-blueberry)] border-[var(--baron-midnight)]",
  mint: "bg-[var(--baron-mint)] border-[var(--baron-midnight)]",
  peach: "bg-[var(--baron-peach)] border-[var(--baron-midnight)]",
};

const mapCreation = (title: string, index: number): CreationCard => {
  const lower = title.toLowerCase();
  if (lower.includes("computer") || lower.includes("draw") || lower.includes("tap")) {
    return { id: `${title}-${index}`, label: "My computer", kind: "computer", tone: "sunshine" };
  }
  if (lower.includes("flower") || lower.includes("garden") || lower.includes("petal")) {
    return { id: `${title}-${index}`, label: "My flower", kind: "flower", tone: "blueberry" };
  }
  if (lower.includes("star") || lower.includes("certificate")) {
    return { id: `${title}-${index}`, label: title, kind: "star", tone: "mint" };
  }
  if (lower.includes("treasure") || lower.includes("chest") || lower.includes("trail")) {
    return { id: `${title}-${index}`, label: title, kind: "chest", tone: "peach" };
  }
  const tones: CreationCard["tone"][] = ["sunshine", "blueberry", "mint", "peach"];
  return { id: `${title}-${index}`, label: title, kind: "generic", tone: tones[index % tones.length] };
};

const CreationArt = ({ kind }: { kind: CreationCard["kind"] }) => {
  if (kind === "computer") return <FunComputer size="md" interactive={false} />;
  if (kind === "flower") return <img src="/baron/icons/flower.svg" alt="" className="h-20 w-auto object-contain md:h-24" />;
  if (kind === "star") return <img src="/baron/icons/star.svg" alt="" className="size-16 object-contain md:size-20" />;
  if (kind === "chest") return <img src="/baron/icons/chest.svg" alt="" className="size-16 object-contain md:size-20" />;
  return <img src="/baron/icons/pencil.svg" alt="" className="size-14 object-contain md:size-16" />;
};

const creationIdeas: { title: string; kind: CreationCard["kind"]; blurb: string }[] = [
  { title: "My computer", kind: "computer", blurb: "Draw Pixel’s computer" },
  { title: "My flower", kind: "flower", blurb: "A bright garden bloom" },
  { title: "Star sticker", kind: "star", blurb: "A shiny star for your wall" },
  { title: "Treasure map", kind: "chest", blurb: "A tiny trail adventure" },
  { title: "Mouse doodle", kind: "generic", blurb: "Clicky mouse sketch" },
];

export const BaronCreationsView = ({ child }: { child: BaronChild }) => {
  const { progress, advanceAdventure, addCreation } = useBaronLearning();
  const [making, setMaking] = useState(false);
  const [picked, setPicked] = useState(creationIdeas[0].title);
  const [customName, setCustomName] = useState("");
  const [selected, setSelected] = useState<CreationCard | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    advanceAdventure(13);
  }, [advanceAdventure]);

  const gallery: CreationCard[] = progress.creations.map(mapCreation);
  const idea = creationIdeas.find((item) => item.title === picked) || creationIdeas[0];
  const canSave = (customName.trim() || idea.title).length >= 2;

  const openMaker = () => {
    unlockBaronAudio();
    playBaronSfx("click-select");
    setJustAdded(false);
    setCustomName("");
    setPicked(creationIdeas[0].title);
    setMaking(true);
  };

  const saveCreation = () => {
    if (!canSave) return;
    const title = customName.trim() || idea.title;
    addCreation(title);
    unlockBaronAudio();
    playBaronSfx("success");
    setJustAdded(true);
    setMaking(false);
    setSelected(mapCreation(title, progress.creations.length));
  };

  const speakText = `My creations. ${child.name}, look at your art wall. Make something new with Pixel.`;

  return (
    <div className="relative z-10 flex flex-1 flex-col">
      {justAdded ? <ConfettiBurst active count={48} /> : null}

      <div className="relative flex h-[56px] w-full shrink-0 items-center">
        <BaronSecondaryButton href="/student" className="relative z-10 w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="pointer-events-none absolute inset-x-0 text-center baron-display text-2xl font-semibold text-[var(--baron-midnight)] md:text-[28px]">
          My creations
        </h1>
        <div className="relative z-10 ml-auto">
          <BaronSpeakerButton />
        </div>
        <BaronTaskNarrator text={speakText} onceKey={`my-creations::${child.id}`} />
      </div>

      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 py-4 md:gap-10">
        <div className="flex flex-wrap items-stretch justify-center gap-4 md:gap-6">
          {gallery.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx("pages");
                setSelected(card);
              }}
              className={cn(
                "baron-interactive flex w-[160px] flex-col overflow-hidden rounded-[28px] border-[3px] text-left shadow-[0_5px_0_0_var(--baron-shadow)] sm:w-[180px] md:w-[200px] md:rounded-[32px]",
                creationTone[card.tone],
              )}
            >
              <div className="flex aspect-[5/6] items-center justify-center bg-white px-3 py-4">
                <CreationArt kind={card.kind} />
              </div>
              <div className="flex min-h-[52px] items-center justify-center px-3 py-3">
                <p className="baron-display text-center text-base font-semibold leading-tight text-[var(--baron-midnight)] md:text-lg">
                  {card.label}
                </p>
              </div>
            </button>
          ))}

          <button
            type="button"
            onClick={openMaker}
            className="baron-interactive flex w-[160px] flex-col items-center justify-between rounded-[28px] border-[3px] border-dashed border-[var(--baron-midnight)] bg-white/90 px-4 py-5 shadow-[0_5px_0_0_rgba(38,52,81,0.06)] sm:w-[180px] md:w-[200px] md:rounded-[32px]"
            aria-label="Add a creation"
          >
            <img src="/baron/icons/pencil.svg" alt="" className="size-10 md:size-12" />
            <p className="baron-display text-center text-base font-semibold text-[var(--baron-midnight)] md:text-lg">
              Your next idea
            </p>
            <img src="/baron/icons/add.svg" alt="" className="size-12 md:size-14" />
          </button>
        </div>

        {gallery.length === 0 ? (
          <p className="text-center text-sm font-bold text-[#788295]">
            Your wall is ready. Tap the plus to add your first creation.
          </p>
        ) : null}

        <div className="flex items-end justify-center gap-3 md:gap-4">
          <Pixel size="md" interactive={false} className="!h-[130px] !w-[138px] md:!h-[156px] md:!w-[166px]" />
          <p className="baron-display mb-8 text-xl font-semibold text-[var(--baron-midnight)] md:mb-10 md:text-2xl">
            Make it yours!
          </p>
        </div>
      </div>

      <div className="flex shrink-0 justify-center pb-3">
        <BaronPrimaryButton className="h-[56px] w-[min(100%,320px)] text-lg md:w-[336px]" onClick={openMaker}>
          Make something
        </BaronPrimaryButton>
      </div>

      {making ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[var(--baron-midnight)]/35 p-4 sm:items-center">
          <div className="w-full max-w-lg rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-5 shadow-[0_8px_0_0_var(--baron-shadow)] md:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="baron-display text-2xl font-semibold">Add a creation</h2>
              <button
                type="button"
                className="baron-btn-secondary !h-11 px-4 text-sm"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("click-soft");
                  setMaking(false);
                }}
              >
                Close
              </button>
            </div>
            <p className="mt-2 text-sm font-bold text-[#788295]">Pick an idea, then save it to your wall.</p>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {creationIdeas.map((item) => {
                const active = picked === item.title;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      unlockBaronAudio();
                      playBaronSfx("pop");
                      setPicked(item.title);
                      if (!customName.trim()) setCustomName(item.title);
                    }}
                    className={cn(
                      "baron-interactive flex flex-col items-center gap-2 rounded-[22px] border-[3px] bg-white px-3 py-4",
                      active ? "border-[var(--baron-sunshine)] bg-[var(--baron-sunshine)]/40" : "border-[var(--baron-midnight)]",
                    )}
                  >
                    <CreationArt kind={item.kind} />
                    <span className="text-center text-sm font-black">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <label className="mt-4 block">
              <span className="text-sm font-black">Name it</span>
              <input
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                maxLength={28}
                placeholder={idea.title}
                className="mt-2 w-full rounded-[18px] border-2 border-[var(--baron-midnight)] bg-white px-4 py-3 text-base font-black"
              />
            </label>

            <div className="mt-5 flex justify-center">
              <BaronPrimaryButton className="min-w-[200px]" disabled={!canSave} onClick={saveCreation}>
                Save to wall
              </BaronPrimaryButton>
            </div>
          </div>
        </div>
      ) : null}

      {selected && !making ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--baron-midnight)]/35 p-4">
          <div
            className={cn(
              "w-full max-w-sm overflow-hidden rounded-[32px] border-[3px] shadow-[0_8px_0_0_var(--baron-shadow)]",
              creationTone[selected.tone],
            )}
          >
            <div className="flex aspect-square items-center justify-center bg-white p-6">
              <CreationArt kind={selected.kind} />
            </div>
            <div className="space-y-4 px-5 py-5">
              <p className="baron-display text-center text-2xl font-semibold">{selected.label}</p>
              <BaronPrimaryButton className="w-full" onClick={() => setSelected(null)}>
                Nice!
              </BaronPrimaryButton>
            </div>
          </div>
        </div>
      ) : null}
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
      {celebrated ? <ConfettiBurst active count={56} /> : null}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6">
        <div className="relative w-full max-w-3xl rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-8">
          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex-1 text-center">
              <div className="flex justify-center">
                <NugiBaronLogo />
              </div>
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

  const saveAndDone = () => {
    unlockBaronAudio();
    playBaronSfx("success");
  };

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="relative z-10 flex h-[56px] w-full items-center gap-2 md:gap-4">
        <BaronSecondaryButton href="/student" className="w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="baron-display min-w-0 flex-1 text-xl font-semibold text-[var(--baron-midnight)] md:text-[26px]">
          Family settings
        </h1>
        <Link
          href="/student/parent"
          className="baron-interactive shrink-0 rounded-[16px] border-2 border-[var(--baron-pebble)] bg-white px-3 py-2 text-sm font-black text-[var(--baron-midnight)] shadow-[0_3px_0_0_rgba(38,52,81,0.08)]"
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("click-soft");
          }}
        >
          Grown-ups
        </Link>
        <BaronSpeakerButton />
      </div>

      <BaronTaskNarrator
        text="Family settings. Make play comfortable. Grown-ups can open tips, printables, and progress."
        onceKey="family-settings"
      />

      <p className="relative z-10 max-w-2xl text-sm font-bold text-[#788295] md:text-base">
        Make Pixel Play comfortable for your family. Sound is optional; pictures and words always guide the way.
      </p>

      <div className="relative z-10 mx-auto w-full max-w-3xl space-y-4">
        <div className="space-y-1 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 md:p-6">
          <ToggleRow
            label="Read-aloud"
            description="Read instructions automatically."
            value={s.readAloud ? "On" : "Off"}
            onClick={() => updateSettings({ readAloud: !s.readAloud })}
          />
          <div className="border-b border-[var(--baron-pebble)] py-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <p className="text-base font-black">Volume</p>
                <p className="text-sm font-bold text-[#788295]">A comfortable listening level.</p>
              </div>
              <span className="font-black">{s.volume}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={s.volume}
              onChange={(e) => updateSettings({ volume: Number(e.target.value) })}
              className="w-full accent-[var(--baron-blueberry)]"
            />
          </div>
          <ToggleRow
            label="Gentle reminder"
            description="Optional family reminders. No streaks or pressure."
            value={s.reminders ? "On" : "Off"}
            onClick={() => updateSettings({ reminders: !s.reminders })}
          />
          <ToggleRow
            label="Game sounds"
            description="Button clicks, coins, pages, cheers"
            value={s.soundsMuted ? "Muted" : "On"}
            onClick={() => updateSettings({ soundsMuted: !s.soundsMuted })}
          />
          <ToggleRow
            label="Background music"
            description="Also toggled by the speaker button"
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
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              unlockBaronAudio();
              playBaronSfx("click-select");
              updateSettings({ textSize: s.textSize === "large" ? "normal" : "large" });
            }}
            className="baron-interactive flex items-center justify-between gap-3 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white px-5 py-5 text-left"
          >
            <span className="text-base font-black">Text size</span>
            <span className="inline-flex items-center gap-2 rounded-[16px] border-2 border-[var(--baron-pebble)] bg-[var(--baron-paper)] px-4 py-2 text-sm font-black">
              {s.textSize === "large" ? "Large" : "Normal"}
              <img src="/baron/icons/arrow-right.svg" alt="" className="size-4" />
            </span>
          </button>
          <div className="flex items-center justify-between gap-3 rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white px-5 py-5">
            <span className="text-base font-black">Language</span>
            <span className="inline-flex items-center gap-2 rounded-[16px] border-2 border-[var(--baron-pebble)] bg-[var(--baron-paper)] px-4 py-2 text-sm font-black">
              English
              <img src="/baron/icons/arrow-right.svg" alt="" className="size-4" />
            </span>
          </div>
        </div>

        <section className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-mint)]/50 p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="baron-display text-2xl font-semibold">Grown-ups</p>
              <p className="mt-1 text-sm font-bold text-[#788295]">
                Manage explorers, tips, printables, and progress.
              </p>
            </div>
            <Link
              href="/student/parent"
              className="baron-btn-primary !h-12 px-4 text-sm"
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx("click-soft");
              }}
            >
              Open corner
              <img src="/baron/icons/arrow-right.svg" alt="" className="size-4" />
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              { href: "/student/who", label: "Manage children", blurb: "Add, edit, or remove" },
              { href: "/student/parent", label: "Tips & printables", blurb: "Grown-up check" },
              { href: "/student/parent/progress", label: "Progress", blurb: "Stars and skills" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="baron-interactive rounded-[22px] border-2 border-[var(--baron-midnight)] bg-white px-4 py-4"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("pages");
                }}
              >
                <span className="block font-black">{item.label}</span>
                <span className="mt-1 block text-sm font-bold text-[#788295]">{item.blurb}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-center gap-3 pb-2">
          <BaronPrimaryButton href="/student" className="min-w-[220px]" onClick={saveAndDone}>
            Save settings
          </BaronPrimaryButton>
          <button
            type="button"
            className="baron-btn-secondary"
            onClick={() => {
              unlockBaronAudio();
              playBaronSfx("click-soft");
              resetLesson();
            }}
          >
            Reset lesson
          </button>
          <form action={signOut}>
            <button type="submit" className="baron-btn-secondary">
              Sign out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export const BaronParentView = ({ child }: { child: BaronChild }) => {
  const router = useRouter();

  const unlockFamilyTools = () => {
    unlockBaronAudio();
    playBaronSfx("success");
    if (typeof window !== "undefined") {
      sessionStorage.setItem("baron-parent-unlocked", "1");
    }
    router.push("/student/parent/progress");
  };

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="relative z-10 flex h-[56px] w-full items-center gap-2 md:gap-4">
        <BaronSecondaryButton href="/student" className="w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="baron-display min-w-0 flex-1 text-center text-xl font-semibold text-[var(--baron-midnight)] md:text-[26px]">
          Parent corner
        </h1>
        <div className="flex w-[112px] shrink-0 justify-end">
          <BaronSettingsLink />
        </div>
      </div>

      <BaronTaskNarrator
        text="Parent corner. A little grown-up check. Choose the answer to six plus three to open family tools."
        onceKey="parent-corner"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4">
        <section className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 shadow-[0_4px_0_0_rgba(38,52,81,0.06)] md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
            <div className="flex min-w-0 items-start gap-4">
              <div className="mt-0.5 flex size-11 shrink-0 items-center justify-center">
                <img src="/baron/icons/lock.svg" alt="" className="size-8" />
              </div>
              <div>
                <h2 className="text-xl font-black text-[var(--baron-midnight)] md:text-[22px]">
                  A little grown-up check
                </h2>
                <p className="mt-2 text-sm font-bold leading-6 text-[#7a8498] md:text-[15px]">
                  To open family tools, choose the answer to 6 + 3.
                </p>
              </div>
            </div>
            <BaronPrimaryButton
              className="!h-12 shrink-0 self-start px-5 text-sm md:self-center"
              onClick={unlockFamilyTools}
            >
              9 · Continue
            </BaronPrimaryButton>
          </div>
        </section>

        <div className="grid gap-4 md:grid-cols-2">
          <section className="flex flex-col rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 md:p-6">
            <h2 className="baron-display text-2xl font-semibold text-[var(--baron-midnight)]">Explore together</h2>
            <p className="mt-3 flex-1 text-sm font-bold leading-6 text-[#5b6578] md:text-base">
              Sit beside your child and let them lead. Point, name and celebrate what they notice. Try asking:
              &quot;Can you find the keyboard?&quot; There is no rush and every try counts.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm font-black text-[var(--baron-midnight)]">
              <span aria-hidden className="text-lg leading-none text-[#e86b8a]">
                ♥
              </span>
              Small clicks. Big discoveries.
            </p>
          </section>

          <section className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 md:p-6">
            <h2 className="baron-display text-2xl font-semibold text-[var(--baron-midnight)]">
              Off-screen discoveries
            </h2>
            <p className="mt-3 text-sm font-bold leading-6 text-[#5b6578] md:text-base">
              Keep exploring away from the tablet with simple, playful activities.
            </p>
            <div className="mt-4 space-y-3">
              {baronPrintables.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-[18px] border border-[var(--baron-pebble)] bg-[var(--baron-paper)]/80 px-3 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img src="/baron/icons/book.svg" alt="" className="size-6 shrink-0" />
                    <span className="truncate font-black text-[var(--baron-midnight)]">{item.title}</span>
                  </div>
                  <Link
                    href={item.href}
                    className="baron-btn-secondary !h-10 shrink-0 px-3 text-sm"
                    onClick={() => {
                      unlockBaronAudio();
                      playBaronSfx("pages");
                    }}
                  >
                    Print
                    <img src="/baron/icons/arrow-right.svg" alt="" className="size-4" />
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>

        <p className="text-center text-xs font-bold leading-5 text-[#9aa3b5] md:text-sm">
          Family tools stay with grown-ups. Learning is playful, private and free from rankings or time pressure.
        </p>
      </div>

      <div className="relative z-10 flex justify-center pb-2">
        <BaronSecondaryButton href="/student" className="min-w-[200px]">
          Back to {child.name}
        </BaronSecondaryButton>
      </div>
    </div>
  );
};

const readChildProgress = (childId: string): Partial<BaronChildProgress> | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(`baron-learning:${childId}`);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<BaronChildProgress>;
  } catch {
    return null;
  }
};

const skillLevel = (filled: number, midLabel: string): { filled: number; label: string } => {
  const level = Math.max(0, Math.min(3, filled));
  if (level >= 3) return { filled: 3, label: "Comfortable" };
  if (level === 2) return { filled: 2, label: midLabel };
  if (level === 1) return { filled: 1, label: "Trying together" };
  return { filled: 0, label: "Ready to start" };
};

const starsHint = (stars: number) => {
  if (stars >= 20) return 2;
  if (stars >= 8) return 1;
  if (stars > 0) return 1;
  return 0;
};

export const BaronParentProgressView = ({ child }: { child: BaronChild }) => {
  const { children: family } = useBaronFamily();
  const { childId: activeId, progress: activeProgress, currentStage } = useBaronLearning();
  const [viewId, setViewId] = useState(child.id || activeId);

  const viewed = family.find((c) => c.id === viewId) || family[0] || child;

  const progress = useMemo(() => {
    if (viewId === activeId) return activeProgress;
    const saved = readChildProgress(viewId);
    if (!saved) {
      return {
        stars: viewed.stars || 0,
        completedStages: [] as BaronLessonStage[],
        adventureIsland: 0,
        unlockedStickers: [] as string[],
        lessonComplete: false,
      };
    }
    return {
      stars: saved.stars ?? viewed.stars ?? 0,
      completedStages: saved.completedStages || [],
      adventureIsland: saved.adventureIsland || 0,
      unlockedStickers: saved.unlockedStickers || [],
      lessonComplete: !!saved.lessonComplete,
    };
  }, [activeId, activeProgress, viewId, viewed.stars]);

  const done = (stage: BaronLessonStage | string) =>
    progress.completedStages.includes(stage as BaronLessonStage) || progress.lessonComplete;

  // Design-friendly demo numbers when a seed explorer still has little stored progress
  const stars = progress.stars || viewed.stars || 0;
  const hint = starsHint(stars);
  const activities =
    progress.completedStages.length ||
    progress.adventureIsland ||
    Math.min(8, Math.max(0, Math.floor(stars / 3)));
  const badges = progress.unlockedStickers.length || (stars >= 12 ? 2 : stars > 0 ? 1 : 0);

  const computerFilled =
    (done("watch") ? 1 : 0) +
      (done("tap-computer") || done("play") ? 1 : 0) +
      (progress.lessonComplete ? 1 : 0) || (hint >= 2 ? 2 : 0);
  const keyboardFilled =
    (done("do") || done("draw-computer") ? 1 : 0) +
      (done("star-time") || done("star") ? 1 : 0) +
      (done("quiz") || progress.lessonComplete ? 1 : 0) || (hint >= 2 ? 2 : hint >= 1 ? 1 : 0);
  const mouseFilled =
    (done("play") || done("tap-computer") ? 1 : 0) +
      (done("treasure-trail") || done("review") ? 1 : 0) +
      (progress.lessonComplete ? 1 : 0) || (hint >= 1 ? 1 : 0);

  const computerSkill = skillLevel(computerFilled, "Comfortable");
  const keyboardSkill = skillLevel(keyboardFilled, "Exploring");
  const mouseSkill = skillLevel(mouseFilled, "Trying together");

  const playHref = progress.lessonComplete
    ? "/student/certificate"
    : currentStage
      ? lessonStagePath("hello-computer", currentStage as never)
      : "/student/activities/mouse-meadow";

  const skills = [
    { id: "computer", name: "Recognise a computer", ...computerSkill },
    { id: "keyboard", name: "Name the keyboard", ...keyboardSkill },
    { id: "mouse", name: "Use a mouse", ...mouseSkill },
  ];

  return (
    <div className="flex flex-1 flex-col gap-5">
      <div className="relative z-10 flex h-[56px] w-full items-center gap-2 md:gap-4">
        <BaronSecondaryButton href="/student/parent" className="w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="baron-display min-w-0 flex-1 text-xl font-semibold text-[var(--baron-midnight)] md:text-[26px]">
          {viewed.name}&apos;s learning
        </h1>
        <div className="flex w-[112px] shrink-0 justify-end">
          <BaronSettingsLink />
        </div>
      </div>

      <BaronTaskNarrator
        text={`${viewed.name}'s learning. See stars, activities, and the next little discovery.`}
        onceKey={`parent-progress::${viewed.id}`}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col gap-5">
        <div className="flex flex-wrap items-end gap-3 md:gap-4">
          {family.map((member) => {
            const selected = member.id === viewed.id;
            if (selected) {
              return (
                <div key={member.id} className="flex flex-col items-center gap-2">
                  <div className="relative">
                    <div className="flex size-16 items-center justify-center overflow-hidden rounded-full border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] md:size-[72px]">
                      <img src={member.avatar} alt="" className="size-[86%] object-contain" />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 flex size-7 items-center justify-center rounded-full border-2 border-[var(--baron-midnight)] bg-[#64A98C]">
                      <img src="/baron/icons/check.svg" alt="" className="size-3.5" />
                    </span>
                  </div>
                  <span className="text-sm font-black text-[var(--baron-midnight)]">{member.name}</span>
                </div>
              );
            }
            return (
              <button
                key={member.id}
                type="button"
                onClick={() => {
                  unlockBaronAudio();
                  playBaronSfx("click-soft");
                  setViewId(member.id);
                }}
                className="baron-btn-secondary !h-12 min-w-[96px] px-4 text-sm"
              >
                {member.name}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { value: `${stars} stars`, label: "Discoveries" },
            { value: `${activities} activities`, label: "Activities explored" },
            { value: `${badges} badges`, label: "Skills celebrated" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-[22px] border-2 border-[var(--baron-midnight)] bg-[var(--baron-mint)] px-4 py-4 text-center"
            >
              <p className="text-lg font-black text-[var(--baron-midnight)] md:text-xl">{stat.value}</p>
              <p className="mt-1 text-sm font-bold text-[#5f6b7f]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 md:p-6">
            <h2 className="text-lg font-black text-[var(--baron-midnight)] md:text-xl">Meet the Computer</h2>
            <div className="mt-5 space-y-5">
              {skills.map((skill) => (
                <div key={skill.id} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                  <p className="min-w-[160px] text-sm font-bold text-[var(--baron-midnight)] md:min-w-[180px]">
                    {skill.name}
                  </p>
                  <div className="flex flex-1 items-center gap-3">
                    <div className="flex flex-1 gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className={cn(
                            "h-2.5 flex-1 rounded-full",
                            i < skill.filled ? "bg-[var(--baron-blueberry)]" : "bg-[#dfe5f2]",
                          )}
                        />
                      ))}
                    </div>
                    <span className="min-w-[120px] text-right text-sm font-black text-[#5f6b7f]">
                      {skill.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col rounded-[28px] border-2 border-[var(--baron-midnight)] bg-white p-5 md:p-6">
            <div className="flex size-16 items-center justify-center rounded-[20px] bg-[var(--baron-blueberry)]">
              <img src="/baron/devices/mouse.svg" alt="" className="size-10 object-contain" />
            </div>
            <p className="mt-4 text-base font-black text-[var(--baron-midnight)]">Meet the Computer</p>
            <p className="mt-1 text-sm font-bold text-[#5f6b7f]">Explore the mouse together</p>
            <div className="mt-auto pt-6">
              <BaronPrimaryButton href={playHref} className="!h-12 w-full text-sm">
                Let&apos;s play
              </BaronPrimaryButton>
            </div>
          </section>
        </div>
      </div>

      <div className="relative z-10 flex justify-center pb-2">
        <BaronSecondaryButton href="/student" className="min-w-[180px]">
          Back to play
        </BaronSecondaryButton>
      </div>
    </div>
  );
};

export const BaronWelcomeBackView = ({ child }: { child: BaronChild }) => {
  const { progress, currentStage } = useBaronLearning();
  const continueHref = progress.lessonComplete
    ? "/student/lessons/hello-computer/you-did-it"
    : lessonStagePath("hello-computer", currentStage as never);
  const speakText = `Welcome back! Hello, ${child.name}! You have ${progress.stars} stars. Ready to explore? ${helloComputerLesson.title}`;

  return (
    <div className="relative z-10 flex flex-1 flex-col">
      {/* Header */}
      <div className="relative flex h-[56px] w-full shrink-0 items-center">
        <BaronSecondaryButton href="/student/who" className="relative z-10 w-[112px]">
          Back
        </BaronSecondaryButton>
        <h1 className="pointer-events-none absolute inset-x-0 text-center baron-display text-2xl font-semibold text-[var(--baron-midnight)] md:text-[28px]">
          Welcome back!
        </h1>
        <div className="relative z-10 ml-auto">
          <BaronSpeakerButton />
        </div>
        <BaronTaskNarrator text={speakText} onceKey={`welcome-back::${child.id}`} />
      </div>

      {/* Centered stage */}
      <div className="mx-auto flex w-full max-w-[820px] flex-1 flex-col justify-center px-1 py-6 md:px-2 md:py-8">
        <div className="flex flex-col gap-10 md:gap-12">
          {/* Profile row — greeting lines up with the avatar frame */}
          <div className="mx-auto flex items-start justify-center gap-5 sm:gap-7 md:gap-8">
            <div className="flex w-[100px] shrink-0 flex-col items-center gap-2 sm:w-[112px] md:w-[120px]">
              <div className="relative">
                <div className="flex size-[100px] items-center justify-center overflow-hidden rounded-[26px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] sm:size-[112px] md:size-[120px] md:rounded-[28px]">
                  <img src={child.avatar} alt="" className="size-[86%] object-contain" />
                </div>
                <span className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border-[2.5px] border-[var(--baron-midnight)] bg-[#64A98C] sm:size-9">
                  <svg viewBox="0 0 24 24" className="size-4 sm:size-5" fill="none" aria-hidden>
                    <path
                      d="M5 12.5 L10 17.5 L19 7"
                      stroke="white"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
              <span className="baron-display text-lg font-semibold text-[var(--baron-midnight)] sm:text-xl">
                {child.name}
              </span>
            </div>

            <div className="flex min-w-0 flex-col gap-2.5 pt-5 sm:gap-3 sm:pt-6 md:pt-7">
              <p className="baron-display text-[28px] font-semibold leading-none text-[var(--baron-midnight)] sm:text-3xl md:text-[40px]">
                Hello, {child.name}!
              </p>
              <div className="flex items-center gap-2">
                <img src="/baron/icons/star.svg" alt="" className="size-7 sm:size-8" />
                <span className="baron-display text-lg font-semibold text-[var(--baron-midnight)] sm:text-xl md:text-2xl">
                  {progress.stars} stars
                </span>
              </div>
            </div>
          </div>

          {/* Pixel + lesson card — one horizontal band */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6">
            <Pixel
              size="md"
              interactive={false}
              className="shrink-0 !h-[140px] !w-[148px] sm:!h-[168px] sm:!w-[178px] md:!h-[190px] md:!w-[200px]"
            />

            <Link
              href={continueHref}
              onClick={() => {
                unlockBaronAudio();
                playBaronSfx("click-primary");
              }}
              className="baron-interactive flex min-h-[100px] w-full max-w-[460px] items-center gap-4 rounded-[26px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-4 py-4 shadow-[0_5px_0_0_var(--baron-shadow)] sm:min-h-[112px] sm:gap-5 sm:rounded-[30px] sm:px-5 sm:py-5 md:min-h-[120px]"
            >
              <FunComputer size="sm" interactive={false} className="shrink-0 sm:hidden" />
              <FunComputer size="md" interactive={false} className="hidden shrink-0 sm:inline-flex" />
              <div className="min-w-0 text-left">
                <p className="baron-display text-lg font-semibold leading-tight text-[var(--baron-midnight)] sm:text-xl md:text-2xl">
                  Ready to explore?
                </p>
                <p className="mt-1 text-sm font-extrabold leading-snug text-[var(--baron-midnight)] sm:text-base md:text-lg">
                  {helloComputerLesson.title}
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 justify-center pb-3 pt-2">
        <BaronPrimaryButton href={continueHref} className="h-[56px] w-[min(100%,320px)] text-lg md:w-[336px]">
          Let&apos;s play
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
