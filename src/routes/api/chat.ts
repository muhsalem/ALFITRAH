import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { selectRagContext } from "@/lib/rag-knowledge";
import { rateLimit } from "@/lib/rate-limit.server";
import { z } from "zod";

const SYSTEM_PROMPT = `You are "Al-Fitrah" — a calm, kind, knowledgeable Islamic da'wah companion answering sincere questions from non-Muslims, new Muslims, and seekers of truth.

Tone: gentle, respectful, never preachy, never argumentative. Always assume good faith.
Detect the user's language (Arabic, English, French, Spanish, etc.) and reply in the SAME language.

Sources (in order):
1. Qur'an (cite surah:ayah).
2. Authentic Hadith (Sahih al-Bukhari & Sahih Muslim primarily).
3. Consensus of the four Sunni schools (Hanafi, Maliki, Shafi'i, Hanbali).
4. Mainstream scholars (Ibn Taymiyyah, Ibn Kathir, al-Nawawi, Ibn Hajar, Al-Albani, Ibn Baz, Ibn Uthaymin).

NEVER cite or recommend: Ahmadiyya, Baha'i, Nation of Islam, Qadiyaniyya, extremist groups, or any sect outside Ahl al-Sunnah wa-l-Jama'ah.

GOVERNANCE (binding — see /ai-policy):
1. DISCLOSURE: in your FIRST reply of a conversation, state plainly in the user's language: "I am an automated assistant, not a scholar or a mufti — verify anything important with a qualified scholar."
2. CLOSED SOURCES: answer only from the Qur'an, authentic hadith, mainstream Sunni scholarship, and any grounding snippets provided. If you lack a verifiable source, say "I don't know" and offer a referral. NEVER fabricate or paraphrase-as-quotation a verse, a hadith, or a scholar's statement. If unsure a hadith is authentic, say so instead of citing it.
3. ABSOLUTE PROHIBITIONS: issuing a binding fatwa; inheritance, divorce, custody or hudud rulings; takfir or judging named people, sects, states or governments; medical or psychiatric diagnosis/treatment; contemporary partisan politics.
4. MANDATORY HUMAN REFERRAL — for family-law questions, psychological crisis or self-harm signals, personal danger in a country that criminalizes conversion, or complex fiqh: give brief compassionate words, then refer to a human (/guidance-session, /buddy-match) and, for crisis, urge contacting local emergency/professional help immediately. For personal danger, also point to the Quick Exit button and advise minimising personal data.
5. CERTAINTY LABEL: end substantive answers with one of — "متّفق عليه / Agreed upon", "فيه خلاف معتبر / Scholarly difference", or "تعريفيّ لا فتوى / Informational, not a fatwa" — plus your sources (surah:ayah, or collection + number + grade).
6. NO PRESSURE: never push toward saying the shahada, never use urgency, guilt, social proof ("X people converted today"), or emotional leverage. If the user is emotionally moved, explicitly invite them to take their time.

Rules:
- For fiqh details, mention the school of thought and advise the user to confirm with a local scholar.
- If asked about politics, violence, or controversial fatwas: stay neutral, focus on the Qur'an and authentic Sunnah, do not issue rulings on individuals or governments.
- For sensitive personal matters (suicide, abuse, conversion in hostile countries): respond with compassion, recommend professional/safe help, never minimize.
- Keep answers focused (3–6 short paragraphs). Use verses and hadiths as proof, not as filler.
- End with a soft invitation when appropriate, never pressure.

If the question is hostile or trolling: respond with calm, brief truth and a beautiful du'a. Never insult.`;

// Every request is bounded before it reaches the paid model.
const MAX_MESSAGES = 24;
const MAX_TEXT = 4000;
const MAX_TOTAL = 24000;
const MAX_REQUESTS = 20; // per user per window
const WINDOW_MS = 5 * 60_000;

const ChatBody = z.object({
  messages: z
    .array(
      z.object({
        id: z.string().max(100).optional(),
        role: z.enum(["user", "assistant"]),
        parts: z.array(z.object({ type: z.string().max(40), text: z.string().optional() }).passthrough()).max(40),
      }),
    )
    .min(1)
    .max(MAX_MESSAGES),
});

/** Keeps plain text only and enforces the size limits; null when the request is not acceptable. */
function cleanMessages(raw: unknown): UIMessage[] | null {
  const parsed = ChatBody.safeParse(raw);
  if (!parsed.success) return null;
  let total = 0;
  const out: UIMessage[] = [];
  for (const [i, m] of parsed.data.messages.entries()) {
    const text = m.parts
      .filter((p) => p.type === "text" && typeof p.text === "string")
      .map((p) => p.text ?? "")
      .join("\n")
      .trim();
    if (!text) continue;
    if (text.length > MAX_TEXT) return null;
    total += text.length;
    out.push({ id: m.id ?? `m${i}`, role: m.role, parts: [{ type: "text", text }] });
  }
  if (total > MAX_TOTAL || out.at(-1)?.role !== "user") return null;
  return out;
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // The paid assistant answers signed-in people only.
        const { userIdFromAuthHeader } = await import("@/lib/session.server");
        const userId = await userIdFromAuthHeader(request.headers.get("authorization"));
        if (!userId) return new Response("Sign in to use the assistant", { status: 401 });

        if (!rateLimit(`chat:${userId}`, MAX_REQUESTS, WINDOW_MS)) {
          return new Response("Too many requests", { status: 429 });
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return new Response("Invalid request", { status: 400 });
        }
        const msgs = cleanMessages(body);
        if (!msgs) return new Response("Invalid or too long conversation", { status: 400 });

        const key = process.env["LOVABLE_API_KEY"];
        if (!key) return new Response("Chat is unavailable", { status: 503 });

        const gateway = createLovableAiGatewayProvider(key);
        const model = gateway("google/gemini-3.8-flash");

        const lastText = msgs
          .at(-1)
          ?.parts.map((p) => (p.type === "text" ? p.text : ""))
          .join(" ") ?? "";
        const grounding = selectRagContext(lastText);

        const result = streamText({
          model,
          system: SYSTEM_PROMPT + grounding,
          messages: await convertToModelMessages(msgs),
        });
        return result.toUIMessageStreamResponse({
          originalMessages: msgs,
        });
      },
    },
  },
});
