"""スコアリングエンジンの単体テスト"""

from decimal import Decimal

from scoring.engine import (
    calculate_score,
    score_track_record,
    score_financial,
    score_product,
    to_grade,
    TrackRecordInput,
    FinancialInput,
    TransparencyInput,
    ProductInput,
    UXInput,
)


class TestGrade:
    def test_aaa(self) -> None:
        assert to_grade(Decimal("90")) == "AAA"

    def test_aa(self) -> None:
        assert to_grade(Decimal("80")) == "AA"

    def test_a(self) -> None:
        assert to_grade(Decimal("70")) == "A"

    def test_bbb(self) -> None:
        assert to_grade(Decimal("60")) == "BBB"

    def test_bb(self) -> None:
        assert to_grade(Decimal("50")) == "BB"

    def test_b(self) -> None:
        assert to_grade(Decimal("35")) == "B"

    def test_c(self) -> None:
        assert to_grade(Decimal("20")) == "C"


class TestTrackRecord:
    def test_perfect_track_record(self) -> None:
        score = score_track_record(
            TrackRecordInput(
                years_operating=10,
                total_fund_count=250,
                total_repaid_count=250,
                principal_loss_rate=Decimal("0"),
            )
        )
        assert score == Decimal("100")

    def test_new_platform(self) -> None:
        score = score_track_record(
            TrackRecordInput(
                years_operating=1,
                total_fund_count=5,
                total_repaid_count=2,
                principal_loss_rate=Decimal("0"),
            )
        )
        assert Decimal("0") < score < Decimal("50")

    def test_principal_loss_penalty(self) -> None:
        no_loss = score_track_record(
            TrackRecordInput(principal_loss_rate=Decimal("0"))
        )
        with_loss = score_track_record(
            TrackRecordInput(principal_loss_rate=Decimal("5"))
        )
        assert no_loss > with_loss


class TestFinancial:
    def test_listed_company(self) -> None:
        score = score_financial(FinancialInput(is_listed=True))
        assert score >= Decimal("30")

    def test_unlisted_company(self) -> None:
        score = score_financial(FinancialInput(is_listed=False))
        assert score == Decimal("0")

    def test_profitable_listed(self) -> None:
        score = score_financial(
            FinancialInput(
                is_listed=True,
                capital_ratio=Decimal("40"),
                revenue=1_000_000_000,
                net_income=100_000_000,
            )
        )
        assert score >= Decimal("80")


class TestProduct:
    def test_high_return(self) -> None:
        score = score_product(
            ProductInput(
                avg_return=Decimal("8"),
                fund_diversity=3,
                monthly_fund_count=Decimal("4"),
            )
        )
        assert score >= Decimal("80")


class TestCalculateScore:
    def test_weighted_calculation(self) -> None:
        result = calculate_score(
            track_record=TrackRecordInput(
                years_operating=6,
                total_fund_count=100,
                total_repaid_count=90,
                principal_loss_rate=Decimal("0"),
            ),
            financial=FinancialInput(is_listed=True, net_income=50_000_000),
            transparency=TransparencyInput(score=Decimal("75")),
            product=ProductInput(avg_return=Decimal("5"), fund_diversity=2),
            ux=UXInput(score=Decimal("70")),
        )
        assert Decimal("0") <= result.total_score <= Decimal("100")
        assert result.grade in ("AAA", "AA", "A", "BBB", "BB", "B", "C")

    def test_score_range(self) -> None:
        result = calculate_score(
            track_record=TrackRecordInput(),
            financial=FinancialInput(),
            transparency=TransparencyInput(score=Decimal("0")),
            product=ProductInput(),
            ux=UXInput(score=Decimal("0")),
        )
        assert result.total_score >= Decimal("0")
        assert result.grade == "C"

    def test_max_score(self) -> None:
        result = calculate_score(
            track_record=TrackRecordInput(
                years_operating=10,
                total_fund_count=250,
                total_repaid_count=250,
                principal_loss_rate=Decimal("0"),
            ),
            financial=FinancialInput(
                is_listed=True,
                capital_ratio=Decimal("50"),
                revenue=10_000_000_000,
                net_income=1_000_000_000,
            ),
            transparency=TransparencyInput(score=Decimal("100")),
            product=ProductInput(
                avg_return=Decimal("10"),
                fund_diversity=5,
                monthly_fund_count=Decimal("10"),
            ),
            ux=UXInput(score=Decimal("100")),
        )
        assert result.total_score == Decimal("100.0")
        assert result.grade == "AAA"
