import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FollowUpReminders } from "@/components/site/FollowUpReminders";
import { FOLLOW_UP_PLAN, TOTAL_DAYS } from "@/lib/follow-up-plan";
import { subscribeFollowUp } from "@/lib/follow-up.functions";
import { Sparkles, Calendar, Mail, Check } from "lucide-react";

export const Route = createFileRoute("/new-muslim/plan")({
  head: () => ({
    meta: [
      { title: "خطة متابعة المسلم الجديد — 40 يومًا | الفطرة" },
      {
        name: "description",
        content:
          "برنامج مجانيّ لمتابعة المسلم الجديد لمدة 40 يومًا: درس يوميّ قصير، عمل عمليّ، وآية أو حديث — بالعربية والإنجليزية.",
      },
      { property: "og:title", content: "خطة 40 يومًا للمسلم الجديد | الفطرة" },
      {
        property: "og:description",
        content: "احتضان يوميّ للمسلم الجديد — درس، عمل، وذكر لله كلّ يوم لأربعين يومًا.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/new-muslim/plan" },
      { property: "og:locale", content: "ar_AR" },
      { property: "og:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "الفطرة — خطة 40 يومًا للمسلم الجديد" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "خطة 40 يومًا للمسلم الجديد | الفطرة" },
      { name: "twitter:description", content: "درس يوميّ قصير، عمل عمليّ، وآية أو حديث — لأربعين يومًا." },
      { name: "twitter:image", content: "https://fitrahglobal.lovable.app/og-image-ar.jpg?v=fitrah-2027" },
    ],
    links: [{ rel: "canonical", href: "/new-muslim/plan" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Course",
          name: "خطة 40 يومًا للمسلم الجديد",
          description: "برنامج متابعة يومي لمدة 40 يومًا.",
          inLanguage: ["ar", "en"],
          provider: { "@type": "Organization", name: "Al-Fitrah — الفطرة" },
          hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT10M" },
        }),
      },
    ],
  }),
  component: PlanPage,
});

