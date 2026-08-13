import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

export const ALLOWED_PRIMARY_EVENTS = [
  "journey_start",
  "cta_journey_click",
  "cta_reflect_click",
  "fatiha_play",
  "fatiha_complete",
  "quote_click",
  "impression",
] as const;

export type Experiment = {
  id: string;
  key: string;
  name: string;
  description: string | null;
  variants: string[];
  weights: number[];
  active: boolean;
  start_at: string | null;
  end_at: string | null;
  primary_event: string | null;
  created_at: string;
  updated_at: string;
};

export type ActiveExperiment = {
  key: string;
  variants: string[];
  weights: number[];
  start_at: string | null;
  end_at: string | null;
  primary_event: string | null;
};

const keyRe = /^[a-z0-9_]{3,64}$/;
const variantRe = /^[A-Za-z0-9_-]{1,16}$/;

const upsertSchema = z
  .object({
    id: z.string().uuid().optional(),
    key: z.string().trim().regex(keyRe, "المفتاح: أحرف صغيرة/أرقام/شرطة سفلية"),
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().max(500).optional().nullable(),
    variants: z
      .array(z.string().trim().regex(variantRe))
      .min(2, "متغيّرين على الأقل")
      .max(8),
    weights: z
      .array(z.number().int().min(0).max(1000))
      .max(8)
      .optional()
      .default([]),
    active: z.boolean(),
    start_at: z.string().datetime().optional().nullable(),
    end_at: z.string().datetime().optional().nullable(),
    primary_event: z.string().trim().min(1).max(64).optional().nullable(),
  })
  .refine(
    (v) => v.weights.length === 0 || v.weights.length === v.variants.length,
    { message: "عدد النسب يجب أن يطابق عدد المتغيّرات", path: ["weights"] },
  )
  .refine(
    (v) => v.weights.length === 0 || v.weights.reduce((a, b) => a + b, 0) > 0,
    { message: "مجموع النسب يجب أن يكون أكبر من صفر", path: ["weights"] },
  )
  // Ethics guard (see /ai-policy): experimentation is allowed for clarity and
  // comprehension only. Optimizing the rate of a religious decision is
  // psychological pressure and is refused at the system level.
  .refine(
    (v) =>
      !/shahada|shahadah|convert|conversion|islam_now|اسلم|أسلم|شهادة/i.test(
        v.primary_event ?? "",
      ),
    {
      message:
        "ممنوع أخلاقيًّا: لا يجوز جعل الشهادة/الاعتناق حدثًا أساسيًّا لتجربة A/B. التجريب مسموح لقياس الوضوح والفهم فقط.",
      path: ["primary_event"],
    },
  );


/** Public: keys + variants of currently-active, in-window experiments. */
export const getActiveExperiments = createServerFn({ method: "GET" }).handler(
  async (): Promise<ActiveExperiment[]> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const nowIso = new Date().toISOString();
    const { data, error } = await supabaseAdmin
      .from("ab_experiments")
      .select("key,variants,weights,active,start_at,end_at,primary_event")
      .eq("active", true);
    if (error) {
      console.error("[experiments] active read failed", error);
      return [];
    }
    return (data ?? [])
      .filter((r) => {
        if (r.start_at && r.start_at > nowIso) return false;
        if (r.end_at && r.end_at < nowIso) return false;
        return true;
      })
      .map((r) => ({
        key: r.key as string,
        variants: (r.variants as string[]) ?? ["A", "B"],
        weights: ((r as { weights?: number[] }).weights ?? []) as number[],
        start_at: (r.start_at as string | null) ?? null,
        end_at: (r.end_at as string | null) ?? null,
        primary_event: ((r as { primary_event?: string | null }).primary_event ?? null),
      }));
  },
);

export const listExperiments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async (): Promise<Experiment[]> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { data, error } = await supabaseAdmin
      .from("ab_experiments")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as Experiment[];
  });

export const upsertExperiment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => upsertSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const payload = {
      key: data.key,
      name: data.name,
      description: data.description ?? null,
      variants: data.variants,
      weights: data.weights ?? [],
      active: data.active,
      start_at: data.start_at ?? null,
      end_at: data.end_at ?? null,
      primary_event: data.primary_event ?? null,
    };
    if (data.id) {
      const { error } = await supabaseAdmin
        .from("ab_experiments")
        .update(payload)
        .eq("id", data.id);
      if (error) throw new Error(error.message);
      return { ok: true, id: data.id };
    }
    const { data: row, error } = await supabaseAdmin
      .from("ab_experiments")
      .upsert(payload, { onConflict: "key" })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return { ok: true, id: row!.id as string };
  });

