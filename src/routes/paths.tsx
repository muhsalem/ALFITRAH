import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

/**
 * لوحة مسارات الدعوة: أربع مراحل من «غير مسلم» إلى «ممارس»،
 * لكلّ مرحلة سؤالها المحوريّ، ومحتوى مرتبط، وخطوة عمليّة.
 */

type Item = { ar: string; en: string; href: string };

type PathStage = {
  id: string;
  ar: string;
  en: string;
  question: string;
  questionEn: string;
  action: string;
  actionEn: string;
  items: Item[];
};

const PATHS: PathStage[] = [
  {
    id: "non-muslim",
    ar: "غير مسلم — أستكشف",
    en: "Exploring Islam",
    question: "ما الإسلام أصلًا، ولماذا أصدّقه؟",
    questionEn: "What is Islam, and why believe it?",
    action: "اقرأ «الإسلام في ١٠ دقائق»، ثم اكتب سؤالك الأصعب.",
    actionEn: "Read “Islam in 10 minutes”, then write down your hardest question.",
    items: [
      { ar: "الإسلام في ١٠ دقائق", en: "Islam in 10 minutes", href: "/islam-10" },
      { ar: "أسئلة وشُبهات", en: "Questions & objections", href: "/questions" },
      { ar: "فهرس الشبهات", en: "Objections index", href: "/objections" },
      { ar: "قصص من اهتدى", en: "Convert stories", href: "/stories" },
      { ar: "القرآن لأوّل مرّة", en: "Quran for the first time", href: "/quran-first-time" },
      { ar: "تحدَّث إلى مرافق", en: "Talk to a companion", href: "/companions" },
    ],
  },
  {
    id: "convinced",
    ar: "مقتنع — على عتبة الشهادة",
    en: "Convinced — at the threshold",
    question: "كيف أُسلم عمليًّا، وماذا يتغيّر في حياتي؟",
    questionEn: "How do I actually become Muslim, and what changes?",
    action: "افهم الشهادة ومعناها، ثم رتّب أوّل ٧ أيّام.",
    actionEn: "Understand the shahada, then plan your first 7 days.",
    items: [
      { ar: "أين أنت الآن؟", en: "Where are you now?", href: "/where-are-you" },
      { ar: "دليل المسلم الجديد", en: "New Muslim hub", href: "/new-muslim-hub" },
      { ar: "كيف أخبر أهلي؟", en: "Telling my family", href: "/tell-family" },
      { ar: "مخاوف قبل الشهادة", en: "Pre-shahada concerns", href: "/faq-non-muslims" },
      { ar: "جلسة إرشاد", en: "Guidance session", href: "/guidance-session" },
    ],
  },
  {
    id: "new-muslim",
    ar: "مسلم جديد — أوّل سنة",
    en: "New Muslim — first year",
    question: "ما الأساسيّات التي أتعلّمها الآن؟",
    questionEn: "What are the basics I need now?",
    action: "صلِّ فرضًا واحدًا اليوم، وتعلَّم الوضوء.",
    actionEn: "Pray one prayer today, and learn wudu.",
    items: [
      { ar: "الصلاة والوضوء", en: "Prayer & wudu", href: "/prayer" },
      { ar: "الطهارة", en: "Purity", href: "/taharah" },
      { ar: "الصيام ورمضان", en: "Fasting & Ramadan", href: "/fasting" },
      { ar: "الزكاة", en: "Zakat", href: "/zakat" },
      { ar: "السيرة النبويّة", en: "Life of the Prophet ﷺ", href: "/seerah" },
      { ar: "المعجم الإسلاميّ", en: "Islamic glossary", href: "/glossary" },
    ],
  },
  {
    id: "hesitant",
    ar: "متردّد أو مبتعد",
    en: "Hesitant or distant",
    question: "كيف أعود بعد انقطاع أو فتور؟",
    questionEn: "How do I come back after drifting?",
    action: "اختر معصيةً تتركها وطاعةً تبدأ بها — اليوم فقط.",
    actionEn: "Pick one thing to leave and one to start — just for today.",
    items: [
      { ar: "عودة إلى الله", en: "Return to Allah", href: "/return-to-allah" },
      { ar: "بوّابة التأمل", en: "Reflection portal", href: "/reflect" },
      { ar: "برنامج «أثبت»", en: "Steadfast programme", href: "/steadfast" },
      { ar: "أبحث عن معنى", en: "Seeking meaning", href: "/seeking-meaning" },
      { ar: "الأخلاق", en: "Character", href: "/akhlaq" },
    ],
  },
  {
    id: "practising",
    ar: "ممارس — أنفع غيري",
    en: "Practising — helping others",
    question: "كيف أنقل ما تعلّمته لغيري؟",
    questionEn: "How do I pass this on?",
    action: "ادعُ شخصًا واحدًا هذا الأسبوع، أو أهدِ صندوقًا لمسلم جديد.",
    actionEn: "Invite one person this week, or gift a New Muslim box.",
    items: [
      { ar: "دليل الداعية", en: "Dawah playbook", href: "/playbook" },
      { ar: "أهدِ صندوق المسلم الجديد", en: "Gift a New Muslim box", href: "/gift-send" },
      { ar: "كن مرافقًا", en: "Become a companion", href: "/buddy-match" },
      { ar: "وقف وصدقة جارية", en: "Waqf & ongoing charity", href: "/waqf" },
      { ar: "الموارد", en: "Resources", href: "/resources" },
    ],
  },
];

