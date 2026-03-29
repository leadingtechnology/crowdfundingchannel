import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import type { ArticleFrontmatter } from "@/types/platform";
import { mdxComponents } from "@/lib/mdx-components";

const CONTENT_DIR = path.join(process.cwd(), "content", "articles");

export interface ArticleEntry {
  slug: string;
  frontmatter: ArticleFrontmatter;
}

/**
 * content/articles/ 配下の全MDXファイルを再帰的に取得し、
 * フロントマターを解析して日付降順で返す
 */
export function getAllArticles(): ArticleEntry[] {
  const articles: ArticleEntry[] = [];

  function walk(dir: string) {
    if (!fs.existsSync(dir)) return;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.endsWith(".mdx") || entry.name.endsWith(".md")) {
        const relativePath = path.relative(CONTENT_DIR, fullPath);
        const slug = relativePath
          .replace(/\\/g, "/")
          .replace(/\.(mdx|md)$/, "");

        const raw = fs.readFileSync(fullPath, "utf-8");
        const { data } = matter(raw);

        articles.push({
          slug,
          frontmatter: data as ArticleFrontmatter,
        });
      }
    }
  }

  walk(CONTENT_DIR);

  return articles.sort(
    (a, b) =>
      new Date(b.frontmatter.date).getTime() -
      new Date(a.frontmatter.date).getTime(),
  );
}

/**
 * 全記事のスラグ一覧を返す（generateStaticParams用）
 */
export function getAllArticleSlugs(): string[][] {
  return getAllArticles().map((a) => a.slug.split("/"));
}

/**
 * 特定カテゴリの記事を取得
 */
export function getArticlesByCategory(category: string): ArticleEntry[] {
  return getAllArticles().filter(
    (a) => a.frontmatter.category === category,
  );
}

/**
 * スラグから記事のフロントマターを取得
 */
export function getArticleFrontmatter(
  slugParts: string[],
): ArticleFrontmatter | null {
  const slug = slugParts.join("/");
  const article = getAllArticles().find((a) => a.slug === slug);
  return article?.frontmatter ?? null;
}

/**
 * MDXファイルを読み込み、コンパイルしてReactコンポーネントとフロントマターを返す
 */
export async function getCompiledArticle(slugParts: string[]) {
  const slug = slugParts.join("/");
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    const mdPath = path.join(CONTENT_DIR, `${slug}.md`);
    if (!fs.existsSync(mdPath)) return null;
    const raw = fs.readFileSync(mdPath, "utf-8");
    return compileMDXContent(raw);
  }

  const raw = fs.readFileSync(filePath, "utf-8");
  return compileMDXContent(raw);
}

async function compileMDXContent(raw: string) {
  const { content, data } = matter(raw);

  const { content: compiledContent } = await compileMDX({
    source: content,
    components: mdxComponents,
    options: {
      parseFrontmatter: false,
    },
  });

  return {
    content: compiledContent,
    frontmatter: data as ArticleFrontmatter,
  };
}
