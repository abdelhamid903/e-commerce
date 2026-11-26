import type { Locale } from "@/i18n/config";

export type StoreProduct = {
  id?: string;
  slug?: string;
  name: string;
  category: string;
  price: string;
  oldPrice?: string;
  discount?: string;
  rating: string;
  tone: string;
  image?: string;
  images?: string[];
  description?: string;
  quantity?: number;
  brand?: string;
  categoryId?: string;
  subcategory?: string;
  sold?: number;
  rawPrice?: number;
};
export type HeroSlide = { title: string; subtitle: string; primary: string; secondary: string };
export type HomeContent = {
  slides: HeroSlide[];
  benefits: { title: string; description: string }[];
  categoriesTitle: string; viewAll: string; categories: string[];
  dealTitle: string; dealName: string; dealDescription: string; dealBadge: string; dealCode: string;
  newTitle: string; newName: string; newDescription: string; newBadge: string; newCode: string; arrivalAction:string;
  featured: string; featuredDescription: string; products: StoreProduct[]; shopNow:string;
  newsletter: { eyebrow:string; title:string; description:string; subscribers:string; placeholder:string; button:string; note:string };
  app: { eyebrow:string; title:string; description:string; appStore:string; playStore:string; rating:string };
};
export type LocaleProps = { locale: Locale };
