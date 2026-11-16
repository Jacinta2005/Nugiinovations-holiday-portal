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
  unlockedStickers: string[];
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

const defaultProgress = (): BaronChildProgress => ({
  stars: 0,
  completedStages: [],
  unlockedStickers: ["star"],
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
  submitQuiz: (correct: number, total: number) => void;
  updateSettings: (patch: Partial<BaronSettings>) => void;
  addTeamPetal: () => void;
  equipHat: (hatId: string | null) => void;
  learnWord: (wordId: string) => void;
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
          unlockedStickers: parsed.unlockedStickers || ["star"],
          unlockedHats: parsed.unlockedHats || [],
          completedStages: parsed.completedStages || [],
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
    const primaryStages = helloComputerLesson.stages.map((s) => s.id) as BaronLessonStage[];
    const canonical =
      (stageEquivalents[stage] || [stage]).find((id) => primaryStages.includes(id as BaronLessonStageId)) ||
      stage;
    const idx = primaryStages.indexOf(canonical as BaronLessonStage);
    if (idx < 0) return true;
    if (idx === 0) return true;
    const prev = primaryStages[idx - 1];
    return isStageDone(progress.completedStages, prev);
  };

  const completeStage: BaronLearningContextValue["completeStage"] = (stage, opts) => {
    setProgress((current) => {
      const group = stageEquivalents[stage] || [stage];
      const alreadyDone = group.every((id) => current.completedStages.includes(id));
      if (alreadyDone) {
        return {
          ...current,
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
        : { ...current, knownWords: [...current.knownWords, wordId] },
    );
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
    submitQuiz,
    updateSettings,
    addTeamPetal,
    equipHat,
    learnWord,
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
