import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { BrandsPageData, BrandsPageFallback } from "@/features/storefront/brands/brands-page";

export default async function Page({ params }: PageProps<"/[locale]/brands">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const labels = { ...dictionary.brandsPage, home: dictionary.navigation.home };

  return (
    <Suspense fallback={<BrandsPageFallback labels={labels} />}>
      <BrandsPageData locale={locale} labels={labels} />
    </Suspense>
  );
}
