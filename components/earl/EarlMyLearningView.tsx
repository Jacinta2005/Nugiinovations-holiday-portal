
"use client";

import { useState } from "react";

type Course = {
  title: string;
  module: string;
  description: string;
  lessons: number;
  completed: number;
  duration: string;
  color: string;
  accent: string;
  status: "In progress" | "Not started" | "Completed";
};

const courses: Course[] = [
  {
    title: "Visual Design Essentials",
    module: "Module 03",
    description: "Explore visual hierarchy, layout, contrast and design principles.",
    lessons: 8,
    completed: 4,
    duration: "3 hrs",
    color: "bg-[#28265B]",
    accent: "bg-[#C6ED98]",
    status: "In progress",
  },
  {
    title: "Digital Productivity",
    module: "Module 02",
    description: "Learn practical digital tools and improve your productivity.",
    lessons: 10,
    completed: 5,
    duration: "4 hrs",
    color: "bg-[#33765B]",
    accent: "bg-[#D9F2D7]",
    status: "In progress",
  },
  {
    title: "Creative Thinking",
    module: "Module 01",
    description: "Build creative thinking and problem-solving skills.",
    lessons: 6,
    completed: 6,
    duration: "2 hrs",
    color: "bg-[#B77926]",
    accent: "bg-[#FFF0D5]",
    status: "Completed",
  },
  {
    title: "Introduction to Technology",
    module: "Module 04",
    description: "Discover technology concepts and digital innovation.",
    lessons: 7,
    completed: 0,
    duration: "2.5 hrs",
    color: "bg-[#4543A8]",
    accent: "bg-[#E1E0FF]",
    status: "Not started",
  },
];

