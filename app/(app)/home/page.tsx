"use client";

import { Plus } from "lucide-react";
import { DashboardBanner } from "@/components/app/DashboardBanner";
import { StatCard } from "@/components/app/StatCard";
import { MetricCell } from "@/components/app/MetricCell";
import { VideoCard } from "@/components/cards/VideoCard";
import { SearchInput } from "@/components/ui/SearchInput";
import { dashboardPlayer, dashboardStats, myHighlights } from "@/lib/mock/data";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-8 py-8 flex flex-col gap-7">
      {/* Hero row: banner + stat cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <DashboardBanner player={dashboardPlayer} />
        </div>
        <div className="flex flex-col gap-3">
          {dashboardStats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      {/* 4×2 metric grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {dashboardPlayer.stats.map((m) => (
          <MetricCell key={m.label + m.value} {...m} />
        ))}
      </div>

      {/* Highlights header */}
      <div className="flex items-center justify-between gap-4 mt-1">
        <div className="flex items-center gap-3">
          <h2 className="text-[18px] font-semibold text-white">My Highlights</h2>
          <button
            type="button"
            aria-label="Add highlight"
            className="h-7 w-7 rounded-full bg-surface border border-border text-muted hover:text-white flex items-center justify-center"
          >
            <Plus size={14} />
          </button>
        </div>
        <div className="w-[280px] max-w-full">
          <SearchInput placeholder="Search" />
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Highlights grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {myHighlights.map((v) => (
          <VideoCard key={v.id} video={v} />
        ))}
      </div>
    </div>
  );
}
