"use client";

import { useState } from "react";
import { leaderboard } from "@/lib/portal/content";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const previous = [
  { rank: 1, initials: "NM", name: "Noah Mensah", points: 88 },
  { rank: 2, initials: "ZB", name: "Zara Bello", points: 84 },
  { rank: 3, initials: "AO", name: "Amara Okafor", points: 81, you: true },
];

export const LeaderboardView = () => {
  const [week, setWeek] = useState<"current" | "previous">("current");
  const rows = week === "current" ? leaderboard : previous.map((item) => ({ ...item, quiz: "—", assignments: "—", consistency: "Week 3", you: Boolean(item.you) }));
  const podium = (week === "current" ? leaderboard : rows).slice(0, 3);
  return (
    <div>
      <PageIntro title="Growing together" subtitle={`Weekly leaderboard · Viscount Class · ${week === "current" ? "Week 4, Days 22–28" : "Week 3, Days 15–21"}`} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant={week === "current" ? "primary" : "secondary"} onClick={() => setWeek("current")}>
          Week 4 · Current week
        </Button>
        <Button type="button" variant={week === "previous" ? "primary" : "secondary"} onClick={() => setWeek("previous")}>
          View previous weeks
        </Button>
      </div>
      <Card className="mt-4 bg-primary-wash">
        <p className="font-semibold text-primary">{week === "current" ? "This week: Work smarter in Word" : "Week 3 · Make your words stand out"}</p>
        <p className="mt-1 text-sm text-muted">Celebrate effort, kindness and consistency. Your most important progress is the progress you make yourself.</p>
      </Card>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {podium.map((learner, index) => (
          <Card key={learner.name} className={index === 0 ? "bg-cream" : undefined}>
            <p className={cn("text-sm font-semibold", index === 0 ? "text-cream-ink" : "text-primary")}>#{index + 1} this week</p>
            <div className="mt-3">
              <Avatar initials={learner.initials} />
            </div>
            <p className="mt-3 font-display text-lg font-semibold">{learner.name}</p>
            <p className="text-lg font-semibold text-primary">{learner.points} points</p>
          </Card>
        ))}
      </div>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Our class this week</h2>
        <div className="mt-4 hidden grid-cols-[1.4fr_repeat(4,0.7fr)] px-3 text-xs tracking-wide text-subtle uppercase md:grid">
          <span>Rank / learner</span>
          <span>Quiz average</span>
          <span>Assignments</span>
          <span>Consistency</span>
          <span className="text-right">Points</span>
        </div>
        <div className="mt-2 space-y-2">
          {rows.map((learner) => (
            <div key={learner.name} className={cn("grid gap-2 rounded-2xl px-3 py-3 md:grid-cols-[1.4fr_repeat(4,0.7fr)] md:items-center", learner.you && "bg-primary-wash")}>
              <span className="flex items-center gap-3">
                <span className="w-4 text-sm text-muted">{learner.rank}</span>
                <Avatar initials={learner.initials} className="size-8 text-xs" />
                <span className="font-semibold">
                  {learner.name}
                  {learner.you ? " · You" : ""}
                </span>
              </span>
              <span className="text-sm text-muted">{learner.quiz}</span>
              <span className="text-sm text-muted">{learner.assignments}</span>
              <span className="text-sm text-muted">{learner.consistency}</span>
              <span className="text-right font-semibold text-primary">{learner.points}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted">Weekly points combine quiz practice, assignment participation and consistent learning.</p>
      </Card>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-display text-lg font-semibold">Your week, your pace</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Amara, your 5-day streak is worth celebrating. Focus on one new skill today, not just your place in the table.</p>
        </Card>
        <Card>
          <h2 className="font-display text-lg font-semibold">Previous week · Week 3</h2>
          <p className="mt-2 text-sm text-muted">Finished week · You earned 81 points. This is a separate weekly result.</p>
          <button type="button" className="mt-3 text-sm font-semibold text-primary" onClick={() => setWeek("previous")}>
            View Week 3 summary →
          </button>
        </Card>
      </div>
      <PortalFooter />
    </div>
  );
};
