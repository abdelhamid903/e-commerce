import Link from "next/link";
import { Eye, Repeat2, Star, StarHalf } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { StoreProduct } from "@/features/storefront/home/types";
import { AddToCartButton } from "@/components/storefront/add-to-cart-button";
import { WishlistButton } from "@/components/storefront/wishlist-button";
export function ProductCard({
  locale,
  product,
  compact = false,
}: {
  locale: Locale;
  product: StoreProduct;
  compact?: boolean;
}) {
  const productHref = product.id
    ? `/${locale}/products/${product.id}`
    : `/${locale}/products`;

  return (
    <article className="product-card group min-w-0 overflow-hidden rounded-xl border border-[#e7e9ec] bg-white transition-shadow hover:shadow-md">
      <div
        className={`relative overflow-hidden bg-white ${compact ? "h-[175px] sm:h-[245px]" : "h-[230px] sm:h-[245px]"}`}
      >
        <Link
          href={productHref}
          className={`absolute inset-0 grid place-items-center py-5 ${compact ? "px-6 sm:px-14" : "px-14"}`}
          aria-label={product.name}
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <span className="size-full" aria-hidden="true" />
          )}
        </Link>
        {product.discount && (
          <span className="absolute left-3 top-3 rounded bg-[#e74646] px-2.5 py-1 text-xs font-medium text-white">
            {product.discount}
          </span>
        )}
        <div
          className={`absolute right-3 top-3 flex flex-col ${compact ? "gap-1.5 sm:gap-2.5" : "gap-2.5"}`}
        >
          <WishlistButton
            productId={product.id}
            productName={product.name}
            locale={locale}
            compact
          />
          <button
            type="button"
            aria-label={"Compare " + product.name}
            className={`grid place-items-center rounded-full bg-white text-[#687078] shadow-[0_1px_7px_#00000018] transition hover:text-primary ${compact ? "size-8 sm:size-9" : "size-9"}`}
          >
            <Repeat2 size={17} strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label={"Quick view " + product.name}
            className={`grid place-items-center rounded-full bg-white text-[#687078] shadow-[0_1px_7px_#00000018] transition hover:text-primary ${compact ? "size-8 sm:size-9" : "size-9"}`}
          >
            <Eye size={17} strokeWidth={1.8} />
          </button>
        </div>
      </div>
      <div className="px-4 pb-4 pt-1">
        <p className="text-xs leading-5 text-[#6b7280]">{product.category}</p>
        <Link href={productHref}>
          <h3 className="mt-0.5 text-[15px] font-medium leading-6 text-[#252b30] hover:text-primary">
            {product.name}
          </h3>
        </Link>
        <div
          className="mt-1 flex items-center gap-1 text-[#f5a623]"
          aria-label={"Rated " + product.rating}
        >
          {Array.from({ length: 5 }, (_, star) =>
            star === 3 ? (
              <StarHalf
                key={star}
                className="size-3.5 fill-current"
                strokeWidth={1.7}
              />
            ) : (
              <Star
                key={star}
                className={"size-3.5 " + (star < 3 ? "fill-current" : "")}
                strokeWidth={1.7}
              />
            ),
          )}
          <span className="ml-1 text-xs text-[#6b7280]">{product.rating}</span>
        </div>
        <div className="mt-3 flex min-h-10 items-center justify-between gap-2">
          <span className="flex flex-wrap items-baseline gap-2">
            <b className="text-[17px] font-semibold text-[#252b30]">
              {product.price}
            </b>
            {product.oldPrice && (
              <del className="text-xs text-[#858b90]">{product.oldPrice}</del>
            )}
          </span>
          <AddToCartButton
            productId={product.id}
            productName={product.name}
            locale={locale}
          />
        </div>
      </div>
    </article>
  );
}
