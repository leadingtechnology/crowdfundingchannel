from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    database_url: str = (
        "postgresql+asyncpg://cfchannel:cfchannel_dev@localhost:5432/cfchannel"
    )
    api_cors_origins: list[str] = ["http://localhost:3000"]

    model_config = {"env_file": "../.env.local", "extra": "ignore"}


settings = Settings()

engine = create_async_engine(
    settings.database_url, echo=False, pool_size=5, max_overflow=0, pool_pre_ping=True
)
async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


async def get_db() -> AsyncSession:  # type: ignore[misc]
    async with async_session() as session:
        yield session
