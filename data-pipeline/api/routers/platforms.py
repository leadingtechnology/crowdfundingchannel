from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from models.database import get_db
from models.tables import Platform, Score
from api.schemas import PlatformOut, PlatformDetail, ScoreOut

router = APIRouter(prefix="/v1/platforms", tags=["platforms"])


@router.get("", response_model=list[PlatformOut])
async def list_platforms(
    category: str | None = Query(None, description="CF種別でフィルタ"),
    min_score: float | None = Query(None, description="最低スコア"),
    status: str = Query("active", description="ステータス"),
    limit: int = Query(50, le=200),
    offset: int = Query(0, ge=0),
    db: AsyncSession = Depends(get_db),
) -> list[PlatformOut]:
    """事業者一覧を取得（スコア降順）"""
    stmt = select(Platform).where(Platform.status == status)

    if category:
        stmt = stmt.where(Platform.category == category)

    # スコアでフィルタする場合はサブクエリで最新スコアを取得
    if min_score is not None:
        latest_score = (
            select(
                Score.platform_id,
                func.max(Score.scored_at).label("latest"),
            )
            .group_by(Score.platform_id)
            .subquery()
        )
        score_filter = (
            select(Score.platform_id)
            .join(
                latest_score,
                (Score.platform_id == latest_score.c.platform_id)
                & (Score.scored_at == latest_score.c.latest),
            )
            .where(Score.total_score >= min_score)
        )
        stmt = stmt.where(Platform.id.in_(score_filter))

    stmt = stmt.order_by(Platform.name).offset(offset).limit(limit)
    result = await db.execute(stmt)
    return list(result.scalars().all())


@router.get("/{slug}", response_model=PlatformDetail)
async def get_platform(
    slug: str,
    db: AsyncSession = Depends(get_db),
) -> PlatformDetail:
    """事業者詳細を取得"""
    result = await db.execute(select(Platform).where(Platform.slug == slug))
    platform = result.scalar_one_or_none()
    if not platform:
        raise HTTPException(status_code=404, detail="Platform not found")
    return platform


@router.get("/{slug}/scores", response_model=list[ScoreOut])
async def get_platform_scores(
    slug: str,
    limit: int = Query(12, le=60),
    db: AsyncSession = Depends(get_db),
) -> list[ScoreOut]:
    """事業者のスコアリング履歴を取得"""
    result = await db.execute(select(Platform).where(Platform.slug == slug))
    platform = result.scalar_one_or_none()
    if not platform:
        raise HTTPException(status_code=404, detail="Platform not found")

    scores_result = await db.execute(
        select(Score)
        .where(Score.platform_id == platform.id)
        .order_by(Score.scored_at.desc())
        .limit(limit)
    )
    return list(scores_result.scalars().all())
