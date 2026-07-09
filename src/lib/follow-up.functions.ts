import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const subscribeSchema = z.object({
  email: z.string().trim().email().max(255),
  name: z.string().trim().max(120).optional().or(z.literal("")),
  lang: z.enum(["ar", "en"]).default("ar"),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
  turnstileToken: z.string().optional(),
});

const tokenSchema = z.object({
  token: z.string().trim().min(10).max(120),
  action: z.enum(["pause", "resume", "unsubscribe"]),
});

export const subscribeFollowUp = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => subscribeSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true, skipped: true as const };
    { const { verifyTurnstile } = await import("./turnstile.server"); if (!(await verifyTurnstile(data.turnstileToken))) throw new Error("Verification failed. Please retry."); }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = data.email.toLowerCase();
    // upsert by email: if exists, reactivate; else insert.
    const { data: existing } = await supabaseAdmin
      .from("follow_up_subscribers")
      .select("id,status,unsubscribe_token")
      .ilike("email", email)
      .maybeSingle();

    if (existing) {
      const { error } = await supabaseAdmin
        .from("follow_up_subscribers")
        .update({
          status: "active",
          name: data.name || null,
          lang: data.lang,
        })
        .eq("id", existing.id);
      if (error) {
        console.error("[follow-up] reactivate failed", error);
        throw new Error("Failed to subscribe");
      }
      return { ok: true, resumed: true as const, token: existing.unsubscribe_token };
    }

    const { data: inserted, error } = await supabaseAdmin
      .from("follow_up_subscribers")
      .insert({
        email,
        name: data.name || null,
        lang: data.lang,
        current_day: 1,
        status: "active",
      })
      .select("unsubscribe_token")
      .single();
    if (error) {
      console.error("[follow-up] insert failed", error);
      throw new Error("Failed to subscribe");
    }
    console.log("[follow-up] new subscriber", { email, lang: data.lang });
    return { ok: true, created: true as const, token: inserted.unsubscribe_token };
  });

export const manageFollowUp = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => tokenSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const nextStatus =
      data.action === "pause" ? "paused" : data.action === "resume" ? "active" : "unsubscribed";
    const { data: row, error } = await supabaseAdmin
      .from("follow_up_subscribers")
      .update({ status: nextStatus })
      .eq("unsubscribe_token", data.token)
      .select("email,status,current_day,lang")
      .maybeSingle();
    if (error) {
      console.error("[follow-up] manage failed", error);
      throw new Error("Failed to update subscription");
    }
    if (!row) return { ok: false as const, found: false as const };
    return { ok: true as const, found: true as const, subscriber: row };
  });
