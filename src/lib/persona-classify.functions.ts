import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { generateText, Output, NoObjectGeneratedError } from "ai";
import { z } from "zod";
import { createLovableAiGatewayProvider } from "./ai-gateway.server";

const PERSONAS = ["curious", "seeker", "doubts", "convinced", "new-muslim"] as const;
type Persona = (typeof PERSONAS)[number];

const InputSchema = z.object({
  text: z.string().trim().min(2).max(600),
  lang: z.string().max(8).optional(),
});

const OutputSchema = z.object({
  persona: z.enum(PERSONAS),
  reason: z.string(),
  confidence: z.number(),
});

const SYSTEM = `You classify a visitor of an Islamic da'wah site into ONE persona based on a short free-text description of who they are or what they feel.

Personas:
- curious: just wants to understand Islam, no commitment.
- seeker: honestly searching for the true religion, comparing.
- doubts: has heard negative things / has objections about Islam.
- convinced: already believes but afraid to take the step (family, society, job).
- new-muslim: already took shahada, needs to learn prayer/Qur'an/basics.

Return ONE persona id, a short reason (in the visitor's language, <= 20 words), and confidence 0..1.
If truly ambiguous, choose the closest fit — never invent a new persona.`;

function fallback(text: string): { persona: Persona; reason: string; confidence: number } {
  const t = text.toLowerCase();
  if (/(اسلمت|أسلمت|new muslim|converted|shahada|صليت)/i.test(t))
    return { persona: "new-muslim", reason: "keyword: recent conversion", confidence: 0.5 };
  if (/(خائف|أخاف|afraid|scared|family|أهلي|convert but)/i.test(t))
    return { persona: "convinced", reason: "keyword: fear of step", confidence: 0.5 };
  if (/(شبهة|شبهات|doubt|objection|terror|women|violence|علماني)/i.test(t))
    return { persona: "doubts", reason: "keyword: objections", confidence: 0.5 };
  if (/(seeker|بحث|أبحث|compare|مقارنة|truth|حقيقة)/i.test(t))
    return { persona: "seeker", reason: "keyword: seeking", confidence: 0.5 };
  return { persona: "curious", reason: "default", confidence: 0.3 };
}

export const classifyVisitor = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => InputSchema.parse(d))
  .handler(async ({ data }) => {
    // Visitors get the built-in keyword match; the paid model runs for signed-in people only.
    const { userIdFromAuthHeader } = await import("./session.server");
    const userId = await userIdFromAuthHeader(getRequestHeader("authorization"));
    if (!userId) return fallback(data.text);
    const { rateLimit } = await import("./rate-limit.server");
    if (!rateLimit(`persona:${userId}`, 20, 10 * 60_000)) return fallback(data.text);

    const key = process.env["LOVABLE_API_KEY"];
    if (!key) return fallback(data.text);

    const gateway = createLovableAiGatewayProvider(key);
    const model = gateway("google/gemini-2.5-flash-lite");

    try {
      const { output } = await generateText({
        model,
        system: SYSTEM,
        prompt: `Visitor language: ${data.lang ?? "unknown"}\nVisitor text:\n"""${data.text}"""`,
        output: Output.object({ schema: OutputSchema }),
      });
      return {
        persona: output.persona,
        reason: output.reason.slice(0, 200),
        confidence: Math.max(0, Math.min(1, output.confidence)),
      };
    } catch (error) {
      if (NoObjectGeneratedError.isInstance(error)) {
        return fallback(data.text);
      }
      return fallback(data.text);
    }
  });
