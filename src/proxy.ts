import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export default async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/en", request.url));
  }

  const token = await getToken({ req: request });
  if (!token) {
    const locale = request.nextUrl.pathname.startsWith("/ar/") ? "ar" : "en";
    return NextResponse.redirect(new URL(`/${locale}/login`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/en/account/settings",
    "/ar/account/settings",
    "/en/cart",
    "/ar/cart",
    "/en/checkout",
    "/ar/checkout",
    "/en/orders",
    "/ar/orders",
    "/en/wishlist",
    "/ar/wishlist",
  ],
};
