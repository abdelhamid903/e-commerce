import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { ProductsPageFallback } from "@/features/storefront/products/products-page";
import { CategoryProductsPageData } from "@/features/storefront/categories/category-products-page";

export default async function Page({ params }: PageProps<"/[locale]/categories/[id]">) {
  const { locale, id } = await params;
  if (!hasLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const categoryLabels = {
    ...dictionary.categoriesPage,
    home: dictionary.navigation.home,
  };
  const fallbackLabels = {
    title: dictionary.categoriesPage.title,
    description: dictionary.categoriesPage.detailsDescription,
    showingProducts: dictionary.shopPage.showingProducts,
    empty: dictionary.shopPage.empty,
    home: dictionary.navigation.home,
  };

  return (
    <Suspense fallback={<ProductsPageFallback labels={fallbackLabels} />}>
      <CategoryProductsPageData
        locale={locale}
        id={id}
        labels={categoryLabels}
        productLabels={{ showingProducts: dictionary.shopPage.showingProducts }}
      />
    </Suspense>
  );
}
