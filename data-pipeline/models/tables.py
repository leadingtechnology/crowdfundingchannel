"""SQLAlchemy 2.0 ORM models — mirrors docs/ddl/*.sql"""

from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import (
    Boolean,
    BigInteger,
    Date,
    DateTime,
    ForeignKey,
    Integer,
    Numeric,
    String,
    Text,
    func,
)
from sqlalchemy.dialects.postgresql import ARRAY, JSONB
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


# ────────────────────────────────────────────────────────────
# 001 platforms
# ────────────────────────────────────────────────────────────
class Platform(Base):
    __tablename__ = "platforms"

    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(100), unique=True)
    name: Mapped[str] = mapped_column(String(200))
    name_en: Mapped[str | None] = mapped_column(String(200))
    company_name: Mapped[str] = mapped_column(String(200))
    category: Mapped[str] = mapped_column(String(50))
    license_type: Mapped[str | None] = mapped_column(String(100))
    license_number: Mapped[str | None] = mapped_column(String(100))
    established_date: Mapped[date | None] = mapped_column(Date)
    service_start_date: Mapped[date | None] = mapped_column(Date)
    is_listed: Mapped[bool] = mapped_column(Boolean, default=False)
    stock_code: Mapped[str | None] = mapped_column(String(10))
    capital: Mapped[int | None] = mapped_column(BigInteger)
    website_url: Mapped[str | None] = mapped_column(String(500))
    logo_url: Mapped[str | None] = mapped_column(String(500))
    description: Mapped[str | None] = mapped_column(Text)
    min_investment: Mapped[int | None] = mapped_column(Integer)
    is_crowdship_client: Mapped[bool] = mapped_column(Boolean, default=False)
    affiliate_partner: Mapped[bool] = mapped_column(Boolean, default=False)
    status: Mapped[str] = mapped_column(String(20), default="active")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )

    funds: Mapped[list["Fund"]] = relationship(back_populates="platform")
    scores: Mapped[list["Score"]] = relationship(back_populates="platform")
    scrape_logs: Mapped[list["ScrapeLog"]] = relationship(back_populates="platform")


# ────────────────────────────────────────────────────────────
# 002 funds
# ────────────────────────────────────────────────────────────
class Fund(Base):
    __tablename__ = "funds"

    id: Mapped[int] = mapped_column(primary_key=True)
    platform_id: Mapped[int] = mapped_column(ForeignKey("platforms.id"))
    external_fund_id: Mapped[str | None] = mapped_column(String(200))
    fund_name: Mapped[str] = mapped_column(String(500))
    fund_url: Mapped[str | None] = mapped_column(String(1000))
    category: Mapped[str] = mapped_column(String(50))
    target_return: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    period_months: Mapped[int | None] = mapped_column(Integer)
    min_investment: Mapped[int] = mapped_column(Integer)
    max_investment: Mapped[int | None] = mapped_column(Integer)
    total_amount: Mapped[int | None] = mapped_column(BigInteger)
    funded_amount: Mapped[int | None] = mapped_column(BigInteger)
    funded_percent: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    offer_start: Mapped[date | None] = mapped_column("募集開始", Date)
    offer_end: Mapped[date | None] = mapped_column("募集終了", Date)
    operation_start: Mapped[date | None] = mapped_column("運用開始", Date)
    operation_end: Mapped[date | None] = mapped_column("運用終了", Date)
    status: Mapped[str] = mapped_column(String(30), default="upcoming")
    actual_return: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    is_principal_loss: Mapped[bool | None] = mapped_column(Boolean, default=False)
    principal_loss_rate: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    description: Mapped[str | None] = mapped_column(Text)
    scraped_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )

    platform: Mapped["Platform"] = relationship(back_populates="funds")


