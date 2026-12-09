import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import KakaoProvider from "next-auth/providers/kakao";
import NaverProvider from "next-auth/providers/naver";

// 구글·카카오·네이버 로그인 설정. 키는 환경 변수에서 읽는다(.env.example 참고).
// - 키가 있는 제공자만 켜진다. 키를 안 넣은 서비스는 로그인 버튼이 보이지 않는다.
// - 세션은 JWT라 DB가 필요 없다. 이름(닉네임)만 요청하고 이메일·프로필 사진은 요청하지 않는다.

export type LoginProvider = "google" | "kakao" | "naver";

const env = (k: string) => process.env[k]?.trim() || "";

/** 키가 설정된 제공자 목록 (로그인 화면에 보여 줄 버튼) */
export function enabledProviders(): LoginProvider[] {
  const list: LoginProvider[] = [];
  if (env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET")) list.push("google");
  if (env("KAKAO_CLIENT_ID")) list.push("kakao");
  if (env("NAVER_CLIENT_ID") && env("NAVER_CLIENT_SECRET")) list.push("naver");
  return list;
}

function providers() {
  const list = [];
  if (env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET")) {
    list.push(
      GoogleProvider({
        clientId: env("GOOGLE_CLIENT_ID"),
        clientSecret: env("GOOGLE_CLIENT_SECRET"),
        authorization: { params: { scope: "openid profile" } },
      }),
    );
  }
  if (env("KAKAO_CLIENT_ID")) {
    list.push(
      KakaoProvider({
        // 카카오 REST API 키. 카카오 콘솔에서 Client Secret을 켰다면 KAKAO_CLIENT_SECRET도 넣는다.
        clientId: env("KAKAO_CLIENT_ID"),
        clientSecret: env("KAKAO_CLIENT_SECRET"),
        authorization: {
          url: "https://kauth.kakao.com/oauth/authorize",
          params: { scope: "profile_nickname" },
        },
        // Client Secret을 안 쓰면 client_id만 보내는 방식으로 토큰을 받는다
        ...(env("KAKAO_CLIENT_SECRET") ? {} : { client: { token_endpoint_auth_method: "none" } }),
      }),
    );
  }
  if (env("NAVER_CLIENT_ID") && env("NAVER_CLIENT_SECRET")) {
    list.push(
      NaverProvider({
        // 네이버는 받을 정보를 scope가 아니라 네이버 개발자센터 '제공 정보 선택'에서 정한다(닉네임만 고르면 된다).
        clientId: env("NAVER_CLIENT_ID"),
        clientSecret: env("NAVER_CLIENT_SECRET"),
        // 다른 항목이 넘어와도 이메일·프로필 사진은 버리고 이름(닉네임)만 쓴다
        profile(profile) {
          return { id: profile.response.id, name: profile.response.nickname ?? null };
        },
      }),
    );
  }
  return list;
}

export const authOptions: NextAuthOptions = {
  providers: providers(),
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  // 로그인 버튼과 오류 안내는 /login 화면에서 보여 준다
  pages: { signIn: "/login", error: "/login" },
  callbacks: {
    // 처음 로그인할 때 어느 서비스로 들어왔는지 토큰에 적어 둔다 (읽던 위치를 회원별로 저장하는 데 씀)
    jwt({ token, account }) {
      if (account) token.provider = account.provider;
      return token;
    },
  },
};

/** 로그인한 회원을 구분하는 값 "<제공자>:<회원 번호>". 서비스가 달라도 번호가 겹치지 않게 제공자를 붙인다. */
export function userIdFromToken(token: { sub?: string; provider?: unknown } | null): string | null {
  if (!token?.sub) return null;
  return `${typeof token.provider === "string" ? token.provider : "user"}:${token.sub}`;
}
