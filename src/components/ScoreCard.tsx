import type { PlatformScoring } from "@/types/platform";

interface ScoreCardProps {
  scoring: PlatformScoring;
  compact?: boolean;
}

const SCORE_AXES = [
  { key: "trackRecord" as const, label: "実績", weight: "30%" },
  { key: "financialHealth" as const, label: "財務健全性", weight: "25%" },
  { key: "transparency" as const, label: "透明性", weight: "20%" },
  { key: "productQuality" as const, label: "商品品質", weight: "15%" },
  { key: "userExperience" as const, label: "UX", weight: "10%" },
];

function getGradeColor(grade: string): string {
  if (grade === "AAA")
    return "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white";
  if (grade === "AA")
    return "bg-gradient-to-r from-emerald-400 to-emerald-500 text-white";
  if (grade === "A")
    return "bg-gradient-to-r from-blue-500 to-blue-600 text-white";
  if (grade === "BBB")
    return "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white";
  if (grade === "BB")
    return "bg-gradient-to-r from-orange-400 to-orange-500 text-white";
  return "bg-gray-400 text-white";
}

function getBarColor(score: number): string {
  if (score >= 80) return "bg-gradient-to-r from-emerald-400 to-emerald-500";
  if (score >= 60) return "bg-gradient-to-r from-blue-400 to-blue-500";
  if (score >= 40) return "bg-gradient-to-r from-yellow-400 to-yellow-500";
  return "bg-gradient-to-r from-red-400 to-red-500";
}

export function GradeBadge({ grade }: { grade: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-bold shadow-sm ${getGradeColor(grade)}`}
    >
      {grade}
    </span>
  );
}

export function ScoreCard({ scoring, compact = false }: ScoreCardProps) {
  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">
            {scoring.totalScore.toFixed(1)}
          </div>
          <GradeBadge grade={scoring.grade} />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">
            CFCスコア
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-4xl font-bold tabular-nums text-gray-900">
            {scoring.totalScore.toFixed(1)}
          </span>
          <GradeBadge grade={scoring.grade} />
        </div>
      </div>
      <div className="space-y-3">
        {SCORE_AXES.map((axis) => {
          const value = scoring[axis.key];
          return (
            <div key={axis.key}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-gray-700">
                  {axis.label}
                  <span className="ml-1 font-normal text-gray-400">
                    {axis.weight}
                  </span>
                </span>
                <span className="font-bold tabular-nums text-gray-800">
                  {value}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getBarColor(value)}`}
                  style={{ width: `${value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      {scoring.lastScored && (
        <p className="mt-4 text-right text-[10px] text-gray-400">
          最終評価:{" "}
          {new Date(scoring.lastScored).toLocaleDateString("ja-JP")}
        </p>
      )}
    </div>
  );
}
