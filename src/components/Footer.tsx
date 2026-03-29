import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          {/* ブランド */}
          <div className="md:col-span-1">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-600 text-xs font-bold text-white">
                CF
              </div>
              <span className="text-sm font-bold text-white">
                クラファンチャンネル
              </span>
            </div>
            <p className="text-xs leading-5 text-gray-400">
              投資型クラウドファンディング専門メディア。
              独自スコアリングで事業者を評価。
            </p>
          </div>

          {/* カテゴリ */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              カテゴリ
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/articles"
                  className="transition-colors hover:text-white"
                >
                  不動産クラウドファンディング
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="transition-colors hover:text-white"
                >
                  融資型（ソーシャルレンディング）
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="transition-colors hover:text-white"
                >
                  株式投資型
                </Link>
              </li>
              <li>
                <Link
                  href="/articles"
                  className="transition-colors hover:text-white"
                >
                  STO・デジタル証券
                </Link>
              </li>
            </ul>
          </div>

          {/* サービス */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              サービス
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/platforms"
                  className="transition-colors hover:text-white"
                >
                  事業者スコアリング
                </Link>
              </li>
              <li>
                <Link
                  href="/compare"
                  className="transition-colors hover:text-white"
                >
                  比較ツール
                </Link>
              </li>
              <li>
                <Link
                  href="/simulator"
                  className="transition-colors hover:text-white"
                >
                  投資シミュレーター
                </Link>
              </li>
            </ul>
          </div>

          {/* 運営 */}
          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              運営情報
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  運営会社
                </Link>
              </li>
              <li>
                <Link
                  href="/editorial-policy"
                  className="transition-colors hover:text-white"
                >
                  編集ポリシー
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 下部 */}
        <div className="mt-8 border-t border-gray-800 pt-6">
          <p className="text-xs text-gray-500">
            当サイトはアフィリエイトプログラムに参加しています。詳しくは
            <Link
              href="/editorial-policy"
              className="underline transition-colors hover:text-gray-300"
            >
              編集ポリシー
            </Link>
            をご確認ください。
          </p>
          <p className="mt-2 text-xs text-gray-600">
            &copy; {new Date().getFullYear()}{" "}
            グローシップ・パートナーズ株式会社
          </p>
        </div>
      </div>
    </footer>
  );
}
