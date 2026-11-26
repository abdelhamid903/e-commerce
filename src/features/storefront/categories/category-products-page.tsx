import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { getCategoryById } from "@/api/categories";
import { getProducts } from "@/api/products";
import { ProductsPage } from "@/features/storefront/products/products-page";
import type { CategoriesPageLabels } from "./categories-page";

export async function CategoryProductsPageData({
  locale,
  id,
  labels,
  productLabels,
}: {
  locale: Locale;
  id: string;
  labels: CategoriesPageLabels;
  productLabels: { showingProducts: string };
}) {
  const category = await getCategoryById(id).catch((error: unknown) => {
    console.error("Could not load category from the API:", error);
    return null;
  });

  if (!category) notFound();

  const products = await getProducts(locale, category.id).catch((error: unknown) => {
    console.error("Could not load category products from the API:", error);
    return [];
  });
  const name = labels.categoryNames[category.slug] ?? category.name;

  return (
    <ProductsPage
      locale={locale}
      labels={{
        title: name,
        description: labels.detailsDescription,
        showingProducts: productLabels.showingProducts,
        empty: labels.empty,
        home: labels.home,
      }}
      products={products}
      bannerImage={category.image}
    />
  );
}
