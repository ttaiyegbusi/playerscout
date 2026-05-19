"use client";

import { MessageSquare } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { gradientFor } from "@/lib/gradients";
import type { Scout } from "@/lib/mock/data";

export function ScoutCard({ scout }: { scout: Scout }) {
  return (
    <button
      type="button"
      className="group block w-full text-left rounded-[14px] overflow-hidden bg-surface/60 border border-border hover:border-border-strong transition-colors"
    >
      <div
        className="relative h-[110px] w-full"
        style={{ background: gradientFor("scout-" + scout.id) }}
      >
        <span className="absolute left-3 bottom-[-18px]">
          <Avatar name={scout.name} size={40} />
        </span>
        <span
          aria-hidden
          className="absolute right-3 bottom-3 h-7 w-7 rounded-md bg-black/60 backdrop-blur-sm flex items-center justify-center text-white/90"
        >
          <MessageSquare size={14} />
        </span>
      </div>
      <div className="px-4 pt-7 pb-4">
        <p className="text-[14px] font-medium text-white truncate">
          {scout.name}
        </p>
        <p className="text-[12px] text-muted mt-0.5">
          {scout.country.name} {scout.country.flag}
        </p>
      </div>
    </button>
  );
}
