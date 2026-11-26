import type { Locale } from "@/i18n/config";
import { getProducts } from "@/api/products";
import { FeaturedProducts } from "./featured-products";
import type { StoreProduct } from "../types";

export async function FeaturedProductsLoader({
  locale,
  title,
  fallbackProducts,
}: {
  locale: Locale;
  title: string;
  fallbackProducts: StoreProduct[];
}) {
  const products = await getProducts(locale).catch((error: unknown) => {
    console.error("Could not load products from the API:", error);
    return fallbackProducts;
  });

  return <FeaturedProducts locale={locale} title={title} products={products} />;
}
