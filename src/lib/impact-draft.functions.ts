import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { checkDonorEmail } from "./security-helpers";

const InputSchema = z.object({
  receipt_number: z.string().trim().min(4).max(120),
  email: z.string().trim().max(255).optional().or(z.literal("")),
});

// Rough USD normalization — matches ImpactPreview.
function estimateUsd(amount: number, currency: string): number {
  const rates: Record<string, number> = {
    USD: 1, EUR: 1.08, GBP: 1.27, SAR: 0.27, AED: 0.27, EGP: 0.02,
    KWD: 3.25, QAR: 0.27, BHD: 2.65, OMR: 2.6, JOD: 1.41, TRY: 0.03,
    PKR: 0.0036, INR: 0.012, IDR: 0.000063, MYR: 0.21, BRL: 0.2, CAD: 0.73,
    AUD: 0.65, MAD: 0.1, DZD: 0.0074, TND: 0.32,
  };
  return Math.round(amount * (rates[currency?.toUpperCase()] ?? 1));
}

export const generateImpactDraft = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => InputSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_name, donor_email, amount, currency, donation_type, purpose, status, lang, created_at")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();

    if (error || !row) return { ok: false as const, reason: "not_found" as const };

    // Only the donor, proven by the email saved with the donation, sees the draft.
    if (checkDonorEmail(row.donor_email as string | null, data.email) !== "verified") {
      return { ok: false as const, reason: "email_mismatch" as const };
    }

    const status = row.status as string;
    if (status !== "allocated" && status !== "impact_reported") {
      return { ok: false as const, reason: "stage_not_ready" as const };
    }

    // Same deterministic estimates as ImpactPreview.
    const amount = Number(row.amount ?? 0);
    const currency = (row.currency as string) ?? "USD";
    const usdApprox = estimateUsd(amount, currency);
    const metrics = {
      mushafs: Math.max(1, Math.floor(usdApprox / 6)),
      translations: Math.max(0, Math.floor(usdApprox / 25)),
      newMuslimKits: Math.max(0, Math.floor(usdApprox / 40)),
      peopleReached: Math.max(Math.floor(usdApprox / 6) * 3, Math.round(usdApprox * 2)),
    };

    // The draft is built from fixed wording: a public page must not spend the paid AI allowance.
    const fallback = () => {
      const donor = (row.donor_name as string) || "المتبرّع الكريم";
      const donorEn = (row.donor_name as string) || "Dear donor";
      const arabic = `السلام عليكم ورحمة الله وبركاته، ${donor}\n\nالحمد لله والصلاة والسلام على رسول الله. نُبشّرك بأن تبرّعك رقم ${row.receipt_number} بمبلغ ${amount} ${currency} (${row.donation_type}) قد خُصِّص ضمن مشاريع منصة «الفطرة» للوقف والصدقة الجارية.\n\nالأثر الأوّلي التقديري:\n• ${metrics.mushafs} مصحف مطبوع ومُوصَل بإذن الله\n${metrics.translations ? `• ${metrics.translations} دفعة ترجمة/كتيّب دعوي\n` : ""}${metrics.newMuslimKits ? `• ${metrics.newMuslimKits} هدية مسلم جديد\n` : ""}• الوصول التقديري للدعوة: ${metrics.peopleReached.toLocaleString("ar")} شخص\n\nهذه أرقام مبدئية مبنية على متوسّط تكلفة الوحدة، وسيصلك التقرير الكامل بالصور والمصادر قريبًا بإذن الله.\n\nجزاك الله خيرًا، وجعل هذا العمل في ميزان حسناتك صدقةً جارية.\n\nفريق الفطرة — al-bayyinah.org`;

      const english = `Assalamu 'alaikum wa rahmatullah, ${donorEn},\n\nAll praise is due to Allah. We're glad to share that your donation ${row.receipt_number} of ${amount} ${currency} (${row.donation_type}) has been allocated within Al-Fitrah's Waqf and Sadaqah Jariyah projects.\n\nInitial estimated impact:\n• ${metrics.mushafs} Qur'ans printed & delivered\n${metrics.translations ? `• ${metrics.translations} translation / da'wah booklet batches\n` : ""}${metrics.newMuslimKits ? `• ${metrics.newMuslimKits} new-Muslim welcome kits\n` : ""}• Estimated reach: ~${metrics.peopleReached.toLocaleString("en-US")} people\n\nThese are preliminary figures based on average unit costs. A full report with photos and sources will follow, insha'Allah.\n\nMay Allah reward you abundantly and make this a continuous charity for you.\n\nThe Al-Fitrah team — al-bayyinah.org`;

      return {
        ok: true as const,
        arabic,
        english,
        subject_ar: `تقرير أثر مبدئي — تبرّعك رقم ${row.receipt_number}`,
        subject_en: `Preliminary impact report — donation ${row.receipt_number}`,
        source: "fallback" as const,
        metrics,
      };
    };

    return fallback();
  });
