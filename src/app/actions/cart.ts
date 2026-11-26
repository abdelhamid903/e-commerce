"use server";

import { getMyToken } from "@/lib/getMyToken";

export async function addToCart(productId: string, count = 1) {
  if (!productId || !Number.isInteger(count) || count < 1) {
    throw new Error("A valid product is required.");
  }

  const token = await getMyToken();
  if (!token) {
    throw new Error("Please sign in before adding items to your cart.");
  }

  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v2/cart`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId, count }),
  });

  const responseData = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(responseData?.message ?? "Could not add this product to your cart.");
  }

  return responseData;
}


export async function GetallCartItems() {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Please sign in to view your cart.");
  }

  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v2/cart`, {
    headers: { token },
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Could not load your cart.");
  }

  return response.json();
}

export async function removeCartItem(productId: string) {
  if (!productId) {
    throw new Error("A valid product is required.");
  }

  const token = await getMyToken();
  if (!token) {
    throw new Error("Please sign in to update your cart.");
  }

  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v2/cart/${encodeURIComponent(productId)}`, {
    method: "DELETE",
    headers: { token },
  });
  const responseData = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(responseData?.message ?? "Could not remove this product from your cart.");
  }

  return responseData;
}

export async function clearCart() {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Please sign in to update your cart.");
  }

  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v2/cart`, {
    method: "DELETE",
    headers: { token },
  });
  const responseData = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(responseData?.message ?? "Could not clear your cart.");
  }

  return responseData;
}

export async function updateCartProductCount(productId: string, count: number) {
  const token = await getMyToken();
  if (!productId || !Number.isInteger(count) || count < 1) {
    throw new Error("A valid product and quantity are required.");
  }
  if (!token) {
    throw new Error("Please sign in to update your cart.");
  }

  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  const response = await fetch(`${baseUrl}/api/v2/cart/${encodeURIComponent(productId)}`, {
    method: "PUT",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ count }),
  });
  const responseData = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(responseData?.message ?? "Could not update this product quantity.");
  }

  return responseData;
}

