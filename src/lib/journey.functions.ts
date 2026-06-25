import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const getJourneyProgress = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("journey_progress")
      .select("step_id")
      .eq("user_id", context.userId);
    if (error) throw error;
    return (data ?? []).map((r) => r.step_id);
  });

export const toggleJourneyStep = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { stepId: string; done: boolean }) => d)
  .handler(async ({ data, context }) => {
    if (data.done) {
      const { error } = await context.supabase
        .from("journey_progress")
        .upsert(
          { user_id: context.userId, step_id: data.stepId },
          { onConflict: "user_id,step_id" },
        );
      if (error) throw error;
    } else {
      const { error } = await context.supabase
        .from("journey_progress")
        .delete()
        .eq("user_id", context.userId)
        .eq("step_id", data.stepId);
      if (error) throw error;
    }
    return { ok: true };
  });

export const syncJourneyProgress = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { stepIds: string[] }) => d)
  .handler(async ({ data, context }) => {
    if (data.stepIds.length === 0) return { merged: 0 };
    const rows = data.stepIds.map((step_id) => ({
      user_id: context.userId,
      step_id,
    }));
    const { error } = await context.supabase
      .from("journey_progress")
      .upsert(rows, { onConflict: "user_id,step_id" });
    if (error) throw error;
    return { merged: rows.length };
  });

export const resetJourneyProgress = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { error } = await context.supabase
      .from("journey_progress")
      .delete()
      .eq("user_id", context.userId);
    if (error) throw error;
    return { ok: true };
  });
