import { cn } from "@/lib/utils";
import type { FireStatus } from "@/lib/portal/streak";

const outer =
  "M12 1.6c.5 2.1-.1 3.5-1.1 4.7-.8.9-1.4 1.7-1.4 2.8 0 .4.1.8.3 1.2C8.3 9.4 7 8 7 6.3 5.1 8.2 3.8 10.5 3.8 13.4 3.8 17.7 7.3 21.2 12 21.2s8.2-3.5 8.2-7.8c0-3.5-1.9-5.8-3.4-7.5-.2 1.7-1.1 2.8-2 3.6.2-.5.3-1.1.3-1.7 0-2.1-1.3-3.8-2.2-5.4-.3-.6-.6-1.1-.9-1.6z";
const inner = "M12.2 11.4c.7 1.1-.2 2.2-1 2.9-.5.4-.8.9-.8 1.5 0 1.4 1.1 2.5 2.5 2.5 1.7 0 2.9-1.4 2.9-3.3 0-1.7-1-2.9-2-3.8-.4.9-.8 1.5-1.6.2z";

export const StreakFire = ({ status, label }: { status: FireStatus; label: string }) => {
  const earned = status === "done" || status === "active";
  return (
    <span className="flex flex-col items-center gap-1">
      <svg
        viewBox="0 0 24 24"
        className={cn("size-8", status === "active" && "streak-fire-active", !earned && "text-[#c5cedd]")}
        aria-hidden
      >
        {earned ? (
          <>
            <path d={outer} fill="#ffb703" />
            <path d={inner} fill="#ff6d2c" />
          </>
        ) : (
          <path d={outer} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        )}
      </svg>
      <span className={cn("text-xs font-semibold", earned ? "text-[#d26a12]" : "text-subtle")}>{label}</span>
    </span>
  );
};

export const StreakFireRow = ({ days }: { days: { key: string; label: string; status: FireStatus }[] }) => (
  <div className="flex items-end justify-between gap-1">
    {days.map((day) => (
      <StreakFire key={day.key} status={day.status} label={day.label} />
    ))}
  </div>
);
