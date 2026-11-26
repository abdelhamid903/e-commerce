import type { Locale } from "@/i18n/config";
import type { StoreProduct } from "../types";
import { ProductCard } from "@/components/storefront/product-card";
export function FeaturedProducts({
  locale,
  title,
  products,
}: {
  locale: Locale;
  title: string;
  products: StoreProduct[];
}) {
  return (
    <section className="mx-auto w-full max-w-[1800px] px-4 pb-14 sm:px-6 md:pb-16 lg:px-10 2xl:px-16">
      <div className="mb-6">
        <h2 className="text-xl font-bold md:text-2xl">{title}</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
        {products.map((product, index) => (
          <ProductCard
            key={product.id ?? product.name + index}
            locale={locale}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

export function FeaturedProductsFallback({ title }: { title: string }) {
  return (
    <section className="mx-auto w-full max-w-[1800px] px-4 pb-14 sm:px-6 md:pb-16 lg:px-10 2xl:px-16" aria-busy="true">
      <div className="mb-6 h-8 w-48 animate-pulse rounded bg-muted" aria-label={title} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[repeat(auto-fill,minmax(220px,1fr))]">
        <div className="h-[390px] animate-pulse rounded-xl border border-border bg-muted" />
      </div>
    </section>
  );
}
