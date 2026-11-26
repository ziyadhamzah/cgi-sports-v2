import type { Metadata } from "next";
import Link from "next/link";
import { brandProfiles } from "@/lib/content";
import { products } from "@/lib/products";
import ProductImage from "@/components/ProductImage";

export const metadata: Metadata = { title: "Merek Pilihan" };

export default function BrandsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="rounded-lg bg-inverse px-6 py-9 text-inverse-fg">
        <p className="text-xs font-bold uppercase tracking-widest text-white/60">Katalog merek</p>
        <h1 className="mt-2 text-3xl font-black sm:text-4xl">Merek pilihan CGI Sports</h1>
        <p className="mt-3 max-w-2xl text-sm text-white/75">Setiap lini merek kami pilih berdasarkan kebutuhan olahraga yang berbeda. Telusuri produk dari merek favoritmu.</p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {brandProfiles.map((b) => {
          const items = products.filter((p) => p.brand === b.name).slice(0, 3);
          return (
            <section key={b.name} className="rounded-lg border border-line bg-surface p-5 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md text-sm font-black text-white" style={{ backgroundColor: b.color }}>
                  {b.name.replace("CGI ", "").slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold">{b.name}</h2>
                  <p className="text-sm text-muted">{b.tagline}</p>
                </div>
              </div>
              <p className="mt-3 text-xs font-semibold text-brand-ontint">{b.focus}</p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {items.map((p) => (
                  <Link key={p.id} href={`/products/${p.slug}`} className="group text-center">
                    <span className="block aspect-square overflow-hidden rounded-sm bg-brand-50">
                      <span className="block h-full w-full transition-transform duration-500 group-hover:scale-110"><ProductImage slug={p.slug} /></span>
                    </span>
                    <span className="mt-1.5 line-clamp-2 text-[11px] font-medium text-ink group-hover:text-brand-ontint">{p.name}</span>
                  </Link>
                ))}
              </div>

              <Link href={`/products?merek=${encodeURIComponent(b.name)}`} className="btn-outline mt-5 h-10 w-full text-sm">
                Lihat semua produk {b.name}
              </Link>
            </section>
          );
        })}
      </div>
    </div>
  );
}
