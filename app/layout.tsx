import type { Metadata } from "next";
import "@fontsource-variable/estedad";
import "./globals.css";

export const metadata: Metadata = { title: "ثبت‌نام لاتاری" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body style={{ fontFamily: "'Estedad Variable', sans-serif" }}>{children}</body>
    </html>
  );
}
