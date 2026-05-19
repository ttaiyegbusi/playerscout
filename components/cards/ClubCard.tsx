"use client";

import { MessageSquare, Shield } from "lucide-react";
import { gradientFor } from "@/lib/gradients";
import type { Club } from "@/lib/mock/data";

export function ClubCard({ club }: { club: Club }) {
  return (
    <button
      type="button"
      className="group block w-full text-left rounded-[14px] overflow-hidden bg-surface/60 border border-border hover:border-border-strong transition-colors"
    >
      <div
        className="relative h-[110px] w-full"
        style={{ background: gradientFor("club-" + club.id) }}
      >
        <span className="absolute left-3 bottom-[-18px] h-10 w-10 rounded-full bg-bg ring-2 ring-bg flex items-center justify-center">
          <span
            className="h-9 w-9 rounded-full flex items-center justify-center text-white"
            style={{ background: gradientFor("crest-" + club.id) }}
          >
            <Shield size={16} />
          </span>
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
          {club.name}
        </p>
        <p className="text-[12px] text-muted mt-0.5">
          {club.country.name} {club.country.flag}
        </p>
      </div>
    </button>
  );
}
