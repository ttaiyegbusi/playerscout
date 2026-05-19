"use client";

import { forwardRef, type InputHTMLAttributes } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, placeholder = "Search", ...props }, ref) => {
    return (
      <div className={cn("relative", className)}>
        <Search
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-2"
        />
        <input
          ref={ref}
          type="search"
          placeholder={placeholder}
          className={cn(
            "h-11 w-full rounded-full bg-surface border border-border pl-11 pr-4 text-[14px] text-white",
            "placeholder:text-muted-2",
            "focus:outline-none focus:border-brand-ring focus:ring-1 focus:ring-brand-ring",
            "transition-colors"
          )}
          {...props}
        />
      </div>
    );
  }
);
SearchInput.displayName = "SearchInput";
