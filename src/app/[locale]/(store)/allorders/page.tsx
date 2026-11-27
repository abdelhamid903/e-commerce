import { hasLocale } from "@/i18n/dictionaries";
import { notFound, redirect } from "next/navigation";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(locale)) notFound();

  redirect(`/${locale}/orders`);
}
