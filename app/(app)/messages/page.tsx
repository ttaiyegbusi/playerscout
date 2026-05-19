"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MoreVertical, Plus, Send } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { SearchInput } from "@/components/ui/SearchInput";
import { PageHeader } from "@/components/app/PageHeader";
import { PillTabs } from "@/components/app/PillTabs";
import { ConversationListItem } from "@/components/app/ConversationListItem";
import { MessageBubble } from "@/components/app/MessageBubble";
import { TypingIndicator } from "@/components/app/TypingIndicator";
import {
  cannedReplies,
  conversations,
  seedMessages,
  type ChatMessage,
} from "@/lib/mock/data";

type Tab = "all" | "unread";

const TABS: { value: Tab; label: string; badge?: number }[] = [
  { value: "all", label: "All", badge: 3 },
  { value: "unread", label: "Unread" },
];

function nowTime() {
  const d = new Date();
  const hours = ((d.getHours() + 11) % 12) + 1;
  const minutes = d.getMinutes().toString().padStart(2, "0");
  const ampm = d.getHours() >= 12 ? "PM" : "AM";
  return `${hours}:${minutes}${ampm}`;
}

export default function MessagesPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [selectedId, setSelectedId] = useState(conversations[0].id);
  const [messages, setMessages] = useState<ChatMessage[]>(seedMessages);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);
  const replyTimers = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  const selected = useMemo(
    () => conversations.find((c) => c.id === selectedId) ?? conversations[0],
    [selectedId]
  );

  // Cleanup timers on unmount or when switching conversations
  useEffect(() => {
    return () => {
      replyTimers.current.forEach(clearTimeout);
      replyTimers.current = [];
    };
  }, []);

  // Auto-scroll to bottom when messages or typing changes
  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;

    const myMsg: ChatMessage = {
      id: `me-${Date.now()}`,
      from: "me",
      text,
      time: nowTime(),
    };
    setMessages((prev) => [...prev, myMsg]);
    setDraft("");

    // Stub "they're typing…" then auto-reply
    replyTimers.current.forEach(clearTimeout);
    replyTimers.current = [];

    const showTypingT = setTimeout(() => setTyping(true), 700);
    const replyT = setTimeout(() => {
      setTyping(false);
      const reply = cannedReplies[Math.floor(Math.random() * cannedReplies.length)];
      setMessages((prev) => [
        ...prev,
        {
          id: `them-${Date.now()}`,
          from: "them",
          text: reply,
          time: nowTime(),
        },
      ]);
    }, 2400);

    replyTimers.current.push(showTypingT, replyT);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Filtering — "unread" shows only those with unread > 0
  const visibleConversations =
    tab === "unread" ? conversations.filter((c) => c.unread > 0) : conversations;

  return (
    <div className="mx-auto max-w-[1200px] px-6 md:px-8 py-8">
      <PageHeader title="Messages" />

      <div className="mt-4">
        <PillTabs value={tab} onChange={setTab} options={TABS} />
      </div>

      <div className="mt-5 grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5 h-[calc(100vh-260px)] min-h-[560px]">
        {/* Left pane — conversation list */}
        <aside className="rounded-[14px] bg-surface/40 border border-border p-3 flex flex-col min-h-0">
          <SearchInput placeholder="Search" />
          <div className="mt-3 flex-1 overflow-y-auto scrollbar-thin pr-1 flex flex-col gap-1.5">
            {visibleConversations.map((conv) => (
              <ConversationListItem
                key={conv.id}
                conv={conv}
                selected={conv.id === selectedId}
                onSelect={() => setSelectedId(conv.id)}
              />
            ))}
            {visibleConversations.length === 0 && (
              <p className="text-[13px] text-muted text-center mt-8">
                No conversations
              </p>
            )}
          </div>
        </aside>

        {/* Right pane — active conversation */}
        <section className="rounded-[14px] bg-surface/40 border border-border flex flex-col min-h-0">
          {/* Header */}
          <div className="flex items-center justify-between gap-3 p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <Avatar name={selected.name} size={40} online />
              <div>
                <p className="text-[14px] font-medium text-white">
                  {selected.name}
                </p>
                <p className="text-[12px] text-muted">Active</p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Conversation options"
              className="h-9 w-9 rounded-md bg-surface text-muted hover:text-white flex items-center justify-center"
            >
              <MoreVertical size={16} />
            </button>
          </div>

          {/* Thread */}
          <div
            ref={threadRef}
            className="flex-1 overflow-y-auto scrollbar-thin p-5 flex flex-col gap-4"
          >
            {messages.map((m) => (
              <MessageBubble key={m.id} message={m} />
            ))}
            {typing && <TypingIndicator />}
          </div>

          {/* Composer */}
          <div className="border-t border-border p-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Attach"
                className="h-10 w-10 rounded-full bg-surface text-muted hover:text-white flex items-center justify-center shrink-0"
              >
                <Plus size={16} />
              </button>
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type here"
                className="flex-1 h-10 bg-transparent text-[14px] text-white placeholder:text-muted-2 focus:outline-none px-2"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!draft.trim()}
                className="h-10 px-5 rounded-full bg-surface text-white text-[14px] hover:bg-brand transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2"
              >
                <Send size={14} />
                Send
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
