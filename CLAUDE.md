# CrowdFunding Channel — Claude Code 設定

@AGENTS.md

## プロジェクト概要

投資型クラウドファンディング専門メディア「クラファンチャンネル」の新サイト。
- **URL**: https://www.crowdfundingchannel.jp/
- **運営**: グローシップ・パートナーズ株式会社
- **技術スタック**: Next.js 15 + MDX + Tailwind CSS / FastAPI + PostgreSQL(Docker)

## 最重要ルール（必ず遵守）

1. PR記事と編集記事を明確に区別すること
2. グローシップのシステム顧客への言及時は関係性を開示すること
3. 投資勧誘に相当する断定的表現を使わないこと
4. 利回り・元本割れリスクの表現は景品表示法に準拠すること
5. 全コンテンツは日本語で作成（コード・コメントは英語可）

## コーディング規約

### フロントエンド（Next.js / TypeScript）

- TypeScript strict mode 必須
- スタイル: Tailwind CSS（カスタムCSSは最小限）
- コンポーネント: React Server Components優先、必要時のみ "use client"
- ORM: Drizzle ORM（型安全クエリ）
- テスト: Vitest + React Testing Library
- リンター: ESLint + Prettier
- import alias: `@/*` → `src/*`

### データパイプライン（Python）

- Python: Black フォーマット / type hints 必須
- API: FastAPI + Pydantic v2
- DB: PostgreSQL / SQLAlchemy 2.0
- テスト: pytest（カバレッジ80%以上目標）
- 非同期: asyncio / httpx（スクレイピング）

## コンテンツ品質基準

- 全記事: 事実確認必須・出典明記
- PR記事: 先頭に `<PRDisclosure />` コンポーネント必須
- ランキング: スコアリング根拠の公開必須
- 数値: 最終更新日時の明記必須
- MDXフロントマター: title, date, category, isPR, author は必須フィールド

## プロジェクト構造

```
crowdfundingchannel/
├── content/              # MDX記事・事業者データ（Git管理）
│   ├── articles/         # 記事（MDX）
│   ├── platforms/        # 事業者データ（JSON）
│   └── pages/            # 固定ページ
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # Reactコンポーネント
│   ├── lib/              # ユーティリティ・DB接続
│   └── types/            # TypeScript型定義
├── data-pipeline/        # Python FastAPI（別サービス）
├── docker-compose.yml    # PostgreSQL等
└── docs/                 # ドキュメント
```

## よく使うコマンド

### Next.js（フロントエンド）
- `npm run dev`         — 開発サーバー起動
- `npm run build`       — プロダクションビルド
- `npm run lint`        — ESLint実行

### データパイプライン（Python）
- `cd data-pipeline && python -m scrapers.run --platform all` — 全事業者データ更新
- `cd data-pipeline && uvicorn api.main:app --reload`         — FastAPI開発サーバー

### Docker
- `docker compose up -d` — PostgreSQL起動

## 参照ドキュメント

- 改善計画書: docs/crowdfundingchannel_improvement_plan.md
- 編集ポリシー: docs/editorial-policy.md
