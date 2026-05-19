"use client";

import { type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";

interface FeaturedRow {
  id: string;
  name: string;
  meta: ReactNode;
  /** Override initial for non-name avatars like club crests */
  initial?: string;
}

interface FeaturedListProps {
  title: string;
  rows: FeaturedRow[];
}

export function FeaturedList({ title, rows }: FeaturedListProps) {
  return (
    <section className="rounded-[14px] bg-surface/60 border border-border p-4">
      <h3 className="text-[13px] text-muted mb-3">{title}</h3>
      <ul className="flex flex-col gap-3">
        {rows.map((row) => (
          <li key={row.id}>
            <button
              type="button"
              className="w-full flex items-center gap-3 text-left hover:opacity-90"
            >
              <Avatar name={row.name} size={36} initial={row.initial} />
              <div className="min-w-0 flex-1">
                <p className="text-[14px] text-white truncate">{row.name}</p>
                <p className="text-[12px] text-muted mt-0.5 truncate">
                  {row.meta}
                </p>
              </div>
              <ChevronRight size={14} className="text-muted-2 shrink-0" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
