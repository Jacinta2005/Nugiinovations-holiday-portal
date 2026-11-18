"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { baronStickers, type BaronStageState } from "@/lib/portal/baron-content";
import { helloComputerLesson, type BaronLessonStageId } from "@/lib/portal/baron-curriculum";
import { setBaronAudioPrefs, unlockBaronAudio, preloadBaronSfx } from "@/lib/portal/baron-audio";

type BaronLessonStage = BaronLessonStageId | "play" | "do" | "star" | "review";

/** Completing either curriculum or legacy id unlocks both. */
const stageEquivalents: Record<string, BaronLessonStage[]> = {
  watch: ["watch"],
  "tap-computer": ["tap-computer", "play"],
  play: ["tap-computer", "play"],
  "draw-computer": ["draw-computer", "do"],
  do: ["draw-computer", "do"],
  "star-time": ["star-time", "star"],
  star: ["star-time", "star"],
  "treasure-trail": ["treasure-trail", "review"],
  review: ["treasure-trail", "review"],
  quiz: ["quiz"],
};

const isStageDone = (completed: BaronLessonStage[], stage: string) => {
  const group = stageEquivalents[stage] || [stage as BaronLessonStage];
  return group.some((id) => completed.includes(id));
};

export type BaronSettings = {
  readAloud: boolean;
  /** Mute playful game / button SFX (read-aloud can stay on). */
  soundsMuted: boolean;
  /** Mute looping background music (speaker button). */
  musicMuted: boolean;
  volume: number;
  reminders: boolean;
  textSize: "normal" | "large";
};

export type BaronChildProgress = {
  stars: number;
  completedStages: BaronLessonStage[];
  /** Highest island finished on Our island adventure (0 = none yet). */
  adventureIsland: number;
  unlockedStickers: string[];
  /** Stickers the child removed from the book (blocks stage auto-unlocks). */
  removedStickers: string[];
  unlockedHats: string[];
  equippedHat: string | null;
  quizScore: { correct: number; total: number } | null;
  lessonComplete: boolean;
  teamPetals: number;
  creations: string[];
  knownWords: string[];
  settings: BaronSettings;
  mouseMeadowStep: number;
  keyboardCoveStep: number;
};

/** Lesson / activity stage → adventure island number (1–15). */
const stageAdventureIsland: Partial<Record<string, number>> = {
  watch: 1,
  "tap-computer": 2,
  play: 2,
  "draw-computer": 3,
  do: 3,
  "star-time": 4,
  star: 4,
  "treasure-trail": 5,
  review: 5,
  quiz: 6,
};

const defaultProgress = (): BaronChildProgress => ({
  stars: 0,
  completedStages: [],
  adventureIsland: 0,
  unlockedStickers: ["computer", "star", "butterfly"],
  removedStickers: [],
  unlockedHats: [],
  equippedHat: null,
  quizScore: null,
  lessonComplete: false,
  teamPetals: 1,
  creations: [],
  knownWords: [],
  settings: {
    readAloud: true,
    soundsMuted: false,
    musicMuted: false,
    volume: 70,
    reminders: true,
    textSize: "normal",
  },
  mouseMeadowStep: 1,
  keyboardCoveStep: 1,
});

/** Rebuild adventure progress from older saves that only had completedStages. */
const deriveAdventureIsland = (parsed: Partial<BaronChildProgress>): number => {
  let n = typeof parsed.adventureIsland === "number" ? parsed.adventureIsland : 0;
  const done = parsed.completedStages || [];
  if (isStageDone(done, "watch")) n = Math.max(n, 1);
  if (isStageDone(done, "tap-computer")) n = Math.max(n, 2);
  if (isStageDone(done, "draw-computer")) n = Math.max(n, 3);
  if (isStageDone(done, "star-time")) n = Math.max(n, 4);
  if (isStageDone(done, "treasure-trail")) n = Math.max(n, 5);
  if (isStageDone(done, "quiz") || parsed.quizScore || parsed.lessonComplete) n = Math.max(n, 6);
  if (parsed.lessonComplete) n = Math.max(n, 8);
  return Math.min(15, n);
};

