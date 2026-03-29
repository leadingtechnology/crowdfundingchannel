import fs from "fs";
import path from "path";
import type { Platform, CFCategory } from "@/types/platform";

const PLATFORMS_DIR = path.join(process.cwd(), "content", "platforms");

/**
 * content/platforms/ 配下の全JSONファイルを読み込み、Platform配列として返す
 */
export function getAllPlatforms(): Platform[] {
  if (!fs.existsSync(PLATFORMS_DIR)) return [];

  const files = fs.readdirSync(PLATFORMS_DIR).filter((f) => f.endsWith(".json"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(PLATFORMS_DIR, file), "utf-8");
      return JSON.parse(raw) as Platform;
    })
    .sort((a, b) => b.scoring.totalScore - a.scoring.totalScore);
}

/**
 * IDで事業者を取得
 */
export function getPlatformById(id: string): Platform | null {
  const filePath = path.join(PLATFORMS_DIR, `${id}.json`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as Platform;
}

/**
 * カテゴリでフィルタ
 */
export function getPlatformsByCategory(category: CFCategory): Platform[] {
  return getAllPlatforms().filter((p) => p.category === category);
}

/**
 * 全事業者のID一覧（generateStaticParams用）
 */
export function getAllPlatformIds(): string[] {
  if (!fs.existsSync(PLATFORMS_DIR)) return [];

  return fs
    .readdirSync(PLATFORMS_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.replace(/\.json$/, ""));
}
