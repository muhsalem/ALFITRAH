import { Link } from "@tanstack/react-router";
import { BadgeCheck, CalendarDays, Clock, Languages, MessageCircle, ShieldCheck } from "lucide-react";
import { COMPANIONS, companionsFor, type CompanionTopic } from "@/lib/companions";
import {
  COMPANION_LOCALES,
  TOPIC_I18N,
  tc,
  type CompanionLocale,
} from "@/lib/companions-i18n";

/**
 * لوحة المرافقة البشريّة بأيّ من اثنتي عشرة لغة.
 * تعرض المرافقين الموثّقين إن وُجدوا، وإلّا صرّحت بأنّ الأسماء لم تُنشر بعد.
 */
export function CompanionPanel({
  lang = "ar",
  topic,
  compact = false,
}: {
  lang?: CompanionLocale;
  topic?: CompanionTopic;
  compact?: boolean;
}) {
  const locale: CompanionLocale = lang;
  const dir = COMPANION_LOCALES.find((l) => l.id === locale)?.dir ?? "ltr";
  const isAr = locale === "ar";
  const nameLang = isAr ? "ar" : "en";
  const list = topic ? companionsFor(topic) : COMPANIONS;
  const people = compact ? list.slice(0, 2) : list;

  return (
    <section
      dir={dir}
      className={`px-6 ${compact ? "py-10" : "py-16"} ${isAr ? "font-arabic" : ""}`}
      aria-label={tc("pageTitle", locale)}
    >
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 text-center">
          <div className="text-xs tracking-[0.3em] text-gold uppercase mb-2">{tc("eyebrow", locale)}</div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">{tc("heading", locale)}</h2>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {tc("sub", locale)}
          </p>
          {topic && (
            <div className="mt-3 inline-block text-xs rounded-full border border-gold/40 text-gold px-3 py-1">
              {TOPIC_I18N[topic][locale]}
            </div>
          )}
        </div>

        {people.length === 0 && (
          <p className="max-w-2xl mx-auto rounded-2xl border border-border/60 bg-card/70 p-5 text-center text-sm text-foreground/80 leading-relaxed">
            {tc("none", locale)}
            <span className="mt-2 block text-xs text-muted-foreground">{tc("noFatwa", locale)}</span>
          </p>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          {people.map((c) => (
            <article
              key={c.id}
              className="rounded-2xl border border-border/60 bg-card/70 p-5 hover:border-gold/50 transition"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-foreground">{c.name[nameLang]}</h3>
                  <p className="text-xs text-muted-foreground">{c.role[nameLang]}</p>
                </div>
                <ShieldCheck className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-foreground/75">
                <li className="flex items-center gap-2">
                  <Languages className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span className="sr-only">{tc("languages", locale)}: </span>
                  {c.languages.join(" · ")}
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                  <span className="sr-only">{tc("hours", locale)}: </span>
                  {c.hours[nameLang]}
                </li>
              </ul>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {c.topics.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] rounded-full border border-border/60 px-2 py-0.5 text-muted-foreground"
                  >
                    {TOPIC_I18N[t][locale]}
                  </span>
                ))}
              </div>

              {/* شارة ثقة المرافق */}
              <div className="mt-4 rounded-xl border border-gold/25 bg-gold/5 p-3 text-[11px] text-foreground/80 space-y-1">
                {c.verifiedBy && (
                  <div className="flex items-center gap-1.5">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald" aria-hidden="true" />
                    <span>
                      {tc("verifiedBy", locale)}: {c.verifiedBy[nameLang]}
                    </span>
                  </div>
                )}
                {c.verifiedAt && (
                  <div className="flex items-center gap-1.5">
                    <CalendarDays className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    <span>
                      {tc("verifiedAt", locale)}: <span dir="ltr">{c.verifiedAt}</span>
                    </span>
                  </div>
                )}
                {c.safeguarded && (
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald" aria-hidden="true" />
                    <span>{tc("safeguardCheck", locale)}</span>
                  </div>
                )}
                <p className="text-muted-foreground">{tc("noFatwa", locale)}</p>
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
            {tc("request", locale)}
          </Link>
          <Link
            to="/guidance-session"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 text-gold px-6 py-3 text-sm"
          >
            {tc("book", locale)}
          </Link>
          {compact && people.length > 0 && (
            <Link
              to="/companions"
              className="inline-flex items-center gap-2 rounded-full border border-border/60 px-6 py-3 text-sm text-muted-foreground hover:text-gold transition"
            >
              {tc("all", locale)}
            </Link>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {tc("safeguarding", locale)}{" "}
          <Link to="/safeguarding" className="text-gold hover:underline">
            /safeguarding
          </Link>
        </p>
      </div>
    </section>
  );
}
