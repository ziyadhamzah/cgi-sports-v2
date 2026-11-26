import type { Metadata } from "next";
import { events } from "@/lib/content";
import EventRegister, { EventSeats } from "@/components/EventRegister";

export const metadata: Metadata = { title: "Event & Komunitas" };

export default function EventPage() {
  return (
    <div className="bg-paper">
      <div className="bg-gradient-to-b from-brand to-brand-dark text-white">
        <div className="shell py-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">CGI Sports community</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">Event & komunitas</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85">Lari santai, turnamen, klinik skill, dan pertemuan komunitas. Pilih acara terdekat dan daftar sekarang.</p>
        </div>
      </div>

      <div className="shell grid gap-4 py-10 lg:grid-cols-2">
        {events.map((e) => (
          <section key={e.id} id={e.id} className="scroll-mt-28 rounded-lg border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-ontint">{e.category}</span>
              <span className="text-xs text-muted">{e.city}</span>
            </div>
            <h2 className="mt-4 text-lg font-bold leading-snug">{e.title}</h2>
            <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{e.description}</p>

            <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-brand-ontint" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
                <span><span className="block font-medium text-ink">{e.date}</span><span className="text-xs text-muted">{e.venue}</span></span>
              </div>
              <div className="flex items-start gap-2">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-brand-ontint" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 22s8-6.2 8-12a8 8 0 1 0-16 0c0 5.8 8 12 8 12z" /><circle cx="12" cy="10" r="2.6" /></svg>
                <span><span className="block font-medium text-ink">{e.city}</span><span className="text-xs text-muted">Kuota {e.capacity} peserta</span></span>
              </div>
            </div>

            <EventSeats count={e.participants} capacity={e.capacity} />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <p className="text-sm font-bold text-brand-ontint">{e.fee === 0 ? "Gratis" : `Rp${e.fee.toLocaleString("id-ID")} / peserta`}</p>
              <EventRegister eventId={e.id} fee={e.fee} />
            </div>
            <p className="mt-2 text-[11px] text-muted">Pendaftaran pada demo ini disimpan di perangkat Anda saja.</p>
          </section>
        ))}
      </div>
    </div>
  );
}
