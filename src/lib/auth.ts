import type { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import KakaoProvider from "next-auth/providers/kakao";

// 구글·카카오 로그인 설정. 키는 환경 변수에서 읽는다(.env.example 참고).
// - 키가 있는 제공자만 켜진다. 카카오 키를 아직 안 넣었으면 구글만 보인다.
// - 세션은 JWT라 DB가 필요 없다. 이름(닉네임)만 요청하고 이메일·프로필 사진은 요청하지 않는다.

export type LoginProvider = "google" | "kakao";

const env = (k: string) => process.env[k]?.trim() || "";

/** 키가 설정된 제공자 목록 (로그인 화면에 보여 줄 버튼) */
export function enabledProviders(): LoginProvider[] {
  const list: LoginProvider[] = [];
  if (env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET")) list.push("google");
  if (env("KAKAO_CLIENT_ID")) list.push("kakao");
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
  return list;
}

export const authOptions: NextAuthOptions = {
  providers: providers(),
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  // 로그인 버튼과 오류 안내는 /login 화면에서 보여 준다
  pages: { signIn: "/login", error: "/login" },
};
