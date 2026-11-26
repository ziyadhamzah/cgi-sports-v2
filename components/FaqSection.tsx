"use client";
import Link from "next/link";
import { useState } from "react";
import { homeFaqs } from "@/lib/highlights";
import SectionHeading from "./SectionHeading";

export default function FaqSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mt-10">
      <SectionHeading title="Pertanyaan yang sering ditanya" subtitle="Jawaban singkat sebelum kamu checkout" href="/bantuan" linkLabel="Pusat bantuan" />
      <div className="grid gap-3 md:grid-cols-[1.1fr_1fr]">
        <div className="space-y-2">
          {homeFaqs.map((item, i) => {
            const active = open === i;
            return (
              <div key={item.q} className={`overflow-hidden rounded-lg border bg-surface transition-colors ${active ? "border-accent/60 shadow-card" : "border-line"}`}>
                <button
                  type="button"
                  onClick={() => setOpen(active ? -1 : i)}
                  aria-expanded={active}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-ink"
                >
                  {item.q}
                  <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 text-brand-ontint transition-transform ${active ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m6 9 6 6 6-6" /></svg>
                </button>
                {active && <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-muted">{item.a}</p>}
              </div>
            );
          })}
        </div>
        <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-brand to-brand-deep p-6 text-white">
          <span className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent/20 blur-3xl" aria-hidden />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Masih butuh bantuan?</p>
            <h3 className="mt-2 text-xl font-black">Tim CGI Sports siap membantu</h3>
            <p className="mt-2 text-sm text-white/70">Tanya ukuran, pengiriman, atau rekomendasi produk. Kami balas lebih cepat dari kopi dingin.</p>
          </div>
          <div className="relative mt-6 flex flex-wrap gap-2">
            <Link href="/chat" className="btn-primary h-10 px-5 text-sm">Chat penjual</Link>
            <Link href="/bantuan" className="btn h-10 rounded-sm border border-white/30 px-5 text-sm font-semibold text-white hover:bg-white/10">Bantuan lengkap</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
