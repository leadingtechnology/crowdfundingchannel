-- ============================================================
-- notifications: 通知送信履歴テーブル
-- ファンドアラート・NL配信の送信履歴を管理
-- ============================================================

CREATE TABLE notifications (
    id                  SERIAL PRIMARY KEY,
    subscriber_id       INTEGER       NOT NULL REFERENCES subscribers(id),
    channel             VARCHAR(20)   NOT NULL                    -- 通知チャネル
                        CHECK (channel IN ('email', 'push', 'line')),
    notification_type   VARCHAR(30)   NOT NULL                    -- 通知種別
                        CHECK (notification_type IN (
                            'fund_alert',       -- ファンドアラート
                            'newsletter',       -- 定期NL
                            'premium_report',   -- プレミアムレポート
                            'score_change',     -- スコア変更通知
                            'system'            -- システム通知
                        )),
    subject             VARCHAR(500),                             -- 件名
    content_preview     VARCHAR(500),                             -- プレビュー（先頭部分）
    related_fund_id     INTEGER       REFERENCES funds(id),       -- 関連ファンドID
    related_platform_id INTEGER       REFERENCES platforms(id),   -- 関連事業者ID
    sent_at             TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    opened_at           TIMESTAMPTZ,                              -- 開封日時
    clicked_at          TIMESTAMPTZ,                              -- クリック日時
    status              VARCHAR(20)   NOT NULL DEFAULT 'sent'
                        CHECK (status IN ('sent', 'delivered', 'opened', 'clicked', 'bounced', 'failed')),
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_notifications_subscriber ON notifications (subscriber_id);
CREATE INDEX idx_notifications_type       ON notifications (notification_type);
CREATE INDEX idx_notifications_sent       ON notifications (sent_at DESC);

COMMENT ON TABLE  notifications                 IS '通知送信履歴 — メール・プッシュ・LINE通知の配信ログ';
