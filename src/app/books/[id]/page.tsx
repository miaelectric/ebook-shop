import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCard } from "@/components/BookCard";
import { BookCover } from "@/components/BookCover";
import { Header } from "@/components/Header";
import { ReadButton } from "@/components/ReadButton";
import { books, formatPrice, getBook, getRelatedBooks } from "@/data/books";

// 목업 데이터의 모든 책을 빌드 시점에 정적 페이지로 생성
export function generateStaticParams() {
  return books.map((b) => ({ id: b.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/books/[id]">): Promise<Metadata> {
  const { id } = await params;
  const book = getBook(id);
  if (!book) return { title: "책을 찾을 수 없습니다 | 북스토어" };
  return {
    title: `${book.title} - ${book.author} | 북스토어`,
    description: book.description,
  };
}

export default async function BookDetailPage({ params }: PageProps<"/books/[id]">) {
  const { id } = await params;
  const book = getBook(id);
  if (!book) notFound();

  const finalPrice = book.salePrice ?? book.price;
  const discount = book.salePrice
    ? Math.round((1 - book.salePrice / book.price) * 100)
    : 0;
  const related = getRelatedBooks(book);

  const info = [
    ["저자", book.author],
    ["출판사", book.publisher],
    // 저작권 만료 작품은 발표 연월만 알려져 있다
    book.source
      ? ["발표", `${book.publishedAt.slice(0, 4)}년 ${Number(book.publishedAt.slice(5, 7))}월`]
      : ["출간일", book.publishedAt.replaceAll("-", ".")],
    ["쪽수", book.pages ? `${book.pages}쪽` : null],
    ["파일 형식", book.format],
    ["카테고리", book.category],
  ].filter((row): row is [string, string] => row[1] !== null);

  return (
    <>
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        {/* 경로 표시 */}
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-indigo-600">홈</Link>
          <span className="mx-2">›</span>
          <span>{book.category}</span>
        </nav>

        {/* 상단: 표지 + 구매 정보 */}
        <section className="grid gap-8 md:grid-cols-[320px_1fr] md:gap-12">
          <BookCover book={book} size="lg" className="mx-auto w-full max-w-xs" />

          <div className="flex flex-col">
            <span className="text-sm font-medium text-indigo-600">{book.category}</span>
            <h1 className="mt-1 text-3xl font-extrabold leading-tight sm:text-4xl">
              {book.title}
            </h1>
            <p className="mt-2 text-gray-600">
              {book.author} 지음 · {book.publisher}
            </p>
            {book.rating !== undefined && (
              <p className="mt-2 text-amber-500">
                {"★".repeat(Math.round(book.rating))}
                <span className="ml-2 text-sm font-semibold text-gray-700">
                  {book.rating.toFixed(1)}
                </span>
              </p>
            )}

            <div className="mt-6 rounded-xl border border-gray-200 bg-gray-50 p-5">
              {discount > 0 && (
                <p className="text-sm text-gray-400 line-through">
                  정가 {formatPrice(book.price)}
                </p>
              )}
              <p className="flex items-baseline gap-2">
                {discount > 0 && (
                  <span className="text-2xl font-bold text-rose-600">{discount}%</span>
                )}
                <span className="text-3xl font-extrabold">{formatPrice(finalPrice)}</span>
              </p>
              <p className="mt-2 text-sm text-gray-500">
                전자책 · {book.format} ·{" "}
                {book.readable ? "사이트에서 바로 읽기" : book.pdfUrl ? "무료로 바로 다운로드" : "구매 후 바로 다운로드"}
              </p>

              {book.readable ? (
                <>
                  <ReadButton bookId={book.id} />
                  <p className="mt-3 text-xs text-gray-400">
                    ※ 로그인하면 읽던 위치가 저장돼 다른 기기에서도 이어 읽을 수 있어요.
                  </p>
                </>
              ) : book.pdfUrl ? (
                <>
                  <a
                    href={book.pdfUrl}
                    download
                    className="mt-5 block rounded-lg bg-indigo-600 px-6 py-3 text-center font-semibold text-white hover:bg-indigo-700"
                  >
                    무료 PDF 다운로드
                  </a>
                  <p className="mt-3 text-xs text-gray-400">
                    ※ 로그인 없이 바로 받을 수 있습니다.
                  </p>
                </>
              ) : (
                <>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      disabled
                      title="장바구니 기능은 준비 중입니다"
                      className="flex-1 rounded-lg border border-indigo-600 px-6 py-3 font-semibold text-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      장바구니 담기
                    </button>
                    <button
                      type="button"
                      disabled
                      title="결제 기능은 준비 중입니다"
                      className="flex-1 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      바로 구매
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-gray-400">
                    ※ 장바구니와 결제 기능은 준비 중입니다.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>

        {/* 책 소개 / 목차 / 정보 */}
        <section className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-10">
            <div>
              <h2 className="mb-3 border-b border-gray-200 pb-2 text-xl font-bold">책 소개</h2>
              <p className="leading-relaxed text-gray-700">{book.description}</p>
              {book.source && (
                <p className="mt-3 text-sm text-gray-500">
                  {book.source.license} 작품입니다. 원문:{" "}
                  <a href={book.source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">
                    {book.source.name}
                  </a>
                </p>
              )}
            </div>
            <div>
              <h2 className="mb-3 border-b border-gray-200 pb-2 text-xl font-bold">목차</h2>
              <ol className="flex flex-col gap-2 text-gray-700">
                {book.toc.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
          {book.chapters && (
            <div>
              <h2 className="mb-3 border-b border-gray-200 pb-2 text-xl font-bold">본문</h2>
              <div className="flex flex-col gap-6">
                {book.chapters.map((ch) => (
                  <article key={ch.title} className="rounded-xl border border-gray-200 p-5">
                    <h3 className="text-lg font-bold text-orange-700">{ch.title}</h3>
                    <p className="mt-1 text-sm text-gray-500">{ch.goal}</p>
                    <ol className="mt-4 list-decimal space-y-2 pl-5 text-gray-700">
                      {ch.steps.map((s) => (
                        <li key={s} className="break-words">{s}</li>
                      ))}
                    </ol>
                    {ch.prompt && (
                      <p className="mt-4 rounded-lg bg-orange-50 px-4 py-3 text-gray-800">
                        <span className="mr-2 font-semibold text-orange-700">입력 예시</span>
                        {ch.prompt}
                      </p>
                    )}
                    {ch.example && (
                      <p className="mt-3 rounded-lg bg-sky-50 px-4 py-3 text-sm text-gray-700">
                        <span className="mr-2 font-semibold text-sky-700">실제 사례</span>
                        {ch.example}
                      </p>
                    )}
                    {ch.tip && (
                      <p className="mt-3 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-gray-700">
                        <span className="mr-2 font-semibold text-emerald-700">팁</span>
                        {ch.tip}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
          </div>

          <aside>
            <h2 className="mb-3 border-b border-gray-200 pb-2 text-xl font-bold">도서 정보</h2>
            <dl className="grid grid-cols-[88px_1fr] gap-y-2 text-sm">
              {info.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-gray-500">{label}</dt>
                  <dd className="text-gray-800">{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        {/* 함께 볼 만한 책 */}
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">이 책과 함께 볼 만한 책</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
