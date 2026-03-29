import pytest
from httpx import ASGITransport, AsyncClient

from api.main import app
from models.database import engine


@pytest.fixture(autouse=True)
async def _reset_engine():
    """各テスト後にDBコネクションプールをdisposeして次のテストに影響しないようにする"""
    yield
    await engine.dispose()


@pytest.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as c:
        yield c
