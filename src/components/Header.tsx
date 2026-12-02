import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="shrink-0 text-xl font-extrabold text-indigo-600">
          📚 북스토어
        </Link>

        <form action="/" className="hidden flex-1 sm:block">
          <input
            type="search"
            name="q"
            placeholder="읽고 싶은 전자책을 검색해 보세요"
            className="w-full rounded-full border border-gray-300 bg-gray-50 px-4 py-2 text-sm outline-none focus:border-indigo-500 focus:bg-white"
          />
        </form>

        <nav className="ml-auto flex items-center gap-4 text-sm font-medium text-gray-700">
          <Link href="/" className="hover:text-indigo-600">로그인</Link>
          <Link href="/" className="hover:text-indigo-600">장바구니</Link>
        </nav>
      </div>
    </header>
  );
}
