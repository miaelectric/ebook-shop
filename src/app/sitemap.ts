import type { MetadataRoute } from "next";
import { books } from "@/data/books";

export const SITE_URL = "https://ebook-shop-lake.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      changeFrequency: "daily",
      priority: 1,
    },
    ...books.map((book) => ({
      url: `${SITE_URL}/books/${book.id}`,
      lastModified: book.publishedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
