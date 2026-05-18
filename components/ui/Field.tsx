import { type ReactNode } from "react";

export function Field({
  label,
  children,
  optional,
}: {
  label: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[13px] text-muted">
        {label}
        {optional && (
          <span className="text-muted-2"> (optional)</span>
        )}
      </span>
      {children}
    </label>
  );
}
