"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { baronLesson, type BaronLessonStage } from "@/lib/portal/baron-content";
import { stagePath as curriculumStagePath } from "@/lib/portal/baron-curriculum";
import { useBaronLearning } from "@/components/baron/BaronLearningState";
import { BaronPrimaryButton } from "@/components/baron/BaronControls";
import { FunComputer } from "@/components/baron/FunComputer";
import { Pixel } from "@/components/baron/Pixel";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";
import { speakBaron, stopBaronSpeech } from "@/lib/portal/baron-speak";
import { cn } from "@/lib/utils";

const stagePath = (stage: string) => curriculumStagePath("hello-computer", stage as never);

type WatchBeat = "idle" | "hello" | "wave" | "done";

export const WatchActivity = () => {
  const router = useRouter();
  const { completeStage, progress } = useBaronLearning();
  const volume = progress.settings.volume;
  const [beat, setBeat] = useState<WatchBeat>(
    progress.completedStages.includes("watch") ? "done" : "idle",
  );
  const [bubble, setBubble] = useState<string | null>(null);
  const [progressPct, setProgressPct] = useState(progress.completedStages.includes("watch") ? 100 : 0);

  useEffect(() => () => stopBaronSpeech(), []);

  const playScene = () => {
    if (beat === "done" || beat === "hello" || beat === "wave") return;
    unlockBaronAudio();
    playBaronSfx("click-primary");
    setBeat("hello");
    setBubble("Hello, computer!");
    setProgressPct(25);
    speakBaron("Hello, computer!", volume, { chime: false, style: "playful" });

    window.setTimeout(() => {
      setBeat("wave");
      setBubble("Nice to meet you!");
      setProgressPct(65);
      speakBaron("Nice to meet you!", volume, { chime: false, style: "playful" });
    }, 2200);

    window.setTimeout(() => {
      setBubble("You can say hello too!");
      setProgressPct(100);
      setBeat("done");
      playBaronSfx("success");
      speakBaron("You can say hello too!", volume, { chime: false, style: "playful" });
    }, 4500);
  };

  const finish = () => {
    completeStage("watch", { stars: 1, sticker: "computer", word: "screen", creation: "Said hello" });
    router.push("/student/lessons/hello-computer/tap-computer");
  };

  const done = beat === "done";

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-4">
      <div className="flex w-full flex-col items-center gap-4 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-4 md:p-6">
        <p className="text-center text-sm font-extrabold text-[#788295]">{baronLesson.watchPrompt}</p>
        <div className="relative flex min-h-[240px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-[24px] bg-gradient-to-b from-[#c8e7ff] to-[var(--baron-mint)] p-6 md:min-h-[300px]">
          <img src="/baron/scenery/cloud-1.svg" alt="" className="pointer-events-none absolute left-6 top-4 h-8 opacity-80" />
          <img src="/baron/scenery/sun.svg" alt="" className="pointer-events-none absolute right-8 top-5 h-12 w-12 opacity-90" />

          {bubble ? (
            <div className="relative z-10 max-w-[280px] rounded-[22px] border-[3px] border-[var(--baron-midnight)] bg-white px-4 py-3 text-center shadow-[0_4px_0_0_var(--baron-shadow)]">
              <p className="baron-display text-lg font-semibold md:text-xl">{bubble}</p>
              <span className="absolute -bottom-2 left-10 size-4 rotate-45 border-b-[3px] border-r-[3px] border-[var(--baron-midnight)] bg-white" />
            </div>
          ) : (
            <p className="relative z-10 rounded-full bg-white/80 px-4 py-2 text-sm font-black">
              Tap Play to watch Pixel say hello
            </p>
          )}

          <div className="relative z-10 flex flex-wrap items-end justify-center gap-6 md:gap-10">
            <div className={cn("transition-transform duration-500", beat === "wave" && "baron-bounce-soft")}>
              <Pixel size="lg" interactive={false} />
            </div>
            <FunComputer size="lg" interactive={false} />
          </div>

          {beat === "idle" ? (
            <button
              type="button"
              onClick={playScene}
              className="baron-interactive absolute inset-0 z-20 flex items-center justify-center bg-black/5"
              aria-label="Play Pixel saying hello"
            >
              <span className="rounded-full bg-[var(--baron-sunshine)] px-6 py-3 text-sm font-black shadow-[0_5px_0_0_var(--baron-shadow)]">
                Play
              </span>
            </button>
          ) : null}
        </div>

        <div className="flex w-full items-center gap-3">
          <div className="h-3 flex-1 rounded-full bg-[var(--baron-pebble)]">
            <div
              className="h-3 rounded-full bg-[var(--baron-blueberry)] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-sm font-bold">{Math.min(100, Math.round(progressPct))}%</span>
        </div>
      </div>

      <BaronPrimaryButton onClick={finish} disabled={!done} className="w-[280px]">
        {done ? "Next: Tap a computer" : "Watch Pixel say hello"}
      </BaronPrimaryButton>
      {!done ? (
        <button
          type="button"
          className="text-sm font-black underline"
          onClick={() => {
            stopBaronSpeech();
            setBubble("Hello!");
            setProgressPct(100);
            setBeat("done");
          }}
        >
          Skip for now
        </button>
      ) : null}
    </div>
  );
};

