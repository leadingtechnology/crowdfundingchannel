-- ============================================================
-- platforms: CF事業者マスターテーブル
-- 70社以上のクラウドファンディング事業者の基本情報を管理
-- ============================================================

CREATE TABLE platforms (
    id                  SERIAL PRIMARY KEY,
    slug                VARCHAR(100)  NOT NULL UNIQUE,           -- URL用スラッグ (例: creal, ownersbook)
    name                VARCHAR(200)  NOT NULL,                  -- 事業者名
    name_en             VARCHAR(200),                            -- 英語名
    company_name        VARCHAR(200)  NOT NULL,                  -- 運営会社名
    category            VARCHAR(50)   NOT NULL                   -- CF種別
                        CHECK (category IN (
                            'real_estate',   -- 不動産CF
                            'lending',       -- 融資型（ソーシャルレンディング）
                            'equity',        -- 株式投資型
                            'sto',           -- STO・デジタル証券
                            'purchase',      -- 購入型
                            'donation',      -- 寄付型
                            'other'          -- その他
                        )),
    license_type        VARCHAR(100),                            -- 許認可種別 (例: 不動産特定共同事業, 第二種金商)
    license_number      VARCHAR(100),                            -- 許認可番号
    established_date    DATE,                                    -- 設立日
    service_start_date  DATE,                                    -- サービス開始日
    is_listed           BOOLEAN       NOT NULL DEFAULT FALSE,    -- 上場有無
    stock_code          VARCHAR(10),                             -- 証券コード（上場企業のみ）
    capital             BIGINT,                                  -- 資本金（円）
    website_url         VARCHAR(500),                            -- 公式サイトURL
    logo_url            VARCHAR(500),                            -- ロゴ画像URL
    description         TEXT,                                    -- 事業者概要
    min_investment      INTEGER,                                 -- 最低投資額（円）
    is_crowdship_client BOOLEAN       NOT NULL DEFAULT FALSE,    -- CrowdShip Funding導入先フラグ
    affiliate_partner   BOOLEAN       NOT NULL DEFAULT FALSE,    -- アフィリエイト提携有無
    status              VARCHAR(20)   NOT NULL DEFAULT 'active'  -- ステータス
                        CHECK (status IN ('active', 'suspended', 'closed')),
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_platforms_category   ON platforms (category);
CREATE INDEX idx_platforms_status     ON platforms (status);
CREATE INDEX idx_platforms_listed     ON platforms (is_listed);

COMMENT ON TABLE  platforms                      IS 'CF事業者マスター — 全クラウドファンディング事業者の基本情報';
COMMENT ON COLUMN platforms.slug                 IS 'URL用スラッグ（一意）';
COMMENT ON COLUMN platforms.category             IS 'CF種別: real_estate/lending/equity/sto/purchase/donation/other';
COMMENT ON COLUMN platforms.is_crowdship_client  IS 'CrowdShip Funding導入先の場合true — 記事での関係性開示に使用';
COMMENT ON COLUMN platforms.affiliate_partner    IS 'アフィリエイト提携先の場合true — PR表示判定に使用';
