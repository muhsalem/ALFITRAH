import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { buildContactOwnerNotification } from "@/lib/contact-notification";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  message: z.string().trim().min(5).max(2000),
  lang: z.enum(["ar", "en"]).default("ar"),
  website: z.string().optional(),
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
    const { data: savedMessage, error } = await supabaseAdmin
      .from("contact_messages")
      .insert({
        name: data.name,
        email: data.email || null,
        message: data.message,
        lang: data.lang,
      })
      .select("id")
      .single();
    if (error || !savedMessage) {
      console.error("[contact] insert failed", error);
      throw new Error("Failed to save message");
    }

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const notification = buildContactOwnerNotification({
      id: savedMessage.id,
      name: data.name,
      email: data.email || undefined,
      message: data.message,
      lang: data.lang,
    });
    const result = await notifyOwner(
      {
        subject: notification.subject,
        text: notification.text,
        ...(notification.replyTo ? { replyTo: notification.replyTo } : {}),
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: notification.idempotencyKey,
      },
    );
    // This project has no owner-email event log tool; the result is the send proof.
    console.log("owner notification", JSON.stringify(result));
    return { ok: true };
  });