export const PlayActivity = () => {
  const router = useRouter();
  const { completeStage } = useBaronLearning();
  const targets = useMemo(
    () => [
      { id: 1, x: "18%", y: "28%" },
      { id: 2, x: "55%", y: "42%" },
      { id: 3, x: "72%", y: "22%" },
      { id: 4, x: "35%", y: "62%" },
      { id: 5, x: "68%", y: "70%" },
    ],
    [],
  );
  const [clicked, setClicked] = useState<number[]>([]);
  const needed = 3;
  const complete = clicked.length >= needed;

  const onClickTarget = (id: number) => {
    setClicked((current) => (current.includes(id) ? current : [...current, id]));
  };

  const finish = () => {
    completeStage("tap-computer", { stars: 1, sticker: "mouse", word: "click", creation: "Mouse path drawing" });
    router.push(stagePath("draw-computer"));
  };

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-4">
      <div className="relative h-72 w-full overflow-hidden rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-mint)] md:h-80">
        <p className="absolute left-4 top-4 z-10 font-black">{baronLesson.playPrompt}</p>
        <p className="absolute right-4 top-4 z-10 rounded-full bg-white px-3 py-1 font-black">
          {Math.min(clicked.length, needed)}/{needed}
        </p>
        {targets.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onClickTarget(t.id)}
            className={cn(
              "absolute size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--baron-midnight)] shadow-[0_5px_0_0_var(--baron-shadow)] transition",
              clicked.includes(t.id) ? "bg-[var(--baron-sunshine)]" : "animate-pulse bg-[var(--baron-blueberry)]",
            )}
            style={{ left: t.x, top: t.y }}
            aria-label={`Click target ${t.id}`}
          >
            <img src="/baron/icons/pointer.svg" alt="" className="mx-auto size-7" />
          </button>
        ))}
      </div>
      {complete ? (
        <div className="rounded-[20px] bg-[var(--baron-mint)] px-4 py-3 font-black">You did it!</div>
      ) : (
        <div className="rounded-[20px] bg-[var(--baron-peach)] px-4 py-3 font-black">Click the glowing spots</div>
      )}
      <BaronPrimaryButton onClick={finish} disabled={!complete} className="w-[280px]">
        Next: Do
      </BaronPrimaryButton>
    </div>
  );
};

export const DoActivity = () => {
  const router = useRouter();
  const { completeStage } = useBaronLearning();
  const keys = ["A", "S", "D", "F", "J"];
  const [sequence] = useState(() => [keys[1], keys[3], keys[0]]);
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState(false);
  const complete = step >= sequence.length;

  const onKey = (key: string) => {
    if (complete) return;
    if (key === sequence[step]) {
      setWrong(false);
      setStep((s) => s + 1);
    } else {
      setWrong(true);
    }
  };

  const finish = () => {
    completeStage("draw-computer", { stars: 1, word: "type", creation: "Keyboard rainbow" });
    router.push(stagePath("star-time"));
  };

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-4">
      <div className="w-full rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] p-6 text-center">
        <p className="baron-display text-xl font-semibold">{baronLesson.doTitle}</p>
        <p className="mt-2 font-extrabold">{baronLesson.doPrompt}</p>
        <p className="mt-4 text-sm font-black">
          Press: <span className="rounded-xl bg-white px-3 py-1">{sequence[Math.min(step, sequence.length - 1)]}</span>
        </p>
        <p className="mt-2 font-black">
          {step}/{sequence.length}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        {keys.map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => onKey(key)}
            className={cn(
              "size-16 rounded-[20px] border-2 border-[var(--baron-midnight)] bg-white text-2xl font-black shadow-[0_5px_0_0_var(--baron-shadow)]",
              sequence[step] === key && !complete && "bg-[var(--baron-blueberry)]",
            )}
          >
            {key}
          </button>
        ))}
      </div>
      {wrong ? <div className="rounded-[20px] bg-[var(--baron-peach)] px-4 py-3 font-black">Try again</div> : null}
      {complete ? <div className="rounded-[20px] bg-[var(--baron-mint)] px-4 py-3 font-black">Correct!</div> : null}
      <BaronPrimaryButton onClick={finish} disabled={!complete} className="w-[280px]">
        Next: Star time
      </BaronPrimaryButton>
    </div>
  );
};

