"use client";

import { useState } from "react";
import { Heart, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";
import { AddProductToWishlist } from "@/app/actions/wishlist";
import type { Locale } from "@/i18n/config";

export function WishlistButton({ productId, productName, locale, compact = false }: {
  productId?: string;
  productName: string;
  locale: Locale;
  compact?: boolean;
}) {
  const [isAdding, setIsAdding] = useState(false);

  async function addToWishlist() {
    if (!productId || isAdding) return;
    setIsAdding(true);
    try {
      await AddProductToWishlist(productId);
      toast.success(locale === "ar" ? "تمت إضافة المنتج للمفضلة" : "Added to your wishlist");
    } catch {
      toast.error(locale === "ar" ? "تعذرت الإضافة للمفضلة. سجل الدخول وحاول مرة أخرى." : "Could not update your wishlist. Sign in and try again.");
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <button
      type="button"
      aria-label={locale === "ar" ? `أضف ${productName} للمفضلة` : `Add ${productName} to wishlist`}
      onClick={addToWishlist}
      disabled={!productId || isAdding}
      className={compact
        ? "grid size-9 place-items-center rounded-full bg-white text-[#687078] shadow-[0_1px_7px_#00000018] transition hover:text-primary disabled:opacity-60"
        : "inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg border border-[#dfe3e7] px-4 text-sm font-medium text-[#69737d] transition hover:border-[#e74664] hover:text-[#e74664] disabled:opacity-60"}
    >
      {isAdding ? <LoaderCircle className="animate-spin" size={17} /> : <Heart size={18} strokeWidth={1.8} />}
      {!compact && (locale === "ar" ? "أضف للمفضلة" : "Add to wishlist")}
    </button>
  );
}
