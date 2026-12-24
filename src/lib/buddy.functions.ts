import { createServerFn } from "@tanstack/react-start";
import { buddyRequestSchema } from "./buddy-schema";

function makeRef() {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `BUDDY-${t}-${r}`;
}

export const submitBuddyRequest = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => buddyRequestSchema.parse(data))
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
      age_range: data.age_range,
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
