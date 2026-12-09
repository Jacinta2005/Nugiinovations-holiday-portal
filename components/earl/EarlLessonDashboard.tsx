
"use client";

import { useState } from "react";

type Tab = "Overview" | "My notes" | "Resources" | "Discussion";

export const EarlLessonDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [saved, setSaved] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [note, setNote] = useState("");

  const tabs: { name: Tab; count?: number }[] = [
    { name: "Overview" },
    { name: "My notes", count: 2 },
    { name: "Resources", count: 3 },
    { name: "Discussion", count: 8 },
  ];

  return (
    <main className="min-h-screen w-full bg-[#F6F7F9] px-4 py-6 text-[#22243C] sm:px-6 lg:px-10">
      <div className="mx-auto w-full max-w-[1100px]">

        {/* Lesson context */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#777C8E]">
            <span>MODULE 03</span>
            <span className="text-[#C9C6C2]">/</span>
            <span>LESSON 03</span>
          </div>

          <button
            onClick={() => setSaved(!saved)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
              saved
                ? "bg-[#E9E8FA] text-[#4543A8]"
                : "text-[#777C8E] hover:bg-white hover:text-[#4543A8]"
            }`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-4 w-4"
            >
              <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-3.75L6 21V4.75Z" />
            </svg>
            {saved ? "Saved" : "Save lesson"}
          </button>
        </div>

        {/* Video player */}
        <section className="overflow-hidden rounded-2xl bg-[#28265B] shadow-sm">
          <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden px-5 py-10 sm:min-h-[430px] sm:px-12">
            {/* Decorative background */}
            <div className="absolute -left-20 -top-24 h-72 w-72 rounded-full bg-[#4543A8]/40 blur-3xl" />
            <div className="absolute -bottom-32 -right-16 h-80 w-80 rounded-full bg-[#4543A8]/30 blur-3xl" />

            <div className="relative z-10 grid w-full max-w-[760px] items-center gap-8 md:grid-cols-2">
              {/* Slide text */}
              <div className="text-white">
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-1.5 w-7 rounded-full bg-[#C6ED98]" />
                  <span className="text-[10px] font-bold tracking-[0.25em] text-[#C5C2DF]">
                    VISUAL DESIGN ESSENTIALS
                  </span>
                </div>

                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C6ED98]">
                  03
                </p>

                <h2 className="font-serif text-3xl font-medium leading-tight sm:text-5xl">
                  Guide the eye.
                  <br />
                  Tell the story.
                </h2>

                <p className="mt-5 text-sm tracking-wide text-[#C5C2DF]">
                  Scale. Contrast. Space.
                </p>
              </div>

              {/* Visual demonstration card */}
              <div className="mx-auto w-full max-w-[300px] rotate-1 rounded-xl bg-[#F6F1E7] p-5 shadow-2xl sm:p-7">
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-[#777C8E]">
                    DESIGN PRINCIPLE
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#4543A8]" />
                </div>

                <div className="mb-5 h-2 w-12 rounded-full bg-[#C6ED98]" />

                <h3 className="font-serif text-3xl leading-tight text-[#28265B] sm:text-4xl">
                  Less,
                  <br />
                  but better.
                </h3>

                <p className="mt-5 max-w-[180px] text-xs leading-5 text-[#777C8E]">
                  Every element should have a purpose. Let the important things
                  speak first.
                </p>

                <div className="mt-8 flex items-end justify-between">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#4543A8]" />
                    <span className="h-2 w-2 rounded-full bg-[#C9C6C2]" />
                    <span className="h-2 w-2 rounded-full bg-[#C9C6C2]" />
                  </div>
                  <span className="text-[9px] font-bold tracking-widest text-[#777C8E]">
                    03 / 08
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Video controls */}
          <div className="bg-[#201E49] px-4 py-4 sm:px-6">
            <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full w-[36%] rounded-full bg-[#C6ED98]" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#C5C2DF]">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setPlaying(!playing)}
                  aria-label={playing ? "Pause video" : "Play video"}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                >
                  {playing ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                      <path d="M7 5h4v14H7zM15 5h4v14h-4z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-4 w-4">
                      <path d="M7 4.5v15l12-7.5-12-7.5Z" />
                    </svg>
                  )}
                </button>

                <span className="font-medium tabular-nums">
                  06:24 <span className="text-white/40">/ 18:00</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <button className="font-semibold transition hover:text-white">
                  1×
                </button>

                <button aria-label="Captions" className="transition hover:text-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M8 10h3M8 14h2M14 10h3M14 14h2" />
                  </svg>
                </button>

                <button aria-label="Fullscreen" className="transition hover:text-white">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                  >
                    <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Lesson title and completion */}
        <section className="flex flex-col justify-between gap-5 border-b border-[#E6E8EF] py-7 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#22243C] sm:text-3xl">
              Creating visual hierarchy
            </h1>

            <p className="mt-2 text-sm text-[#777C8E]">
              With Maya Chen <span className="mx-1.5">·</span> 18 min
              <span className="mx-1.5">·</span> Captions available
            </p>
          </div>

          <button
            onClick={() => setCompleted(!completed)}
            className={`flex shrink-0 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition ${
              completed
                ? "border border-[#33765B] bg-[#EAF4EE] text-[#33765B]"
                : "bg-[#4543A8] text-white hover:bg-[#36348D]"
            }`}
          >
            {completed && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="m5 12 4 4L19 6" />
              </svg>
            )}
            {completed ? "Completed" : "Mark as complete"}
          </button>
        </section>

        {/* Tabs */}
        <nav className="mt-5 flex gap-6 overflow-x-auto border-b border-[#E6E8EF]">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.name)}
              className={`relative flex shrink-0 items-center gap-2 pb-4 text-sm font-semibold transition ${
                activeTab === tab.name
                  ? "text-[#4543A8]"
                  : "text-[#777C8E] hover:text-[#22243C]"
              }`}
            >
              {tab.name}

              {tab.count && (
                <span className="rounded-full bg-[#EEF0F5] px-2 py-0.5 text-[10px] font-semibold text-[#777C8E]">
                  {tab.count}
                </span>
              )}

              {activeTab === tab.name && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#4543A8]" />
              )}
            </button>
          ))}
        </nav>

        {/* Tab content */}
        <section className="min-h-[300px] py-7">
          {activeTab === "Overview" && (
            <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#22243C]">
                  Clarity starts with what you notice first.
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#777C8E]">
                  Visual hierarchy is the arrangement of elements in a way
                  that guides the viewer through your design. By using scale,
                  contrast, and spacing, you can help people understand what
                  matters most and where to look next.
                </p>

                <div className="mt-7">
                  <h3 className="text-sm font-bold text-[#22243C]">
                    In this lesson, you will learn how to:
                  </h3>

                  <div className="mt-4 space-y-4">
                    {[
                      "Establish a focal point",
                      "Create a clear reading order",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4EE] text-[#33765B]">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-3.5 w-3.5"
                          >
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                        </span>
                        <span className="text-sm text-[#55596D]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Practice card */}
              <aside className="h-fit rounded-xl border border-[#E6E8EF] bg-white p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF0FF] text-[#4543A8]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                  >
                    <path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9l-6-6H8Z" />
                    <path d="M14 3v6h6M8 13h8M8 17h6" />
                  </svg>
                </div>

                <h3 className="mt-4 text-sm font-bold text-[#22243C]">
                  Try it yourself
                </h3>

                <p className="mt-2 text-xs leading-6 text-[#777C8E]">
                  Put what you have learned into practice with this lesson
                  worksheet.
                </p>

                <a
                  href="#worksheet"
                  className="mt-5 flex items-center justify-between border-t border-[#E6E8EF] pt-4 text-sm font-semibold text-[#4543A8] hover:text-[#28265B]"
                >
                  Open worksheet
                  <span aria-hidden="true">→</span>
                </a>
              </aside>
            </div>
          )}

          {activeTab === "My notes" && (
            <div className="max-w-3xl">
              <div className="mb-6">
                <h2 className="font-serif text-2xl font-semibold">
                  My lesson notes
                </h2>
                <p className="mt-2 text-sm text-[#777C8E]">
                  Keep track of important ideas from this lesson.
                </p>
              </div>

              <div className="space-y-3">
                {[
                  {
                    time: "04:12",
                    content: "Use scale to establish visual importance.",
                  },
                  {
                    time: "08:35",
                    content: "Contrast helps separate important information.",
                  },
                ].map((item) => (
                  <div
                    key={item.time}
                    className="rounded-xl border border-[#E6E8EF] bg-white p-4"
                  >
                    <span className="text-xs font-bold text-[#4543A8]">
                      {item.time}
                    </span>
                    <p className="mt-2 text-sm text-[#55596D]">
                      {item.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-[#E6E8EF] bg-white p-4">
                <label
                  htmlFor="lesson-note"
                  className="mb-3 block text-sm font-semibold"
                >
                  Add a new note
                </label>

                <textarea
                  id="lesson-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Write down something important..."
                  rows={3}
                  className="w-full resize-none rounded-lg border border-[#E6E8EF] bg-[#F9FAFC] p-3 text-sm outline-none transition placeholder:text-[#A0A3AF] focus:border-[#4543A8]"
                />

                <button
                  disabled={!note.trim()}
                  onClick={() => setNote("")}
                  className="mt-3 rounded-lg bg-[#4543A8] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#36348D] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Save note
                </button>
              </div>
            </div>
          )}

          {activeTab === "Resources" && (
            <div className="max-w-3xl">
              <h2 className="font-serif text-2xl font-semibold">
                Lesson resources
              </h2>
              <p className="mt-2 text-sm text-[#777C8E]">
                Materials to help you explore this topic further.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    title: "Visual hierarchy worksheet",
                    type: "PDF worksheet",
                  },
                  {
                    title: "Design principles reference",
                    type: "Reading material",
                  },
                  {
                    title: "Lesson presentation slides",
                    type: "Presentation",
                  },
                ].map((resource) => (
                  <a
                    href="#"
                    key={resource.title}
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#E6E8EF] bg-white p-4 transition hover:border-[#4543A8]/40"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EEF0FF] text-[#4543A8]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          className="h-5 w-5"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                          <path d="M14 2v6h6M8 13h8M8 17h6" />
                        </svg>
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-[#22243C]">
                          {resource.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#777C8E]">
                          {resource.type}
                        </p>
                      </div>
                    </div>

                    <span className="text-lg text-[#4543A8]">↓</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {activeTab === "Discussion" && (
            <div className="max-w-3xl">
              <h2 className="font-serif text-2xl font-semibold">
                Lesson discussion
              </h2>
              <p className="mt-2 text-sm text-[#777C8E]">
                Join the conversation and share your thoughts with other
                learners.
              </p>

              <div className="mt-6 rounded-xl border border-[#E6E8EF] bg-white p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9E8FA] text-sm font-bold text-[#4543A8]">
                    MC
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold">Maya Chen</h3>
                      <span className="text-xs text-[#777C8E]">
                        Course instructor
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-[#777C8E]">
                      What is one example of visual hierarchy you have noticed
                      in a website or app recently? Share it with the class.
                    </p>

                    <button className="mt-3 text-xs font-bold text-[#4543A8] hover:underline">
                      Reply to discussion
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Lesson navigation */}
        <footer className="mt-4 flex flex-col justify-between gap-4 border-t border-[#E6E8EF] py-6 sm:flex-row sm:items-center">
          <button className="group text-left">
            <span className="mb-1 block text-xs font-medium text-[#777C8E]">
              ← Previous lesson
            </span>
            <span className="text-sm font-semibold text-[#4543A8] group-hover:text-[#28265B]">
              Typography that communicates
            </span>
          </button>

          <button
            disabled={!completed}
            className="group text-left sm:text-right disabled:cursor-not-allowed"
          >
            <span className="mb-1 flex items-center gap-2 text-xs font-medium text-[#777C8E] sm:justify-end">
              Next lesson
              <span aria-hidden="true">→</span>
            </span>
            <span className="flex items-center gap-2 text-sm font-semibold text-[#4543A8] group-hover:text-[#28265B] disabled:opacity-50">
              Color with intention
              {!completed && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-4 w-4 text-[#777C8E]"
                >
                  <rect x="5" y="10" width="14" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                </svg>
              )}
            </span>
            {!completed && (
              <span className="mt-1 block text-xs text-[#777C8E]">
                Complete this lesson to unlock
              </span>
            )}
          </button>
        </footer>
      </div>
    </main>
  );
}
