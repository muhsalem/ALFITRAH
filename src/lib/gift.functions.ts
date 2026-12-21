import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { checkDonorEmail, maskName, randomCode } from "./security-helpers";

const submitSchema = z.object({
  request_type: z.enum(["gift_box", "dawah_flash"]),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  address: z.string().trim().max(600).optional().or(z.literal("")),
  language: z.string().trim().max(60).optional().or(z.literal("")),
  size: z.string().trim().max(10).optional().or(z.literal("")),
  note: z.string().trim().max(500).optional().or(z.literal("")),
  lang: z.enum(["ar", "en"]).default("ar"),
  website: z.string().optional(), // honeypot
  turnstileToken: z.string().optional(),
});

const lookupSchema = z.object({
  reference_number: z.string().trim().min(4).max(80),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
});

function makeRef(prefix: string) {
  // The request number is what the requester uses to follow the order, so it must be unguessable.
  return `${prefix}-${randomCode(6)}-${randomCode(6)}`;
}

export const submitGiftRequest = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => submitSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true, reference_number: "BOT", skipped: true };
    { const { verifyTurnstile } = await import("./turnstile.server"); if (!(await verifyTurnstile(data.turnstileToken))) throw new Error("Verification failed. Please retry."); }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const prefix = data.request_type === "gift_box" ? "GIFT" : "FLASH";
    const reference_number = makeRef(prefix);
    const { error } = await supabaseAdmin.from("gift_requests").insert({
      reference_number,
      request_type: data.request_type,
      name: data.name,
      email: data.email || null,
      phone: data.phone || null,
      country: data.country || null,
      address: data.address || null,
      language: data.language || null,
      size: data.size || null,
      note: data.note || null,
      lang: data.lang,
      status: "received",
    });
    if (error) {
      console.error("[gift] insert failed", error);
      throw new Error("Failed to submit request");
    }
    console.log("[gift] request received", { reference_number, type: data.request_type });
    return { ok: true, reference_number };
  });

export const lookupGiftRequest = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => lookupSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const q = supabaseAdmin
      .from("gift_requests")
      .select("reference_number,request_type,status,status_note,name,email,country,language,created_at,updated_at")
      .eq("reference_number", data.reference_number)
      .maybeSingle();
    const { data: row, error } = await q;
    if (error) {
      console.error("[gift] lookup failed", error);
      throw new Error("Lookup failed");
    }
    if (!row) return { ok: false as const, found: false as const };
    // A request saved with an email opens only for a caller who gives that email.
    // One saved without an email shows its progress only, with personal details hidden.
    const check = checkDonorEmail(row.email, data.email);
    if (check === "mismatch") return { ok: false as const, found: false as const };
    const verified = check === "verified";
    return {
      ok: true as const,
      found: true as const,
      request: {
        reference_number: row.reference_number,
        request_type: row.request_type as "gift_box" | "dawah_flash",
        status: row.status as "received" | "preparing" | "shipped" | "delivered" | "cancelled",
        status_note: row.status_note,
        name: verified ? row.name : maskName(row.name),
        country: verified ? row.country : null,
        language: verified ? row.language : null,
        created_at: row.created_at,
        updated_at: row.updated_at,
      },
    };
  });
