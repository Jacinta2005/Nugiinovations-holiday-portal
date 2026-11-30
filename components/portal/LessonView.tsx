"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { day24Lesson, weekFourLessons } from "@/lib/portal/content";
import { useLearning } from "@/components/portal/LearningState";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";

type LessonBit =
  | { id: string; kicker: string; title: string; kind: "text"; paragraphs: string[] }
  | { id: string; kicker: string; title: string; kind: "keys"; keys: string[]; text: string }
  | { id: string; kicker: string; title: string; kind: "example"; lead: string; example: string; note: string }
  | { id: string; kicker: string; title: string; kind: "steps"; intro: string; steps: { title: string; note: string }[] };

const lessonBits = (): LessonBit[] => {
  const lesson = day24Lesson;
  return [
    { id: "goal", kicker: "Today", title: "What you will learn", kind: "text", paragraphs: [lesson.objective] },
    { id: "idea", kicker: "Idea", title: lesson.topicTitle, kind: "text", paragraphs: [...lesson.paragraphs] },
    ...lesson.shortcuts.map((shortcut) => ({
      id: shortcut.name,
      kicker: "Try this",
      title: shortcut.name,
      kind: "keys" as const,
      keys: shortcut.keys,
      text: shortcut.body,
    })),
    {
      id: "example",
      kicker: "Example",
      title: "See it in action",
      kind: "example",
      lead: lesson.overview,
      example: lesson.example,
      note: lesson.exampleNote,
    },
    {
      id: "practice",
      kicker: "Your turn",
      title: "Guided practice",
      kind: "steps",
      intro: "Open Microsoft Word and a blank document. You don't need to upload this practice.",
      steps: lesson.steps,
    },
  ];
};

