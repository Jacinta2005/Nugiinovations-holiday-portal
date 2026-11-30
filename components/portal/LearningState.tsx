"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { isoDate, seedStreakDates } from "@/lib/portal/streak";

export type QuizSnapshot = {
  correct: number;
  total: number;
  answers: Record<string, string | string[]>;
};

export type LearningSnapshot = {
  lessonsComplete: number;
  journey: string;
  wordDone: number;
  wordJourney: string;
  day24: "in-progress" | "complete";
  quiz: QuizSnapshot | null;
  earnedDates: string[];
  lessonSection: number;
  lessonFinished: boolean;
};

const initial: LearningSnapshot = {
  lessonsComplete: 23,
  journey: "23/365 · 6%",
  wordDone: 23,
  wordJourney: "23/77 · 30%",
  day24: "in-progress",
  quiz: null,
  earnedDates: seedStreakDates(),
  lessonSection: 0,
  lessonFinished: false,
};

const storageKey = "viscount-learning";

type LearningContextValue = {
  state: LearningSnapshot;
  completeQuiz: (quiz: QuizSnapshot) => void;
  retryQuiz: () => void;
  setLessonSection: (section: number) => void;
  finishLesson: () => void;
};

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<LearningSnapshot>(initial);

  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as Partial<LearningSnapshot>;
      setState({
        ...initial,
        ...parsed,
        earnedDates: Array.isArray(parsed.earnedDates) ? parsed.earnedDates : initial.earnedDates,
        lessonSection: typeof parsed.lessonSection === "number" ? parsed.lessonSection : 0,
        lessonFinished: Boolean(parsed.lessonFinished),
      });
    } catch {
      sessionStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(storageKey, JSON.stringify(state));
  }, [state]);

  const completeQuiz = (quiz: QuizSnapshot) => {
    setState((current) => ({
      ...current,
      lessonsComplete: Math.max(current.lessonsComplete, 24),
      journey: "24/365 · 7%",
      wordDone: Math.max(current.wordDone, 24),
      wordJourney: "24/77 · 31%",
      day24: "complete",
      quiz,
    }));
  };

  const retryQuiz = () => {
    setState((current) => ({ ...current, quiz: null, day24: "in-progress" }));
  };

  const setLessonSection = useCallback((section: number) => {
    setState((current) => ({ ...current, lessonSection: section }));
  }, []);

  const finishLesson = useCallback(() => {
    const today = isoDate(new Date());
    setState((current) => {
      if (current.lessonFinished && current.earnedDates.includes(today)) return current;
      return {
        ...current,
        lessonFinished: true,
        earnedDates: current.earnedDates.includes(today) ? current.earnedDates : [...current.earnedDates, today],
      };
    });
  }, []);

  return (
    <LearningContext.Provider value={{ state, completeQuiz, retryQuiz, setLessonSection, finishLesson }}>
      {children}
    </LearningContext.Provider>
  );
};

export const useLearning = () => {
  const value = useContext(LearningContext);
  if (!value) throw new Error("useLearning must be used inside LearningProvider");
  return value;
};
