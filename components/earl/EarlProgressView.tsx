
"use client";

import { useState } from "react";

type ProgressItem = {
  title: string;
  category: string;
  completed: number;
  total: number;
};

const progressItems: ProgressItem[] = [
  {
    title: "Visual Design Essentials",
    category: "Module 03",
    completed: 4,
    total: 6,
  },
  {
    title: "Digital Productivity",
    category: "Module 02",
    completed: 5,
    total: 8,
  },
  {
    title: "Creative Thinking",
    category: "Module 01",
    completed: 3,
    total: 5,
  },
];

const weeklyActivity = [
  { day: "Mon", value: 65 },
  { day: "Tue", value: 85 },
  { day: "Wed", value: 45 },
  { day: "Thu", value: 95 },
  { day: "Fri", value: 70 },
  { day: "Sat", value: 35 },
  { day: "Sun", value: 55 },
];

export const EarlProgressView = () => {
  const [period, setPeriod] = useState<"week" | "month">("week");

  return (
    <main className="w-full bg-[#F6F7F9] px-4 py-6 text-[#22243C] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1100px]">

        {/* Page heading */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777C8E]">
              Earl's learning journey
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[#22243C]">
              My Progress
            </h1>
            <p className="mt-2 text-sm text-[#777C8E]">
              Keep track of your learning, achievements and growth.
            </p>
          </div>

          <div className="flex rounded-xl border border-[#E6E8EF] bg-white p-1">
            <button
              onClick={() => setPeriod("week")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                period === "week"
                  ? "bg-[#4543A8] text-white"
                  : "text-[#777C8E] hover:bg-[#F6F7F9]"
              }`}
            >
              This week
            </button>

            <button
              onClick={() => setPeriod("month")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                period === "month"
                  ? "bg-[#4543A8] text-white"
                  : "text-[#777C8E] hover:bg-[#F6F7F9]"
              }`}
            >
              This month
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            title="Lessons completed"
            value={period === "week" ? "8" : "24"}
            subtitle="Learning milestones"
            icon="✓"
            iconBg="bg-[#EAF4EE]"
            iconColor="text-[#33765B]"
          />

          <SummaryCard
            title="Learning time"
            value={period === "week" ? "4.5 hrs" : "18 hrs"}
            subtitle="Time spent learning"
            icon="◷"
            iconBg="bg-[#EEF0FF]"
            iconColor="text-[#4543A8]"
          />

          <SummaryCard
            title="Assignments"
            value={period === "week" ? "6" : "18"}
            subtitle="Activities submitted"
            icon="▤"
            iconBg="bg-[#FFF4E6]"
            iconColor="text-[#B77926]"
          />

          <SummaryCard
            title="Learning streak"
            value="5 days"
            subtitle="Consistent learning"
            icon="✦"
            iconBg="bg-[#FCEBF0]"
            iconColor="text-[#B84C72]"
          />
        </div>

        {/* Main progress section */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">

          {/* Weekly activity */}
          <section className="rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  Learning activity
                </h2>
                <p className="mt-1 text-sm text-[#777C8E]">
                  Your learning activity throughout the week.
                </p>
              </div>

              <span className="rounded-lg bg-[#EEF0FF] px-3 py-1.5 text-xs font-semibold text-[#4543A8]">
                {period === "week" ? "7 days" : "30 days"}
              </span>
            </div>

            <div className="mt-8 flex h-[220px] items-end justify-between gap-3 border-b border-[#E6E8EF] pb-3">
              {weeklyActivity.map((day) => (
                <div
                  key={day.day}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                >
                  <div className="flex h-full w-full items-end justify-center">
                    <div
                      className="w-full max-w-[42px] rounded-t-lg bg-[#4543A8] transition hover:bg-[#28265B]"
                      style={{ height: `${day.value}%` }}
                    />
                  </div>

                  <span className="text-xs font-medium text-[#777C8E]">
                    {day.day}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4543A8]" />
              <span className="text-xs text-[#777C8E]">
                Learning activity
              </span>
            </div>
          </section>

          {/* Learning summary */}
          <section className="rounded-2xl bg-[#28265B] p-6 text-white">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#C5C2DF]">
                Overall progress
              </span>

              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#C6ED98]">
                ✦
              </span>
            </div>

            <div className="mt-6">
              <p className="text-5xl font-semibold tracking-tight">
                68%
              </p>

              <p className="mt-2 text-sm text-[#C5C2DF]">
                Course completion
              </p>
            </div>

            <div className="mt-6 h-2 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#C6ED98]"
                style={{ width: "68%" }}
              />
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#C5C2DF]">Lessons completed</span>
                <span className="font-semibold">24 / 35</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-[#C5C2DF]">Assignments</span>
                <span className="font-semibold">18 / 24</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-[#C5C2DF]">Modules completed</span>
                <span className="font-semibold">2 / 4</span>
              </div>
            </div>

            <div className="mt-7 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-[#C6ED98]">
                Keep going!
              </p>
              <p className="mt-2 text-xs leading-6 text-[#C5C2DF]">
                Every lesson you complete brings you closer to
                your learning goals. Keep building your skills.
              </p>
            </div>
          </section>
        </div>

        {/* Module progress */}
        <section className="mt-5 rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-lg font-semibold">
                Module progress
              </h2>
              <p className="mt-1 text-sm text-[#777C8E]">
                Track how far you have progressed through each module.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            {progressItems.map((item) => {
              const percentage = Math.round(
                (item.completed / item.total) * 100
              );

              return (
                <div key={item.title}>
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#777C8E]">
                        {item.category}
                      </p>

                      <h3 className="mt-1 text-sm font-semibold text-[#22243C]">
                        {item.title}
                      </h3>
                    </div>

                    <div className="text-sm font-semibold text-[#4543A8]">
                      {item.completed} / {item.total} lessons
                    </div>
                  </div>

                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EEF0F5]">
                    <div
                      className="h-full rounded-full bg-[#4543A8]"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="mt-2 text-right text-xs text-[#777C8E]">
                    {percentage}% completed
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Achievements */}
        <section className="mt-5 rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
          <h2 className="text-lg font-semibold">
            Achievements
          </h2>

          <p className="mt-1 text-sm text-[#777C8E]">
            Milestones you have reached on your learning journey.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AchievementCard
              icon="✦"
              title="Consistent learner"
              description="Completed learning activities on 5 days."
              color="bg-[#EAF4EE] text-[#33765B]"
            />

            <AchievementCard
              icon="✓"
              title="Lesson explorer"
              description="Completed 8 learning lessons."
              color="bg-[#EEF0FF] text-[#4543A8]"
            />

            <AchievementCard
              icon="★"
              title="Task achiever"
              description="Submitted learning assignments."
              color="bg-[#FFF4E6] text-[#B77926]"
            />
          </div>
        </section>

        {/* Bottom encouragement */}
        <section className="mt-5 rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EE] text-xl text-[#33765B]">
              ✦
            </div>

            <div>
              <h2 className="font-semibold">
                Progress is built one step at a time.
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#777C8E]">
                Keep practising, stay curious and celebrate the
                skills you are developing along the way.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
};

function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
  iconColor,
}: {
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  iconBg: string;
  iconColor: string;
}) {
  return (
    <div className="rounded-2xl border border-[#E6E8EF] bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#777C8E]">
            {title}
          </p>

          <p className="mt-3 text-2xl font-semibold tracking-tight text-[#22243C]">
            {value}
          </p>

          <p className="mt-2 text-xs text-[#777C8E]">
            {subtitle}
          </p>
        </div>

        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${iconBg} ${iconColor}`}
        >
          {icon}
        </span>
      </div>
    </div>
  );
}

function AchievementCard({
  icon,
  title,
  description,
  color,
}: {
  icon: string;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#E6E8EF] p-4">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${color}`}
      >
        {icon}
      </div>

      <div>
        <h3 className="text-sm font-semibold text-[#22243C]">
          {title}
        </h3>

        <p className="mt-2 text-xs leading-5 text-[#777C8E]">
          {description}
        </p>
      </div>
    </div>
  );
}
