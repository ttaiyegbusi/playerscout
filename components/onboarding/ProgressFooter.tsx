"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ProgressFooterProps {
  /** 1-based current step */
  current: number;
  total: number;
  /** Rendered on the right side, typically Back + Next or similar */
  rightActions: ReactNode;
  /** Rendered on the left (e.g. "Skip") */
  leftActions?: ReactNode;
}

export function ProgressFooter({
  current,
  total,
  rightActions,
  leftActions,
}: ProgressFooterProps) {
  const pct = Math.max(0, Math.min(100, (current / total) * 100));
  return (
    <div className="sticky bottom-0 left-0 right-0 bg-bg">
      {/* Progress track */}
      <div className="h-[3px] w-full bg-border/60 relative overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-brand transition-[width] duration-300"
          style={{ width: `${pct}%` }}
          aria-hidden
        />
      </div>
      <div className="flex items-center justify-between gap-3 px-8 py-5">
        <div className="flex-1">{leftActions}</div>
        <div className="flex items-center gap-3">{rightActions}</div>
      </div>
    </div>
  );
}
