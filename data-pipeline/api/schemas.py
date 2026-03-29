"""Pydantic v2 schemas for API request/response."""

from datetime import date, datetime
from decimal import Decimal

from pydantic import BaseModel


# ── Platform ──────────────────────────────────────────────


class PlatformOut(BaseModel):
    id: int
    slug: str
    name: str
    name_en: str | None
    company_name: str
    category: str
    license_type: str | None
    is_listed: bool
    website_url: str | None
    min_investment: int | None
    is_crowdship_client: bool
    status: str
    updated_at: datetime

    model_config = {"from_attributes": True}


class PlatformDetail(PlatformOut):
    license_number: str | None
    established_date: date | None
    service_start_date: date | None
    stock_code: str | None
    capital: int | None
    description: str | None
    affiliate_partner: bool

    model_config = {"from_attributes": True}


# ── Fund ──────────────────────────────────────────────────


class FundOut(BaseModel):
    id: int
    platform_id: int
    fund_name: str
    category: str
    target_return: Decimal | None
    period_months: int | None
    min_investment: int
    total_amount: int | None
    funded_percent: Decimal | None
    status: str
    offer_start: date | None
    offer_end: date | None
    actual_return: Decimal | None
    is_principal_loss: bool | None
    updated_at: datetime

    model_config = {"from_attributes": True}


# ── Score ─────────────────────────────────────────────────


class ScoreOut(BaseModel):
    id: int
    platform_id: int
    scored_at: date
    total_score: Decimal
    grade: str
    track_record_score: Decimal
    financial_score: Decimal
    transparency_score: Decimal
    product_score: Decimal
    ux_score: Decimal
    grade_change: str | None
    change_reason: str | None
    scoring_version: str

    model_config = {"from_attributes": True}


# ── MarketStat ────────────────────────────────────────────


class MarketStatOut(BaseModel):
    id: int
    year_month: str
    total_fund_count: int | None
    total_funded_amount: int | None
    avg_return: Decimal | None
    default_count: int | None

    model_config = {"from_attributes": True}
