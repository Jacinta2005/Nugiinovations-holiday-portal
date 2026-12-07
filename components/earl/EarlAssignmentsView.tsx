
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";

type AssignmentStatus = "To do" | "In review" | "Graded";
type AssignmentTab = "All assignments" | AssignmentStatus;

type AssignmentItem = {
  id: string;
  title: string;
  module: string;
  description: string;
  dueDate: string;
  status: AssignmentStatus;
  submittedFile?: string;
  submittedDate?: string;
  grade?: string;
};

const sampleAssignments: AssignmentItem[] = [
  {
    id: "assignment-1",
    title: "Design thinking in everyday life",
    module: "Module 01 · Think like a designer",
    description:
      "Identify a problem around you and use the design thinking process to develop a possible solution.",
    dueDate: "22 Nov 2026",
    status: "To do",
  },
  {
    id: "assignment-2",
    title: "Understanding your users",
    module: "Module 02 · Understand the problem",
    description:
      "Create a simple user persona and explain the needs, goals, and challenges of your chosen user.",
    dueDate: "25 Nov 2026",
    status: "To do",
  },
  {
    id: "assignment-3",
    title: "Your first creative solution",
    module: "Module 01 · Think like a designer",
    description:
      "Present your proposed solution and explain how it addresses the problem you identified.",
    dueDate: "Submitted 17 Nov 2026",
    status: "In review",
    submittedFile: "creative-solution.pdf",
    submittedDate: "Submitted 17 Nov 2026",
  },
  {
    id: "assignment-4",
    title: "Observation and discovery",
    module: "Module 02 · Understand the problem",
    description:
      "Use observation to understand a real-world challenge and document your findings.",
    dueDate: "Completed 14 Nov 2026",
    status: "Graded",
    submittedFile: "observation-notes.pdf",
    submittedDate: "Submitted 13 Nov 2026",
    grade: "92%",
  },
  {
    id: "assignment-5",
    title: "Creative problem solving",
    module: "Module 03 · Explore possibilities",
    description:
      "Explore different approaches to solving a challenge and explain why you selected your final idea.",
    dueDate: "Completed 10 Nov 2026",
    status: "Graded",
    submittedFile: "problem-solving.pdf",
    submittedDate: "Submitted 9 Nov 2026",
    grade: "88%",
  },
];

const tabs: AssignmentTab[] = [
  "All assignments",
  "To do",
  "In review",
  "Graded",
];

function StatusBadge({ status }: { status: AssignmentStatus }) {
  const styles: Record<AssignmentStatus, string> = {
    "To do": "bg-[#fff4df] text-[#a66b16]",
    "In review": "bg-[#eeedff] text-[#514da5]",
    Graded: "bg-[#e8f6ed] text-[#287747]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      {status === "To do" && <Clock3 size={13} />}
      {status === "In review" && <Clock3 size={13} />}
      {status === "Graded" && <CheckCircle2 size={13} />}
      {status}
    </span>
  );
}

