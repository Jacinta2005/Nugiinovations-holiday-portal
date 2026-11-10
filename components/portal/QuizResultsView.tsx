"use client";

import { useRouter } from "next/navigation";
import { Star } from "lucide-react";
import { day24Quiz } from "@/lib/portal/content";
import { useLearning } from "@/components/portal/LearningState";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";

const praise = (score: number) => {
  if (score === 5) return "Every shortcut stuck.";
  if (score === 4) return "You've got the hang of it.";
  if (score >= 3) return "A solid step forward.";
  return "Mistakes help your brain grow.";
};

export const QuizResultsView = () => {
  const router = useRouter();
  const { state, retryQuiz } = useLearning();
  if (!state.quiz) {
    return (
      <EmptyState
        title="Your results will wait here"
        body="Finish the five-question quiz for Day 24. You can take your time, then come back to see each answer."
        action={<Button href="/student/lessons/24/quiz">Start the quiz</Button>}
      />
    );
  }
  const { correct, total, answers } = state.quiz;
  const percent = Math.round((correct / total) * 100);
  return (
    <div>
      <PageIntro title="A lovely step forward!" subtitle="Day 24 quiz results · Word shortcut keys" />
      <Card className="bg-primary-wash text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-white text-primary">
          <Star className="size-6" />
        </span>
        <p className="mt-4 font-display text-5xl font-semibold text-primary">
          {correct}/{total} · {percent}%
        </p>
        <p className="mt-3 font-display text-2xl font-semibold">{praise(correct)}</p>
        <p className="mt-2 text-sm text-muted">
          {correct} correct and {total - correct} to practise. Every question is practice.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Badge tone="success">{correct} correct</Badge>
          <Badge tone="progress">{total - correct} to practise</Badge>
          <Badge tone="info">Lesson complete</Badge>
        </div>
      </Card>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-display text-lg font-semibold">Your journey has moved forward</h2>
          <p className="mt-3 font-display text-2xl font-semibold text-primary">{state.journey} complete</p>
          <div className="mt-3">
            <ProgressBar value={7} />
          </div>
          <p className="mt-2 text-sm text-muted">Updated after completing Day 24</p>
        </Card>
        <Card>
          <h2 className="font-display text-lg font-semibold">Microsoft Word · Days 1–77</h2>
          <p className="mt-3 font-display text-2xl font-semibold text-primary">{state.wordJourney} complete</p>
          <div className="mt-3">
            <ProgressBar value={31} />
          </div>
          <p className="mt-2 text-sm text-muted">One more skill in your toolkit.</p>
        </Card>
      </div>
      <Card className="mt-4">
        <h2 className="font-display text-xl font-semibold">Review your five answers</h2>
        <div className="mt-4 space-y-3">
          {day24Quiz.map((question, index) => {
            const given = answers[question.id];
            const expected = Array.isArray(question.answer) ? question.answer.join(" · ") : question.answer;
            const got = Array.isArray(given) ? given.join(" · ") : given;
            const right = Array.isArray(question.answer)
              ? Array.isArray(given) && question.answer.every((item, itemIndex) => item === given[itemIndex])
              : String(got || "").replace(/\s+/g, "").toLowerCase() === question.answer.replace(/\s+/g, "").toLowerCase();
            return (
              <div key={question.id} className={`rounded-2xl px-4 py-3 ${right ? "bg-[#f7f8fc]" : "bg-cream"}`}>
                <div className="flex items-start justify-between gap-3">
                  <p className="font-semibold">
                    {index + 1}. {question.prompt}
                  </p>
                  <Badge tone={right ? "success" : "progress"}>{right ? "Correct" : "To practise"}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted">Your answer: {got || "—"}</p>
                {right ? null : <p className="mt-1 text-sm text-cream-ink">Correct: {expected}. {question.wrongNote}</p>}
              </div>
            );
          })}
        </div>
      </Card>
      <Alert tone="success" title="Try it in Word" className="mt-4">
        Type one new sentence and press Ctrl+S. Practising the shortcut will help it stick.
      </Alert>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button href="/student/lessons/25">Next activity: Day 25 →</Button>
        <Button
          variant="secondary"
          onClick={() => {
            retryQuiz();
            router.push("/student/lessons/24/quiz");
          }}
        >
          Retry Quiz
        </Button>
        <Button href="/student" variant="secondary">
          Return to Dashboard
        </Button>
      </div>
      <PortalFooter />
    </div>
  );
};
