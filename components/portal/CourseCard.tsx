import type { JSX } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Course, CourseId } from "@/lib/portal/content";

const themes: Record<
  CourseId,
  {
    wash: string;
    blob: string;
    badge: string;
    chip: string;
    arrow: string;
    kicker: string;
    title: string;
    subtitle: string;
  }
> = {
  word: {
    wash: "bg-[#e7eefb]",
    blob: "bg-[#d5e3f8]",
    badge: "bg-[#3b6fe0]",
    chip: "bg-[#f6e7c8] text-[#a8843d]",
    arrow: "bg-[#e7eefb] text-[#3b6fe0]",
    kicker: "Microsoft",
    title: "Word wizard",
    subtitle: "Create with words",
  },
  excel: {
    wash: "bg-[#e5f4ea]",
    blob: "bg-[#d3eadc]",
    badge: "bg-[#1f7a4d]",
    chip: "bg-[#f6e7c8] text-[#a8843d]",
    arrow: "bg-[#e5f4ea] text-[#1f7a4d]",
    kicker: "Microsoft",
    title: "Excel explorer",
    subtitle: "Play with numbers",
  },
  powerpoint: {
    wash: "bg-[#fff1e4]",
    blob: "bg-[#ffe0c4]",
    badge: "bg-[#e07a2f]",
    chip: "bg-[#f6e7c8] text-[#a8843d]",
    arrow: "bg-[#fff1e4] text-[#e07a2f]",
    kicker: "Microsoft",
    title: "Slide studio",
    subtitle: "Present your ideas",
  },
  python: {
    wash: "bg-[#efeafb]",
    blob: "bg-[#ddd4f6]",
    badge: "bg-[#3d348b]",
    chip: "bg-[#f6e7c8] text-[#a8843d]",
    arrow: "bg-[#efeafb] text-[#3d348b]",
    kicker: "Python",
    title: "Code quest",
    subtitle: "Build and play",
  },
};

const WordArt = () => (
  <>
    <div className="absolute -top-10 right-6 size-40 rounded-full bg-[#d5e3f8]" />
    <span className="absolute top-12 left-8 size-2.5 rounded-full bg-[#8eace6]" />
    <div className="absolute top-7 right-14 h-28 w-36 rotate-6 rounded-2xl bg-white shadow-[0_8px_20px_rgba(36,87,197,0.08)]">
      <div className="mt-9 ml-5 space-y-2.5">
        <div className="h-1.5 w-16 rounded-full bg-[#d7deea]" />
        <div className="h-1.5 w-20 rounded-full bg-[#d7deea]" />
        <div className="h-1.5 w-12 rounded-full bg-[#d7deea]" />
      </div>
    </div>
    <div className="absolute top-8 left-12 grid size-[68px] place-items-center rounded-[18px] bg-[#3b6fe0] font-display text-4xl font-semibold text-white shadow-[0_10px_20px_rgba(59,111,224,0.28)]">
      W
    </div>
    <span className="absolute right-8 bottom-4 rounded-full bg-[#f6e7c8] px-3 py-1 text-xs font-semibold text-[#a8843d]">Ctrl + C</span>
  </>
);

const ExcelArt = () => (
  <>
    <div className="absolute -top-12 right-2 size-40 rounded-full bg-[#d3eadc]" />
    <div className="absolute top-6 right-10 h-[118px] w-[150px] rounded-2xl bg-white shadow-[0_8px_20px_rgba(31,122,77,0.08)]">
      <div className="absolute inset-x-4 top-4 grid grid-cols-3 gap-2">
        <div className="h-8 rounded-md border border-[#e4eee8]" />
        <div className="h-8 rounded-md border border-[#e4eee8]" />
        <div className="h-8 rounded-md border border-[#e4eee8]" />
      </div>
      <div className="absolute inset-x-5 bottom-4 flex items-end gap-2">
        <div className="h-6 w-3 rounded-sm bg-[#8fbfa4]" />
        <div className="h-10 w-3 rounded-sm bg-[#3e9a68]" />
        <div className="h-7 w-3 rounded-sm bg-[#1f7a4d]" />
      </div>
    </div>
    <div className="absolute top-8 left-10 grid size-[68px] place-items-center rounded-[18px] bg-[#1f7a4d] font-display text-4xl font-semibold text-white shadow-[0_10px_20px_rgba(31,122,77,0.28)]">
      X
    </div>
    <span className="absolute right-7 bottom-5 grid size-10 place-items-center rounded-xl bg-[#f6e7c8] text-xl font-semibold text-[#a8843d]">+</span>
  </>
);

