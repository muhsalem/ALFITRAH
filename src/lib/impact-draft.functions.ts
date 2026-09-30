import { createServerFn } from "@tanstack/react-start";
import { generateText, Output, NoObjectGeneratedError } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";
import { checkDonorEmail } from "./donor-verify";

const InputSchema = z.object({
  receipt_number: z.string().trim().min(4).max(120),
  email: z.string().trim().max(255).optional().or(z.literal("")),
});

const OutputSchema = z.object({
  arabic: z.string(),
  english: z.string(),
  subject_ar: z.string(),
  subject_en: z.string(),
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

const SYSTEM_AR = `أنت مساعد إداري في منصة «الفرقان» الدعوية. مهمتك: كتابة مسودّة موجزة ومحترمة لتقرير أثر مبدئي يُرسل للمتبرّع بعد تخصيص تبرّعه لمشروع.
- افتح بحمد الله ثم دعاء قصير للمتبرّع.
- اذكر رقم الإيصال والمبلغ ونوع التبرّع.
- اذكر الأرقام التقديرية للأثر كما وردت في المدخلات، مع التنبيه بلطف على أنها مبدئية وأن التقرير النهائي سيتبع بالصور والمصادر.
- الأسلوب: عربية فصحى سهلة، دافئ، غير مبالغ فيه، بلا شعارات تسويقية.
- لا تخترع مشاريع أو أسماء أو أرقامًا غير موجودة في المدخلات.
- الطول: 120–180 كلمة تقريبًا.`;

const SYSTEM_EN = `You are an admin assistant for Al-Furqan da'wah platform. Task: write a short, respectful preliminary impact report to email the donor after their gift is allocated.
- Open with thanks and a brief prayer for the donor.
- Mention the receipt number, amount, and donation type.
- State the estimated impact figures from the input, gently noting these are initial and a full report with photos and sources will follow.
- Tone: warm, restrained, no marketing hype.
- Do not invent project names or figures not in the input.
- Length: ~120–180 words.`;

export const generateImpactDraft = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => InputSchema.parse(d))
  .handler(async ({ data }) => {
    const { enforceRateLimit } = await import("./rate-limit.server");
    await enforceRateLimit("impact-draft", 5, 10 * 60_000);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: row, error } = await supabaseAdmin
      .from("donations")
      .select("receipt_number, donor_name, donor_email, amount, currency, donation_type, purpose, status, lang, created_at")
      .eq("receipt_number", data.receipt_number.trim())
      .maybeSingle();

    if (error || !row) return { ok: false as const, reason: "not_found" as const };

    // Donor PII goes to the model, so the receipt alone is never enough.
    const verified = checkDonorEmail((row.donor_email as string | null) ?? null, data.email, false);
    if (verified !== "ok") return { ok: false as const, reason: verified };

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

    const factsBlock = JSON.stringify({
      receipt_number: row.receipt_number,
      donor_name: row.donor_name || (row.lang === "ar" ? "المتبرّع الكريم" : "Dear donor"),
      amount, currency,
      donation_type: row.donation_type,
      purpose: row.purpose ?? null,
      donated_at: row.created_at,
      estimates: metrics,
      note_ar: "الأرقام أعلاه أوّلية مبنية على متوسّط تكلفة الوحدة لكل مشروع. التقرير النهائي سيصلك بالصور والمصادر بإذن الله.",
      note_en: "The figures above are initial estimates based on average unit cost per project. A full report with photos and sources will follow, insha'Allah.",
    }, null, 2);

    const key = process.env.LOVABLE_API_KEY;

    // Deterministic fallback (used when AI unavailable): still returns a full, sendable draft.
    const fallback = () => {
      const donor = (row.donor_name as string) || "المتبرّع الكريم";
      const donorEn = (row.donor_name as string) || "Dear donor";
      const arabic = `السلام عليكم ورحمة الله وبركاته، ${donor}\n\nالحمد لله والصلاة والسلام على رسول الله. نُبشّرك بأن تبرّعك رقم ${row.receipt_number} بمبلغ ${amount} ${currency} (${row.donation_type}) قد خُصِّص ضمن مشاريع منصة «الفرقان» للوقف والصدقة الجارية.\n\nالأثر الأوّلي التقديري:\n• ${metrics.mushafs} مصحف مطبوع ومُوصَل بإذن الله\n${metrics.translations ? `• ${metrics.translations} دفعة ترجمة/كتيّب دعوي\n` : ""}${metrics.newMuslimKits ? `• ${metrics.newMuslimKits} هدية مسلم جديد\n` : ""}• الوصول التقديري للدعوة: ${metrics.peopleReached.toLocaleString("ar")} شخص\n\nهذه أرقام مبدئية مبنية على متوسّط تكلفة الوحدة، وسيصلك التقرير الكامل بالصور والمصادر قريبًا بإذن الله.\n\nجزاك الله خيرًا، وجعل هذا العمل في ميزان حسناتك صدقةً جارية.\n\nفريق الفرقان — al-bayyinah.org`;

      const english = `Assalamu 'alaikum wa rahmatullah, ${donorEn},\n\nAll praise is due to Allah. We're glad to share that your donation ${row.receipt_number} of ${amount} ${currency} (${row.donation_type}) has been allocated within Al-Furqan's Waqf and Sadaqah Jariyah projects.\n\nInitial estimated impact:\n• ${metrics.mushafs} Qur'ans printed & delivered\n${metrics.translations ? `• ${metrics.translations} translation / da'wah booklet batches\n` : ""}${metrics.newMuslimKits ? `• ${metrics.newMuslimKits} new-Muslim welcome kits\n` : ""}• Estimated reach: ~${metrics.peopleReached.toLocaleString("en-US")} people\n\nThese are preliminary figures based on average unit costs. A full report with photos and sources will follow, insha'Allah.\n\nMay Allah reward you abundantly and make this a continuous charity for you.\n\nThe Al-Furqan team — al-bayyinah.org`;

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

    if (!key) return fallback();

    try {
      const gateway = createLovableAiGatewayProvider(key);
      const model = gateway("google/gemini-2.5-flash");
      const { output } = await generateText({
        model,
        system: `${SYSTEM_AR}\n\n---\n\n${SYSTEM_EN}\n\nReturn both an Arabic draft (arabic) and an English draft (english), each with a short subject line. Ground every number strictly in the JSON facts below.`,
        prompt: `Donation facts:\n${factsBlock}`,
        output: Output.object({ schema: OutputSchema }),
      });
      return {
        ok: true as const,
        arabic: output.arabic,
        english: output.english,
        subject_ar: output.subject_ar,
        subject_en: output.subject_en,
        source: "ai" as const,
        metrics,
      };
    } catch (e) {
      if (NoObjectGeneratedError.isInstance(e)) return fallback();
      return fallback();
    }
  });
