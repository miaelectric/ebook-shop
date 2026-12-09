"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCallback, useEffect, useRef, useState } from "react";

// 쪽 넘김 읽기 화면 + '읽던 위치' 저장/복원
// - 위치는 문단 번호로 저장한다 (쪽 나누기를 바꿔도 같은 곳으로 돌아오게)
// - 이 브라우저(localStorage)에 늘 저장하고, 로그인했으면 계정(/api/progress)에도 저장한다
// - 다시 열면 둘 중 더 최근 위치에서 이어 읽는다

type Saved = { para: number; updatedAt: number };

const localKey = (bookId: string) => `reading:${bookId}`;

function readLocal(bookId: string): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(localKey(bookId)) ?? "null");
    return Number.isInteger(v?.para) && typeof v?.updatedAt === "number" ? v : null;
  } catch {
    return null;
  }
}

async function readServer(bookId: string): Promise<Saved | null> {
  try {
    const res = await fetch(`/api/progress/${bookId}`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()).progress ?? null;
  } catch {
    return null;
  }
}

export function Reader({
  bookId,
  paragraphs,
  pages,
}: {
  bookId: string;
  paragraphs: string[];
  pages: [number, number][];
}) {
  const { status } = useSession();
  const loggedIn = status === "authenticated";
  const [page, setPage] = useState(0);
  const [restored, setRestored] = useState(false);
  const [resumedFrom, setResumedFrom] = useState<number | null>(null);
  const pending = useRef<number | null>(null); // 아직 계정에 못 보낸 문단 번호
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const top = useRef<HTMLDivElement>(null);

  const pageOfPara = useCallback(
    (para: number) => Math.max(0, pages.findIndex(([s, e]) => para >= s && para < e)),
    [pages],
  );

  // 1) 처음 열 때: 로그인 여부가 정해지면 저장된 위치를 불러온다 (한 번만)
  useEffect(() => {
    if (restored || status === "loading") return;
    let cancelled = false;
    (async () => {
      const local = readLocal(bookId);
      const server = status === "authenticated" ? await readServer(bookId) : null;
      if (cancelled) return;
      const latest = [local, server]
        .filter((s): s is Saved => s !== null)
        .sort((a, b) => b.updatedAt - a.updatedAt)[0];
      const p = latest ? pageOfPara(latest.para) : 0;
      if (p > 0) {
        setPage(p);
        setResumedFrom(p);
      }
      setRestored(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [bookId, status, restored, pageOfPara]);

  // 계정에 보내기 (쪽을 빠르게 넘길 때는 마지막 것만 1초 뒤에 보낸다)
  const flush = useCallback(
    (beacon = false) => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      const para = pending.current;
      if (para === null) return;
      pending.current = null;
      const body = JSON.stringify({ para });
      if (beacon && navigator.sendBeacon) {
        navigator.sendBeacon(`/api/progress/${bookId}`, new Blob([body], { type: "application/json" }));
      } else {
        fetch(`/api/progress/${bookId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body,
          keepalive: true,
        }).catch(() => {});
      }
    },
    [bookId],
  );

  // 2) 쪽이 바뀔 때마다 저장
  useEffect(() => {
    if (!restored) return;
    const para = pages[page][0];
    localStorage.setItem(localKey(bookId), JSON.stringify({ para, updatedAt: Date.now() }));
    if (!loggedIn) return;
    pending.current = para;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => flush(), 1000);
  }, [page, restored, loggedIn, bookId, pages, flush]);

  // 창을 닫거나 다른 탭으로 갈 때 못 보낸 위치를 마저 보낸다
  useEffect(() => {
    const onHide = () => flush(true);
    const onVisibility = () => document.visibilityState === "hidden" && flush(true);
    window.addEventListener("pagehide", onHide);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pagehide", onHide);
      document.removeEventListener("visibilitychange", onVisibility);
      flush();
    };
  }, [flush]);

  const go = useCallback(
    (next: number) => {
      const p = Math.min(Math.max(next, 0), pages.length - 1);
      setPage(p);
      setResumedFrom(null);
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [pages.length],
  );

  // 키보드 ← → 로 쪽 넘기기
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(page + 1);
      if (e.key === "ArrowLeft") go(page - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, page]);

  const [start, end] = pages[page];
  const percent = Math.round(((page + 1) / pages.length) * 100);

  return (
    <div ref={top} className="mt-6 scroll-mt-4">
      {/* 저장 안내 */}
      <p className="text-xs text-gray-500">
        {loggedIn ? (
          "읽던 위치가 계정에 저장돼요. 다른 기기에서 로그인해도 이어서 볼 수 있어요."
        ) : status === "loading" ? (
          " "
        ) : (
          <>
            <Link href={`/login?callbackUrl=/books/${bookId}/read`} className="font-semibold text-indigo-600 hover:underline">
              로그인
            </Link>
            하면 읽던 위치를 계정에 저장해서 다른 기기에서도 이어 볼 수 있어요.
          </>
        )}
      </p>

      {resumedFrom !== null && (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-lg bg-indigo-50 px-4 py-3 text-sm text-indigo-800">
          <span>지난번 읽던 {resumedFrom + 1}쪽부터 이어서 보여 드려요.</span>
          <button type="button" onClick={() => go(0)} className="shrink-0 font-semibold underline">
            처음부터
          </button>
        </div>
      )}

      {/* 진행 막대 */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
        <div className="h-full bg-indigo-500 transition-all" style={{ width: `${percent}%` }} />
      </div>

      <article
        className={`mt-6 min-h-[50vh] space-y-5 text-[17px] leading-8 text-gray-800 transition-opacity ${
          restored ? "opacity-100" : "opacity-0"
        }`}
      >
        {paragraphs.slice(start, end).map((p, i) => (
          <p key={start + i} className="break-keep">
            {p}
          </p>
        ))}
      </article>

      {/* 쪽 넘기기 */}
      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => go(page - 1)}
          disabled={page === 0}
          className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-40"
        >
          ‹ 이전
        </button>
        <span className="text-sm text-gray-500">
          {page + 1} / {pages.length}쪽
        </span>
        {page < pages.length - 1 ? (
          <button
            type="button"
            onClick={() => go(page + 1)}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700"
          >
            다음 ›
          </button>
        ) : (
          <Link
            href={`/books/${bookId}`}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700"
          >
            다 읽었어요
          </Link>
        )}
      </div>
    </div>
  );
}