const BitBody = ({ bit }: { bit: LessonBit }) => {
  if (bit.kind === "text") {
    return (
      <div className="space-y-3">
        {bit.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-md leading-7 text-ink">
            {paragraph}
          </p>
        ))}
      </div>
    );
  }
  if (bit.kind === "keys") {
    return (
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {bit.keys.map((key, index) => (
            <span key={key} className="flex items-center gap-2">
              {index > 0 ? <span className="text-muted">+</span> : null}
              <span className="rounded-2xl bg-[#e7f2ff] px-4 py-3 font-display text-2xl font-semibold text-[#2457c5]">{key}</span>
            </span>
          ))}
        </div>
        <p className="mt-4 text-base leading-7 text-ink">{bit.text}</p>
      </div>
    );
  }
  if (bit.kind === "example") {
    return (
      <div>
        <p className="text-base leading-7 text-ink">{bit.lead}</p>
        <div className="mt-4 rounded-2xl bg-[#e7f7ef] px-4 py-3 text-base text-[#178a56]">
          <p className="font-semibold">{bit.example}</p>
          <p className="mt-1">{bit.note}</p>
        </div>
      </div>
    );
  }
  return (
    <div>
      <p className="text-base leading-7 text-ink">{bit.intro}</p>
      <ol className="mt-4 space-y-4">
        {bit.steps.map((step, index) => (
          <li key={step.title} className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e7f2ff] font-semibold text-[#2457c5]">{index + 1}</span>
            <span>
              <span className="block font-semibold text-ink">{step.title}</span>
              <span className="mt-1 block text-base text-muted">{step.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

const LessonNotes = () => {
  const lesson = day24Lesson;
  return (
    <>
      <Card className="bg-primary-wash">
        <p className="text-base font-semibold text-primary">Your learning objective</p>
        <p className="mt-2 text-base leading-7 text-ink">{lesson.objective}</p>
      </Card>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Topic · {lesson.topicTitle}</h2>
        {lesson.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3 text-md leading-7 text-muted">
            {paragraph}
          </p>
        ))}
      </Card>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {lesson.shortcuts.map((shortcut) => (
          <Card key={shortcut.name}>
            <div className="flex flex-wrap items-center gap-2">
              {shortcut.keys.map((key, index) => (
                <span key={key} className="flex items-center gap-2">
                  {index > 0 ? <span className="text-muted">+</span> : null}
                  <span className="rounded-xl bg-primary-soft px-3 py-2 text-base font-semibold text-primary">{key}</span>
                </span>
              ))}
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">{shortcut.name}</h3>
            <p className="mt-2 text-base text-muted">{shortcut.body}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Overview · See it in action</h2>
        <p className="mt-3 text-base leading-7 text-muted">{lesson.overview}</p>
        <div className="mt-4 rounded-2xl bg-success-soft px-4 py-3 text-base text-success">
          <p className="font-semibold">{lesson.example}</p>
          <p className="mt-1">{lesson.exampleNote}</p>
        </div>
      </Card>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Guided practice · Your turn in Word</h2>
        <p className="mt-2 text-base text-muted">Open Microsoft Word and a blank document. You don&apos;t need to upload this practice.</p>
        <ol className="mt-4 space-y-4">
          {lesson.steps.map((step, index) => (
            <li key={step.title} className="flex gap-3">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft text-base font-semibold text-primary">{index + 1}</span>
              <span>
                <span className="block font-semibold">{step.title}</span>
                <span className="mt-1 block text-base text-muted">{step.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </Card>
    </>
  );
};

const Day24Lesson = () => {
  const { state, setLessonSection, finishLesson } = useLearning();
  const bits = lessonBits();
  const lesson = day24Lesson;
  const [open, setOpen] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [view, setView] = useState<"bits" | "done">(state.lessonFinished ? "done" : "bits");
  const index = Math.min(state.lessonSection, bits.length - 1);
  const bit = bits[index];
  const progress = view === "done" ? 100 : Math.round(((index + 1) / bits.length) * 100);

  const start = () => {
    setReviewing(false);
    setView(state.lessonFinished ? "done" : "bits");
    setOpen(true);
  };

  const next = () => {
    if (index < bits.length - 1) {
      setLessonSection(index + 1);
      return;
    }
    setView("done");
    finishLesson();
  };

  const previous = () => {
    if (view === "done") setView("bits");
    else if (index > 0) setLessonSection(index - 1);
  };

  if (reviewing && state.lessonFinished) {
    return (
      <div>
        <PageIntro title={lesson.title} subtitle="Lesson notes · You can read these again any time." />
        <LessonNotes />
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setReviewing(false)}>
            Back to lesson start
          </Button>
          <Button href="/student/lessons/24/quiz">Take Quiz</Button>
        </div>
        <PortalFooter />
      </div>
    );
  }

  return (
    <div>
      <PageIntro title={lesson.title} subtitle="Microsoft Word · Week 4 · Day 24" />
      <Card className="bg-[#e7f2ff]">
        <div className="flex flex-wrap items-center gap-2 text-base">
          <Badge tone="info">Day {lesson.day}</Badge>
          <Badge tone="neutral">{lesson.minutes} minutes</Badge>
        </div>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink">{lesson.paragraphs[0]}</p>
        <Button onClick={start} size="lg" className="mt-6 bg-[#3b6fe0] text-white hover:bg-[#2f62cc]">
          Start Lesson
        </Button>
        {state.lessonFinished ? (
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => setReviewing(true)}>
              Review Lesson
            </Button>
            <Button href="/student/lessons/24/quiz" variant="secondary">
              Take Quiz
            </Button>
          </div>
        ) : null}
      </Card>
      <PortalFooter />

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
          <Dialog.Content className="fixed inset-3 z-50 flex flex-col overflow-hidden rounded-[28px] bg-white shadow-card sm:inset-auto sm:top-1/2 sm:left-1/2 sm:max-h-[min(88vh,760px)] sm:w-[min(92vw,680px)] sm:-translate-x-1/2 sm:-translate-y-1/2">
            <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
              <div>
                <Dialog.Title className="font-display text-xl font-semibold text-ink">{lesson.title}</Dialog.Title>
                <Dialog.Description className="mt-1 text-base text-muted">
                  {view === "done" ? "You finished the lesson." : `Part ${index + 1} of ${bits.length}`}
                </Dialog.Description>
              </div>
              <Dialog.Close className="grid size-10 place-items-center rounded-full text-ink hover:bg-[#eef3fa]" aria-label="Close lesson">
                <X className="size-5" />
              </Dialog.Close>
            </div>
            <div className="px-5 pt-4">
              <ProgressBar value={progress} tone="blue" label="Lesson progress" />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
              {view === "done" ? (
                <div>
                  <p className="font-display text-2xl font-semibold text-ink">Nice work. You reached the end.</p>
                  <p className="mt-3 text-base leading-7 text-muted">
                    Read the lesson notes again, or take the quiz when you feel ready. Your streak is saved for today.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#2457c5] uppercase">{bit.kicker}</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-ink">{bit.title}</h2>
                  <div className="mt-4">
                    <BitBody bit={bit} />
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
              <Button variant="secondary" className="text-base" onClick={previous} disabled={view === "bits" && index === 0}>
                Previous
              </Button>
              {view === "done" ? (
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="secondary"
                    className="text-base"
                    onClick={() => {
                      setOpen(false);
                      setReviewing(true);
                    }}
                  >
                    Review Lesson
                  </Button>
                  <Button href="/student/lessons/24/quiz" className="text-base">
                    Take Quiz
                  </Button>
                </div>
              ) : (
                <Button className="text-base" onClick={next}>
                  {index === bits.length - 1 ? "Finish lesson" : "Next"}
                </Button>
              )}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export const LessonView = ({ day }: { day: number }) => {
  const listed = weekFourLessons.find((lesson) => lesson.day === day);
  if (day !== 24) {
    const upcoming = day > 24;
    return (
      <div>
        <PageIntro title={listed?.title || `Day ${day}`} subtitle={upcoming ? "This lesson is waiting for its day." : "You already finished this step."} />
        <Card>
          <Badge tone={upcoming ? "neutral" : "success"}>{upcoming ? "Upcoming" : "Complete"}</Badge>
          <p className="mt-4 text-base leading-7 text-muted">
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

  return <Day24Lesson />;
};
