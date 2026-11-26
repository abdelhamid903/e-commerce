import Link from "next/link";
import { Package } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getProducts } from "@/api/products";
import { ProductCard } from "@/components/storefront/product-card";
import type { StoreProduct } from "@/features/storefront/home/types";

export type ProductsPageLabels = {
  title: string;
  description: string;
  showingProducts: string;
  empty: string;
  home: string;
};

export function ProductsPage({
  locale,
  labels,
  products,
  bannerImage,
}: {
  locale: Locale;
  labels: ProductsPageLabels;
  products: StoreProduct[];
  bannerImage?: string;
}) {
  const count = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG").format(products.length);

  return (
    <>
      <section className="bg-gradient-to-r from-[#13a849] to-[#48d879] text-white">
        <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 2xl:px-16">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-white/80">
            <Link href={`/${locale}`} className="transition hover:text-white">{labels.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-white">{labels.title}</span>
          </nav>
          <div className="flex items-center gap-5">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/15 shadow-lg backdrop-blur-sm">
              {bannerImage ? <img src={bannerImage} alt="" className="size-full rounded-2xl object-cover" /> : <Package size={30} strokeWidth={2.2} />}
            </span>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{labels.title}</h1>
              <p className="mt-1 text-sm text-white/90 sm:text-base">{labels.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 2xl:px-16">
        <p className="mb-6 text-sm text-muted-foreground">
          {labels.showingProducts.replace("{count}", count)}
        </p>
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product, index) => (
              <ProductCard key={product.id ?? product.name + index} locale={locale} product={product} compact />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-border bg-card px-5 py-12 text-center text-muted-foreground">
            {labels.empty}
          </p>
        )}
      </section>
    </>
  );
}

export function ProductsPageFallback({ labels }: { labels: ProductsPageLabels }) {
  return (
    <>
      <section className="bg-gradient-to-r from-[#13a849] to-[#48d879] text-white">
        <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 2xl:px-16">
          <div className="mb-6 h-5 w-40 animate-pulse rounded bg-white/25" />
          <div className="flex items-center gap-5">
            <span className="grid size-16 place-items-center rounded-2xl bg-white/15"><Package size={30} /></span>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold sm:text-4xl">{labels.title}</h1>
              <p className="text-sm text-white/90 sm:text-base">{labels.description}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 2xl:px-16" aria-busy="true">
        <div className="mb-6 h-5 w-36 animate-pulse rounded bg-muted" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }, (_, index) => <div key={index} className="h-[350px] animate-pulse rounded-xl border border-border bg-muted" />)}
        </div>
      </section>
    </>
  );
}

export async function ProductsPageData({ locale, labels }: { locale: Locale; labels: ProductsPageLabels }) {
  const products = await getProducts(locale).catch((error: unknown) => {
    console.error("Could not load shop products from the API:", error);
    return [];
  });

  return <ProductsPage locale={locale} labels={labels} products={products} />;
}
