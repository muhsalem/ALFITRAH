import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAdmin } from "@/integrations/supabase/admin-middleware";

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
  // Bounded: this endpoint is public, so cap the payload stored per event.
  meta: z
    .record(z.string().max(32), z.any())
    .refine((m) => Object.keys(m).length <= 20 && JSON.stringify(m).length <= 2000, "meta too large")
    .optional(),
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

const metaFiltersSchema = z
  .record(z.string().max(32), z.array(z.string().max(64)).max(50))
  .optional();

const statsSchema = z.object({
  experiment: z.string().trim().max(64).default(EXPERIMENT),
  primaryEvent: z.string().trim().min(1).max(64).optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  metaFilters: metaFiltersSchema,
});

/** Match a row's meta against selected values per key (AND across keys, OR within). */
function matchMeta(
  meta: unknown,
  filters?: Record<string, string[]>,
): boolean {
  if (!filters) return true;
  const entries = Object.entries(filters).filter(([, v]) => v && v.length > 0);
  if (entries.length === 0) return true;
  const m = (meta && typeof meta === "object" ? meta : {}) as Record<string, unknown>;
  for (const [k, vals] of entries) {
    const raw = m[k];
    const v = raw == null ? "" : String(raw);
    if (!vals.includes(v)) return false;
  }
  return true;
}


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
  .middleware([requireAdmin])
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

    let totals: Record<string, Record<string, number>> = {};
    let visitors: Record<string, number> = {};
    let timeline: AbTimelinePoint[] = [];

    // Try calling the optimized database RPC first
    let rpcError = null;
    try {
      const { data: rpcData, error } = await (supabaseAdmin.rpc as any)("get_ab_stats_v2", {
        p_experiment: data.experiment,
        p_primary_event: primaryEvent,
        p_from: data.from || null,
        p_to: data.to || null,
        p_meta_filters: data.metaFilters || null,
      });

      if (error) {
        rpcError = error;
      } else if (rpcData && typeof rpcData === "object") {
        const res = rpcData as {
          totals?: Record<string, Record<string, number>>;
          visitors?: Record<string, number>;
          timeline?: AbTimelinePoint[];
        };
        totals = res.totals || {};
        visitors = res.visitors || {};
        timeline = res.timeline || [];
      } else {
        rpcError = new Error("Invalid RPC response format");
      }
    } catch (e) {
      rpcError = e;
    }

    // Fallback to JS aggregation with DB-side filtering if RPC fails
    if (rpcError) {
      console.warn("[ab] RPC failed, falling back to optimized JS-side stats query", rpcError);
      let q = supabaseAdmin
        .from("ab_events")
        .select("variant,event,visitor_id,created_at,meta")
        .eq("experiment", data.experiment)
        .limit(100000); // larger limit for safety on fallback

      if (data.from) q = q.gte("created_at", data.from);
      if (data.to) q = q.lte("created_at", data.to);

      // Push metaFilters down to the database using Supabase path filtering
      if (data.metaFilters) {
        for (const [key, values] of Object.entries(data.metaFilters)) {
          if (values && values.length > 0) {
            q = q.in(`meta->>${key}`, values);
          }
        }
      }

      const { data: rows, error } = await q;
      if (error) {
        console.error("[ab] fallback stats read failed", error);
        throw new Error("Failed to load stats");
      }

      const uniq: Record<string, Set<string>> = {};
      const buckets = new Map<string, Record<string, number>>();
      const trackedEvents = new Set(["assigned", "impression", primaryEvent]);

      for (const r of rows ?? []) {
        if (!matchMeta((r as { meta?: unknown }).meta, data.metaFilters)) continue;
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

      for (const v of Object.keys(uniq)) {
        visitors[v] = uniq[v].size;
      }

      timeline = Array.from(buckets.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([bucket, counts]) => ({ bucket, counts }));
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

    return {
      experiment: data.experiment,
      primaryEvent,
      totals,
      visitors,
      conversion,
      timeline,
    };
  });

const seriesSchema = z.object({
  experiment: z.string().trim().max(64).default(EXPERIMENT),
  primaryEvent: z.string().trim().min(1).max(64).optional(),
  granularity: z.enum(["day", "week"]).default("day"),
  days: z.number().int().min(1).max(180).optional().default(30),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  metaFilters: metaFiltersSchema,
});

export type ConversionSeriesPoint = {
  bucket: string; // YYYY-MM-DD (day) or YYYY-Www ISO week key
  perVariant: Record<
    string,
    { impressions: number; conversions: number; rate: number }
  >;
};