export const Route = createFileRoute("/paths")({
  head: () => ({
    meta: [
      { title: "لوحة مسارات الدعوة — من الاستكشاف إلى الممارسة · البيّنة" },
      {
        name: "description",
        content:
          "خمس مراحل واضحة: غير مسلم، مقتنع، مسلم جديد، متردّد، ممارس — لكلّ مرحلة سؤالها ومحتواها وخطوتها العمليّة.",
      },
      { property: "og:title", content: "لوحة مسارات الدعوة — البيّنة" },
      { property: "og:description", content: "اعرف مرحلتك، ثم امشِ خطوةً واحدة في كلّ مرّة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/paths" }],
  }),
  component: PathsPage,
});

function PathsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-12 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">DAWAH PATHS</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">لوحة مسارات الدعوة</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          من أوّل سؤال إلى أن تصير أنت من يدلّ غيره — كلّ مرحلة ومحتواها وخطوتها.
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-14">
        <ol className="space-y-6">
          {PATHS.map((p, i) => (
            <li key={p.id}>
              <article className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 hover:border-gold/50 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-gold-gradient text-white grid place-items-center text-sm font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <h2 className="font-arabic text-xl md:text-2xl font-bold text-primary">{p.ar}</h2>
                    <p className="text-xs text-muted-foreground" dir="ltr">
                      {p.en}
                    </p>
                  </div>
                </div>

                <p className="font-arabic text-foreground/85 leading-loose mb-1">
                  السؤال المحوريّ: <span className="text-gold">{p.question}</span>
                </p>
                <p className="text-xs text-muted-foreground mb-4" dir="ltr">
                  {p.questionEn}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.items.map((it) => (
                    <Link
                      key={it.href}
                      to={it.href}
                      className="rounded-full border border-border/60 px-4 py-2 text-sm font-arabic hover:border-gold/60 hover:text-gold transition"
                    >
                      {it.ar}
                      <span className="ms-2 text-[10px] text-muted-foreground" dir="ltr">
                        {it.en}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="rounded-2xl bg-secondary/40 border border-border/60 p-4">
                  <p className="font-arabic text-sm text-foreground/85">
                    خطوة اليوم: <strong className="text-primary">{p.action}</strong>
                  </p>
                  <p className="text-xs text-muted-foreground mt-1" dir="ltr">
                    {p.actionEn}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </section>

      <SiteFooter lang="ar" />
    </main>
  );
}