type BaronLearningContextValue = {
  childId: string;
  progress: BaronChildProgress;
  stageState: (stage: BaronLessonStage) => BaronStageState;
  currentStage: BaronLessonStage;
  canEnter: (stage: BaronLessonStage) => boolean;
  completeStage: (
    stage: BaronLessonStage,
    opts?: { stars?: number; sticker?: string; word?: string; creation?: string; hat?: string },
  ) => void;
  /** Mark the next adventure island complete (no skipping). */
  advanceAdventure: (island: number) => void;
  /** Mark islands complete up through `island` when already on the prior step (or post-quiz 6→8). */
  advanceAdventureThrough: (island: number) => void;
  submitQuiz: (correct: number, total: number) => void;
  updateSettings: (patch: Partial<BaronSettings>) => void;
  addTeamPetal: () => void;
  equipHat: (hatId: string | null) => void;
  learnWord: (wordId: string) => void;
  addCreation: (title: string) => void;
  addSticker: (stickerId: string) => void;
  removeSticker: (stickerId: string) => void;
  setMouseMeadowStep: (step: number) => void;
  setKeyboardCoveStep: (step: number) => void;
  resetLesson: () => void;
};

const lessonStages: BaronLessonStage[] = [
  ...helloComputerLesson.stages.map((s) => s.id),
  "play",
  "do",
  "star",
  "review",
];

const BaronLearningContext = createContext<BaronLearningContextValue | null>(null);

const storageKey = (childId: string) => `baron-learning:${childId}`;

