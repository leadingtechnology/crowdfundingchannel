from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from models.database import get_db
from models.tables import Score, MarketStat
from api.schemas import ScoreOut, MarketStatOut

router = APIRouter(prefix="/v1", tags=["scores", "market"])


@router.get("/scores/latest", response_model=list[ScoreOut])
async def latest_scores(
    grade: str | None = Query(None, description="格付けでフィルタ"),
    limit: int = Query(50, le=200),
    db: AsyncSession = Depends(get_db),
) -> list[ScoreOut]:
    """全事業者の最新スコアを取得"""
    # 各事業者の最新スコアを取得するサブクエリ
    from sqlalchemy import func

    latest = (
        select(
            Score.platform_id,
            func.max(Score.scored_at).label("latest_date"),
        )
        .group_by(Score.platform_id)
        .subquery()
    )

    stmt = (
        select(Score)
        .join(
            latest,
            (Score.platform_id == latest.c.platform_id)
            & (Score.scored_at == latest.c.latest_date),
        )
        .order_by(Score.total_score.desc())
    )

    if grade:
        stmt = stmt.where(Score.grade == grade)

    stmt = stmt.limit(limit)
    result = await db.execute(stmt)
    return list(result.scalars().all())


@router.get("/market/monthly-stats", response_model=list[MarketStatOut])
async def monthly_stats(
    limit: int = Query(12, le=60),
    db: AsyncSession = Depends(get_db),
) -> list[MarketStatOut]:
    """月次マーケット統計を取得"""
    result = await db.execute(
        select(MarketStat)
        .order_by(MarketStat.year_month.desc())
        .limit(limit)
    )
    return list(result.scalars().all())
