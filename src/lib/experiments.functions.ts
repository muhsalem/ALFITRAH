import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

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
  created_at: string;
  updated_at: string;
};

export type ActiveExperiment = {
  key: string;
  variants: string[];
  weights: number[];
  start_at: string | null;
  end_at: string | null;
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
  })
  .refine(
    (v) => v.weights.length === 0 || v.weights.length === v.variants.length,
    { message: "عدد النسب يجب أن يطابق عدد المتغيّرات", path: ["weights"] },
  )
  .refine(
    (v) => v.weights.length === 0 || v.weights.reduce((a, b) => a + b, 0) > 0,
    { message: "مجموع النسب يجب أن يكون أكبر من صفر", path: ["weights"] },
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
      .select("key,variants,weights,active,start_at,end_at")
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
