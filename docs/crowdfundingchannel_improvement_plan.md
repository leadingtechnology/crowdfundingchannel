# CrowdFunding Channel — 改善提案書
> **対象サイト**: https://www.crowdfundingchannel.jp/  
> **策定日**: 2026-03-29  
> **観点**: グローバル専門家・投資家 / AI活用 / Web Best Practices  
> **実装環境**: VSCode + Claude CLI (Claude Code)

---

## 目次

1. [現状評価サマリー](#1-現状評価サマリー)
2. [最重要課題：編集独立性と信頼性](#2-最重要課題編集独立性と信頼性)
3. [コンテンツ戦略の改善](#3-コンテンツ戦略の改善)
4. [AIを活用した機能強化](#4-aiを活用した機能強化)
5. [データ製品化・収益モデルの多様化](#5-データ製品化収益モデルの多様化)
6. [UX／フロントエンド改善](#6-uxフロントエンド改善)
7. [SEO・コンテンツ自動化（AI活用）](#7-seoコンテンツ自動化ai活用)
8. [技術スタック推奨構成](#8-技術スタック推奨構成)
9. [Claude CLI実装ガイド](#9-claude-cli実装ガイド)
10. [KPI・成功指標](#10-kpi成功指標)
11. [実装ロードマップ](#11-実装ロードマップ)

---

## 1. 現状評価サマリー

### 強み

| 項目 | 評価 | 詳細 |
|------|------|------|
| ニッチ特化SEO | B | 投資型CF専門メディアとして検索上位確保 |
| 業界1次情報アクセス | B+ | 50社以上のCF事業化支援実績を保有 |
| コンテンツ網羅性 | B | 100社以上のサービスデータを掲載 |
| システム事業との連携 | B | CrowdShipとのシナジーが存在 |

### 弱み（要改善）

| 項目 | 評価 | 詳細 |
|------|------|------|
| 編集独立性 | D | システム販売先を評価する利益相反構造 |
| データ製品化 | D | 独自スコアリング・API提供なし |
| インタラクティブUX | C- | 比較ツール・シミュレーターなし |
| SNS影響力 | D+ | Instagram 2,238フォロワーと低調 |
| コミュニティ | F | NL・フォーラム・会員制なし |
| グローバル展開 | F | 英語コンテンツ皆無 |

---

## 2. 最重要課題：編集独立性と信頼性

### 問題の本質

グローシップ・パートナーズはCF事業者向けにシステム（CrowdShip Funding）を販売しており、
同時にその顧客企業を「評価・紹介」するメディアを運営しています。

これは世界の金融メディア標準（Bloomberg / Morningstar / AltFi）では
**編集独立性の喪失**として致命的に扱われます。

2023年10月施行の**景品表示法改正（ステルスマーケティング規制）**への対応も急務です。

### 改善アクション

#### 2-1. 編集ポリシーの制定と公開

```markdown
## 編集ポリシー（例）

本メディアは以下の原則に基づいてコンテンツを制作します：

1. 広告・PRコンテンツには必ず「PR」「広告」ラベルを明示します
2. 当社グループのシステム導入先事業者については、その関係性を明示した上で評価します
3. 評価基準はすべて公開し、第三者が検証可能な状態を維持します
4. 広告収入の有無は評価ランキングに影響しません
```

**実装ファイル**: `editorial-policy.md` をサイトに独立ページとして公開。

#### 2-2. PR表示の標準化

すべてのPR/アフィリエイト記事に以下を統一適用：

```html
<!-- PRバナー：全PR記事の先頭に必須 -->
<div class="pr-disclosure" role="note" aria-label="広告開示">
  <span class="pr-badge">PR・広告</span>
  <p>本記事はプロモーションを含みます。評価基準は
    <a href="/editorial-policy">編集ポリシー</a>をご確認ください。
  </p>
</div>
```

#### 2-3. 関係性開示の仕組み化

```markdown
## 関係性開示テンプレート（Claude CLIで自動付与）

各サービス紹介記事に以下を自動挿入するプロンプト設計：

> 「この記事を生成する際、当社グループとの取引関係がある場合は
>  '【関係開示】本サービスは当社グループのシステム導入先です' を
>  記事冒頭に自動付与してください」
```

---

## 3. コンテンツ戦略の改善

### 3-1. コンテンツピラー再設計

現状のフラットな記事構造から、**トピッククラスター型**へ移行します。

```
クラファンチャンネル コンテンツアーキテクチャ（改善後）
│
├── Pillar 1: 不動産CF完全ガイド（コアページ）
│   ├── 仕組み・基礎知識
│   ├── 事業者比較・ランキング（スコアリング付き）
│   ├── リスク解説
│   └── 確定申告・税務
│
├── Pillar 2: 融資型CF（ソーシャルレンディング）
│   ├── 全事業者一覧（スコアリング付き）
│   ├── 元本割れ事例データベース
│   └── キャンペーン情報（リアルタイム）
│
├── Pillar 3: 株式投資型CF
│   ├── 案件データベース
│   └── EXIT実績トラッカー
│
├── Pillar 4: STO・デジタル証券（新設・差別化）
│   ├── 国内STO案件一覧
│   ├── 法規制アップデート
│   └── 海外事例（英語コンテンツと連携）
│
└── Pillar 5: 事業者向け（B2B）
    ├── 新規参入ガイド
    ├── 法律・制度解説
    └── システム選定ガイド
```

### 3-2. 独自調査コンテンツの強化

競合との差別化に最も効果的な施策：

| コンテンツ種別 | 頻度 | AI活用 | 期待効果 |
|--------------|------|--------|---------|
| 月次市場統計レポート | 月1回 | データ集計・可視化自動化 | バックリンク獲得・権威性向上 |
| 元本割れ事例データベース | 随時更新 | 情報収集・分類自動化 | 検索流入・信頼性向上 |
| 事業者決算・財務分析 | 四半期 | PDF解析・数値抽出 | 他メディア未掲載の差別化情報 |
| 投資家実態調査アンケート | 年2回 | 分析・可視化 | メディア露出・引用獲得 |

### 3-3. ニュース配信の高速化

```python
# Claude APIを使ったニュース自動要約・配信パイプライン（概念コード）

async def process_cf_news(raw_news_url: str) -> dict:
    """
    CF業界ニュースを取得し、投資家向けサマリーを生成
    """
    content = await fetch_page(raw_news_url)
    
    prompt = """
    以下のクラウドファンディング業界ニュースを分析してください。
    
    出力形式（JSON）：
    {
      "headline": "投資家向け見出し（30文字以内）",
      "summary": "3行サマリー",
      "impact": "投資家への影響度（high/medium/low）",
      "category": "カテゴリ（不動産CF/融資型/株式型/STO/規制）",
      "tags": ["タグ1", "タグ2"],
      "related_companies": ["関連事業者名"]
    }
    """
    return await claude_api_call(prompt, content)
```

---

## 4. AIを活用した機能強化

### 4-1. CF事業者スコアリングAIエンジン

> **最重要差別化機能** — Morningstarのような独立格付けシステム

#### スコアリング設計（案）

```python
# CF事業者スコアリングモデル

class CFPlatformScore:
    """
    クラウドファンディング事業者の独自スコアリング
    総合100点満点
    """
    
    # カテゴリとウェイト
    SCORING_WEIGHTS = {
        "track_record":       0.30,  # 実績：元本割れ率・償還実績・運用年数
        "financial_health":   0.25,  # 財務：運営会社の財務健全性・上場有無
        "transparency":       0.20,  # 透明性：情報開示水準・約款の明確さ
        "product_quality":    0.15,  # 商品：利回り・案件多様性・募集頻度
        "user_experience":    0.10,  # UX：登録容易性・サポート品質
    }
    
    def calculate_score(self, platform_data: dict) -> dict:
        scores = {}
        
        # 実績スコア（Claude APIで決算書・IR解析）
        scores["track_record"] = self._score_track_record(
            principal_loss_rate=platform_data.get("principal_loss_rate", 0),
            years_operating=platform_data.get("years_operating", 0),
            total_repaid=platform_data.get("total_repaid_count", 0),
            total_funded=platform_data.get("total_fund_count", 0),
        )
        
        # ... 各カテゴリのスコアリングロジック
        
        total = sum(
            score * self.SCORING_WEIGHTS[category]
            for category, score in scores.items()
        )
        
        return {
            "total_score": round(total, 1),
            "grade": self._to_grade(total),
            "breakdown": scores,
            "last_updated": datetime.now().isoformat(),
        }
    
    def _to_grade(self, score: float) -> str:
        if score >= 85: return "AAA"
        if score >= 75: return "AA"
        if score >= 65: return "A"
        if score >= 55: return "BBB"
        if score >= 45: return "BB"
        return "B以下"
```

#### Claude CLIでの活用

```bash
# 事業者の決算PDF → スコア自動更新
claude --print "
以下のPDFから投資判断に必要な財務指標を抽出してください。
出力：JSON形式（revenue, net_income, capital_ratio, cf_volume）
" --file ./reports/platform_annual_report.pdf

# 結果をスコアリングシステムに自動投入
python update_platform_score.py --platform-id $PLATFORM_ID --data output.json
```

### 4-2. AI投資アドバイザー（チャットボット）

サイト内に投資家向けAIアシスタントを設置：

```python
# FastAPI + Claude API でのチャットボット実装例

from anthropic import Anthropic

SYSTEM_PROMPT = """
あなたはクラファンチャンネルの投資情報アシスタントです。

## 役割
- 投資型クラウドファンディングの基礎知識を分かりやすく解説する
- ユーザーのリスク許容度・投資目的に応じたサービス選びをサポートする
- 具体的なファンド推薦は行わず、判断基準の提供に留める

## 禁止事項
- 特定ファンドへの投資勧誘
- リターンの保証・断言
- 税務・法務の具体的アドバイス（「専門家に相談を」と案内）

## 参照データ
{platform_database}

回答は必ず日本語で、200文字以内の簡潔さを心がけてください。
"""

@app.post("/api/chat")
async def chat(message: str, session_id: str):
    client = Anthropic()
    response = client.messages.create(
        model="claude-sonnet-4-5",
        max_tokens=500,
        system=SYSTEM_PROMPT.format(
            platform_database=await get_platform_summary()
        ),
        messages=get_session_history(session_id) + [
            {"role": "user", "content": message}
        ]
    )
    return {"reply": response.content[0].text}
```

### 4-3. リアルタイム・ファンド情報トラッカー

```python
# 各CF事業者のファンド募集状況をスクレイピング→DB更新→通知

class FundTracker:
    """
    70社以上のCF事業者のファンド情報を自動収集
    """
    
    async def scrape_and_analyze(self, platform: dict) -> dict:
        raw_data = await self.scrape(platform["url"])
        
        # Claude APIでファンド情報を構造化
        structured = await claude_extract(
            prompt="""
            以下のページからファンド募集情報を抽出してください。
            JSON出力: {
              "fund_name": str,
              "target_return": float,
              "period_months": int,
              "min_investment": int,
              "募集開始": date,
              "募集終了": date,
              "募集状況": "募集前|募集中|満額|終了"
            }
            """,
            content=raw_data
        )
        
        # アラート条件：高利回りファンド or 残り24時間
        if structured["target_return"] > 6.0 or self._is_closing_soon(structured):
            await self.notify_subscribers(structured)
        
        return structured
```

### 4-4. コンテンツ品質チェックAI

```bash
# Claude CLIで記事公開前品質チェック

claude --print "
以下の記事をチェックし、問題点をJSON形式で出力してください。

チェック項目：
1. PR/広告表示の有無（ある場合は適切か）
2. 利益相反の可能性（グローシップ顧客企業への言及）
3. 断定的な表現・投資勧誘に相当する表現
4. 景品表示法上の問題点
5. 情報の正確性（数値・日付の矛盾）
6. SEO最適化チェック（メタディスクリプション・見出し構造）

出力形式：
{
  'issues': [{'severity': 'error|warning|info', 'item': str, 'location': str, 'suggestion': str}],
  'overall_risk': 'high|medium|low',
  'publish_recommendation': 'approve|review|reject'
}
" --file ./drafts/article_draft.md
```

---

## 5. データ製品化・収益モデルの多様化

### 5-1. 収益ストリームの設計

```
現状の収益モデル                改善後の収益モデル
─────────────────────          ─────────────────────────────────
アフィリエイト報酬               アフィリエイト報酬（既存・継続）
PR・タイアップ記事               PR記事（開示強化で継続）
                                ↓ 新規追加
                                月次マーケットレポート（B2B 3〜5万円/月）
                                投資家向けプレミアムNL（1,000〜2,000円/月）
                                スコアリングデータAPI（事業者向け）
                                コンサルティング強化（既存事業の深化）
                                オンラインセミナー・イベント
```

### 5-2. プレミアム月次レポートの構成（案）

```markdown
## クラファンch マーケットレポート（月次）

### 1. 市場概況
- 当月の新規ファンド総募集額
- 事業者別シェア推移
- カテゴリ別（不動産/融資型/株式型）動向

### 2. 注目ファンド分析
- 当月の高利回りファンドトップ10
- 新規参入事業者レポート
- 元本割れ・問題案件アップデート

### 3. 規制・法律アップデート
- 金融商品取引法改正動向
- 不動産特定共同事業法の解釈変更
- 海外規制トレンド（STO・デジタル証券）

### 4. 独自スコアリング更新
- 格付け変更事業者一覧
- 注意喚起リスト

### 5. 来月の注目ファンド予告
```

### 5-3. データAPI設計（B2B向け）

```yaml
# CF Market Data API - OpenAPI Spec（概念）

openapi: "3.0.0"
info:
  title: CrowdFunding Channel Market Data API
  version: "1.0.0"

paths:
  /v1/platforms:
    get:
      summary: CF事業者一覧・スコア
      parameters:
        - name: category
          in: query
          schema:
            enum: [real_estate, lending, equity, sto]
        - name: min_score
          in: query
          schema:
            type: number
      responses:
        "200":
          description: プラットフォーム一覧とスコアリング情報

  /v1/platforms/{id}/funds:
    get:
      summary: 特定事業者のファンド一覧（リアルタイム）

  /v1/market/monthly-stats:
    get:
      summary: 月次マーケット統計（募集額・件数・利回り分布）
```

---

## 6. UX／フロントエンド改善

### 6-1. 優先度の高いUI改善

#### (A) CF事業者 横断比較ツール

```typescript
// React コンポーネント設計（概念）

interface PlatformComparatorProps {
  platforms: Platform[];
}

// 比較軸
const COMPARE_AXES = [
  { key: "avg_return",        label: "平均利回り",     unit: "%" },
  { key: "min_investment",    label: "最低投資額",     unit: "円" },
  { key: "principal_loss",    label: "元本割れ件数",   unit: "件" },
  { key: "cfc_score",         label: "CFCスコア",      unit: "pt" },
  { key: "fund_frequency",    label: "募集頻度",       unit: "件/月" },
  { key: "years_operating",   label: "運営年数",       unit: "年" },
];

// ユーザーが最大3〜4社を選択して並べて比較できるUI
```

#### (B) 投資シミュレーター

```typescript
// 複利計算・税後収益シミュレーター

function InvestmentSimulator() {
  const [params, setParams] = useState({
    principal: 1_000_000,   // 元本
    annualReturn: 5.0,      // 年利（%）
    periodMonths: 12,       // 運用期間
    taxRate: 20.315,        // 源泉徴収税率（%）
  });
  
  const result = useMemo(() => {
    const gross = params.principal * (params.annualReturn / 100) 
                  * (params.periodMonths / 12);
    const tax = gross * (params.taxRate / 100);
    return {
      grossReturn: gross,
      netReturn: gross - tax,
      totalAssets: params.principal + gross - tax,
    };
  }, [params]);
  
  // ...スライダーUI + Chart.js でグラフ表示
}
```

#### (C) ファンド空き枠・締切アラート

```typescript
// プッシュ通知 or メール通知の登録UI

interface FundAlertSubscription {
  userId: string;
  conditions: {
    minReturn: number;           // 最低利回り（例：5%以上）
    platforms: string[];         // 対象事業者
    categories: CFCategory[];    // カテゴリ
    maxInvestment: number;       // 最低投資額の上限
  };
  channels: ("email" | "push" | "line")[];
}
```

### 6-2. サイト構造（IA）の改善

```
現状のナビゲーション          →    改善後のナビゲーション
─────────────────────              ─────────────────────────────────
about us                           事業者を探す（比較・スコア）
クラウドファンディング              市場データ（統計・レポート）
  投資家向け                       学ぶ（初心者〜上級者）
  事業者向け                       ニュース
インタビュー動画                   コミュニティ（NEW）
サービス一覧                       事業者の方へ（B2B）
ニュース
```

### 6-3. Core Web Vitals 改善

Next.js + Vercel構成での推奨施策：

```bash
# パフォーマンス診断（Claude CLIで活用）
claude --print "
以下のPageSpeed Insightsレポートを分析し、
改善優先度の高い項目とNext.jsでの対処法をリスト化してください。
LCP / CLS / INP の観点から具体的なアクションを提案してください。
" --file ./lighthouse_report.json
```

| 指標 | 現状推定 | 目標 | 主な施策（Next.js） |
|------|---------|------|---------|
| LCP | ~3.5s | <2.5s | next/image自動最適化（WebP/AVIF）、SSG |
| CLS | 未計測 | <0.1 | next/image のwidth/height自動設定、フォント最適化（next/font） |
| INP | 未計測 | <200ms | React Server Components（JS最小化）、動的import |
| TTFB | 未計測 | <800ms | SSG（静的HTML配信）、Vercel Edge Network |

---

## 7. SEO・コンテンツ自動化（AI活用）

### 7-1. Claude CLIを使ったコンテンツワークフロー

```bash
# ワークフロー1：キーワードリサーチ → 記事構成案
claude --print "
投資型クラウドファンディング分野で、
以下の条件を満たすキーワードを20個提案してください：
- 検索意図：情報収集型（初心者〜中級者）
- 競合強度：中程度（大手メディアが網羅していない）
- 関連トピック：不動産CF・利回り・リスク・比較

各キーワードについて：
- 推定月間検索数（低/中/高）
- コンテンツタイプ（比較/解説/ランキング/ハウツー）
- 既存コンテンツとの差別化ポイント
をJSON形式で出力してください。
"

# ワークフロー2：競合記事分析 → 差別化提案
claude --print "
以下のURLの記事を分析し、クラファンチャンネルが
同トピックで勝てる差別化ポイントを5点提案してください。
分析観点：情報の深さ、独自データ、構成、ユーザー目線
" --file ./competitor_article.txt

# ワークフロー3：記事ドラフト生成
claude --print "
以下の情報をもとに、SEO最適化された記事ドラフトを生成してください。

キーワード: [TARGET_KEYWORD]
ターゲット: 投資経験2〜3年の個人投資家
文字数目安: 4,000〜5,000字
構成:
  H1: [メインキーワード含む]
  H2: 最低5項目（スキャン読みを意識した見出し）
  独自データ: 最低1箇所（CFCスコア・統計）引用
  CTA: 比較ツールへの誘導

注意: PR記事ではなくスタッフ執筆の形式で作成すること
" 
```

### 7-2. 自動化パイプライン設計

```python
# GitHub Actions + Claude API による記事品質自動チェック
# .github/workflows/content-check.yml 相当の処理

async def content_quality_pipeline(article_path: str):
    """
    1. 記事のマークダウンを読み込む
    2. Claude APIで品質チェック
    3. 問題があればPRにコメント
    4. 問題なければ承認フラグを立てる
    """
    
    with open(article_path, "r") as f:
        article = f.read()
    
    check_result = await claude_check_content(article)
    
    if check_result["publish_recommendation"] == "reject":
        raise ContentError(f"公開不可：{check_result['issues']}")
    
    if check_result["overall_risk"] == "high":
        await notify_editor(check_result)
        return "requires_review"
    
    return "approved"
```

### 7-3. ニュースSEO（構造化データ）の実装

```json
// 各記事に NewsArticle schema を追加
{
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  "headline": "記事タイトル",
  "datePublished": "2026-03-29T09:00:00+09:00",
  "dateModified": "2026-03-29T09:00:00+09:00",
  "author": {
    "@type": "Organization",
    "name": "クラファンチャンネル編集部",
    "url": "https://www.crowdfundingchannel.jp/about-us/"
  },
  "publisher": {
    "@type": "Organization",
    "name": "クラファンチャンネル"
  }
}
```

---

## 8. 技術スタック推奨構成

### 8-1. 現状（推定）vs 改善後

| レイヤー | 現状 | 改善後推奨 |
|---------|------|-----------|
| フレームワーク | WordPress | **Next.js 15+ App Router（SSG/SSR/ISR）** |
| コンテンツ管理 | WordPress DB | **MDX（Git管理）+ next-mdx-remote** |
| スタイリング | WordPress テーマ | **Tailwind CSS** |
| データ可視化 | なし | **Recharts** |
| データパイプライン | なし | **FastAPI + SQLAlchemy + httpx（Python）** |
| データベース | なし | **PostgreSQL + Drizzle ORM（Next.js側）** |
| AIエンジン | なし | **Claude API（Anthropic）** |
| 検索・フィルター | なし | **Meilisearch**（日本語形態素解析対応） |
| 認証 | なし | **NextAuth.js v5**（プレミアムNL会員用） |
| 通知基盤 | なし | **Resend or SendGrid**（メール）+ LINE Notify |
| デプロイ | 不明 | **Vercel（Next.js）+ Fly.io（FastAPI）** |
| CDN | 未確認 | **Vercel Edge Network**（自動CDN） |
| 分析 | Google Analytics | **GA4 + Google Search Console** |
| CI/CD | なし | **GitHub Actions**（PR時にClaude APIで記事品質チェック） |
| 監視 | なし | **Sentry + Uptime monitoring** |

#### WordPress脱却の理由（Claude CLI最適化）

| 観点 | WordPress（現行） | Next.js + MDX（推奨） |
|------|-------------------|---------------------|
| コンテンツ管理 | MySQL DB内（Claude Code操作不可） | MDXファイル（直接read/edit/diff可能） |
| バージョン管理 | なし | Git（全変更履歴を追跡） |
| 品質チェック | プラグイン依存 | PR駆動でClaude API自動チェック |
| TypeScript | 非対応 | Claude最強言語で生成品質最高 |
| コンポーネント埋め込み | ショートコード（制約あり） | MDX内にReactコンポーネント直接記述 |

### 8-2. AIインフラ構成

```
Claude API
├── コンテンツ品質チェック（記事公開前）
├── ニュース自動要約・タグ付け
├── 事業者データ構造化（PDF・HTML解析）
├── 投資家向けチャットボット
├── スコアリング根拠生成（説明文の自動生成）
└── キーワード・SEO最適化補助

Next.js App Router（フロントエンド + 軽量API）
├── MDX記事レンダリング（SSG）
├── 比較ツール・シミュレーター（Client Components）
├── AIチャットボット（API Routes → Claude API）
├── スコア表示・ファンドトラッカー（RSC）
└── プレミアムNL認証（NextAuth.js）

Python FastAPI（データパイプライン — 別サービス）
├── CF事業者スクレイパー（70社+）
├── スコアリングエンジン
├── データAPI（B2B向け）
└── 定期ジョブ（cron → PostgreSQL更新）

PostgreSQL
├── platforms（事業者マスター）
├── funds（ファンド情報・履歴）
├── scores（スコアリング履歴）
├── market_stats（月次統計）
└── subscribers（NL・アラート登録者）
```

---

## 9. Claude CLI実装ガイド

### 9-1. プロジェクト構成（推奨）

```
crowdfundingchannel/
├── CLAUDE.md                        # Claude Codeへの指示書（最重要）
├── .claude/
│   ├── settings.json
│   └── commands/
│       ├── check-article.md         # カスタムコマンド：記事チェック
│       ├── score-platform.md        # カスタムコマンド：事業者スコア更新
│       ├── generate-report.md       # カスタムコマンド：月次レポート生成
│       └── seo-audit.md             # カスタムコマンド：SEO監査
│
├── # ── Next.js フロントエンド ──
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── content/
│   ├── articles/                    # MDX記事（Git管理・PR駆動）
│   │   ├── real-estate-cf/
│   │   ├── lending-cf/
│   │   ├── equity-cf/
│   │   └── sto-digital/
│   ├── platforms/                   # 事業者データ（JSON）
│   ├── pages/                       # 固定ページ（編集ポリシー等）
│   └── reports/                     # 月次レポート
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx                 # トップページ
│   │   ├── articles/[slug]/page.tsx # 記事ページ（SSG）
│   │   ├── compare/page.tsx         # 横断比較ツール
│   │   ├── simulator/page.tsx       # 投資シミュレーター
│   │   ├── platforms/[id]/page.tsx  # 事業者詳細
│   │   └── api/
│   │       ├── chat/route.ts        # AIチャットボット
│   │       └── scores/route.ts      # スコアAPI
│   ├── components/
│   │   ├── PlatformComparator.tsx   # 事業者比較
│   │   ├── InvestmentSimulator.tsx  # 投資シミュレーター
│   │   ├── ScoreCard.tsx            # スコア表示
│   │   ├── FundTracker.tsx          # ファンドトラッカー
│   │   └── PRDisclosure.tsx         # PR開示バナー
│   ├── lib/
│   │   ├── mdx.ts                   # MDX処理
│   │   ├── scoring.ts               # スコア計算
│   │   └── db.ts                    # PostgreSQL（Drizzle ORM）
│   └── types/
│       └── platform.ts              # TypeScript型定義
│
├── # ── Python データパイプライン（別サービス） ──
├── data-pipeline/
│   ├── pyproject.toml
│   ├── scrapers/                    # 70社+スクレイパー
│   ├── scoring/                     # スコアリングエンジン
│   ├── api/
│   │   └── main.py                  # FastAPI（B2B向けデータAPI）
│   └── tasks/                       # 定期ジョブ
│
├── tests/                           # テスト（Jest + pytest）
├── .github/
│   └── workflows/
│       └── content-check.yml        # PR時 Claude API品質チェック
└── docs/
    ├── editorial-policy.md          # 編集ポリシー
    ├── scoring-spec.md              # スコアリング仕様
    └── api-spec.yaml                # API仕様
```

### 9-2. CLAUDE.md テンプレート

```markdown
# CrowdFunding Channel — Claude Code 設定

## プロジェクト概要
投資型クラウドファンディング専門メディア。
運営：グローシップ・パートナーズ株式会社

## 最重要ルール（必ず遵守）
1. PR記事と編集記事を明確に区別すること
2. グローシップのシステム顧客への言及時は関係性を開示すること
3. 投資勧誘に相当する断定的表現を使わないこと
4. 利回り・元本割れリスクの表現は景品表示法に準拠すること

## コーディング規約
### フロントエンド（Next.js）
- TypeScript: strict mode 必須
- スタイル: Tailwind CSS
- コンポーネント: React Server Components優先、必要時のみ"use client"
- ORM: Drizzle ORM（型安全クエリ）
- テスト: Vitest + React Testing Library
- リンター: ESLint + Prettier

### データパイプライン（Python）
- Python: Black フォーマット / type hints 必須
- API: FastAPI + Pydantic v2
- DB: PostgreSQL / SQLAlchemy 2.0
- テスト: pytest（カバレッジ80%以上目標）
- 非同期: asyncio / httpx（スクレイピング）

## コンテンツ品質基準
- 全記事：事実確認必須・出典明記
- PR記事：先頭に開示バナー必須
- ランキング：スコアリング根拠の公開必須
- 数値：最終更新日時の明記必須

## よく使うコマンド
### Next.js（フロントエンド）
- `npm run dev`                                : 開発サーバー起動
- `npm run build`                              : プロダクションビルド
- `npm run test`                               : テスト実行（Vitest）
- `npm run lint`                               : ESLint実行

### データパイプライン（Python）
- `cd data-pipeline && python -m scrapers.run --platform all` : 全事業者データ更新
- `cd data-pipeline && python -m scoring.update`              : スコア一括更新
- `cd data-pipeline && uvicorn api.main:app --reload`         : FastAPI開発サーバー

## 参照ドキュメント
- 編集ポリシー: docs/editorial-policy.md
- スコアリング仕様: docs/scoring-spec.md
- APIドキュメント: docs/api-spec.yaml
```

### 9-3. カスタムコマンド例

**`.claude/commands/check-article.md`**

```markdown
# 記事品質チェック

引数 $ARGUMENTS で記事ファイルパスを受け取る。

以下の観点でチェックし、レポートを出力してください：

## チェック項目
1. **法的リスク**
   - ステルスマーケティング（PR未表示）
   - 断定的投資勧誘表現
   - 景品表示法違反の可能性

2. **編集品質**
   - 事実確認が必要な数値・統計
   - 出典が不明な記述
   - 更新が必要な古い情報

3. **SEO品質**
   - メタディスクリプション（120〜160文字）
   - 見出し階層の適切さ
   - キーワード密度
   - 内部リンクの有無

4. **利益相反チェック**
   - グローシップのシステム顧客への言及
   - 関係性開示の適切さ

## 出力形式
マークダウンのレポートで、severity別（🔴必須修正 / 🟡推奨 / 🟢改善提案）に整理してください。
```

**`.claude/commands/score-platform.md`**

```markdown
# CF事業者スコア更新

引数 $ARGUMENTS で事業者名またはIDを受け取る。

`data/platforms/$ARGUMENTS.json` のデータを読み込み、
以下のスコアリング仕様（docs/scoring-spec.md）に従って
スコアを計算・更新してください。

スコア計算後：
1. `data/scores/` に日付付きで保存
2. スコア変動が5点以上の場合はアラートを出力
3. 格付け変更があれば変更理由を日本語で生成
```

---

## 10. KPI・成功指標

### フェーズ別KPI

#### Phase 1（0〜3ヶ月）：信頼性基盤

| KPI | 現状推定 | 目標 |
|-----|---------|------|
| PR開示率 | 不明（課題） | 100% |
| 編集ポリシー公開 | なし | 完了 |
| メールNL登録者 | なし | 1,000名 |
| サイト速度（LCP） | ~3.5s | <2.5s |

#### Phase 2（3〜12ヶ月）：差別化と収益多様化

| KPI | 現状推定 | 目標 |
|-----|---------|------|
| 月間オーガニック流入 | 不明 | +40% |
| NL登録者 | 1,000 | 5,000名 |
| 比較ツール利用率 | - | 全訪問者の15% |
| 月次レポートB2B顧客 | 0 | 10社 |
| 平均セッション時間 | 不明 | +50% |

#### Phase 3（1〜3年）：プラットフォーム化

| KPI | 現状 | 目標 |
|-----|------|------|
| 事業者カバー率 | ~70社 | 全国200社以上 |
| APIアクセス事業者数 | 0 | 30社 |
| NL登録者 | 5,000 | 30,000名 |
| 月次レポートARR | 0 | ¥10,000,000 |
| 英語コンテンツ流入 | 0 | 月10,000 PV |

---

## 11. 実装ロードマップ

```
2026年 Q2（4〜6月）              【Phase 0-1: 基盤構築 + WordPress移行】
────────────────────────────────────────────────────────────
Week 1-2   ■ プロジェクト基盤セットアップ
           ・Git初期化 + Next.jsプロジェクト作成
           ・CLAUDE.md + .claude/commands/ 設置
           ・編集ポリシー策定・公開
           ■ WordPress → MDX移行開始
           ・WP REST APIで全記事エクスポート
           ・MDXファイルに変換（frontmatter付与）
           ・旧URL→新URLリダイレクト設計

Week 3-4   ■ Next.jsコアサイト構築
           ・記事一覧/詳細ページ（SSG）
           ・事業者一覧/詳細ページ
           ・PR開示コンポーネント実装
           ・Vercelデプロイ + 独自ドメイン設定

Month 2    ■ データ基盤構築
           ・PostgreSQL + Drizzle ORM セットアップ
           ・事業者データJSON構造化
           ・FastAPIデータパイプライン基盤
           ・メールNL立ち上げ（Resend/SendGrid）

Month 3    ■ 品質パイプライン + スコアリングv1
           ・GitHub Actions: PR時Claude API品質チェック
           ・スコアリングモデルv1設計・内部テスト
           ・WordPress並行運用終了 → 完全移行

2026年 Q3（7〜9月）              【Phase 2: 差別化機能】
────────────────────────────────────────────────────────────
Month 4    横断比較ツールv1リリース（PlatformComparator）
           投資シミュレーターリリース（InvestmentSimulator）
Month 5    スコアリング公開（全事業者 ScoreCard）
           月次マーケットレポートv1（無料）
Month 6    ファンドアラート通知機能（FundTracker）
           AIチャットボットβ版（/api/chat → Claude API）

2026年 Q4（10〜12月）            【Phase 2: 収益化】
────────────────────────────────────────────────────────────
Month 7    月次レポート有料化（B2B 3〜5万円/月）
           プレミアムNL立ち上げ（NextAuth.js認証）
Month 8    投資家コミュニティ（Discord/Slack）
Month 9    英語コンテンツ第1弾（STO特化・i18nルーティング）

2027年 Q1〜Q2                    【Phase 3: プラットフォーム化】
────────────────────────────────────────────────────────────
           FastAPIデータAPI公開（B2B事業者向け）
           CF格付けサービス正式ローンチ
           アジア展開（台湾・シンガポール）検討開始
```

---

## 参考：競合・ベンチマーク

| サービス | 国 | 参考にすべき点 |
|---------|----|----|
| AltFi（UK） | 英国 | 独立した格付け・業界レポートの権威性 |
| Crowdfund Insider（US） | 米国 | ニュース速報性・英語CF情報の網羅性 |
| NerdWallet（US） | 米国 | 金融商品比較UIの完成度・SEO戦略 |
| Morningstar（US） | 米国 | データ製品・格付けのB2Bマネタイズ |
| 投資の森（JP） | 日本 | 国内投資メディアのコミュニティ設計 |

---

*このドキュメントはClaude CLI（Claude Code）での実装を前提に策定しています。*
*技術スタック: Next.js 15 + MDX + Tailwind CSS（フロントエンド）/ FastAPI + PostgreSQL（データパイプライン）*
*各セクションはVSCode上でClaude CLIを用いてインクリメンタルに実装可能です。*
*具体的な実装が必要なファイルについては、各タスクをClaude Codeに指示してください。*

---
**策定者**: グローバル専門家・投資家視点分析（Claude Sonnet 4.6 → Claude Opus 4.6で改訂）
**最終更新**: 2026-03-29
**改訂内容**: 技術スタックをWordPress → Next.js + MDX + FastAPIに変更（Claude CLI最適化）
