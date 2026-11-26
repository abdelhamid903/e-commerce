import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Tags } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getBrands, type StoreBrand } from "@/api/brands";

export type BrandsPageLabels = {
  title: string;
  description: string;
  home: string;
  viewProducts: string;
  empty: string;
};

export function BrandsPage({ locale, labels, brands }: {
  locale: Locale;
  labels: BrandsPageLabels;
  brands: StoreBrand[];
}) {
  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"}>
      <section className="bg-gradient-to-r from-[#7338c8] via-[#883fd2] to-[#a044dc] text-white">
        <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 2xl:px-16">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-white/80">
            <Link href={`/${locale}`} className="transition hover:text-white">{labels.home}</Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-white">{labels.title}</span>
          </nav>
          <div className="flex items-center gap-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-white/20 bg-white/15 shadow-lg backdrop-blur-sm sm:size-16">
              <Tags size={28} strokeWidth={2.1} />
            </span>
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{labels.title}</h1>
              <p className="mt-1 text-sm text-white/90 sm:text-base">{labels.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1920px] px-4 py-6 sm:px-6 sm:py-8 lg:px-5" aria-label={labels.title}>
        {brands.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5 2xl:gap-7">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/${locale}/brands/${brand.id}`}
                className="group flex min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#e8ebee] bg-white p-3 shadow-[0_1px_4px_#172b4d12] transition duration-200 hover:-translate-y-1 hover:border-[#16a34a]/30 hover:shadow-[0_10px_28px_#172b4d18] sm:p-4"
              >
                <span className="relative block aspect-[1.32] w-full overflow-hidden rounded-[14px] bg-[#f5f6f7] p-4 sm:p-5">
                  <img src={brand.image} alt={brand.name} loading="lazy" className="size-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]" />
                  <span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 text-[#16a34a] opacity-0 shadow-sm transition-opacity group-hover:opacity-100" aria-hidden="true">
                    <BadgeCheck size={16} />
                  </span>
                </span>
                <span className="flex min-h-[84px] flex-1 flex-col items-center justify-center gap-2 px-1 py-4 text-center">
                  <span className="line-clamp-1 text-base font-semibold text-[#17212b] sm:text-lg">{brand.name}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#16a34a]">
                    {labels.viewProducts}
                    <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-border bg-card px-5 py-12 text-center text-muted-foreground">{labels.empty}</p>
        )}
      </section>
    </main>
  );
}

export function BrandsPageFallback({ labels }: { labels: BrandsPageLabels }) {
  return (
    <main aria-busy="true">
      <section className="bg-gradient-to-r from-[#7338c8] via-[#883fd2] to-[#a044dc] text-white">
        <div className="mx-auto max-w-[1800px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 2xl:px-16">
          <div className="mb-6 h-5 w-40 animate-pulse rounded bg-white/25" />
          <div className="flex items-center gap-5"><span className="grid size-14 place-items-center rounded-2xl bg-white/15 sm:size-16"><Tags size={28} /></span><div><h1 className="text-3xl font-bold sm:text-4xl">{labels.title}</h1><p className="mt-1 text-sm text-white/90 sm:text-base">{labels.description}</p></div></div>
        </div>
      </section>
      <section className="mx-auto w-full max-w-[1920px] px-4 py-6 sm:px-6 sm:py-8 lg:px-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">
          {Array.from({ length: 10 }, (_, index) => <div key={index} className="rounded-[20px] border border-border bg-white p-3 shadow-sm sm:p-4"><div className="aspect-[1.32] animate-pulse rounded-[14px] bg-muted" /><div className="mx-auto mb-2 mt-5 h-5 w-2/3 animate-pulse rounded bg-muted" /><div className="mx-auto h-4 w-1/2 animate-pulse rounded bg-muted" /></div>)}
        </div>
      </section>
    </main>
  );
}

export async function BrandsPageData({ locale, labels }: { locale: Locale; labels: BrandsPageLabels }) {
  const brands = await getBrands().catch((error: unknown) => {
    console.error("Could not load brands from the API:", error);
    return [];
  });
  return <BrandsPage locale={locale} labels={labels} brands={brands} />;
}
