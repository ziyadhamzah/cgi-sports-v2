import ProductGrid from "./ProductGrid";
import SectionHeading from "./SectionHeading";
import { newArrivals } from "@/lib/products";

export default function HomeNew() {
  const items = newArrivals(4);
  if (!items.length) return null;
  return (
    <section className="mt-10">
      <SectionHeading title="Baru di CGI Sports" subtitle="Rilis terbaru, siap menemani latihanmu" href="/products?sort=terbaru" />
      <ProductGrid items={items} />
    </section>
  );
}
