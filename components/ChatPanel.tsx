"use client";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { useChat } from "@/lib/chat";
import type { ChatAction, ChatProduct } from "@/lib/chat-engine";
import { store as storeInfo } from "@/lib/reviews";
import { rupiah } from "@/lib/format";
import ProductImage from "@/components/ProductImage";

const DEFAULT_SUGGESTIONS = ["Cari sepatu lari", "Berapa ongkir ke Bandung?", "Voucher aktif", "Lacak pesanan"];

const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
const fmtDay = (iso: string) => {
  const d = new Date(iso);
  const today = new Date();
  const yest = new Date();
  yest.setDate(today.getDate() - 1);
  const same = (a: Date, b: Date) => a.toDateString() === b.toDateString();
  if (same(d, today)) return "Hari ini";
  if (same(d, yest)) return "Kemarin";
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
};

function StoreAvatar() {
  return (
    <span className="block h-8 w-8 shrink-0 overflow-hidden rounded-full bg-brand shadow-card ring-1 ring-line">
      <Image src="/chat-avatar.svg" alt="CGI Sports" width={32} height={32} unoptimized className="h-full w-full object-cover" />
    </span>
  );
}

function ProductCards({ items }: { items: ChatProduct[] }) {
  return (
    <div className="mt-2.5 space-y-2">
      {items.map((p) => (
        <Link
          key={p.slug}
          href={`/products/${p.slug}`}
          className="flex items-center gap-2.5 rounded-md border border-line bg-paper p-2 transition-colors hover:border-brand"
        >
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm bg-surface">
            <ProductImage slug={p.slug} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-semibold text-ink">{p.name}</span>
            <span className="mt-0.5 block text-xs font-bold text-brand-ontint">{rupiah(p.price)}</span>
            <span className="block text-[10px] text-muted">⭐ {p.rating} · stok {p.stock}</span>
          </span>
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m9 18 6-6-6-6" />
          </svg>
        </Link>
      ))}
    </div>
  );
}

function ActionRow({ actions, onPrompt }: { actions: ChatAction[]; onPrompt: (text: string) => void }) {
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {actions.map((a, i) => a.href ? (
        <Link key={i} href={a.href} className="rounded-full border border-brand/30 bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-ontint transition-colors hover:bg-brand-light">
          {a.label}
        </Link>
      ) : (
        <button key={i} type="button" onClick={() => onPrompt(a.prompt ?? a.label)} className="rounded-full border border-line px-2.5 py-1 text-[11px] font-semibold text-ink/80 transition-colors hover:border-brand hover:text-brand-ontint">
          {a.label}
        </button>
      ))}
    </div>
  );
}

export default function ChatPanel({ compact = false, className = "", onClose }: { compact?: boolean; className?: string; onClose?: () => void }) {
  const { messages, typing, send, clear } = useChat();
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [messages.length, typing]);

  const submit = (e: React.FormEvent) => { e.preventDefault(); send(text); setText(""); };
  const lastBot = [...messages].reverse().find((m) => m.from === "bot");
  const suggestions = lastBot?.suggestions?.length ? lastBot.suggestions : DEFAULT_SUGGESTIONS;

  return (
    <div className={`flex flex-col overflow-hidden bg-surface ${className || "h-full"}`}>
      <header className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-3">
        <span className="relative shrink-0">
          <StoreAvatar />
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-ok-fill" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-ink">{storeInfo.name} · Asisten</p>
          <p className="flex items-center gap-1.5 text-[11px] text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok-fill/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ok-fill" />
            </span>
            Online · balasan otomatis instan
          </p>
        </div>
        {compact && (
          <Link href="/chat" className="hidden rounded-sm px-2 py-1.5 text-xs font-medium text-muted transition-colors hover:text-brand-ontint sm:inline-block">
            Perbesar
          </Link>
        )}
        <button onClick={clear} className="rounded-sm px-2 py-1.5 text-xs text-muted transition-colors hover:text-danger-fg" aria-label="Bersihkan percakapan" title="Bersihkan percakapan">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
          </svg>
        </button>
        {onClose && (
          <button onClick={onClose} className="rounded-sm p-1.5 text-muted transition-colors hover:bg-paper hover:text-ink" aria-label="Tutup chat">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        )}
      </header>

      <div className="flex-1 space-y-1 overflow-y-auto bg-paper px-4 py-4" aria-live="polite">
        {messages.map((m, i) => {
          const prev = messages[i - 1];
          const showDay = !prev || new Date(prev.at).toDateString() !== new Date(m.at).toDateString();
          const isLastOfGroup = !messages[i + 1] || messages[i + 1].from !== m.from;
          const isUser = m.from === "user";
          return (
            <Fragment key={m.id}>
              {showDay && (
                <div className="flex justify-center py-3">
                  <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-medium text-muted shadow-card">{fmtDay(m.at)}</span>
                </div>
              )}
              <div className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"} ${isLastOfGroup ? "mb-3" : ""}`}>
                {!isUser && <span className="w-8 shrink-0">{isLastOfGroup && <StoreAvatar />}</span>}
                <div className={`min-w-0 max-w-[86%] rounded-2xl px-3.5 py-2.5 text-sm shadow-card sm:max-w-[78%] ${
                  isUser ? "rounded-br-md bg-brand text-white" : "rounded-bl-md border border-line bg-surface text-ink"
                }`}>
                  <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
                  {m.products?.length ? <ProductCards items={m.products} /> : null}
                  {m.actions?.length ? <ActionRow actions={m.actions} onPrompt={send} /> : null}
                  <p className={`mt-1 text-[10px] ${isUser ? "text-white/75" : "text-muted"}`}>{fmtTime(m.at)}</p>
                </div>
              </div>
            </Fragment>
          );
        })}
        {typing && (
          <div className="flex items-end gap-2">
            <StoreAvatar />
            <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3 shadow-card">
              {[0, 1, 2].map((d) => (
                <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="shrink-0 border-t border-line px-3 py-3 sm:px-4">
        <div className="mb-2.5 flex gap-2 overflow-x-auto pb-0.5 no-scrollbar">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              disabled={typing}
              className="whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink/75 transition-colors hover:border-brand hover:bg-brand-50 hover:text-brand-ontint disabled:opacity-50"
            >
              {s}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="flex items-center gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Tanya produk, ongkir, voucher, pesanan…"
            aria-label="Tulis pesan"
            className="h-11 min-w-0 flex-1 rounded-lg border border-line bg-surface px-4 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-1 focus:ring-brand/30"
          />
          <button
            type="submit"
            disabled={!text.trim() || typing}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand text-white transition-colors hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Kirim"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
