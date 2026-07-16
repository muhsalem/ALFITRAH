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

    // Fetch current template value (if any) so we can archive it as history
    // when the template changes.
    const { data: prev } = await context.supabase
      .from("admin_filename_templates")
      .select("template")
      .eq("user_id", context.userId)
      .eq("name", data.name)
      .maybeSingle();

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

    // Record previous value in history if it changed.
    if (prev?.template && prev.template !== data.template) {
      await context.supabase.from("admin_filename_template_history").insert({
        user_id: context.userId,
        name: data.name,
        template: prev.template,
      });
      // Trim per-name history beyond cap.
      const { data: hist } = await context.supabase
        .from("admin_filename_template_history")
        .select("id, created_at")
        .eq("user_id", context.userId)
        .eq("name", data.name)
        .order("created_at", { ascending: false });
      const extras = (hist ?? []).slice(HISTORY_LIMIT_PER_NAME);
      if (extras.length > 0) {
        await context.supabase
          .from("admin_filename_template_history")
          .delete()
          .in("id", extras.map((r) => r.id));
      }
    }

    return {
      name: row.name,
      template: row.template,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  });

export const listFilenameTemplateHistory = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) => z.object({ name: z.string().trim().min(1).max(64) }).parse(input))
  .handler(async ({ data, context }): Promise<FilenameTemplateHistoryEntry[]> => {
    const { data: rows, error } = await context.supabase
      .from("admin_filename_template_history")
      .select("id, name, template, created_at")
      .eq("user_id", context.userId)
      .eq("name", data.name)
      .order("created_at", { ascending: false })
      .limit(HISTORY_LIMIT_PER_NAME);
    if (error) throw new Error(error.message);
    return (rows ?? []).map((r) => ({
      id: r.id,
      name: r.name,
      template: r.template,
      createdAt: r.created_at,
    }));
  });

export const revertFilenameTemplate = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input) =>
    z.object({ name: z.string().trim().min(1).max(64), historyId: z.string().uuid() }).parse(input),
  )
  .handler(async ({ data, context }): Promise<StoredFilenameTemplate> => {
    const { data: hist, error: histErr } = await context.supabase
      .from("admin_filename_template_history")
      .select("template")
      .eq("user_id", context.userId)
      .eq("id", data.historyId)
      .eq("name", data.name)
      .maybeSingle();
    if (histErr) throw new Error(histErr.message);
    if (!hist?.template) throw new Error("لم يُعثر على نسخة سابقة");

    // Archive current before overwriting.
    const { data: cur } = await context.supabase
      .from("admin_filename_templates")
      .select("template")
      .eq("user_id", context.userId)
      .eq("name", data.name)
      .maybeSingle();
    if (cur?.template && cur.template !== hist.template) {
      await context.supabase.from("admin_filename_template_history").insert({
        user_id: context.userId,
        name: data.name,
        template: cur.template,
      });
    }

    const { data: row, error } = await context.supabase
      .from("admin_filename_templates")
      .upsert(
        {
          user_id: context.userId,
          name: data.name,
          template: hist.template,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,name" },
      )
      .select("name, template, created_at, updated_at")
      .single();
    if (error || !row) throw new Error(error?.message ?? "Failed to revert template");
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
    await context.supabase
      .from("admin_filename_template_history")
      .delete()
      .eq("user_id", context.userId)
      .eq("name", data.name);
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
    await context.supabase
      .from("admin_filename_template_history")
      .delete()
      .eq("user_id", context.userId);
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
