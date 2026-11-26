import Link from "next/link";
import { products } from "@/lib/products";
import { brandProfiles } from "@/lib/content";
import SectionHeading from "./SectionHeading";

export default function BrandStrip() {
  return (
    <section className="mt-10">
      <SectionHeading title="Merek pilihan kami" subtitle="Lini produk CGI Sports untuk tiap kebutuhan latihan" href="/merek" linkLabel="Semua merek" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {brandProfiles.map((b) => {
          const count = products.filter((p) => p.brand === b.name).length;
          return (
            <Link
              key={b.name}
              href={`/products?merek=${encodeURIComponent(b.name)}`}
              className="group flex flex-col items-center rounded-lg border border-line bg-surface px-3 py-5 text-center shadow-card transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-hover"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-black text-white" style={{ backgroundColor: b.color }}>
                {b.name.replace("CGI ", "").slice(0, 2).toUpperCase()}
              </span>
              <span className="mt-3 text-sm font-bold text-ink group-hover:text-brand-ontint">{b.name}</span>
              <span className="mt-0.5 text-[11px] text-muted">{count} produk</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
