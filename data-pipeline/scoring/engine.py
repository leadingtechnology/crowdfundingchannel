"""
CFCスコアリングエンジン v1.0

5軸100点満点:
  - 実績 (track_record)     30%
  - 財務健全性 (financial)  25%
  - 透明性 (transparency)   20%
  - 商品品質 (product)      15%
  - UX                      10%

格付け: AAA(85+) / AA(75+) / A(65+) / BBB(55+) / BB(45+) / B / C
"""

from dataclasses import dataclass
from datetime import date
from decimal import Decimal

SCORING_VERSION = "v1.0"

WEIGHTS = {
    "track_record": Decimal("0.30"),
    "financial": Decimal("0.25"),
    "transparency": Decimal("0.20"),
    "product": Decimal("0.15"),
    "ux": Decimal("0.10"),
}

GRADE_THRESHOLDS = [
    (Decimal("85"), "AAA"),
    (Decimal("75"), "AA"),
    (Decimal("65"), "A"),
    (Decimal("55"), "BBB"),
    (Decimal("45"), "BB"),
    (Decimal("30"), "B"),
    (Decimal("0"), "C"),
]


@dataclass
class TrackRecordInput:
    years_operating: int = 0
    total_fund_count: int = 0
    total_repaid_count: int = 0
    principal_loss_rate: Decimal = Decimal("0")


@dataclass
class FinancialInput:
    is_listed: bool = False
    capital_ratio: Decimal | None = None
    revenue: int | None = None
    net_income: int | None = None


@dataclass
class TransparencyInput:
    """透明性指標（0-100の手動評価 or 自動算出）"""

    score: Decimal = Decimal("50")


@dataclass
class ProductInput:
    avg_return: Decimal = Decimal("0")
    fund_diversity: int = 0  # カテゴリ数
    monthly_fund_count: Decimal = Decimal("0")  # 月間募集件数


@dataclass
class UXInput:
    """UX指標（0-100の手動評価 or 自動算出）"""

    score: Decimal = Decimal("50")


@dataclass
class ScoreResult:
    track_record_score: Decimal
    financial_score: Decimal
    transparency_score: Decimal
    product_score: Decimal
    ux_score: Decimal
    total_score: Decimal
    grade: str


def _clamp(value: Decimal) -> Decimal:
    return max(Decimal("0"), min(Decimal("100"), value))


def score_track_record(inp: TrackRecordInput) -> Decimal:
    """実績スコア（0-100）"""
    score = Decimal("0")

    # 運用年数 (max 30pt)
    score += min(Decimal(inp.years_operating) * Decimal("5"), Decimal("30"))

    # 累計ファンド数 (max 25pt)
    score += min(Decimal(inp.total_fund_count) / Decimal("10"), Decimal("25"))

    # 償還率 (max 25pt)
    if inp.total_fund_count > 0:
        repay_rate = Decimal(inp.total_repaid_count) / Decimal(inp.total_fund_count)
        score += repay_rate * Decimal("25")

    # 元本割れなし (max 20pt)
    if inp.principal_loss_rate == 0:
        score += Decimal("20")
    else:
        score += max(
            Decimal("0"),
            Decimal("20") - inp.principal_loss_rate * Decimal("4"),
        )

    return _clamp(score)


def score_financial(inp: FinancialInput) -> Decimal:
    """財務スコア（0-100）"""
    score = Decimal("0")

    # 上場 (30pt)
    if inp.is_listed:
        score += Decimal("30")

    # 自己資本比率 (max 30pt)
    if inp.capital_ratio is not None:
        score += min(inp.capital_ratio * Decimal("0.6"), Decimal("30"))

    # 売上高 (max 20pt)
    if inp.revenue is not None and inp.revenue > 0:
        import math

        rev_score = min(Decimal(str(math.log10(max(inp.revenue, 1)))) * Decimal("3"), Decimal("20"))
        score += rev_score

    # 黒字 (max 20pt)
    if inp.net_income is not None and inp.net_income > 0:
        score += Decimal("20")

    return _clamp(score)


def score_product(inp: ProductInput) -> Decimal:
    """商品品質スコア（0-100）"""
    score = Decimal("0")

    # 平均利回り (max 40pt)
    score += min(inp.avg_return * Decimal("5"), Decimal("40"))

    # 案件多様性 (max 30pt)
    score += min(Decimal(inp.fund_diversity) * Decimal("10"), Decimal("30"))

    # 募集頻度 (max 30pt)
    score += min(inp.monthly_fund_count * Decimal("5"), Decimal("30"))

    return _clamp(score)


def to_grade(total: Decimal) -> str:
    for threshold, grade in GRADE_THRESHOLDS:
        if total >= threshold:
            return grade
    return "C"


def calculate_score(
    track_record: TrackRecordInput,
    financial: FinancialInput,
    transparency: TransparencyInput,
    product: ProductInput,
    ux: UXInput,
) -> ScoreResult:
    """5軸スコアを計算し、加重平均で総合スコアと格付けを算出"""
    tr = score_track_record(track_record)
    fi = score_financial(financial)
    tp = _clamp(transparency.score)
    pr = score_product(product)
    ux_s = _clamp(ux.score)

    total = (
        tr * WEIGHTS["track_record"]
        + fi * WEIGHTS["financial"]
        + tp * WEIGHTS["transparency"]
        + pr * WEIGHTS["product"]
        + ux_s * WEIGHTS["ux"]
    )
    total = total.quantize(Decimal("0.1"))

    return ScoreResult(
        track_record_score=tr.quantize(Decimal("0.1")),
        financial_score=fi.quantize(Decimal("0.1")),
        transparency_score=tp.quantize(Decimal("0.1")),
        product_score=pr.quantize(Decimal("0.1")),
        ux_score=ux_s.quantize(Decimal("0.1")),
        total_score=total,
        grade=to_grade(total),
    )
