"""全事業者のスコアを一括更新するスクリプト"""

import asyncio
from datetime import date
from decimal import Decimal

from sqlalchemy import select, func

from models.database import async_session
from models.tables import Platform, Fund, Score
from scoring.engine import (
    calculate_score,
    TrackRecordInput,
    FinancialInput,
    TransparencyInput,
    ProductInput,
    UXInput,
    SCORING_VERSION,
)


async def compute_platform_score(platform_id: int) -> None:
    """1事業者のスコアを計算してDBに保存"""
    async with async_session() as db:
        # プラットフォーム取得
        platform = (
            await db.execute(select(Platform).where(Platform.id == platform_id))
        ).scalar_one_or_none()
        if not platform:
            return

        # ファンド集計
        fund_stats = (
            await db.execute(
                select(
                    func.count(Fund.id).label("total"),
                    func.count(Fund.id)
                    .filter(Fund.status == "redeemed")
                    .label("repaid"),
                    func.avg(Fund.actual_return).label("avg_return"),
                    func.count(Fund.id)
                    .filter(Fund.is_principal_loss.is_(True))
                    .label("loss_count"),
                    func.count(func.distinct(Fund.category)).label("categories"),
                ).where(Fund.platform_id == platform_id)
            )
        ).one()

        total_funds = fund_stats.total or 0
        repaid = fund_stats.repaid or 0
        loss_rate = (
            Decimal(str(fund_stats.loss_count / total_funds * 100))
            if total_funds > 0
            else Decimal("0")
        )
        avg_return = (
            Decimal(str(round(float(fund_stats.avg_return or 0), 2)))
        )

        years = 0
        if platform.service_start_date:
            years = (date.today() - platform.service_start_date).days // 365

        result = calculate_score(
            track_record=TrackRecordInput(
                years_operating=years,
                total_fund_count=total_funds,
                total_repaid_count=repaid,
                principal_loss_rate=loss_rate,
            ),
            financial=FinancialInput(
                is_listed=platform.is_listed,
            ),
            transparency=TransparencyInput(score=Decimal("50")),
            product=ProductInput(
                avg_return=avg_return,
                fund_diversity=fund_stats.categories or 0,
            ),
            ux=UXInput(score=Decimal("50")),
        )

        # 前回スコアとの比較
        prev_score = (
            await db.execute(
                select(Score)
                .where(Score.platform_id == platform_id)
                .order_by(Score.scored_at.desc())
                .limit(1)
            )
        ).scalar_one_or_none()

        grade_change = "unchanged"
        change_reason = None
        if prev_score:
            if result.grade != prev_score.grade:
                prev_grades = ["C", "B", "BB", "BBB", "A", "AA", "AAA"]
                old_idx = (
                    prev_grades.index(prev_score.grade)
                    if prev_score.grade in prev_grades
                    else 0
                )
                new_idx = (
                    prev_grades.index(result.grade)
                    if result.grade in prev_grades
                    else 0
                )
                grade_change = "upgrade" if new_idx > old_idx else "downgrade"
                change_reason = (
                    f"格付け変更: {prev_score.grade} → {result.grade} "
                    f"(スコア: {prev_score.total_score} → {result.total_score})"
                )

        score = Score(
            platform_id=platform_id,
            scored_at=date.today(),
            total_score=result.total_score,
            grade=result.grade,
            track_record_score=result.track_record_score,
            financial_score=result.financial_score,
            transparency_score=result.transparency_score,
            product_score=result.product_score,
            ux_score=result.ux_score,
            principal_loss_rate=loss_rate,
            years_operating=years,
            total_repaid_count=repaid,
            total_fund_count=total_funds,
            grade_change=grade_change,
            change_reason=change_reason,
            scoring_version=SCORING_VERSION,
        )
        db.add(score)
        await db.commit()

        flag = ""
        if grade_change != "unchanged":
            flag = f" *** {grade_change.upper()} ***"
        print(
            f"  {platform.name}: {result.total_score} ({result.grade}){flag}"
        )


async def main() -> None:
    async with async_session() as db:
        result = await db.execute(
            select(Platform.id).where(Platform.status == "active")
        )
        platform_ids = list(result.scalars().all())

    print(f"Scoring {len(platform_ids)} platforms...")
    for pid in platform_ids:
        await compute_platform_score(pid)
    print("Done.")


if __name__ == "__main__":
    asyncio.run(main())
