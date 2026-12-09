import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

export const metadata: Metadata = {
  title: "북스토어 | 전자책 쇼핑몰",
  description: "언제 어디서나 읽고 싶은 전자책을 바로 만나보세요.",
  verification: {
    google: "vJWwYURKyNF8IoJELxddEXfBfM95HQn-BBTy0o_HEGI",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
