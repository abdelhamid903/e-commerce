import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthconfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "test login",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(data) {
        if (!data?.email || !data.password) return null;

        const res = await fetch(
          `${process.env.API_BASE_URL}/api/v1/auth/signin`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email: data.email, password: data.password }),
          },
        );
        const resdata = await res.json().catch(() => null);
        const user = resdata?.user ?? {};
        const id = user._id ?? user.id ?? user.email ?? data.email;
        if (res.ok && resdata?.message === "success" && typeof resdata.token === "string") {
          return {
            id: String(id),
            name: typeof user.name === "string" ? user.name : data.email,
            email: typeof user.email === "string" ? user.email : data.email,
            tokenFromBackend: resdata.token,
          };
        }

        return null;
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    jwt(params) {
      if (params.user){
        params.token.tokenJWT=params.user.tokenFromBackend
      }
      return params.token
    },
    session(params) {
      return params.session
    },
  }
};
