"use client";

import { useContext, useState } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { removeCartItem } from "@/app/actions/cart";
import type { Locale } from "@/i18n/config";
import { CartContext } from "@/context/CartContextProvider";

export function RemoveCartItemButton({ productId, locale }: { productId: string; locale: Locale }) {
  const router = useRouter();
  const [isRemoving, setIsRemoving] = useState(false);
  const { refreshCartCount } = useContext(CartContext);

  async function handleRemove() {
    if (isRemoving) return;

    setIsRemoving(true);
    try {
      await removeCartItem(productId);
      await refreshCartCount();
      toast.success(locale === "ar" ? "تم حذف المنتج من السلة" : "Product removed from your cart");
      router.refresh();
    } catch {
      toast.error(locale === "ar" ? "تعذر حذف المنتج. حاول مرة أخرى." : "Could not remove the product. Please try again.");
    } finally {
      setIsRemoving(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleRemove}
      disabled={isRemoving}
      aria-label={locale === "ar" ? "حذف المنتج من السلة" : "Remove product from cart"}
      title={locale === "ar" ? "حذف من السلة" : "Remove from cart"}
      className="grid size-10 shrink-0 place-items-center rounded-full border border-red-200 text-red-600 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-50"
    >
      {isRemoving ? <LoaderCircle className="animate-spin" size={17} /> : <Trash2 size={17} />}
    </button>
  );
}
