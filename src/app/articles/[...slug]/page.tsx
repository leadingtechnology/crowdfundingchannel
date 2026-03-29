import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllArticleSlugs,
  getArticleFrontmatter,
  getCompiledArticle,
} from "@/lib/mdx";
import { PRDisclosure } from "@/components/PRDisclosure";

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const frontmatter = getArticleFrontmatter(slug);
  if (!frontmatter) return {};

  return {
    title: frontmatter.title,
    description: frontmatter.description,
  };
}

const CATEGORY_LABELS: Record<string, string> = {
  "real-estate-cf": "不動産CF",
  "lending-cf": "融資型CF",
  "equity-cf": "株式投資型CF",
  "sto-digital": "STO・デジタル証券",
  report: "レポート",
};

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getCompiledArticle(slug);

  if (!article) notFound();

  const { content, frontmatter } = article;

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      {/* カテゴリ・日付 */}
      <div className="mb-4 flex items-center gap-3 text-sm text-gray-500">
        {frontmatter.category && (
          <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
            {CATEGORY_LABELS[frontmatter.category] ?? frontmatter.category}
          </span>
        )}
        <time dateTime={frontmatter.date}>
          {new Date(frontmatter.date).toLocaleDateString("ja-JP")}
        </time>
        <span>by {frontmatter.author}</span>
      </div>

      {/* タイトル */}
      <h1 className="mb-6 text-3xl font-bold leading-tight text-gray-900">
        {frontmatter.title}
      </h1>

      {/* PR開示 */}
      {frontmatter.isPR && (
        <PRDisclosure
          isCrowdShipClient={frontmatter.isCrowdShipClient}
          platformName={frontmatter.platformName}
        />
      )}

      {/* タグ */}
      {frontmatter.tags && frontmatter.tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* MDX本文 */}
      <div>{content}</div>
    </article>
  );
}
