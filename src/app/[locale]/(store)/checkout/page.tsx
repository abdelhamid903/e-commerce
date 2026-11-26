import Link from "next/link";
import { notFound } from "next/navigation";
import { GetallCartItems } from "@/app/actions/cart";
import { CheckoutForm } from "@/components/storefront/checkout-form";
import { hasLocale } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

type CartProduct = {
  title?: string;
  imageCover?: string;
};

type CartLine = {
  count?: number;
  price?: number;
  product?: CartProduct;
};

type CheckoutCart = {
  cartId?: string;
  data?: {
    _id?: string;
    products?: CartLine[];
    totalCartPrice?: number;
  };
};

function formatPrice(amount: number, locale: Locale) {
  const formattedAmount = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

  return locale === "ar" ? `${formattedAmount} جنيه` : `${formattedAmount} EGP`;
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  if (!hasLocale(localeParam)) notFound();

  const locale: Locale = localeParam;
  const isArabic = locale === "ar";
  let cart: CheckoutCart | null = null;
  let hasLoadError = false;

  try {
    cart = (await GetallCartItems()) as CheckoutCart;
  } catch (error) {
    console.error("Could not load checkout cart:", error);
    hasLoadError = true;
  }

  const products = cart?.data?.products ?? [];
  const cartId = cart?.cartId ?? cart?.data?._id ?? "";
  const itemCount = products.reduce((total, item) => total + (item.count ?? 0), 0);
  const total = cart?.data?.totalCartPrice ?? products.reduce(
    (sum, item) => sum + (item.price ?? 0) * (item.count ?? 0),
    0,
  );

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto min-h-[55vh] max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10"
    >
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[#202a32] sm:text-3xl">
          {isArabic ? "إتمام الطلب" : "Checkout"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isArabic ? "راجع طلبك وأدخل عنوان التوصيل للمتابعة." : "Review your order and enter a shipping address to continue."}
        </p>
      </div>

      {hasLoadError ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {isArabic ? "تعذر تحميل طلبك. ارجع إلى السلة وحاول مرة أخرى." : "We couldn’t load your order. Return to your cart and try again."}
          <Link href={`/${locale}/cart`} className="ms-2 font-semibold underline">
            {isArabic ? "السلة" : "Cart"}
          </Link>
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-[#202a32]">
            {isArabic ? "سلتك فارغة" : "Your cart is empty"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isArabic ? "أضف منتجات قبل إتمام الطلب." : "Add products before checking out."}
          </p>
          <Link href={`/${locale}/products`} className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            {isArabic ? "تصفح المنتجات" : "Browse products"}
          </Link>
        </div>
      ) : !cartId ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {isArabic ? "تعذر بدء الدفع لأن رقم السلة غير متاح." : "Checkout can’t start because the cart ID is missing."}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-[#202a32]">
                {isArabic ? "ملخص المنتجات" : "Order items"}
              </h2>
              <span className="text-sm text-muted-foreground">
                {isArabic ? `${itemCount} منتج` : `${itemCount} items`}
              </span>
            </div>
            <div className="space-y-4">
              {products.map((item, index) => (
                <div key={`${item.product?.title ?? "product"}-${index}`} className="flex items-center gap-3">
                  <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
                    {item.product?.imageCover ? (
                      <img src={item.product.imageCover} alt={item.product.title ?? ""} className="h-full w-full object-contain p-1" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#202a32]">
                      {item.product?.title ?? (isArabic ? "منتج" : "Product")}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {isArabic ? `الكمية: ${item.count ?? 0}` : `Qty: ${item.count ?? 0}`}
                    </p>
                  </div>
                  <strong className="text-sm font-semibold text-[#202a32]">
                    {formatPrice((item.price ?? 0) * (item.count ?? 0), locale)}
                  </strong>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-between border-t border-border pt-5 text-base font-bold text-[#202a32]">
              <span>{isArabic ? "الإجمالي" : "Total"}</span>
              <span>{formatPrice(total, locale)}</span>
            </div>
            <Link href={`/${locale}/cart`} className="mt-5 inline-flex text-sm font-medium text-primary hover:underline">
              {isArabic ? "العودة إلى السلة" : "Back to cart"}
            </Link>
          </div>

          <CheckoutForm cartId={cartId} locale={locale} />
        </div>
      )}
    </section>
  );
}
