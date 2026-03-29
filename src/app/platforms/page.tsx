import type { Metadata } from "next";
import { getAllPlatforms } from "@/lib/platforms";
import { PlatformFilter } from "@/components/PlatformFilter";

export const metadata: Metadata = {
  title: "事業者一覧・スコアリング",
  description:
    "投資型クラウドファンディング事業者を独自スコアリングで評価。不動産CF・融資型・株式投資型の事業者を比較できます。",
};

export default function PlatformsPage() {
  const platforms = getAllPlatforms();

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          事業者一覧・スコアリング
        </h1>
        <p className="text-sm text-gray-600">
          独自の5軸スコアリング（実績30%・財務25%・透明性20%・商品15%・UX10%）で評価。
          スコアリング基準は
          <a href="/editorial-policy" className="text-blue-600 underline">
            編集ポリシー
          </a>
          で公開しています。
        </p>
      </div>

      <PlatformFilter platforms={platforms} />
    </div>
  );
}
