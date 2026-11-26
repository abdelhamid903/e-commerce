"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Banknote, CreditCard, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { CreateCashOrderFromCart, PaymentOrder } from "@/app/actions/orders";
import type { Locale } from "@/i18n/config";

type DataRecord = Record<string, unknown>;
type PaymentMethod = "online" | "cash";
type AddressFields = {
  details: string;
  phone: string;
  city: string;
  postalCode: string;
};

function asRecord(value: unknown): DataRecord | null {
  return typeof value === "object" && value !== null ? (value as DataRecord) : null;
}

function getCheckoutUrl(result: unknown): string | null {
  const root = asRecord(result);
  if (!root) return null;

  const data = asRecord(root.data);
  const session = asRecord(root.session);
  const dataSession = asRecord(data?.session);
  const candidates = [
    root.url,
    root.checkoutUrl,
    root.paymentUrl,
    root.session,
    data?.url,
    data?.checkoutUrl,
    data?.paymentUrl,
    data?.session,
    session?.url,
    dataSession?.url,
  ];

  for (const candidate of candidates) {
    if (typeof candidate !== "string") continue;
    try {
      const url = new URL(candidate);
      if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
    } catch {
      continue;
    }
  }

  return null;
}

export function CheckoutForm({ cartId, locale }: { cartId: string; locale: Locale }) {
  const router = useRouter();
  const [address, setAddress] = useState<AddressFields>({
    details: "",
    phone: "",
    city: "",
    postalCode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("online");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isArabic = locale === "ar";

  function updateAddress(field: keyof AddressFields, value: string) {
    setAddress((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const shippingAddress = {
      details: address.details.trim(),
      phone: address.phone.trim(),
      city: address.city.trim(),
      postalCode: address.postalCode.trim(),
    };
    if (!shippingAddress.details || !shippingAddress.phone || !shippingAddress.city) {
      toast.error(isArabic ? "أكمل العنوان ورقم الهاتف والمدينة أولًا." : "Enter your address, phone number, and city first.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (paymentMethod === "online") {
        const result = await PaymentOrder(shippingAddress, cartId, locale);
        const checkoutUrl = getCheckoutUrl(result);
        if (!checkoutUrl) {
          throw new Error("Payment provider did not return a checkout URL.");
        }

        window.location.assign(checkoutUrl);
        return;
      }

      await CreateCashOrderFromCart(shippingAddress, cartId);
      toast.success(isArabic ? "تم تأكيد طلبك بنجاح." : "Your order was placed successfully.");
      router.push(`/${locale}/orders`);
    } catch {
      toast.error(
        paymentMethod === "cash"
          ? isArabic ? "تعذر تأكيد الطلب. راجع بيانات التوصيل وحاول مرة أخرى." : "Could not place the order. Check your delivery details and try again."
          : isArabic ? "تعذر بدء الدفع. راجع بيانات التوصيل وحاول مرة أخرى." : "Could not start checkout. Check your delivery details and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-[#202a32]">
        {isArabic ? "عنوان التوصيل" : "Shipping address"}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {isArabic ? "اكتب بيانات التوصيل واختار طريقة الدفع." : "Enter your delivery details and choose how to pay."}
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="shipping-details" className="block text-sm font-medium text-[#39434b]">
            {isArabic ? "العنوان بالتفصيل" : "Street address and details"}
          </label>
          <textarea
            id="shipping-details"
            name="details"
            required
            autoComplete="street-address"
            rows={3}
            value={address.details}
            onChange={(event) => updateAddress("details", event.target.value)}
            placeholder={isArabic ? "الشارع، المنطقة، ورقم المبنى" : "Street, area, and building number"}
            className="mt-2 w-full resize-y rounded-lg border border-border bg-background px-3 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="shipping-phone" className="block text-sm font-medium text-[#39434b]">
              {isArabic ? "رقم الهاتف" : "Phone number"}
            </label>
            <input
              id="shipping-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={address.phone}
              onChange={(event) => updateAddress("phone", event.target.value)}
              placeholder={isArabic ? "رقم الهاتف للتوصيل" : "Phone for delivery"}
              className="mt-2 min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
          <div>
            <label htmlFor="shipping-city" className="block text-sm font-medium text-[#39434b]">
              {isArabic ? "المدينة" : "City"}
            </label>
            <input
              id="shipping-city"
              name="city"
              required
              autoComplete="address-level2"
              value={address.city}
              onChange={(event) => updateAddress("city", event.target.value)}
              placeholder={isArabic ? "المدينة" : "City"}
              className="mt-2 min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
            />
          </div>
        </div>
        <div>
          <label htmlFor="shipping-postal-code" className="block text-sm font-medium text-[#39434b]">
            {isArabic ? "الرمز البريدي (اختياري)" : "Postal code (optional)"}
          </label>
          <input
            id="shipping-postal-code"
            name="postalCode"
            autoComplete="postal-code"
            value={address.postalCode}
            onChange={(event) => updateAddress("postalCode", event.target.value)}
            className="mt-2 min-h-11 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="text-sm font-semibold text-[#39434b]">
          {isArabic ? "طريقة الدفع" : "Payment method"}
        </legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${paymentMethod === "online" ? "border-primary bg-primary/5" : "border-border"}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="online"
              checked={paymentMethod === "online"}
              onChange={() => setPaymentMethod("online")}
              className="accent-primary"
            />
            <CreditCard size={18} className="shrink-0 text-primary" />
            <span className="text-sm font-medium text-[#202a32]">
              {isArabic ? "الدفع أونلاين" : "Pay online"}
            </span>
          </label>
          <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${paymentMethod === "cash" ? "border-primary bg-primary/5" : "border-border"}`}>
            <input
              type="radio"
              name="paymentMethod"
              value="cash"
              checked={paymentMethod === "cash"}
              onChange={() => setPaymentMethod("cash")}
              className="accent-primary"
            />
            <Banknote size={18} className="shrink-0 text-primary" />
            <span className="text-sm font-medium text-[#202a32]">
              {isArabic ? "الدفع عند الاستلام" : "Cash on delivery"}
            </span>
          </label>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-wait disabled:opacity-60"
      >
        {isSubmitting
          ? <LoaderCircle className="animate-spin" size={17} />
          : paymentMethod === "cash" ? <Banknote size={17} /> : <CreditCard size={17} />}
        {isSubmitting
          ? isArabic ? "جارٍ تأكيد الطلب..." : "Placing your order..."
          : paymentMethod === "cash"
            ? isArabic ? "تأكيد الطلب" : "Place order"
            : isArabic ? "المتابعة إلى الدفع" : "Continue to payment"}
      </button>
    </form>
  );
}
