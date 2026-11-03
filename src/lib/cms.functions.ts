import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { decodeTrust } from "./page-translations";
import { hasCompletedReview, isReviewableGuidance } from "./guidance-review";

// Headless CMS for human translators: articles, questions and glossary terms
// in any locale. Content is edited here and read at runtime, so translating
// or fixing content never requires a rebuild.

export const CMS_KINDS = ["article", "question", "glossary"] as const;
export type CmsKind = (typeof CMS_KINDS)[number];

export type CmsEntry = {
  id: string;
  kind: CmsKind;
  locale: string;
  slug: string;
  title: string;
  summary: string | null;
  body: string;
  status: "draft" | "published";
  sort_order: number;
  updated_at: string;
};

const entrySchema = z.object({
  id: z.string().uuid().optional(),
  kind: z.enum(CMS_KINDS),
  locale: z.string().min(2).max(8),
  slug: z
    .string()
    .min(1)
    .max(80)
    .regex(/^[a-z0-9-]+$/, "slug: lowercase letters, digits and dashes only"),
  title: z.string().min(1).max(300),
  summary: z.string().max(1000).optional().nullable(),
  body: z.string().max(50000).default(""),
  status: z.enum(["draft", "published"]).default("draft"),
  sort_order: z.number().int().min(0).max(9999).default(0),
});

/** Throws unless the caller holds the admin or translator role. */
async function assertEditor(supabase: unknown, userId: string) {
  const client = supabase as {
    rpc: (fn: string, args: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }>;
  };
  const [admin, translator] = await Promise.all([
    client.rpc("has_role", { _user_id: userId, _role: "admin" }),
    client.rpc("has_role", { _user_id: userId, _role: "translator" }),
  ]);
  if (admin.data !== true && translator.data !== true) {
    throw new Error("Forbidden: editor role required");
  }
}

/** All entries (including drafts) for the editing workbench. */
export const listCmsEntries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) =>
    z
      .object({ kind: z.enum(CMS_KINDS).optional(), locale: z.string().max(8).optional() })
      .parse(data ?? {}),
  )
  .handler(async ({ data, context }) => {
    await assertEditor(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let q = (supabaseAdmin as any)
      .from("cms_entries")
      .select("id,kind,locale,slug,title,summary,body,status,sort_order,updated_at")
      .order("kind")
      .order("locale")
      .order("sort_order");
    if (data.kind) q = q.eq("kind", data.kind);
    if (data.locale) q = q.eq("locale", data.locale);
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);
    return (rows ?? []) as CmsEntry[];
  });

/** Create or update one entry (unique per kind + locale + slug). */
export const saveCmsEntry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => entrySchema.parse(data))
  .handler(async ({ data, context }) => {
    await assertEditor(context.supabase, context.userId);
    if (data.kind === "article" && isReviewableGuidance(data.slug)) {
      const decoded = decodeTrust(data.body);
      const claimsReview = decoded.trust?.reviewer || decoded.trust?.reviewedAt || decoded.trust?.review?.humanConfirmed || decoded.trust?.review?.scholarlyConfirmed;
      if (claimsReview && !hasCompletedReview(decoded.trust, data.title, data.summary ?? null, decoded.text)) {
        throw new Error("يلزم توثيق مراجعة بشرية وشرعية فعلية لهذا النص، بأسماء المراجعين والمؤهل وتاريخ صحيح.");
      }
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const payload = { ...data, updated_by: context.userId };
    const { data: row, error } = await (supabaseAdmin as any)
      .from("cms_entries")
      .upsert(payload, { onConflict: "kind,locale,slug" })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return row as CmsEntry;
  });

export const deleteCmsEntry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ id: z.string().uuid() }).parse(data))
  .handler(async ({ data, context }) => {
    await assertEditor(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await (supabaseAdmin as any).from("cms_entries").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/** Public read of published content — used by pages to render live copy. */
export const getPublishedCms = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) =>
    z.object({ kind: z.enum(CMS_KINDS), locale: z.string().max(8) }).parse(data),
  )
  .handler(async ({ data }) => {
    const { createClient } = await import("@supabase/supabase-js");
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) return [] as CmsEntry[];
    const client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } },
    });
    const query = (client as any)
      .from("cms_entries")
      .select("id,kind,locale,slug,title,summary,body,status,sort_order,updated_at")
      .eq("kind", data.kind)
      .eq("locale", data.locale)
      .eq("status", "published")
      .order("sort_order")
      .abortSignal(AbortSignal.timeout(4000));
    let rows: unknown[] | null = null;
    try {
      const res = await query;
      if (res.error) return [] as CmsEntry[];
      rows = res.data;
    } catch {
      return [] as CmsEntry[];
    }
    return (rows ?? []) as CmsEntry[];
  });
