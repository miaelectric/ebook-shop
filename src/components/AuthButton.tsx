"use client";

import { signIn, signOut, useSession } from "next-auth/react";

export function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="text-gray-400">…</span>;
  }

  if (!session) {
    return (
      <button type="button" onClick={() => signIn("google")} className="hover:text-indigo-600">
        로그인
      </button>
    );
  }

  return (
    <span className="flex items-center gap-2">
      <span className="max-w-[8rem] truncate text-gray-900">{session.user?.name ?? "회원"}님</span>
      <button type="button" onClick={() => signOut()} className="text-gray-500 hover:text-indigo-600">
        로그아웃
      </button>
    </span>
  );
}
