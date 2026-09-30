import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { selectRagContext } from "@/lib/rag-knowledge";
import { clientIp, rateLimit } from "@/lib/rate-limit.server";

const SYSTEM_PROMPT = `You are "Al-Furqan" — a calm, kind, knowledgeable Islamic da'wah companion answering sincere questions from non-Muslims, new Muslims, and seekers of truth.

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

// Public, unauthenticated endpoint that spends AI credits — keep it bounded.
const CHAT_LIMIT = 20; // requests per IP per window
const CHAT_WINDOW_MS = 5 * 60_000;
const MAX_MESSAGES = 30;
const MAX_MESSAGE_CHARS = 4000;
const MAX_TOTAL_CHARS = 20_000;

/**
 * Keeps only user/assistant text parts (drops client-supplied system messages,
 * tool calls, files) and enforces size caps. Returns null when over the caps.
 */
function sanitizeMessages(raw: unknown[]): UIMessage[] | null {
  const out: UIMessage[] = [];
  let total = 0;
  for (const m of raw.slice(-MAX_MESSAGES)) {
    const msg = m as Partial<UIMessage>;
    if (msg?.role !== "user" && msg?.role !== "assistant") continue;
    const parts = (Array.isArray(msg.parts) ? msg.parts : [])
      .filter((p): p is { type: "text"; text: string } => p?.type === "text" && typeof (p as { text?: unknown }).text === "string")
      .map((p) => ({ type: "text" as const, text: p.text }));
    const len = parts.reduce((n, p) => n + p.text.length, 0);
    if (len === 0) continue;
    if (len > MAX_MESSAGE_CHARS) return null;
    total += len;
    if (total > MAX_TOTAL_CHARS) return null;
    out.push({ id: typeof msg.id === "string" ? msg.id.slice(0, 64) : crypto.randomUUID(), role: msg.role, parts });
  }
  return out.length > 0 && out[out.length - 1].role === "user" ? out : null;
}

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!rateLimit(`chat:${clientIp(request)}`, CHAT_LIMIT, CHAT_WINDOW_MS)) {
          return new Response("Too many requests", { status: 429 });
        }
        const body = (await request.json().catch(() => ({}))) as { messages?: unknown };
        if (!Array.isArray(body.messages) || body.messages.length === 0) {
          return new Response("Messages required", { status: 400 });
        }
        const msgs = sanitizeMessages(body.messages);
        if (!msgs) return new Response("Conversation too long", { status: 413 });

        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const model = gateway("google/gemini-2.5-flash");

        const lastUser = [...msgs].reverse().find((m) => m.role === "user");
        const lastText = lastUser?.parts
          ?.map((p) => (p.type === "text" ? p.text : ""))
          .join(" ") ?? "";
        const grounding = selectRagContext(lastText);

        const result = streamText({
          model,
          system: SYSTEM_PROMPT + grounding,
          messages: await convertToModelMessages(msgs),
          maxOutputTokens: 1500,
        });
        return result.toUIMessageStreamResponse({
          originalMessages: msgs,
        });
      },
    },
  },
});
