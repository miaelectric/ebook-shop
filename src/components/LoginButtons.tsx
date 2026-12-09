"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import type { LoginProvider } from "@/lib/auth";

const STYLE: Record<LoginProvider, { label: string; className: string; icon: string }> = {
  kakao: {
    label: "카카오로 시작하기",
    className: "bg-[#FEE500] text-[#191919] hover:brightness-95",
    icon: "💬",
  },
  naver: {
    label: "네이버로 시작하기",
    className: "bg-[#03C75A] text-white hover:brightness-95",
    icon: "N",
  },
  google: {
    label: "구글로 시작하기",
    className: "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50",
    icon: "G",
  },
};

// next-auth가 로그인 실패 시 붙여 주는 ?error= 코드
const ERRORS: Record<string, string> = {
  OAuthCallback: "로그인 중 문제가 생겼어요. 다시 시도해 주세요.",
  OAuthSignin: "로그인을 시작하지 못했어요. 잠시 후 다시 시도해 주세요.",
  AccessDenied: "로그인이 취소되었어요.",
  Callback: "로그인 중 문제가 생겼어요. 다시 시도해 주세요.",
};

export function LoginButtons({ providers }: { providers: LoginProvider[] }) {
  const params = useSearchParams();
  const error = params.get("error");
  const raw = params.get("callbackUrl") ?? "/";
  // 다른 사이트로 돌려보내지 않도록 같은 사이트 주소만 허용
  let callbackUrl = "/";
  try {
    const url = new URL(raw, window.location.origin);
    if (url.origin === window.location.origin) callbackUrl = url.pathname + url.search;
  } catch {}

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <p className="mb-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {ERRORS[error] ?? "로그인하지 못했어요. 다시 시도해 주세요."}
        </p>
      )}
      {providers.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => signIn(p, { callbackUrl })}
          className={`flex h-12 items-center justify-center gap-2 rounded-xl font-semibold ${STYLE[p].className}`}
        >
          <span className="font-bold">{STYLE[p].icon}</span>
          {STYLE[p].label}
        </button>
      ))}
    </div>
  );
}
