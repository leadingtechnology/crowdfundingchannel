"use client";

import { useState } from "react";
import Link from "next/link";
import type { Platform, CFCategory } from "@/types/platform";
import { GradeBadge } from "@/components/ScoreCard";

const CATEGORIES: { id: CFCategory | "all"; label: string }[] = [
  { id: "all", label: "すべて" },
  { id: "real-estate-cf", label: "不動産CF" },
  { id: "lending-cf", label: "融資型CF" },
  { id: "equity-cf", label: "株式投資型CF" },
  { id: "sto-digital", label: "STO・デジタル証券" },
];

type SortKey = "score" | "return" | "name";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "score", label: "スコア順" },
  { key: "return", label: "利回り順" },
  { key: "name", label: "名前順" },
];

function formatAmount(amount: number): string {
  if (amount >= 100_000_000) return `${(amount / 100_000_000).toFixed(0)}億円`;
  if (amount >= 10_000) return `${(amount / 10_000).toFixed(0)}万円`;
  return `${amount.toLocaleString()}円`;
}

export function PlatformFilter({ platforms }: { platforms: Platform[] }) {
  const [category, setCategory] = useState<CFCategory | "all">("all");
  const [sort, setSort] = useState<SortKey>("score");

  const filtered = platforms
    .filter((p) => category === "all" || p.category === category)
    .sort((a, b) => {
      if (sort === "score") return b.scoring.totalScore - a.scoring.totalScore;
      if (sort === "return") return b.stats.avgReturn - a.stats.avgReturn;
      return a.name.localeCompare(b.name, "ja");
    });

  return (
    <div>
      {/* フィルタ・ソート */}
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`rounded-full px-3 py-1.5 text-sm transition ${
                category === cat.id
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.key} value={opt.key}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* 件数 */}
      <p className="mb-4 text-sm text-gray-500">{filtered.length}社</p>

      {/* カード一覧 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <Link
            key={p.id}
            href={`/platforms/${p.id}`}
            className="rounded-lg border border-gray-200 p-5 transition hover:border-blue-300 hover:shadow-sm"
          >
            {/* ヘッダー */}
            <div className="mb-3 flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{p.name}</h2>
                <p className="text-xs text-gray-500">{p.operator.name}</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-gray-900">
                  {p.scoring.totalScore.toFixed(1)}
                </div>
                <GradeBadge grade={p.scoring.grade} />
              </div>
            </div>

            {/* 主要指標 */}
            <div className="mb-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded bg-gray-50 px-2 py-1.5">
                <span className="text-gray-500">平均利回り</span>
                <div className="font-bold text-gray-900">
                  {p.stats.avgReturn > 0
                    ? `${p.stats.avgReturn.toFixed(1)}%`
                    : "—"}
                </div>
              </div>
              <div className="rounded bg-gray-50 px-2 py-1.5">
                <span className="text-gray-500">最低投資額</span>
                <div className="font-bold text-gray-900">
                  {p.stats.minInvestment.toLocaleString()}円
                </div>
              </div>
              <div className="rounded bg-gray-50 px-2 py-1.5">
                <span className="text-gray-500">累計調達額</span>
                <div className="font-bold text-gray-900">
                  {formatAmount(p.stats.totalFunded)}
                </div>
              </div>
              <div className="rounded bg-gray-50 px-2 py-1.5">
                <span className="text-gray-500">元本割れ率</span>
                <div className="font-bold text-gray-900">
                  {p.stats.principalLossRate.toFixed(1)}%
                </div>
              </div>
            </div>

            {/* バッジ */}
            <div className="flex flex-wrap gap-1.5">
              {p.operator.isListed && (
                <span className="rounded bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                  上場企業
                </span>
              )}
              {p.stats.principalLossRate === 0 && (
                <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-medium text-emerald-700">
                  元本割れなし
                </span>
              )}
              {p.isCrowdShipClient && (
                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
                  CS導入先
                </span>
              )}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-gray-500">
          該当する事業者がありません。
        </p>
      )}
    </div>
  );
}
