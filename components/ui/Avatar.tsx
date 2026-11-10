import { cn } from "@/lib/utils";

export const Avatar = ({ initials, className }: { initials: string; className?: string }) => (
  <span className={cn("grid size-10 shrink-0 place-items-center rounded-full bg-primary-soft font-display text-sm font-semibold text-primary", className)}>
    {initials}
  </span>
);
