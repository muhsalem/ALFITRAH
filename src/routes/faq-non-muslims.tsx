import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Copy, Check, ChevronDown, HelpCircle, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { TrustBar } from "@/components/site/TrustBar";
import { CompanionPanel } from "@/components/site/CompanionPanel";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";

export const Route = createFileRoute("/faq-non-muslims")({
  head: () => ({
    meta: [
      { title: "أسئلة شائعة لغير المسلمين | الفرقان" },
      { name: "description", content: "إجابات مختصرة وواضحة لأكثر ما يسأله غير المسلمين عن الإسلام، مع مصادر موثوقة قابلة للنسخ." },
      { property: "og:title", content: "أسئلة شائعة لغير المسلمين | الفرقان" },
      { property: "og:description", content: "أجوبة مدروسة ومصادر يمكن نسخها بضغطة." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/faq-non-muslims" },
    ],
    links: [{ rel: "canonical", href: "/faq-non-muslims" }],
  }),
  component: FAQNonMuslims,
});

type Cat = "الله" | "القرآن" | "النبي ﷺ" | "الشريعة" | "المرأة" | "الآخرة" | "الأديان";

type Item = {
  cat: Cat;
  q: string;
  a: string;
  sources: { label: string; cite: string; url?: string }[];
};

const ITEMS: Item[] = [
  {
    cat: "الله",
    q: "من هو «الله» في الإسلام؟ وهل هو غير إله المسيحيّين واليهود؟",
    a: "«الله» هو الاسم العربيّ للإله الواحد الخالق — نفسه الذي دعا إليه إبراهيم وموسى وعيسى عليهم السلام. يستعمله المسيحيّون العرب في أناجيلهم منذ قرون. الإسلام يؤكّد وحدانيّته المطلقة: لا شريك له، ولا ولد، ولا صورة.",
    sources: [
      { label: "القرآن — سورة الإخلاص", cite: "قُلْ هُوَ ٱللَّهُ أَحَدٌ ۝ ٱللَّهُ ٱلصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُۥ كُفُوًا أَحَدٌۢ [الإخلاص: 1-4]" },
      { label: "Encyclopædia Britannica — Allah", cite: "\"Allah\" is the standard Arabic word for God, used by Arabic-speaking Christians and Jews as well as Muslims.", url: "https://www.britannica.com/topic/Allah" },
    ],
  },
  {
    cat: "القرآن",
    q: "ما الدليل على أنّ القرآن ليس من تأليف محمّد ﷺ؟",
    a: "النبيّ ﷺ كان أُمّيًّا لا يقرأ ولا يكتب، ونشأ بين قوم لا علم لهم بتفاصيل الكتب السابقة. جاء القرآن بلغة وبيان تحدّى بلغاء العرب أن يأتوا بمثله فعجزوا. كما تضمّن حقائق كونيّة وتاريخيّة لم تُعرف إلّا بعد قرون، وحُفظ حرفيًّا منذ نزوله دون تحريف.",
    sources: [
      { label: "القرآن — التحدّي", cite: "قُل لَّئِنِ ٱجْتَمَعَتِ ٱلْإِنسُ وَٱلْجِنُّ عَلَىٰٓ أَن يَأْتُوا۟ بِمِثْلِ هَـٰذَا ٱلْقُرْءَانِ لَا يَأْتُونَ بِمِثْلِهِۦ [الإسراء: 88]" },
      { label: "Keith Small — Textual Criticism and Qur'ān Manuscripts", cite: "Small (Oxford) documents remarkable textual stability of the Qur'ānic text across the earliest manuscripts." },
    ],
  },
  {
    cat: "النبي ﷺ",
    q: "لماذا تزوّج النبيّ ﷺ من عائشة وهي صغيرة؟",
    a: "زواج النبيّ ﷺ من عائشة رضي الله عنها بُنِيَ بها وهي في سنّ البلوغ حسب أعراف زمانها، وكان بموافقة أهلها وبمباركة مجتمعها — وهو معيار كان سائدًا عالميًّا في القرن السابع الميلاديّ (بما فيه أوروبا حتّى قرون قريبة). كانت من أعلم نساء الأمّة، ورَوَت أكثر من ألفَي حديث، وعاشت معه حياة مودّة ورضا شهدت بها هي بنفسها.",
    sources: [
      { label: "صحيح البخاري", cite: "روت عائشة رضي الله عنها 2210 أحاديث، وكانت مرجعًا فقهيًّا للصحابة بعد وفاته ﷺ." },
      { label: "قانون الزواج في إنجلترا", cite: "حتّى عام 1929م كان سنّ الزواج القانونيّ للفتاة في إنجلترا 12 سنة (Age of Marriage Act 1929)." },
    ],
  },
  {
    cat: "الشريعة",
    q: "هل «الشريعة» تعني قطع الأيدي ورجم النساء كما يُصوَّر في الإعلام؟",
    a: "الشريعة منظومة شاملة: 95٪ منها عبادات وأخلاق ومعاملات وعقود وأسرة. الحدود الجنائيّة جزء صغير جدًّا، وشروط تطبيقها صارمة جدًّا (شهود، بيّنات، درء بالشبهات) بحيث نُقل عن عمر رضي الله عنه: «ادرؤوا الحدود بالشبهات». الهدف مقاصديّ: حفظ النفس والدين والعقل والنسل والمال.",
    sources: [
      { label: "الشاطبيّ — الموافقات", cite: "«وضع الشرائع إنّما هو لمصالح العباد في العاجل والآجل معًا»." },
      { label: "ابن قيّم الجوزيّة — إعلام الموقّعين", cite: "«الشريعة مبناها وأساسها على الحِكم ومصالح العباد في المعاش والمعاد»." },
    ],
  },
  {
    cat: "المرأة",
    q: "هل الإسلام يظلم المرأة أو يعتبرها أقلّ من الرجل؟",
    a: "أعطى الإسلامُ المرأةَ حقّ الملكيّة والإرث والتعليم والعمل والاختيار في الزواج قبل 14 قرنًا — حقوقٌ لم تنَلها المرأة الأوروبيّة إلّا في القرن التاسع عشر. الرجل والمرأة متساويان في الإنسانيّة والجزاء والتكليف، ومختلفان في بعض الأدوار حسب طبيعة كلٍّ منهما.",
    sources: [
      { label: "القرآن", cite: "وَلَهُنَّ مِثْلُ ٱلَّذِى عَلَيْهِنَّ بِٱلْمَعْرُوفِ [البقرة: 228]" },
      { label: "Married Women's Property Act 1882 (UK)", cite: "لم تحصل المرأة الإنجليزيّة على حقّ التملّك المستقلّ عن زوجها إلّا عام 1882م." },
    ],
  },
  {
    cat: "الآخرة",
    q: "ما مصير من لم يسمع بالإسلام أو مات على دين آخر؟",
    a: "الإسلام يقرّر أنّ من لم تبلغه الدعوة بلاغًا صحيحًا يُختبر يوم القيامة برحمة الله وعدله، ولا يُعذَّب أحد بلا حجّة. أمّا من بلغته الرسالة واضحة وأعرض عنها متعمّدًا فهو المخاطَب بالإنذار. الله عادل رحيم لا يظلم مثقال ذرّة.",
    sources: [
      { label: "القرآن", cite: "وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبْعَثَ رَسُولًا [الإسراء: 15]" },
      { label: "ابن تيميّة — مجموع الفتاوى", cite: "قرّر أنّ أهل الفترة ومن لم تبلغه الدعوة يُمتحنون في الآخرة." },
    ],
  },
  {
    cat: "الأديان",
    q: "لماذا الإسلام تحديدًا وليس المسيحيّة أو اليهوديّة؟",
    a: "الإسلام لا يُلغي الرسالات السابقة بل يُصدِّقها ويُكمِّلها. جاء ليُعيد التوحيد الخالص الذي دعا إليه إبراهيم وموسى وعيسى، بعد أن دخلها التحريف عبر القرون. وهو الوحيد الذي حُفظ نصّه الأصليّ كاملًا، ويقدّم إجابات متكاملة عن الله والإنسان والمصير والمعنى.",
    sources: [
      { label: "القرآن", cite: "قُولُوٓا۟ ءَامَنَّا بِٱللَّهِ وَمَآ أُنزِلَ إِلَيْنَا وَمَآ أُنزِلَ إِلَىٰٓ إِبْرَٰهِـۧمَ وَإِسْمَـٰعِيلَ وَإِسْحَـٰقَ وَيَعْقُوبَ وَٱلْأَسْبَاطِ [البقرة: 136]" },
      { label: "Bart Ehrman — Misquoting Jesus", cite: "«There are more variants in our manuscripts than there are words in the New Testament.» — يوثّق تعدّد النصوص في المخطوطات المسيحيّة." },
    ],
  },
];

const CATS: (Cat | "الكلّ")[] = ["الكلّ", "الله", "القرآن", "النبي ﷺ", "الشريعة", "المرأة", "الآخرة", "الأديان"];

function FAQNonMuslims() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("الكلّ");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const [copied, setCopied] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return ITEMS.filter((i) => (cat === "الكلّ" || i.cat === cat) && (q.trim() === "" || (i.q + i.a).includes(q.trim())));
  }, [cat, q]);

  async function copy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      toast.success("تمّ النسخ إلى الحافظة");
      setTimeout(() => setCopied(null), 1600);
    } catch { toast.error("تعذّر النسخ"); }
  }

  return (
    <main dir="rtl" className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="ar" />
      <PageLanguageBar path="/faq-non-muslims" />

      <section className="max-w-3xl mx-auto px-6 pt-28 pb-16">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.35em] font-display text-gold uppercase mb-3">
            <HelpCircle className="w-4 h-4" /> FAQ · NON-MUSLIMS
          </div>
          <h1 className="font-arabic text-3xl md:text-5xl font-bold text-primary mb-3">أسئلة شائعة لغير المسلمين</h1>
          <p className="font-arabic text-foreground/75 leading-loose">
            إجاباتٌ مختصرة وموثّقة على أكثر ما يُسأل — يمكنك نسخ أيّ إجابة أو مصدر ومشاركته.
          </p>
        </div>

        {/* Search + categories */}
        <div className="mb-8 space-y-4">
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في الأسئلة…"
            className="font-arabic text-right" />
          <div className="flex flex-wrap gap-2">
            {CATS.map((c) => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-full text-sm font-arabic border transition ${
                  cat === c ? "bg-gold-gradient text-white border-gold shadow-glow"
                    : "bg-card border-border/60 text-foreground/70 hover:border-gold/50"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="text-xs text-muted-foreground font-arabic">{filtered.length} من {ITEMS.length} سؤال</div>
        </div>

        {/* Items */}
        <div className="space-y-3">
          {filtered.map((it, i) => {
            const isOpen = open === i;
            return (
              <article key={i} className="bg-card border border-border/60 rounded-2xl overflow-hidden">
                <button onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-3 p-5 text-right hover:bg-gold/5 transition">
                  <div className="flex-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gold/15 text-gold tracking-wider mb-2 inline-block">{it.cat}</span>
                    <h2 className="font-arabic text-lg font-bold text-primary">{it.q}</h2>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gold shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 space-y-4 border-t border-border/40 pt-4">
                    <p className="font-arabic text-foreground/85 leading-loose">{it.a}</p>

                    <div className="flex flex-wrap gap-2">
                      <Button size="sm" variant="outline" onClick={() => copy(it.a, `a-${i}`)} className="gap-2 font-arabic">
                        {copied === `a-${i}` ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        نسخ الإجابة
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => copy(
                        `${it.q}\n\n${it.a}\n\nالمصادر:\n${it.sources.map((s) => `• ${s.label}: ${s.cite}${s.url ? ` (${s.url})` : ""}`).join("\n")}`,
                        `all-${i}`
                      )} className="gap-2 font-arabic">
                        {copied === `all-${i}` ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        نسخ الكلّ مع المصادر
                      </Button>
                    </div>

                    <div className="space-y-2 pt-2">
                      <h3 className="font-arabic text-sm font-bold text-gold">المصادر</h3>
                      {it.sources.map((s, si) => (
                        <div key={si} className="bg-background/50 border border-border/50 rounded-xl p-3">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                              <span className="font-arabic text-sm font-bold text-primary truncate">{s.label}</span>
                              {s.url && (
                                <a href={s.url} target="_blank" rel="noopener noreferrer"
                                  className="text-gold hover:text-gold/70 shrink-0" aria-label="فتح المصدر">
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                            <button onClick={() => copy(`${s.label}: ${s.cite}${s.url ? ` (${s.url})` : ""}`, `s-${i}-${si}`)}
                              className="text-xs text-muted-foreground hover:text-gold flex items-center gap-1 font-arabic shrink-0">
                              {copied === `s-${i}-${si}` ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                              نسخ
                            </button>
                          </div>
                          <p className="font-arabic text-sm text-foreground/75 leading-relaxed">{s.cite}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-16 text-muted-foreground font-arabic">
              لا توجد نتائج مطابقة — جرّب كلمة أخرى أو صنفًا مختلفًا.
            </div>
          )}
        </div>
      </section>

      <CompanionPanel lang="ar" topic="comparative" compact />
      <div className="px-6 pb-16">
        <TrustBar path="/faq-non-muslims" lang="ar" />
      </div>
    </main>
  );
}
