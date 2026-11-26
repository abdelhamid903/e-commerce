export type StoreCategory = {
  id: string;
  name: string;
  slug: string;
  image: string;
};

type ApiCategory = {
  _id: string;
  name: string;
  slug: string;
  image: string;
};

type CategoriesResponse = {
  data?: ApiCategory[] | ApiCategory;
};

async function fetchCategoryData(path: string): Promise<CategoriesResponse> {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v1/categories${path}`);

  if (!response.ok) {
    throw new Error(`Categories API request failed (${response.status}).`);
  }

  return (await response.json()) as CategoriesResponse;
}

function mapCategory(category: ApiCategory): StoreCategory {
  return {
    id: category._id,
    name: category.name,
    slug: category.slug,
    image: category.image,
  };
}

export async function getCategories(): Promise<StoreCategory[]> {
  const payload = await fetchCategoryData("");
  return Array.isArray(payload.data) ? payload.data.map(mapCategory) : [];
}

export async function getCategoryById(id: string): Promise<StoreCategory | null> {
  const payload = await fetchCategoryData(`/${encodeURIComponent(id)}`);
  return payload.data && !Array.isArray(payload.data) ? mapCategory(payload.data) : null;
}
