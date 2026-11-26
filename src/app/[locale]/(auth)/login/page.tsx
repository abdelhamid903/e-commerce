
import Login from "./Login";
import { getDictionary, hasLocale } from "@/i18n/dictionaries";
import { notFound } from "next/navigation";
import { Link } from "lucide-react";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
    const dictionary = await getDictionary(locale);
    const copy = dictionary.auth.signup;
  const isArabic = locale === "ar";
  return (
    <>
      <div className="grid min-h-screen w-full lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.15fr)]">
        <aside className="flex items-start bg-primary px-8 py-12 text-primary-foreground sm:px-12 lg:px-16 lg:py-16">
          <div className="max-w-xl text-start">
            <Link
              href={`/${locale}`}
              className="text-sm font-semibold tracking-wide uppercase opacity-90"
            >
              {copy.eyebrow}
            </Link>
            <h1 className="mt-6 text-3xl font-semibold leading-snug tracking-tight sm:text-4xl">
              {copy.panelTitle}
            </h1>
            <p className="mt-4 text-base leading-7 text-primary-foreground/90">
              {copy.panelDescription}
            </p>
            <ul className="mt-8 space-y-3 text-sm leading-6 text-primary-foreground/90">
              {copy.benefits.map((benefit) => (
                <li key={benefit} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary-foreground" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section className="flex items-start bg-background px-6 py-12 sm:px-10 lg:px-16 lg:py-16">
          <div className="w-full max-w-xl">
            <Login locale={locale} copy={copy} />
          </div>
        </section>
      </div>
    </>
  );
}
