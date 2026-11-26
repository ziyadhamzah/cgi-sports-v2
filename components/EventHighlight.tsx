import Link from "next/link";
import { events, siteStats } from "@/lib/content";
import SectionHeading from "./SectionHeading";

export default function EventHighlight() {
  return (
    <section className="mt-10 overflow-hidden rounded-lg border border-line bg-surface shadow-card">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-ontint">Komunitas CGI Sports</p>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-ink sm:text-xl">Event & komunitas</h2>
          <p className="mt-1 text-sm text-muted">Latihan bareng, lomba, dan pertemuan pegiat olahraga di kotamu.</p>
        </div>
        <Link href="/event" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-ontint hover:underline">
          Lihat semua event
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Link>
      </div>

      <div className="grid gap-3 p-5 md:grid-cols-3">
        {events.slice(0, 3).map((e) => (
          <Link key={e.id} href={`/event#${e.id}`} className="group rounded-md border border-line bg-paper p-4 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-card">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-semibold text-brand-ontint">{e.category}</span>
              <span className="text-[11px] text-muted">{e.participants}/{e.capacity} peserta</span>
            </div>
            <h3 className="mt-3 line-clamp-2 text-sm font-bold text-ink group-hover:text-brand-ontint">{e.title}</h3>
            <p className="mt-2 text-xs text-muted">{e.date}</p>
            <p className="text-xs text-muted">{e.city} · {e.venue}</p>
            <p className="mt-3 text-xs font-semibold text-ink">{e.fee === 0 ? "Gratis" : `Mulai Rp${e.fee.toLocaleString("id-ID")}`}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
        {siteStats.map((s) => (
          <div key={s.label} className="bg-surface px-4 py-5 text-center">
            <p className="text-xl font-black text-brand-ontint sm:text-2xl">{s.value}</p>
            <p className="mt-0.5 text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
