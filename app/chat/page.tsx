"use client";
import Link from "next/link";
import ChatPanel from "@/components/ChatPanel";

export default function ChatPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <nav className="mb-4 text-sm text-muted" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-brand-ontint">Beranda</Link> <span className="mx-1">›</span>
        <Link href="/toko" className="hover:text-brand-ontint">Toko</Link> <span className="mx-1">›</span>
        <span className="text-ink">Chat</span>
      </nav>

      <div className="h-[72vh] overflow-hidden rounded-lg shadow-card">
        <ChatPanel />
      </div>
    </div>
  );
}
