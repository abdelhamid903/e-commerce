import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { StoreHeader } from "@/components/layout/store-header";
import { StoreHeaderData } from "@/components/layout/store-header-data";
import { StoreFooter } from "@/components/layout/store-footer";
import { StoreToaster } from "@/components/storefront/store-toaster";

export default async function StoreLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const headerProps = {
    locale,
    labels: dictionary.navigation,
    allCategoriesLabel: dictionary.categoriesPage.title,
    categoryNames: dictionary.categoriesPage.categoryNames,
  };

  return (
    <>
      <StoreToaster />
      <Suspense fallback={<StoreHeader {...headerProps} categories={[]} />}>
        <StoreHeaderData
          locale={locale}
          labels={dictionary.navigation}
          categoryLabels={dictionary.categoriesPage}
        />
      </Suspense>
      <main>{children}</main>
      <StoreFooter locale={locale} content={dictionary.footer} />
    </>
  );
}
