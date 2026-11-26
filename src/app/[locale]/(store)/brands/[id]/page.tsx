import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { ProductsPageFallback } from "@/features/storefront/products/products-page";
import { BrandProductsPageData } from "@/features/storefront/brands/brand-products-page";

export default async function Page({ params }: PageProps<"/[locale]/brands/[id]">) {
  const { locale, id } = await params;
  if (!hasLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const brandLabels = { ...dictionary.brandsPage, home: dictionary.navigation.home };
  const fallbackLabels = {
    title: dictionary.brandsPage.title,
    description: dictionary.brandsPage.detailsDescription,
    showingProducts: dictionary.shopPage.showingProducts,
    empty: dictionary.shopPage.empty,
    home: dictionary.navigation.home,
  };

  return (
    <Suspense fallback={<ProductsPageFallback labels={fallbackLabels} />}>
      <BrandProductsPageData
        locale={locale}
        id={id}
        labels={brandLabels}
        productLabels={{
          showingProducts: dictionary.shopPage.showingProducts,
          empty: dictionary.shopPage.empty,
        }}
      />
    </Suspense>
  );
}
