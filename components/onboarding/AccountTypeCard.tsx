"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

interface AccountTypeCardProps {
  title: string;
  description: string;
  image: string;
  selected: boolean;
  onSelect: () => void;
}

export function AccountTypeCard({
  title,
  description,
  image,
  selected,
  onSelect,
}: AccountTypeCardProps) {
  const [imgErrored, setImgErrored] = useState(false);

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "group relative w-full text-left rounded-[16px] border p-6 pb-7 transition-colors",
        "flex flex-col items-center text-center",
        selected
          ? "border-brand-ring bg-brand-subtle"
          : "border-border bg-surface/40 hover:bg-surface/70"
      )}
    >
      {/* Check indicator top-right */}
      <span
        className={cn(
          "absolute top-3 right-3 h-6 w-6 rounded-md flex items-center justify-center transition-colors",
          selected ? "bg-brand text-white" : "bg-surface-2 text-muted-2"
        )}
        aria-hidden
      >
        <Check size={14} strokeWidth={3} />
      </span>

      <h3 className="text-[18px] font-semibold text-white">{title}</h3>

      <div className="relative my-5 w-full aspect-[4/3] flex items-center justify-center">
        {imgErrored ? (
          <div className="text-muted-2 text-[11px] uppercase tracking-wider">
            illustration missing
          </div>
        ) : (
          <Image
            src={image}
            alt=""
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 33vw"
            onError={() => setImgErrored(true)}
          />
        )}
      </div>

      <p className="text-[13px] text-muted leading-relaxed max-w-[26ch]">
        {description}
      </p>
    </button>
  );
}
