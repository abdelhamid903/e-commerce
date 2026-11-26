import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getMyToken(){
  const cookieStore = await cookies();
  const sessionToken =
    cookieStore.get("__Secure-next-auth.session-token")?.value ??
    cookieStore.get("next-auth.session-token")?.value;
  const secret = process.env.NEXTAUTH_SECRET;

  if (!sessionToken || !secret) return null;

  const token = await decode({ token: sessionToken, secret });
  return typeof token?.tokenJWT === "string" ? token.tokenJWT : null;
}
