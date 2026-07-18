import { createServerFn } from "@tanstack/react-start";

export const getImpactStats = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const [dons, gifts, follow, journey] = await Promise.all([
    supabaseAdmin.from("donations").select("amount, currency, created_at, status"),
    supabaseAdmin.from("gift_requests").select("id, created_at"),
    supabaseAdmin.from("follow_up_subscribers").select("id, created_at"),
    supabaseAdmin.from("journey_progress").select("user_id"),
  ]);

  const donations = (dons.data ?? []).filter((d: any) => d.status !== "failed");
  const totalUSD = donations.reduce((s: number, d: any) => s + (Number(d.amount) || 0), 0);
  const supportersCount = donations.length;
  const giftsCount = gifts.data?.length ?? 0;
  const followCount = follow.data?.length ?? 0;
  const seekers = new Set((journey.data ?? []).map((r: any) => r.user_id)).size;

  // Last 30 days
  const cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const last30 = donations.filter((d: any) => new Date(d.created_at).getTime() > cutoff);
  const last30Total = last30.reduce((s: number, d: any) => s + (Number(d.amount) || 0), 0);

  return {
    totalUSD: Math.round(totalUSD),
    supportersCount,
    giftsCount,
    followCount,
    seekers,
    last30Total: Math.round(last30Total),
    last30Count: last30.length,
    updatedAt: new Date().toISOString(),
  };
});
