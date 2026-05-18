"use client";

import { forwardRef, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

interface Option {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  options: Option[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, options, placeholder, value, ...props }, ref) => {
    const isEmpty = !value || value === "";
    return (
      <div className="relative">
        <select
          ref={ref}
          value={value ?? ""}
          className={cn(
            "h-12 w-full rounded-[10px] bg-surface border border-border px-4 pr-10 text-[14px]",
            isEmpty ? "text-muted-2" : "text-white",
            "focus:outline-none focus:border-brand-ring focus:ring-1 focus:ring-brand-ring",
            "transition-colors cursor-pointer",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-surface text-white">
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-2"
        />
      </div>
    );
  }
);
Select.displayName = "Select";
