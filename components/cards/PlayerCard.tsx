"use client";

import { MessageSquare } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { gradientFor } from "@/lib/gradients";
import type { Player } from "@/lib/mock/data";

export function PlayerCard({ player }: { player: Player }) {
  return (
    <button
      type="button"
      className="group block w-full text-left rounded-[14px] overflow-hidden bg-surface/60 border border-border hover:border-border-strong transition-colors"
    >
      <div
        className="relative h-[110px] w-full"
        style={{ background: gradientFor("cover-" + player.id) }}
      >
        <span className="absolute left-3 bottom-[-18px]">
          <Avatar name={player.name} size={40} />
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
          {player.name}
        </p>
        <p className="text-[12px] text-muted mt-0.5">
          {player.position}{" "}
          <span className="text-muted-2 mx-1">•</span>
          {player.country.name} {player.country.flag}
        </p>
      </div>
    </button>
  );
}
