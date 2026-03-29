"""
サンプルスクレイパー — 実装パターンの参考用。
実際の事業者スクレイパーを追加する際はこのファイルをコピーして実装する。
"""

from decimal import Decimal

from scrapers.base import BaseScraper, ScrapedFund


class ExampleScraper(BaseScraper):
    """サンプル事業者のスクレイパー（ダミーデータを返す）"""

    platform_slug = "example"
    base_url = "https://example.com"

    async def scrape(self) -> list[ScrapedFund]:
        # 実際の実装では self.client.get() でHTMLを取得し、パースする
        # response = await self.client.get(f"{self.base_url}/funds")
        # html = response.text
        # ... HTMLパース処理 ...

        # ダミーデータ
        return [
            ScrapedFund(
                external_fund_id="FUND-001",
                fund_name="サンプルファンド第1号",
                fund_url=f"{self.base_url}/funds/001",
                category="real_estate",
                target_return=Decimal("5.0"),
                period_months=12,
                min_investment=10000,
                total_amount=100_000_000,
                funded_amount=80_000_000,
                funded_percent=Decimal("80.0"),
                status="open",
                description="サンプルファンドの説明文",
            ),
        ]
