import { type ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  right?: ReactNode;
}

export function PageHeader({ title, right }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-[28px] md:text-[30px] font-semibold text-white tracking-tight">
        {title}
      </h1>
      {right}
    </div>
  );
}
