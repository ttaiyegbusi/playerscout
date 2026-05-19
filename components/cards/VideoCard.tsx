"use client";

import { Eye, MoreVertical, Play } from "lucide-react";
import { gradientFor } from "@/lib/gradients";
import type { VideoItem } from "@/lib/mock/data";

export function VideoCard({ video }: { video: VideoItem }) {
  return (
    <div className="group">
      <div
        className="relative aspect-video w-full rounded-[12px] overflow-hidden"
        style={{ background: gradientFor("video-" + video.id) }}
      >
        {video.duration && (
          <span className="absolute top-2 right-2 bg-black/70 text-white text-[11px] px-1.5 py-0.5 rounded-md">
            {video.duration}
          </span>
        )}
        <span
          aria-hidden
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <span className="h-10 w-10 rounded-full bg-black/60 flex items-center justify-center">
            <Play size={16} className="text-white translate-x-[1px]" />
          </span>
        </span>
      </div>
      <div className="mt-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[13px] text-white font-medium truncate">
            {video.title}
          </p>
          <p className="text-[11px] text-muted mt-1 flex items-center gap-1.5">
            <Eye size={12} className="text-muted-2" />
            <span>{video.views}</span>
            <span className="text-muted-2">•</span>
            <span>{video.posted}</span>
          </p>
        </div>
        <button
          type="button"
          aria-label="More"
          className="text-muted hover:text-white p-1 -m-1"
        >
          <MoreVertical size={16} />
        </button>
      </div>
    </div>
  );
}
