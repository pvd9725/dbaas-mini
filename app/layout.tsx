import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CloudDB Atlas — Database-as-a-Service",
  description:
    "Hệ thống cấp phát cơ sở dữ liệu MySQL và PostgreSQL tự động trên nền tảng Docker",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
