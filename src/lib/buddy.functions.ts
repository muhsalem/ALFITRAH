import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  lang: z.string().trim().max(10).default("ar"),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  gender: z.enum(["male", "female", "prefer_not"]).optional(),
  age_range: z.enum(["under_18", "18_25", "26_35", "36_50", "50_plus"]).optional(),
  timezone: z.string().trim().max(80).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
  turnstileToken: z.string().optional(),
});

function makeRef() {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BUDDY-${t}-${r}`;
}

export const submitBuddyRequest = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true, reference_number: "BOT", skipped: true };
    { const { verifyTurnstile } = await import("./turnstile.server"); if (!(await verifyTurnstile(data.turnstileToken))) throw new Error("Verification failed. Please retry."); }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const reference_number = makeRef();
    const { error } = await supabaseAdmin.from("buddy_requests").insert({
      reference_number,
      name: data.name,
      email: data.email || null,
      lang: data.lang || "ar",
      country: data.country || null,
      gender: data.gender || null,
      age_range: data.age_range || null,
      timezone: data.timezone || null,
      notes: data.notes || null,
      status: "pending",
    });
    if (error) {
      console.error("[buddy] insert failed", error);
      throw new Error("Failed to submit request");
    }
    console.log("[buddy] request received", { reference_number });
    return { ok: true, reference_number };
  });
