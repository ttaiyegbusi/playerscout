"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { UserPlus } from "lucide-react";
import { cn } from "@/lib/cn";

interface ProfileImagePickerProps {
  value?: string | null;
  onChange: (dataUrl: string | null) => void;
}

export function ProfileImagePicker({ value, onChange }: ProfileImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(value ?? null);

  const handleFile = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreview(dataUrl);
      onChange(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center justify-between">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className={cn(
          "h-14 w-14 rounded-full flex items-center justify-center overflow-hidden",
          "bg-surface border border-border hover:border-border-strong transition-colors"
        )}
        aria-label="Add profile image"
      >
        {preview ? (
          <Image
            src={preview}
            alt="Profile"
            width={56}
            height={56}
            className="object-cover w-full h-full"
          />
        ) : (
          <UserPlus size={20} className="text-muted" />
        )}
      </button>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="px-4 h-10 rounded-[10px] bg-surface border border-border text-[13px] text-muted hover:text-white hover:bg-surface-2 transition-colors"
      >
        Add Profile Image
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
      />
    </div>
  );
}
