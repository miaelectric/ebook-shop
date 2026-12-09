import { type Book } from "@/data/books";

export function BookCover({
  book,
  size = "md",
  className = "",
}: {
  book: Book;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-[3/4] overflow-hidden rounded-lg shadow-md ${className}`}
      style={{
        background: [
          book.coverImage && `center / cover no-repeat url(${book.coverImage})`,
          `linear-gradient(135deg, ${book.cover[0]}, ${book.cover[1]})`,
        ]
          .filter(Boolean)
          .join(", "),
      }}
    >
      {book.badge && (
        <span className="absolute left-2 top-2 rounded bg-white/90 px-2 py-0.5 text-xs font-bold text-gray-900">
          {book.badge}
        </span>
      )}
      <div
        className={`absolute inset-0 flex flex-col justify-end text-white ${
          size === "lg" ? "p-6" : "p-4"
        }`}
      >
        <p
          className={`font-bold leading-tight drop-shadow ${
            size === "lg" ? "text-3xl" : "text-lg"
          }`}
        >
          {book.title}
        </p>
        <p className={`mt-1 opacity-90 ${size === "lg" ? "text-base" : "text-sm"}`}>
          {book.author}
        </p>
      </div>
    </div>
  );
}
