import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type StoredFilenameTemplate = {
  name: string;
  template: string;
  createdAt: string;
  updatedAt: string;
};

export type FilenameTemplateHistoryEntry = {
  id: string;
  name: string;
  template: string;
  createdAt: string;
};

const TEMPLATE_LIMIT = 20;
const HISTORY_LIMIT_PER_NAME = 20;


const templateSchema = z.object({
  name: z.string().trim().min(1).max(64),
  template: z.string().trim().min(1).max(200),
});

export const listFilenameTemplates = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<StoredFilenameTemplate[]> => {
    const { data, error } = await context.supabase
      .from("admin_filename_templates")
      .select("name, template, created_at, updated_at")
      .eq("user_id", context.userId)
      .order("created_at", { ascending: false })
      .limit(TEMPLATE_LIMIT);
    if (error) throw new Error(error.message);
    return (data ?? []).map((r) => ({
      name: r.name,
      template: r.template,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  });

export const upsertFilenameTemplate = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => templateSchema.parse(input))
  .handler(async ({ data, context }): Promise<StoredFilenameTemplate> => {
    // Enforce per-user cap: delete oldest if at limit and name is new.
    const { data: existing } = await context.supabase
      .from("admin_filename_templates")
      .select("name, created_at")
      .eq("user_id", context.userId)
      .order("created_at", { ascending: true });
    const rows = existing ?? [];
    const hasThisName = rows.some((r) => r.name === data.name);
    if (!hasThisName && rows.length >= TEMPLATE_LIMIT) {
      const toDelete = rows.slice(0, rows.length - TEMPLATE_LIMIT + 1);
      await context.supabase
        .from("admin_filename_templates")
        .delete()
        .eq("user_id", context.userId)
        .in(
          "name",
          toDelete.map((r) => r.name),
        );
    }

    const { data: row, error } = await context.supabase
      .from("admin_filename_templates")
      .upsert(
        {
          user_id: context.userId,
          name: data.name,
          template: data.template,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,name" },
      )
      .select("name, template, created_at, updated_at")
      .single();
    if (error || !row) throw new Error(error?.message ?? "Failed to save template");
    return {
      name: row.name,
      template: row.template,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  });

export const deleteFilenameTemplate = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ name: z.string().trim().min(1).max(64) }).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("admin_filename_templates")
      .delete()
      .eq("user_id", context.userId)
      .eq("name", data.name);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

export const clearFilenameTemplates = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { error } = await context.supabase
      .from("admin_filename_templates")
      .delete()
      .eq("user_id", context.userId);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

/**
 * Bulk import — used once on first sync to migrate any locally-stored
 * templates into the account. Safe to call repeatedly (idempotent via upsert).
 */
export const importFilenameTemplates = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z
      .object({
        items: z.array(templateSchema).max(TEMPLATE_LIMIT),
      })
      .parse(input),
  )
  .handler(async ({ data, context }): Promise<StoredFilenameTemplate[]> => {
    if (data.items.length === 0) return [];
    const rows = data.items.map((t) => ({
      user_id: context.userId,
      name: t.name,
      template: t.template,
      updated_at: new Date().toISOString(),
    }));
    const { data: inserted, error } = await context.supabase
      .from("admin_filename_templates")
      .upsert(rows, { onConflict: "user_id,name" })
      .select("name, template, created_at, updated_at");
    if (error) throw new Error(error.message);
    return (inserted ?? []).map((r) => ({
      name: r.name,
      template: r.template,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  });
