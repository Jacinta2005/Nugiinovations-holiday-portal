"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { baronChildren as seedChildren, type BaronChild } from "@/lib/portal/baron-content";

export type FamilyChild = BaronChild & { colour?: string };

type BaronFamilyContextValue = {
  children: FamilyChild[];
  addChild: (child: FamilyChild) => void;
};

const BaronFamilyContext = createContext<BaronFamilyContextValue | null>(null);
const storageKey = "baron-family-children";

export const BaronFamilyProvider = ({ children }: { children: React.ReactNode }) => {
  const [list, setList] = useState<FamilyChild[]>(seedChildren);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as FamilyChild[];
        if (Array.isArray(parsed) && parsed.length) setList(parsed);
      } catch {
        localStorage.removeItem(storageKey);
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(storageKey, JSON.stringify(list));
  }, [list, ready]);

  const addChild = (child: FamilyChild) => {
    setList((current) => [...current, child]);
  };

  return (
    <BaronFamilyContext.Provider value={{ children: list, addChild }}>
      {children}
    </BaronFamilyContext.Provider>
  );
};

export const useBaronFamily = () => {
  const value = useContext(BaronFamilyContext);
  if (!value) throw new Error("useBaronFamily must be used inside BaronFamilyProvider");
  return value;
};
