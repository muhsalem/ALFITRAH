import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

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
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_name, donor_email, amount, currency, donation_type, purpose, status, lang, receipt_sent_at, created_at")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();

    if (error) {
      console.error("[donation-status] lookup failed", error);
      throw new Error("Lookup failed");
    }
    if (!row) return { found: false as const };

    // Optional email match for privacy
    if (data.email && row.donor_email && row.donor_email.toLowerCase() !== data.email.trim().toLowerCase()) {
      return { found: false as const };
    }

    return {
      found: true as const,
      donation: {
        receipt_number: row.receipt_number as string,
        donor_name: row.donor_name as string,
        amount: Number(row.amount),
        currency: row.currency as string,
        donation_type: row.donation_type as string,
        purpose: (row.purpose as string | null) ?? null,
        status: (row.status as DonationStatus) ?? "pending",
        lang: (row.lang as "ar" | "en") ?? "ar",
        receipt_sent_at: (row.receipt_sent_at as string | null) ?? null,
        created_at: row.created_at as string,
      },
    };
  });
