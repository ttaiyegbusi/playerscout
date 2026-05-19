"use client";

import { useState } from "react";
import { PageHeader } from "@/components/app/PageHeader";
import { PillTabs } from "@/components/app/PillTabs";
import { SectionHeader } from "@/components/app/SectionHeader";
import { SeeMore } from "@/components/app/SeeMore";
import { SearchInput } from "@/components/ui/SearchInput";
import { PlayerCard } from "@/components/cards/PlayerCard";
import { ScoutCard } from "@/components/cards/ScoutCard";
import { ClubCard } from "@/components/cards/ClubCard";
import { TrendingVideoCard } from "@/components/cards/TrendingVideoCard";
import { FeaturedList } from "@/components/app/FeaturedList";
import {
  explorePlayers,
  exploreScouts,
  exploreClubs,
  trendingVideo,
  featuredPlayers,
  featuredScouts,
  featuredClubs,
} from "@/lib/mock/data";

type Filter = "all" | "videos" | "players" | "clubs" | "scouts";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "videos", label: "Videos" },
  { value: "players", label: "Players" },
  { value: "clubs", label: "Clubs" },
  { value: "scouts", label: "Scouts" },
];

export default function ExplorePage() {
  const [filter, setFilter] = useState<Filter>("all");

  const show = (key: Exclude<Filter, "all">) => filter === "all" || filter === key;

  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-8 py-8">
      <PageHeader title="Explore" />

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* Main column */}
        <div className="flex flex-col gap-8 min-w-0">
          <div className="-mt-1">
            <PillTabs value={filter} onChange={setFilter} options={FILTERS} />
          </div>

          {show("players") && (
            <section>
              <SectionHeader title="Players" action={<SeeMore />} />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {explorePlayers.map((p) => (
                  <PlayerCard key={p.id} player={p} />
                ))}
              </div>
            </section>
          )}

          {show("videos") && (
            <section>
              <SectionHeader title="Trending Videos" action={<SeeMore />} />
              <TrendingVideoCard video={trendingVideo} />
            </section>
          )}

          {show("scouts") && (
            <section>
              <SectionHeader title="Scouts" action={<SeeMore />} />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {exploreScouts.map((s) => (
                  <ScoutCard key={s.id} scout={s} />
                ))}
              </div>
            </section>
          )}

          {show("clubs") && (
            <section>
              <SectionHeader title="Clubs" action={<SeeMore />} />
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {exploreClubs.map((c) => (
                  <ClubCard key={c.id} club={c} />
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right rail */}
        <aside className="flex flex-col gap-4">
          <SearchInput />
          <FeaturedList
            title="Featured Players"
            rows={featuredPlayers.map((p) => ({
              id: p.id,
              name: p.name,
              meta: (
                <>
                  {p.position}{" "}
                  <span className="text-muted-2 mx-1">•</span>
                  {p.country.name} {p.country.flag}
                </>
              ),
            }))}
          />
          <FeaturedList
            title="Featured Scouts"
            rows={featuredScouts.map((s) => ({
              id: s.id,
              name: s.name,
              meta: (
                <>
                  {s.country.name} {s.country.flag}
                </>
              ),
            }))}
          />
          <FeaturedList
            title="Featured Clubs"
            rows={featuredClubs.map((c) => ({
              id: c.id,
              name: c.name,
              initial: c.initial,
              meta: (
                <>
                  {c.country.name} {c.country.flag}
                </>
              ),
            }))}
          />
        </aside>
      </div>
    </div>
  );
}
