import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

// Aggregate-only KPIs for the internal dashboard. No PII returned.
// Requires an authenticated caller; further gating is done on the client
// route (admin-only URL). Uses supabaseAdmin because most public tables
// are deny-all RLS for privacy.
export const getKpiSummary = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const tables = [
      "contact_messages",
      "gift_requests",
      "gift_invites",
      "donations",
      "buddy_requests",
      "follow_up_subscribers",
      "journey_progress",
      "ab_events",
      "ab_experiments",
    ] as const;

    const results = await Promise.all(
      tables.map(async (t) => {
        const { count, error } = await supabaseAdmin
          .from(t)
          .select("*", { count: "exact", head: true });
        return { table: t, count: error ? null : count ?? 0, error: error?.message ?? null };
      }),
    );

    // Journey — distinct users
    const { data: journeyUsers } = await supabaseAdmin
      .from("journey_progress")
      .select("user_id");
    const distinctUsers = new Set((journeyUsers ?? []).map((r) => r.user_id)).size;

    // Donations sum
    const { data: donationRows } = await supabaseAdmin
      .from("donations")
      .select("amount, currency, status");
    const totalConfirmed = (donationRows ?? [])
      .filter((d) => d.status === "confirmed" || d.status === "paid")
      .reduce((sum, d) => sum + (Number(d.amount) || 0), 0);

    return {
      counts: Object.fromEntries(results.map((r) => [r.table, r.count])) as Record<string, number | null>,
      distinctJourneyUsers: distinctUsers,
      totalDonationsConfirmed: totalConfirmed,
      generatedAt: new Date().toISOString(),
    };
  });
