-- ============================================================
-- scores: スコアリング履歴テーブル
-- CF事業者の独自スコアリング（5軸100点満点）の履歴を管理
--
-- スコアリング配分:
--   実績 (track_record)     30%
--   財務健全性 (financial)  25%
--   透明性 (transparency)   20%
--   商品品質 (product)      15%
--   UX (ux)                 10%
--
-- 格付け: AAA(85+) / AA(75+) / A(65+) / BBB(55+) / BB(45+) / B以下
-- ============================================================

CREATE TABLE scores (
    id                  SERIAL PRIMARY KEY,
    platform_id         INTEGER       NOT NULL REFERENCES platforms(id),
    scored_at           DATE          NOT NULL,                  -- スコア算出日
    total_score         DECIMAL(4,1)  NOT NULL,                  -- 総合スコア（0〜100）
    grade               VARCHAR(10)   NOT NULL                   -- 格付け
                        CHECK (grade IN ('AAA', 'AA', 'A', 'BBB', 'BB', 'B', 'C')),

    -- 5軸スコア（各0〜100、weight適用前の素点）
    track_record_score  DECIMAL(4,1)  NOT NULL,                  -- 実績スコア (weight: 30%)
    financial_score     DECIMAL(4,1)  NOT NULL,                  -- 財務健全性スコア (weight: 25%)
    transparency_score  DECIMAL(4,1)  NOT NULL,                  -- 透明性スコア (weight: 20%)
    product_score       DECIMAL(4,1)  NOT NULL,                  -- 商品品質スコア (weight: 15%)
    ux_score            DECIMAL(4,1)  NOT NULL,                  -- UXスコア (weight: 10%)

    -- 実績サブ指標
    principal_loss_rate DECIMAL(5,2),                            -- 元本割れ率（%）
    years_operating     INTEGER,                                 -- 運用年数
    total_repaid_count  INTEGER,                                 -- 累計償還件数
    total_fund_count    INTEGER,                                 -- 累計募集件数

    -- 財務サブ指標
    capital_ratio       DECIMAL(5,2),                            -- 自己資本比率（%）
    revenue             BIGINT,                                  -- 売上高（円）
    net_income          BIGINT,                                  -- 純利益（円）

    grade_change        VARCHAR(20)                              -- 前回比変動
                        CHECK (grade_change IN ('upgrade', 'downgrade', 'unchanged', NULL)),
    change_reason       TEXT,                                    -- 格付け変更理由（日本語）
    scoring_version     VARCHAR(20)   NOT NULL DEFAULT 'v1.0',   -- スコアリングモデルバージョン
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_scores_platform_id   ON scores (platform_id);
CREATE INDEX idx_scores_scored_at     ON scores (scored_at DESC);
CREATE INDEX idx_scores_grade         ON scores (grade);
CREATE UNIQUE INDEX idx_scores_platform_date ON scores (platform_id, scored_at);

COMMENT ON TABLE  scores                        IS 'スコアリング履歴 — 5軸100点満点の事業者格付け';
COMMENT ON COLUMN scores.total_score            IS '加重平均総合スコア: track*0.30 + fin*0.25 + trans*0.20 + prod*0.15 + ux*0.10';
COMMENT ON COLUMN scores.grade                  IS '格付け: AAA(85+)/AA(75+)/A(65+)/BBB(55+)/BB(45+)/B/C';
COMMENT ON COLUMN scores.grade_change           IS '前回スコアとの比較: upgrade/downgrade/unchanged';
COMMENT ON COLUMN scores.scoring_version        IS 'スコアリングモデルのバージョン（再現性確保用）';
