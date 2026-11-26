import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { CategoriesPageData, CategoriesPageFallback } from "@/features/storefront/categories/categories-page";

export default async function Page({ params }: PageProps<"/[locale]/categories">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const labels = { ...dictionary.categoriesPage, home: dictionary.navigation.home };

  return (
    <Suspense fallback={<CategoriesPageFallback labels={labels} />}>
      <CategoriesPageData locale={locale} labels={labels} />
    </Suspense>
  );
}
