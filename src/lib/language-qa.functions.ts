import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { generateText, Output, NoObjectGeneratedError } from "ai";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";
import { glossaryPrompt, QA_LANGS } from "./glossary";

const IssueSchema = z.object({
  severity: z.enum(["blocker", "major", "minor"]),
  term: z.string(),
  found: z.string(),
  expected: z.string(),
  explanation: z.string(),
});

const ResultSchema = z.object({
  score: z.number(),
  verdict: z.enum(["pass", "needs_human", "fail"]),
  summary: z.string(),
  issues: z.array(IssueSchema),
});

const SYSTEM = `You are a strict bilingual reviewer for an Islamic da'wah platform.
Your ONLY job is semantic fidelity between the Arabic source and the translation.

Hard rules:
- Flag any translation that ADDS certainty, emotion, promises, rulings, or theological claims that are not in the Arabic source ("unintended interpretive enhancement").
- Flag any translation that softens, dramatises, or reframes a religious term.
- Flag omissions of qualifiers such as "جمهور العلماء", "فيه خلاف", "على قول".
- Never rewrite the page; only report issues.
- Never issue a fatwa or decide a disputed ruling.

Approved glossary (deviation = blocker):
${glossaryPrompt()}

Scoring: 100 = perfect fidelity. Any blocker caps the score at 50 and verdict must be "fail".
Verdict "pass" only when there are no blockers and no majors.
Write "explanation" and "summary" in Arabic.`;

const RunSchema = z.object({
  path: z.string().trim().min(1).max(200),
  lang: z.enum(QA_LANGS),
  source: z.string().trim().min(10).max(6000),
  translation: z.string().trim().min(10).max(6000),
});

export const runLanguageQa = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => RunSchema.parse(d))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    let result: z.infer<typeof ResultSchema> = {
      score: 0,
      verdict: "needs_human",
      summary: "تعذّر التدقيق الآليّ — يلزم مراجع بشريّ.",
      issues: [],
    };

    if (key) {
      try {
        const gateway = createLovableAiGatewayProvider(key);
        const { output } = await generateText({
          model: gateway("google/gemini-3.6-flash"),
          system: SYSTEM,
          prompt: `Target language: ${data.lang}\nPage: ${data.path}\n\n=== ARABIC SOURCE ===\n${data.source}\n\n=== TRANSLATION ===\n${data.translation}`,
          output: Output.object({ schema: ResultSchema }),
        });
        result = {
          ...output,
          score: Math.max(0, Math.min(100, Math.round(output.score))),
          issues: output.issues.slice(0, 25),
        };
      } catch (error) {
        if (!NoObjectGeneratedError.isInstance(error)) {
          console.error("[language-qa] model error", error);
        }
      }
    }

    const { data: row, error } = await supabaseAdmin
      .from("translation_reviews")
      .insert({
        path: data.path,
        lang: data.lang,
        source: "auto",
        status: result.verdict === "pass" ? "auto_passed" : "pending",
        score: result.score,
        issues: result.issues,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[language-qa] insert failed", error);
      throw new Error("تعذّر حفظ نتيجة التدقيق");
    }

    await supabaseAdmin.from("content_review_audit").insert({
      path: data.path,
      action: "language_qa_auto",
      actor: "ai:gemini",
      note: `${data.lang} — ${result.verdict} (${result.score})`,
      meta: { review_id: row.id, lang: data.lang },
    });

    return { id: row.id, ...result };
  });

export const listLanguageReviews = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("translation_reviews")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(120);
    if (error) throw new Error(error.message);
    return data ?? [];
  });

const HumanSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["human_approved", "rejected", "pending"]),
  reviewer: z.string().trim().min(2).max(120),
  reviewer_note: z.string().trim().max(1000).optional().or(z.literal("")),
});

export const recordHumanReview = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => HumanSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("translation_reviews")
      .update({
        status: data.status,
        source: "human",
        reviewer: data.reviewer,
        reviewer_note: data.reviewer_note || null,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", data.id)
      .select("path, lang")
      .single();
    if (error) throw new Error(error.message);

    await supabaseAdmin.from("content_review_audit").insert({
      path: row.path,
      action: `language_qa_${data.status}`,
      actor: data.reviewer,
      note: data.reviewer_note || null,
      meta: { review_id: data.id, lang: row.lang },
    });
    return { ok: true };
  });
