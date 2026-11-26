"use client";
import { useState } from "react";
import { bestSellers, newArrivals, products, type Product } from "@/lib/products";
import ProductGrid from "./ProductGrid";
import SectionHeading from "./SectionHeading";

const tabs = [
  { id: "terlaris", label: "Terlaris", items: () => bestSellers(8) },
  { id: "rating", label: "Rating tertinggi", items: () => [...products].sort((a, b) => b.rating - a.rating || b.sold - a.sold).slice(0, 8) },
  { id: "baru", label: "Produk baru", items: () => newArrivals(8) },
] as const;

export default function ProductTabs() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("terlaris");
  const items: Product[] = tabs.find((t) => t.id === active)!.items();

  return (
    <section className="mt-10">
      <SectionHeading title="Pilihan pegiat olahraga" subtitle="Produk yang paling sering dicari dan dipesan" href="/products" />
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Kategori rekomendasi">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className={`rounded-sm px-4 py-2 text-sm font-semibold transition-colors ${active === t.id ? "bg-brand text-white" : "border border-line bg-surface text-muted hover:border-brand hover:text-brand-ontint"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <ProductGrid items={items} />
    </section>
  );
}
