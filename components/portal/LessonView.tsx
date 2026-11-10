"use client";

import Link from "next/link";
import { day24Lesson, weekFourLessons } from "@/lib/portal/content";
import { useLearning } from "@/components/portal/LearningState";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";

export const LessonView = ({ day }: { day: number }) => {
  const { state } = useLearning();
  const complete = state.day24 === "complete";
  const listed = weekFourLessons.find((lesson) => lesson.day === day);
  if (day !== 24) {
    const upcoming = day > 24;
    return (
      <div>
        <PageIntro
          title={listed?.title || `Day ${day}`}
          subtitle={upcoming ? "This lesson is waiting for its day." : "You already finished this step."}
        />
        <Card>
          <Badge tone={upcoming ? "neutral" : "success"}>{upcoming ? "Upcoming" : "Complete"}</Badge>
          <p className="mt-4 text-sm leading-6 text-muted">
            {upcoming
              ? "Finish Day 24 before you open the next lesson. One small step keeps the year friendly."
              : "This lesson is part of your Word pathway. Day 24 is the lesson in progress."}
          </p>
          <Button href="/student/lessons/24" className="mt-5">
            {upcoming ? "Return to Day 24" : "Continue Day 24 →"}
          </Button>
        </Card>
        <PortalFooter />
      </div>
    );
  }

  const lesson = day24Lesson;
  return (
    <div>
      <PageIntro title={lesson.title} subtitle={lesson.crumb} />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge tone="info">Day 24 · Week 4</Badge>
        <Badge tone="neutral">15 minutes</Badge>
        <Badge tone={complete ? "success" : "progress"}>{complete ? "Complete" : "In progress"}</Badge>
      </div>
      <Card className="bg-primary-wash">
        <p className="text-sm font-semibold text-primary">Your learning objective</p>
        <p className="mt-2 text-sm leading-6 text-ink">{lesson.objective}</p>
      </Card>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Topic · {lesson.topicTitle}</h2>
        {lesson.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3 text-sm leading-6 text-muted">
            {paragraph}
          </p>
        ))}
      </Card>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {lesson.shortcuts.map((shortcut) => (
          <Card key={shortcut.name}>
            <div className="flex items-center gap-2">
              {shortcut.keys.map((key, index) => (
                <span key={key} className="flex items-center gap-2">
                  {index > 0 ? <span className="text-muted">+</span> : null}
                  <span className="rounded-xl bg-primary-soft px-3 py-2 text-sm font-semibold text-primary">{key}</span>
                </span>
              ))}
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold">{shortcut.name}</h3>
            <p className="mt-2 text-sm text-muted">{shortcut.body}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Overview · See it in action</h2>
        <p className="mt-3 text-sm leading-6 text-muted">{lesson.overview}</p>
        <div className="mt-4 rounded-2xl bg-success-soft px-4 py-3 text-sm text-success">
          <p className="font-semibold">{lesson.example}</p>
          <p className="mt-1">{lesson.exampleNote}</p>
        </div>
      </Card>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Guided practice · Your turn in Word</h2>
        <p className="mt-2 text-sm text-muted">Open Microsoft Word and a blank document. You don&apos;t need to upload this practice.</p>
        <ol className="mt-4 space-y-4">
          {lesson.steps.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-semibold text-primary">{index + 1}</span>
              <span>
                <span className="block font-semibold">{step.title}</span>
                <span className="mt-1 block text-sm text-muted">{step.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </Card>
      <Card className="mt-4 bg-primary-wash">
        <h2 className="font-display text-xl font-semibold">Ready to check your shortcuts?</h2>
        <p className="mt-2 text-sm text-muted">Try a five-question quiz. Take your time: you can review your answers and practise again afterwards.</p>
        <Button href="/student/lessons/24/quiz" className="mt-4">
          Start Quiz →
        </Button>
      </Card>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <Button href="/student/lessons/23" variant="secondary">
          ← Day 23
        </Button>
        <Button href="/student/lessons/25" variant="secondary">
          Preview Day 25 →
        </Button>
      </div>
      <PortalFooter />
      <Link href="/student/learning" className="sr-only">
        Back to My Learning
      </Link>
    </div>
  );
};
