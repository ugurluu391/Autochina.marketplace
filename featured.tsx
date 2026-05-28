import { SectionHead } from "./section-head";
import { ProductCard } from "@/components/marketplace/product-card";
import { MOCK_PRODUCTS } from "@/data/mock";

export function Featured() {
  return (
    <section className="relative z-10 max-w-[1180px] mx-auto px-5 py-14">
      <SectionHead eyebrow="Seçilmiş hissələr" title="Populyar ehtiyat hissələri" />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-5">
        {MOCK_PRODUCTS.slice(0, 8).map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
