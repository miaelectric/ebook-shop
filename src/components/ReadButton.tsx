"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

// 책 상세의 '바로 읽기' 버튼. 읽던 기록이 있으면(이 브라우저 또는 계정) '이어 읽기'로 바뀐다.
export function ReadButton({ bookId }: { bookId: string }) {
  const { status } = useSession();
  const [hasProgress, setHasProgress] = useState(false);

  useEffect(() => {
    if (status === "loading") return;
    let cancelled = false;
    (async () => {
      let found = false;
      try {
        found = (JSON.parse(localStorage.getItem(`reading:${bookId}`) ?? "null")?.para ?? 0) > 0;
      } catch {}
      if (!found && status === "authenticated") {
        const res = await fetch(`/api/progress/${bookId}`, { cache: "no-store" }).catch(() => null);
        found = ((res?.ok ? (await res.json()).progress?.para : 0) ?? 0) > 0;
      }
      if (!cancelled) setHasProgress(found);
    })();
    return () => {
      cancelled = true;
    };
  }, [bookId, status]);

  return (
    <Link
      href={`/books/${bookId}/read`}
      className="mt-5 block rounded-lg bg-indigo-600 px-6 py-3 text-center font-semibold text-white hover:bg-indigo-700"
    >
      {hasProgress ? "이어 읽기" : "바로 읽기"}
    </Link>
  );
}