export type ConversionSeries = {
  experiment: string;
  primaryEvent: string;
  granularity: "day" | "week";
  variants: string[];
  points: ConversionSeriesPoint[];
};

function isoWeekKey(d: Date): string {
  // ISO week: Thursday of the current week determines the year
  const tmp = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = tmp.getUTCDay() || 7;
  tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((tmp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return `${tmp.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

export const getConversionSeries = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .inputValidator((data: unknown) => seriesSchema.parse(data))
  .handler(async ({ data }): Promise<ConversionSeries> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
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

    const since = data.from ?? new Date(Date.now() - data.days * 86400000).toISOString();
    let q = supabaseAdmin
      .from("ab_events")
      .select("variant,event,created_at,meta")
      .eq("experiment", data.experiment)
      .in("event", ["impression", primaryEvent])
      .gte("created_at", since)
      .limit(100000);
    if (data.to) q = q.lte("created_at", data.to);

    // Push metaFilters down to database using Supabase path filtering
    if (data.metaFilters) {
      for (const [key, values] of Object.entries(data.metaFilters)) {
        if (values && values.length > 0) {
          q = q.in(`meta->>${key}`, values);
        }
      }
    }

    const { data: rows, error } = await q;
    if (error) {
      console.error("[ab] series read failed", error);
      throw new Error("Failed to load series");
    }

    const bucketOf = (iso: string): string => {
      const d = new Date(iso);
      if (data.granularity === "week") return isoWeekKey(d);
      return d.toISOString().slice(0, 10);
    };

    const map = new Map<
      string,
      Map<string, { impressions: number; conversions: number }>
    >();
    const variantSet = new Set<string>();
    for (const r of rows ?? []) {
      if (!matchMeta((r as { meta?: unknown }).meta, data.metaFilters)) continue;
      const bucket = bucketOf(String(r.created_at));
      const variant = String(r.variant);
      variantSet.add(variant);
      let byVar = map.get(bucket);
      if (!byVar) {
        byVar = new Map();
        map.set(bucket, byVar);
      }
      let cell = byVar.get(variant);
      if (!cell) {
        cell = { impressions: 0, conversions: 0 };
        byVar.set(variant, cell);
      }
      if (r.event === "impression") cell.impressions += 1;
      else if (r.event === primaryEvent) cell.conversions += 1;
    }

    const variants = Array.from(variantSet).sort();
    const points: ConversionSeriesPoint[] = Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([bucket, byVar]) => {
        const perVariant: ConversionSeriesPoint["perVariant"] = {};
        for (const v of variants) {
          const c = byVar.get(v) ?? { impressions: 0, conversions: 0 };
          perVariant[v] = {
            impressions: c.impressions,
            conversions: c.conversions,
            rate: c.impressions > 0 ? c.conversions / c.impressions : 0,
          };
        }
        return { bucket, perVariant };
      });

    return {
      experiment: data.experiment,
      primaryEvent,
      granularity: data.granularity,
      variants,
      points,
    };
  });




/* -------- Meta facets (segment discovery) -------- */

const facetsSchema = z.object({
  experiment: z.string().trim().max(64),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
  keys: z.array(z.string().max(32)).max(10).optional().default([
    "device",
    "channel",
    "tz",
    "lang",
  ]),
  maxValuesPerKey: z.number().int().min(1).max(200).optional().default(50),
});

export type MetaFacetValue = { value: string; count: number };
export type MetaFacets = Record<string, MetaFacetValue[]>;

export const getMetaFacets = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .inputValidator((data: unknown) => facetsSchema.parse(data))
  .handler(async ({ data }): Promise<MetaFacets> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    let q = supabaseAdmin
      .from("ab_events")
      .select("meta")
      .eq("experiment", data.experiment)
      .not("meta", "is", null)
      .limit(50000);
    if (data.from) q = q.gte("created_at", data.from);
    if (data.to) q = q.lte("created_at", data.to);
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);

    const counts: Record<string, Map<string, number>> = {};
    for (const k of data.keys) counts[k] = new Map();

    for (const r of rows ?? []) {
      const m = (r as { meta?: unknown }).meta;
      if (!m || typeof m !== "object") continue;
      const obj = m as Record<string, unknown>;
      for (const k of data.keys) {
        const raw = obj[k];
        if (raw == null || raw === "") continue;
        const v = String(raw).slice(0, 64);
        counts[k].set(v, (counts[k].get(v) ?? 0) + 1);
      }
    }

    const out: MetaFacets = {};
    for (const k of data.keys) {
      out[k] = Array.from(counts[k].entries())
        .map(([value, count]) => ({ value, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, data.maxValuesPerKey);
    }
    return out;
  });
