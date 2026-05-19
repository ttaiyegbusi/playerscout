import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface SeeMoreProps {
  href?: string;
}

export function SeeMore({ href = "#" }: SeeMoreProps) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-[13px] text-muted hover:text-white transition-colors"
    >
      <span>See More</span>
      <ChevronRight size={14} />
    </Link>
  );
}