function SummaryCard({
  title,
  count,
  description,
  icon: Icon,
  iconClass,
  iconBg,
}: {
  title: string;
  count: number;
  description: string;
  icon: typeof FileText;
  iconClass: string;
  iconBg: string;
}) {
  return (
    <div className="rounded-2xl border border-[#e9eaf0] bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#77798b]">{title}</p>
          <p className="mt-3 text-3xl font-bold text-[#25263d]">{count}</p>
          <p className="mt-2 text-xs text-[#858797]">{description}</p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg} ${iconClass}`}
        >
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export function EarlAssignmentsView() {
  const [activeTab, setActiveTab] =
    useState<AssignmentTab>("All assignments");
  const [selectedModule, setSelectedModule] = useState("All modules");
  const [dueFilter, setDueFilter] = useState("All dates");
  const [search, setSearch] = useState("");

  const modules = useMemo(
    () => [
      "All modules",
      ...Array.from(new Set(sampleAssignments.map((item) => item.module))),
    ],
    []
  );

  const todoCount = sampleAssignments.filter(
    (item) => item.status === "To do"
  ).length;

  const reviewCount = sampleAssignments.filter(
    (item) => item.status === "In review"
  ).length;

  const gradedCount = sampleAssignments.filter(
    (item) => item.status === "Graded"
  ).length;

  const filteredAssignments = useMemo(() => {
    return sampleAssignments.filter((item) => {
      const matchesTab =
        activeTab === "All assignments" || item.status === activeTab;

      const matchesModule =
        selectedModule === "All modules" || item.module === selectedModule;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.module.toLowerCase().includes(search.toLowerCase());

      const matchesDue =
        dueFilter === "All dates" ||
        (dueFilter === "Upcoming" && item.status === "To do") ||
        (dueFilter === "Submitted" && item.status !== "To do");

      return matchesTab && matchesModule && matchesSearch && matchesDue;
    });
  }, [activeTab, selectedModule, dueFilter, search]);

  return (
    <main className="w-full space-y-8 pb-10">
      {/* Heading */}
      <section>
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#eeedff] px-3 py-1.5 text-xs font-semibold text-[#514da5]">
          <Sparkles size={13} />
          Your learning journey
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[#25263d]">
          Turn learning into doing.
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#77798b]">
          Every assignment is an opportunity to practise what you learn,
          explore your ideas, and build something meaningful.
        </p>
      </section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard
          title="To work on"
          count={todoCount}
          description="Assignments waiting for you"
          icon={FileText}
          iconBg="bg-[#fff4df]"
          iconClass="text-[#b47a26]"
        />

        <SummaryCard
          title="Awaiting feedback"
          count={reviewCount}
          description="Submitted and being reviewed"
          icon={Clock3}
          iconBg="bg-[#eeedff]"
          iconClass="text-[#514da5]"
        />

        <SummaryCard
          title="Graded projects"
          count={gradedCount}
          description="Assignments completed and graded"
          icon={CheckCircle2}
          iconBg="bg-[#e8f6ed]"
          iconClass="text-[#287747]"
        />
      </section>

      {/* Assignment list */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold text-[#25263d]">
              Your assignments
            </h2>
            <p className="mt-1 text-sm text-[#858797]">
              Keep track of your tasks, submissions, and feedback.
            </p>
          </div>

          <div className="relative w-full sm:max-w-[260px]">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999baa]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search assignments..."
              className="h-11 w-full rounded-xl border border-[#e7e8ef] bg-white pl-9 pr-3 text-sm outline-none focus:border-[#7774c5]"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[#e9eaf0] bg-white p-4 sm:flex-row">
          <select
            value={selectedModule}
            onChange={(event) => setSelectedModule(event.target.value)}
            className="h-11 flex-1 rounded-xl border border-[#e7e8ef] bg-[#fafafd] px-3 text-sm text-[#55576a] outline-none focus:border-[#7774c5]"
          >
            {modules.map((module) => (
              <option key={module} value={module}>
                {module}
              </option>
            ))}
          </select>

          <select
            value={dueFilter}
            onChange={(event) => setDueFilter(event.target.value)}
            className="h-11 flex-1 rounded-xl border border-[#e7e8ef] bg-[#fafafd] px-3 text-sm text-[#55576a] outline-none focus:border-[#7774c5]"
          >
            <option>All dates</option>
            <option>Upcoming</option>
            <option>Submitted</option>
          </select>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 overflow-x-auto border-b border-[#e9e9ef]">
          {tabs.map((tab) => {
            const count =
              tab === "All assignments"
                ? sampleAssignments.length
                : sampleAssignments.filter((item) => item.status === tab)
                    .length;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative flex shrink-0 items-center gap-2 pb-3 text-sm font-semibold ${
                  activeTab === tab
                    ? "text-[#4543a8]"
                    : "text-[#858797] hover:text-[#4543a8]"
                }`}
              >
                {tab}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] ${
                    activeTab === tab
                      ? "bg-[#eeedff] text-[#514da5]"
                      : "bg-[#f1f1f5] text-[#858797]"
                  }`}
                >
                  {count}
                </span>

                {activeTab === tab && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#4543a8]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Assignment cards */}
        <div className="space-y-3">
          {filteredAssignments.length > 0 ? (
            filteredAssignments.map((assignment) => (
              <article
                key={assignment.id}
                className="rounded-2xl border border-[#e9eaf0] bg-white p-5 transition hover:border-[#d4d2ed] sm:p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div className="flex min-w-0 gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f1f0ff] text-[#514da5]">
                      <FileText size={20} />
                    </div>

                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <StatusBadge status={assignment.status} />
                        <span className="text-xs text-[#9293a1]">
                          {assignment.module}
                        </span>
                      </div>

                      <h3 className="font-bold text-[#292a40]">
                        {assignment.title}
                      </h3>

                      <p className="mt-1.5 max-w-2xl text-sm leading-6 text-[#858797]">
                        {assignment.description}
                      </p>

                      {assignment.submittedFile && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#858797]">
                          <FileText size={14} />
                          <span>{assignment.submittedFile}</span>
                          <span>·</span>
                          <span>{assignment.submittedDate}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-[#f0f0f4] pt-4 sm:flex-row sm:items-center sm:justify-between lg:min-w-[190px] lg:flex-col lg:items-end lg:border-0 lg:pt-0">
                    <div className="lg:text-right">
                      <p className="text-xs text-[#999baa]">
                        {assignment.status === "To do"
                          ? "Due date"
                          : assignment.status === "In review"
                            ? "Submission status"
                            : "Final grade"}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-[#45465c]">
                        {assignment.status === "Graded"
                          ? assignment.grade
                          : assignment.dueDate}
                      </p>
                    </div>

                    <Link
                        href={`/student/assignments/${assignment.id}`}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#4543a8] px-4 text-sm font-semibold text-white transition hover:bg-[#37358d]"
                      >
                        View assignment
                        <ArrowRight size={15} />
                  </Link>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-[#dedee9] bg-white px-5 py-14 text-center">
              <Search size={24} className="mx-auto text-[#999baa]" />
              <h3 className="mt-3 font-semibold text-[#292a40]">
                No assignments found
              </h3>
              <p className="mt-1 text-sm text-[#858797]">
                Try changing your search or filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("All assignments");
                  setSelectedModule("All modules");
                  setDueFilter("All dates");
                  setSearch("");
                }}
                className="mt-4 text-sm font-semibold text-[#514da5] hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Encouragement */}
      <section className="flex items-start gap-3 rounded-2xl bg-[#f6f1e7] p-5 sm:p-6">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#b47a26]">
          <Sparkles size={19} />
        </div>
        <div>
          <h3 className="font-bold text-[#4c4438]">
            Small steps lead to big things.
          </h3>
          <p className="mt-1 text-sm leading-6 text-[#82796c]">
            Stay curious, give every task your best, and keep building
            something you are proud of.
          </p>
        </div>
      </section>
    </main>
  );
}
