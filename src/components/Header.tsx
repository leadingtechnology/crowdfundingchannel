import Link from "next/link";

const NAV_ITEMS = [
  { href: "/articles", label: "記事一覧" },
  { href: "/platforms", label: "事業者を探す" },
  { href: "/compare", label: "比較ツール" },
  { href: "/simulator", label: "シミュレーター" },
  { href: "/editorial-policy", label: "編集ポリシー" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 text-sm font-bold text-white shadow-sm">
            CF
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold leading-tight tracking-tight text-gray-900">
              クラファンチャンネル
            </span>
            <span className="text-[10px] leading-tight tracking-wider text-gray-400">
              CROWDFUNDING CHANNEL
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
