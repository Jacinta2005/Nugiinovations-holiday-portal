"use client";

import { cn } from "@/lib/utils";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";

export type PixelPose = "reach" | "wiggle" | "rest" | "breathe";

type PixelProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
  /** Stretch-with-Pixel break poses */
  pose?: PixelPose;
  onActivate?: () => void;
  /** When false, skip the sparkle SFX on tap (use for guided stretches). */
  sound?: boolean;
};

const sizes = {
  sm: "w-[176px] h-[166px]",
  md: "w-[264px] h-[250px]",
  lg: "w-[308px] h-[292px]",
};

/** Inline face so eyes can close/open for Rest your eyes. */
const PixelHead = () => (
  <svg
    className="baron-pixel-head absolute left-[29%] top-[19%] h-[38%] w-[42%]"
    viewBox="0 0 136 112"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M29.4 2.8H102.2C121.8 2.8 132.067 12.1333 133 30.8V81.2C133 98.9333 123.667 108.267 105 109.2H30.8C12.1333 109.2 2.8 100.333 2.8 82.6V30.8C2.8 12.1333 11.6667 2.8 29.4 2.8Z"
      fill="#B6B9F0"
      stroke="#273451"
      strokeWidth="5.6"
      strokeLinejoin="round"
    />
    <path
      d="M109.2 7C123.2 9.8 130.2 18.2 130.2 32.2V79.8C130.2 97.5333 121.8 106.4 105 106.4H30.8C20.5333 106.4 13.5333 102.667 9.8 95.2H98C110.133 95.2 116.2 88.6667 116.2 75.6V28C116.2 18.6667 113.867 11.6667 109.2 7Z"
      fill="#969DDC"
    />
    <path d="M14 28C14.9333 18.6667 20.5333 14 30.8 14H89.6" stroke="#D7D6F8" strokeWidth="5.6" strokeLinecap="round" />
    <path
      d="M96.6 28H36.4C26.3484 28 18.2 36.1484 18.2 46.2V70C18.2 80.0516 26.3484 88.2 36.4 88.2H96.6C106.652 88.2 114.8 80.0516 114.8 70V46.2C114.8 36.1484 106.652 28 96.6 28Z"
      fill="#273451"
      stroke="#273451"
      strokeWidth="4.2"
    />
    <ellipse className="baron-pixel-eye baron-pixel-eye-left" cx="43.4" cy="53.2" rx="7.7" ry="9.8" fill="#A0E8CC" />
    <ellipse className="baron-pixel-eye baron-pixel-eye-right" cx="86.8" cy="53.2" rx="7.7" ry="9.8" fill="#A0E8CC" />
    <path className="baron-pixel-lid opacity-0" d="M35.7 53.2 H51.1" stroke="#A0E8CC" strokeWidth="5.6" strokeLinecap="round" />
    <path className="baron-pixel-lid opacity-0" d="M79.1 53.2 H94.5" stroke="#A0E8CC" strokeWidth="5.6" strokeLinecap="round" />
    <path className="baron-pixel-mouth" d="M54.6 70C62.0667 78.4 69.5333 78.4 77 70" stroke="#A0E8CC" strokeWidth="5.6" strokeLinecap="round" />
  </svg>
);

export const Pixel = ({ className, size = "md", interactive = true, pose, onActivate, sound = true }: PixelProps) => {
  const body = (
    <>
      <div className="relative h-[90%] w-full overflow-hidden">
        <img src="/baron/pixel/twinkles.svg" alt="" decoding="async" className="baron-twinkle absolute inset-[16%_12%_30%_10%] h-auto w-auto" />
        <img src="/baron/pixel/right-leg.svg" alt="" decoding="async" className="baron-pixel-leg absolute bottom-[8%] left-[35%] h-[15%] w-[12%]" />
        <img src="/baron/pixel/left-leg.svg" alt="" decoding="async" className="baron-pixel-leg baron-pixel-leg-delay absolute bottom-[8%] right-[34%] h-[15%] w-[12%]" />
        <img src="/baron/pixel/right-arm.svg" alt="" decoding="async" className="baron-pixel-arm absolute left-[12%] top-[30%] h-[36%] w-[25%]" />
        <img src="/baron/pixel/left-arm.svg" alt="" decoding="async" className="baron-pixel-wave absolute right-[24%] top-[59%] h-[23%] w-[14%]" />
        <img src="/baron/pixel/torso.svg" alt="" decoding="async" className="absolute bottom-[19%] left-[36%] h-[27%] w-[30%]" />
        <img src="/baron/pixel/antenna.svg" alt="" decoding="async" className="baron-pixel-antenna absolute left-1/2 top-[6%] h-[14%] w-[6%] -translate-x-1/2" />
        <img src="/baron/pixel/ears.svg" alt="" decoding="async" className="absolute left-[24%] top-[30%] h-[14%] w-[53%]" />
        <PixelHead />
      </div>
      <img src="/baron/pixel/shadow.svg" alt="" decoding="async" className="baron-pixel-shadow mt-1 h-5 w-2/3 opacity-80" />
    </>
  );

  const classes = cn(
    "baron-pixel relative flex flex-col items-center border-0 bg-transparent p-0",
    sizes[size],
    pose && `baron-pixel-pose-${pose}`,
    !interactive && !onActivate && "pointer-events-none",
    className,
  );

  if (!interactive && !onActivate) {
    return (
      <div className={classes} aria-hidden>
        {body}
      </div>
    );
  }

  return (
    <button
      type="button"
      aria-label="Pixel the robot"
      className={classes}
      onClick={() => {
        unlockBaronAudio();
        if (sound) playBaronSfx("sparkle");
        onActivate?.();
      }}
    >
      {body}
    </button>
  );
};
