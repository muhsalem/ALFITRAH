import { ExternalLink, BookOpen, Globe2, Building2, Library } from "lucide-react";

type Lang = "ar" | "en";

type Source = {
  name: { ar: string; en: string };
  url: string;
  desc: { ar: string; en: string };
  tag: { ar: string; en: string };
  icon: React.ComponentType<{ className?: string }>;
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
    icon: BookOpen,
  },
  {
    name: { ar: "منصّة البيّنة — Byenah", en: "Byenah — Al-Bayyinah (Kuwait)" },
    url: "https://byenah.com/ar",
    desc: {
      ar: "منصّة تعريفٍ بالإسلام تابعة للجنة التعريف بالإسلام في الكويت — محتوى تفاعليّ حديث بلغاتٍ متعدّدة.",
      en: "Introduction-to-Islam platform by the Committee for the Introduction of Islam (Kuwait) — modern multilingual content.",
    },
    tag: { ar: "شريك موثوق", en: "Trusted partner" },
    icon: Globe2,
  },
  {
    name: { ar: "لجنة التعريف بالإسلام — EDC", en: "Committee for the Introduction of Islam (EDC)" },
    url: "https://edc.org.kw/",
    desc: {
      ar: "لجنة كويتيّة رسميّة متخصّصة في تعريف غير المسلمين بالإسلام واحتضان المسلمين الجدد منذ عام 1985م.",
      en: "Official Kuwaiti body dedicated to introducing Islam to non-Muslims and supporting new Muslims since 1985.",
    },
    tag: { ar: "مؤسّسة رسميّة", en: "Official body" },
    icon: Building2,
  },
  {

    name: { ar: "مؤسّسة أصول — Osoul Store", en: "Osoul Global Foundation" },
    url: "https://osoulstore.com/ar/book-list/textbook",
    desc: {
      ar: "مكتبة كتب دعويّة معتمدة من مؤسّسة أصول العالميّة — مناهج ومقرّرات للتعريف بالإسلام بلغاتٍ متعدّدة، مطبوعة ورقميّة.",
      en: "Curated dawah textbook library from Osoul Global Foundation — introductory Islamic curricula in multiple languages, print and digital.",
    },
    tag: { ar: "مكتبة مناهج", en: "Textbook library" },
    icon: Library,
  },
];


const T = {
  ar: {
    eyebrow: "مصادر موثوقة",
    title: "شركاؤنا في الدعوة",
    lead: "لا نعمل وحدنا — نُحيلك إلى أعرق المؤسّسات الدعويّة الموثوقة لتجد كلّ ما تحتاج بلغتك.",
    visit: "زُر الموقع",
  },
  en: {
    eyebrow: "TRUSTED SOURCES",
    title: "Our dawah partners",
    lead: "We don't work alone. We point you to the most trusted dawah institutions so you find everything you need in your language.",
    visit: "Visit site",
  },
} as const;

export function TrustedSources({ lang = "ar", compact = false }: { lang?: Lang; compact?: boolean }) {
  const isAr = lang === "ar";
  const t = T[lang];

  return (
    <section
      id="trusted-sources"
      dir={isAr ? "rtl" : "ltr"}
      className={compact ? "py-16 px-6" : "py-24 px-6 bg-muted/30"}
    >
      <div className="max-w-6xl mx-auto">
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

        <div className="grid gap-6 md:grid-cols-3">
          {SOURCES.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-3xl border border-border/60 bg-card p-7 hover:border-gold/50 hover:shadow-elegant transition"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="w-11 h-11 rounded-2xl bg-gold-gradient text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className={`text-[10px] tracking-[0.25em] uppercase text-emerald font-display ${isAr ? "font-arabic tracking-normal" : ""}`}>
                    {s.tag[lang]}
                  </span>
                </div>
                <h3 className={`text-xl font-bold text-primary mb-3 ${isAr ? "font-arabic" : "font-display"}`}>
                  {s.name[lang]}
                </h3>
                <p className={`text-foreground/70 leading-relaxed mb-5 min-h-[6rem] ${isAr ? "font-arabic" : "text-sm"}`}>
                  {s.desc[lang]}
                </p>
                <span className={`inline-flex items-center gap-2 text-gold group-hover:gap-3 transition-all ${isAr ? "font-arabic" : "font-display text-sm"}`}>
                  {t.visit}
                  <ExternalLink className="w-4 h-4" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
