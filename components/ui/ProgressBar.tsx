import { cn } from "@/lib/utils";

export const ProgressBar = ({
  value,
  tone = "primary",
  label,
}: {
  value: number;
  tone?: "primary" | "success" | "blue";
  label?: string;
}) => {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div
      className="h-2 overflow-hidden rounded-full bg-[#eceef4]"
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={cn(
          "h-full rounded-full",
          tone === "success" && "bg-success",
          tone === "blue" && "bg-[#3b6fe0]",
          tone === "primary" && "bg-gold",
        )}
        style={{ width: `${safe}%` }}
      />
    </div>
  );
};
