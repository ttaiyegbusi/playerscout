"use client";

import { cn } from "@/lib/cn";

interface PillTabsProps<T extends string> {
  value: T;
  onChange: (next: T) => void;
  options: { value: T; label: string; badge?: number | string }[];
}

export function PillTabs<T extends string>({
  value,
  onChange,
  options,
}: PillTabsProps<T>) {
  return (
    <div className="inline-flex items-center" role="tablist">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              "inline-flex items-center gap-2 h-9 px-4 rounded-full text-[14px] transition-colors",
              active
                ? "bg-surface text-white"
                : "text-muted hover:text-white"
            )}
          >
            <span>{opt.label}</span>
            {opt.badge !== undefined && (
              <span
                className={cn(
                  "inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px]",
                  active ? "bg-surface-2 text-white" : "bg-surface text-muted"
                )}
              >
                {opt.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
