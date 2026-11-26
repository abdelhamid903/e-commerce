"use client";

import { useContext, useState } from "react";
import { LoaderCircle, Minus, Plus, Share2, ShoppingCart, Zap } from "lucide-react";
import toast from "react-hot-toast";
import { addToCart as addProductToCart } from "@/app/actions/cart";
import type { Locale } from "@/i18n/config";
import { CartContext } from "@/context/CartContextProvider";
import { WishlistButton } from "@/components/storefront/wishlist-button";

export function ProductPurchasePanel({ locale, productId, productName, price, stock, labels }: {
  locale: Locale;
  productId?: string;
  productName: string;
  price: number;
  stock?: number;
  labels: { quantity: string; available: string; totalPrice: string; addToCart: string; buyNow: string; wishlist: string; share: string; item: string };
}) {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const { refreshCartCount } = useContext(CartContext);
  const available = typeof stock === "number" ? stock : 99;
  const numberFormat = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false,
  });

  async function addToCart() {
    if (!productId || isAdding) return;

    setIsAdding(true);
    try {
      await addProductToCart(productId, quantity);
      await refreshCartCount();
      toast.success(locale === "ar" ? "تمت إضافة المنتج إلى السلة بنجاح" : "Product added to your cart");
    } catch {
      toast.error(locale === "ar" ? "تعذرت إضافة المنتج إلى السلة. حاول مرة أخرى." : "Could not add this product to your cart. Please try again.");
    } finally {
      setIsAdding(false);
    }
  }

  return (
    <div className="mt-6 border-t border-[#edf0f2] pt-5">
      <p className="mb-2 text-sm font-medium text-[#555f68]">{labels.quantity}</p>
      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex h-12 items-center rounded-lg border border-[#dfe3e7] bg-white">
          <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((current) => Math.max(1, current - 1))} className="grid size-11 place-items-center text-[#6f7880] transition hover:text-primary disabled:opacity-40"><Minus size={17} /></button>
          <span className="min-w-10 text-center text-sm font-semibold text-[#27313a]" aria-live="polite">{quantity}</span>
          <button type="button" aria-label="Increase quantity" disabled={quantity >= available} onClick={() => setQuantity((current) => Math.min(available, current + 1))} className="grid size-11 place-items-center text-[#6f7880] transition hover:text-primary disabled:opacity-40"><Plus size={17} /></button>
        </div>
        {typeof stock === "number" && <p className="text-sm text-[#78818a]">{stock} {labels.available}</p>}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 rounded-lg bg-[#f7f9fa] px-4 py-4 sm:px-5">
        <span className="text-sm text-[#68727b]">{labels.totalPrice}:</span>
        <strong className="text-lg font-bold text-[#16a34a] sm:text-xl">{numberFormat.format(price * quantity)} {locale === "ar" ? "جنيه" : "EGP"}</strong>
      </div>

      <div className="mt-5 flex flex-col gap-3">
        <button type="button" onClick={addToCart} disabled={stock === 0 || isAdding} className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-[0_4px_12px_#16a34a30] transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">{isAdding ? <LoaderCircle className="animate-spin" size={18} /> : <ShoppingCart size={18} />}{labels.addToCart}</button>
        <button type="button" onClick={addToCart} disabled={stock === 0 || isAdding} className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#263140] disabled:cursor-not-allowed disabled:opacity-50">{isAdding ? <LoaderCircle className="animate-spin" size={18} /> : <Zap size={17} />}{labels.buyNow}</button>
        <div className="grid grid-cols-[1fr_54px] gap-3">
          <WishlistButton productId={productId} productName={productName} locale={locale} />
          <button type="button" aria-label={labels.share} onClick={() => { void navigator.clipboard?.writeText(window.location.href); }} className="grid min-h-[50px] place-items-center rounded-lg border border-[#dfe3e7] text-[#69737d] transition hover:border-primary hover:text-primary"><Share2 size={18} /></button>
        </div>
      </div>
    </div>
  );
}
