
"use client";

import { useState } from "react";

const dailyTasks = [
  "Watch the lesson introduction",
  "Read the lesson notes",
  "Complete the practice activity",
  "Submit the daily assignment",
];

export const EarlDailyLessonView = () => {
  const [checkedTasks, setCheckedTasks] = useState<boolean[]>(
    dailyTasks.map(() => false)
  );

  const [showInstructions, setShowInstructions] = useState(false);

  const completedCount = checkedTasks.filter(Boolean).length;
  const completion = Math.round(
    (completedCount / dailyTasks.length) * 100
  );

  const toggleTask = (index: number) => {
    setCheckedTasks((prev) =>
      prev.map((value, i) => (i === index ? !value : value))
    );
  };

  return (
    <main className="w-full bg-[#F6F7F9] px-4 py-6 text-[#22243C] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1100px]">

        {/* Header */}
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777C8E]">
            Learning activities
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Daily Lesson
          </h1>

          <p className="mt-2 text-sm text-[#777C8E]">
            Your learning activities for today. Take each step at your own pace.
          </p>
        </div>

        {/* Daily lesson banner */}
        <section className="overflow-hidden rounded-2xl bg-[#28265B] p-6 text-white sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#C6ED98]">
                Today's lesson
              </span>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#C5C2DF]">
                Visual Design Essentials · Lesson 03
              </p>

              <h2 className="mt-3 text-3xl font-semibold leading-tight">
                Creating visual hierarchy
              </h2>

              <p className="mt-4 text-sm leading-6 text-[#C5C2DF]">
                Learn how scale, contrast and spacing help guide attention
                and make information easier to understand.
              </p>

              <div className="mt-5 flex flex-wrap gap-4 text-xs text-[#C5C2DF]">
                <span>18 minutes</span>
                <span>·</span>
                <span>4 learning activities</span>
                <span>·</span>
                <span>Beginner</span>
              </div>
            </div>

            <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-3xl bg-white/10 md:h-40 md:w-40">
              <span className="text-6xl text-[#C6ED98]">✦</span>
            </div>
          </div>
        </section>

        {/* Progress */}
        <section className="mt-5 rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">Today's progress</h2>
              <p className="mt-1 text-sm text-[#777C8E]">
                Complete the activities to finish today's lesson.
              </p>
            </div>

            <span className="rounded-xl bg-[#EEF0FF] px-3 py-2 text-sm font-semibold text-[#4543A8]">
              {completedCount} of {dailyTasks.length} completed
            </span>
          </div>

          <div className="mt-5 h-3 rounded-full bg-[#EEF0F5]">
            <div
              className="h-full rounded-full bg-[#4543A8] transition-all duration-300"
              style={{ width: `${completion}%` }}
            />
          </div>

          <p className="mt-2 text-right text-xs font-semibold text-[#4543A8]">
            {completion}% complete
          </p>
        </section>

        {/* Lesson body */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">

          {/* Lesson content */}
          <section className="rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
            <h2 className="text-xl font-semibold">
              About today's lesson
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#777C8E]">
              Visual hierarchy is the way designers arrange elements
              to communicate importance. It helps people understand
              what to look at first, what to read next and how to
              navigate information.
            </p>

            <div className="mt-6">
              <h3 className="text-sm font-semibold">
                Learning objectives
              </h3>

              <div className="mt-4 space-y-3">
                {[
                  "Understand the concept of visual hierarchy.",
                  "Identify the role of size and contrast.",
                  "Apply spacing to improve readability.",
                ].map((objective) => (
                  <div
                    key={objective}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4EE] text-[#33765B]">
                      ✓
                    </span>

                    <p className="text-sm leading-6 text-[#55596D]">
                      {objective}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 rounded-xl bg-[#F6F7F9] p-5">
              <h3 className="font-semibold">Key takeaway</h3>

              <p className="mt-2 text-sm leading-6 text-[#777C8E]">
                Use size, contrast and spacing to make the most
                important information stand out. A clear visual
                structure helps people navigate content more easily.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowInstructions(!showInstructions)}
              className="mt-5 flex w-full items-center justify-between rounded-xl border border-[#E6E8EF] p-4 text-left transition hover:bg-[#F6F7F9]"
            >
              <span className="text-sm font-semibold">
                Practice activity instructions
              </span>

              <span className="text-[#4543A8]">
                {showInstructions ? "−" : "+"}
              </span>
            </button>

            {showInstructions && (
              <div className="mt-3 rounded-xl bg-[#EEF0FF] p-4">
                <p className="text-sm leading-6 text-[#55596D]">
                  Choose a website or app you use regularly. Identify
                  its most prominent element and explain how colour,
                  size or spacing draws your attention to it.
                </p>
              </div>
            )}
          </section>

          {/* Activity checklist */}
          <aside className="h-fit rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
            <h2 className="text-lg font-semibold">
              Daily checklist
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#777C8E]">
              Tick off each activity as you complete it.
            </p>

            <div className="mt-5 space-y-3">
              {dailyTasks.map((task, index) => (
                <button
                  type="button"
                  key={task}
                  onClick={() => toggleTask(index)}
                  className="flex w-full items-start gap-3 rounded-xl border border-[#E6E8EF] p-3 text-left transition hover:bg-[#F6F7F9]"
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      checkedTasks[index]
                        ? "border-[#33765B] bg-[#33765B] text-white"
                        : "border-[#C9C6C2] bg-white"
                    }`}
                  >
                    {checkedTasks[index] ? "✓" : ""}
                  </span>

                  <span
                    className={`text-sm leading-6 ${
                      checkedTasks[index]
                        ? "text-[#777C8E] line-through"
                        : "font-medium text-[#22243C]"
                    }`}
                  >
                    {task}
                  </span>
                </button>
              ))}
            </div>

            {completedCount === dailyTasks.length && (
              <div className="mt-5 rounded-xl bg-[#EAF4EE] p-4">
                <p className="text-sm font-semibold text-[#33765B]">
                  All activities checked!
                </p>

                <p className="mt-2 text-xs leading-5 text-[#33765B]">
                  You have checked off every activity for this lesson.
                </p>
              </div>
            )}

            <button
              type="button"
              disabled={completedCount !== dailyTasks.length}
              className="mt-5 w-full rounded-xl bg-[#4543A8] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#36348D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Finish daily lesson
            </button>
          </aside>
        </div>

        {/* Assignment */}
        <section className="mt-5 rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#777C8E]">
                Daily assignment
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                Visual hierarchy practice
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#777C8E]">
                Apply what you learned by analysing the layout of
                a digital product and identifying the elements that
                guide the viewer's attention.
              </p>
            </div>

            <button
              type="button"
              className="shrink-0 rounded-xl bg-[#4543A8] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#36348D]"
            >
              View assignment →
            </button>
          </div>
        </section>

        {/* Bottom note */}
        <section className="mt-5 rounded-2xl border border-[#E6E8EF] bg-white p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4E6] text-[#B77926]">
              ✦
            </span>

            <div>
              <h3 className="text-sm font-semibold">
                Learning at your own pace
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#777C8E]">
                Take time to understand each concept. Your daily
                activities are designed to help you practise and
                grow your skills.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};
