export type StoreBrand = {
  id: string;
  name: string;
  slug: string;
  image: string;
};

type ApiBrand = {
  _id: string;
  name: string;
  slug: string;
  image: string;
};

type BrandsResponse = {
  data?: ApiBrand[] | ApiBrand;
};

async function fetchBrandData(path: string): Promise<BrandsResponse> {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v1/brands${path}`);
  if (!response.ok) {
    throw new Error(`Brands API request failed (${response.status}).`);
  }

  return (await response.json()) as BrandsResponse;
}

function mapBrand(brand: ApiBrand): StoreBrand {
  return { id: brand._id, name: brand.name, slug: brand.slug, image: brand.image };
}

export async function getBrands(): Promise<StoreBrand[]> {
  const payload = await fetchBrandData("");
  return Array.isArray(payload.data) ? payload.data.map(mapBrand) : [];
}

export async function getBrandById(id: string): Promise<StoreBrand | null> {
  const payload = await fetchBrandData(`/${encodeURIComponent(id)}`);
  return payload.data && !Array.isArray(payload.data) ? mapBrand(payload.data) : null;
}
