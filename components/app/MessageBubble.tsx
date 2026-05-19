import { cn } from "@/lib/cn";
import type { ChatMessage } from "@/lib/mock/data";

export function MessageBubble({ message }: { message: ChatMessage }) {
  const mine = message.from === "me";
  return (
    <div className={cn("flex", mine ? "justify-end" : "justify-start")}>
      <div
        className={cn(
          "max-w-[78%] md:max-w-[60%] rounded-[16px] px-4 py-3 flex flex-col gap-1.5",
          mine
            ? "bg-brand text-white rounded-br-md"
            : "bg-surface text-white rounded-bl-md"
        )}
      >
        <p className="text-[14px] leading-relaxed whitespace-pre-wrap">
          {message.text}
        </p>
        <span
          className={cn(
            "text-[11px] self-end",
            mine ? "text-white/70" : "text-muted"
          )}
        >
          {message.time}
        </span>
      </div>
    </div>
  );
}
