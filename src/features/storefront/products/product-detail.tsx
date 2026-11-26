import Link from "next/link";
import { ArrowLeft, RotateCcw, ShieldCheck, Star, Truck } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { StoreProduct } from "@/features/storefront/home/types";
import { ProductGallery } from "@/components/storefront/product-gallery";
import { ProductPurchasePanel } from "@/components/storefront/product-purchase-panel";
import { ProductDetailsTabs } from "@/components/storefront/product-details-tabs";
import { ProductCard } from "@/components/storefront/product-card";

export type ProductDetailLabels = {
  home: string;
  shop: string;
  inStock: string;
  outOfStock: string;
  category: string;
  brand: string;
  description: string;
  sku: string;
  backToShop: string;
  noDescription: string;
  quantity: string;
  available: string;
  totalPrice: string;
  addToCart: string;
  buyNow: string;
  wishlist: string;
  share: string;
  benefits: { title: string; description: string }[];
  tabs: {
    detailsTab: string; reviewsTab: string; shippingTab: string; aboutProduct: string;
    productInformation: string; keyFeatures: string; category: string; subcategory: string;
    brand: string; itemsSold: string; authentic: string; quality: string;
    securePackaging: string; tested: string; shippingCopy: string; rating: string; noReviews: string;
  };
  similar: string;
  item: string;
};

export function ProductDetail({ locale, product, labels, similarProducts = [] }: {
  locale: Locale;
  product: StoreProduct;
  labels: ProductDetailLabels;
  similarProducts?: StoreProduct[];
}) {
  const images = Array.from(new Set((product.images?.length ? product.images : [product.image]).filter((image): image is string => Boolean(image))));
  const stock = typeof product.quantity === "number" ? product.quantity : null;
  const [rating = "0", reviews = "0"] = [product.rating.match(/^[\d.]+/)?.[0], product.rating.match(/\((\d+)\)/)?.[1]];
  const categoryHref = product.categoryId ? `/${locale}/categories/${product.categoryId}` : `/${locale}/categories`;

  return (
    <main dir={locale === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-[1800px] px-4 py-6 sm:px-5 sm:py-9 lg:px-5">
      <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-sm text-[#6b7280]">
        <Link href={`/${locale}`} className="transition hover:text-primary">{labels.home}</Link><span aria-hidden="true">›</span>
        <Link href={categoryHref} className="transition hover:text-primary">{product.category || labels.shop}</Link>
        {product.subcategory && <><span aria-hidden="true">›</span><span>{product.subcategory}</span></>}
        <span aria-hidden="true">›</span><span className="line-clamp-1 max-w-[45vw] font-medium text-[#263238]">{product.name}</span>
      </nav>

      <section className="grid gap-6 lg:grid-cols-[minmax(270px,0.42fr)_minmax(0,1.58fr)] lg:gap-7">
        <ProductGallery images={images.length ? images : ["/placeholder-product.png"]} name={product.name} />

        <div className="rounded-xl border border-[#edf0f2] bg-white p-5 sm:p-7 lg:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {product.category && <Link href={categoryHref} className="rounded-full bg-[#effaf2] px-3 py-1.5 text-xs font-semibold text-[#149447] hover:bg-[#e3f6e9]">{product.category}</Link>}
            {product.brand && <span className="rounded-full bg-[#f3f4f6] px-3 py-1.5 text-xs font-medium text-[#59636e]">{product.brand}</span>}
          </div>

          <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-[#202a32] sm:text-3xl">{product.name}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="flex items-center text-[#f2b313]" aria-label={`${rating} / 5`}>
              {Array.from({ length: 5 }, (_, index) => <Star key={index} size={18} className={index < Math.round(Number(rating)) ? "fill-current" : "fill-transparent"} />)}
            </span>
            <span className="text-sm text-[#4e5962]">{rating} <span className="text-[#77818a]">({reviews} {labels.tabs.reviewsTab.replace("{count}", "").replace(/[()]/g, "").trim()})</span></span>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-bold text-[#202a32]">{product.price}</span>
            {product.oldPrice && <del className="text-base text-[#92999f]">{product.oldPrice}</del>}
            {product.discount && <span className="rounded-md bg-[#fff1f0] px-2.5 py-1 text-sm font-semibold text-[#e44848]">{product.discount}</span>}
          </div>

          <div className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-[#eaf8ef] px-3 py-1.5 text-sm font-medium text-[#159447]">
            <span className="size-2 rounded-full bg-[#16a34a]" />{stock === null || stock > 0 ? labels.inStock : labels.outOfStock}
          </div>

          <p className="mt-5 border-t border-[#edf0f2] pt-5 text-sm leading-7 text-[#68727b]">{product.description || labels.noDescription}</p>

          <ProductPurchasePanel locale={locale} productId={product.id} productName={product.name} price={product.rawPrice ?? 0} stock={stock ?? undefined} labels={labels} />

          <div className="mt-6 divide-y divide-[#edf0f2] border-t border-[#edf0f2]">
            {[Truck, RotateCcw, ShieldCheck].map((Icon, index) => <div key={labels.benefits[index].title} className="flex items-center gap-3 py-3"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e8f8ee]"><Icon size={18} className="text-primary" /></span><span><strong className="block text-sm font-medium text-[#34404a]">{labels.benefits[index].title}</strong><small className="block text-xs text-[#858e96]">{labels.benefits[index].description}</small></span></div>)}
          </div>
        </div>
      </section>

      <ProductDetailsTabs
        labels={labels.tabs}
        description={product.description || labels.noDescription}
        category={product.category || "—"}
        subcategory={product.subcategory}
        brand={product.brand}
        sold={product.sold}
        rating={rating}
        reviews={reviews}
      />

      {similarProducts.length > 0 && <section className="mt-12 sm:mt-16"><h2 className="text-xl font-bold text-[#263238] sm:text-2xl">{labels.similar}</h2><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5">{similarProducts.slice(0, 5).map((item, index) => <ProductCard key={item.id ?? index} locale={locale} product={item} compact />)}</div></section>}

      <Link href={`/${locale}/products`} className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"><ArrowLeft size={16} className={locale === "ar" ? "rotate-0" : "rotate-180"} />{labels.backToShop}</Link>
    </main>
  );
}
