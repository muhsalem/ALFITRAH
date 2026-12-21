import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const subscribeSchema = z.object({
  email: z.string().trim().email().max(255),
  name: z.string().trim().max(120).optional().or(z.literal("")),
  lang: z.enum(["ar", "en"]).default("ar"),
  website: z.string().optional(), // honeypot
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
    // One subscription per address.
    const { data: existing } = await supabaseAdmin
      .from("follow_up_subscribers")
      .select("id")
      .eq("email", email)
      .maybeSingle();

    // Typing someone's address proves nothing, so an existing subscription is left
    // untouched and its private management link is never handed out here. The
    // subscriber changes it from the link inside their own emails.
    if (existing) return { ok: true, resumed: true as const };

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
    console.log("[follow-up] new subscriber", { lang: data.lang });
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
      .select("status,current_day,lang")
      .maybeSingle();
    if (error) {
      console.error("[follow-up] manage failed", error);
      throw new Error("Failed to update subscription");
    }
    if (!row) return { ok: false as const, found: false as const };
    return { ok: true as const, found: true as const, subscriber: row };
  });