export const toggleExperiment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z.object({ id: z.string().uuid(), active: z.boolean() }).parse(data),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { error } = await supabaseAdmin
      .from("ab_experiments")
      .update({ active: data.active })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const deleteExperiment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z.object({ id: z.string().uuid() }).parse(data),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { error } = await supabaseAdmin
      .from("ab_experiments")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export type AssignmentRow = {
  visitor_id: string;
  variant: string;
  assigned_at: string;
  event_count: number;
  last_seen: string;
  events: Record<string, number>;
};

export const listAssignments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z
      .object({
        experiment: z.string().trim().min(1).max(64),
        limit: z.number().int().min(1).max(1000).optional().default(200),
        search: z.string().trim().max(64).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<AssignmentRow[]> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    let q = supabaseAdmin
      .from("ab_events")
      .select("visitor_id,variant,event,created_at")
      .eq("experiment", data.experiment)
      .order("created_at", { ascending: false })
      .limit(20000);
    if (data.search) q = q.ilike("visitor_id", `%${data.search}%`);
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);

    const byVisitor = new Map<
      string,
      {
        variant: string;
        assigned_at: string;
        last_seen: string;
        events: Record<string, number>;
        count: number;
      }
    >();
    // rows are newest-first; walk in reverse so assigned_at is the earliest assign
    for (let i = (rows ?? []).length - 1; i >= 0; i--) {
      const r = rows![i];
      const vid = String(r.visitor_id);
      const created = String(r.created_at);
      const ev = String(r.event);
      let cur = byVisitor.get(vid);
      if (!cur) {
        cur = {
          variant: String(r.variant),
          assigned_at: created,
          last_seen: created,
          events: {},
          count: 0,
        };
        byVisitor.set(vid, cur);
      }
      if (ev === "assigned" && created < cur.assigned_at) {
        cur.assigned_at = created;
        cur.variant = String(r.variant);
      }
      if (created > cur.last_seen) cur.last_seen = created;
      cur.events[ev] = (cur.events[ev] || 0) + 1;
      cur.count += 1;
    }

    return Array.from(byVisitor.entries())
      .map(([visitor_id, v]) => ({
        visitor_id,
        variant: v.variant,
        assigned_at: v.assigned_at,
        last_seen: v.last_seen,
        event_count: v.count,
        events: v.events,
      }))
      .sort((a, b) => b.last_seen.localeCompare(a.last_seen))
      .slice(0, data.limit);
  });

export type EventRow = {
  id: string;
  visitor_id: string;
  experiment: string;
  variant: string;
  event: string;
  meta: string | null;
  created_at: string;
};

export const listEvents = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z
      .object({
        experiment: z.string().trim().min(1).max(64),
        variant: z.string().trim().max(16).optional(),
        from: z.string().datetime().optional(),
        to: z.string().datetime().optional(),
        limit: z.number().int().min(1).max(50000).optional().default(10000),
        metaFilters: z
          .record(z.string().max(32), z.array(z.string().max(64)).max(50))
          .optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<EventRow[]> => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    let q = supabaseAdmin
      .from("ab_events")
      .select("id,visitor_id,experiment,variant,event,meta,created_at")
      .eq("experiment", data.experiment)
      .order("created_at", { ascending: false })
      .limit(data.limit);
    if (data.variant) q = q.eq("variant", data.variant);
    if (data.from) q = q.gte("created_at", data.from);
    if (data.to) q = q.lte("created_at", data.to);
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);
    const filters = data.metaFilters;
    const entries = filters
      ? Object.entries(filters).filter(([, v]) => v && v.length > 0)
      : [];
    const matches = (meta: unknown): boolean => {
      if (entries.length === 0) return true;
      const m = (meta && typeof meta === "object" ? meta : {}) as Record<string, unknown>;
      for (const [k, vals] of entries) {
        const raw = m[k];
        const v = raw == null ? "" : String(raw);
        if (!vals.includes(v)) return false;
      }
      return true;
    };
    return (rows ?? [])
      .filter((r) => matches(r.meta))
      .map((r) => ({
        id: String(r.id),
        visitor_id: String(r.visitor_id),
        experiment: String(r.experiment),
        variant: String(r.variant),
        event: String(r.event),
        meta: r.meta == null ? null : JSON.stringify(r.meta),
        created_at: String(r.created_at),
      }));
  });