function PlanPage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div dir={dir} className="min-h-screen bg-background">
      <SiteHeader lang={lang} />
      <main className="pt-24 pb-20">
        <section className="max-w-5xl mx-auto px-5">
          {/* language switch */}
          <div className="flex justify-end mb-6">
            <div className="inline-flex rounded-full border border-border overflow-hidden">
              <button
                onClick={() => setLang("ar")}
                className={`px-4 py-1.5 text-xs font-semibold transition ${lang === "ar" ? "bg-gold-gradient text-primary" : "hover:bg-secondary"}`}
              >
                العربية
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-4 py-1.5 text-xs font-semibold transition ${lang === "en" ? "bg-gold-gradient text-primary" : "hover:bg-secondary"}`}
              >
                English
              </button>
            </div>
          </div>

          <header className={`text-center mb-10 ${lang === "ar" ? "font-arabic" : "font-display"}`}>
            <div className="inline-flex items-center gap-2 text-xs tracking-[0.4em] text-gold uppercase mb-3 font-display">
              <Sparkles className="w-3.5 h-3.5" />
              {lang === "ar" ? "٤٠ يومًا معك" : "40 days with you"}
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-primary mb-3 text-balance">
              {lang === "ar"
                ? "خطة متابعة المسلم الجديد"
                : "New Muslim Follow-Up Plan"}
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {lang === "ar"
                ? "درس قصير يوميًّا، عمل عمليّ واحد، وآية أو حديث. نمشي معك ٤٠ يومًا حتى تثبت قدمك."
                : "One short lesson a day, one practical action, one verse or hadith. We walk with you for 40 days until your steps are firm."}
            </p>
            <div className="mx-auto mt-5 h-px w-24 bg-gold-gradient" />
          </header>

          <SubscribeCard lang={lang} />

          <div className="mt-8">
            <FollowUpReminders lang={lang} />
          </div>

          <div className="mt-14 grid gap-3 md:grid-cols-2">
            {FOLLOW_UP_PLAN.map((d) => {
              const l = d[lang];
              return (
                <Link
                  key={d.day}
                  to="/new-muslim/day/$day"
                  params={{ day: String(d.day) }}
                  className="group flex items-start gap-4 p-4 rounded-2xl border border-border hover:border-gold/60 hover:shadow-glow bg-card transition"
                >
                  <div className="shrink-0 w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center text-primary font-bold">
                    {d.day}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] tracking-widest text-gold font-display uppercase mb-1">
                      {l.focus}
                    </div>
                    <div
                      className={`font-bold text-primary group-hover:text-gold transition ${lang === "ar" ? "font-arabic" : ""}`}
                    >
                      {l.title}
                    </div>
                    <div
                      className={`text-xs text-muted-foreground mt-1 line-clamp-2 ${lang === "ar" ? "font-arabic" : ""}`}
                    >
                      {l.body}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            {lang === "ar"
              ? `المجموع: ${TOTAL_DAYS} يومًا • مجّانيّ تمامًا • يمكنك التوقّف متى شئت`
              : `Total: ${TOTAL_DAYS} days • completely free • pause anytime`}
          </p>
        </section>
      </main>
    </div>
  );
}

function SubscribeCard({ lang }: { lang: "ar" | "en" }) {
  const subscribe = useServerFn(subscribeFollowUp);
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [token, setToken] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setStatus("loading");
    try {
      const r = await subscribe({
        data: {
          email: String(fd.get("email") ?? ""),
          name: String(fd.get("name") ?? ""),
          lang,
          website: String(fd.get("website") ?? ""),
        },
      });
      if ("token" in r && r.token) setToken(r.token);
      setStatus("ok");
    } catch (err) {
      console.error(err);
      setStatus("err");
    }
  }

  const L =
    lang === "ar"
      ? {
          title: "تابعني ٤٠ يومًا",
          sub: "أدخل بريدك — سنسجّل رحلتك ونرسل لك درس اليوم يوميًّا حالما يجهز نظام البريد.",
          name: "اسمك (اختياري)",
          email: "بريدك الإلكتروني",
          send: "ابدأ الرحلة",
          sending: "جارٍ التسجيل…",
          ok: "تم التسجيل! رحلتك بدأت 🌿",
          okNote: "احتفظ برابط الإدارة أدناه — يمكنك إيقاف الرسائل أو إلغاء الاشتراك في أيّ وقت.",
          err: "تعذّر التسجيل. حاول لاحقًا.",
          manage: "رابط الإدارة الشخصيّ:",
          note: "الإرسال اليوميّ يبدأ عند تفعيل بنية البريد. حتى ذلك الحين، يمكنك متابعة الدروس هنا يدويًّا.",
        }
      : {
          title: "Follow me for 40 days",
          sub: "Enter your email — we will record your journey and send you the daily lesson once email is enabled.",
          name: "Your name (optional)",
          email: "Your email",
          send: "Start the journey",
          sending: "Enrolling…",
          ok: "Enrolled! Your journey has begun 🌿",
          okNote: "Keep the manage link below — you can pause or unsubscribe anytime.",
          err: "Could not enroll. Try again later.",
          manage: "Your personal manage link:",
          note: "Daily email sending starts once email infrastructure is set up. Until then, follow lessons here manually.",
        };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gold/30 bg-primary text-primary-foreground p-6 md:p-10 arabesque-bg">
      <div className={`grid md:grid-cols-2 gap-8 items-center ${lang === "ar" ? "font-arabic" : ""}`}>
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] tracking-widest text-gold uppercase font-display mb-2">
            <Calendar className="w-3.5 h-3.5" />
            {lang === "ar" ? "برنامج ٤٠ يومًا" : "40-Day Program"}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">{L.title}</h2>
          <p className="text-white/70 text-sm leading-relaxed">{L.sub}</p>
          <p className="mt-3 text-xs text-gold/80">{L.note}</p>
        </div>

        {status === "ok" ? (
          <div className="bg-white/10 rounded-2xl p-5 backdrop-blur">
            <div className="flex items-center gap-2 text-gold font-bold mb-2">
              <Check className="w-5 h-5" /> {L.ok}
            </div>
            <p className="text-white/75 text-sm">{L.okNote}</p>
            {token && (
              <div className="mt-3 text-xs">
                <div className="text-white/60 mb-1">{L.manage}</div>
                <Link
                  to="/new-muslim/manage"
                  search={{ token }}
                  className="block truncate text-gold underline decoration-dotted"
                  dir="ltr"
                >
                  /new-muslim/manage?token={token.slice(0, 12)}…
                </Link>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
            <input
              name="name"
              maxLength={120}
              placeholder={L.name}
              className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-gold/60"
            />
            <div className="relative">
              <Mail className={`absolute top-1/2 -translate-y-1/2 ${lang === "ar" ? "left-3" : "right-3"} w-4 h-4 text-white/50`} />
              <input
                required
                type="email"
                name="email"
                maxLength={255}
                placeholder={L.email}
                dir="ltr"
                className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-gold/60"
              />
            </div>
            <button
              disabled={status === "loading"}
              className="w-full px-6 py-3 rounded-full bg-gold-gradient text-primary font-bold hover:shadow-glow transition disabled:opacity-60"
            >
              {status === "loading" ? L.sending : L.send}
            </button>
            {status === "err" && <p className="text-sm text-red-300">{L.err}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
