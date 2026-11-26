"use client";
import { useEffect, useState } from "react";

const KEY = "cgi-sports.events.v1";
const pad = (n: number) => String(n).padStart(2, "0");

export default function EventRegister({ eventId, fee }: { eventId: string; fee: number }) {
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[];
      setRegistered(ids.includes(eventId));
    } catch {}
  }, [eventId]);

  const toggle = () => {
    const next = registered ? false : true;
    setRegistered(next);
    try {
      const ids = new Set(JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]);
      if (next) ids.add(eventId); else ids.delete(eventId);
      localStorage.setItem(KEY, JSON.stringify([...ids]));
    } catch {}
  };

  return (
    <button type="button" onClick={toggle} className={registered ? "btn-soft h-10 px-5 text-sm" : "btn-primary h-10 px-5 text-sm"}>
      {registered ? "Terdaftar · batalkan" : fee === 0 ? "Daftar gratis" : `Daftar · Rp${fee.toLocaleString("id-ID")}`}
    </button>
  );
}

export function EventSeats({ count, capacity }: { count: number; capacity: number }) {
  const pct = Math.min(100, Math.round((count / capacity) * 100));
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between text-[11px] text-muted">
        <span>{count} peserta terdaftar</span>
        <span>{pad(pct)}% penuh</span>
      </div>
      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
