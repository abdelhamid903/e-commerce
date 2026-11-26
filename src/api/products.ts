import type { Locale } from "@/i18n/config";
import type { StoreProduct } from "@/features/storefront/home/types";

type ApiProduct = {
  id: string;
  slug: string;
  title: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  ratingsAverage: number;
  ratingsQuantity: number;
  description?: string;
  quantity?: number;
  images?: string[];
  brand?: { name?: string } | string;
  category?: { _id?: string; name?: string } | string;
  subcategory?: { name?: string }[] | string[];
  sold?: number;
};

type ProductsResponse = {
  data?: ApiProduct[] | ApiProduct;
};

function formatPrice(amount: number, locale: Locale) {
  const formattedAmount = new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-EG", {
    maximumFractionDigits: 0,
  }).format(amount);

  return locale === "ar" ? `${formattedAmount} جنيه` : `${formattedAmount} EGP`;
}

function toStoreProduct(product: ApiProduct, locale: Locale): StoreProduct {
  const hasDiscount = typeof product.priceAfterDiscount === "number"
    && product.priceAfterDiscount > 0
    && product.priceAfterDiscount < product.price;
  const price = hasDiscount ? product.priceAfterDiscount! : product.price;
  const category = typeof product.category === "string"
    ? product.category
    : product.category?.name ?? "";
  const subcategory = Array.isArray(product.subcategory)
    ? product.subcategory.map((item) => typeof item === "string" ? item : item.name ?? "").filter(Boolean)[0]
    : typeof product.subcategory === "string" ? product.subcategory : undefined;

  return {
    id: product.id,
    slug: product.slug,
    name: product.title,
    category,
    image: product.imageCover,
    images: product.images,
    description: product.description,
    quantity: product.quantity,
    brand: typeof product.brand === "string" ? product.brand : product.brand?.name,
    categoryId: typeof product.category === "string" ? undefined : product.category?._id,
    subcategory,
    sold: product.sold,
    rawPrice: price,
    price: formatPrice(price, locale),
    ...(hasDiscount && {
      oldPrice: formatPrice(product.price, locale),
      discount: `- ${Math.round(((product.price - price) / product.price) * 100)}%`,
    }),
    rating: `${product.ratingsAverage.toFixed(1)} (${product.ratingsQuantity})`,
    tone: "default",
  };
}

export async function getProducts(locale: Locale, categoryId?: string, brandId?: string): Promise<StoreProduct[]> {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const queryParams = new URLSearchParams();
  if (categoryId) queryParams.set("category", categoryId);
  if (brandId) queryParams.set("brand", brandId);
  const query = queryParams.size ? `?${queryParams.toString()}` : "";
  const response = await fetch(`${baseUrl}/api/v1/products${query}`);

  if (!response.ok) {
    throw new Error(`Products API request failed (${response.status}).`);
  }

  const payload = (await response.json()) as ProductsResponse;
  return Array.isArray(payload.data) ? payload.data.map((product) => toStoreProduct(product, locale)) : [];
}

export async function getProductById(id: string, locale: Locale): Promise<StoreProduct | null> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v1/products/${encodeURIComponent(id)}`);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new Error(`Product API request failed (${response.status}).`);
  }

  const payload = (await response.json()) as ProductsResponse;
  return payload.data && !Array.isArray(payload.data) ? toStoreProduct(payload.data, locale) : null;
}
