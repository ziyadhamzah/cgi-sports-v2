"use client";
import { useEffect, useState } from "react";

const KEY = "cgi-sports.newsletter.v1";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]); } catch {}
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!value || !/^\S+@\S+\.\S+$/.test(value)) return;
    const next = saved.includes(value) ? saved : [...saved, value];
    setSaved(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setDone(true);
    setEmail("");
  };

  return (
    <section className="mt-12 overflow-hidden rounded-lg bg-inverse text-inverse-fg">
      <div className="relative flex flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10">
        <span className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand/25 blur-3xl" />
        <div className="relative min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-widest text-white/60">Buletin CGI Sports</p>
          <h2 className="mt-2 text-xl font-black sm:text-2xl">Promo dan panduan olahraga, langsung ke emailmu</h2>
          <p className="mt-2 max-w-xl text-sm text-white/70">Daftar untuk mendapatkan info diskon, event komunitas, dan tips latihan pilihan kami.</p>
        </div>
        <form onSubmit={submit} className="relative w-full sm:max-w-md">
          {done ? (
            <p className="rounded-sm bg-white/10 px-4 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20" role="status">Terima kasih! Email kamu sudah terdaftar.</p>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="sr-only" htmlFor="newsletter-email">Alamat email</label>
              <input
                id="newsletter-email" type="email" required value={email}
                onChange={(e) => { setEmail(e.target.value); setDone(false); }}
                placeholder="nama@email.com"
                className="h-11 min-w-0 flex-1 rounded-sm bg-surface px-3 text-sm text-ink outline-none placeholder:text-muted"
              />
              <button type="submit" className="btn-primary h-11 shrink-0 px-6 text-sm">Daftar</button>
            </div>
          )}
          <p className="mt-2 text-[11px] text-white/50">Demo: alamat email disimpan di perangkat ini saja.</p>
        </form>
      </div>
    </section>
  );
}
