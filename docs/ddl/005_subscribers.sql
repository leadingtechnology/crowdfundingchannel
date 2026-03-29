-- ============================================================
-- subscribers: ニュースレター・アラート登録者テーブル
-- メールNL、プレミアムNL、ファンドアラート通知の登録者を管理
-- ============================================================

CREATE TABLE subscribers (
    id                  SERIAL PRIMARY KEY,
    email               VARCHAR(320)  NOT NULL UNIQUE,           -- メールアドレス
    name                VARCHAR(200),                            -- 表示名
    plan                VARCHAR(20)   NOT NULL DEFAULT 'free'    -- プラン
                        CHECK (plan IN ('free', 'premium')),
    is_email_verified   BOOLEAN       NOT NULL DEFAULT FALSE,    -- メール認証済フラグ
    subscribed_at       TIMESTAMPTZ   NOT NULL DEFAULT NOW(),    -- 登録日時
    unsubscribed_at     TIMESTAMPTZ,                             -- 解除日時（NULL=有効）

    -- 通知チャネル設定
    notify_email        BOOLEAN       NOT NULL DEFAULT TRUE,     -- メール通知
    notify_push         BOOLEAN       NOT NULL DEFAULT FALSE,    -- プッシュ通知
    notify_line         BOOLEAN       NOT NULL DEFAULT FALSE,    -- LINE通知
    line_user_id        VARCHAR(100),                            -- LINE User ID

    -- プレミアム会員情報（NextAuth.js連携）
    auth_provider       VARCHAR(50),                             -- 認証プロバイダ (google, email等)
    auth_provider_id    VARCHAR(200),                            -- 認証プロバイダ側ID
    premium_started_at  TIMESTAMPTZ,                             -- プレミアム開始日
    premium_expires_at  TIMESTAMPTZ,                             -- プレミアム有効期限

    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- ============================================================
-- fund_alert_subscriptions: ファンドアラート条件テーブル
-- 登録者ごとの通知条件（利回り・事業者・カテゴリ等）を管理
-- ============================================================

CREATE TABLE fund_alert_subscriptions (
    id                  SERIAL PRIMARY KEY,
    subscriber_id       INTEGER       NOT NULL REFERENCES subscribers(id) ON DELETE CASCADE,
    min_return          DECIMAL(5,2),                            -- 最低利回り条件（%）
    max_investment      INTEGER,                                 -- 最低投資額の上限（円）
    categories          VARCHAR(50)[] DEFAULT '{}',              -- 対象カテゴリ配列
    platform_ids        INTEGER[]     DEFAULT '{}',              -- 対象事業者ID配列
    is_active           BOOLEAN       NOT NULL DEFAULT TRUE,     -- 有効フラグ
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_subscribers_plan       ON subscribers (plan);
CREATE INDEX idx_subscribers_active     ON subscribers (unsubscribed_at) WHERE unsubscribed_at IS NULL;
CREATE INDEX idx_fund_alerts_subscriber ON fund_alert_subscriptions (subscriber_id);
CREATE INDEX idx_fund_alerts_active     ON fund_alert_subscriptions (is_active) WHERE is_active = TRUE;

COMMENT ON TABLE  subscribers                        IS 'NL・アラート登録者 — 無料NL + プレミアムNL会員';
COMMENT ON COLUMN subscribers.plan                   IS 'free: 無料NL / premium: 有料プレミアムNL (1,000〜2,000円/月)';
COMMENT ON TABLE  fund_alert_subscriptions           IS 'ファンドアラート条件 — 利回り・カテゴリ等の通知フィルタ';
