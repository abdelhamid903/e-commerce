import Link from "next/link";
import { notFound } from "next/navigation";
import { GetWishlistItems } from "@/lib/wishlist-api";
import { RemoveWishlistButton } from "@/components/storefront/remove-wishlist-button";
import { hasLocale } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

type DataRecord = Record<string, unknown>;

function asRecord(value: unknown): DataRecord | null {
  return typeof value === "object" && value !== null ? value as DataRecord : null;
}

function getProducts(payload: unknown): DataRecord[] {
  const root = asRecord(payload);
  const data = asRecord(root?.data);
  const candidates = [Array.isArray(payload) ? payload : null, root?.data, root?.products, data?.products];
  const list = candidates.find(Array.isArray);
  return Array.isArray(list)
    ? list.map(asRecord).filter((product): product is DataRecord => product !== null)
    : [];
}

function formatPrice(price: number, locale: Locale) {
  const formatted = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", { maximumFractionDigits: 0 }).format(price);
  return locale === "ar" ? `${formatted} جنيه` : `${formatted} EGP`;
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!hasLocale(localeParam)) notFound();

  const locale: Locale = localeParam;
  const isArabic = locale === "ar";
  let products: DataRecord[] = [];
  let hasLoadError = false;

  try {
    products = getProducts(await GetWishlistItems());
  } catch {
    hasLoadError = true;
  }

  return (
    <section dir={isArabic ? "rtl" : "ltr"} className="mx-auto min-h-[55vh] max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[#202a32] sm:text-3xl">{isArabic ? "قائمة الأمنيات" : "Wishlist"}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{isArabic ? "المنتجات اللي حفظتها هتلاقيها هنا." : "Products you save will appear here."}</p>
      </div>

      {hasLoadError ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {isArabic ? "تعذر تحميل قائمة الأمنيات. سجل الدخول وحاول مرة أخرى." : "We couldn’t load your wishlist. Sign in and try again."}
          <Link href={`/${locale}/login`} className="ms-2 font-semibold underline">{isArabic ? "تسجيل الدخول" : "Sign in"}</Link>
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-[#202a32]">{isArabic ? "قائمة الأمنيات فارغة" : "Your wishlist is empty"}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{isArabic ? "أضف المنتجات اللي تعجبك للمفضلة وهتظهر هنا." : "Add products you like and they’ll appear here."}</p>
          <Link href={`/${locale}/products`} className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            {isArabic ? "تصفح المنتجات" : "Browse products"}
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {products.map((product, index) => {
            const idValue = product.id ?? product._id;
            const id = typeof idValue === "string" ? idValue : "";
            const name = typeof product.title === "string" ? product.title : isArabic ? "منتج" : "Product";
            const image = typeof product.imageCover === "string" ? product.imageCover : "";
            const price = typeof product.priceAfterDiscount === "number" && product.priceAfterDiscount > 0
              ? product.priceAfterDiscount
              : typeof product.price === "number" ? product.price : null;

            return (
              <article key={id || index} className="overflow-hidden rounded-xl border border-border bg-card">
                <Link href={id ? `/${locale}/products/${id}` : `/${locale}/products`} className="grid h-48 place-items-center bg-white p-5">
                  {image ? <img src={image} alt={name} className="h-full w-full object-contain" /> : null}
                </Link>
                <div className="space-y-3 p-4">
                  <Link href={id ? `/${locale}/products/${id}` : `/${locale}/products`} className="line-clamp-2 min-h-10 text-sm font-semibold text-[#202a32] hover:text-primary">{name}</Link>
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-sm text-[#202a32]">{price === null ? "—" : formatPrice(price, locale)}</strong>
                    {id ? <RemoveWishlistButton productId={id} locale={locale} /> : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
