import { ScreenPlaceholder } from "@/components/shared/screen-placeholder";
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isArabic = locale === "ar";
  return <ScreenPlaceholder locale={locale} title={isArabic ? "التحقق من رمز إعادة التعيين" : "Verify reset code"} />;
}