const PowerPointArt = () => (
  <>
    <div className="absolute -top-10 right-4 size-40 rounded-full bg-[#ffe0c4]" />
    <div className="absolute top-8 right-12 h-28 w-36 rotate-3 rounded-2xl bg-white shadow-[0_8px_20px_rgba(224,122,47,0.1)]">
      <div className="mt-5 ml-4 h-8 w-16 rounded-lg bg-[#ffe8d2]" />
      <div className="mt-3 ml-4 space-y-2">
        <div className="h-1.5 w-20 rounded-full bg-[#eadfd4]" />
        <div className="h-1.5 w-14 rounded-full bg-[#eadfd4]" />
      </div>
    </div>
    <div className="absolute top-8 left-10 grid size-[68px] place-items-center rounded-[18px] bg-[#e07a2f] font-display text-4xl font-semibold text-white shadow-[0_10px_20px_rgba(224,122,47,0.28)]">
      P
    </div>
    <span className="absolute right-7 bottom-5 rounded-full bg-[#f6e7c8] px-3 py-1 text-xs font-semibold text-[#a8843d]">Slide 1</span>
  </>
);

const PythonArt = () => (
  <>
    <div className="absolute -top-12 right-0 size-40 rounded-full bg-[#ddd4f6]" />
    <div className="absolute top-7 right-10 h-28 w-40 rounded-2xl bg-white shadow-[0_8px_20px_rgba(61,52,139,0.1)]">
      <div className="mt-4 ml-4 flex gap-1.5">
        <span className="size-2 rounded-full bg-[#f0b4b4]" />
        <span className="size-2 rounded-full bg-[#f6e7c8]" />
        <span className="size-2 rounded-full bg-[#b7e0c8]" />
      </div>
      <div className="mt-4 ml-4 space-y-2">
        <div className="h-1.5 w-24 rounded-full bg-[#d9d3ea]" />
        <div className="h-1.5 w-16 rounded-full bg-[#c5bce0]" />
        <div className="h-1.5 w-20 rounded-full bg-[#d9d3ea]" />
      </div>
    </div>
    <div className="absolute top-8 left-10 grid size-[68px] place-items-center rounded-[18px] bg-[#3d348b] font-display text-2xl font-semibold text-white shadow-[0_10px_20px_rgba(61,52,139,0.28)]">
      {"</>"}
    </div>
    <span className="absolute right-7 bottom-5 rounded-full bg-[#f6e7c8] px-3 py-1 text-xs font-semibold text-[#a8843d]">print()</span>
  </>
);

const art: Record<CourseId, () => JSX.Element> = {
  word: WordArt,
  excel: ExcelArt,
  powerpoint: PowerPointArt,
  python: PythonArt,
};

export const CourseCard = ({ course, href }: { course: Course; href: string }) => {
  const theme = themes[course.id];
  const Art = art[course.id];

  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-[28px] bg-white shadow-[0_16px_40px_rgba(42,33,80,0.08)]"
    >
      <div className={`relative h-44 overflow-hidden ${theme.wash}`}>
        <div className={`absolute -bottom-16 -left-10 size-40 rounded-full ${theme.blob}`} />
        <Art />
      </div>
      <div className="flex items-end justify-between gap-4 px-6 pt-5 pb-6">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9aa3b5] uppercase">{theme.kicker}</p>
          <h3 className="mt-1 font-display text-[26px] leading-tight font-semibold text-[#2c2448]">{theme.title}</h3>
          <p className="mt-1 text-sm text-[#8b93a7]">{theme.subtitle}</p>
        </div>
        <span className={`grid size-11 shrink-0 place-items-center rounded-full transition group-hover:translate-x-0.5 ${theme.arrow}`}>
          <ArrowRight className="size-4" />
        </span>
      </div>
    </Link>
  );
};
