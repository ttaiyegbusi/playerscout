"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home as HomeIcon, Compass, MessageSquare, Search } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";

const NAV = [
  { href: "/home", label: "Home", icon: HomeIcon },
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/messages", label: "Messages", icon: MessageSquare },
] as const;

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 bg-bg/95 backdrop-blur border-b border-border/60">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 h-[68px] flex items-center gap-6">
        <Link href="/home" className="shrink-0">
          <Logo />
        </Link>

        <nav className="flex items-center gap-1" aria-label="Primary">
          {NAV.map((item) => {
            const active =
              pathname === item.href || pathname?.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 h-10 px-4 rounded-full text-[14px] transition-colors",
                  active
                    ? "bg-brand text-white"
                    : "text-muted hover:text-white"
                )}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <button
            type="button"
            aria-label="Search"
            className="h-10 w-10 rounded-full bg-surface border border-border flex items-center justify-center text-muted hover:text-white hover:bg-surface-2 transition-colors"
          >
            <Search size={16} />
          </button>
          <Avatar name="John Arowoka" size={36} online />
        </div>
      </div>
    </header>
  );
}