export const StarActivity = () => {
  const router = useRouter();
  const { completeStage, progress } = useBaronLearning();
  const [claimed, setClaimed] = useState(
    progress.completedStages.includes("star") || progress.completedStages.includes("star-time"),
  );

  const claim = () => {
    if (!claimed) {
      completeStage("star-time", { stars: 2, sticker: "flower", hat: "party" });
      setClaimed(true);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={claim}
        className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] p-8 text-center shadow-[0_5px_0_0_var(--baron-shadow)]"
      >
        <img src="/baron/icons/star.svg" alt="" className={cn("mx-auto size-24", !claimed && "animate-bounce")} />
        <p className="baron-display mt-4 text-[22px] font-semibold">
          {claimed ? baronLesson.starMessage : "Tap the star!"}
        </p>
      </button>
      <BaronPrimaryButton
        onClick={() => router.push(stagePath("quiz"))}
        disabled={!claimed}
        className="w-[280px]"
      >
        Next: Quiz
      </BaronPrimaryButton>
    </div>
  );
};

export const ReviewActivity = () => {
  const router = useRouter();
  const { completeStage } = useBaronLearning();
  const pairs = [
    { id: "mouse", label: "Mouse", icon: "/baron/devices/mouse.svg" },
    { id: "computer", label: "Computer", icon: "/baron/devices/computer.svg" },
    { id: "star", label: "Star", icon: "/baron/icons/star.svg" },
  ];
  const [prompt] = useState(pairs[0]);
  const [picked, setPicked] = useState<string | null>(null);
  const correct = picked === prompt.id;

  const finish = () => {
    completeStage("treasure-trail", { stars: 1, word: "mouse", creation: "Safety garden poster" });
    router.push(stagePath("quiz"));
  };

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-4">
      <p className="baron-display text-center text-xl font-semibold">Find the {prompt.label}</p>
      <div className="grid w-full grid-cols-3 gap-3">
        {pairs.map((pair) => (
          <button
            key={pair.id}
            type="button"
            onClick={() => setPicked(pair.id)}
            className={cn(
              "flex flex-col items-center gap-2 rounded-[24px] border-2 border-[var(--baron-midnight)] bg-white p-4",
              picked === pair.id && pair.id === prompt.id && "bg-[var(--baron-mint)]",
              picked === pair.id && pair.id !== prompt.id && "bg-[var(--baron-peach)]",
            )}
          >
            <img src={pair.icon} alt="" className="size-14 object-contain" />
            <span className="font-black">{pair.label}</span>
          </button>
        ))}
      </div>
      {picked && !correct ? <p className="font-black text-[#9a4b2c]">Gentle try again</p> : null}
      {correct ? <p className="font-black text-[#178a56]">You did it!</p> : null}
      <BaronPrimaryButton onClick={finish} disabled={!correct} className="w-[280px]">
        Next: Quiz
      </BaronPrimaryButton>
    </div>
  );
};

