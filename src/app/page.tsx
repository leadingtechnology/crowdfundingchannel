import Link from "next/link";
import { getAllArticles } from "@/lib/mdx";

const CATEGORIES = [
  {
    id: "real-estate-cf",
    label: "不動産CF",
    description: "不動産特定共同事業法に基づくクラウドファンディング",
    icon: "🏢",
    gradient: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
  },
  {
    id: "lending-cf",
    label: "融資型CF",
    description: "ソーシャルレンディング・融資型クラウドファンディング",
    icon: "💰",
    gradient: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
  },
  {
    id: "equity-cf",
    label: "株式投資型CF",
    description: "スタートアップへの株式投資型クラウドファンディング",
    icon: "📈",
    gradient: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
  },
  {
    id: "sto-digital",
    label: "STO・デジタル証券",
    description: "セキュリティトークン・デジタル証券の最新動向",
    icon: "🔗",
    gradient: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  "real-estate-cf": "不動産CF",
  "lending-cf": "融資型CF",
  "equity-cf": "株式投資型CF",
  "sto-digital": "STO・デジタル証券",
  report: "レポート",
};

const STATS = [
  { value: "100+", label: "掲載サービス" },
  { value: "5軸", label: "独自スコアリング" },
  { value: "毎日", label: "データ更新" },
];

export default function HomePage() {
  const articles = getAllArticles();
  const latestArticles = articles.slice(0, 5);

  return (
    <div>
      {/* ヒーローセクション */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-blue-950 to-gray-900">
        {/* 装飾パターン */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-blue-400 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-48 w-48 rounded-full bg-cyan-400 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
          <div className="mb-4 inline-block rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-300">
            投資型クラウドファンディング専門メディア
          </div>
          <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            投資判断に必要な情報を
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              独立した視点
            </span>
            で
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-300">
            独自スコアリングによる事業者評価、横断比較ツール、
            リアルタイムファンド情報。公正な情報で賢い投資を。
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/platforms"
              className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:shadow-blue-500/40 sm:w-auto"
            >
              事業者スコアリングを見る
            </Link>
            <Link
              href="/articles"
              className="w-full rounded-lg border border-gray-600 bg-gray-800/50 px-7 py-3 text-sm font-medium text-gray-200 transition hover:bg-gray-700/50 sm:w-auto"
            >
              記事を読む
            </Link>
          </div>

          {/* 統計 */}
          <div className="mt-12 flex justify-center gap-8 border-t border-gray-700/50 pt-8 md:gap-16">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* カテゴリセクション */}
      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold text-gray-900">
            カテゴリから探す
          </h2>
          <p className="text-sm text-gray-500">
            投資スタイルに合ったクラウドファンディングを見つけましょう
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/articles?category=${cat.id}`}
              className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="mb-3 text-3xl">{cat.icon}</div>
              <h3 className="mb-1 text-base font-bold text-gray-900">
                {cat.label}
              </h3>
              <p className="text-xs leading-relaxed text-gray-500">
                {cat.description}
              </p>
              <div
                className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${cat.gradient} opacity-0 transition-opacity group-hover:opacity-100`}
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 最新記事セクション */}
      <section className="bg-gray-50/80 py-14">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="mb-1 text-2xl font-bold text-gray-900">
                最新記事
              </h2>
              <p className="text-sm text-gray-500">
                投資型CFの最新情報をお届け
              </p>
            </div>
            <Link
              href="/articles"
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
            >
              すべて見る
            </Link>
          </div>

          {latestArticles.length === 0 ? (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center">
              <p className="text-gray-400">記事は準備中です</p>
            </div>
          ) : (
            <div className="space-y-3">
              {latestArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/articles/${article.slug}`}
                  className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 transition-all hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2 text-xs">
                      {article.frontmatter.category && (
                        <span className="rounded-md bg-blue-100 px-2 py-0.5 font-medium text-blue-700">
                          {CATEGORY_LABELS[article.frontmatter.category] ??
                            article.frontmatter.category}
                        </span>
                      )}
                      {article.frontmatter.isPR && (
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 font-medium text-amber-700">
                          PR
                        </span>
                      )}
                      <span className="text-gray-400">
                        {new Date(
                          article.frontmatter.date,
                        ).toLocaleDateString("ja-JP")}
                      </span>
                    </div>
                    <h3 className="mb-1 text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                      {article.frontmatter.title}
                    </h3>
                    {article.frontmatter.description && (
                      <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">
                        {article.frontmatter.description}
                      </p>
                    )}
                  </div>
                  <div className="hidden flex-shrink-0 text-gray-300 transition-transform group-hover:translate-x-1 sm:block">
                    &rarr;
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 投資リスク注意書き */}
      <section className="mx-auto max-w-5xl px-4 py-8">
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center text-xs leading-5 text-gray-400">
          投資にはリスクが伴います。元本割れの可能性があります。投資判断はご自身の責任において行ってください。当サイトは特定の金融商品への投資勧誘を目的としたものではありません。
        </div>
      </section>
    </div>
  );
}
