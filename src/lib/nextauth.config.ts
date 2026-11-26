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
        const resdata = await res.json();
        const id = resdata?.user?._id ?? resdata?.user?.id;
        if (res.ok && resdata?.message === "success" && typeof id === "string" && typeof resdata.token === "string") {
          return {
            id,
            name: resdata.user.name,
            email: resdata.user.email,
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
