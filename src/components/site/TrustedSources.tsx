import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Loader2,
  Quote,
  Target,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { checkLink } from "@/lib/link-check.functions";

type LinkStatus =
  | { state: "checking" }
  | { state: "ok"; code?: number }
  | { state: "broken"; code?: number; error?: string };

type Lang = "ar" | "en";

type SourceType = "global" | "external" | "official" | "curriculum";

type Source = {
  name: { ar: string; en: string };
  url: string;
  desc: { ar: string; en: string };
  tag: { ar: string; en: string };
  type: SourceType;
  summary: { ar: string; en: string };
  scope: { ar: string[]; en: string[] };
  citation: { ar: string; en: string };
};

const SOURCES: Source[] = [
  {
    name: { ar: "IslamHouse — دار الإسلام", en: "IslamHouse" },
    url: "https://islamhouse.com/",
    desc: {
      ar: "مكتبة رقمية متعددة اللغات تضم كتبًا وصوتيات ومقاطع ومقالات؛ تحقق من مؤلف ومراجعة كل مادة في مصدرها.",
      en: "A multilingual digital library of books, audio, videos and articles. Check the authorship and review information of each resource at its source.",
    },
    tag: { ar: "مكتبة عالميّة", en: "Global library" },
    type: "global",
    summary: {
      ar: "تضم مواد للتعرّف على الإسلام وترجمات لمعاني القرآن والسيرة والفقه؛ حالة مراجعة كل مادة تُتحقق من ناشرها.",
      en: "Offers introductory resources, Quran meaning translations, seerah and fiqh. Verify each resource’s review status with its publisher.",
    },
    scope: {
      ar: [
        "ترجمات معاني القرآن وتفاسير مُيسّرة",
        "مقارنة الأديان وشُبهات غير المسلمين",
        "كتب المسلم الجديد بلغته الأمّ",
      ],
      en: [
        "Qur'an translations and simplified tafsir",
        "Comparative religion and non-Muslim doubts",
        "New-Muslim starter books in native languages",
      ],
    },
    citation: {
      ar: "IslamHouse.com — مكتبة دار الإسلام الرقميّة (تاريخ الوصول محفوظ في ذيل كلّ مادّة).",
      en: "IslamHouse.com — Digital library of Dar-us-Salam (access date preserved on each item).",
    },
  },
  {
    name: { ar: "Byenah — منصة خارجية", en: "Byenah — external platform" },
    url: "https://byenah.com/ar",
    desc: {
      ar: "منصّة تعريفٍ بالإسلام تابعة للجنة التعريف بالإسلام في الكويت — محتوى تفاعليّ حديث بلغاتٍ متعدّدة.",
      en: "Introduction-to-Islam platform by the Committee for the Introduction of Islam (Kuwait) — modern multilingual content.",
    },
    tag: { ar: "مصدر خارجي", en: "External resource" },
    type: "external",
    summary: {
      ar: "منصّة معاصرة تُقدّم الإسلام بأسلوب قصصيّ تفاعليّ لغير المسلمين، مع مسارات موجّهة لكلّ خلفيّة دينيّة.",
      en: "A modern platform introducing Islam through interactive storytelling, with tailored tracks for each religious background.",
    },
    scope: {
      ar: [
        "الانطباع الأوّل عن الإسلام لغير المسلمين",
        "مسارات موجّهة (مسيحيّ / لا دينيّ / …)",
        "استشارة دعويّة مباشرة",
      ],
      en: [
        "First impression of Islam for non-Muslims",
        "Guided paths (Christian / atheist / …)",
        "Direct one-to-one dawah counseling",
      ],
    },
    citation: {
      ar: "Byenah.com — منصة خارجية للتعريف بالإسلام؛ لا توجد هنا شراكة موثّقة.",
      en: "Byenah.com — external Islamic introduction platform; no documented partnership is claimed here.",
    },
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
    summary: {
      ar: "أعرق لجنة دعويّة رسميّة في الخليج، بسجلٍّ يزيد على 40 سنة من الاحتضان المؤسّسي للمسلمين الجدد وبرامج التعريف الميدانيّة.",
      en: "The Gulf's most established official dawah committee, with 40+ years of institutional support for new Muslims and field programs.",
    },
    scope: {
      ar: [
        "احتضان المسلم الجديد وتأهيله عمليًّا",
        "برامج تعريف رسميّة معتمدة",
        "إحصائيّات وتقارير موثّقة",
      ],
      en: [
        "Practical onboarding of new Muslims",
        "Accredited official introduction programs",
        "Documented statistics and reports",
      ],
    },
    citation: {
      ar: "لجنة التعريف بالإسلام — الكويت، edc.org.kw، تأسّست 1985م.",
      en: "Committee for the Introduction of Islam — Kuwait, edc.org.kw, established 1985.",
    },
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
    summary: {
      ar: "مؤسّسة عالميّة متخصّصة في المناهج والمقرّرات المطبوعة للتعريف بالإسلام، بتحرير علميّ وتصميم احترافيّ يصلح للفصول الدراسيّة.",
      en: "A global foundation specialized in printed introduction-to-Islam curricula, with scholarly editing and classroom-ready design.",
    },
    scope: {
      ar: [
        "مناهج منظّمة للمسلم الجديد",
        "كتب هدايا مطبوعة للمراكز الإسلاميّة",
        "مقرّرات دراسيّة للأطفال والكبار",
      ],
      en: [
        "Structured curricula for new Muslims",
        "Printed gift books for Islamic centers",
        "Study curricula for children and adults",
      ],
    },
    citation: {
      ar: "Osoul Global Foundation — osoulstore.com، قائمة المقرّرات المعتمدة.",
      en: "Osoul Global Foundation — osoulstore.com, accredited textbook list.",
    },
  },
];

