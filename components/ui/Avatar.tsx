"use client";

import { gradientFor } from "@/lib/gradients";
import { cn } from "@/lib/cn";

interface AvatarProps {
  /** Used as the gradient seed and accessibility label */
  name: string;
  /** Optional pixel size, default 36 */
  size?: number;
  /** Show online indicator dot bottom-right */
  online?: boolean;
  className?: string;
  /** Optional initial override; defaults to first letter of name */
  initial?: string;
}

export function Avatar({
  name,
  size = 36,
  online,
  className,
  initial,
}: AvatarProps) {
  const letter = (initial ?? name.charAt(0)).toUpperCase();
  const dotSize = Math.max(8, Math.round(size * 0.25));
  return (
    <span
      className={cn("relative inline-flex shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <span
        className="inline-flex items-center justify-center rounded-full text-white font-semibold select-none"
        style={{
          width: size,
          height: size,
          background: gradientFor(name + size),
          fontSize: Math.round(size * 0.42),
        }}
        aria-label={name}
      >
        {letter}
      </span>
      {online && (
        <span
          className="absolute bottom-0 right-0 rounded-full bg-emerald-400 ring-2 ring-bg"
          style={{ width: dotSize, height: dotSize }}
          aria-hidden
        />
      )}
    </span>
  );
}
