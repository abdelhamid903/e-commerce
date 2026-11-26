import Link from "next/link";
import { GetallCartItems } from "@/app/actions/cart";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { RemoveCartItemButton } from "@/components/storefront/remove-cart-item-button";
import { ClearCartButton } from "@/components/storefront/clear-cart-button";
import { CartQuantityControl } from "@/components/storefront/cart-quantity-control";

type CartProduct = {
  id?: string;
  _id?: string;
  title?: string;
  slug?: string;
  imageCover?: string;
  quantity?: number;
};

type CartLine = {
  _id?: string;
  count?: number;
  price?: number;
  product?: CartProduct;
};

type CartResponse = {
  numOfCartItems?: number;
  data?: {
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
  let cart: CartResponse | null = null;
  let hasLoadError = false;

  try {
    cart = (await GetallCartItems()) as CartResponse;
  } catch (error) {
    console.error("Could not load cart:", error);
    hasLoadError = true;
  }

  const products = cart?.data?.products ?? [];
  const itemCount = cart?.numOfCartItems ?? products.reduce((total, item) => total + (item.count ?? 0), 0);
  const subtotal = cart?.data?.totalCartPrice ?? products.reduce(
    (total, item) => total + (item.price ?? 0) * (item.count ?? 0),
    0,
  );

  return (
    
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto min-h-[55vh] max-w-[1400px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10"
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#202a32] sm:text-3xl">
            {isArabic ? "سلة التسوق" : "Shopping Cart"}
          </h1>
          {!hasLoadError && (
            <p className="mt-2 text-sm text-muted-foreground">
              {isArabic ? `${itemCount} منتج في السلة` : `${itemCount} items in your cart`}
            </p>
          )}
        </div>
        <div className="flex items-center gap-4">
          {!hasLoadError && products.length > 0 && <ClearCartButton locale={locale} />}
          <Link href={`/${locale}/products`} className="text-sm font-medium text-primary hover:underline">
            {isArabic ? "متابعة التسوق" : "Continue shopping"}
          </Link>
        </div>
      </div>

      {hasLoadError ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {isArabic ? "تعذر تحميل سلتك. حاول مرة أخرى لاحقًا." : "We couldn’t load your cart. Please try again later."}
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-6 py-14 text-center">
          <h2 className="text-lg font-semibold">
            {isArabic ? "سلتك فارغة حاليًا" : "Your cart is empty"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isArabic ? "أضف منتجات من المتجر وستظهر هنا." : "Add products from the store and they’ll appear here."}
          </p>
          <Link
            href={`/${locale}/products`}
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {isArabic ? "تصفح المنتجات" : "Browse products"}
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-3">
            {products.map((item, index) => {
              const product = item.product;
              const productId = product?.slug ?? product?.id ?? product?._id;
              const cartProductId = product?.id ?? product?._id;
              const count = item.count ?? 0;

              return (
                <article
                  key={item._id ?? product?.id ?? product?._id ?? index}
                  className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-4 sm:flex-nowrap sm:p-5"
                >
                  <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted sm:size-28">
                    {product?.imageCover ? (
                      <img src={product.imageCover} alt={product.title ?? ""} className="h-full w-full object-contain p-2" />
                    ) : null}
                  </div>
                  <div className="min-w-0 flex-1">
                    {productId ? (
                      <Link href={`/${locale}/products/${productId}`} className="font-semibold text-[#202a32] hover:text-primary">
                        {product?.title ?? (isArabic ? "منتج" : "Product")}
                      </Link>
                    ) : (
                      <h2 className="font-semibold text-[#202a32]">
                        {product?.title ?? (isArabic ? "منتج" : "Product")}
                      </h2>
                    )}
                    <p className="mt-2 text-sm text-muted-foreground">
                      {isArabic ? "سعر الوحدة" : "Unit price"}: {formatPrice(item.price ?? 0, locale)}
                    </p>
                    <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{isArabic ? "الكمية" : "Quantity"}</span>
                      {cartProductId ? (
                        <CartQuantityControl
                          key={`${cartProductId}-${item.count ?? 0}`}
                          productId={cartProductId}
                          initialCount={count}
                          stock={product?.quantity}
                          locale={locale}
                        />
                      ) : (
                        <span>{count}</span>
                      )}
                    </div>
                  </div>
                  <div className="ms-auto flex items-center gap-3">
                    <strong className="text-base font-semibold text-[#202a32]">
                      {formatPrice((item.price ?? 0) * count, locale)}
                    </strong>
                    {cartProductId && <RemoveCartItemButton productId={cartProductId} locale={locale} />}
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="h-fit rounded-xl border border-border bg-card p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[#202a32]">
              {isArabic ? "ملخص الطلب" : "Order summary"}
            </h2>
            <div className="mt-5 flex justify-between gap-4 border-b border-border pb-4 text-sm text-muted-foreground">
              <span>{isArabic ? "المنتجات" : "Items"} ({itemCount})</span>
              <span>{formatPrice(subtotal, locale)}</span>
            </div>
            <div className="mt-4 flex justify-between gap-4 text-base font-bold text-[#202a32]">
              <span>{isArabic ? "الإجمالي" : "Total"}</span>
              <span>{formatPrice(subtotal, locale)}</span>
            </div>
            <Link
              href={`/${locale}/checkout`}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {isArabic ? "إتمام الشراء" : "Proceed to checkout"}
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
