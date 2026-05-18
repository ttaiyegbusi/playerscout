import { type ReactNode } from "react";
import { PlayerProfileBadge } from "@/components/ui/PlayerProfileBadge";

interface StepHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  showBadge?: boolean;
  children?: ReactNode;
}

export function StepHeading({
  eyebrow,
  title,
  subtitle,
  showBadge = true,
}: StepHeadingProps) {
  return (
    <div className="flex flex-col items-center text-center">
      {showBadge && (
        <>
          <PlayerProfileBadge />
          {eyebrow && (
            <p className="mt-3 text-[13px] text-muted">{eyebrow}</p>
          )}
        </>
      )}
      <h1 className="mt-2 text-[22px] md:text-[24px] font-semibold text-white tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 max-w-md text-[14px] text-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
