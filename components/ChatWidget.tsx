"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useChat } from "@/lib/chat";
import ChatPanel from "@/components/ChatPanel";

const SEEN_KEY = "cgi-sports.chat.seen.v2";

export default function ChatWidget() {
  const pathname = usePathname();
  const { messages } = useChat();
  const [open, setOpen] = useState(false);
  const [seenAt, setSeenAt] = useState<string | null>(null);

  useEffect(() => {
    try { setSeenAt(localStorage.getItem(SEEN_KEY) ?? new Date().toISOString()); }
    catch { setSeenAt(new Date().toISOString()); }
  }, []);

  useEffect(() => {
    if (!open) return;
    const now = new Date().toISOString();
    setSeenAt(now);
    try { localStorage.setItem(SEEN_KEY, now); } catch {}
  }, [open, messages.length]);

  if (pathname === "/chat") return null;

  const unread = seenAt ? messages.filter((m) => m.from === "bot" && m.at > seenAt).length : 0;

  return (
    <>
      {open && (
        <div className="fixed inset-x-3 bottom-20 z-[70] mx-auto h-[min(70vh,600px)] max-w-[400px] overflow-hidden rounded-lg border border-line bg-surface shadow-float sm:inset-x-auto sm:right-5 sm:mx-0">
          <ChatPanel compact onClose={() => setOpen(false)} />
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Tutup chat" : "Buka chat"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-[70] flex h-14 items-center gap-2 rounded-full bg-brand px-4 text-white shadow-float transition-transform hover:scale-105"
      >
        {open ? (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
        ) : (
          <>
            <Image src="/chat-avatar.svg" alt="" width={28} height={28} unoptimized className="h-7 w-7 rounded-md bg-white/10 ring-1 ring-white/20" />
            <span className="hidden text-sm font-bold sm:inline">Chat</span>
            {unread > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-ink ring-2 ring-surface">
                {unread > 9 ? "9+" : unread}
              </span>
            )}
          </>
        )}
      </button>
    </>
  );
}
