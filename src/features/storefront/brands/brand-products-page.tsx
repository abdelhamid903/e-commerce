import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { getBrandById } from "@/api/brands";
import { getProducts } from "@/api/products";
import { ProductsPage } from "@/features/storefront/products/products-page";
import type { BrandsPageLabels } from "./brands-page";

export async function BrandProductsPageData({ locale, id, labels, productLabels }: {
  locale: Locale;
  id: string;
  labels: BrandsPageLabels & { detailsDescription: string };
  productLabels: { showingProducts: string; empty: string };
}) {
  const brand = await getBrandById(id).catch((error: unknown) => {
    console.error("Could not load brand from the API:", error);
    return null;
  });

  if (!brand) notFound();

  const products = await getProducts(locale, undefined, brand.id).catch((error: unknown) => {
    console.error("Could not load brand products from the API:", error);
    return [];
  });

  return (
    <ProductsPage
      locale={locale}
      labels={{
        title: brand.name,
        description: labels.detailsDescription,
        showingProducts: productLabels.showingProducts,
        empty: productLabels.empty,
        home: labels.home,
      }}
      products={products}
      bannerImage={brand.image}
    />
  );
}
