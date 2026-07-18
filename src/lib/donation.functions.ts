import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
  amount: z.number().positive().max(1_000_000),
  currency: z.enum(["USD", "EUR", "SAR", "EGP", "GBP", "AED"]).default("USD"),
  donation_type: z.enum(["waqf", "sadaqah_jariyah"]),
  purpose: z.string().trim().max(500).optional().or(z.literal("")),
  lang: z.enum(["ar", "en"]).default("ar"),
  payment_method: z.enum(["card", "paypal", "bank_transfer", "apple_pay", "google_pay", "crypto"]).default("card"),
  website: z.string().max(0).optional().or(z.literal("")), // honeypot
  turnstileToken: z.string().optional(),
});

function makeReceipt() {
  const t = Date.now().toString(36).toUpperCase();
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AL-BAYYINAH-${t}-${r}`;
}

export const submitDonation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { ok: true, receipt_number: "BOT", skipped: true };
    { const { verifyTurnstile } = await import("./turnstile.server"); if (!(await verifyTurnstile(data.turnstileToken))) throw new Error("Verification failed. Please retry."); }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const receipt_number = makeReceipt();

    const { error } = await supabaseAdmin.from("donations").insert({
      receipt_number,
      donor_name: data.name,
      donor_email: data.email || null,
      amount: data.amount,
      currency: data.currency,
      donation_type: data.donation_type,
      purpose: data.purpose || null,
      lang: data.lang,
      status: "pending",
    });

    if (error) {
      console.error("[donation] insert failed", error);
      throw new Error("Failed to record donation");
    }

    // TODO: integrate payment gateway (Stripe/Paddle) and email receipt via Lovable Emails.
    // For now we log; receipt page is shown to the user immediately.
    console.log("[donation] pledge recorded", { receipt_number, email: data.email });

    return { ok: true, receipt_number };
  });
