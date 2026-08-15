import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

const ReportSchema = z.object({
  path: z.string().trim().min(1).max(300),
  page_title: z.string().trim().max(200).optional().or(z.literal("")),
  kind: z.enum(["typo", "translation", "shariah", "link", "inappropriate", "other"]).default("other"),
  message: z.string().trim().min(5).max(2000),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  lang: z.string().trim().max(8).default("ar"),
  website: z.string().optional(),
});

export const submitContentReport = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => ReportSchema.parse(d))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true, reference: "" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("content_reports")
      .insert({
        path: data.path,
        page_title: data.page_title || null,
        kind: data.kind,
        message: data.message,
        email: data.email || null,
        lang: data.lang,
      })
      .select("reference_number")
      .single();
    if (error) {
      console.error("[reports] insert failed", error);
      throw new Error("Failed to save report");
    }
    await supabaseAdmin.from("content_review_audit").insert({
      path: data.path,
      action: "report_received",
      actor: "visitor",
      note: data.kind,
      meta: { reference: row.reference_number },
    });
    return { ok: true, reference: row.reference_number };
  });

export const listContentReports = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [reports, audit] = await Promise.all([
      supabaseAdmin.from("content_reports").select("*").order("created_at", { ascending: false }).limit(200),
      supabaseAdmin.from("content_review_audit").select("*").order("created_at", { ascending: false }).limit(100),
    ]);
    if (reports.error) throw new Error(reports.error.message);
    if (audit.error) throw new Error(audit.error.message);
    return { reports: reports.data ?? [], audit: audit.data ?? [] };
  });

const StatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["received", "reviewing", "fixed", "rejected"]),
  status_note: z.string().trim().max(1000).optional().or(z.literal("")),
  actor: z.string().trim().min(2).max(120).default("admin"),
});

export const updateReportStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => StatusSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("content_reports")
      .update({ status: data.status, status_note: data.status_note || null })
      .eq("id", data.id)
      .select("path, reference_number")
      .single();
    if (error) throw new Error(error.message);
    await supabaseAdmin.from("content_review_audit").insert({
      path: row.path,
      action: `report_${data.status}`,
      actor: data.actor,
      note: data.status_note || null,
      meta: { reference: row.reference_number },
    });
    return { ok: true };
  });
