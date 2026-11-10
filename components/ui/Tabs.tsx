"use client";

import { cn } from "@/lib/utils";

export const Tabs = ({
  tabs,
  value,
  onChange,
}: {
  tabs: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) => (
  <div className="flex flex-wrap gap-2" role="tablist">
    {tabs.map((tab) => {
      const selected = value === tab.id;
      return (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(tab.id)}
          className={cn(
            "rounded-full px-4 py-2 text-sm font-semibold",
            selected ? "bg-primary text-white" : "border border-line bg-white text-ink",
          )}
        >
          {tab.label}
        </button>
      );
    })}
  </div>
);
