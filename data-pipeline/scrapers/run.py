"""スクレイパー一括実行スクリプト"""

import asyncio
import argparse

from scrapers.base import BaseScraper
from scrapers.example_scraper import ExampleScraper
from models.database import async_session

# ここに新しいスクレイパーを登録する
SCRAPERS: list[type[BaseScraper]] = [
    ExampleScraper,
]


async def run_scraper(scraper_cls: type[BaseScraper]) -> None:
    scraper = scraper_cls()
    try:
        result = await scraper.run()
        if result.success:
            print(
                f"[OK] {result.platform_slug}: "
                f"{len(result.funds)} funds found"
            )
            async with async_session() as db:
                await scraper.save_result(result, db)
        else:
            print(f"[NG] {result.platform_slug}: {result.error}")
    finally:
        await scraper.close()


async def main(platform: str | None = None) -> None:
    targets = SCRAPERS
    if platform and platform != "all":
        targets = [s for s in SCRAPERS if s.platform_slug == platform]
        if not targets:
            print(f"Unknown platform: {platform}")
            return

    print(f"Running {len(targets)} scraper(s)...")
    await asyncio.gather(*(run_scraper(s) for s in targets))
    print("Done.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="CF Platform Scraper")
    parser.add_argument(
        "--platform",
        default="all",
        help="Platform slug to scrape (or 'all')",
    )
    args = parser.parse_args()
    asyncio.run(main(args.platform))
