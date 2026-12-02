import Link from "next/link";
import { BookCover } from "@/components/BookCover";
import { type Book, formatPrice } from "@/data/books";

export function BookCard({ book }: { book: Book }) {
  const discount = book.salePrice
    ? Math.round((1 - book.salePrice / book.price) * 100)
    : 0;

  return (
    <Link href={`/books/${book.id}`} className="group flex flex-col">
      <BookCover
        book={book}
        className="transition-transform group-hover:-translate-y-1 group-hover:shadow-xl"
      />

      <div className="mt-3 flex flex-col gap-1">
        <span className="text-xs text-gray-500">{book.category}</span>
        <h3 className="line-clamp-1 font-semibold group-hover:text-indigo-600">
          {book.title}
        </h3>
        <p className="text-sm text-gray-600">
          {book.author}
          {book.rating !== undefined && <> · ★ {book.rating.toFixed(1)}</>}
        </p>
        <div className="flex items-baseline gap-2">
          {discount > 0 && (
            <span className="font-bold text-rose-600">{discount}%</span>
          )}
          <span className="font-bold">
            {formatPrice(book.salePrice ?? book.price)}
          </span>
          {discount > 0 && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(book.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
