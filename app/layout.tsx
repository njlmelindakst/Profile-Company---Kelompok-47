import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "DOKSLI – Pastikan Keaslian dengan satu Jalan",
  description:
    "Platform verifikasi dokumen digital terdepan. Amankan kredensial akademik dengan teknologi enkripsi tingkat tinggi.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
