// What the public impact page may claim: only money that actually arrived.

type DonationRow = {
  receipt_number: string;
  amount: number | string | null;
  currency: string | null;
  status: string | null;
};

type PaymentRow = {
  receipt_number: string;
  amount: number | string | null;
  currency: string | null;
  status: string | null;
};

/** Donation statuses that are only reached after the money was received. */
const RECEIVED = new Set(["paid", "confirmed", "allocated", "impact_reported"]);

/** True when the table was never created, as opposed to a query that failed. */
export function isMissingTable(error: { code?: string } | null | undefined): boolean {
  return error?.code === "PGRST205" || error?.code === "42P01";
}

const num = (v: unknown) => Number(v ?? 0) || 0;

/**
 * Received money per currency, never added across currencies.
 * Payment records win over the donation's own amount, because a plan can be partly paid.
 */
export function receivedTotals(donations: readonly DonationRow[], payments: readonly PaymentRow[]) {
  const paid = new Map<string, Map<string, number>>();
  for (const p of payments) {
    const sign = p.status === "succeeded" ? 1 : p.status === "refunded" ? -1 : 0;
    if (sign === 0) continue;
    const perCurrency = paid.get(p.receipt_number) ?? new Map<string, number>();
    const currency = p.currency ?? "USD";
    perCurrency.set(currency, (perCurrency.get(currency) ?? 0) + sign * Math.abs(num(p.amount)));
    paid.set(p.receipt_number, perCurrency);
  }

  const totals = new Map<string, number>();
  let count = 0;
  for (const d of donations) {
    const amounts =
      paid.get(d.receipt_number) ??
      (RECEIVED.has(d.status ?? "") ? new Map([[d.currency ?? "USD", num(d.amount)]]) : null);
    if (!amounts) continue;
    let received = false;
    for (const [currency, amount] of amounts) {
      if (amount <= 0) continue;
      received = true;
      totals.set(currency, (totals.get(currency) ?? 0) + amount);
    }
    if (received) count += 1;
  }

  return {
    received: [...totals]
      .map(([currency, amount]) => ({ currency, amount: Math.round(amount) }))
      .sort((a, b) => a.currency.localeCompare(b.currency)),
    receivedCount: count,
  };
}
