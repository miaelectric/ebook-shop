import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

// 구글 로그인 설정. 키는 환경 변수에서 읽는다(.env.example 참고).
// 세션은 JWT라 DB가 필요 없다. 이메일·프로필 사진은 요청하지 않는다(openid profile).
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
      authorization: { params: { scope: "openid profile" } },
    }),
  ],
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};
