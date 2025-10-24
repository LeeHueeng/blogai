import NextAuth from "next-auth";
import Naver from "next-auth/providers/naver";

const handler = NextAuth({
  providers: [
    Naver({
      clientId: process.env.NAVER_CLIENT_ID || "",
      clientSecret: process.env.NAVER_CLIENT_SECRET || "",
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async signIn() {
      // 첫 로그인 시 자동 가입 허용
      return true;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
