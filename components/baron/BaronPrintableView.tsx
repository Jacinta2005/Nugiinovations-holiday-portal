"use client";

import { useEffect } from "react";
import Link from "next/link";
import { baronPrintables } from "@/lib/portal/baron-content";
import { BaronPageHeader, BaronPrimaryButton } from "@/components/baron/BaronControls";
import { Pixel } from "@/components/baron/Pixel";
import { NugiBaronLogo } from "@/components/baron/NugiBaronLogo";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";

const sheets: Record<
  string,
  { title: string; instruction: string; art: "computer" | "mouse" }
> = {
  "colour-computer": {
    title: "Draw a computer",
    instruction: "Draw or colour Pixel’s computer. Use bright crayons or pencils.",
    art: "computer",
  },
  "trace-mouse": {
    title: "Computer picture words",
    instruction: "Say each picture word together, then trace the path from mouse to screen.",
    art: "mouse",
  },
};

export const BaronPrintableView = ({ id }: { id: string }) => {
  const meta = baronPrintables.find((p) => p.id === id);
  const sheet = sheets[id] || {
    title: meta?.title || "Printable",
    instruction: "Print this page and complete the activity together.",
    art: "computer" as const,
  };

  useEffect(() => {
    unlockBaronAudio();
  }, []);

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="print:hidden">
        <BaronPageHeader
          title={sheet.title}
          backHref="/student/parent"
          speakText={`${sheet.title}. ${sheet.instruction}`}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-3xl flex-1">
        <div className="rounded-[28px] border-[3px] border-[var(--baron-midnight)] bg-white p-6 shadow-[0_5px_0_0_var(--baron-shadow)] print:border-black print:shadow-none">
          <div className="mb-4 flex items-center justify-between gap-3">
            <NugiBaronLogo compact />
            <p className="baron-display text-xl font-semibold print:text-black">{sheet.title}</p>
          </div>
          <p className="mb-6 font-extrabold text-[#788295] print:text-black">{sheet.instruction}</p>

          <div className="flex min-h-[320px] flex-col items-center justify-center gap-6 rounded-[24px] border-2 border-dashed border-[var(--baron-midnight)] bg-[var(--baron-paper)] p-8 print:border-black">
            {sheet.art === "computer" ? (
              <img src="/baron/devices/computer.svg" alt="" className="size-40 object-contain" />
            ) : (
              <div className="flex w-full max-w-md flex-col items-center gap-4">
                <img src="/baron/devices/mouse.svg" alt="" className="size-24 object-contain" />
                <svg viewBox="0 0 320 40" className="w-full" aria-hidden>
                  <path
                    d="M8 20 C 60 0, 120 40, 160 20 S 260 0, 312 20"
                    fill="none"
                    stroke="#263451"
                    strokeWidth="3"
                    strokeDasharray="6 8"
                  />
                </svg>
                <img src="/baron/devices/computer.svg" alt="" className="size-24 object-contain" />
              </div>
            )}
            <Pixel size="sm" />
          </div>

          <p className="mt-6 text-center text-sm font-bold text-[#788295] print:text-black">
            Baron · Pixel Play printable · for home practice
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center gap-3 print:hidden">
        <BaronPrimaryButton
          onClick={() => {
            unlockBaronAudio();
            playBaronSfx("pages");
            window.print();
          }}
        >
          Print sheet
        </BaronPrimaryButton>
        <Link href="/student/parent" className="baron-btn-secondary">
          Back to parent corner
        </Link>
      </div>
    </div>
  );
};
