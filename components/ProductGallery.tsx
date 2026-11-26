"use client";
import Image from "next/image";
import { useState } from "react";
import { products } from "@/lib/products";
import ProductImage from "./ProductImage";

type Product = (typeof products)[number];

const views = [
  { label: "Tampilan penuh", scale: 1, origin: "center" },
  { label: "Detail produk", scale: 1.45, origin: "center" },
  { label: "Fokus kiri", scale: 1.3, origin: "left center" },
  { label: "Fokus kanan", scale: 1.3, origin: "right center" },
  { label: "Fokus bawah", scale: 1.22, origin: "center 78%" },
];

export default function ProductGallery({ p }: { p: Product }) {
  const [active, setActive] = useState(0);
  if (!p.image) return <div className="aspect-square overflow-hidden rounded-sm"><ProductImage slug={p.slug} /></div>;

  const view = views[active];
  const style = { transform: `scale(${view.scale})`, transformOrigin: view.origin } as const;
  const move = (dir: number) => setActive((i) => (i + dir + views.length) % views.length);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-sm bg-brand-50">
        <Image key={active} src={p.image} alt={`${p.name} - ${view.label}`} fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-500" style={style} />
        <span className="absolute left-3 top-3 rounded-full bg-brand-deep/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{view.label}</span>
        <span className="absolute right-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-bold text-ink backdrop-blur">{active + 1}/{views.length}</span>
        <button type="button" onClick={() => move(-1)} aria-label="Tampilan sebelumnya" className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-card transition hover:bg-brand hover:text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Tampilan berikutnya" className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-card transition hover:bg-brand hover:text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2.5">
        {views.map((v, i) => (
          <button
            key={v.label}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Lihat ${v.label}`}
            aria-pressed={active === i}
            className={`relative aspect-square overflow-hidden rounded-sm border-2 transition-all ${active === i ? "border-accent shadow-card ring-2 ring-brand/20" : "border-line opacity-75 hover:opacity-100"}`}
          >
            <Image src={p.image!} alt={`${p.name} - ${v.label}`} fill sizes="80px" className="object-cover" style={{ transform: `scale(${v.scale})`, transformOrigin: v.origin }} />
          </button>
        ))}
      </div>
    </div>
  );
}
