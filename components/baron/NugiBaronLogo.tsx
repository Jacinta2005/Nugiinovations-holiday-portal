"use client";

import { cn } from "@/lib/utils";

type NugiBaronLogoProps = {
  className?: string;
  /** Compact short wordmark for sidebars */
  compact?: boolean;
};

/**
 * Transparent Nugi wordmark for Baron — no lettermark badge.
 */
export const NugiBaronLogo = ({ className, compact = false }: NugiBaronLogoProps) => (
  <span
    className={cn("inline-flex flex-col items-start justify-center leading-none", className)}
    role="img"
    aria-label="Nugi Innovations"
  >
    <span
      className={cn(
        "baron-display font-semibold tracking-[-0.04em] text-[var(--baron-midnight)]",
        compact ? "text-[1.15rem]" : "text-[1.55rem] md:text-[1.8rem]",
      )}
    >
      nugi
    </span>
    {!compact ? (
      <span className="mt-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#6B7A94] md:text-[11px]">
        Innovations
      </span>
    ) : null}
  </span>
);
