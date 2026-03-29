-- ============================================================
-- market_stats: 月次マーケット統計テーブル
-- CF市場全体の月次統計データを蓄積（月次レポート・API用）
-- ============================================================

CREATE TABLE market_stats (
    id                      SERIAL PRIMARY KEY,
    year_month              VARCHAR(7)    NOT NULL UNIQUE,        -- 対象年月 (例: 2026-03)

    -- 市場全体
    total_fund_count        INTEGER,                             -- 新規ファンド件数
    total_募集額             BIGINT,                              -- 募集総額（円）
    total_funded_amount     BIGINT,                              -- 調達総額（円）
    avg_return              DECIMAL(5,2),                        -- 平均利回り（%）
    median_return           DECIMAL(5,2),                        -- 中央値利回り（%）
    avg_period_months       DECIMAL(4,1),                        -- 平均運用期間（月）

    -- カテゴリ別集計
    real_estate_fund_count  INTEGER       DEFAULT 0,             -- 不動産CF件数
    real_estate_amount      BIGINT        DEFAULT 0,             -- 不動産CF募集額
    lending_fund_count      INTEGER       DEFAULT 0,             -- 融資型件数
    lending_amount          BIGINT        DEFAULT 0,             -- 融資型募集額
    equity_fund_count       INTEGER       DEFAULT 0,             -- 株式型件数
    equity_amount           BIGINT        DEFAULT 0,             -- 株式型募集額
    sto_fund_count          INTEGER       DEFAULT 0,             -- STO件数
    sto_amount              BIGINT        DEFAULT 0,             -- STO募集額

    -- リスク指標
    default_count           INTEGER       DEFAULT 0,             -- 元本割れ発生件数
    delayed_count           INTEGER       DEFAULT 0,             -- 遅延発生件数
    new_platform_count      INTEGER       DEFAULT 0,             -- 新規参入事業者数
    closed_platform_count   INTEGER       DEFAULT 0,             -- 撤退事業者数

    -- 事業者別シェア上位（JSONB）
    platform_share_top10    JSONB,                               -- [{platform_id, name, share_pct, amount}]

    report_published        BOOLEAN       NOT NULL DEFAULT FALSE,-- レポート公開済フラグ
    created_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_market_stats_year_month ON market_stats (year_month DESC);

COMMENT ON TABLE  market_stats                          IS '月次マーケット統計 — CF市場全体の月次集計データ';
COMMENT ON COLUMN market_stats.year_month               IS '対象年月 (YYYY-MM形式)';
COMMENT ON COLUMN market_stats.platform_share_top10     IS '事業者別シェア上位10社 — JSONBで柔軟に格納';
