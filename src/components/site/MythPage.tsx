import type { ReactNode } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { useRouterState } from "@tanstack/react-router";
import { TrustBar } from "./TrustBar";
import { CitationRow, type CitationProps } from "@/components/site/Citation";
import { AlertTriangle, Check, Link as LinkIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { DEEP_HREFLANGS } from "@/lib/hreflang";

export type MythBlock = {
  myth: string;
  reality: string;
  body: string[]; // paragraphs
  citations?: CitationProps[];
};

type Lang = "ar" | "en" | "es" | "fr" | "de" | "pt" | "ru" | "hi" | "zh" | "ja" | "az" | "tr" | "id" | "ur";

const LABELS: Record<Lang, { myth: string; reality: string; cta: string }> = {
  ar: { myth: "السؤال أو الادعاء", reality: "المناقشة", cta: "عندك سؤال لم يُجَب؟ تواصل معنا" },
  en: { myth: "THE CLAIM", reality: "THE REALITY", cta: "Have an unanswered question? Contact us" },
  es: { myth: "LA AFIRMACIÓN", reality: "LA REALIDAD", cta: "¿Tienes una pregunta sin respuesta? Contáctanos" },
  fr: { myth: "L'AFFIRMATION", reality: "LA RÉALITÉ", cta: "Une question sans réponse ? Contactez-nous" },
  de: { myth: "DIE BEHAUPTUNG", reality: "DIE REALITÄT", cta: "Eine unbeantwortete Frage? Kontaktieren Sie uns" },
  pt: { myth: "A AFIRMAÇÃO", reality: "A REALIDADE", cta: "Tem uma pergunta sem resposta? Fale conosco" },
  ru: { myth: "УТВЕРЖДЕНИЕ", reality: "РЕАЛЬНОСТЬ", cta: "Есть вопрос без ответа? Свяжитесь с нами" },
  hi: { myth: "दावा", reality: "सच्चाई", cta: "कोई अनुत्तरित प्रश्न है? हमसे संपर्क करें" },
  zh: { myth: "常见说法", reality: "事实真相", cta: "还有未解答的问题？联系我们" },
  ja: { myth: "主張", reality: "真実", cta: "未解決の質問がありますか？お問い合わせください" },
  az: { myth: "السؤال أو الادعاء", reality: "المناقشة", cta: "لديك سؤال لم يُجب عنه؟ تواصل معنا" },
  tr: { myth: "İDDİA", reality: "GERÇEK", cta: "Yanıtlanmamış bir sorunuz mu var? Bize ulaşın" },
  id: { myth: "ANGGAPAN", reality: "KENYATAAN", cta: "Masih ada pertanyaan? Hubungi kami" },
  ur: { myth: "دعویٰ", reality: "حقیقت", cta: "کوئی سوال باقی ہے؟ ہم سے رابطہ کریں" },
};

export function MythPage({
  eyebrow,
  title,
  intro,
  blocks,
  closing,
  lang = "ar",
}: {
  eyebrow: string;
  title: string;
  intro: string;
  blocks: MythBlock[];
  closing?: ReactNode;
  lang?: Lang;
}) {
  const isAr = lang === "ar" || lang === "az" || lang === "ur";
  const t = LABELS[lang];
  const font = isAr ? "font-arabic" : "font-display";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const topic = pathname.split("/").filter(Boolean).at(-1);
  const deepTopics = ["women-in-islam", "jihad", "science-quran", "atheism-response"];
  const languageNames: Record<string, string> = { ar: "العربية", en: "English", es: "Español", fr: "Français", de: "Deutsch", pt: "Português", ru: "Русский", hi: "हिन्दी", zh: "中文", ja: "日本語", az: "3araby", tr: "Türkçe", id: "Bahasa Indonesia", ur: "اردو" };

  return (
    <div dir={isAr ? "rtl" : "ltr"} className="min-h-screen bg-background">
      <SiteHeader lang={lang === "ar" ? "ar" : "en"} />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            {eyebrow}
          </div>
          <h1 className={`${font} text-4xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight`}>
            {title}
          </h1>
          <p className={`${font} text-lg text-foreground/75 leading-loose`}>
            {intro}
          </p>
          {topic && deepTopics.includes(topic) && <nav aria-label="Languages" className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-2 text-xs text-gold">
            {DEEP_HREFLANGS.filter((code) => code !== "az").map((code) => <a key={code} href={code === "ar" ? `/${topic}` : `/${code}/${topic}`} lang={code} aria-current={lang === code ? "page" : undefined} className="hover:underline aria-[current=page]:font-bold aria-[current=page]:underline">{languageNames[code]}</a>)}
          </nav>}
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
        </section>

        <section className="max-w-3xl mx-auto space-y-6">
          {blocks.map((b, i) => (
            <article
              key={i}
              className="rounded-3xl border border-border/60 bg-card overflow-hidden shadow-elegant"
            >
              <header className="px-6 md:px-8 pt-6 pb-4 bg-destructive/5 border-b border-destructive/15">
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-9 h-9 rounded-xl bg-destructive/15 text-destructive flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-[10px] tracking-[0.3em] font-display text-destructive uppercase mb-1">
                      {t.myth}
                    </div>
                    <p className={`${font} text-base md:text-lg text-foreground/85 leading-relaxed`}>
                      {b.myth}
                    </p>
                  </div>
                </div>
              </header>
              <div className="px-6 md:px-8 py-6">
                <div className="flex items-start gap-3 mb-4">
                  <span className="shrink-0 w-9 h-9 rounded-xl bg-emerald/15 text-emerald flex items-center justify-center">
                    <Check className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-[10px] tracking-[0.3em] font-display text-emerald uppercase mb-1">
                      {t.reality}
                    </div>
                    <p className={`${font} text-base md:text-lg font-semibold text-primary leading-relaxed`}>
                      {b.reality}
                    </p>
                  </div>
                </div>
                <div className={`${font} text-foreground/75 leading-loose space-y-3 ps-12`}>
                  {b.body.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
                {b.citations && b.citations.length > 0 && (
                  <div className="ps-12">
                    <CitationRow items={b.citations} lang={lang} />
                  </div>
                )}
              </div>
            </article>
          ))}
        </section>

        {closing && (
          <section className="max-w-3xl mx-auto mt-12">{closing}</section>
        )}

        <section className="max-w-3xl mx-auto mt-12 text-center">
          <Link
            to="/contact"
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold/10 ${font} font-semibold transition`}
          >
            <LinkIcon className="w-4 h-4" />
            {t.cta}
          </Link>
        </section>

        <section className="max-w-3xl mx-auto mt-12">
          <TrustBar path={pathname} lang={lang} translationPending={["az", "tr", "id", "ur"].includes(lang)} />
        </section>
      </main>
      <SiteFooter lang={lang === "ar" ? "ar" : "en"} />
    </div>
  );
}
