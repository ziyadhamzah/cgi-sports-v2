import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/content";
import { products } from "@/lib/products";
import ProductImage from "@/components/ProductImage";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = articles.find((a) => a.slug === params.slug);
  return { title: article?.title ?? "Panduan tidak ditemukan", description: article?.excerpt };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();
  const cover = products.find((p) => p.art === article.art) ?? products[0];
  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <p className="text-sm text-muted">
        <Link href="/" className="hover:text-brand-ontint">Beranda</Link> &nbsp;/&nbsp;
        <Link href="/panduan" className="hover:text-brand-ontint">Panduan</Link> &nbsp;/&nbsp; {article.title}
      </p>

      <article className="mt-4 overflow-hidden rounded-lg bg-surface shadow-card">
        <div className="h-56 overflow-hidden bg-brand-50 sm:h-72"><ProductImage slug={cover.slug} /></div>
        <div className="px-5 py-7 sm:px-10 sm:py-10">
          <p className="text-xs font-bold uppercase tracking-wide text-brand-ontint">{article.category}</p>
          <h1 className="mt-2 text-2xl font-black leading-snug sm:text-3xl">{article.title}</h1>
          <p className="mt-3 text-sm text-muted">{article.date} · {article.minutes} menit baca</p>
          <p className="mt-5 text-base font-medium leading-relaxed text-ink/80">{article.excerpt}</p>
          <div className="mt-6 space-y-4 border-t border-line pt-6 text-sm leading-relaxed text-muted">
            {article.body.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
          <div className="mt-8 flex flex-wrap gap-3 rounded-md bg-brand-50 p-5">
            <Link href="/products" className="btn-primary h-11 px-6 text-sm">Lihat semua produk</Link>
            <Link href="/panduan" className="btn-outline h-11 px-6 text-sm">Panduan lainnya</Link>
          </div>
        </div>
      </article>

      <section className="mt-8">
        <h2 className="text-lg font-bold">Baca juga</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {related.map((a) => (
            <Link key={a.slug} href={`/panduan/${a.slug}`} className="rounded-lg border border-line bg-surface p-4 shadow-card transition-colors hover:border-brand/40">
              <p className="text-[11px] font-bold uppercase tracking-wide text-brand-ontint">{a.category}</p>
              <p className="mt-2 text-sm font-bold leading-snug text-ink hover:text-brand-ontint">{a.title}</p>
              <p className="mt-2 text-xs text-muted">{a.minutes} menit baca</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
