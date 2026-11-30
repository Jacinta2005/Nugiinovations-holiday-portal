export type FireStatus = "done" | "active" | "waiting";

export type StreakDay = {
  key: string;
  label: string;
  status: FireStatus;
};

const weekday = ["S", "M", "T", "W", "T", "F", "S"];

export const startOfDay = (date: Date) => {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
};

export const addDays = (date: Date, days: number) => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

export const isoDate = (date: Date) => {
  const day = startOfDay(date);
  const month = String(day.getMonth() + 1).padStart(2, "0");
  const dateNumber = String(day.getDate()).padStart(2, "0");
  return `${day.getFullYear()}-${month}-${dateNumber}`;
};

/** Five real days before today. No learners have a history yet, so this is the starting streak. */
export const seedStreakDates = (today = new Date()) =>
  [5, 4, 3, 2, 1].map((daysAgo) => isoDate(addDays(startOfDay(today), -daysAgo)));

/** The seven days ending today. Past earned days are filled. Today glows only after the lesson is finished. */
export const streakWindow = (earned: string[], today = new Date()) => {
  const earnedSet = new Set(earned);
  const base = startOfDay(today);
  const todayKey = isoDate(base);
  const days: StreakDay[] = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(base, index - 6);
    const key = isoDate(date);
    const status: FireStatus = key === todayKey ? (earnedSet.has(key) ? "active" : "waiting") : earnedSet.has(key) ? "done" : "waiting";
    return { key, label: weekday[date.getDay()], status };
  });
  const progress = days.filter((day) => day.status === "done" || day.status === "active").length;
  return { days, progress };
};
