"use server";

import {
  AddProductToWishlist as addProduct,
  RemoveProductFromWishlist as removeProduct,
} from "@/lib/wishlist-api";

export async function AddProductToWishlist(productId: string) {
  return addProduct(productId);
}

export async function RemoveProductFromWishlist(productId: string) {
  return removeProduct(productId);
}
