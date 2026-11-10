"use client";

import { useState } from "react";
import Link from "next/link";
import { courses, weekFourLessons, wordWeeks, type PathwayLesson } from "@/lib/portal/content";
import { useLearning } from "@/components/portal/LearningState";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

const statusTone = {
  complete: "success",
  "in-progress": "progress",
  upcoming: "neutral",
} as const;

const statusLabel = {
  complete: "Complete",
  "in-progress": "In progress",
  upcoming: "Upcoming",
} as const;

export const LearningView = () => {
  const { state } = useLearning();
  const [courseId, setCourseId] = useState("word");
  const course = courses.find((item) => item.id === courseId) || courses[0];
  const total = course.end - course.start + 1;
  const done = course.id === "word" ? state.wordDone : 0;
  const lessons: PathwayLesson[] = weekFourLessons.map((lesson) =>
    lesson.day === 24
      ? { ...lesson, status: state.day24 === "complete" ? "complete" : "in-progress" }
      : lesson,
  );

  return (
    <div>
      <PageIntro title="My Learning" subtitle="365 small steps. A whole year of new possibilities." />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {courses.map((item) => {
          const selected = item.id === course.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCourseId(item.id)}
              className={cn(
                "rounded-card border bg-white p-4 text-left shadow-card",
                selected ? "border-primary bg-primary-wash" : "border-line",
              )}
            >
              <p className="font-display font-semibold">{item.name}</p>
              <p className="mt-1 text-xs text-muted">{item.days}</p>
              <p className="mt-3 text-sm font-semibold text-primary">{selected ? "Current course" : item.id === "python" ? "Browse course →" : "Browse course →"}</p>
            </button>
          );
        })}
      </div>

      <Card className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">{course.name}</h2>
            <p className="text-sm text-muted">
              {course.days} · {done}/{total} lessons complete
            </p>
          </div>
          <Badge tone={done ? "info" : "neutral"}>{Math.round((done / total) * 100)}% complete</Badge>
        </div>
        <div className="mt-4">
          <ProgressBar value={(done / total) * 100} label={`${course.name} progress`} />
        </div>
      </Card>

      {course.id === "word" ? (
        <>
          <div className="mt-8 mb-4 flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold">Your Word pathway</h2>
            <p className="text-sm text-muted">Sample weekly view</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {wordWeeks.map((week) => (
              <Card key={week.id}>
                <h3 className="font-display text-lg font-semibold">{week.title}</h3>
                <p className="mt-1 text-sm text-muted">{week.meta}</p>
                <Badge tone={week.id === "week-3" ? "success" : "neutral"} className="mt-3">
                  {week.status}
                </Badge>
              </Card>
            ))}
          </div>
          <Card className="mt-4">
            <h3 className="font-display text-lg font-semibold">Week 4 · Work smarter in Word</h3>
            <p className="mt-1 text-sm text-muted">Days 22–28 · Copy, edit and build confidence with shortcuts</p>
            <div className="mt-4 space-y-3">
              {lessons.map((lesson) => (
                <Link
                  key={lesson.day}
                  href={`/student/lessons/${lesson.day}`}
                  className={cn(
                    "flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3",
                    lesson.status === "in-progress" && "border-primary/30 bg-primary-wash",
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-full bg-white text-sm font-semibold text-primary">
                      {lesson.status === "complete" ? "✓" : lesson.day}
                    </span>
                    <span>
                      <span className="block font-semibold">{lesson.title}</span>
                      <span className="block text-xs text-muted">{lesson.meta}</span>
                    </span>
                  </span>
                  <Badge tone={statusTone[lesson.status]}>{statusLabel[lesson.status]}</Badge>
                </Link>
              ))}
            </div>
            <Button href="/student/lessons/24" className="mt-5">
              {state.day24 === "complete" ? "Review Day 24 →" : "Continue Day 24 →"}
            </Button>
          </Card>
        </>
      ) : (
        <div className="mt-6">
          <Card>
            <h2 className="font-display text-xl font-semibold">This course opens on day {course.start}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              {course.name} is part of the Viscount year. Today&apos;s step is still Microsoft Word, Day {state.lessonsComplete === 24 ? 24 : 24}. You can browse the course now, and the lessons stay locked until you arrive.
            </p>
          </Card>
        </div>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card className="bg-primary-wash">
          <h3 className="font-semibold text-primary">Unit assessment</h3>
          <p className="mt-2 text-sm text-muted">Check what you can do independently at the end of a unit. Your tutor will guide the timing.</p>
        </Card>
        <Card className="bg-cream">
          <h3 className="font-semibold text-cream-ink">Showcase milestone</h3>
          <p className="mt-2 text-sm text-cream-ink/80">Choose work you&apos;re proud of, share your learning and read your tutor&apos;s feedback.</p>
        </Card>
      </div>
      <PortalFooter />
    </div>
  );
};
