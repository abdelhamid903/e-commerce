import type { Locale } from "@/i18n/config";
import { HomeHero } from "./home-hero";
import { BenefitStrip } from "./sections/benefit-strip";
import { CategoryGrid } from "./sections/category-grid";
import { PromoBanners } from "./sections/promo-banners";
import { FeaturedProductsFallback } from "./sections/featured-products";
import { FeaturedProductsLoader } from "./sections/featured-products-loader";
import { NewsletterAndApp } from "./sections/newsletter-and-app";
import type { HomeContent } from "./types";
import { Suspense } from "react";
export function HomePage({locale,content}:{locale:Locale;content:HomeContent}) {
 return <>
  <HomeHero locale={locale} slides={content.slides}/>
  <BenefitStrip benefits={content.benefits}/>
  <CategoryGrid locale={locale} title={content.categoriesTitle} viewAll={content.viewAll} categories={content.categories}/>
  <PromoBanners locale={locale} deal={{title:content.dealTitle,name:content.dealName,description:content.dealDescription,badge:content.dealBadge,code:content.dealCode}} arrival={{title:content.newTitle,name:content.newName,description:content.newDescription,badge:content.newBadge,code:content.newCode}} shopNow={content.shopNow} arrivalAction={content.arrivalAction}/>
  <Suspense fallback={<FeaturedProductsFallback title={content.featured} />}>
   <FeaturedProductsLoader locale={locale} title={content.featured} fallbackProducts={content.products}/>
  </Suspense>
  <NewsletterAndApp content={{newsletter:content.newsletter,app:content.app}}/>
 </>;
}
