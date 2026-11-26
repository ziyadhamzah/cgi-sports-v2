import ProductGallery from "@/components/ProductGallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import { rupiah } from "@/lib/format";
import ProductGrid from "@/components/ProductGrid";
import ProductReviews from "@/components/ProductReviews";
import ProductRatingSummary from "@/components/ProductRatingSummary";
import { store } from "@/lib/reviews";
import AddToCart from "./AddToCart";
import RecentTrack from "@/components/RecentTrack";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();
  const related = products.filter((x) => x.category === p.category && x.id !== p.id);
  const more = (related.length >= 4 ? related : [...related, ...products.filter((x) => x.category !== p.category)]).slice(0, 4);
  const off = p.basePrice > p.price ? Math.round((1 - p.price / p.basePrice) * 100) : 0;
  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <RecentTrack slug={p.slug} />
      <div className="rounded-sm bg-surface p-4 shadow-card sm:p-6">
        <p className="text-sm text-muted">
          <Link href="/" className="hover:text-brand-ontint">Beranda</Link> &nbsp;/&nbsp;
          <Link href={`/products?kategori=${p.category}`} className="hover:text-brand-ontint"> {p.category}</Link> &nbsp;/&nbsp; {p.name}
        </p>
        <div className="mt-4 grid gap-8 md:grid-cols-2">
          <div>
            <ProductGallery p={p} />
          </div>
          <div>
            <span className="inline-block rounded-full bg-brand-light px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-ontint">{p.brand}</span>
            <h1 className="mt-2 text-2xl font-bold leading-snug">{p.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-muted">
              <ProductRatingSummary slug={p.slug} />
              <span>|</span>
              <span>{p.sold.toLocaleString("id-ID")} terjual</span>
              <span>|</span>
              <span>Stok {p.stock > 0 ? p.stock : "habis"}</span>
            </div>

            <div className="mt-4 rounded-sm bg-paper p-4">
              <div className="flex flex-wrap items-baseline gap-3">
                <p className="text-3xl font-bold text-brand-ontint">{rupiah(p.price)}</p>
                {off > 0 && <p className="text-sm text-muted line-through">{rupiah(p.basePrice)}</p>}
                {off > 0 && <span className="rounded-sm bg-brand px-1.5 py-0.5 text-xs font-bold text-white">-{off}%</span>}
              </div>
            </div>

            <p className="mt-5 max-w-prose leading-relaxed text-muted">{p.description}</p>

            <div className="mt-5 flex items-center gap-3 rounded-sm border border-line p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-light text-brand-ontint">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><path d="M3 6h18M16 10a4 4 0 0 1-8 0" /></svg>
              </span>
              <div className="min-w-0 flex-1">
                <Link href="/toko" className="block truncate font-medium hover:text-brand-ontint">{store.name}</Link>
                <p className="text-xs text-muted">{store.itemsSold.toLocaleString("id-ID")} barang terjual</p>
              </div>
              <Link href="/toko" className="shrink-0 rounded-sm border border-brand px-3 py-1.5 text-xs font-semibold text-brand-ontint transition-colors hover:bg-brand hover:text-white">Lihat toko</Link>
            </div>

            <div className="mt-3">
              <Link href="/chat" className="inline-flex items-center gap-2 rounded-sm border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brand hover:text-brand-ontint">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1-4.2a8.4 8.4 0 0 1-.9-3.9A8.4 8.4 0 0 1 11.5 3a8.4 8.4 0 0 1 9.5 8.5z" /></svg>
                Chat penjual
              </Link>
            </div>

            <AddToCart p={p} />
            <p className="mt-3 text-xs text-muted">
              Ragu soal ukuran? <Link href="/panduan" className="font-semibold text-brand-ontint hover:underline">Baca panduan ukuran</Link>
            </p>
            <div className="mt-8 border-t border-line pt-5 text-sm text-muted">
              <p className="font-medium text-ink">Pengiriman</p>
              <p className="mt-1">Dikemas dalam 1–2 hari kerja. Estimasi tiba 2–4 hari (Reguler), 4–7 hari (Ekonomi), atau hari ini untuk Same Day di Jabodetabek.</p>
            </div>
          </div>
        </div>
      </div>

      <ProductReviews p={p} />

      <section className="mt-4 rounded-sm bg-surface p-4 shadow-card">
        <h2 className="mb-4 text-lg font-bold">Produk lain yang mungkin cocok</h2>
        <ProductGrid items={more} />
      </section>
    </div>
  );
}
