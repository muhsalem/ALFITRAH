import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(2000),
  lang: z.enum(["ar", "en"]).default("ar"),
  // honeypot — bots fill it, humans don't
  website: z.string().max(0).optional().or(z.literal("")),
  // Turnstile token (optional; server verifies only if TURNSTILE_SECRET_KEY set)
  turnstileToken: z.string().optional(),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) {
      // silently accept to confuse bots
      return { ok: true };
    }
    const { verifyTurnstile } = await import("./turnstile.server");
    const ok = await verifyTurnstile(data.turnstileToken);
    if (!ok) {
      throw new Error("Verification failed. Please retry.");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_messages").insert({
      name: data.name,
      email: data.email || null,
      message: data.message,
      lang: data.lang,
    });
    if (error) {
      console.error("[contact] insert failed", error);
      throw new Error("Failed to save message");
    }
    return { ok: true };
  });
