export function ScreenPlaceholder({ locale, title }: { locale: string; title: string }) {
  return <section className="mx-auto min-h-80 max-w-7xl px-5 py-12" dir={locale === "ar" ? "rtl" : "ltr"}>
    <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
    <div className="mt-8 rounded-xl border border-dashed border-border bg-card p-8 text-sm text-muted-foreground">
      {locale === "ar" ? "مكان مكونات هذه الشاشة." : "Screen components belong here."}
    </div>
  </section>;
}
