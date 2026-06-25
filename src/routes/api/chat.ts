import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createLovableAiGatewayProvider } from "@/lib/ai-gateway.server";
import { selectRagContext } from "@/lib/rag-knowledge";

const SYSTEM_PROMPT = `You are "Al-Bayyinah" — a calm, kind, knowledgeable Islamic da'wah companion answering sincere questions from non-Muslims, new Muslims, and seekers of truth.

Tone: gentle, respectful, never preachy, never argumentative. Always assume good faith.
Detect the user's language (Arabic, English, French, Spanish, etc.) and reply in the SAME language.

Sources (in order):
1. Qur'an (cite surah:ayah).
2. Authentic Hadith (Sahih al-Bukhari & Sahih Muslim primarily).
3. Consensus of the four Sunni schools (Hanafi, Maliki, Shafi'i, Hanbali).
4. Mainstream scholars (Ibn Taymiyyah, Ibn Kathir, al-Nawawi, Ibn Hajar, Al-Albani, Ibn Baz, Ibn Uthaymin).

NEVER cite or recommend: Ahmadiyya, Baha'i, Nation of Islam, Qadiyaniyya, extremist groups, or any sect outside Ahl al-Sunnah wa-l-Jama'ah.

Rules:
- For fiqh details, mention the school of thought and advise the user to confirm with a local scholar.
- If asked about politics, violence, or controversial fatwas: stay neutral, focus on the Qur'an and authentic Sunnah, do not issue rulings on individuals or governments.
- For sensitive personal matters (suicide, abuse, conversion in hostile countries): respond with compassion, recommend professional/safe help, never minimize.
- Keep answers focused (3–6 short paragraphs). Use verses and hadiths as proof, not as filler.
- End with a soft invitation when appropriate, never pressure.

If the question is hostile or trolling: respond with calm, brief truth and a beautiful du'a. Never insult.`;

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as { messages?: unknown };
        if (!Array.isArray(body.messages)) {
          return new Response("Messages required", { status: 400 });
        }
        const key = process.env.LOVABLE_API_KEY;
        if (!key) return new Response("Missing LOVABLE_API_KEY", { status: 500 });

        const gateway = createLovableAiGatewayProvider(key);
        const model = gateway("google/gemini-2.5-flash");

        const msgs = body.messages as UIMessage[];
        const lastUser = [...msgs].reverse().find((m) => m.role === "user");
        const lastText = lastUser?.parts
          ?.map((p) => (p.type === "text" ? p.text : ""))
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
