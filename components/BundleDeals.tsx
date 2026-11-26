import Image from "next/image";
import Link from "next/link";
import { bundles } from "@/lib/highlights";
import SectionHeading from "./SectionHeading";

export default function BundleDeals() {
  return (
    <section className="mt-10">
      <SectionHeading title="Paket hemat siap pakai" subtitle="Belanja beberapa barang sekaligus dengan harga bundling" href="/products" linkLabel="Semua produk" />
      <div className="grid gap-3 md:grid-cols-3">
        {bundles.map((b) => {
          const off = Math.round((1 - b.price / b.normal) * 100);
          return (
            <Link key={b.title} href={b.href} className="group relative overflow-hidden rounded-xl border border-line bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-hover">
              <div className="relative h-40 overflow-hidden bg-brand-50">
                <Image src={b.image} alt={b.title} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-black text-brand-ink">Hemat {off}%</span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-black text-ink group-hover:text-brand-ontint">{b.title}</h3>
                <p className="mt-1 text-xs text-muted">{b.subtitle}</p>
                <ul className="mt-3 space-y-1">
                  {b.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-ink/75">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-brand-ontint" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12 4 4L19 6" /></svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex items-end justify-between border-t border-line pt-3">
                  <div>
                    <p className="text-lg font-black text-brand-ontint">Rp{b.price.toLocaleString("id-ID")}</p>
                    <p className="text-[11px] text-muted line-through">Rp{b.normal.toLocaleString("id-ID")}</p>
                  </div>
                  <span className="btn-primary h-9 px-4 text-xs">Lihat paket</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
