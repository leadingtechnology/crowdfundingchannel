"""Base scraper — 全CF事業者スクレイパーの抽象基底クラス"""

import abc
from dataclasses import dataclass, field
from datetime import date, datetime
from decimal import Decimal

import httpx
from sqlalchemy.ext.asyncio import AsyncSession


@dataclass
class ScrapedFund:
    """スクレイピングで取得したファンド情報"""

    external_fund_id: str
    fund_name: str
    fund_url: str | None = None
    category: str = "other"
    target_return: Decimal | None = None
    period_months: int | None = None
    min_investment: int = 10000
    max_investment: int | None = None
    total_amount: int | None = None
    funded_amount: int | None = None
    funded_percent: Decimal | None = None
    offer_start: date | None = None
    offer_end: date | None = None
    status: str = "open"
    description: str | None = None


@dataclass
class ScrapeResult:
    """スクレイピング実行結果"""

    platform_slug: str
    started_at: datetime = field(default_factory=datetime.now)
    finished_at: datetime | None = None
    funds: list[ScrapedFund] = field(default_factory=list)
    error: str | None = None

    @property
    def success(self) -> bool:
        return self.error is None

    @property
    def status(self) -> str:
        if self.error:
            return "failed"
        return "success"


class BaseScraper(abc.ABC):
    """
    CF事業者スクレイパーの基底クラス。
    新しい事業者のスクレイパーを追加する場合は、このクラスを継承して
    platform_slug と scrape() メソッドを実装する。
    """

    platform_slug: str
    base_url: str

    def __init__(self) -> None:
        self.client = httpx.AsyncClient(
            timeout=30.0,
            headers={
                "User-Agent": "CFChannel-DataPipeline/0.1 (+https://www.crowdfundingchannel.jp)",
            },
            follow_redirects=True,
        )

    async def close(self) -> None:
        await self.client.aclose()

    async def run(self) -> ScrapeResult:
        """スクレイピングを実行し結果を返す"""
        result = ScrapeResult(platform_slug=self.platform_slug)
        try:
            funds = await self.scrape()
            result.funds = funds
        except Exception as e:
            result.error = f"{type(e).__name__}: {e}"
        finally:
            result.finished_at = datetime.now()
        return result

    @abc.abstractmethod
    async def scrape(self) -> list[ScrapedFund]:
        """
        事業者サイトからファンド情報をスクレイピングする。
        サブクラスで実装必須。
        """
        ...

    async def save_result(self, result: ScrapeResult, db: AsyncSession) -> None:
        """結果をDBに保存する（ScrapeLog + Fundsのupsert）"""
        from models.tables import Platform, Fund, ScrapeLog
        from sqlalchemy import select

        # プラットフォーム取得
        stmt = select(Platform).where(Platform.slug == result.platform_slug)
        platform = (await db.execute(stmt)).scalar_one_or_none()
        if not platform:
            return

        # ScrapeLog記録
        log = ScrapeLog(
            platform_id=platform.id,
            started_at=result.started_at,
            finished_at=result.finished_at,
            status=result.status,
            funds_found=len(result.funds),
            funds_new=0,
            funds_updated=0,
            error_message=result.error,
        )

        new_count = 0
        updated_count = 0

        for sf in result.funds:
            # 既存ファンドを検索
            existing = (
                await db.execute(
                    select(Fund).where(
                        Fund.platform_id == platform.id,
                        Fund.external_fund_id == sf.external_fund_id,
                    )
                )
            ).scalar_one_or_none()

            if existing:
                # 更新
                existing.fund_name = sf.fund_name
                existing.target_return = sf.target_return
                existing.total_amount = sf.total_amount
                existing.funded_amount = sf.funded_amount
                existing.funded_percent = sf.funded_percent
                existing.status = sf.status
                existing.scraped_at = result.finished_at
                updated_count += 1
            else:
                # 新規
                fund = Fund(
                    platform_id=platform.id,
                    external_fund_id=sf.external_fund_id,
                    fund_name=sf.fund_name,
                    fund_url=sf.fund_url,
                    category=sf.category,
                    target_return=sf.target_return,
                    period_months=sf.period_months,
                    min_investment=sf.min_investment,
                    max_investment=sf.max_investment,
                    total_amount=sf.total_amount,
                    funded_amount=sf.funded_amount,
                    funded_percent=sf.funded_percent,
                    offer_start=sf.offer_start,
                    offer_end=sf.offer_end,
                    status=sf.status,
                    description=sf.description,
                    scraped_at=result.finished_at,
                )
                db.add(fund)
                new_count += 1

        log.funds_new = new_count
        log.funds_updated = updated_count
        db.add(log)
        await db.commit()
