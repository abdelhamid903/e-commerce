"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

export function LocaleSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const otherLocale = locale === "ar" ? "en" : "ar";
  const segments = pathname.split("/");
  segments[1] = otherLocale;
  return <Link className="rounded-md border border-border px-3 py-2 text-sm" href={segments.join("/")}>{label}</Link>;
}
