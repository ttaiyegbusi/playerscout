"use client";

import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import type { Conversation } from "@/lib/mock/data";

interface ConversationListItemProps {
  conv: Conversation;
  selected: boolean;
  onSelect: () => void;
}

export function ConversationListItem({
  conv,
  selected,
  onSelect,
}: ConversationListItemProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "w-full flex items-center gap-3 p-3 rounded-[12px] text-left transition-colors",
        selected
          ? "bg-surface border border-border"
          : "border border-transparent hover:bg-surface/60"
      )}
    >
      <Avatar name={conv.name} size={40} online={conv.active} />
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-medium text-white truncate">
          {conv.name}
        </p>
        <p className="text-[12px] text-muted truncate mt-0.5">
          {conv.preview}
        </p>
      </div>
      {conv.unread > 0 && (
        <span className="shrink-0 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-surface-2 text-white text-[11px]">
          {conv.unread}
        </span>
      )}
    </button>
  );
}
