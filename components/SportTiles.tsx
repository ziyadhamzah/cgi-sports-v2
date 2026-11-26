import Link from "next/link";
import { products } from "@/lib/products";
import { sportTiles } from "@/lib/content";
import ProductImage from "./ProductImage";
import SectionHeading from "./SectionHeading";

export default function SportTiles() {
  return (
    <section className="mt-10">
      <SectionHeading
        title="Pilih olahragamu"
        subtitle="Semua yang kamu butuhkan, dikumpulkan dalam satu tempat"
        href="/products"
        linkLabel="Jelajahi katalog"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {sportTiles.map((s) => {
          const cover = products.find((p) => p.category === s.category);
          const count = products.filter((p) => p.category === s.category).length;
          return (
            <Link
              key={s.category}
              href={`/products?kategori=${encodeURIComponent(s.category)}`}
              className="group relative overflow-hidden rounded-lg border border-line bg-surface shadow-card transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-hover"
            >
              <div className="relative h-28 overflow-hidden bg-brand-50">
                {cover && <div className="h-full w-full transition-transform duration-500 group-hover:scale-110"><ProductImage slug={cover.slug} /></div>}
                <span className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
              </div>
              <div className="relative -mt-4 px-3 pb-4">
                <span className="inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white" style={{ backgroundColor: s.color }}>{count} produk</span>
                <h3 className="mt-2 text-sm font-bold text-ink group-hover:text-brand-ontint">{s.name}</h3>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted">{s.tagline}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
