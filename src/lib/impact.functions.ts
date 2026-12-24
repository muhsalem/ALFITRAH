import { createServerFn } from "@tanstack/react-start";
import { isMissingTable, receivedTotals } from "./impact-totals";

export const getImpactStats = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const db = supabaseAdmin as any;

  const [dons, pays, gifts, follow, journey] = await Promise.all([
    db.from("donations").select("receipt_number, amount, currency, status").limit(10000),
    db.from("donation_payments").select("receipt_number, amount, currency, status").limit(10000),
    db.from("gift_requests").select("id", { count: "exact", head: true }),
    db.from("follow_up_subscribers").select("id", { count: "exact", head: true }),
    db.from("journey_progress").select("user_id").limit(10000),
  ]);

  // A failed query must not be published as a zero. The payments table is not in the
  // project's migrations yet; without it, the donation's own status decides.
  const paysFailed = pays.error && !isMissingTable(pays.error) ? pays : null;
  const failed = [dons, gifts, follow, journey].find((r) => r.error) ?? paysFailed;
  if (failed) {
    console.error("[impact] stats query failed", failed.error);
    throw new Error("Impact figures are unavailable");
  }

  return {
    ...receivedTotals(dons.data ?? [], pays.data ?? []),
    giftRequests: (gifts.count ?? 0) as number,
    followUpSubscribers: (follow.count ?? 0) as number,
    journeyUsers: new Set((journey.data ?? []).map((r: any) => r.user_id)).size,
    updatedAt: new Date().toISOString(),
  };
});
