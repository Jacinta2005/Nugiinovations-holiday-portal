"use client";

import { cn } from "@/lib/utils";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";

type FunComputerProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
};

const sizes = {
  sm: "size-16 md:size-20",
  md: "size-24 md:size-28",
  lg: "size-32 md:size-40",
};

/** Playful animated computer face used across Baron screens. */
export const FunComputer = ({ className, size = "md", interactive = true }: FunComputerProps) => {
  const body = (
    <span className={cn("relative block", sizes[size])}>
      <svg viewBox="0 0 96 96" className="h-full w-full drop-shadow-sm" aria-hidden>
        <rect x="9.18" y="9.18" width="77.64" height="56.52" rx="18.5" fill="#B6C5FF" strokeWidth="3" stroke="#263451" />
        <rect
          className="baron-computer-screen"
          x="16.36"
          y="16.36"
          width="63.28"
          height="40.24"
          rx="11"
          fill="#BCEBD5"
          strokeWidth="2"
          stroke="#263451"
        />
        <ellipse className="baron-computer-eye" cx="36.64" cy="34.8" rx="4" ry="6" fill="#263451" />
        <ellipse className="baron-computer-eye baron-computer-eye-right" cx="59.68" cy="34.8" rx="4" ry="6" fill="#263451" />
        <path
          className="baron-computer-smile"
          d="M38.4 41.28C44.8 51.52 51.2 51.52 57.6 41.28"
          strokeWidth="3"
          stroke="#263451"
          fill="none"
          strokeLinecap="round"
        />
        <rect x="42.24" y="67.2" width="11.52" height="11.52" fill="#263451" />
        <rect x="26.88" y="77.76" width="42.24" height="6.72" rx="3.36" fill="#263451" />
      </svg>
      <span className="baron-computer-sparkle pointer-events-none absolute -right-1 -top-1 text-[var(--baron-sunshine)]">✦</span>
      <span className="baron-computer-sparkle newclassname baron-computer-sparkle-delay pointer-events-none absolute -left-1 top-2 text-[var(--baron-blueberry)]">✦</span>
    </span>
  );

  const classes = cn(
    "baron-computer relative inline-flex items-center justify-center border-0 bg-transparent p-0",
    !interactive && "pointer-events-none",
    className,
  );

  // Use a non-button when decorative so it can sit inside choice buttons safely
  if (!interactive) {
    return (
      <span className={classes} aria-hidden>
        {body}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-label="Friendly computer"
      className={classes}
      onClick={() => {
        unlockBaronAudio();
        playBaronSfx("pop");
      }}
    >
      {body}
    </button>
  );
};
