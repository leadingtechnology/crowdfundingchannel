-- ============================================================
-- chat_sessions / chat_messages: AIチャットボット履歴テーブル
-- 投資家向けAIアシスタント（/api/chat → Claude API）の会話履歴
-- ============================================================

CREATE TABLE chat_sessions (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscriber_id       INTEGER       REFERENCES subscribers(id), -- ログインユーザー（NULL=匿名）
    ip_hash             VARCHAR(64),                              -- IPアドレスハッシュ（匿名ユーザー識別用）
    started_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    last_message_at     TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    message_count       INTEGER       NOT NULL DEFAULT 0,
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE TABLE chat_messages (
    id                  SERIAL PRIMARY KEY,
    session_id          UUID          NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
    role                VARCHAR(20)   NOT NULL
                        CHECK (role IN ('user', 'assistant')),
    content             TEXT          NOT NULL,
    tokens_used         INTEGER,                                  -- トークン使用量
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_chat_sessions_subscriber ON chat_sessions (subscriber_id);
CREATE INDEX idx_chat_sessions_last_msg   ON chat_sessions (last_message_at DESC);
CREATE INDEX idx_chat_messages_session    ON chat_messages (session_id, created_at);

COMMENT ON TABLE  chat_sessions                 IS 'AIチャットボット会話セッション';
COMMENT ON TABLE  chat_messages                 IS 'AIチャットボット個別メッセージ';
COMMENT ON COLUMN chat_sessions.ip_hash         IS 'IPハッシュ — 匿名ユーザーのレート制限用';
