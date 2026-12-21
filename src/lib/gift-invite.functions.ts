import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { maskEmail, randomToken } from "./security-helpers";

const ALLOWED_PATHS = [
  "/journey",
  "/new-muslim/plan",
  "/for-christians",
  "/for-atheists",
  "/explore",
  "/resources",
  "/",
];

const createSchema = z.object({
  sender_name: z.string().trim().min(2).max(80),
  sender_email: z.string().trim().email().max(255).optional().or(z.literal("")),
  recipient_name: z.string().trim().max(80).optional().or(z.literal("")),
  recipient_email: z.string().trim().email().max(255).optional().or(z.literal("")),
  message: z.string().trim().min(2).max(600),
  journey_path: z.string().trim().max(120).default("/journey"),
  lang: z.enum(["ar", "en"]).default("ar"),
  website: z.string().optional(),
  turnstileToken: z.string().optional(),
});

const tokenSchema = z.object({ token: z.string().trim().min(8).max(80) });

// The share link is the only key to the invitation, so it must be unguessable.
function makeToken() {
  return randomToken(16);
}

export const createGiftInvite = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => createSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true, token: "BOT", manage_token: "BOT", skipped: true };
    {
      const { verifyTurnstile } = await import("./turnstile.server");
      if (!(await verifyTurnstile(data.turnstileToken)))
        throw new Error("Verification failed. Please retry.");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const path = ALLOWED_PATHS.includes(data.journey_path) ? data.journey_path : "/journey";
    const token = makeToken();
    const { data: created, error } = await supabaseAdmin.from("gift_invites").insert({
      token,
      sender_name: data.sender_name,
      sender_email: data.sender_email || null,
      recipient_name: data.recipient_name || null,
      recipient_email: data.recipient_email || null,
      message: data.message,
      journey_path: path,
      lang: data.lang,
    }).select("manage_token").single();
    if (error || !created) {
      console.error("[gift-invite] insert failed", error);
      throw new Error("Failed to create invite");
    }
    // The sender alone receives the private tracking code; the recipient's link cannot open the tracker.
    return { ok: true, token, manage_token: created.manage_token };
  });

export const openGiftInvite = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => tokenSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("gift_invites")
      .select("token,sender_name,recipient_name,message,journey_path,lang,opened_at,visit_count")
      .eq("token", data.token)
      .maybeSingle();
    if (error) throw new Error("Lookup failed");
    if (!row) return { ok: false as const, found: false as const };
    const now = new Date().toISOString();
    await supabaseAdmin
      .from("gift_invites")
      .update({
        opened_at: row.opened_at ?? now,
        last_visited_at: now,
        visit_count: (row.visit_count ?? 0) + 1,
      })
      .eq("token", data.token);
    return { ok: true as const, found: true as const, invite: row };
  });

export const getGiftInviteStatus = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => tokenSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("gift_invites")
      .select(
        "token,sender_name,recipient_name,recipient_email,message,journey_path,lang,opened_at,last_visited_at,visit_count,created_at",
      )
      .eq("manage_token", data.token)
      .maybeSingle();
    if (error) throw new Error("Lookup failed");
    if (!row) return { ok: false as const, found: false as const };
    return {
      ok: true as const,
      found: true as const,
      invite: { ...row, recipient_email: maskEmail(row.recipient_email) },
    };
  });
