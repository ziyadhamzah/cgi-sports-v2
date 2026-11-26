import Image from "next/image";
import { testimonials } from "@/lib/content";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  return (
    <section className="mt-10">
      <SectionHeading title="Kata para pegiat olahraga" subtitle="Cerita dari pelanggan yang sudah merasakan produknya" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="rounded-lg border border-line bg-surface p-4 shadow-card">
            <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${t.rating} dari 5 bintang`}>
              {Array.from({ length: t.rating }, (_, i) => (
                <svg key={i} viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="m12 17.3-6.2 3.7 1.7-7L2 9.2l7.1-.6L12 2l2.9 6.6 7.1.6-5.5 4.8 1.7 7z" /></svg>
              ))}
            </div>
            <blockquote className="mt-3 text-sm leading-relaxed text-ink/80">“{t.text}”</blockquote>
            <figcaption className="mt-4 flex items-center gap-2 border-t border-line pt-3">
              <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full bg-brand-light ring-2 ring-accent/60">
                <Image src={`/avatars/avatar-${([...t.name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 8) + 1}.webp`} alt={`Foto profil ${t.name}`} fill sizes="36px" unoptimized className="object-cover" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-semibold text-ink">{t.name}</span>
                <span className="block text-[11px] text-muted">{t.city} · {t.sport}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
