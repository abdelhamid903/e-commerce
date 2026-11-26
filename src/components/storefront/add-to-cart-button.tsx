"use client";

import { useContext, useState } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { addToCart } from "@/app/actions/cart";
import type { Locale } from "@/i18n/config";
import { CartContext } from "@/context/CartContextProvider";

export function AddToCartButton({
  productId,
  productName,
  locale,
}: {
  productId?: string;
  productName: string;
  locale: Locale;
}) {
  const [isAdding, setIsAdding] = useState(false);

  const { refreshCartCount } = useContext(CartContext);

  async function handleAddToCart() {
    if (!productId || isAdding) return;

    setIsAdding(true);
    try {
      await addToCart(productId, 1);
      await refreshCartCount();
      toast.success(
        locale === "ar"
          ? `تمت إضافة ${productName} إلى السلة بنجاح`
          : `${productName} added to your cart`,
      );
    } catch {
      toast.error(
        locale === "ar"
          ? "تعذرت إضافة المنتج إلى السلة. حاول مرة أخرى."
          : "Could not add this product to your cart. Please try again.",
      );
    } finally {
      setIsAdding(false);
    }
  }



  return (
    <button
      type="button"
      aria-label={
        locale === "ar" ? `أضف ${productName} إلى السلة` : `Add ${productName} to cart`
      }
      aria-busy={isAdding}
      className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
      onClick={handleAddToCart}
      disabled={!productId || isAdding}
    >
      {isAdding ? (
        <LoaderCircle className="animate-spin" size={19} />
      ) : (
        <Plus size={20} strokeWidth={2.2} />
      )}
    </button>
  );
}
