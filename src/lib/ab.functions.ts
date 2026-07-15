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
  primaryEvent: z.string().trim().min(1).max(64).optional(),
});

export type AbTimelinePoint = {
  bucket: string; // ISO hour bucket
  counts: Record<string, number>; // event -> count (across variants)
};

export type AbConversion = {
  impressions: number;
  conversions: number;
  rate: number;
  /** back-compat alias for existing UI */
  journeyStarts: number;
};

export type AbStats = {
  experiment: string;
  primaryEvent: string;
  totals: Record<string, Record<string, number>>;
  visitors: Record<string, number>;
  conversion: Record<string, AbConversion>;
  timeline: AbTimelinePoint[];
};

export const getAbStats = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => statsSchema.parse(data))
  .handler(async ({ data }): Promise<AbStats> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    // Resolve primary event: explicit param > experiment config > default
    let primaryEvent = data.primaryEvent ?? "";
    if (!primaryEvent) {
      const { data: exp } = await supabaseAdmin
        .from("ab_experiments")
        .select("primary_event")
        .eq("key", data.experiment)
        .maybeSingle();
      primaryEvent =
        (exp as { primary_event?: string | null } | null)?.primary_event ||
        "journey_start";
    }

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
    const trackedEvents = new Set(["assigned", "impression", primaryEvent]);
    for (const r of rows ?? []) {
      const v = String(r.variant);
      const e = String(r.event);
      totals[v] = totals[v] || {};
      totals[v][e] = (totals[v][e] || 0) + 1;
      uniq[v] = uniq[v] || new Set();
      uniq[v].add(String(r.visitor_id));
      if (trackedEvents.has(e) && r.created_at) {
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
      const conversions = totals[v]?.[primaryEvent] ?? 0;
      conversion[v] = {
        impressions,
        conversions,
        journeyStarts: conversions,
        rate: impressions > 0 ? conversions / impressions : 0,
      };
    }
    const visitors: Record<string, number> = {};
    for (const v of Object.keys(uniq)) visitors[v] = uniq[v].size;
    const timeline: AbTimelinePoint[] = Array.from(buckets.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([bucket, counts]) => ({ bucket, counts }));
    return {
      experiment: data.experiment,
      primaryEvent,
      totals,
      visitors,
      conversion,
      timeline,
    };
  });


