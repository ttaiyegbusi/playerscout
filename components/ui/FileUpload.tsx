"use client";

import { useRef, useState, type DragEvent } from "react";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/cn";

interface FileUploadProps {
  accept?: string;
  maxSizeMb?: number;
  acceptLabel?: string;
  onFile: (file: File | null) => void;
  fileName?: string | null;
}

export function FileUpload({
  accept = "video/mp4,video/x-matroska",
  maxSizeMb = 100,
  acceptLabel = "MKV, MP4",
  onFile,
  fileName,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = (file: File) => {
    const maxBytes = maxSizeMb * 1024 * 1024;
    if (file.size > maxBytes) {
      setError(`File too large. Max ${maxSizeMb}MB.`);
      return false;
    }
    setError(null);
    return true;
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    if (validate(file)) onFile(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="flex flex-col gap-2">
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={cn(
          "rounded-[12px] border border-dashed cursor-pointer text-center",
          "px-6 py-7 transition-colors bg-surface/60",
          dragOver
            ? "border-brand-ring bg-brand-subtle"
            : "border-border hover:border-border-strong"
        )}
      >
        <div className="flex flex-col items-center gap-2">
          <UploadCloud size={22} className="text-muted" />
          <p className="text-[14px] text-muted">
            <span className="text-brand-ring font-medium">Click to upload</span>{" "}
            or drag and drop
          </p>
          <p className="text-[12px] text-muted-2">
            {acceptLabel}{" "}
            <span className="opacity-70">(max. {maxSizeMb}mb)</span>
          </p>
          {fileName && (
            <p className="mt-1 text-[12px] text-white truncate max-w-full">
              {fileName}
            </p>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>
      {error && <p className="text-[12px] text-red-400">{error}</p>}
    </div>
  );
}
