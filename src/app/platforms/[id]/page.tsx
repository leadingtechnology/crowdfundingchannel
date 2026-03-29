import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPlatformIds, getPlatformById } from "@/lib/platforms";
import { getArticlesByCategory } from "@/lib/mdx";
import { ScoreCard } from "@/components/ScoreCard";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllPlatformIds().map((id) => ({ id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const platform = getPlatformById(id);
  if (!platform) return {};

  return {
    title: `${platform.name}の評価・スコアリング`,
    description: `${platform.name}（${platform.operator.name}）の独自スコアリング・基本情報・投資データをまとめています。`,
  };
}

const CATEGORY_LABELS: Record<string, string> = {
  "real-estate-cf": "不動産CF",
  "lending-cf": "融資型CF",
  "equity-cf": "株式投資型CF",
  "sto-digital": "STO・デジタル証券",
};

function formatAmount(amount: number): string {
  if (amount >= 100_000_000_000)
    return `${(amount / 100_000_000_000).toFixed(1)}千億円`;
  if (amount >= 100_000_000) return `${(amount / 100_000_000).toFixed(0)}億円`;
  if (amount >= 10_000) return `${(amount / 10_000).toFixed(0)}万円`;
  return `${amount.toLocaleString()}円`;
}

export default async function PlatformDetailPage({ params }: PageProps) {
  const { id } = await params;
  const platform = getPlatformById(id);

  if (!platform) notFound();

  const relatedArticles = getArticlesByCategory(platform.category).slice(0, 3);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      {/* パンくず */}
      <nav className="mb-6 text-sm text-gray-500">
        <Link href="/platforms" className="hover:text-gray-700">
          事業者一覧
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{platform.name}</span>
      </nav>

      {/* ヘッダー */}
      <div className="mb-8">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            {CATEGORY_LABELS[platform.category] ?? platform.category}
          </span>
          {platform.operator.isListed && (
            <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
              上場企業
            </span>
          )}
          {platform.isCrowdShipClient && (
            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
              【関係開示】当社グループのシステム導入先
            </span>
          )}
        </div>
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          {platform.name}
        </h1>
        <p className="text-gray-600">{platform.description}</p>
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm text-blue-600 hover:text-blue-800"
        >
          公式サイト &rarr;
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* スコアリング */}
        <ScoreCard scoring={platform.scoring} />

        {/* 基本情報 */}
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <h3 className="mb-4 text-sm font-bold text-gray-700">基本情報</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">運営会社</dt>
              <dd className="font-medium text-gray-900">
                {platform.operator.name}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">設立</dt>
              <dd className="font-medium text-gray-900">
                {new Date(platform.operator.established).toLocaleDateString(
                  "ja-JP",
                  { year: "numeric", month: "long" },
                )}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">許可・登録</dt>
              <dd className="max-w-[200px] text-right text-xs font-medium text-gray-900">
                {platform.operator.license}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">最低投資額</dt>
              <dd className="font-medium text-gray-900">
                {platform.stats.minInvestment.toLocaleString()}円
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* 投資データ */}
      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-5">
        <h3 className="mb-4 text-sm font-bold text-gray-700">投資データ</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded bg-gray-50 p-3 text-center">
            <div className="text-xs text-gray-500">累計調達額</div>
            <div className="mt-1 text-xl font-bold text-gray-900">
              {formatAmount(platform.stats.totalFunded)}
            </div>
          </div>
          <div className="rounded bg-gray-50 p-3 text-center">
            <div className="text-xs text-gray-500">累計ファンド数</div>
            <div className="mt-1 text-xl font-bold text-gray-900">
              {platform.stats.totalFundCount}件
            </div>
          </div>
          <div className="rounded bg-gray-50 p-3 text-center">
            <div className="text-xs text-gray-500">平均利回り</div>
            <div className="mt-1 text-xl font-bold text-gray-900">
              {platform.stats.avgReturn > 0
                ? `${platform.stats.avgReturn.toFixed(1)}%`
                : "—"}
            </div>
          </div>
          <div className="rounded bg-gray-50 p-3 text-center">
            <div className="text-xs text-gray-500">元本割れ率</div>
            <div
              className={`mt-1 text-xl font-bold ${
                platform.stats.principalLossRate === 0
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}
            >
              {platform.stats.principalLossRate.toFixed(1)}%
            </div>
          </div>
        </div>
      </div>

      {/* 関連記事 */}
      {relatedArticles.length > 0 && (
        <div className="mt-8">
          <h3 className="mb-4 text-lg font-bold text-gray-900">関連記事</h3>
          <div className="space-y-3">
            {relatedArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="block rounded-lg border border-gray-200 p-4 transition hover:border-blue-300"
              >
                <div className="mb-1 text-xs text-gray-500">
                  <time dateTime={article.frontmatter.date}>
                    {new Date(article.frontmatter.date).toLocaleDateString(
                      "ja-JP",
                    )}
                  </time>
                </div>
                <h4 className="font-bold text-gray-900">
                  {article.frontmatter.title}
                </h4>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 免責・注意書き */}
      <div className="mt-8 rounded-lg bg-gray-50 p-4 text-xs leading-5 text-gray-500">
        <p>
          スコアリングは当メディア独自の評価基準に基づくものであり、投資の成果を保証するものではありません。投資にはリスクが伴います。投資判断はご自身の責任において行ってください。
        </p>
        <p className="mt-1">
          最終更新:{" "}
          {new Date(platform.lastUpdated).toLocaleDateString("ja-JP")}
        </p>
      </div>
    </div>
  );
}