export const BaronLearningProvider = ({
  childId,
  children,
}: {
  childId: string;
  children: React.ReactNode;
}) => {
  const [progress, setProgress] = useState<BaronChildProgress>(defaultProgress);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const saved = sessionStorage.getItem(storageKey(childId));
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<BaronChildProgress>;
        setProgress({
          ...defaultProgress(),
          ...parsed,
          settings: {
            ...defaultProgress().settings,
            ...parsed.settings,
            soundsMuted: parsed.settings?.soundsMuted ?? false,
            // Don't restore a sticky muted speaker from an old session
            musicMuted: false,
          },
          unlockedStickers: parsed.unlockedStickers?.length
            ? parsed.unlockedStickers
            : ["computer", "star", "butterfly"],
          removedStickers: parsed.removedStickers || [],
          unlockedHats: parsed.unlockedHats || [],
          completedStages: parsed.completedStages || [],
          adventureIsland: deriveAdventureIsland(parsed),
          creations: parsed.creations || [],
          knownWords: parsed.knownWords || [],
        });
      } catch {
        setProgress(defaultProgress());
      }
    } else {
      setProgress(defaultProgress());
    }
    setReady(true);
  }, [childId]);

  useEffect(() => {
    if (!ready) return;
    sessionStorage.setItem(storageKey(childId), JSON.stringify(progress));
  }, [childId, progress, ready]);

  useEffect(() => {
    setBaronAudioPrefs({
      muted: progress.settings.soundsMuted,
      musicMuted: progress.settings.musicMuted,
      volume: progress.settings.volume,
    });
  }, [progress.settings.soundsMuted, progress.settings.musicMuted, progress.settings.volume]);

  useEffect(() => {
    const unlock = () => {
      unlockBaronAudio();
      preloadBaronSfx();
    };
    window.addEventListener("pointerdown", unlock, { once: true });
    return () => window.removeEventListener("pointerdown", unlock);
  }, []);

  const currentStage = useMemo(() => {
    for (const stage of helloComputerLesson.stages) {
      if (!isStageDone(progress.completedStages, stage.id)) return stage.id as BaronLessonStage;
    }
    return "quiz" as BaronLessonStage;
  }, [progress.completedStages]);

  const stageState = (stage: BaronLessonStage): BaronStageState => {
    if (isStageDone(progress.completedStages, stage)) return "done";
    const aliases = stageEquivalents[stage] || [stage];
    if (aliases.includes(currentStage) || aliases.some((a) => a === currentStage)) return "current";
    // Legacy ids mirror curriculum current
    if (stage === "play" && currentStage === "tap-computer") return "current";
    if (stage === "do" && currentStage === "draw-computer") return "current";
    if (stage === "star" && currentStage === "star-time") return "current";
    if (stage === "review" && currentStage === "treasure-trail") return "current";
    return "locked";
  };

  const canEnter = (stage: BaronLessonStage) => {
    if (isStageDone(progress.completedStages, stage)) return true;
    if (progress.lessonComplete) return true;
    const primaryStages = helloComputerLesson.stages.map((s) => s.id) as BaronLessonStage[];
    const canonical =
      (stageEquivalents[stage] || [stage]).find((id) => primaryStages.includes(id as BaronLessonStageId)) ||
      stage;
    // Quiz sits after star time (treasure trail is a separate review game)
    if (stage === "quiz" || canonical === "quiz") {
      return isStageDone(progress.completedStages, "star-time");
    }
    const idx = primaryStages.indexOf(canonical as BaronLessonStage);
    if (idx < 0) return true;
    if (idx === 0) return true;
    const prev = primaryStages[idx - 1];
    return isStageDone(progress.completedStages, prev);
  };

  /** Completes an island only when it is the next one (no skipping ahead). */
  const advanceAdventure: BaronLearningContextValue["advanceAdventure"] = (island) => {
    const target = Math.min(15, Math.max(1, Math.floor(island)));
    setProgress((current) => {
      if (target <= current.adventureIsland) return current;
      if (target !== current.adventureIsland + 1) return current;
      return { ...current, adventureIsland: target };
    });
  };

  const advanceAdventureThrough: BaronLearningContextValue["advanceAdventureThrough"] = (island) => {
    const target = Math.min(15, Math.max(1, Math.floor(island)));
    setProgress((current) => {
      if (target <= current.adventureIsland) return current;
      if (target === current.adventureIsland + 1) {
        return { ...current, adventureIsland: target };
      }
      // After quiz (island 6), allow catching up through certificate (8)
      if (current.adventureIsland >= 6 && current.lessonComplete && target <= 8) {
        return { ...current, adventureIsland: target };
      }
      return current;
    });
  };

  const completeStage: BaronLearningContextValue["completeStage"] = (stage, opts) => {
    setProgress((current) => {
      const group = stageEquivalents[stage] || [stage];
      const islandFromStage = Math.max(
        ...group.map((id) => stageAdventureIsland[id] || 0),
        stageAdventureIsland[stage] || 0,
      );
      const adventureIsland = Math.max(current.adventureIsland, islandFromStage);
      const alreadyDone = group.every((id) => current.completedStages.includes(id));
      if (alreadyDone) {
        return {
          ...current,
          adventureIsland,
          stars: current.stars + (opts?.stars || 0),
        };
      }
      const unlockedStickers = [...current.unlockedStickers];
      if (opts?.sticker && !unlockedStickers.includes(opts.sticker)) unlockedStickers.push(opts.sticker);
      const unlockedHats = [...current.unlockedHats];
      if (opts?.hat && !unlockedHats.includes(opts.hat)) unlockedHats.push(opts.hat);
      const knownWords = [...current.knownWords];
      if (opts?.word && !knownWords.includes(opts.word)) knownWords.push(opts.word);
      const creations = [...current.creations];
      if (opts?.creation && !creations.includes(opts.creation)) creations.push(opts.creation);

      const completedStages = [...current.completedStages];
      for (const id of group) {
        if (!completedStages.includes(id)) completedStages.push(id);
      }

      const petalBoost = group.includes("star-time") || group.includes("star") ? 1 : 0;

      return {
        ...current,
        completedStages,
        adventureIsland,
        stars: current.stars + (opts?.stars ?? 0),
        unlockedStickers,
        unlockedHats,
        knownWords,
        creations,
        teamPetals: Math.min(5, current.teamPetals + petalBoost),
      };
    });
  };

  const submitQuiz = (correct: number, total: number) => {
    setProgress((current) => {
      const unlockedStickers = [...current.unlockedStickers];
      for (const sticker of baronStickers) {
        if (!unlockedStickers.includes(sticker.id)) unlockedStickers.push(sticker.id);
      }
      return {
        ...current,
        completedStages: current.completedStages.includes("quiz")
          ? current.completedStages
          : [...current.completedStages, "quiz"],
        adventureIsland: Math.max(current.adventureIsland, 6),
        quizScore: { correct, total },
        lessonComplete: true,
        stars: current.stars + (correct === total ? 3 : correct > 0 ? 1 : 0),
        unlockedStickers,
        teamPetals: Math.min(5, current.teamPetals + 1),
        creations: current.creations.includes("Hello Computer certificate")
          ? current.creations
          : [...current.creations, "Hello Computer certificate"],
      };
    });
  };

  const updateSettings = (patch: Partial<BaronSettings>) => {
    setProgress((current) => ({
      ...current,
      settings: { ...current.settings, ...patch },
    }));
  };

  const addTeamPetal = () => {
    setProgress((current) => ({
      ...current,
      teamPetals: Math.min(5, current.teamPetals + 1),
      stars: current.stars + 1,
      adventureIsland:
        current.adventureIsland === 14 ? 15 : current.adventureIsland,
    }));
  };

  const equipHat = (hatId: string | null) => {
    setProgress((current) => {
      if (hatId && !current.unlockedHats.includes(hatId)) return current;
      return { ...current, equippedHat: hatId };
    });
  };

  const learnWord = (wordId: string) => {
    setProgress((current) =>
      current.knownWords.includes(wordId)
        ? current
        : {
            ...current,
            knownWords: [...current.knownWords, wordId],
            adventureIsland:
              current.adventureIsland === 11 ? 12 : current.adventureIsland,
          },
    );
  };

  const addCreation = (title: string) => {
    const label = title.trim();
    if (!label) return;
    setProgress((current) => {
      if (current.creations.includes(label)) return current;
      return {
        ...current,
        creations: [...current.creations, label],
        stars: current.stars + 1,
        adventureIsland: Math.max(current.adventureIsland, 13),
      };
    });
  };

  const addSticker = (stickerId: string) => {
    const id = stickerId.trim();
    if (!id) return;
    setProgress((current) => {
      const unlockedStickers = current.unlockedStickers.includes(id)
        ? current.unlockedStickers
        : [...current.unlockedStickers, id];
      return {
        ...current,
        unlockedStickers,
        removedStickers: current.removedStickers.filter((sticker) => sticker !== id),
        stars: current.unlockedStickers.includes(id) ? current.stars : current.stars + 1,
        adventureIsland: Math.max(current.adventureIsland, 14),
      };
    });
  };

  const removeSticker = (stickerId: string) => {
    const id = stickerId.trim();
    if (!id) return;
    setProgress((current) => ({
      ...current,
      unlockedStickers: current.unlockedStickers.filter((sticker) => sticker !== id),
      removedStickers: current.removedStickers.includes(id)
        ? current.removedStickers
        : [...current.removedStickers, id],
    }));
  };

  const setMouseMeadowStep = (step: number) => {
    setProgress((current) => ({ ...current, mouseMeadowStep: step }));
  };

  const setKeyboardCoveStep = (step: number) => {
    setProgress((current) => ({ ...current, keyboardCoveStep: step }));
  };

  const resetLesson = () => {
    setProgress((current) => ({
      ...defaultProgress(),
      settings: current.settings,
      stars: 0,
    }));
  };

  const value: BaronLearningContextValue = {
    childId,
    progress,
    stageState,
    currentStage,
    canEnter,
    completeStage,
    advanceAdventure,
    advanceAdventureThrough,
    submitQuiz,
    updateSettings,
    addTeamPetal,
    equipHat,
    learnWord,
    addCreation,
    addSticker,
    removeSticker,
    setMouseMeadowStep,
    setKeyboardCoveStep,
    resetLesson,
  };

  return <BaronLearningContext.Provider value={value}>{children}</BaronLearningContext.Provider>;
};

export const useBaronLearning = () => {
  const value = useContext(BaronLearningContext);
  if (!value) throw new Error("useBaronLearning must be used inside BaronLearningProvider");
  return value;
};

export const useBaronLearningOptional = () => useContext(BaronLearningContext);
