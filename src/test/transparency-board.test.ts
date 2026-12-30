import { describe, expect, it, vi } from "vitest";

const RECEIPT = "AL-FITRAH-ABCDEF0123456789";

const db = vi.hoisted(() => ({
  donations: [
    {
      receipt_number: "AL-FITRAH-ABCDEF0123456789",
      amount: 100,
      currency: "USD",
      donation_type: "waqf",
      status: "paid",
      created_at: "2026-01-05T00:00:00Z",
      plan_cadence: "one_time",
      plan_installments: 1,
      plan_total_amount: 100,
    },
  ],
  payments: [
    {
      receipt_number: "AL-FITRAH-ABCDEF0123456789",
      amount: 100,
      currency: "USD",
      status: "succeeded",
      occurred_at: "2026-01-06T00:00:00Z",
    },
  ],
  events: [{ created_at: "2026-01-06T00:00:00Z", processed: true, signature_valid: true }],
}));

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    const builder = {
      middleware: () => builder,
      inputValidator: (validator: (d: unknown) => unknown) => {
        (builder as any)._parse = validator;
        return builder;
      },
      handler: (fn: (input: { data: unknown }) => unknown) => (input?: { data: unknown }) =>
        fn({ data: (builder as any)._parse ? (builder as any)._parse(input?.data) : input?.data }),
    };
    return builder;
  },
}));

vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: (table: string) => {
      const data =
        table === "donations" ? db.donations : table === "donation_payments" ? db.payments : db.events;
      const query = {
        select: () => query,
        eq: () => query,
        order: () => query,
        limit: () => query,
        then: (resolve: (value: unknown) => unknown) =>
          Promise.resolve({ data, error: null }).then(resolve),
      };
      return query;
    },
  },
}));

import { getTransparencyBoard } from "@/lib/finance.functions";

describe("public transparency board", () => {
  it("publishes amounts and totals without any receipt number", async () => {
    const board = await getTransparencyBoard();

    expect(board).not.toBeNull();
    expect(board!.plans).toHaveLength(1);
    expect(board!.plans[0]).not.toHaveProperty("receiptMasked");
    expect(board!.plans[0]).not.toHaveProperty("receipt_number");
    expect(JSON.stringify(board)).not.toContain(RECEIPT);

    // the figures themselves stay intact
    expect(board!.totals.amounts[0]).toMatchObject({
      currency: "USD",
      pledged: 100,
      collected: 100,
      remaining: 0,
    });
    expect(board!.plans[0].amounts[0]).toMatchObject({ collected: 100 });
    expect(board!.byDestination[0]).toMatchObject({ key: "waqf", plansCount: 1 });
  });
});
