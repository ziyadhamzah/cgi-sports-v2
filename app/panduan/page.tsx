import type { Metadata } from "next";
import Link from "next/link";
import { articles } from "@/lib/content";
import { products } from "@/lib/products";
import ProductImage from "@/components/ProductImage";

export const metadata: Metadata = { title: "Panduan & Tips" };

const shoeSizes = [
  { eu: "39", cm: "24,5", us: "6,5" },
  { eu: "40", cm: "25,0", us: "7" },
  { eu: "41", cm: "26,0", us: "8" },
  { eu: "42", cm: "26,5", us: "8,5" },
  { eu: "43", cm: "27,5", us: "9,5" },
  { eu: "44", cm: "28,0", us: "10" },
];

export default function PanduanPage() {
  return (
    <div className="bg-paper">
      <div className="bg-gradient-to-b from-brand to-brand-dark text-white">
        <div className="shell py-12 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-white/70">Pusat pengetahuan</p>
          <h1 className="mt-2 text-3xl font-black sm:text-4xl">Panduan & tips olahraga</h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85">Panduan ukuran, perawatan perlengkapan, dan tips latihan supaya kamu lebih siap sebelum membeli.</p>
        </div>
      </div>

      <div className="shell py-10">
        <section className="rounded-lg bg-surface p-5 shadow-card sm:p-7">
          <h2 className="text-lg font-bold">Panduan ukuran sepatu</h2>
          <p className="mt-1 text-sm text-muted">Ukur panjang kaki dari tumit sampai jari terpanjang, lalu sesuaikan dengan tabel berikut.</p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="border-b border-line text-muted"><tr><th className="py-2 pr-4 font-medium">EU</th><th className="py-2 pr-4 font-medium">Panjang kaki (cm)</th><th className="py-2 font-medium">US</th></tr></thead>
              <tbody className="divide-y divide-line">
                {shoeSizes.map((s) => <tr key={s.eu}><td className="py-2.5 pr-4 font-semibold">{s.eu}</td><td className="py-2.5 pr-4">{s.cm}</td><td className="py-2.5">{s.us}</td></tr>)}
              </tbody>
            </table>
          </div>
          <Link href="/products?kategori=Lari" className="btn-primary mt-5 h-10 px-5 text-sm">Lihat sepatu lari</Link>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-bold">Semua panduan</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => {
              const cover = products.find((p) => p.art === a.art) ?? products[0];
              return (
                <Link key={a.slug} href={`/panduan/${a.slug}`} className="group overflow-hidden rounded-lg border border-line bg-surface shadow-card transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-hover">
                  <div className="h-40 overflow-hidden bg-brand-50"><div className="h-full w-full transition-transform duration-500 group-hover:scale-105"><ProductImage slug={cover.slug} /></div></div>
                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-brand-ontint">{a.category}</p>
                    <h3 className="mt-2 text-base font-bold leading-snug text-ink group-hover:text-brand-ontint">{a.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{a.excerpt}</p>
                    <p className="mt-3 text-xs text-muted">{a.date} · {a.minutes} menit baca</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
