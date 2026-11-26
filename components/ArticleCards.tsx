import Link from "next/link";
import { articles } from "@/lib/content";
import { products } from "@/lib/products";
import ProductImage from "./ProductImage";
import SectionHeading from "./SectionHeading";

export default function ArticleCards() {
  return (
    <section className="mt-10">
      <SectionHeading title="Panduan & tips olahraga" subtitle="Informasi singkat agar latihanmu makin efektif" href="/panduan" linkLabel="Baca semua" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((a) => {
          const cover = products.find((p) => p.art === a.art) ?? products[0];
          return (
            <Link key={a.slug} href={`/panduan/${a.slug}`} className="group flex gap-3 rounded-lg border border-line bg-surface p-3 shadow-card transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-hover">
              <span className="h-20 w-20 shrink-0 overflow-hidden rounded-sm bg-brand-50">
                <span className="block h-full w-full transition-transform duration-500 group-hover:scale-110"><ProductImage slug={cover.slug} /></span>
              </span>
              <span className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-brand-ontint">{a.category}</span>
                <span className="mt-1 block line-clamp-2 text-sm font-bold text-ink group-hover:text-brand-ontint">{a.title}</span>
                <span className="mt-1 block text-xs text-muted">{a.minutes} menit baca</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
