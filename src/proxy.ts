import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export default async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/en", request.url));
  }

  if (pathname === "/login") {
    const callbackUrl = request.nextUrl.searchParams.get("callbackUrl");
    let locale = "en";
    if (callbackUrl) {
      try {
        const callbackPath = new URL(callbackUrl, request.url).pathname;
        if (callbackPath === "/ar" || callbackPath.startsWith("/ar/")) locale = "ar";
      } catch {
        // Keep the default locale when NextAuth provides an invalid callback URL.
      }
    }

    const localizedLogin = request.nextUrl.clone();
    localizedLogin.pathname = `/${locale}/login`;
    return NextResponse.redirect(localizedLogin);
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
    "/login",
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
