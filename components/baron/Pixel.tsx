"use client";

import { cn } from "@/lib/utils";
import { playBaronSfx, unlockBaronAudio } from "@/lib/portal/baron-audio";

type PixelProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  interactive?: boolean;
};

const sizes = {
  sm: "w-[176px] h-[166px]",
  md: "w-[264px] h-[250px]",
  lg: "w-[308px] h-[292px]",
};

export const Pixel = ({ className, size = "md", interactive = true }: PixelProps) => (
  <button
    type="button"
    disabled={!interactive}
    aria-label="Pixel the robot"
    className={cn(
      "baron-pixel relative flex flex-col items-center border-0 bg-transparent p-0",
      sizes[size],
      !interactive && "pointer-events-none",
      className,
    )}
    onClick={() => {
      if (!interactive) return;
      unlockBaronAudio();
      playBaronSfx("sparkle");
    }}
  >
    <div className="relative h-[90%] w-full overflow-hidden">
      <img src="/baron/pixel/twinkles.svg" alt="" className="baron-twinkle absolute inset-[16%_12%_30%_10%] h-auto w-auto" />
      <img src="/baron/pixel/right-leg.svg" alt="" className="baron-pixel-leg absolute bottom-[8%] left-[35%] h-[15%] w-[12%]" />
      <img src="/baron/pixel/left-leg.svg" alt="" className="baron-pixel-leg baron-pixel-leg-delay absolute bottom-[8%] right-[34%] h-[15%] w-[12%]" />
      <img src="/baron/pixel/right-arm.svg" alt="" className="baron-pixel-arm absolute left-[12%] top-[30%] h-[36%] w-[25%]" />
      <img src="/baron/pixel/left-arm.svg" alt="" className="baron-pixel-wave absolute right-[24%] top-[59%] h-[23%] w-[14%]" />
      <img src="/baron/pixel/torso.svg" alt="" className="absolute bottom-[19%] left-[36%] h-[27%] w-[30%]" />
      <img src="/baron/pixel/antenna.svg" alt="" className="baron-pixel-antenna absolute left-1/2 top-[6%] h-[14%] w-[6%] -translate-x-1/2" />
      <img src="/baron/pixel/ears.svg" alt="" className="absolute left-[24%] top-[30%] h-[14%] w-[53%]" />
      <img src="/baron/pixel/head.svg" alt="" className="absolute left-[29%] top-[19%] h-[38%] w-[42%]" />
    </div>
    <img src="/baron/pixel/shadow.svg" alt="" className="baron-pixel-shadow mt-1 h-5 w-2/3 opacity-80" />
  </button>
);
