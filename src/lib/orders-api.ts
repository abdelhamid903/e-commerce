import { getMyToken } from "@/lib/getMyToken";
import type { Locale } from "@/i18n/config";

export type OrderShippingAddress = {
  details: string;
  phone: string;
  city: string;
  postalCode?: string;
};

function cleanShippingAddress(address: OrderShippingAddress) {
  const cleaned = {
    details: typeof address?.details === "string" ? address.details.trim() : "",
    phone: typeof address?.phone === "string" ? address.phone.trim() : "",
    city: typeof address?.city === "string" ? address.city.trim() : "",
    postalCode: typeof address?.postalCode === "string" ? address.postalCode.trim() : "",
  };

  if (!cleaned.details || !cleaned.phone || !cleaned.city) {
    throw new Error("Shipping details, phone, and city are required.");
  }

  return cleaned;
}

async function getOrderApiContext() {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Please sign in to manage your orders.");
  }

  const configuredBaseUrl = process.env.API_BASE_URL;
  if (!configuredBaseUrl) {
    throw new Error("API_BASE_URL is missing. Add it to .env.local and restart Next.js.");
  }

  return {
    token,
    baseUrl: configuredBaseUrl.replace(/\/+$/, ""),
  };
}

async function readOrderResponse(response: Response) {
  const responseData = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(responseData?.message ?? "Could not complete the order request.");
  }

  return responseData;
}

function getCheckoutUrl(responseData: unknown) {
  const root = typeof responseData === "object" && responseData !== null
    ? responseData as Record<string, unknown>
    : null;
  const data = typeof root?.data === "object" && root.data !== null
    ? root.data as Record<string, unknown>
    : null;
  const session = typeof root?.session === "object" && root.session !== null
    ? root.session as Record<string, unknown>
    : null;
  const dataSession = typeof data?.session === "object" && data.session !== null
    ? data.session as Record<string, unknown>
    : null;
  const candidates = [
    root?.url,
    root?.checkoutUrl,
    root?.paymentUrl,
    root?.session,
    data?.url,
    data?.checkoutUrl,
    data?.paymentUrl,
    data?.session,
    session?.url,
    dataSession?.url,
  ];

  for (const candidate of candidates) {
    if (typeof candidate !== "string") continue;
    try {
      const url = new URL(candidate);
      if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
    } catch {
      continue;
    }
  }

  throw new Error("Payment provider did not return a checkout URL.");
}

function getUserIdFromToken(token: string) {
  const payloadPart = token.split(".")[1];
  if (!payloadPart) return null;

  try {
    const payload = JSON.parse(Buffer.from(payloadPart, "base64url").toString("utf8")) as Record<string, unknown>;
    const user = typeof payload.user === "object" && payload.user !== null
      ? payload.user as Record<string, unknown>
      : null;
    const candidates = [
      payload.userId,
      payload.id,
      payload._id,
      payload.sub,
      user?.userId,
      user?.id,
      user?._id,
    ];

    return candidates.find((value): value is string => typeof value === "string" && value.length > 0) ?? null;
  } catch {
    return null;
  }
}

export async function GetAllOrders() {
  const { baseUrl, token } = await getOrderApiContext();
  const response = await fetch(`${baseUrl}/api/v1/orders/`, {
    headers: { token },
    cache: "no-store",
  });

  return readOrderResponse(response);
}

export async function GetUserOrders() {
  const { baseUrl, token } = await getOrderApiContext();
  const userId = getUserIdFromToken(token);
  if (!userId) {
    throw new Error("Could not identify your account. Please sign in again.");
  }

  const response = await fetch(`${baseUrl}/api/v1/orders/user/${encodeURIComponent(userId)}`, {
    headers: { token },
    cache: "no-store",
  });

  return readOrderResponse(response);
}

export async function CreateCashOrder(shippingAddress: OrderShippingAddress, cartId: string) {
  if (typeof cartId !== "string" || !cartId.trim()) {
    throw new Error("A valid cart is required.");
  }

  const { baseUrl, token } = await getOrderApiContext();
  const address = cleanShippingAddress(shippingAddress);
  const response = await fetch(`${baseUrl}/api/v1/orders/${encodeURIComponent(cartId)}`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      shippingAddress: {
        details: address.details,
        phone: address.phone,
        city: address.city,
      },
    }),
  });

  return readOrderResponse(response);
}

export async function CreateCashOrderFromCart(
  shippingAddress: OrderShippingAddress,
  cartId: string,
) {
  if (typeof cartId !== "string" || !cartId.trim()) {
    throw new Error("A valid cart is required.");
  }

  const { baseUrl, token } = await getOrderApiContext();
  const address = cleanShippingAddress(shippingAddress);
  const response = await fetch(`${baseUrl}/api/v2/orders/${encodeURIComponent(cartId)}`, {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      shippingAddress: {
        details: address.details,
        phone: address.phone,
        city: address.city,
        ...(address.postalCode ? { postalCode: address.postalCode } : {}),
      },
    }),
  });

  return readOrderResponse(response);
}

export async function PaymentOrder(
  shippingAddress: OrderShippingAddress,
  cartId: string,
  locale: Locale,
) {
  if (typeof cartId !== "string" || !cartId.trim()) {
    throw new Error("A valid cart is required.");
  }
  if (locale !== "en" && locale !== "ar") {
    throw new Error("Unsupported locale.");
  }

  const { baseUrl, token } = await getOrderApiContext();
  const address = cleanShippingAddress(shippingAddress);
  const appBaseUrl = process.env.NEXTAUTH_URL
    ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined)
    ?? (process.env.NODE_ENV === "production" ? undefined : "http://localhost:3000");
  if (!appBaseUrl) throw new Error("NEXTAUTH_URL is required to start payment in production.");

  const appUrl = new URL(appBaseUrl);
  const returnUrl = new URL(`/${locale}`, appUrl).toString().replace(/\/$/, "");
  const query = new URLSearchParams({ url: returnUrl });
  const response = await fetch(
    `${baseUrl}/api/v1/orders/checkout-session/${encodeURIComponent(cartId)}?${query}`,
    {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        shippingAddress: {
          details: address.details,
          phone: address.phone,
          city: address.city,
        },
      }),
    },
  );

  const responseData = await readOrderResponse(response);
  return { url: getCheckoutUrl(responseData) };
}
