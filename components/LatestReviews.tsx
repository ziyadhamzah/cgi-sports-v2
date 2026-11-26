import Image from "next/image";
import Link from "next/link";
import Stars from "./Stars";
import SectionHeading from "./SectionHeading";
import { products } from "@/lib/products";
import { seedReviews } from "@/lib/reviews";

const picks = ["seed-r1", "seed-r4", "seed-r7", "seed-r13"].map((id) => seedReviews.find((r) => r.id === id)!).filter(Boolean);

export default function LatestReviews() {
  return (
    <section className="mt-10">
      <SectionHeading title="Kata pembeli CGI Sports" subtitle="Ulasan dari pesanan yang sudah diterima" href="/toko?tab=ulasan" linkLabel="Semua ulasan" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {picks.map((r) => {
          const hash = [...r.name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
          const product = products.find((p) => p.slug === r.productSlug);
          return (
            <Link key={r.id} href={`/products/${r.productSlug}#ulasan`} className="group flex flex-col rounded-xl border border-line bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-hover">
              <div className="flex items-center gap-2.5">
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-accent/60">
                  <Image src={`/avatars/avatar-${(hash % 8) + 1}.webp`} alt={`Foto profil ${r.name}`} fill sizes="40px" unoptimized className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-ink group-hover:text-brand-ontint">{r.name}</span>
                  <span className="block text-[11px] text-muted">{r.city}</span>
                </span>
                <span className="ml-auto"><Stars value={r.rating} size="h-3.5 w-3.5" /></span>
              </div>
              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/80">“{r.text}”</p>
              <div className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 font-bold text-brand-ontint ring-1 ring-inset ring-accent/30">
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 13 4 4L19 7" /></svg>
                  Terverifikasi
                </span>
                <span className="truncate text-muted">{product?.name ?? "Produk CGI Sports"}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
