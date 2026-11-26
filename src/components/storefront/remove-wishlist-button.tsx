"use client";

import { useState } from "react";
import { LoaderCircle, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { RemoveProductFromWishlist } from "@/app/actions/wishlist";
import type { Locale } from "@/i18n/config";

export function RemoveWishlistButton({ productId, locale }: { productId: string; locale: Locale }) {
  const router = useRouter();
  const [isRemoving, setIsRemoving] = useState(false);

  async function remove() {
    if (isRemoving) return;
    setIsRemoving(true);
    try {
      await RemoveProductFromWishlist(productId);
      toast.success(locale === "ar" ? "تم حذف المنتج من المفضلة" : "Removed from your wishlist");
      router.refresh();
    } catch {
      toast.error(locale === "ar" ? "تعذر حذف المنتج من المفضلة." : "Could not remove this product from your wishlist.");
    } finally {
      setIsRemoving(false);
    }
  }

  return (
    <button type="button" onClick={remove} disabled={isRemoving} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-60">
      {isRemoving ? <LoaderCircle size={16} className="animate-spin" /> : <Trash2 size={16} />}
      {locale === "ar" ? "حذف" : "Remove"}
    </button>
  );
}
