import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { checkDonorEmail, maskName } from "./security-helpers";

const schema = z.object({
  receipt_number: z.string().trim().min(4).max(120),
  email: z.string().trim().email().max(255).optional().or(z.literal("")),
});

export type DonationStatus =
  | "pending"
  | "confirmed"
  | "allocated"
  | "impact_reported"
  | "cancelled";

export const lookupDonation = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    const { enforceRateLimit } = await import("./rate-limit.server");
    await enforceRateLimit("donation-lookup", 120, 10 * 60_000);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_name, donor_email, donor_phone, notify_channel, notify_stages, notify_sms_enabled, notify_whatsapp_enabled, notify_email_enabled, amount, currency, donation_type, purpose, status, lang, receipt_sent_at, created_at")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();

    if (error) {
      console.error("[donation-status] lookup failed", error);
      throw new Error("Lookup failed");
    }
    if (!row) return { found: false as const };

    // A donation saved with an email opens only for a caller who gives that email.
    // One saved without an email opens with the receipt number alone, with the
    // donor's personal details hidden.
    const check = checkDonorEmail(row.donor_email as string | null, data.email);
    if (check === "mismatch") return { found: false as const };
    const verified = check === "verified";

    const phone = (row.donor_phone as string | null) ?? null;
    const maskedPhone = phone
      ? phone.length > 4
        ? `${phone.slice(0, phone.length - 4).replace(/\d/g, "•")}${phone.slice(-4)}`
        : phone
      : null;
    const emailOnFile = (row.donor_email as string | null) ?? null;
    const maskedEmail = emailOnFile
      ? (() => {
          const [u, d] = emailOnFile.split("@");
          if (!d) return emailOnFile;
          const head = u.length <= 2 ? u[0] ?? "" : `${u.slice(0, 2)}${"•".repeat(Math.max(1, u.length - 2))}`;
          return `${head}@${d}`;
        })()
      : null;

    return {
      found: true as const,
      donation: {
        receipt_number: row.receipt_number as string,
        verified,
        donor_name: verified ? (row.donor_name as string) : maskName(row.donor_name as string | null),
        donor_email_on_file: !!row.donor_email,
        amount: Number(row.amount),
        currency: row.currency as string,
        donation_type: row.donation_type as string,
        purpose: verified ? ((row.purpose as string | null) ?? null) : null,
        status: (row.status as DonationStatus) ?? "pending",
        lang: (row.lang as "ar" | "en") ?? "ar",
        receipt_sent_at: (row.receipt_sent_at as string | null) ?? null,
        created_at: row.created_at as string,
        notify_channel: (row.notify_channel as "none" | "sms" | "whatsapp") ?? "none",
        notify_stages: ((row.notify_stages as string[] | null) ?? [
          "pending", "confirmed", "allocated", "impact_reported",
        ]) as Array<"pending" | "confirmed" | "allocated" | "impact_reported">,
        phone_masked: verified ? maskedPhone : null,
        email_masked: maskedEmail,
        notify_sms_enabled: !!row.notify_sms_enabled,
        notify_whatsapp_enabled: !!row.notify_whatsapp_enabled,
        notify_email_enabled: !!row.notify_email_enabled,
      },
    };
  });
