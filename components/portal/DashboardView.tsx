"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { courses, leaderboard } from "@/lib/portal/content";
import type { SessionUser } from "@/lib/portal/session";
import { streakWindow } from "@/lib/portal/streak";
import { useLearning } from "@/components/portal/LearningState";
import { CourseCard } from "@/components/portal/CourseCard";
import { StreakFireRow } from "@/components/portal/StreakFires";
import { TodayLessonArt } from "@/components/portal/TodayLessonArt";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";

const firstName = (name: string) => name.split(" ")[0];

export const DashboardView = ({ user }: { user: SessionUser }) => {
  const { state } = useLearning();
  const [streakOpen, setStreakOpen] = useState(false);
  const streak = streakWindow(state.earnedDates);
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
        {/* Text on the left; on wide screens the animated robot scene sits on the right. */}
        <div className="xl:flex xl:items-center xl:gap-8">
          <div className="min-w-0 flex-1">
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
              {/* <p className="text-sm text-muted">Read → Practice → 5-question quiz</p> */}
            </div>
          </div>
          <div className="hidden w-[320px] shrink-0 xl:mr-4 xl:block 2xl:mr-10 2xl:w-[400px]">
            <TodayLessonArt />
          </div>
        </div>
      </section>

      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <Card className="border-[#e3eef9] bg-[#e7f2ff]">
          <p className="text-base text-muted">Your journey</p>
          <p className="mt-2 font-display text-3xl font-semibold text-[#2457c5]">{state.journey}</p>
          <div className="mt-4">
            <ProgressBar value={state.lessonsComplete === 23 ? 6 : 7} tone="blue" label="Year progress" />
          </div>
          <p className="mt-3 text-base text-muted">Lessons complete. Keep going!</p>
        </Card>
        <button type="button" onClick={() => setStreakOpen(true)} className="rounded-card border border-line bg-white p-5 text-left shadow-card md:p-6">
          <p className="text-base text-muted">{streak.progress}-day streak</p>
          <div className="mt-4">
            <StreakFireRow days={streak.days} />
          </div>
          <p className="mt-4 text-base text-muted">You showed up {streak.progress} days in a row. Tap to see how streaks work.</p>
        </button>
        <Card>
          <p className="text-base text-muted">This week at a glance</p>
          <p className="mt-2 font-display text-xl font-semibold">Quiz average 85% · 2 quizzes</p>
          <Badge tone="progress" className="mt-3">
            1 assignment under review
          </Badge>
          <p className="mt-3 text-base text-muted">Your tutor will share feedback here.</p>
        </Card>
      </div>

      <div className="mt-8 mb-4 flex items-end justify-between gap-3">
        <h2 className="font-display lg:text-3xl text-2xl font-semibold">Your learning adventure</h2>
        <Link href="/student/learning" className="text-base font-semibold text-[#2457c5]">
          View curriculum →
        </Link>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} href="/student/learning" />
        ))}
      </div>

      {/* <div className="mt-4 rounded-card bg-[#e7f2ff] px-5 py-4">
        <p className="text-sm font-semibold text-[#2457c5]">Day 365 · Year in Review</p>
        <p className="mt-1 text-sm text-muted">Look back at everything you&apos;ve learned and celebrate your own journey.</p>
      </div> */}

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
      <Modal open={streakOpen} onOpenChange={setStreakOpen} title="How streaks work">
        <p className="text-base leading-7 text-ink">
          Streaks are awarded when you show up consistently and complete your daily lesson.
        </p>
        <p className="mt-3 text-base leading-7 text-ink">Your current streak for this week is {streak.progress}/7.</p>
        <div className="mt-5">
          <StreakFireRow days={streak.days} />
        </div>
        <Button className="mt-6" onClick={() => setStreakOpen(false)}>
          Got it
        </Button>
      </Modal>
    </div>
  );
};
