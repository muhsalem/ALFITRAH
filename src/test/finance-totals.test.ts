import { describe, expect, it } from "vitest";
import { formatMoney, totalsByCurrency } from "@/lib/finance-totals";

const pledge = (receipt_number: string, amount: number, currency: string | null, status = "pending") => ({
  receipt_number, amount, currency, status,
});
const payment = (receipt_number: string, amount: number, currency: string | null, status = "succeeded") => ({
  receipt_number, amount, currency, status,
});

describe("finance totals", () => {
  it("never adds different currencies together", () => {
    const totals = totalsByCurrency(
      [pledge("a", 100, "USD"), pledge("b", 5000, "EGP"), pledge("c", 50, "usd")],
      [payment("a", 40, "usd"), payment("b", 1000, "EGP"), payment("b", 200, "EGP", "failed")],
    );
    expect(totals).toEqual([
      { currency: "EGP", pledged: 5000, collected: 1000, remaining: 4000, failed: 200, refunded: 0, fulfilmentPct: 20 },
      { currency: "USD", pledged: 150, collected: 40, remaining: 110, failed: 0, refunded: 0, fulfilmentPct: 26 },
    ]);
  });

  it("does not let a payment in one currency settle a pledge in another", () => {
    const totals = totalsByCurrency([pledge("a", 100, "USD")], [payment("a", 100, "EGP")]);
    expect(totals.find((t) => t.currency === "USD")).toMatchObject({ remaining: 100, collected: 0, fulfilmentPct: 0 });
    expect(totals.find((t) => t.currency === "EGP")).toMatchObject({ pledged: 0, collected: 100, remaining: 0 });
  });

  it("does not let an overpaid pledge hide an unpaid one", () => {
    const [usd] = totalsByCurrency([pledge("a", 100, "USD"), pledge("b", 100, "USD")], [payment("a", 200, "USD")]);
    expect(usd).toMatchObject({ collected: 200, remaining: 100, fulfilmentPct: 50 });
  });

  it("counts a paid status only when asked, and only without payment records", () => {
    const paid = [pledge("a", 100, "SAR", "paid")];
    expect(totalsByCurrency(paid, [])[0]?.collected).toBe(0);
    expect(totalsByCurrency(paid, [], { countPaidStatus: true })[0]).toMatchObject({ collected: 100, remaining: 0 });
    expect(totalsByCurrency(paid, [payment("a", 30, "SAR")], { countPaidStatus: true })[0]?.collected).toBe(30);
  });

  it("names the currency instead of using a dollar sign", () => {
    expect(formatMoney(1200, "EGP")).toBe("EGP\u00a01,200");
  });
});
