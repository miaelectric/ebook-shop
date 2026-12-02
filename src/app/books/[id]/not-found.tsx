import Link from "next/link";
import { Header } from "@/components/Header";

export default function BookNotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-6xl flex-1 flex-col items-center justify-center gap-4 px-4 py-24 text-center">
        <p className="text-5xl">📕</p>
        <h1 className="text-2xl font-bold">책을 찾을 수 없습니다</h1>
        <p className="text-gray-600">요청하신 전자책이 없거나 판매가 종료되었습니다.</p>
        <Link
          href="/"
          className="mt-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
        >
          홈으로 가기
        </Link>
      </main>
    </>
  );
}
