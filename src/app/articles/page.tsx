import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "記事一覧",
  description:
    "投資型クラウドファンディングに関する記事一覧。不動産CF・融資型・株式投資型・STOの最新情報。",
};

const CATEGORY_LABELS: Record<string, string> = {
  "real-estate-cf": "不動産CF",
  "lending-cf": "融資型CF",
  "equity-cf": "株式投資型CF",
  "sto-digital": "STO・デジタル証券",
  report: "レポート",
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-900">記事一覧</h1>

      {articles.length === 0 ? (
        <p className="text-gray-500">記事はまだありません。</p>
      ) : (
        <div className="space-y-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/articles/${article.slug}`}
              className="block rounded-lg border border-gray-200 p-6 transition hover:border-blue-300 hover:shadow-sm"
            >
              <div className="mb-2 flex items-center gap-3 text-sm text-gray-500">
                {article.frontmatter.category && (
                  <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                    {CATEGORY_LABELS[article.frontmatter.category] ??
                      article.frontmatter.category}
                  </span>
                )}
                {article.frontmatter.isPR && (
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
                    PR
                  </span>
                )}
                <time dateTime={article.frontmatter.date}>
                  {new Date(article.frontmatter.date).toLocaleDateString(
                    "ja-JP",
                  )}
                </time>
              </div>
              <h2 className="mb-2 text-xl font-bold text-gray-900">
                {article.frontmatter.title}
              </h2>
              {article.frontmatter.description && (
                <p className="text-sm leading-6 text-gray-600">
                  {article.frontmatter.description}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
