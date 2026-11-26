"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import Stars from "./Stars";
import { ratingSummary, Review } from "@/lib/reviews";

function StarIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="m12 17.3-6.2 3.7 1.7-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.5 4.8 1.7 7z" />
    </svg>
  );
}

function Avatar({ name }: { name: string }) {
  const hash = [...(name || "?")].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const src = `/avatars/avatar-${(hash % 8) + 1}.webp`;
  return (
    <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-light shadow-card ring-2 ring-accent/60 transition-transform duration-300 group-hover:scale-105">
      <Image src={src} alt={`Foto profil ${name}`} fill sizes="44px" unoptimized className="object-cover" />
    </span>
  );
}

function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[11px] font-bold text-brand-ontint ring-1 ring-inset ring-accent/30">
      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="m5 13 4 4L19 7" />
      </svg>
      Pembelian terverifikasi
    </span>
  );
}

const helpfulBase = (id: string) => 3 + ([...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 11) % 12);

export default function ReviewList({
  reviews, avg, total, showBreakdown = true,
  canRemove, onRemove, removeBusyId,
}: {
  reviews: Review[]; avg: number; total: number; showBreakdown?: boolean;
  canRemove?: (r: Review) => boolean; onRemove?: (r: Review) => void; removeBusyId?: string | null;
}) {
  const [f, setF] = useState(0);
  const [sort, setSort] = useState("terbaru");
  const [helpful, setHelpful] = useState<Record<string, boolean>>({});
  const summary = ratingSummary(reviews);

  const counts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => { counts[r.rating] = (counts[r.rating] ?? 0) + 1; });
  const commentCount = reviews.filter((r) => r.text && r.text.trim().length > 0).length;

  const filters = [
    { label: "Semua", count: total, v: 0 },
    ...[5, 4, 3, 2, 1].map((s) => ({ label: `${s} Bintang`, count: counts[s], v: s })),
    { label: "Berkomentar", count: commentCount, v: -1 },
  ];

  const list = useMemo(() => {
    const filtered = f === 0 ? [...reviews] : f === -1 ? reviews.filter((r) => r.text?.trim()) : reviews.filter((r) => r.rating === f);
    if (sort === "tertinggi") filtered.sort((a, b) => b.rating - a.rating);
    else if (sort === "terendah") filtered.sort((a, b) => a.rating - b.rating);
    else if (sort === "terlama") filtered.reverse();
    else if (sort === "membantu") filtered.sort((a, b) => (helpfulBase(b.id) + Number(!!helpful[b.id])) - (helpfulBase(a.id) + Number(!!helpful[a.id])));
    return filtered;
  }, [reviews, f, sort, helpful]);

  const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);

  return (
    <div>
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-brand via-brand-deep to-brand p-5 text-white shadow-card sm:p-6">
        <span className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
          <div className="flex shrink-0 items-center gap-4 sm:w-40 sm:flex-col sm:gap-2">
            <p className="text-5xl font-black leading-none tracking-tight text-accent">
              {avg ? avg.toFixed(1) : "0.0"}
              <span className="align-top text-base font-semibold text-white/60">/5</span>
            </p>
            <div className="flex flex-col items-start gap-1.5 sm:items-center">
              <Stars value={avg} size="h-4 w-4" />
              <p className="text-xs font-medium text-white/70">{total} ulasan pelanggan</p>
            </div>
            {total > 0 && (
              <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-bold text-accent ring-1 ring-inset ring-accent/30">
                {summary.recommend}% merekomendasikan
              </span>
            )}
          </div>

          {showBreakdown && (
            <div className="flex-1 space-y-2.5">
              {[5, 4, 3, 2, 1].map((s) => {
                const n = counts[s];
                const active = f === s;
                return (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setF(active ? 0 : s)}
                    aria-pressed={active}
                    className="group flex w-full items-center gap-3 text-sm"
                  >
                    <span className={`flex w-9 shrink-0 items-center justify-end gap-1 tabular-nums transition-colors ${active ? "font-bold text-accent" : "text-white/70"}`}>
                      {s}
                      <StarIcon className="h-3 w-3 text-[#FFCE3D]" />
                    </span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/15">
                      <span
                        className={`block h-full rounded-full transition-all duration-500 ${active ? "bg-accent" : "bg-accent/60 group-hover:bg-accent"}`}
                        style={{ width: `${pct(n)}%` }}
                      />
                    </span>
                    <span className={`w-8 shrink-0 text-right tabular-nums transition-colors ${active ? "font-bold text-accent" : "text-white/60"}`}>
                      {n}
                    </span>
                  </button>
                );
              })}
              <p className="pt-1 text-[11px] text-white/55">{summary.verified} di antaranya dari pembelian terverifikasi</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {filters.map((x) => {
          const active = f === x.v;
          return (
            <button
              key={x.label}
              onClick={() => setF(x.v)}
              aria-pressed={active}
              className={`chip transition-all ${active ? "border-accent bg-accent font-semibold text-brand-ink shadow-card" : "border-line bg-surface text-ink/70 hover:border-accent/60 hover:text-brand-ontint"}`}
            >
              {x.label}
              <span className={`rounded-full px-1.5 text-xs tabular-nums ${active ? "bg-brand/10 text-brand-ink" : "bg-paper text-muted"}`}>
                {x.count}
              </span>
            </button>
          );
        })}
        <label className="ml-auto flex items-center gap-2 text-xs text-muted">
          <span className="hidden sm:inline">Urutkan</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Urutkan ulasan"
            className="h-8 rounded-sm border border-line bg-surface px-2 text-xs font-medium text-ink outline-none transition focus:border-brand focus:ring-1 focus:ring-brand/30"
          >
            <option value="terbaru">Terbaru</option>
            <option value="terlama">Terlama</option>
            <option value="tertinggi">Rating tertinggi</option>
            <option value="terendah">Rating terendah</option>
            <option value="membantu">Paling membantu</option>
          </select>
        </label>
      </div>

      <p className="mt-3 text-xs text-muted">Menampilkan {list.length} dari {total} ulasan</p>

      <ul className="mt-3 space-y-3">
        {list.map((r) => {
          const isHelpful = Boolean(helpful[r.id]);
          return (
            <li key={r.id} className="group rounded-xl border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-hover sm:p-5">
              <div className="flex gap-3 sm:gap-4">
                <Avatar name={r.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="text-sm font-bold text-ink">{r.name}</span>
                    {r.verified && <VerifiedBadge />}
                    {r.city && <span className="text-xs text-muted">• {r.city}</span>}
                    <span className="ml-auto hidden sm:block"><Stars value={r.rating} size="h-3.5 w-3.5" /></span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                    <span className="sm:hidden"><Stars value={r.rating} size="h-3.5 w-3.5" /></span>
                    <span>{r.date}</span>
                    {r.variant && (
                      <span className="rounded-full bg-brand-50 px-2 py-0.5 font-medium text-brand-ontint">Varian: {r.variant}</span>
                    )}
                  </div>

                  <div className="mt-3 rounded-lg border-l-2 border-accent bg-brand-50/60 px-3.5 py-3">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-ink/85">{r.text}</p>
                  </div>

                  {r.reply && (
                    <div className="mt-3 rounded-lg border border-accent/30 bg-brand-light/50 p-3.5 text-sm text-ink/80">
                      <span className="inline-flex items-center gap-1.5 font-bold text-brand-ontint">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></svg>
                        Balasan Penjual CGI Sports
                      </span>
                      <p className="mt-1.5 leading-relaxed">{r.reply}</p>
                    </div>
                  )}
                  {r.active && <p className="mt-2 text-xs text-muted">{r.active}</p>}

                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setHelpful((m) => ({ ...m, [r.id]: !m[r.id] }))}
                      aria-pressed={isHelpful}
                      className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors ${isHelpful ? "text-brand-ontint" : "text-muted hover:text-brand-ontint"}`}
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill={isHelpful ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M7 10v11H3a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zM7 10l4.5-7a2 2 0 0 1 3.3 1.5V9h4.4a2 2 0 0 1 2 2.4l-1.3 7A2 2 0 0 1 18 20H7" />
                      </svg>
                      Membantu ({helpfulBase(r.id) + Number(isHelpful)})
                    </button>
                    {canRemove?.(r) && (
                      <button
                        onClick={() => onRemove?.(r)}
                        disabled={removeBusyId === r.id}
                        className="text-xs font-medium text-muted underline decoration-accent/60 underline-offset-4 transition-colors hover:text-danger-fg disabled:opacity-50"
                      >
                        {removeBusyId === r.id ? "Menghapus…" : "Hapus ulasan"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
        {!list.length && (
          <li className="rounded-xl border border-dashed border-line bg-surface py-12 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-light text-brand-ontint">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1-4.2a8.4 8.4 0 0 1-.9-3.9A8.4 8.4 0 0 1 11.5 3a8.4 8.4 0 0 1 9.5 8.5z" /><path d="M8 11h8M8 15h5" /></svg>
            </span>
            <p className="mt-3 text-sm font-medium text-ink">Belum ada ulasan dengan filter ini</p>
            <p className="mt-1 text-xs text-muted">Coba pilih filter lain atau tulis ulasan pertama.</p>
          </li>
        )}
      </ul>
    </div>
  );
}
