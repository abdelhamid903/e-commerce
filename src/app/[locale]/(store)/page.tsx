import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { HomePage } from "@/features/storefront/home/home-page";
export default async function Page({ params }: PageProps<"/[locale]">) {
 const { locale } = await params; if (!hasLocale(locale)) notFound();
 const dictionary = await getDictionary(locale);
 return <HomePage locale={locale} content={dictionary.home} />;
}
