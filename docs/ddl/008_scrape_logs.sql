-- ============================================================
-- scrape_logs: スクレイピング実行ログテーブル
-- データパイプライン（Python FastAPI）のスクレイピング結果を記録
-- ============================================================

CREATE TABLE scrape_logs (
    id                  SERIAL PRIMARY KEY,
    platform_id         INTEGER       NOT NULL REFERENCES platforms(id),
    started_at          TIMESTAMPTZ   NOT NULL,
    finished_at         TIMESTAMPTZ,
    status              VARCHAR(20)   NOT NULL DEFAULT 'running'
                        CHECK (status IN ('running', 'success', 'partial', 'failed')),
    funds_found         INTEGER       DEFAULT 0,                 -- 取得ファンド件数
    funds_new           INTEGER       DEFAULT 0,                 -- 新規追加件数
    funds_updated       INTEGER       DEFAULT 0,                 -- 更新件数
    error_message       TEXT,                                    -- エラー内容
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_scrape_logs_platform   ON scrape_logs (platform_id);
CREATE INDEX idx_scrape_logs_started    ON scrape_logs (started_at DESC);
CREATE INDEX idx_scrape_logs_status     ON scrape_logs (status);

COMMENT ON TABLE  scrape_logs                   IS 'スクレイピング実行ログ — 70社+の定期データ収集結果';
COMMENT ON COLUMN scrape_logs.status            IS 'running: 実行中 / success: 成功 / partial: 一部失敗 / failed: 失敗';
