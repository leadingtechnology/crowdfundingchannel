interface PRDisclosureProps {
  /** CrowdShip Funding導入先の場合true */
  isCrowdShipClient?: boolean;
  /** 事業者名（関係開示に使用） */
  platformName?: string;
}

export function PRDisclosure({
  isCrowdShipClient = false,
  platformName,
}: PRDisclosureProps) {
  return (
    <div
      className="my-6 rounded-lg border border-amber-300 bg-amber-50 p-4"
      role="note"
      aria-label="広告開示"
    >
      <div className="flex items-center gap-2">
        <span className="inline-block rounded bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">
          PR・広告
        </span>
        <p className="text-sm text-amber-900">
          本記事はプロモーションを含みます。評価基準は
          <a
            href="/editorial-policy"
            className="underline hover:text-amber-700"
          >
            編集ポリシー
          </a>
          をご確認ください。
        </p>
      </div>
      {isCrowdShipClient && platformName && (
        <p className="mt-2 text-xs text-amber-800">
          【関係開示】{platformName}
          は当社グループのシステム（CrowdShip Funding）導入先です。
        </p>
      )}
    </div>
  );
}
