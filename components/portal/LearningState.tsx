"use client";

import { createContext, useContext, useEffect, useState } from "react";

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
};

const initial: LearningSnapshot = {
  lessonsComplete: 23,
  journey: "23/365 · 6%",
  wordDone: 23,
  wordJourney: "23/77 · 30%",
  day24: "in-progress",
  quiz: null,
};

const storageKey = "viscount-learning";

type LearningContextValue = {
  state: LearningSnapshot;
  completeQuiz: (quiz: QuizSnapshot) => void;
  retryQuiz: () => void;
};

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, setState] = useState<LearningSnapshot>(initial);

  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (!saved) return;
    try {
      setState({ ...initial, ...JSON.parse(saved) });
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

  return <LearningContext.Provider value={{ state, completeQuiz, retryQuiz }}>{children}</LearningContext.Provider>;
};

export const useLearning = () => {
  const value = useContext(LearningContext);
  if (!value) throw new Error("useLearning must be used inside LearningProvider");
  return value;
};
