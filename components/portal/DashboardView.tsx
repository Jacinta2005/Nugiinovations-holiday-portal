"use client";

import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { courses, leaderboard } from "@/lib/portal/content";
import type { SessionUser } from "@/lib/portal/session";
import { useLearning } from "@/components/portal/LearningState";
import { CourseCard } from "@/components/portal/CourseCard";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

const firstName = (name: string) => name.split(" ")[0];

export const DashboardView = ({ user }: { user: SessionUser }) => {
  const { state } = useLearning();
  const inProgress = state.day24 === "in-progress";
  return (
    <div>
      <PageIntro
        title={`Ready for a little discovery, ${firstName(user.name)}?`}
        subtitle="Day 24 of 365 · Viscount Class · Your next step is a small one."
      />
      <section className="rounded-[24px] bg-[#e7f2ff] px-5 py-6 text-ink md:px-8 md:py-8">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[11px] font-bold tracking-[0.16em] text-[#2457c5]">TODAY&apos;S LEARNING</p>
          <Badge className="bg-white text-[#2457c5]">{inProgress ? "In progress" : "Complete"}</Badge>
        </div>
        <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold md:text-4xl">Work smarter with Word shortcut keys</h2>
        <p className="mt-3 text-sm text-muted">Microsoft Word · Week 4 · Day 24 · 15 minutes</p>
        <p className="mt-2 max-w-xl text-sm text-ink">Copy, paste and undo. Three little shortcuts for your next big idea.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href={inProgress ? "/student/lessons/24" : "/student/lessons/24/quiz/results"}
            className="bg-[#3b6fe0] text-white hover:bg-[#2f62cc]"
          >
            {inProgress ? "Continue Today's Lesson" : "Review today's quiz"} <ArrowRight className="size-4" />
          </Button>
          <p className="text-sm text-muted">Read → Practice → 5-question quiz</p>
        </div>
      </section>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <Card className="border-[#e3eef9] bg-[#e7f2ff]">
          <p className="text-sm text-muted">Your journey</p>
          <p className="mt-2 font-display text-3xl font-semibold text-[#2457c5]">{state.journey}</p>
          <div className="mt-4">
            <ProgressBar value={state.lessonsComplete === 23 ? 6 : 7} tone="blue" label="Year progress" />
          </div>
          <p className="mt-3 text-sm text-muted">Lessons complete. Keep going!</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">5-day streak</p>
          <div className="mt-4 flex gap-2">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
              <span
                key={`${day}-${index}`}
                className={`grid size-8 place-items-center rounded-full text-xs font-semibold ${index < 5 ? "bg-success-soft text-success" : "bg-[#eef0f6] text-subtle"}`}
              >
                {index < 5 ? "✓" : day}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">You showed up five days in a row.</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">This week at a glance</p>
          <p className="mt-2 font-display text-xl font-semibold">Quiz average 85% · 2 quizzes</p>
          <Badge tone="progress" className="mt-3">
            1 assignment under review
          </Badge>
          <p className="mt-3 text-sm text-muted">Your tutor will share feedback here.</p>
        </Card>
      </div>

      <div className="mt-8 mb-4 flex items-end justify-between gap-3">
        <h2 className="font-display text-2xl font-semibold">Your learning adventure</h2>
        <Link href="/student/learning" className="text-sm font-semibold text-[#2457c5]">
          View curriculum →
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            done={course.id === "word" ? state.wordDone : course.done}
            href={course.id === "word" ? "/student/learning" : "/student/learning"}
            action={course.id === "word" ? "Continue →" : "Explore →"}
          />
        ))}
      </div>

      <div className="mt-4 rounded-card bg-[#e7f2ff] px-5 py-4">
        <p className="text-sm font-semibold text-[#2457c5]">Day 365 · Year in Review</p>
        <p className="mt-1 text-sm text-muted">Look back at everything you&apos;ve learned and celebrate your own journey.</p>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card>
          <h3 className="font-display text-lg font-semibold">Coming up this week</h3>
          <Badge tone="neutral" className="mt-3">
            Week 4 · Days 22–28
          </Badge>
          <p className="mt-3 font-semibold">Work smarter in Word</p>
          <p className="mt-2 text-sm leading-6 text-muted">Day 28 weekly review: a quick recap and a chance to practise your new skills.</p>
        </Card>
        <Card>
          <h3 className="font-display text-lg font-semibold">This week&apos;s top learners</h3>
          <ol className="mt-4 space-y-3">
            {leaderboard.slice(0, 3).map((learner) => (
              <li key={learner.rank} className="flex items-center justify-between text-sm">
                <span>
                  {learner.rank} {learner.name}
                </span>
                <span className="font-semibold text-[#2457c5]">{learner.points} pts</span>
              </li>
            ))}
          </ol>
          <Link href="/student/leaderboard" className="mt-4 inline-block text-sm font-semibold text-[#2457c5]">
            See your week →
          </Link>
        </Card>
        <Card>
          <h3 className="font-display text-lg font-semibold">Your newest badge</h3>
          <span className="mt-4 grid size-12 place-items-center rounded-2xl bg-cream text-cream-ink">
            <Star className="size-5" />
          </span>
          <p className="mt-3 font-semibold">Five-day explorer</p>
          <p className="mt-1 text-sm text-muted">A little effort every day adds up. Nicely done!</p>
        </Card>
      </div>
      <PortalFooter />
    </div>
  );
};
