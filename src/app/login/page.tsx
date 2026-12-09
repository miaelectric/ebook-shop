import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { LoginButtons } from "@/components/LoginButtons";
import { enabledProviders } from "@/lib/auth";

export const metadata: Metadata = {
  title: "로그인 | 북스토어",
  robots: { index: false },
};

export default function LoginPage() {
  const providers = enabledProviders();

  return (
    <>
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-center text-2xl font-extrabold">로그인</h1>
          <p className="mt-2 text-center text-sm text-gray-600">
            간편하게 로그인하고 전자책을 만나보세요.
          </p>

          <div className="mt-6">
            {providers.length > 0 ? (
              <Suspense fallback={<div className="h-12" />}>
                <LoginButtons providers={providers} />
              </Suspense>
            ) : (
              <p className="text-center text-sm text-gray-500">지금은 로그인을 사용할 수 없어요.</p>
            )}
          </div>

          <p className="mt-6 text-center text-xs text-gray-400">
            이름(닉네임)만 받아 오며, 이메일과 프로필 사진은 받지 않아요.
          </p>
        </div>
      </main>
    </>
  );
}
