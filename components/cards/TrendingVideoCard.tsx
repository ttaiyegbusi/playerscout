"use client";

import { Eye, MessageSquare, Play } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { gradientFor } from "@/lib/gradients";
import type { VideoItem } from "@/lib/mock/data";

export function TrendingVideoCard({ video }: { video: VideoItem }) {
  return (
    <div className="rounded-[14px] bg-surface/60 border border-border p-4">
      {/* Header — uploader */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {video.uploader && (
            <Avatar name={video.uploader.name} size={36} />
          )}
          <div className="min-w-0">
            <p className="text-[14px] text-white font-medium">
              {video.uploader?.name}
            </p>
            <p className="text-[12px] text-muted">
              {video.uploader?.position}{" "}
              <span className="text-muted-2 mx-1">•</span>
              {video.uploader?.country.name} {video.uploader?.country.flag}
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Message uploader"
          className="h-8 w-8 rounded-md bg-surface-2 text-muted hover:text-white flex items-center justify-center"
        >
          <MessageSquare size={14} />
        </button>
      </div>

      {/* Title */}
      <p className="mt-4 text-[15px] text-white whitespace-pre-line leading-snug">
        {video.title}
      </p>

      {/* Thumbnail */}
      <div
        className="relative mt-3 aspect-video w-full rounded-[12px] overflow-hidden"
        style={{ background: gradientFor("trend-" + video.id) }}
      >
        {video.duration && (
          <span className="absolute top-3 right-3 bg-black/70 text-white text-[12px] px-2 py-1 rounded-md">
            {video.duration}
          </span>
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="h-14 w-14 rounded-full bg-black/50 flex items-center justify-center">
            <Play size={22} className="text-white translate-x-[1px]" />
          </span>
        </span>
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between text-[12px] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <Eye size={13} className="text-muted-2" />
          {video.views}
        </span>
        <span>{video.posted}</span>
      </div>
    </div>
  );
}