export const QuizActivity = () => {
  const router = useRouter();
  const { submitQuiz, progress } = useBaronLearning();
  const questions = baronLesson.quizQuestions;
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const question = questions[index];
  const finished = index >= questions.length;

  const choose = (optionIndex: number) => {
    if (feedback) return;
    unlockBaronAudio();
    const ok = optionIndex === question.answer;
    playBaronSfx(ok ? "success" : "error-soft");
    setAnswers((current) => ({ ...current, [question.id]: optionIndex }));
    setFeedback(ok ? "correct" : "wrong");
  };

  const next = () => {
    setFeedback(null);
    setIndex((i) => i + 1);
  };

  const finish = () => {
    const correct = questions.filter((q) => answers[q.id] === q.answer).length;
    submitQuiz(correct, questions.length);
    router.push("/student/lessons/hello-computer/you-did-it");
  };

  if (finished || progress.quizScore) {
    const answered = Object.keys(answers).length || progress.quizScore?.total || questions.length;
    return (
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-6 px-2 py-4 md:gap-8">
        <div className="flex w-full flex-col items-center gap-5 sm:flex-row sm:items-end sm:justify-center sm:gap-8">
          <Pixel size="lg" className="!h-[180px] !w-[190px] md:!h-[210px] md:!w-[222px]" />

          <div className="flex w-full max-w-md flex-col items-center">
            <div className="relative z-10 flex w-full flex-col items-center gap-3 rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-[var(--baron-sunshine)] px-6 py-6 shadow-[0_5px_0_0_var(--baron-shadow)] md:gap-4 md:px-7 md:py-7">
              <img src="/baron/icons/trophy.svg" alt="" className="size-14 md:size-16" />
              <p className="baron-display text-center text-[24px] font-semibold text-[var(--baron-midnight)] md:text-[28px]">
                Quiz ready to score
              </p>
              <p className="text-center text-sm font-extrabold text-[var(--baron-midnight)]/80 md:text-base">
                You finished {answered} questions. Tap to see your stars!
              </p>
              <BaronPrimaryButton onClick={finish} className="mt-1 h-[56px] w-full max-w-[260px] text-lg" sound="success">
                See results
              </BaronPrimaryButton>
            </div>
            <div className="h-9 w-5 rounded-b-lg bg-[var(--baron-midnight)]" aria-hidden />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex w-full max-w-2xl flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-black text-[var(--baron-midnight)]">
          Question {index + 1} of {questions.length}
        </p>
        <div className="flex gap-1.5">
          {questions.map((q, i) => (
            <span
              key={q.id}
              className={cn(
                "size-2.5 rounded-full",
                i < index ? "bg-[var(--baron-mint)]" : i === index ? "bg-[var(--baron-midnight)]" : "bg-[var(--baron-pebble)]",
              )}
            />
          ))}
        </div>
      </div>
      <div className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-5 shadow-[0_5px_0_0_var(--baron-shadow)] md:p-6">
        <p className="baron-display text-2xl font-semibold text-[var(--baron-midnight)]">{question.prompt}</p>
        <div className="mt-4 grid gap-3">
          {question.options.map((option, optionIndex) => (
            <button
              key={option}
              type="button"
              onClick={() => choose(optionIndex)}
              className={cn(
                "baron-interactive rounded-[20px] border-[3px] border-[var(--baron-pebble)] bg-[var(--baron-paper)] px-4 py-4 text-left text-sm font-black text-[var(--baron-midnight)]",
                feedback && optionIndex === question.answer && "border-[var(--baron-midnight)] bg-[var(--baron-mint)]",
                feedback === "wrong" &&
                  answers[question.id] === optionIndex &&
                  optionIndex !== question.answer &&
                  "bg-[var(--baron-peach)]",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
      {feedback === "correct" ? <p className="font-black text-[#178a56]">Nice!</p> : null}
      {feedback === "wrong" ? <p className="font-black">That one was tricky — here is the right answer.</p> : null}
      {feedback ? (
        <BaronPrimaryButton onClick={index === questions.length - 1 ? finish : next} className="w-[280px]">
          {index === questions.length - 1 ? "See results" : "Next question"}
        </BaronPrimaryButton>
      ) : null}
    </div>
  );
};

export const StageGate = ({
  stage,
  children,
}: {
  stage: BaronLessonStage;
  children: React.ReactNode;
}) => {
  const router = useRouter();
  const { canEnter, currentStage } = useBaronLearning();

  useEffect(() => {
    if (!canEnter(stage)) router.replace(stagePath(currentStage));
  }, [canEnter, currentStage, router, stage]);

  if (!canEnter(stage)) {
    return <p className="font-black">Opening your current step…</p>;
  }
  return <>{children}</>;
};
