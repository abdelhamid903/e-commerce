"use server";

import type { Locale } from "@/i18n/config";
import {
  CreateCashOrder as createCashOrder,
  CreateCashOrderFromCart as createCashOrderFromCart,
  PaymentOrder as createPaymentOrder,
  type OrderShippingAddress,
} from "@/lib/orders-api";

export async function CreateCashOrder(shippingAddress: OrderShippingAddress, cartId: string) {
  await createCashOrder(shippingAddress, cartId);
  return { success: true };
}

export async function CreateCashOrderFromCart(
  shippingAddress: OrderShippingAddress,
  cartId: string,
) {
  await createCashOrderFromCart(shippingAddress, cartId);
  return { success: true };
}

export async function PaymentOrder(
  shippingAddress: OrderShippingAddress,
  cartId: string,
  locale: Locale,
) {
  return createPaymentOrder(shippingAddress, cartId, locale);
}
