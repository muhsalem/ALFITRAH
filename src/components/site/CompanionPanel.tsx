import { Link } from "@tanstack/react-router";
import { Clock, Languages, MessageCircle, ShieldCheck } from "lucide-react";
import {
  COMPANIONS,
  TOPIC_LABEL,
  companionsFor,
  type CompanionTopic,
} from "@/lib/companions";

/**
 * لوحة المرافقة البشريّة: تربط سؤال الزائر بشخص حقيقيّ مسجّل،
 * وتُدرَج مختصرةً داخل صفحات الأسئلة والدعوة.
 */
export function CompanionPanel({
  lang = "ar",
  topic,
  compact = false,
}: {
  lang?: "ar" | "en";
  topic?: CompanionTopic;
  compact?: boolean;
}) {
  const isAr = lang === "ar";
  const list = topic ? companionsFor(topic) : COMPANIONS;
  const people = compact ? list.slice(0, 2) : list;

  return (
    <section
      dir={isAr ? "rtl" : "ltr"}
      className={`px-6 ${compact ? "py-10" : "py-16"} ${isAr ? "font-arabic" : ""}`}
      aria-label={isAr ? "المرافقة البشريّة" : "Human companions"}
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 text-center">
          <div className="text-xs tracking-[0.3em] text-gold uppercase mb-2">
            {isAr ? "لست وحدك" : "You are not alone"}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">
            {isAr ? "تحدَّث إلى إنسان، لا إلى صفحة" : "Talk to a human, not a page"}
          </h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {isAr
              ? "مرافقون معتمدون يجيبون عن سؤالك بلا ضغط ولا التزام. تختار أنت اللغة والوقت، ويمكنك إنهاء المحادثة في أيّ لحظة."
              : "Certified companions answer your question with no pressure and no obligation. You choose the language and the time, and you may stop at any moment."}
          </p>
          {topic && (
            <div className="mt-3 inline-block text-xs rounded-full border border-gold/40 text-gold px-3 py-1">
              {isAr ? TOPIC_LABEL[topic].ar : TOPIC_LABEL[topic].en}
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {people.map((c) => (
            <article
              key={c.id}
              className="rounded-2xl border border-border/60 bg-card/70 p-5 hover:border-gold/50 transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-foreground">
                    {isAr ? c.name.ar : c.name.en}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {isAr ? c.role.ar : c.role.en}
                  </p>
                </div>
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-foreground/75">
                <li className="flex items-center gap-2">
                  <Languages className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  {c.languages.join(" · ")}
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  {isAr ? c.hours.ar : c.hours.en}
                </li>
              </ul>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.topics.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] rounded-full border border-border/60 px-2 py-0.5 text-muted-foreground"
                  >
                    {isAr ? TOPIC_LABEL[t].ar : TOPIC_LABEL[t].en}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/buddy-match"
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient text-white font-bold px-6 py-3 text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            {isAr ? "اطلب مرافقًا الآن" : "Request a companion"}
          </Link>
          <Link
            to="/guidance-session"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 text-gold px-6 py-3 text-sm"
          >
            {isAr ? "احجز جلسة إرشاد" : "Book a guidance session"}
          </Link>
          {compact && (
            <Link
              to="/companions"
              className="inline-flex items-center gap-2 rounded-full border border-border/60 px-6 py-3 text-sm text-muted-foreground hover:text-gold transition"
            >
              {isAr ? "كلّ المرافقين" : "All companions"}
            </Link>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {isAr ? (
            <>
              المرافقة تخضع لسياسة الحماية —{" "}
              <Link to="/safeguarding" className="text-gold hover:underline">
                اقرأها هنا
              </Link>
              .
            </>
          ) : (
            <>
              Companionship follows our safeguarding policy —{" "}
              <Link to="/safeguarding" className="text-gold hover:underline">
                read it here
              </Link>
              .
            </>
          )}
        </p>
      </div>
    </section>
  );
}
