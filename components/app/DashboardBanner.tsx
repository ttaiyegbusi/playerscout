"use client";

import { BadgeCheck, MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import type { DashboardPlayer } from "@/lib/mock/data";

export function DashboardBanner({ player }: { player: DashboardPlayer }) {
  return (
    <div
      className="relative rounded-[16px] overflow-hidden p-6 md:p-7 min-h-[220px] flex flex-col justify-end"
      style={{
        background:
          "linear-gradient(135deg, #0E2C4B 0%, #1A1146 55%, #060B25 100%)",
      }}
    >
      {/* decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(124,58,237,0.4), transparent 50%), radial-gradient(circle at 20% 90%, rgba(14,122,95,0.35), transparent 55%)",
        }}
      />

      <div className="relative z-10 flex flex-col gap-3">
        <Avatar name={player.name} size={56} online />

        <div className="flex items-center gap-1.5 text-[12px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <MapPin size={12} className="text-muted-2" />
          <span>
            {player.time}, {player.location}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <h2 className="text-[28px] md:text-[30px] font-semibold text-white leading-tight">
            {player.name}
          </h2>
          {player.verified && (
            <BadgeCheck
              size={22}
              className="text-emerald-400 fill-emerald-400/20"
              aria-label="Verified"
            />
          )}
        </div>

        <p className="text-[13px] text-muted">
          {player.position}{" "}
          <span className="text-muted-2 mx-1.5">•</span>
          {player.foot}
          <span className="text-muted-2 mx-1.5">•</span>
          {player.club}
        </p>
      </div>
    </div>
  );
}
