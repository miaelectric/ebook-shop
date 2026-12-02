import { BookCard } from "@/components/BookCard";
import { Header } from "@/components/Header";
import { type Book, books, categories } from "@/data/books";

export default function Home() {
  const bestsellers = books.filter((b) => b.badge === "BEST");
  const newArrivals = books.filter((b) => b.badge === "NEW");

  return (
    <>
      <Header />

      <main className="flex-1">
        {/* 히어로 배너 */}
        <section className="bg-gradient-to-br from-indigo-600 to-violet-500 text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-16 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-widest opacity-80">
              Ebook Store
            </p>
            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl">
              언제 어디서나,
              <br />
              읽고 싶은 책을 바로.
            </h1>
            <p className="max-w-xl text-white/85">
              구매 즉시 다운로드. 수천 권의 전자책을 합리적인 가격으로 만나보세요.
            </p>
            <a
              href="#all"
              className="mt-2 w-fit rounded-full bg-white px-6 py-3 font-semibold text-indigo-700 shadow hover:bg-indigo-50"
            >
              전자책 둘러보기
            </a>
          </div>
        </section>

        {/* 카테고리 */}
        <section className="mx-auto max-w-6xl px-4 pt-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <span
                key={c}
                className="rounded-full border border-gray-300 px-4 py-1.5 text-sm text-gray-700 hover:border-indigo-500 hover:text-indigo-600"
              >
                {c}
              </span>
            ))}
          </div>
        </section>

        <BookSection title="🔥 베스트셀러" books={bestsellers} />
        <BookSection title="✨ 신간" books={newArrivals} />
        <BookSection id="all" title="📖 전체 전자책" books={books} />
      </main>

      <footer className="mt-16 border-t border-gray-200 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-gray-500">
          © 2026 북스토어. All rights reserved.
        </div>
      </footer>
    </>
  );
}

function BookSection({
  id,
  title,
  books,
}: {
  id?: string;
  title: string;
  books: Book[];
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-12">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
