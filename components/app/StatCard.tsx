import { Eye, MessageSquare, PlayCircle, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  eye: Eye,
  play: PlayCircle,
  message: MessageSquare,
};

interface StatCardProps {
  label: string;
  value: string;
  icon: keyof typeof ICONS;
}

export function StatCard({ label, value, icon }: StatCardProps) {
  const Icon = ICONS[icon];
  return (
    <div className="rounded-[14px] bg-surface/60 border border-border p-4 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <p className="text-[12px] text-muted">{label}</p>
        <p className="text-[18px] font-semibold text-white mt-1 truncate">
          {value}
        </p>
      </div>
      <span className="h-9 w-9 rounded-md bg-surface-2 flex items-center justify-center text-muted shrink-0">
        <Icon size={16} />
      </span>
    </div>
  );
}
