import { formatMoney, type CurrencyTotals } from "@/lib/finance-totals";

type Figure = "pledged" | "collected" | "remaining" | "failed" | "refunded";

/** One line per currency; a dash when there is nothing to show. */
export function MoneyList({ totals, figure }: { totals: readonly CurrencyTotals[]; figure: Figure }) {
  if (totals.length === 0) return <>—</>;
  return (
    <>
      {totals.map((t) => (
        <div key={t.currency}>{formatMoney(t[figure], t.currency)}</div>
      ))}
    </>
  );
}

/** Fulfilment bar per currency, because a single percentage would need an exchange rate. */
export function FulfilmentBars({ totals }: { totals: readonly CurrencyTotals[] }) {
  return (
    <div className="space-y-3 mb-4">
      {totals
        .filter((t) => t.pledged > 0)
        .map((t) => (
          <div key={t.currency}>
            <div className="h-2 rounded-full bg-muted overflow-hidden mb-2">
              <div className="h-full bg-gold transition-all" style={{ width: `${t.fulfilmentPct}%` }} />
            </div>
            <div className="text-xs text-muted-foreground">
              نسبة التحقّق {totals.length > 1 ? `(${t.currency}) ` : ""}
              {t.fulfilmentPct}%
            </div>
          </div>
        ))}
    </div>
  );
}
