"""FastAPI エンドポイントのテスト（実DBを使用）"""

import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_health(client: AsyncClient) -> None:
    resp = await client.get("/health")
    assert resp.status_code == 200
    assert resp.json() == {"status": "ok"}


@pytest.mark.asyncio
async def test_platforms_endpoints(client: AsyncClient) -> None:
    # 一覧取得
    resp = await client.get("/v1/platforms")
    assert resp.status_code == 200
    data = resp.json()
    assert isinstance(data, list)
    assert len(data) >= 5  # 投入済みサンプルデータ

    # カテゴリフィルタ
    resp = await client.get("/v1/platforms?category=real_estate")
    assert resp.status_code == 200
    filtered = resp.json()
    for p in filtered:
        assert p["category"] == "real_estate"

    # 詳細取得
    resp = await client.get("/v1/platforms/creal")
    assert resp.status_code == 200
    detail = resp.json()
    assert detail["name"] == "CREAL"
    assert detail["is_listed"] is True

    # 存在しないスラグ
    resp = await client.get("/v1/platforms/nonexistent-slug")
    assert resp.status_code == 404

    # スコア履歴（空でもOK）
    resp = await client.get("/v1/platforms/creal/scores")
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)


@pytest.mark.asyncio
async def test_funds_scores_market(client: AsyncClient) -> None:
    # ファンド一覧
    resp = await client.get("/v1/funds")
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)


@pytest.mark.asyncio
async def test_scores_latest(client: AsyncClient) -> None:
    resp = await client.get("/v1/scores/latest")
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)


@pytest.mark.asyncio
async def test_market_monthly_stats(client: AsyncClient) -> None:
    resp = await client.get("/v1/market/monthly-stats")
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)
