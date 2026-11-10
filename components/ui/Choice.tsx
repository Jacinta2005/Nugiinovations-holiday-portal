"use client";

import { cn } from "@/lib/utils";

export const Checkbox = ({
  checked,
  onChange,
  label,
  tone = "primary",
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  tone?: "primary" | "success";
}) => (
  <label className="flex items-start gap-3 text-sm text-ink">
    <input
      type="checkbox"
      checked={checked}
      onChange={(event) => onChange(event.target.checked)}
      className={cn(
        "mt-0.5 size-4 rounded border-line",
        tone === "success" ? "accent-success" : "accent-primary",
      )}
    />
    <span>{label}</span>
  </label>
);

export const Switch = ({
  checked,
  onCheckedChange,
  label,
  description,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  description?: string;
}) => (
  <div className="flex items-center justify-between gap-4">
    <span>
      <span className="block text-sm font-semibold text-ink">{label}</span>
      {description ? <span className="mt-1 block text-sm text-muted">{description}</span> : null}
    </span>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onCheckedChange(!checked)}
      className={cn("relative h-7 w-12 rounded-full transition", checked ? "bg-primary" : "bg-[#d5d8e4]")}
    >
      <span className={cn("absolute top-0.5 size-6 rounded-full bg-white shadow transition", checked ? "left-5" : "left-0.5")} />
    </button>
  </div>
);
