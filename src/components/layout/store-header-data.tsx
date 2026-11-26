import type { Locale } from "@/i18n/config";
import { getCategories } from "@/api/categories";
import { StoreHeader } from "./store-header";

type NavigationLabels = React.ComponentProps<typeof StoreHeader>["labels"];
type CategoryLabels = {
  title: string;
  categoryNames: Record<string, string>;
};

export async function StoreHeaderData({
  locale,
  labels,
  categoryLabels,
}: {
  locale: Locale;
  labels: NavigationLabels;
  categoryLabels: CategoryLabels;
}) {
  const categories = await getCategories().catch((error: unknown) => {
    console.error("Could not load navigation categories:", error);
    return [];
  });

  return (
    <StoreHeader
      locale={locale}
      labels={labels}
      categories={categories}
      allCategoriesLabel={categoryLabels.title}
      categoryNames={categoryLabels.categoryNames}
    />
  );
}
