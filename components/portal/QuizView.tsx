"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { day24Quiz, matchRows } from "@/lib/portal/content";
import { useLearning } from "@/components/portal/LearningState";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input, Select } from "@/components/ui/Field";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { cn } from "@/lib/utils";

const normalise = (value: string) => value.replace(/\s+/g, "").toLowerCase();

const isCorrect = (answer: string | string[], expected: string | string[]) => {
  if (Array.isArray(expected)) return Array.isArray(answer) && expected.every((item, index) => item === answer[index]);
  return normalise(String(answer)) === normalise(expected);
};

export const QuizView = () => {
  const router = useRouter();
  const { completeQuiz } = useLearning();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [checked, setChecked] = useState(false);
  const question = day24Quiz[index];
  const current = answers[question.id];
  const correct = checked && current !== undefined && isCorrect(current, question.answer);

  const choose = (value: string | string[]) => {
    if (checked) return;
    setAnswers((existing) => ({ ...existing, [question.id]: value }));
  };

  const submit = () => {
    if (current === undefined || (Array.isArray(current) && current.some((item) => !item))) return;
    setChecked(true);
  };

  const next = () => {
    if (index === day24Quiz.length - 1) {
      const score = day24Quiz.filter((item) => isCorrect(answers[item.id], item.answer)).length;
      completeQuiz({ correct: score, total: day24Quiz.length, answers });
      router.push("/student/lessons/24/quiz/results");
      return;
    }
    setIndex((value) => value + 1);
    setChecked(false);
  };

  return (
    <div>
      <PageIntro title="Let's check your shortcuts" subtitle="Microsoft Word · Day 24 · Word shortcut keys" />
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">Question {index + 1} of {day24Quiz.length}</p>
        <Badge tone="success">Take your time</Badge>
      </div>
      <ProgressBar value={((index + 1) / day24Quiz.length) * 100} label="Quiz progress" />
      <Card className="mt-5">
        <p className="text-[11px] font-bold tracking-[0.14em] text-primary">
          {question.kind === "choice" ? "MULTIPLE CHOICE · SELECT ONE ANSWER" : question.kind === "boolean" ? "TRUE OR FALSE" : question.kind === "blank" ? "FILL IN THE BLANK" : "MATCHING"}
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">{question.prompt}</h2>
        {question.help && question.kind !== "blank" ? <p className="mt-3 text-sm text-muted">{question.help}</p> : null}

        {question.kind === "choice" || question.kind === "boolean" ? (
          <div className="mt-5 space-y-3">
            {question.options?.map((option, optionIndex) => {
              const selected = current === option;
              const letter = String.fromCharCode(65 + optionIndex);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(option)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left",
                    selected ? "border-primary bg-primary-wash" : "border-line bg-white",
                    checked && option === question.answer && "border-success bg-success-soft",
                    checked && selected && option !== question.answer && "border-danger bg-danger-soft",
                  )}
                >
                  <span className="grid size-7 place-items-center rounded-full border border-line text-xs font-semibold">{selected ? "✓" : letter}</span>
                  <span className="font-semibold">{option}</span>
                  {selected ? <span className="ml-auto text-xs font-semibold text-primary">Selected</span> : null}
                </button>
              );
            })}
          </div>
        ) : null}

        {question.kind === "blank" ? (
          <div className="mt-5">
            <Input
              label={question.help}
              value={typeof current === "string" ? current : ""}
              placeholder="Ctrl+S"
              onChange={(event) => choose(event.target.value)}
              disabled={checked}
            />
          </div>
        ) : null}

        {question.kind === "match" ? (
          <div className="mt-5 space-y-3">
            {matchRows.map((row, rowIndex) => (
              <Select
                key={row.id}
                label={row.label}
                value={Array.isArray(current) ? current[rowIndex] || "" : ""}
                disabled={checked}
                onChange={(event) => {
                  const nextAnswers = Array.isArray(current) ? [...current] : ["", ""];
                  nextAnswers[rowIndex] = event.target.value;
                  choose(nextAnswers);
                }}
              >
                <option value="">Choose an action</option>
                {question.options?.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            ))}
          </div>
        ) : null}

        {checked ? (
          <Alert tone={correct ? "success" : "warning"} title={correct ? "That's right!" : "Let's practise this one"} className="mt-5">
            {correct ? question.correctNote : question.wrongNote}
          </Alert>
        ) : null}

        <div className="mt-5">
          {checked ? (
            <Button type="button" onClick={next}>
              {index === day24Quiz.length - 1 ? "See my results →" : "Next question →"}
            </Button>
          ) : (
            <Button type="button" onClick={submit} disabled={!current || (Array.isArray(current) && current.some((item) => !item))}>
              Submit answer
            </Button>
          )}
        </div>
      </Card>
      <Card className="mt-4 bg-primary-wash">
        <p className="font-semibold text-primary">You&apos;re learning, not racing.</p>
        <p className="mt-1 text-sm text-muted">Choose the answer that feels right. Every question is another chance to practise.</p>
      </Card>
      <Button href="/student/lessons/24" variant="secondary" className="mt-4">
        ← Return to lesson
      </Button>
      <PortalFooter />
    </div>
  );
};
