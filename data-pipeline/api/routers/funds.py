from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from models.database import get_db
from models.tables import Fund
from api.schemas import FundOut

router = APIRouter(prefix="/v1/funds", tags=["funds"])


@router.get("", response_model=list[FundOut])
async def list_funds(
    platform_id: int | None = Query(None, description="事業者IDでフィルタ"),
    status: str | None = Query(None, description="募集状況でフィルタ"),
    category: str | None = Query(None, description="ファンド種別でフィルタ"),
    min_return: float | None = Query(None, description="最低想定利回り(%)"),
    limit: int = Query(50, le=200),
    offset: int = Query(0, ge=0),
    db: AsyncSession = Depends(get_db),
) -> list[FundOut]:
    """ファンド一覧を取得"""
    stmt = select(Fund)

    if platform_id is not None:
        stmt = stmt.where(Fund.platform_id == platform_id)
    if status:
        stmt = stmt.where(Fund.status == status)
    if category:
        stmt = stmt.where(Fund.category == category)
    if min_return is not None:
        stmt = stmt.where(Fund.target_return >= min_return)

    stmt = stmt.order_by(Fund.updated_at.desc()).offset(offset).limit(limit)
    result = await db.execute(stmt)
    return list(result.scalars().all())
