"use client";

import { useContext, useEffect, useState } from "react";
import { LoaderCircle, Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { updateCartProductCount } from "@/app/actions/cart";
import { CartContext } from "@/context/CartContextProvider";
import type { Locale } from "@/i18n/config";

export function CartQuantityControl({
  productId,
  initialCount,
  stock,
  locale,
}: {
  productId: string;
  initialCount: number;
  stock?: number;
  locale: Locale;
}) {
  const router = useRouter();
  const { refreshCartCount } = useContext(CartContext);
  const [count, setCount] = useState(initialCount);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    setCount(initialCount);
  }, [initialCount]);

  async function updateCount(nextCount: number) {
    if (isUpdating || nextCount < 1 || (typeof stock === "number" && nextCount > stock)) return;

    setIsUpdating(true);
    try {
      await updateCartProductCount(productId, nextCount);
      setCount(nextCount);
      await refreshCartCount();
      router.refresh();
    } catch {
      toast.error(
        locale === "ar"
          ? "تعذر تحديث الكمية. حاول مرة أخرى."
          : "Could not update the quantity. Please try again.",
      );
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="inline-flex h-9 items-center rounded-lg border border-border bg-card">
      <button
        type="button"
        aria-label={locale === "ar" ? "تقليل الكمية" : "Decrease quantity"}
        onClick={() => void updateCount(count - 1)}
        disabled={isUpdating || count <= 1}
        className="grid size-9 place-items-center text-muted-foreground transition hover:text-primary disabled:opacity-40"
      >
        <Minus size={15} />
      </button>
      <span className="grid min-w-8 place-items-center text-sm font-semibold" aria-live="polite">
        {isUpdating ? <LoaderCircle className="animate-spin" size={14} /> : count}
      </span>
      <button
        type="button"
        aria-label={locale === "ar" ? "زيادة الكمية" : "Increase quantity"}
        onClick={() => void updateCount(count + 1)}
        disabled={isUpdating || (typeof stock === "number" && count >= stock)}
        className="grid size-9 place-items-center text-muted-foreground transition hover:text-primary disabled:opacity-40"
      >
        <Plus size={15} />
      </button>
    </div>
  );
}
