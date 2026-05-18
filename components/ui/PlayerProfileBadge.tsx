"use client";

import { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import { cn } from "@/lib/cn";

export function PlayerProfileBadge({ className }: { className?: string }) {
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={cn(
        "h-16 w-16 rounded-[14px] bg-surface flex items-center justify-center overflow-hidden",
        className
      )}
    >
      {errored ? (
        <User size={22} className="text-muted" />
      ) : (
        <Image
          src="/illustrations/player-badge.png"
          alt=""
          width={48}
          height={48}
          className="object-contain"
          onError={() => setErrored(true)}
        />
      )}
    </div>
  );
}
