import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/highlights";
import SectionHeading from "./SectionHeading";

export default function ServicesSection() {
  return (
    <section className="mt-10">
      <SectionHeading title="Lebih dari sekadar belanja" subtitle="Layanan pendukung supaya latihanmu makin mudah" href="/bantuan" linkLabel="Semua layanan" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <Link key={s.title} href={s.href} className="group overflow-hidden rounded-lg border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-hover">
            <div className="relative h-36 overflow-hidden bg-brand-50">
              <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-accent">{s.tag}</span>
            </div>
            <div className="p-4">
              <h3 className="text-sm font-bold text-ink group-hover:text-brand-ontint">{s.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">{s.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-ontint">
                Pelajari lebih lanjut
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
