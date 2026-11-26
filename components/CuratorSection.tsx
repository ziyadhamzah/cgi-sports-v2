import Image from "next/image";
import Link from "next/link";
import { curators } from "@/lib/highlights";
import SectionHeading from "./SectionHeading";

export default function CuratorSection() {
  return (
    <section className="mt-10">
      <SectionHeading title="Toko pilihan CGI Sports" subtitle="Kurator yang kami percaya untuk tiap kebutuhan olahraga" href="/toko" linkLabel="Kunjungi toko" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {curators.map((c) => (
          <Link key={c.name} href="/toko" className="group flex items-center gap-3 rounded-lg border border-line bg-surface p-3.5 shadow-card transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-hover">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-brand-50 ring-1 ring-inset ring-line">
              <Image src={c.image} alt={c.name} fill sizes="56px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold text-ink group-hover:text-brand-ontint">{c.name}</span>
              <span className="mt-0.5 block truncate text-[11px] text-muted">{c.focus}</span>
              <span className="mt-1.5 flex items-center gap-2 text-[11px]">
                <span className="rounded-full bg-brand-light px-2 py-0.5 font-semibold text-brand-ontint">{c.products} produk</span>
                <span className="font-semibold text-ink/70">★ {c.rating}</span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
