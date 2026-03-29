-- ============================================================
-- articles: 記事メタデータテーブル
-- MDX記事のメタ情報をDB管理（検索・フィルタ・品質チェック用）
-- 記事本文はMDXファイル（Git管理）、メタ情報のみDBに同期
-- ============================================================

CREATE TABLE articles (
    id                  SERIAL PRIMARY KEY,
    slug                VARCHAR(300)  NOT NULL UNIQUE,            -- URL用スラッグ
    title               VARCHAR(500)  NOT NULL,                   -- 記事タイトル
    category            VARCHAR(50)   NOT NULL,                   -- カテゴリ
    author              VARCHAR(200)  NOT NULL,                   -- 著者名
    is_pr               BOOLEAN       NOT NULL DEFAULT FALSE,     -- PR記事フラグ
    pr_disclosure_ok    BOOLEAN       DEFAULT TRUE,               -- PR開示バナー設置済
    published_at        TIMESTAMPTZ,                              -- 公開日時
    updated_at          TIMESTAMPTZ,                              -- 最終更新日時
    tags                VARCHAR(100)[] DEFAULT '{}',              -- タグ配列
    related_platforms   INTEGER[]      DEFAULT '{}',              -- 関連事業者ID配列
    quality_check       VARCHAR(20)   DEFAULT 'pending'           -- 品質チェックステータス
                        CHECK (quality_check IN ('pending', 'approved', 'review', 'rejected')),
    quality_checked_at  TIMESTAMPTZ,                              -- 品質チェック実行日時
    seo_score           INTEGER,                                  -- SEOスコア（0〜100）
    mdx_path            VARCHAR(500),                             -- MDXファイルパス (例: content/articles/real-estate-cf/xxx.mdx)
    created_at          TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_articles_category     ON articles (category);
CREATE INDEX idx_articles_published    ON articles (published_at DESC);
CREATE INDEX idx_articles_is_pr        ON articles (is_pr);
CREATE INDEX idx_articles_tags         ON articles USING GIN (tags);

COMMENT ON TABLE  articles                      IS '記事メタデータ — MDX記事の検索・フィルタ・品質管理用';
COMMENT ON COLUMN articles.is_pr                IS 'PR記事フラグ — trueの場合PRDisclosureコンポーネント必須';
COMMENT ON COLUMN articles.quality_check        IS 'Claude API品質チェック結果: pending/approved/review/rejected';
