import { getMyToken } from "@/lib/getMyToken";

async function getWishlistContext() {
  const token = await getMyToken();
  if (!token) throw new Error("Please sign in to manage your wishlist.");

  const configuredBaseUrl = process.env.API_BASE_URL;
  if (!configuredBaseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  return { token, baseUrl: configuredBaseUrl.replace(/\/+$/, "") };
}

async function readResponse(response: Response) {
  const payload = await response.json().catch(() => null);
  if (!response.ok) throw new Error(payload?.message ?? "Could not complete the wishlist request.");
  return payload;
}

export async function GetWishlistItems() {
  const { baseUrl, token } = await getWishlistContext();
  const response = await fetch(`${baseUrl}/api/v1/wishlist`, {
    headers: { token },
    cache: "no-store",
  });
  return readResponse(response);
}

export async function AddProductToWishlist(productId: string) {
  if (typeof productId !== "string" || !productId.trim()) throw new Error("A valid product is required.");
  const { baseUrl, token } = await getWishlistContext();
  const response = await fetch(`${baseUrl}/api/v1/wishlist`, {
    method: "POST",
    headers: { token, "Content-Type": "application/json" },
    body: JSON.stringify({ productId }),
  });
  await readResponse(response);
  return { success: true };
}

export async function RemoveProductFromWishlist(productId: string) {
  if (typeof productId !== "string" || !productId.trim()) throw new Error("A valid product is required.");
  const { baseUrl, token } = await getWishlistContext();
  const response = await fetch(`${baseUrl}/api/v1/wishlist/${encodeURIComponent(productId)}`, {
    method: "DELETE",
    headers: { token },
  });
  await readResponse(response);
  return { success: true };
}
