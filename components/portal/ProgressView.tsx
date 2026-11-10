"use client";

import { courses, progressBars, quizHistory } from "@/lib/portal/content";
import { useLearning } from "@/components/portal/LearningState";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";

export const ProgressView = () => {
  const { state } = useLearning();
  const bars = state.quiz ? [...progressBars, { label: "Day 24", value: Math.round((state.quiz.correct / state.quiz.total) * 100) }] : progressBars;
  return (
    <div>
      <PageIntro title="Look how far you've come" subtitle="My Progress · Your learning record" />
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-primary-wash">
          <p className="text-sm text-muted">Lessons complete</p>
          <p className="mt-2 font-display text-4xl font-semibold text-primary">{state.journey}</p>
          <div className="mt-4">
            <ProgressBar value={state.lessonsComplete === 23 ? 6 : 7} />
          </div>
          <p className="mt-3 text-sm text-muted">Day 24 is {state.day24 === "complete" ? "complete" : "your current lesson"}.</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">You&apos;re building a habit</p>
          <p className="mt-2 font-display text-4xl font-semibold">5 days</p>
          <p className="mt-3 text-sm text-muted">Your current learning streak. A little practice makes a difference.</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Python practicals</p>
          <p className="mt-2 font-display text-4xl font-semibold">0 complete</p>
          <p className="mt-3 text-sm text-muted">Explore games when you reach Programming and Python.</p>
        </Card>
      </div>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Course progress</h2>
        <div className="mt-4 space-y-4">
          {courses.map((course) => {
            const total = course.end - course.start + 1;
            const done = course.id === "word" ? state.wordDone : 0;
            return (
              <div key={course.id}>
                <div className="mb-2 flex items-end justify-between gap-3 text-sm">
                  <span>
                    <span className="block font-semibold">{course.name}</span>
                    <span className="text-xs text-muted">{course.days}</span>
                  </span>
                  <span className="font-semibold text-primary">
                    {done}/{total} · {Math.round((done / total) * 100)}%
                  </span>
                </div>
                <ProgressBar value={(done / total) * 100} />
              </div>
            );
          })}
        </div>
      </Card>
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <h2 className="font-display text-xl font-semibold">Your recent quiz journey</h2>
          <p className="mt-1 text-sm text-muted">Week 4 average: 85% · Days 22 and 23</p>
          <div className="mt-6 flex h-44 items-end gap-4">
            {bars.map((bar) => (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-semibold text-primary">{bar.value}%</span>
                <div className="flex h-32 w-full items-end rounded-t-xl bg-primary-wash">
                  <div className="w-full rounded-t-xl bg-primary" style={{ height: `${bar.value}%` }} />
                </div>
                <span className="text-xs text-muted">{bar.label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">Each bar is one completed quiz. Keep practising at your own pace.</p>
        </Card>
        <Card>
          <h2 className="font-display text-xl font-semibold">Assignments and feedback</h2>
          <Badge tone="progress" className="mt-3">
            1 file under review
          </Badge>
          <p className="mt-4 font-semibold">My holiday story</p>
          <p className="mt-2 text-sm text-muted">Your Word document is with your tutor. Feedback will appear when the review is ready.</p>
          <div className="mt-4 rounded-2xl bg-success-soft p-4 text-sm text-success">
            <p className="font-semibold">Earlier feedback · My first Word page</p>
            <p className="mt-1">Reviewed: “Your title is easy to read. Keep leaving a space between your words. Well done, Amara!”</p>
          </div>
          <div className="mt-4 space-y-2">
            {quizHistory.slice(0, 2).map((item) => (
              <p key={item.day} className="text-xs text-muted">
                Day {item.day} · {item.title} · {item.score}
              </p>
            ))}
          </div>
        </Card>
      </div>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Milestones ahead</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            ["Unit assessments", "Show what you can do independently."],
            ["Showcase milestones", "Celebrate work you're proud to share."],
            ["365 Year in Review", "Day 365 · Look back on your year."],
          ].map(([title, body]) => (
            <div key={title}>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted">{body}</p>
              <Badge tone="neutral" className="mt-3">
                Ahead on your journey
              </Badge>
            </div>
          ))}
        </div>
      </Card>
      <PortalFooter />
    </div>
  );
};