const TAG_STYLES: Record<SourceType, string> = {
  global: "bg-gold/10 text-gold border-gold/25",
  external: "bg-emerald/10 text-emerald border-emerald/25",
  official: "bg-primary/10 text-primary border-primary/20",
  curriculum: "bg-accent/40 text-primary border-border",
};

const T = {
  ar: {
    eyebrow: "مصادر موثوقة",
    title: "مصادر خارجية للتعرّف على الإسلام",
    lead: "روابط للاستفادة والبحث؛ إدراج جهة لا يعني شراكة معها أو إشرافها على الفطرة أو اعتمادها لمحتوانا.",
    internal: "محتوى داخليّ",
    external: "رابط خارجيّ",
    summary: "ملخّص المصدر",
    scope: "نطاق الاستخدام المقترح",
    citation: "التوثيق والاقتباس",
    visit: "زُر المصدر",
    visitExternal: "فتح في نافذة جديدة",
    close: "إغلاق",
    copy: "نسخ الاقتباس",
    copied: "تم النسخ",
    checking: "جارٍ التحقّق…",
    reachable: "الرابط متاح",
    unreachable: "الرابط غير متاح حاليًّا",
    unreachableDesc:
      "تعذّر الوصول إلى هذا المصدر الآن. قد تكون المشكلة مؤقّتة أو أنّ الموقع محجوب في بلدك — جرّب لاحقًا أو تواصل معنا للإبلاغ.",
    recheck: "إعادة الفحص",
  },
  en: {
    eyebrow: "TRUSTED SOURCES",
    title: "External resources about Islam",
    lead: "Resources for further reading. Listing an organization does not imply a partnership, supervision of Al-Fitrah, or approval of our content.",
    internal: "Internal page",
    external: "External link",
    summary: "Source summary",
    scope: "Suggested use",
    citation: "Citation",
    visit: "Visit source",
    visitExternal: "Open in new tab",
    close: "Close",
    copy: "Copy citation",
    copied: "Copied",
    checking: "Checking…",
    reachable: "Link is reachable",
    unreachable: "Link is currently unreachable",
    unreachableDesc:
      "We couldn't reach this source right now. It may be temporary or blocked in your region — try again later or let us know.",
    recheck: "Re-check",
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
  const [active, setActive] = useState<Source | null>(null);
  const [copied, setCopied] = useState(false);
  const [statuses, setStatuses] = useState<Record<string, LinkStatus>>({});
  const checkLinkFn = useServerFn(checkLink);

  const runCheck = async (url: string) => {
    if (!/^https?:\/\//i.test(url)) {
      setStatuses((prev) => ({ ...prev, [url]: { state: "ok" } }));
      return;
    }
    setStatuses((prev) => ({ ...prev, [url]: { state: "checking" } }));
    try {
      const res = await checkLinkFn({ data: { url } });
      setStatuses((prev) => ({
        ...prev,
        [url]: res.ok
          ? { state: "ok", code: res.status }
          : { state: "broken", code: res.status, error: (res as { error?: string }).error },
      }));
    } catch (err) {
      setStatuses((prev) => ({
        ...prev,
        [url]: { state: "broken", error: err instanceof Error ? err.message : "unknown" },
      }));
    }
  };

  useEffect(() => {
    SOURCES.forEach((s) => runCheck(s.url));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCopy = async () => {
    if (!active) return;
    try {
      await navigator.clipboard.writeText(active.citation[lang]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* no-op */
    }
  };

  const activeIsExternal = active ? /^https?:\/\//i.test(active.url) : false;
  const activeStatus = active ? statuses[active.url] : undefined;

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
              <button
                key={s.url}
                type="button"
                onClick={() => setActive(s)}
                aria-label={`${s.name[lang]} — ${t.summary}`}
                className="group relative flex flex-col text-start rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-elegant focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                <div className="flex justify-between items-start mb-4 gap-2">
                  <span
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border ${TAG_STYLES[s.type]} ${isAr ? "font-arabic" : "font-display tracking-wide"}`}
                  >
                    {s.tag[lang]}
                  </span>
                  {(() => {
                    const st = statuses[s.url];
                    if (!st || !isExternal) return null;
                    if (st.state === "checking") {
                      return (
                        <span
                          className="inline-flex items-center gap-1 text-[10px] text-foreground/50"
                          title={t.checking}
                        >
                          <Loader2 className="w-3 h-3 animate-spin" />
                        </span>
                      );
                    }
                    if (st.state === "broken") {
                      return (
                        <span
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border bg-destructive/10 text-destructive border-destructive/30 text-[10px] font-bold ${isAr ? "font-arabic" : ""}`}
                          title={t.unreachable}
                        >
                          <AlertTriangle className="w-3 h-3" />
                          <span>{t.unreachable}</span>
                        </span>
                      );
                    }
                    return (
                      <span
                        className="inline-flex items-center text-emerald/80"
                        title={t.reachable}
                        aria-label={t.reachable}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                    );
                  })()}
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
              </button>
            );
          })}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent
          dir={isAr ? "rtl" : "ltr"}
          className="max-w-lg"
        >
          {active && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border ${TAG_STYLES[active.type]} ${isAr ? "font-arabic" : "font-display tracking-wide"}`}
                  >
                    {active.tag[lang]}
                  </span>
                  <span className="text-xs text-foreground/50" dir="ltr">
                    {hostOf(active.url)}
                  </span>
                </div>
                <DialogTitle className={`${isAr ? "font-arabic text-start" : "font-display"} text-xl text-primary`}>
                  {active.name[lang]}
                </DialogTitle>
                <DialogDescription className={`${isAr ? "font-arabic text-start" : ""} leading-relaxed`}>
                  {active.summary[lang]}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-5 py-2">
                {activeIsExternal && activeStatus?.state === "broken" && (
                  <div
                    className={`rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive ${isAr ? "font-arabic text-start" : ""}`}
                    role="alert"
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                      <div className="flex-1">
                        <div className="font-semibold">
                          {t.unreachable}
                          {activeStatus.code ? ` (HTTP ${activeStatus.code})` : ""}
                        </div>
                        <p className="text-xs mt-1 opacity-90 leading-relaxed">{t.unreachableDesc}</p>
                        <button
                          type="button"
                          onClick={() => active && runCheck(active.url)}
                          className={`mt-2 inline-flex items-center gap-1.5 text-xs font-semibold underline hover:no-underline ${isAr ? "font-arabic" : ""}`}
                        >
                          <Loader2 className="w-3 h-3" />
                          {t.recheck}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
                {activeIsExternal && activeStatus?.state === "checking" && (
                  <div
                    className={`rounded-lg border border-border bg-muted/40 p-3 text-xs text-foreground/70 flex items-center gap-2 ${isAr ? "font-arabic text-start" : ""}`}
                  >
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {t.checking}
                  </div>
                )}

                <div>
                  <div className={`flex items-center gap-2 mb-2 text-sm font-semibold text-primary ${isAr ? "font-arabic" : "font-display"}`}>
                    <Target className="w-4 h-4 text-gold" />
                    {t.scope}
                  </div>
                  <ul className={`space-y-1.5 text-sm text-foreground/80 ${isAr ? "font-arabic" : ""}`}>
                    {active.scope[lang].map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 w-1 h-1 rounded-full bg-gold shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className={`flex items-center gap-2 mb-2 text-sm font-semibold text-primary ${isAr ? "font-arabic" : "font-display"}`}>
                    <Quote className="w-4 h-4 text-gold" />
                    {t.citation}
                  </div>
                  <div className={`rounded-lg border border-border bg-muted/40 p-3 text-sm text-foreground/80 leading-relaxed ${isAr ? "font-arabic" : ""}`}>
                    {active.citation[lang]}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`mt-2 inline-flex items-center gap-1.5 text-xs text-gold hover:underline ${isAr ? "font-arabic" : ""}`}
                  >
                    <FileText className="w-3 h-3" />
                    {copied ? t.copied : t.copy}
                  </button>
                </div>
              </div>

              <DialogFooter className="gap-2 sm:gap-2">
                <Button
                  variant="outline"
                  onClick={() => setActive(null)}
                  className={isAr ? "font-arabic" : ""}
                >
                  {t.close}
                </Button>
                <Button
                  asChild
                  className={`bg-gold-gradient text-white hover:opacity-90 ${isAr ? "font-arabic" : ""}`}
                >
                  <a
                    href={active.url}
                    target={activeIsExternal ? "_blank" : undefined}
                    rel={activeIsExternal ? "noopener noreferrer" : undefined}
                  >
                    <ExternalLink className="w-4 h-4 mx-1" />
                    {activeIsExternal ? t.visitExternal : t.visit}
                  </a>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
