import { createServerFn } from "@tanstack/react-start";

const GOALS = [
  { key: "waqf_endowment", labelAr: "أصل الوقف الرقميّ", targetUSD: 250000 },
  { key: "gift_boxes", labelAr: "صناديق هدية المسلم الجديد", targetUSD: 60000 },
  { key: "translations", labelAr: "الترجمات واللغات الجديدة", targetUSD: 45000 },
  { key: "infrastructure", labelAr: "البنية التقنيّة والاستضافة", targetUSD: 30000 },
] as const;

const ALLOCATION_SHARE: Record<string, number> = {
  waqf_endowment: 0.4,
  gift_boxes: 0.3,
  translations: 0.2,
  infrastructure: 0.1,
};

export const getImpactStats = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const [dons, gifts, follow, journey] = await Promise.all([
    supabaseAdmin.from("donations").select("amount, currency, created_at, status, donation_type, purpose"),
    supabaseAdmin.from("gift_requests").select("id, created_at"),
    supabaseAdmin.from("follow_up_subscribers").select("id, created_at"),
    supabaseAdmin.from("journey_progress").select("user_id"),
  ]);

  const donations = (dons.data ?? []).filter((d: any) => d.status !== "failed");
  const amountOf = (d: any) => Number(d.amount) || 0;
  const totalUSD = donations.reduce((s: number, d: any) => s + amountOf(d), 0);
  const supportersCount = donations.length;
  const giftsCount = gifts.data?.length ?? 0;
  const followCount = follow.data?.length ?? 0;
  const seekers = new Set((journey.data ?? []).map((r: any) => r.user_id)).size;

  const DAY = 24 * 60 * 60 * 1000;
  const now = Date.now();
  const inWindow = (d: any, from: number, to: number) => {
    const t = new Date(d.created_at).getTime();
    return t > from && t <= to;
  };

  const last30 = donations.filter((d: any) => inWindow(d, now - 30 * DAY, now));
  const prev30 = donations.filter((d: any) => inWindow(d, now - 60 * DAY, now - 30 * DAY));
  const last30Total = last30.reduce((s: number, d: any) => s + amountOf(d), 0);
  const prev30Total = prev30.reduce((s: number, d: any) => s + amountOf(d), 0);

  const pctChange = (curr: number, prev: number) =>
    prev > 0 ? Math.round(((curr - prev) / prev) * 100) : curr > 0 ? 100 : 0;

  // Top spending lines, derived from the published allocation policy
  const spending = GOALS.map((g) => ({
    key: g.key,
    labelAr: g.labelAr,
    sharePct: Math.round(ALLOCATION_SHARE[g.key] * 100),
    spentUSD: Math.round(totalUSD * ALLOCATION_SHARE[g.key]),
    last30USD: Math.round(last30Total * ALLOCATION_SHARE[g.key]),
  })).sort((a, b) => b.spentUSD - a.spentUSD);

  // Current goals vs. the state at the last update (30 days ago)
  const totalAtLastUpdate = totalUSD - last30Total;
  const goals = GOALS.map((g) => {
    const current = Math.round(totalUSD * ALLOCATION_SHARE[g.key]);
    const atLastUpdate = Math.round(totalAtLastUpdate * ALLOCATION_SHARE[g.key]);
    return {
      key: g.key,
      labelAr: g.labelAr,
      targetUSD: g.targetUSD,
      currentUSD: current,
      atLastUpdateUSD: atLastUpdate,
      deltaUSD: current - atLastUpdate,
      currentPct: Math.min(100, Math.round((current / g.targetUSD) * 100)),
      lastUpdatePct: Math.min(100, Math.round((atLastUpdate / g.targetUSD) * 100)),
    };
  });

  const lastDonationAt = donations
    .map((d: any) => new Date(d.created_at).getTime())
    .sort((a: number, b: number) => b - a)[0];

  return {
    totalUSD: Math.round(totalUSD),
    supportersCount,
    giftsCount,
    followCount,
    seekers,
    last30Total: Math.round(last30Total),
    last30Count: last30.length,
    prev30Total: Math.round(prev30Total),
    prev30Count: prev30.length,
    amountChangePct: pctChange(last30Total, prev30Total),
    supportersChangePct: pctChange(last30.length, prev30.length),
    spending,
    goals,
    // Day precision only: the public page must not reveal the moment a donor gave.
    lastDonationAt: lastDonationAt ? `${new Date(lastDonationAt).toISOString().slice(0, 10)}T00:00:00.000Z` : null,
    updatedAt: new Date().toISOString(),
  };
});
