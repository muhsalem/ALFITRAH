import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

type Lang = "ar" | "en";

type SourceType = "global" | "partner" | "official" | "curriculum";

type Source = {
  name: { ar: string; en: string };
  url: string;
  desc: { ar: string; en: string };
  tag: { ar: string; en: string };
  type: SourceType;
};

const SOURCES: Source[] = [
  {
    name: { ar: "IslamHouse — دار الإسلام", en: "IslamHouse" },
    url: "https://islamhouse.com/",
    desc: {
      ar: "أكبر مكتبة دعويّة موثوقة في العالم — كتب، صوتيّات، فيديو، ومقالات بأكثر من 100 لغة. كلّ محتوى مراجَع علميًّا.",
      en: "The world's largest trusted dawah library — books, audio, video, and articles in 100+ languages, scholar-reviewed.",
    },
    tag: { ar: "مكتبة عالميّة", en: "Global library" },
    type: "global",
  },
  {
    name: { ar: "منصّة البيّنة — Byenah", en: "Byenah — Al-Bayyinah (Kuwait)" },
    url: "https://byenah.com/ar",
    desc: {
      ar: "منصّة تعريفٍ بالإسلام تابعة للجنة التعريف بالإسلام في الكويت — محتوى تفاعليّ حديث بلغاتٍ متعدّدة.",
      en: "Introduction-to-Islam platform by the Committee for the Introduction of Islam (Kuwait) — modern multilingual content.",
    },
    tag: { ar: "شريك موثوق", en: "Trusted partner" },
    type: "partner",
  },
  {
    name: { ar: "لجنة التعريف بالإسلام — EDC", en: "Committee for the Introduction of Islam (EDC)" },
    url: "https://edc.org.kw/",
    desc: {
      ar: "لجنة كويتيّة رسميّة متخصّصة في تعريف غير المسلمين بالإسلام واحتضان المسلمين الجدد منذ عام 1985م.",
      en: "Official Kuwaiti body dedicated to introducing Islam to non-Muslims and supporting new Muslims since 1985.",
    },
    tag: { ar: "مؤسّسة رسميّة", en: "Official body" },
    type: "official",
  },
  {
    name: { ar: "مؤسّسة أصول — Osoul Store", en: "Osoul Global Foundation" },
    url: "/osoul-books",
    desc: {
      ar: "مكتبة كتب دعويّة معتمدة من مؤسّسة أصول العالميّة — مناهج ومقرّرات للتعريف بالإسلام بلغاتٍ متعدّدة، مطبوعة ورقميّة.",
      en: "Curated dawah textbook library from Osoul Global Foundation — introductory Islamic curricula in multiple languages, print and digital.",
    },
    tag: { ar: "مكتبة مناهج", en: "Textbook library" },
    type: "curriculum",
  },
];

const TAG_STYLES: Record<SourceType, string> = {
  global: "bg-gold/10 text-gold border-gold/25",
  partner: "bg-emerald/10 text-emerald border-emerald/25",
  official: "bg-primary/10 text-primary border-primary/20",
  curriculum: "bg-accent/40 text-primary border-border",
};

const T = {
  ar: {
    eyebrow: "مصادر موثوقة",
    title: "شركاؤنا في الدعوة",
    lead: "لا نعمل وحدنا — نُحيلك إلى أعرق المؤسّسات الدعويّة الموثوقة لتجد كلّ ما تحتاج بلغتك.",
    domain: "النطاق",
    internal: "محتوى داخليّ",
    external: "رابط خارجيّ",
  },
  en: {
    eyebrow: "TRUSTED SOURCES",
    title: "Our dawah partners",
    lead: "We don't work alone. We point you to the most trusted dawah institutions so you find everything you need in your language.",
    domain: "Source",
    internal: "Internal page",
    external: "External link",
  },
} as const;

function hostOf(url: string): string {
  if (url.startsWith("/")) return url;
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function TrustedSources({ lang = "ar", compact = false }: { lang?: Lang; compact?: boolean }) {
  const isAr = lang === "ar";
  const t = T[lang];

  return (
    <section
      id="trusted-sources"
      dir={isAr ? "rtl" : "ltr"}
      className={compact ? "py-16 px-6" : "py-24 px-6 bg-muted/30"}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-[10px] tracking-[0.4em] font-display text-gold uppercase mb-4">
            {t.eyebrow}
          </div>
          <h2 className={`text-3xl md:text-5xl font-bold text-primary mb-4 ${isAr ? "font-arabic" : "font-display"}`}>
            {t.title}
          </h2>
          <p className={`text-foreground/70 max-w-2xl mx-auto leading-loose ${isAr ? "font-arabic text-lg" : ""}`}>
            {t.lead}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SOURCES.map((s) => {
            const isExternal = /^https?:\/\//i.test(s.url);
            const host = hostOf(s.url);
            const BadgeIcon = isExternal ? ExternalLink : isAr ? ArrowLeft : ArrowRight;
            const badgeLabel = isExternal ? t.external : t.internal;
            const badgeClass = isExternal
              ? "bg-gold/10 text-gold border-gold/25"
              : "bg-emerald/10 text-emerald border-emerald/25";

            return (
              <a
                key={s.url}
                href={s.url}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={`${s.name[lang]} — ${badgeLabel}`}
                className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-elegant"
              >
                <div className="flex justify-between items-start mb-4 gap-2">
                  <span
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border ${TAG_STYLES[s.type]} ${isAr ? "font-arabic" : "font-display tracking-wide"}`}
                  >
                    {s.tag[lang]}
                  </span>
                </div>

                <h3 className={`text-lg font-bold text-primary mb-2 ${isAr ? "font-arabic" : "font-display"}`}>
                  {s.name[lang]}
                </h3>
                <p className={`text-sm text-foreground/70 leading-relaxed flex-grow ${isAr ? "font-arabic" : ""}`}>
                  {s.desc[lang]}
                </p>

                <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between gap-2">
                  <span
                    className="text-xs font-medium text-foreground/50 truncate max-w-[55%]"
                    dir="ltr"
                    title={host}
                  >
                    {host}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[10px] font-bold border ${badgeClass} ${isAr ? "font-arabic" : ""}`}
                  >
                    <BadgeIcon className="w-3 h-3" aria-hidden="true" />
                    <span>{badgeLabel}</span>
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
