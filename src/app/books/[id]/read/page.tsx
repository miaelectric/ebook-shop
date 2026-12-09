import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Reader } from "@/components/Reader";
import { books, getBook } from "@/data/books";
import { getBookText, paginate } from "@/data/texts";

// 바로 읽기 책만 빌드 시점에 정적 페이지로 만든다
export function generateStaticParams() {
  return books.filter((b) => b.readable).map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: PageProps<"/books/[id]/read">): Promise<Metadata> {
  const { id } = await params;
  const book = getBook(id);
  if (!book?.readable) return { title: "책을 찾을 수 없습니다 | 북스토어" };
  return { title: `${book.title} 읽기 - ${book.author} | 북스토어`, description: book.description };
}

export default async function ReadPage({ params }: PageProps<"/books/[id]/read">) {
  const { id } = await params;
  const book = getBook(id);
  const text = book?.readable ? await getBookText(id) : undefined;
  if (!book || !text) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8">
        <nav className="mb-4 text-sm text-gray-500">
          <Link href={`/books/${book.id}`} className="hover:text-indigo-600">
            ‹ {book.title} 책 정보
          </Link>
        </nav>
        <h1 className="text-2xl font-extrabold">{book.title}</h1>
        <p className="mt-1 text-sm text-gray-500">{book.author}</p>

        <Reader bookId={book.id} paragraphs={text.paragraphs} pages={paginate(text.paragraphs)} />

        <p className="mt-10 border-t border-gray-200 pt-4 text-xs text-gray-400">
          원문 출처:{" "}
          <a href={text.source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">
            {text.source.name} 「{book.title}」
          </a>{" "}
          · 저작권이 만료된 퍼블릭 도메인 작품입니다.
        </p>
      </main>
    </>
  );
}
