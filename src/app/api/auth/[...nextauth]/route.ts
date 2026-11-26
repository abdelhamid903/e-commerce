import { nextAuthconfig } from "@/lib/nextauth.config";
import NextAuth from "next-auth";

const Handler = NextAuth(nextAuthconfig);

export { Handler as GET, Handler as POST };