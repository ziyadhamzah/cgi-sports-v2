"use client";
import { useReviews } from "@/lib/review-store";
import { ratingSummary } from "@/lib/reviews";
import Stars from "./Stars";

export default function ProductRatingSummary({ slug }: { slug: string }) {
  const { bySlug, ready } = useReviews();

  if (!ready) {
    return <span className="inline-block h-5 w-40 animate-pulse rounded-sm bg-line" aria-hidden />;
  }

  const summary = ratingSummary(bySlug(slug));

  if (summary.total === 0) {
    return (
      <a href="#ulasan" className="inline-flex items-center gap-1.5 text-muted hover:text-brand-ontint">
        <Stars value={0} size="h-4 w-4" />
        <span>Belum ada ulasan</span>
      </a>
    );
  }

  return (
    <a
      href="#ulasan"
      title={`${summary.recommend}% pembeli merekomendasikan produk ini`}
      className="group inline-flex items-center gap-2 rounded-full bg-brand-50 px-2.5 py-1 ring-1 ring-inset ring-accent/25 transition-all hover:ring-accent/60"
    >
      <Stars value={summary.avg} size="h-4 w-4" />
      <span className="font-black text-brand-ontint">{summary.avg.toFixed(1)}</span>
      <span className="text-muted underline-offset-2 group-hover:text-brand-ontint group-hover:underline">
        ({summary.total} ulasan)
      </span>
      <span className="rounded-full bg-accent/20 px-1.5 py-0.5 text-[10px] font-bold text-brand-ontint">{summary.recommend}% suka</span>
    </a>
  );
}