export const EarlMyLearningView = () => {
  const [filter, setFilter] = useState("All");

  const filteredCourses = courses.filter((course) => {
    if (filter === "All") return true;
    if (filter === "In progress") return course.status === "In progress";
    if (filter === "Completed") return course.status === "Completed";
    if (filter === "Not started") return course.status === "Not started";
    return true;
  });

  const totalLessons = courses.reduce(
    (total, course) => total + course.lessons,
    0
  );

  const completedLessons = courses.reduce(
    (total, course) => total + course.completed,
    0
  );

  return (
    <main className="w-full bg-[#F6F7F9] px-4 py-6 text-[#22243C] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1100px]">

        {/* Heading */}
        <div className="mb-7">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777C8E]">
            Your learning journey
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            My Learning
          </h1>

          <p className="mt-2 text-sm text-[#777C8E]">
            Explore your courses, continue learning and keep building your skills.
          </p>
        </div>

        {/* Overview cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#E6E8EF] bg-white p-5">
            <p className="text-sm text-[#777C8E]">Enrolled modules</p>
            <p className="mt-3 text-3xl font-semibold">{courses.length}</p>
            <p className="mt-2 text-xs text-[#777C8E]">
              Modules available to you
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6E8EF] bg-white p-5">
            <p className="text-sm text-[#777C8E]">Lessons completed</p>
            <p className="mt-3 text-3xl font-semibold">
              {completedLessons}
              <span className="text-lg text-[#777C8E]">
                / {totalLessons}
              </span>
            </p>
            <p className="mt-2 text-xs text-[#777C8E]">
              Across all learning modules
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6E8EF] bg-white p-5">
            <p className="text-sm text-[#777C8E]">Overall completion</p>
            <p className="mt-3 text-3xl font-semibold">
              {Math.round((completedLessons / totalLessons) * 100)}%
            </p>

            <div className="mt-4 h-2 rounded-full bg-[#EEF0F5]">
              <div
                className="h-full rounded-full bg-[#4543A8]"
                style={{
                  width: `${(completedLessons / totalLessons) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Continue learning */}
        <section className="mt-5 overflow-hidden rounded-2xl bg-[#28265B] p-6 text-white sm:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#C6ED98]">
                Continue learning
              </span>

              <h2 className="mt-4 text-2xl font-semibold">
                Visual Design Essentials
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#C5C2DF]">
                Continue exploring visual hierarchy, contrast and the
                principles that make designs effective.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-[#C5C2DF]">
                <span>4 of 8 lessons completed</span>
                <span>·</span>
                <span>3 hrs learning duration</span>
              </div>

              <div className="mt-5 h-2 max-w-md rounded-full bg-white/15">
                <div className="h-full w-1/2 rounded-full bg-[#C6ED98]" />
              </div>

              <button
                type="button"
                className="mt-6 rounded-xl bg-[#C6ED98] px-5 py-3 text-sm font-semibold text-[#28265B] transition hover:bg-[#D8F5B5]"
              >
                Continue lesson →
              </button>
            </div>

            <div className="hidden h-40 w-40 items-center justify-center rounded-3xl bg-white/10 md:flex">
              <span className="text-6xl text-[#C6ED98]">✦</span>
            </div>
          </div>
        </section>

        {/* Course filters */}
        <section className="mt-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold">My modules</h2>
              <p className="mt-1 text-sm text-[#777C8E]">
                All your learning modules in one place.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "In progress", "Completed", "Not started"].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                      filter === item
                        ? "bg-[#4543A8] text-white"
                        : "border border-[#E6E8EF] bg-white text-[#777C8E] hover:bg-[#EEF0FF]"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Course cards */}
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {filteredCourses.map((course) => {
              const percentage = Math.round(
                (course.completed / course.lessons) * 100
              );

              return (
                <article
                  key={course.title}
                  className="overflow-hidden rounded-2xl border border-[#E6E8EF] bg-white"
                >
                  <div
                    className={`${course.color} flex h-40 items-center justify-between p-6`}
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
                        {course.module}
                      </p>

                      <h3 className="mt-3 max-w-[220px] text-xl font-semibold text-white">
                        {course.title}
                      </h3>
                    </div>

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl ${course.accent} text-2xl text-[#22243C]`}
                    >
                      ✦
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-sm leading-6 text-[#777C8E]">
                      {course.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-[#777C8E]">
                      <span>{course.lessons} lessons</span>
                      <span>·</span>
                      <span>{course.duration}</span>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#22243C]">
                          Course progress
                        </span>
                        <span className="font-semibold text-[#4543A8]">
                          {percentage}%
                        </span>
                      </div>

                      <div className="mt-2 h-2 rounded-full bg-[#EEF0F5]">
                        <div
                          className="h-full rounded-full bg-[#4543A8]"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          course.status === "Completed"
                            ? "bg-[#EAF4EE] text-[#33765B]"
                            : course.status === "In progress"
                            ? "bg-[#EEF0FF] text-[#4543A8]"
                            : "bg-[#F1F2F5] text-[#777C8E]"
                        }`}
                      >
                        {course.status}
                      </span>

                      <button
                        type="button"
                        className="text-sm font-semibold text-[#4543A8] hover:text-[#28265B]"
                      >
                        {course.status === "Completed"
                          ? "Review module →"
                          : course.status === "Not started"
                          ? "Start module →"
                          : "Continue →"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredCourses.length === 0 && (
            <div className="mt-5 rounded-2xl border border-[#E6E8EF] bg-white p-8 text-center text-sm text-[#777C8E]">
              No modules found in this category.
            </div>
          )}
        </section>

        {/* Learning encouragement */}
        <section className="mt-7 rounded-2xl border border-[#E6E8EF] bg-white p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF4EE] text-xl text-[#33765B]">
              ✦
            </div>

            <div>
              <h3 className="font-semibold">Keep learning, keep growing</h3>

              <p className="mt-2 text-sm leading-6 text-[#777C8E]">
                Every lesson is an opportunity to learn something new.
                Stay curious, practise your skills and keep moving forward.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
