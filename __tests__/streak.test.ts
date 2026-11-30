import { describe, expect, it } from "vitest";
import { seedStreakDates, streakWindow } from "@/lib/portal/streak";

const monday = new Date(2026, 10, 30);

describe("streak window", () => {
  it("starts with the five days before today", () => {
    const earned = seedStreakDates(monday);
    expect(earned).toEqual(["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28", "2026-11-29"]);
    const window = streakWindow(earned, monday);
    expect(window.progress).toBe(5);
    expect(window.days.map((day) => day.status)).toEqual(["waiting", "done", "done", "done", "done", "done", "waiting"]);
    expect(window.days[6].key).toBe("2026-11-30");
  });

  it("lights today once and does not count it twice", () => {
    const earned = [...seedStreakDates(monday), "2026-11-30"];
    const window = streakWindow(earned, monday);
    expect(window.progress).toBe(6);
    expect(window.days[6].status).toBe("active");
    const again = streakWindow([...earned, "2026-11-30"], monday);
    expect(again.progress).toBe(6);
  });
});
