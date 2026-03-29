import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "クラファンチャンネル｜投資型クラウドファンディング専門メディア",
    template: "%s｜クラファンチャンネル",
  },
  description:
    "不動産CF・融資型・株式投資型・STOなど投資型クラウドファンディングの比較・評価・最新ニュースを独自スコアリングで提供する専門メディア",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} h-full antialiased`}>
      <body
        className="flex min-h-full flex-col bg-white text-gray-900"
        style={{ fontFamily: "var(--font-noto-sans-jp), sans-serif" }}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
