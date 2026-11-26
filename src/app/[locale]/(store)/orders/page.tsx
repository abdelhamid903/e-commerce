import Link from "next/link";
import { notFound } from "next/navigation";
import { GetUserOrders } from "@/lib/orders-api";
import { hasLocale } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

type DataRecord = Record<string, unknown>;

function asRecord(value: unknown): DataRecord | null {
  return typeof value === "object" && value !== null ? value as DataRecord : null;
}

function getOrderList(response: unknown): DataRecord[] {
  const root = asRecord(response);
  const data = asRecord(root?.data);
  const candidates = [response, root?.orders, root?.data, data?.orders];
  const orderList = candidates.find(Array.isArray);
  return Array.isArray(orderList)
    ? orderList.map(asRecord).filter((order): order is DataRecord => order !== null)
    : [];
}

function getOrderItems(order: DataRecord) {
  const candidates = [order.cartItems, order.orderItems, order.products];
  const items = candidates.find(Array.isArray);
  return Array.isArray(items)
    ? items.map(asRecord).filter((item): item is DataRecord => item !== null)
    : [];
}

function getOrderId(order: DataRecord, index: number) {
  const id = order._id ?? order.id ?? order.orderNumber;
  return typeof id === "string" || typeof id === "number" ? String(id) : `order-${index + 1}`;
}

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
  let orders: DataRecord[] = [];
  let hasLoadError = false;

  try {
    orders = getOrderList(await GetUserOrders());
  } catch {
    hasLoadError = true;
  }

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="mx-auto min-h-[55vh] max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12 lg:px-10"
    >
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-[#202a32] sm:text-3xl">
          {isArabic ? "طلباتي" : "My orders"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {isArabic ? "تابع تفاصيل وحالة طلباتك السابقة." : "View the details and status of your previous orders."}
        </p>
      </div>

      {hasLoadError ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {isArabic ? "تعذر تحميل طلباتك. سجل الدخول وحاول مرة أخرى." : "We couldn’t load your orders. Sign in and try again."}
          <Link href={`/${locale}/login`} className="ms-2 font-semibold underline">
            {isArabic ? "تسجيل الدخول" : "Sign in"}
          </Link>
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
          <h2 className="text-lg font-semibold text-[#202a32]">
            {isArabic ? "لسه مفيش طلبات" : "No orders yet"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isArabic ? "طلباتك هتظهر هنا بعد إتمام أول طلب." : "Your orders will appear here after you place one."}
          </p>
          <Link
            href={`/${locale}/products`}
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {isArabic ? "تصفح المنتجات" : "Browse products"}
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order, index) => {
            const id = getOrderId(order, index);
            const items = getOrderItems(order);
            const totalFromItems = items.reduce((sum, item) => {
              const price = typeof item.price === "number" ? item.price : 0;
              const count = typeof item.count === "number" ? item.count : 1;
              return sum + price * count;
            }, 0);
            const apiTotal = order.totalOrderPrice ?? order.totalCartPrice ?? order.totalPrice;
            const total = typeof apiTotal === "number" ? apiTotal : totalFromItems;
            const createdAt = typeof order.createdAt === "string" ? new Date(order.createdAt) : null;
            const dateLabel = createdAt && !Number.isNaN(createdAt.getTime())
              ? new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-EG", { dateStyle: "medium" }).format(createdAt)
              : isArabic ? "التاريخ غير متاح" : "Date unavailable";
            const isPaid = order.isPaid === true;
            const isDelivered = order.isDelivered === true;
            const paymentMethod = typeof order.paymentMethodType === "string" ? order.paymentMethodType : "";

            return (
              <article key={id} className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-muted/30 px-5 py-4 sm:px-6">
                  <div>
                    <h2 className="font-semibold text-[#202a32]">
                      {isArabic ? "طلب رقم" : "Order"} #{id.slice(-8)}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {isArabic ? "تاريخ الطلب:" : "Placed on"} {dateLabel}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs font-medium">
                    <span className={`rounded-full px-3 py-1 ${isPaid ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-800"}`}>
                      {isPaid
                        ? isArabic ? "مدفوع" : "Paid"
                        : paymentMethod === "cash"
                          ? isArabic ? "الدفع عند الاستلام" : "Cash on delivery"
                          : isArabic ? "بانتظار الدفع" : "Payment pending"}
                    </span>
                    <span className={`rounded-full px-3 py-1 ${isDelivered ? "bg-emerald-100 text-emerald-700" : "bg-sky-100 text-sky-700"}`}>
                      {isDelivered ? isArabic ? "تم التوصيل" : "Delivered" : isArabic ? "قيد التجهيز" : "Processing"}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 px-5 py-5 sm:px-6">
                  {items.length > 0 ? items.map((item, itemIndex) => {
                    const product = asRecord(item.product);
                    const title = typeof product?.title === "string"
                      ? product.title
                      : typeof item.title === "string" ? item.title : isArabic ? "منتج" : "Product";
                    const image = typeof product?.imageCover === "string" ? product.imageCover : "";
                    const count = typeof item.count === "number" ? item.count : 1;
                    const price = typeof item.price === "number" ? item.price * count : 0;

                    return (
                      <div key={`${id}-${itemIndex}`} className="flex items-center gap-3">
                        <div className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted">
                          {image ? <img src={image} alt={title} className="h-full w-full object-contain p-1" /> : null}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-[#202a32]">{title}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {isArabic ? `الكمية: ${count}` : `Qty: ${count}`}
                          </p>
                        </div>
                        <strong className="text-sm font-semibold text-[#202a32]">{formatPrice(price, locale)}</strong>
                      </div>
                    );
                  }) : (
                    <p className="text-sm text-muted-foreground">
                      {isArabic ? "تفاصيل المنتجات غير متاحة." : "Product details are unavailable."}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm">
                    <span className="text-muted-foreground">
                      {paymentMethod === "cash"
                        ? isArabic ? "الدفع عند الاستلام" : "Cash on delivery"
                        : paymentMethod === "card" ? isArabic ? "بطاقة بنكية" : "Card" : isArabic ? "طريقة الدفع" : "Payment method"}
                    </span>
                    <strong className="text-base font-bold text-[#202a32]">
                      {isArabic ? "الإجمالي:" : "Total:"} {formatPrice(total, locale)}
                    </strong>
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
