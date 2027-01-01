import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { getDay, TOTAL_DAYS } from "@/lib/follow-up-plan";
import { ArrowLeft, ArrowRight, BookOpen, Sparkles, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/new-muslim/day/$day")({
  loader: ({ params }) => {
    const n = parseInt(params.day, 10);
    const lesson = Number.isFinite(n) ? getDay(n) : undefined;
    if (!lesson) throw notFound();
    return { lesson };
  },
  head: ({ params, loaderData }) => {
    const l = loaderData?.lesson;
    const title = l
      ? `اليوم ${l.day}: ${l.ar.title} | خطة ٤٠ يومًا — الفطرة`
      : `اليوم — الفطرة`;
    const desc = l ? l.ar.body.slice(0, 180) : "خطة متابعة المسلم الجديد لمدة ٤٠ يومًا.";
    const phase = l ? Math.min(4, Math.ceil(l.day / 10)) : 1;
    const ogImage = `https://fitrahglobal.lovable.app/og/day-phase-${phase}.jpg?v=fitrah-2027`;
    const url = `/new-muslim/day/${params.day}`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:locale", content: "ar_AR" },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: l ? `اليوم ${l.day} — ${l.ar.title}` : "الفطرة — خطة ٤٠ يومًا" },
        { property: "article:section", content: "خطة المسلم الجديد" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: l
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: l.ar.title,
                description: desc,
                inLanguage: "ar",
                articleSection: "خطة المسلم الجديد",
                isPartOf: { "@type": "Course", name: "خطة 40 يومًا للمسلم الجديد" },
              }),
            },
          ]
        : [],
    };
  },
  errorComponent: ({ error, reset }) => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div>
        <p className="text-destructive mb-4">{error instanceof Error ? error.message : String(error)}</p>
        <button onClick={reset} className="underline">إعادة المحاولة</button>
      </div>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen flex items-center justify-center p-6 text-center">
      <div>
        <p className="mb-4">اليوم غير موجود.</p>
        <Link to="/new-muslim/plan" className="text-gold underline">العودة للخطة</Link>
      </div>
    </div>
  ),
  component: DayPage,
});

function DayPage() {
  const { lesson } = Route.useLoaderData();
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const dir = lang === "ar" ? "rtl" : "ltr";
  const l = lesson[lang];
  const prev = lesson.day > 1 ? lesson.day - 1 : null;
  const next = lesson.day < TOTAL_DAYS ? lesson.day + 1 : null;

  return (
    <div dir={dir} className="min-h-screen bg-background">
      <SiteHeader lang={lang} />
      <main className="pt-24 pb-20">
        <article className="max-w-3xl mx-auto px-5">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/new-muslim/plan"
              className="text-xs text-muted-foreground hover:text-gold inline-flex items-center gap-1.5 font-display"
            >
              <ArrowLeft className={`w-3.5 h-3.5 ${lang === "ar" ? "rotate-180" : ""}`} />
              {lang === "ar" ? "الخطة الكاملة" : "Full plan"}
            </Link>
            <div className="inline-flex rounded-full border border-border overflow-hidden">
              <button
                onClick={() => setLang("ar")}
                className={`px-3 py-1 text-[11px] font-semibold ${lang === "ar" ? "bg-gold-gradient text-primary" : ""}`}
              >
                ع
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-3 py-1 text-[11px] font-semibold ${lang === "en" ? "bg-gold-gradient text-primary" : ""}`}
              >
                EN
              </button>
            </div>
          </div>

          <header className={`text-center mb-8 ${lang === "ar" ? "font-arabic" : "font-display"}`}>
            <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.4em] uppercase text-gold font-display mb-3">
              <Sparkles className="w-3 h-3" />
              {lang === "ar" ? `اليوم ${lesson.day} من ${TOTAL_DAYS}` : `Day ${lesson.day} of ${TOTAL_DAYS}`}
              <span className="opacity-40">•</span>
              {l.focus}
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary text-balance">{l.title}</h1>
            <div className="mx-auto mt-4 h-px w-20 bg-gold-gradient" />
          </header>

          {/* progress */}
          <div className="mb-8">
            <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-gold-gradient transition-all"
                style={{ width: `${(lesson.day / TOTAL_DAYS) * 100}%` }}
              />
            </div>
            <div className="mt-1 text-[10px] text-muted-foreground text-center font-display">
              {Math.round((lesson.day / TOTAL_DAYS) * 100)}%
            </div>
          </div>

          <section className={`space-y-6 ${lang === "ar" ? "font-arabic" : ""}`}>
            <div className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-center gap-2 text-xs text-gold font-display uppercase tracking-widest mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                {lang === "ar" ? "الدرس" : "Lesson"}
              </div>
              <p className="text-lg leading-relaxed text-foreground">{l.body}</p>
            </div>

            <div className="p-6 rounded-2xl bg-gold/5 border border-gold/30">
              <div className="text-xs text-gold font-display uppercase tracking-widest mb-3">
                {lang === "ar" ? "عمل اليوم" : "Today's action"}
              </div>
              <p className="text-foreground font-semibold leading-relaxed">{l.action}</p>
            </div>

            <div className="p-6 rounded-2xl bg-primary text-primary-foreground text-center arabesque-bg">
              <div className="text-xs text-gold font-display uppercase tracking-widest mb-3">
                {lang === "ar" ? "من الوحي" : "From revelation"}
              </div>
              <p
                className={`text-lg leading-[2] ${lang === "ar" ? "font-arabic" : "italic"}`}
                dir={lang === "ar" ? "rtl" : "ltr"}
              >
                {l.verse}
              </p>
            </div>

            {lesson.resource && (
              <a
                href={lesson.resource}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-gold hover:underline"
              >
                <ExternalLink className="w-4 h-4" />
                {lang === "ar" ? "مصدر إضافيّ موثوق" : "Trusted resource"}
              </a>
            )}
          </section>

          {/* nav */}
          <nav className="mt-10 flex items-center justify-between gap-3">
            {prev ? (
              <Link
                to="/new-muslim/day/$day"
                params={{ day: String(prev) }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-border hover:border-gold/60 hover:text-gold transition text-sm"
              >
                <ArrowLeft className={`w-4 h-4 ${lang === "ar" ? "rotate-180" : ""}`} />
                {lang === "ar" ? `اليوم ${prev}` : `Day ${prev}`}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to="/new-muslim/day/$day"
                params={{ day: String(next) }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition text-sm"
              >
                {lang === "ar" ? `اليوم ${next}` : `Day ${next}`}
                <ArrowRight className={`w-4 h-4 ${lang === "ar" ? "rotate-180" : ""}`} />
              </Link>
            ) : (
              <Link
                to="/new-muslim/plan"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition text-sm"
              >
                {lang === "ar" ? "أكملت الرحلة 🌿" : "Journey complete 🌿"}
              </Link>
            )}
          </nav>
        </article>
      </main>
    </div>
  );
}
