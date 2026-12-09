
"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  GraduationCap,
  MessageCircle,
  Play,
  Sparkles,
  Target,
  Users,
  Zap,
} from "lucide-react";

const weekDays = [
  { day: "Mon", date: "16", completed: true },
  { day: "Tue", date: "17", completed: true },
  { day: "Wed", date: "18", completed: true },
  { day: "Thu", date: "19", completed: false, today: true },
  { day: "Fri", date: "20", completed: false },
  { day: "Sat", date: "21", completed: false },
  { day: "Sun", date: "22", completed: false },
];

const assignments = [
  {
    title: "Design your first wireframe",
    course: "Digital product design",
    due: "Due tomorrow",
    type: "Practical",
  },
  {
    title: "Visual design principles",
    course: "Digital product design",
    due: "Due in 3 days",
    type: "Quiz",
  },
];

function SectionHeading({
  title,
  action,
  href,
}: {
  title: string;
  action?: string;
  href?: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-[15px] font-semibold tracking-tight text-[#22243c]">
        {title}
      </h2>

      {action && href && (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#4543a8] transition hover:text-[#302e83]"
        >
          {action}
          <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}

function ProgressBar({
  value,
  color = "bg-[#4543a8]",
}: {
  value: number;
  color?: string;
}) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-[#eeeff4]">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function SummaryCard({
  title,
  value,
  description,
  icon: Icon,
  iconStyle,
  children,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconStyle: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#ededf2] bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-[#858697]">
          {title}
        </span>

        <span
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconStyle}`}
        >
          <Icon size={16} />
        </span>
      </div>

      <div className="mt-4 flex items-end gap-2">
        <span className="text-[27px] font-semibold tracking-tight text-[#22243c]">
          {value}
        </span>

        <span className="mb-1 text-[10px] text-[#858697]">
          {description}
        </span>
      </div>

      {children}
    </div>
  );
}

export default function EarlDashboardPage() {
  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 py-6 text-[#22243c] sm:px-5 md:px-8 md:py-9">
      {/* Welcome section */}
      <section className="mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[1.6px] text-[#77798b]">
            Thursday, November 19, 2026
            <Sparkles size={12} className="text-[#a18de5]" />
          </p>

          <h1 className="text-[25px] font-semibold leading-tight tracking-[-1px] text-[#22243c] sm:text-[27px] md:text-[32px]">
            Keep your curiosity moving, Alex.
          </h1>

          <p className="mt-2 text-[12px] leading-6 text-[#858697]">
            A little progress today. A new possibility tomorrow.
          </p>
        </div>

        <Link
          href="/student/learning"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#4543a8] px-4 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#36348f] sm:self-auto"
        >
          Explore learning
          <ArrowRight size={14} />
        </Link>
      </section>

      {/* Summary cards */}
      <section className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Learning progress"
          value="50%"
          description="of your journey"
          icon={BookOpen}
          iconStyle="bg-[#f0efff] text-[#4543a8]"
        >
          <div className="mt-3">
            <ProgressBar value={50} />
          </div>

          <p className="mt-2 text-[10px] text-[#9294a4]">
            12 of 24 lessons completed
          </p>
        </SummaryCard>

        <SummaryCard
          title="Learning streak"
          value="4 days"
          description="in a row"
          icon={Flame}
          iconStyle="bg-[#fff4e9] text-[#e89b4d]"
        >
          <p className="mt-3 text-[10px] leading-5 text-[#9294a4]">
            You're building a great habit. Keep it going!
          </p>
        </SummaryCard>

        <SummaryCard
          title="Completed lessons"
          value="12"
          description="lessons finished"
          icon={CheckCircle2}
          iconStyle="bg-[#eaf7f1] text-[#319a72]"
        >
          <p className="mt-3 text-[10px] leading-5 text-[#9294a4]">
            Every lesson brings you closer to your goal.
          </p>
        </SummaryCard>

        <SummaryCard
          title="Upcoming assignments"
          value="2"
          description="need your attention"
          icon={CalendarDays}
          iconStyle="bg-[#fff4e9] text-[#d99142]"
        >
          <Link
            href="/student/assignments"
            className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-[#4543a8]"
          >
            View assignments
            <ArrowRight size={12} />
          </Link>
        </SummaryCard>
      </section>

      {/* Learning workspace and weekly goal */}
      <section className="mb-7 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        {/* Learning workspace */}
        <div className="rounded-2xl border border-[#ededf2] bg-white p-5 md:p-6">
          <SectionHeading
            title="Your learning workspace"
            action="View curriculum"
            href="/student/learning"
          />

          {/* Current course */}
          <div className="mt-5 overflow-hidden rounded-2xl bg-[#f6f1e7] p-5 md:p-6">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="max-w-[390px]">
                <span className="rounded-full bg-white/80 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[1px] text-[#82775f]">
                  Your current course
                </span>

                <h3 className="mt-4 text-[21px] font-semibold leading-tight tracking-tight text-[#38352e]">
                  Digital product design
                </h3>

                <p className="mt-2 text-[11px] leading-5 text-[#827d72]">
                  Learn to create thoughtful digital experiences, solve
                  real problems and bring your ideas to life.
                </p>
              </div>

              <div className="flex h-[105px] w-[105px] shrink-0 flex-col items-center justify-center self-start rounded-full border-[7px] border-white/70 bg-[#e9dfca] sm:self-center">
                <span className="text-[23px] font-semibold text-[#4543a8]">
                  50%
                </span>

                <span className="text-[9px] text-[#827d72]">
                  completed
                </span>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex justify-between text-[10px] font-medium text-[#827d72]">
                <span>Course progress</span>
                <span>12 / 24 lessons</span>
              </div>

              <ProgressBar value={50} />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#ded5c4] pt-4">
              <div className="flex items-center gap-2 text-[10px] text-[#827d72]">
                <Clock3 size={14} />
                Keep up your momentum
              </div>

              <Link
                href="/student/learning"
                className="inline-flex items-center gap-2 rounded-xl bg-[#4543a8] px-4 py-2.5 text-[10px] font-semibold text-white transition hover:bg-[#36348f]"
              >
                Continue learning
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Current lesson */}
          <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[#ededf2] p-4 sm:flex-row sm:items-center">
            <div className="flex h-[76px] w-full shrink-0 items-center justify-center rounded-xl bg-[#eeedff] text-[#4543a8] sm:w-[90px]">
              <Play size={24} fill="currentColor" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold uppercase tracking-[1px] text-[#9294a4]">
                Pick up where you left off
              </p>

              <h3 className="mt-1.5 text-[13px] font-semibold text-[#303149]">
                Creating visual hierarchy
              </h3>

              <p className="mt-1 text-[10px] text-[#9294a4]">
                Module 03 · Lesson 03 · 18 minutes
              </p>
            </div>

            <Link
              href="/student/learning"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#e7e6f2] px-3 text-[10px] font-semibold text-[#4543a8] transition hover:bg-[#f5f4ff]"
            >
              Resume
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        {/* Weekly goal */}
        <div className="rounded-2xl border border-[#ededf2] bg-white p-5 md:p-6">
          <SectionHeading title="Your weekly goal" />

          <div className="mt-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[26px] font-semibold tracking-tight text-[#22243c]">
                3 of 5
              </p>

              <p className="mt-1 text-[10px] text-[#9294a4]">
                Learning days completed
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f0efff] text-[#4543a8]">
              <Target size={22} />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-2">
            {weekDays.map((day) => (
              <div key={day.day} className="text-center">
                <p className="mb-2 text-[9px] text-[#9294a4]">
                  {day.day}
                </p>

                <div
                  className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-semibold ${
                    day.completed
                      ? "bg-[#4543a8] text-white"
                      : day.today
                      ? "border border-[#4543a8] bg-[#f0efff] text-[#4543a8]"
                      : "bg-[#f5f5f8] text-[#9294a4]"
                  }`}
                >
                  {day.completed ? (
                    <CheckCircle2 size={15} />
                  ) : (
                    day.date
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl bg-[#f7f6ff] p-4">
            <div className="flex items-center gap-2">
              <Zap size={15} className="text-[#8b78d6]" />

              <p className="text-[11px] font-semibold text-[#4543a8]">
                You're doing great!
              </p>
            </div>

            <p className="mt-2 text-[10px] leading-5 text-[#858697]">
              Just 2 more learning days to reach your weekly goal. Keep
              showing up for yourself.
            </p>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex justify-between text-[10px]">
              <span className="text-[#858697]">Weekly target</span>
              <span className="font-semibold text-[#4543a8]">60%</span>
            </div>

            <ProgressBar value={60} />
          </div>
        </div>
      </section>

      {/* Upcoming assignments and mentor support */}
      <section className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        {/* Upcoming assignments */}
        <div className="rounded-2xl border border-[#ededf2] bg-white p-5 md:p-6">
          <SectionHeading
            title="Coming up next"
            action="All assignments"
            href="/student/assignments"
          />

          <div className="mt-4 divide-y divide-[#f0f0f3]">
            {assignments.map((assignment, index) => (
              <div
                key={assignment.title}
                className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    index === 0
                      ? "bg-[#f0efff] text-[#4543a8]"
                      : "bg-[#fff4e9] text-[#d99142]"
                  }`}
                >
                  {index === 0 ? (
                    <BookOpen size={17} />
                  ) : (
                    <GraduationCap size={17} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[11px] font-semibold text-[#303149]">
                    {assignment.title}
                  </h3>

                  <p className="mt-1 text-[10px] text-[#9294a4]">
                    {assignment.course} · {assignment.type}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${
                      index === 0
                        ? "bg-[#fff1ed] text-[#c8755d]"
                        : "bg-[#f5f3ff] text-[#7770b7]"
                    }`}
                  >
                    {assignment.due}
                  </span>

                  <Link
                    href="/student/assignments"
                    className="text-[10px] font-semibold text-[#4543a8] hover:underline"
                  >
                    View task
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mentor support */}
        <div className="relative overflow-hidden rounded-2xl bg-[#4543a8] p-6 text-white">
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/10" />
          <div className="absolute -bottom-16 right-16 h-36 w-36 rounded-full border border-white/10" />

          <div className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <Users size={19} />
            </div>

            <p className="mt-5 text-[9px] font-bold uppercase tracking-[1.5px] text-[#d8d6ff]">
              Your support system
            </p>

            <h2 className="mt-2 max-w-[250px] text-[21px] font-semibold leading-tight">
              Great things happen when you ask questions.
            </h2>

            <p className="mt-3 max-w-[290px] text-[11px] leading-6 text-[#deddf8]">
              Your mentor is here to help you work through challenges,
              share ideas and make the most of your learning experience.
            </p>

            <Link
              href="/student"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-[10px] font-bold text-[#4543a8] transition hover:bg-[#f0efff]"
            >
              <MessageCircle size={14} />
              Connect with your mentor
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Dashboard footer */}
      <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-[#e9e9ef] py-5 text-[10px] text-[#a0a1ae] sm:flex-row sm:items-center">
        <p>Keep learning. Keep growing. Keep building.</p>

        <div className="flex items-center gap-4">
          <Link href="/student" className="hover:text-[#4543a8]">
            Help
          </Link>

          <Link href="/student" className="hover:text-[#4543a8]">
            Contact support
          </Link>

          <span>&copy; Nugi Innovations</span>
        </div>
      </footer>
    </main>
  );
}
