import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const EXPERIMENT = "first_impression_v1";
const ALLOWED_VARIANTS = ["A", "B"] as const;
const ALLOWED_EVENTS = [
  "assigned",
  "impression",
  "quote_click",
  "fatiha_play",
  "fatiha_complete",
  "cta_journey_click",
  "cta_reflect_click",
  "journey_start",
  "journey_step_toggle",
] as const;

const logSchema = z.object({
  visitorId: z.string().trim().min(6).max(64),
  experiment: z.string().trim().max(64).default(EXPERIMENT),
  variant: z.enum(ALLOWED_VARIANTS),
  event: z.enum(ALLOWED_EVENTS),
  meta: z.record(z.string(), z.any()).optional(),
});

export const logAbEvent = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => logSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { error } = await supabaseAdmin.from("ab_events").insert({
      visitor_id: data.visitorId,
      experiment: data.experiment,
      variant: data.variant,
      event: data.event,
      meta: data.meta ?? null,
    });
    if (error) {
      console.error("[ab] insert failed", error);
      // Never break UX for tracking failures
      return { ok: false };
    }
    return { ok: true };
  });

const statsSchema = z.object({
  experiment: z.string().trim().max(64).default(EXPERIMENT),
});

export type AbTimelinePoint = {
  bucket: string; // ISO hour bucket, e.g. "2026-07-15T14:00:00.000Z"
  counts: Record<string, number>; // event -> count (across variants)
};

export type AbStats = {
  experiment: string;
  totals: Record<string, Record<string, number>>; // variant -> event -> count
  visitors: Record<string, number>; // variant -> unique visitors
  conversion: Record<
    string,
    { impressions: number; journeyStarts: number; rate: number }
  >;
  timeline: AbTimelinePoint[]; // hourly buckets, ascending
};

export const getAbStats = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => statsSchema.parse(data))
  .handler(async ({ data }): Promise<AbStats> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data: rows, error } = await supabaseAdmin
      .from("ab_events")
      .select("variant,event,visitor_id,created_at")
      .eq("experiment", data.experiment)
      .limit(50000);
    if (error) {
      console.error("[ab] stats read failed", error);
      throw new Error("Failed to load stats");
    }
    const totals: Record<string, Record<string, number>> = {};
    const uniq: Record<string, Set<string>> = {};
    const buckets = new Map<string, Record<string, number>>();
    const TRACKED_EVENTS = new Set([
      "assigned",
      "impression",
      "journey_start",
    ]);
    for (const r of rows ?? []) {
      const v = String(r.variant);
      const e = String(r.event);
      totals[v] = totals[v] || {};
      totals[v][e] = (totals[v][e] || 0) + 1;
      uniq[v] = uniq[v] || new Set();
      uniq[v].add(String(r.visitor_id));
      if (TRACKED_EVENTS.has(e) && r.created_at) {
        const d = new Date(r.created_at as string);
        d.setUTCMinutes(0, 0, 0);
        const key = d.toISOString();
        let b = buckets.get(key);
        if (!b) {
          b = {};
          buckets.set(key, b);
        }
        b[e] = (b[e] || 0) + 1;
      }
    }
    const conversion: AbStats["conversion"] = {};
    for (const v of Object.keys(totals)) {
      const impressions = totals[v]?.impression ?? 0;
      const journeyStarts = totals[v]?.journey_start ?? 0;
      conversion[v] = {
        impressions,
        journeyStarts,
        rate: impressions > 0 ? journeyStarts / impressions : 0,
      };
    }
    const visitors: Record<string, number> = {};
    for (const v of Object.keys(uniq)) visitors[v] = uniq[v].size;
    const timeline: AbTimelinePoint[] = Array.from(buckets.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([bucket, counts]) => ({ bucket, counts }));
    return {
      experiment: data.experiment,
      totals,
      visitors,
      conversion,
      timeline,
    };
  });

