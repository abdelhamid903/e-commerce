import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { locales } from "@/i18n/config";
import { hasLocale } from "@/i18n/dictionaries";
import MySessionProvider from "@/components/layout/mySessionProvider";
import CartContextProvider from "@/context/CartContextProvider";

export const metadata: Metadata = {
  title: { default: "Freshcart", template: "%s | Freshcart" },
  description: "Fresh food and everyday essentials delivered to your door.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <MySessionProvider>
          <CartContextProvider>{children}</CartContextProvider>
        </MySessionProvider>
      </body>
    </html>
  );
}
