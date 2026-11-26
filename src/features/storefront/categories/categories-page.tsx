import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getCategories, type StoreCategory } from "@/api/categories";

export type CategoriesPageLabels = {
  title: string;
  description: string;
  detailsDescription: string;
  empty: string;
  home: string;
  categoryNames: Record<string, string>;
};

export function CategoriesPage({
  locale,
  labels,
  categories,
}: {
  locale: Locale;
  labels: CategoriesPageLabels;
  categories: StoreCategory[];
}) {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 py-6 sm:px-6 sm:py-7 lg:px-5" dir={locale === "ar" ? "rtl" : "ltr"}>
      <h1 className="sr-only">{labels.title}</h1>
      {categories.length ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-7">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/${locale}/categories/${category.id}`}
              className="group flex min-w-0 flex-col rounded-[22px] border border-[#e8ebee] bg-white p-4 shadow-[0_1px_3px_#172b4d12] transition duration-200 hover:-translate-y-1 hover:shadow-[0_8px_24px_#172b4d18] sm:p-5"
            >
              <span className="relative block aspect-square w-full overflow-hidden rounded-[16px] bg-[#f4f5f6]">
                <img
                  src={category.image}
                  alt=""
                  loading="lazy"
                  className="size-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </span>
              <span className="px-1 pb-2 pt-5 text-center text-base font-semibold text-[#17212b] sm:text-lg">
                {labels.categoryNames[category.slug] ?? category.name}
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-border bg-card px-5 py-12 text-center text-muted-foreground">
          {labels.empty}
        </p>
      )}
    </section>
  );
}

export function CategoriesPageFallback({ labels }: { labels: CategoriesPageLabels }) {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-4 py-6 sm:px-6 sm:py-7 lg:px-5" aria-busy="true">
      <h1 className="sr-only">{labels.title}</h1>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-7">
        {Array.from({ length: 10 }, (_, index) => (
          <div key={index} className="rounded-[22px] border border-border bg-white p-4 shadow-sm sm:p-5">
            <div className="aspect-square animate-pulse rounded-[16px] bg-muted" />
            <div className="mx-auto mb-2 mt-5 h-5 w-2/3 animate-pulse rounded bg-muted" />
          </div>
        ))}
      </div>
    </section>
  );
}

export async function CategoriesPageData({ locale, labels }: { locale: Locale; labels: CategoriesPageLabels }) {
  const categories = await getCategories().catch((error: unknown) => {
    console.error("Could not load categories from the API:", error);
    return [];
  });

  return <CategoriesPage locale={locale} labels={labels} categories={categories} />;
}
