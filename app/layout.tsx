import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Proposal Generator",
  description: "URL을 입력하면 AI가 제안서를 자동으로 생성합니다",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-navy-900 pixel-grid">
        {children}
      </body>
    </html>
  );
}
