import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { getProductById, getProducts } from "@/api/products";
import { ProductDetail } from "@/features/storefront/products/product-detail";

export default async function Page({ params }: PageProps<"/[locale]/products/[slug]">) {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) notFound();

  const product = await getProductById(slug, locale).catch((error: unknown) => {
    console.error("Could not load product details from the API:", error);
    return null;
  });
  if (!product) notFound();

  const dictionary = await getDictionary(locale);
  const similarProducts = product.categoryId
    ? await getProducts(locale, product.categoryId).catch((error: unknown) => {
      console.error("Could not load related products from the API:", error);
      return [];
    })
    : [];

  return (
    <ProductDetail
      locale={locale}
      product={product}
      similarProducts={similarProducts.filter((item) => item.id !== product.id)}
      labels={{
        ...dictionary.productPage,
        home: dictionary.navigation.home,
        shop: dictionary.navigation.shop,
        tabs: dictionary.productPage.tabs,
      }}
    />
  );
}
