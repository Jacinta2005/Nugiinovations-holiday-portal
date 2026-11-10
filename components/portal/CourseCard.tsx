import Link from "next/link";
import type { Course } from "@/lib/portal/content";
import { ProgressBar } from "@/components/ui/ProgressBar";

export const CourseMark = ({ course }: { course: Course }) => (
  <span className={`grid size-11 shrink-0 place-items-center rounded-2xl font-display text-sm font-semibold ${course.chip}`}>
    {course.letter}
  </span>
);

export const CourseCard = ({
  course,
  done,
  href,
  action,
}: {
  course: Course;
  done: number;
  href: string;
  action: string;
}) => {
  const total = course.end - course.start + 1;
  const percent = Math.round((done / total) * 100);
  return (
    <article className="rounded-card border border-line bg-white p-5 shadow-card">
      <div className="flex items-start gap-3">
        <CourseMark course={course} />
        <div>
          <h3 className="font-display text-lg font-semibold text-ink">{course.name}</h3>
          <p className="text-xs text-muted">{course.days}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">{course.blurb}</p>
      <div className="mt-4">
        <ProgressBar value={percent} label={`${course.name} progress`} />
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 text-sm">
        <span className="text-muted">
          {done}/{total} lessons complete
        </span>
        <Link href={href} className="font-semibold text-primary">
          {action}
        </Link>
      </div>
    </article>
  );
};
