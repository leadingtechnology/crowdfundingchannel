"""CrowdFunding Channel — Data Pipeline API"""

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from models.database import engine, settings
from api.routers import platforms, funds, scores


@asynccontextmanager
async def lifespan(app: FastAPI):  # type: ignore[no-untyped-def]
    yield
    await engine.dispose()


app = FastAPI(
    title="CrowdFunding Channel Data API",
    description="投資型クラウドファンディング事業者・ファンドデータAPI",
    version="0.1.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.api_cors_origins,
    allow_methods=["GET"],
    allow_headers=["*"],
)

app.include_router(platforms.router)
app.include_router(funds.router)
app.include_router(scores.router)


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}