# ────────────────────────────────────────────────────────────
# 003 scores
# ────────────────────────────────────────────────────────────
class Score(Base):
    __tablename__ = "scores"

    id: Mapped[int] = mapped_column(primary_key=True)
    platform_id: Mapped[int] = mapped_column(ForeignKey("platforms.id"))
    scored_at: Mapped[date] = mapped_column(Date)
    total_score: Mapped[Decimal] = mapped_column(Numeric(4, 1))
    grade: Mapped[str] = mapped_column(String(10))

    # 5軸スコア
    track_record_score: Mapped[Decimal] = mapped_column(Numeric(4, 1))
    financial_score: Mapped[Decimal] = mapped_column(Numeric(4, 1))
    transparency_score: Mapped[Decimal] = mapped_column(Numeric(4, 1))
    product_score: Mapped[Decimal] = mapped_column(Numeric(4, 1))
    ux_score: Mapped[Decimal] = mapped_column(Numeric(4, 1))

    # サブ指標
    principal_loss_rate: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    years_operating: Mapped[int | None] = mapped_column(Integer)
    total_repaid_count: Mapped[int | None] = mapped_column(Integer)
    total_fund_count: Mapped[int | None] = mapped_column(Integer)
    capital_ratio: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    revenue: Mapped[int | None] = mapped_column(BigInteger)
    net_income: Mapped[int | None] = mapped_column(BigInteger)

    grade_change: Mapped[str | None] = mapped_column(String(20))
    change_reason: Mapped[str | None] = mapped_column(Text)
    scoring_version: Mapped[str] = mapped_column(String(20), default="v1.0")
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    platform: Mapped["Platform"] = relationship(back_populates="scores")


# ────────────────────────────────────────────────────────────
# 004 market_stats
# ────────────────────────────────────────────────────────────
class MarketStat(Base):
    __tablename__ = "market_stats"

    id: Mapped[int] = mapped_column(primary_key=True)
    year_month: Mapped[str] = mapped_column(String(7), unique=True)
    total_fund_count: Mapped[int | None] = mapped_column(Integer)
    total_offer_amount: Mapped[int | None] = mapped_column("total_募集額", BigInteger)
    total_funded_amount: Mapped[int | None] = mapped_column(BigInteger)
    avg_return: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    median_return: Mapped[Decimal | None] = mapped_column(Numeric(5, 2))
    avg_period_months: Mapped[Decimal | None] = mapped_column(Numeric(4, 1))
    real_estate_fund_count: Mapped[int | None] = mapped_column(Integer)
    real_estate_amount: Mapped[int | None] = mapped_column(BigInteger)
    lending_fund_count: Mapped[int | None] = mapped_column(Integer)
    lending_amount: Mapped[int | None] = mapped_column(BigInteger)
    equity_fund_count: Mapped[int | None] = mapped_column(Integer)
    equity_amount: Mapped[int | None] = mapped_column(BigInteger)
    sto_fund_count: Mapped[int | None] = mapped_column(Integer)
    sto_amount: Mapped[int | None] = mapped_column(BigInteger)
    default_count: Mapped[int | None] = mapped_column(Integer)
    delayed_count: Mapped[int | None] = mapped_column(Integer)
    new_platform_count: Mapped[int | None] = mapped_column(Integer)
    closed_platform_count: Mapped[int | None] = mapped_column(Integer)
    platform_share_top10: Mapped[dict | None] = mapped_column(JSONB)
    report_published: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )


# ────────────────────────────────────────────────────────────
# 008 scrape_logs
# ────────────────────────────────────────────────────────────
class ScrapeLog(Base):
    __tablename__ = "scrape_logs"

    id: Mapped[int] = mapped_column(primary_key=True)
    platform_id: Mapped[int] = mapped_column(ForeignKey("platforms.id"))
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    finished_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    status: Mapped[str] = mapped_column(String(20), default="running")
    funds_found: Mapped[int | None] = mapped_column(Integer)
    funds_new: Mapped[int | None] = mapped_column(Integer)
    funds_updated: Mapped[int | None] = mapped_column(Integer)
    error_message: Mapped[str | None] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now()
    )

    platform: Mapped["Platform"] = relationship(back_populates="scrape_logs")
