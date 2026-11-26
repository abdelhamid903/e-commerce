"use client";

import { useContext, useState } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { clearCart } from "@/app/actions/cart";
import { CartContext } from "@/context/CartContextProvider";
import type { Locale } from "@/i18n/config";

export function ClearCartButton({ locale }: { locale: Locale }) {
  const router = useRouter();
  const { refreshCartCount } = useContext(CartContext);
  const [isClearing, setIsClearing] = useState(false);

  async function handleClearCart() {
    if (isClearing) return;

    setIsClearing(true);
    try {
      await clearCart();
      await refreshCartCount();
      toast.success(locale === "ar" ? "تم إفراغ السلة بنجاح" : "Cart cleared successfully");
      router.refresh();
    } catch {
      toast.error(locale === "ar" ? "تعذر إفراغ السلة. حاول مرة أخرى." : "Could not clear your cart. Please try again.");
    } finally {
      setIsClearing(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClearCart}
      disabled={isClearing}
      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-50"
    >
      {isClearing ? <LoaderCircle className="animate-spin" size={16} /> : <Trash2 size={16} />}
      {locale === "ar" ? "إفراغ السلة" : "Clear cart"}
    </button>
  );
}
