-- ============================================================
-- funds: ファンド情報・履歴テーブル
-- 各事業者が募集するファンドのリアルタイム情報と履歴を管理
-- ============================================================

CREATE TABLE funds (
    id                  SERIAL PRIMARY KEY,
    platform_id         INTEGER       NOT NULL REFERENCES platforms(id),
    external_fund_id    VARCHAR(200),                            -- 事業者側のファンドID（スクレイピング元）
    fund_name           VARCHAR(500)  NOT NULL,                  -- ファンド名
    fund_url            VARCHAR(1000),                           -- ファンド詳細ページURL
    category            VARCHAR(50)   NOT NULL                   -- ファンド種別
                        CHECK (category IN (
                            'real_estate',   -- 不動産
                            'corporate',     -- 事業性資金
                            'energy',        -- エネルギー・再生可能
                            'overseas',      -- 海外案件
                            'sto',           -- STO・デジタル証券
                            'other'          -- その他
                        )),
    target_return       DECIMAL(5,2),                            -- 想定利回り（%）
    period_months       INTEGER,                                 -- 運用期間（月）
    min_investment      INTEGER       NOT NULL,                  -- 最低投資額（円）
    max_investment      INTEGER,                                 -- 最高投資額（円）
    total_amount        BIGINT,                                  -- 募集総額（円）
    funded_amount       BIGINT,                                  -- 調達済額（円）
    funded_percent      DECIMAL(5,2),                            -- 達成率（%）
    募集開始            DATE,                                     -- 募集開始日
    募集終了            DATE,                                     -- 募集終了日
    運用開始            DATE,                                     -- 運用開始日
    運用終了            DATE,                                     -- 運用終了（予定）日
    status              VARCHAR(30)   NOT NULL DEFAULT 'upcoming' -- 募集状況
                        CHECK (status IN (
                            'upcoming',       -- 募集前
                            'open',           -- 募集中
                            'fully_funded',   -- 満額成立
                            'closed',         -- 募集終了
                            'operating',      -- 運用中
                            'redeemed',       -- 償還済
                            'defaulted'       -- 元本割れ・デフォルト
                        )),
    actual_return       DECIMAL(5,2),                            -- 実績利回り（%）— 償還後に記録
    is_principal_loss   BOOLEAN       DEFAULT FALSE,             -- 元本割れフラグ
    principal_loss_rate DECIMAL(5,2),                            -- 元本毀損率（%）
    description         TEXT,                                    -- ファンド概要
    scraped_at          TIMESTAMPTZ,                             -- 最終スクレイピング日時
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_funds_platform_id    ON funds (platform_id);
CREATE INDEX idx_funds_status         ON funds (status);
CREATE INDEX idx_funds_category       ON funds (category);
CREATE INDEX idx_funds_target_return  ON funds (target_return DESC);
CREATE INDEX idx_funds_募集終了        ON funds (募集終了);
CREATE UNIQUE INDEX idx_funds_external ON funds (platform_id, external_fund_id)
    WHERE external_fund_id IS NOT NULL;

COMMENT ON TABLE  funds                        IS 'ファンド情報 — 全事業者のファンド募集情報・運用実績';
COMMENT ON COLUMN funds.external_fund_id       IS '事業者側ファンドID — スクレイピング時の重複排除に使用';
COMMENT ON COLUMN funds.actual_return          IS '実績利回り — 償還完了後に確定値を記録';
COMMENT ON COLUMN funds.is_principal_loss      IS '元本割れフラグ — 元本割れ事例データベースで使用';
