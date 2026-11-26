import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { ProductsPageData, ProductsPageFallback } from "@/features/storefront/products/products-page";

export default async function Page({ params }: PageProps<"/[locale]/products">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const labels = { ...dictionary.shopPage, home: dictionary.navigation.home };

  return (
    <Suspense fallback={<ProductsPageFallback labels={labels} />}>
      <ProductsPageData locale={locale} labels={labels} />
    </Suspense>
  );
}
