"use client";

import { useState } from "react";
import { starterCode, treasureStarter } from "@/lib/portal/content";
import { PageIntro, PortalFooter } from "@/components/portal/ClassPreview";
import { Alert } from "@/components/ui/Alert";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Checkbox } from "@/components/ui/Choice";
import { ConfirmDialog } from "@/components/ui/Modal";

type RunResult = { ok: boolean; title: string; lines: string[] };

const simulate = (slug: string, code: string): RunResult => {
  if (slug === "treasure-hunt") {
    const ready = code.includes("for ") && code.includes("print");
    return ready
      ? { ok: true, title: "Run finished", lines: ["Look near the garden", "Look near the sandwiches", "Look near the flower pot", "You found the treasure!"] }
      : { ok: false, title: "Let's fix the hunt", lines: ["Add a for loop and a print message so each clue can appear."] };
  }
  const hasSecret = /secret\s*=\s*7/.test(code);
  const hasNumber = /int\s*\(\s*input/.test(code);
  const hasBranch = code.includes("if") && code.includes("elif") && code.includes("else");
  if (hasSecret && hasNumber && hasBranch) {
    return { ok: true, title: "Run finished", lines: ["Guess 1-10: 7", "You found it!"] };
  }
  if (!hasNumber) {
    return {
      ok: false,
      title: "Let's fix the input",
      lines: ["Guess 1-10: seven", 'Try a number like 7, not the word "seven".', "The int step needs a whole number. Your code is still here — run it again and type a digit."],
    };
  }
  return {
    ok: false,
    title: "Almost there",
    lines: ["Check the secret, the guess, and a message for higher, lower and found."],
  };
};

export const PracticalView = ({ slug }: { slug: string }) => {
  const guessing = slug === "number-guessing";
  const starter = guessing ? starterCode : treasureStarter;
  const [code, setCode] = useState(starter);
  const [result, setResult] = useState<RunResult | null>(guessing ? { ok: true, title: "Run finished", lines: ["Guess 1-10: 7", "You found it!"] } : null);
  const [confirm, setConfirm] = useState(false);
  const [checks, setChecks] = useState(guessing ? [true, true, true, false] : [false, false, false]);
  const lines = code.split("\n");

  return (
    <div>
      <PageIntro
        title={guessing ? "Number Guessing Game" : "Treasure Hunt"}
        subtitle="Programming and Python · Days 211–364 · Browser practical"
      />
      <Alert tone="info" title="Later-course workspace · Representative practical">
        You&apos;re previewing a Python task. Amara&apos;s main learning record stays at Day 24 until this course opens.
      </Alert>
      <div className="mt-4 grid gap-4 xl:grid-cols-2">
        <div className="space-y-4">
          <Card>
            <h2 className="font-display text-xl font-semibold">{guessing ? "Can you find the secret number?" : "Can you follow the clues?"}</h2>
            <Badge tone="info" className="mt-3">
              {guessing ? "Practise · Input and conditions" : "Practise · Loops and messages"}
            </Badge>
            <p className="mt-3 text-sm leading-6 text-muted">
              {guessing
                ? "The computer is thinking of a number. Ask the player for a guess, then tell them if they found it or should guess higher or lower."
                : "Print each place in the hunt, then celebrate when the treasure is found."}
            </p>
            {guessing ? (
              <div className="mt-4 rounded-2xl bg-success-soft p-4 text-sm text-success">
                <p className="font-semibold">Try this example</p>
                <p className="mt-1">Secret: 7 · Guess: 4 → A little higher! Guess: 7 → You found it!</p>
              </div>
            ) : null}
            <h3 className="mt-4 font-semibold">Guided steps</h3>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted">
              {guessing ? (
                <>
                  <li>Store the secret number in a variable.</li>
                  <li>Use input and int to read a number.</li>
                  <li>Compare the guess using if / elif / else.</li>
                  <li>Run it with 7, then try 4 and 9.</li>
                </>
              ) : (
                <>
                  <li>Store the clues in a list.</li>
                  <li>Use a for loop to visit each place.</li>
                  <li>Print a message for every clue.</li>
                </>
              )}
            </ol>
          </Card>
          <Card>
            <h2 className="font-display text-lg font-semibold">Your task checklist</h2>
            <div className="mt-4 space-y-3">
              {(guessing
                ? ["secret = 7", "Read a whole-number guess", "Show a message for each outcome", "Try both a higher and lower guess"]
                : ["Store the clues", "Loop through each place", "Print the celebration"]
              ).map((label, index) => (
                <Checkbox
                  key={label}
                  tone="success"
                  checked={checks[index]}
                  label={label}
                  onChange={(checked) => setChecks((current) => current.map((item, itemIndex) => (itemIndex === index ? checked : item)))}
                />
              ))}
            </div>
          </Card>
        </div>
        <div className="space-y-4">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Your Python playground</h2>
              <span className="text-xs text-muted">Saved in this practice</span>
            </div>
            <p className="mt-3 text-xs font-semibold text-muted">{guessing ? "main.py" : "treasure.py"}</p>
            <div className="mt-3 grid grid-cols-[auto_1fr] overflow-hidden rounded-2xl bg-[#f7f8fc]">
              <div className="px-3 py-3 text-right font-mono text-xs leading-6 text-subtle">
                {lines.map((_, index) => (
                  <div key={index}>{index + 1}</div>
                ))}
              </div>
              <textarea
                value={code}
                onChange={(event) => setCode(event.target.value)}
                spellCheck={false}
                aria-label="Python code"
                className="min-h-56 resize-y bg-transparent px-2 py-3 font-mono text-sm leading-6 text-ink outline-none"
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" onClick={() => setResult(simulate(slug, code))}>
                Run Code ▶
              </Button>
              <Button type="button" variant="secondary" onClick={() => setConfirm(true)}>
                Reset Code
              </Button>
            </div>
          </Card>
          <Card>
            <h2 className="font-display text-lg font-semibold">Output</h2>
            {result ? (
              <div className="mt-3">
                <Badge tone={result.ok ? "success" : "progress"}>{result.title}</Badge>
                <div className="mt-3 rounded-2xl bg-[#f7f8fc] px-4 py-3 font-mono text-sm leading-6">
                  {result.lines.map((line) => (
                    <p key={line} className={line.includes("found") ? "font-semibold text-success" : undefined}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">Run the code to see a friendly result. Nothing here is sent to a server.</p>
            )}
            <p className="mt-3 text-xs text-muted">Use whole numbers for this first version. It&apos;s safe to experiment.</p>
          </Card>
        </div>
      </div>
      <Card className="mt-4 bg-primary-wash">
        <p className="font-semibold text-primary">{guessing ? "Another adventure: Treasure Hunt" : "Back to the guessing game"}</p>
        <p className="mt-1 text-sm text-muted">
          {guessing
            ? "Use variables, loops and functions to build a step-by-step treasure hunt in a later practical."
            : "The guessing game practises input and conditions."}
        </p>
      </Card>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button href="/student/assignments" variant="secondary">
          ← Return to assignments
        </Button>
        <Button href={guessing ? "/student/practicals/treasure-hunt" : "/student/practicals/number-guessing"}>
          {guessing ? "Open Treasure Hunt →" : "Open Number Guessing →"}
        </Button>
      </div>
      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        title="Reset your code?"
        description="This will replace your changes with the starter code. Your main lesson progress won't change."
        confirmLabel="Reset starter code"
        onConfirm={() => {
          setCode(starter);
          setResult(null);
        }}
      />
      <PortalFooter />
    </div>
  );
};
