// Money on the public finance pages. Amounts in different currencies are never added together.

export type Pledge = {
  receipt_number: string;
  amount: number | string | null;
  currency: string | null;
  status: string | null;
  plan_total_amount?: number | string | null;
};

export type Payment = {
  receipt_number: string;
  amount: number | string | null;
  currency: string | null;
  status: string;
};

export type CurrencyTotals = {
  currency: string;
  pledged: number;
  collected: number;
  remaining: number;
  failed: number;
  refunded: number;
  fulfilmentPct: number;
};

const num = (v: unknown) => Number(v ?? 0) || 0;

/** Payment providers send codes in either case; a missing code is the column's default. */
export const currencyCode = (c: string | null | undefined) => c?.trim().toUpperCase() || "USD";

/** The code rather than a symbol, because "$" does not say which dollar. */
export const formatMoney = (amount: number, currency: string) =>
  `${currency}\u00a0${amount.toLocaleString("en-US")}`;

/**
 * One entry per currency for the given pledges and the payments made on them.
 * A payment only reduces what remains of a pledge in its own currency.
 *
 * `countPaidStatus` treats a pledge marked paid as received when it has no payment records at all.
 */
export function totalsByCurrency(
  pledges: readonly Pledge[],
  payments: readonly Payment[],
  { countPaidStatus = false }: { countPaidStatus?: boolean } = {},
): CurrencyTotals[] {
  const totals = new Map<string, CurrencyTotals>();
  const entry = (currency: string) => {
    let t = totals.get(currency);
    if (!t) {
      t = { currency, pledged: 0, collected: 0, remaining: 0, failed: 0, refunded: 0, fulfilmentPct: 0 };
      totals.set(currency, t);
    }
    return t;
  };

  const byReceipt = new Map<string, Payment[]>();
  for (const p of payments) {
    byReceipt.set(p.receipt_number, [...(byReceipt.get(p.receipt_number) ?? []), p]);
  }

  for (const pledge of pledges) {
    const currency = currencyCode(pledge.currency);
    const pledged = num(pledge.plan_total_amount ?? pledge.amount);
    const own = byReceipt.get(pledge.receipt_number) ?? [];
    let settled = 0;

    for (const p of own) {
      const paidIn = currencyCode(p.currency);
      const amount = num(p.amount);
      if (p.status === "succeeded") {
        entry(paidIn).collected += amount;
        if (paidIn === currency) settled += amount;
      } else if (p.status === "failed") entry(paidIn).failed += amount;
      else if (p.status === "refunded") entry(paidIn).refunded += amount;
    }
    if (countPaidStatus && own.length === 0 && pledge.status === "paid") {
      entry(currency).collected += pledged;
      settled = pledged;
    }

    const t = entry(currency);
    t.pledged += pledged;
    t.remaining += Math.max(0, pledged - settled);
  }

  return [...totals.values()]
    .map((t) => ({
      currency: t.currency,
      pledged: Math.round(t.pledged),
      collected: Math.round(t.collected),
      remaining: Math.round(t.remaining),
      failed: Math.round(t.failed),
      refunded: Math.round(t.refunded),
      // From what remains, so an overpaid pledge cannot hide an unpaid one.
      fulfilmentPct: t.pledged > 0 ? Math.floor(((t.pledged - t.remaining) / t.pledged) * 100) : 0,
    }))
    .sort((a, b) => a.currency.localeCompare(b.currency));
}
