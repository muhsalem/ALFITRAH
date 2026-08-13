import { createFileRoute, Link } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";
import { TrustBar } from "@/components/site/TrustBar";

const BLOCKS: MythBlock[] = [
  {
    myth: "لا أستطيع أن أعرف، فالأفضل أن أعلّق الحكم إلى الأبد.",
    reality: "تعليق الحكم قرارٌ أيضًا — وله ثمن. أنت تعيش الآن كما لو أنّ الجواب «لا».",
    body: [
      "اللاأدريّة موقفٌ معرفيّ محترم: أن تقول «لا أملك يقينًا» أصدق من ادّعاء يقينٍ لا تملكه. الإسلام لا يطلب منك أن تكذب على نفسك.",
      "لكنّ الحياد العمليّ مستحيل: من يقول «لا أدري» ثمّ يعيش كأنّ الله غير موجود، اختار في الواقع أحد الطرفين.",
      "القرآن لا يطلب تسليمًا أعمى، بل يطلب النظر: «قل انظروا ماذا في السماوات والأرض» — الطريق يبدأ بسؤالٍ لا باستسلام.",
    ],
    citations: [
      { type: "quran", surahAr: "يونس", surahEn: "Yunus", surahNumber: 10, ayah: "101" },
    ],
  },
  {
    myth: "لو أراد الله أن أؤمن لأعطاني دليلًا قاطعًا لا يقبل الشكّ.",
    reality: "الدليل القاطع الذي يُلغي الاختيار يُلغي معه معنى الاختبار.",
    body: [
      "لو ظهر الغيب عيانًا لآمن الجميع اضطرارًا — ولما بقي فرقٌ بين صادقٍ ومنافق. قيمة الإيمان في أنّه اختيارٌ مع وجود دلالةٍ كافية لا قاهرة.",
      "«دلالة كافية» تعني: أدلّة تجعل الإيمان أعقل الاحتمالات، لا أن تُلغي حرّيّتك. البداية، والضبط الدقيق، والوعي، والأخلاق الموضوعيّة — أربعة أسئلةٍ لا يملك الإلحاد لها جوابًا مُقنعًا.",
      "ثمّ سؤالٌ منفصل: هل هذا الخالق تكلّم؟ هنا يأتي القرآن كنصٍّ يُدعى أنّه من عنده، وهو قابلٌ للفحص.",
    ],
    citations: [
      { type: "quran", surahAr: "الأنعام", surahEn: "Al-An'am", surahNumber: 6, ayah: "111" },
    ],
  },
  {
    myth: "كلّ الأديان تدّعي نفس الشيء، فكيف أختار؟",
    reality: "الادّعاء متساوٍ، أمّا الدليل فلا. الاختيار يبدأ بمعيارٍ لا بذوق.",
    body: [
      "ضع معيارك أوّلًا ثمّ اختبر به: هل التصوّر عن الإله متماسك عقلًا؟ هل النصّ محفوظ ويمكن تتبّعه تاريخيًّا؟ هل يفصل بين الخالق والمخلوق بوضوح؟ هل يصمد أمام النقد الداخليّ؟",
      "طبّق المعيار نفسه على الإسلام بلا تساهل — نحن نطلب الفحص لا التسليم.",
      "ابدأ بأقصر طريق: اقرأ سورة واحدة بترجمةٍ موثوقة، وانظر: هل يخاطبك هذا النصّ كإنسانٍ عاقل أم يطلب منك إلغاء عقلك؟",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "82" },
    ],
  },
  {
    myth: "لن أُسلم لأنّي لا أستطيع الالتزام بكلّ شيء.",
    reality: "الإسلام يبدأ بالإقرار لا بالكمال. لم يُطلب من أحدٍ أن يكون تامًّا قبل أن يدخل.",
    body: [
      "الشهادة اعترافٌ بحقيقة، لا شهادةُ إتقان. ثمّ يبدأ الطريق تدريجًا، والله يعلم ضعفك قبل أن تعتذر به.",
      "لا كنيسة تعترف عندها، ولا وسيط بينك وبين ربّك. علاقةٌ مباشرة تبدأ من حيث أنت.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "286" },
    ],
  },
  {
    myth: "لستُ ضدّ الله، لكنّي لا أحتاج دينًا لأكون إنسانًا جيّدًا.",
    reality: "يمكنك أن تكون جيّدًا بلا دين. السؤال ليس «هل أستطيع؟» بل «على أيّ أساس؟ وإلى أين ينتهي كلّ هذا؟».",
    body: [
      "الدين لا يُضاف إليك ليجعلك مهذّبًا، بل ليجيبك عن: من أنا؟ لماذا أنا هنا؟ وماذا بعد الموت؟ — أسئلة لا تُجيب عنها الأخلاق وحدها.",
      "إن كنت تبحث عن معنًى أكثر من بحثك عن عقيدة، فابدأ من هناك.",
    ],
  },
];

export const Route = createFileRoute("/agnostic")({
  head: () => ({
    meta: [
      { title: "للاأدريّين — البيّنة | هل يمكن معرفة الحقيقة؟" },
      { name: "description", content: "صفحة خاصّة بمن يقول «لا أدري»: هل تعليق الحكم موقفٌ محايد؟ ما الدليل الكافي؟ وكيف تختار بين الأديان بمعيارٍ لا بذوق." },
      { property: "og:title", content: "للاأدريّين — هل يمكن معرفة الحقيقة؟" },
      { property: "og:description", content: "لا نطلب منك يقينًا لا تملكه — نطلب منك أن تنظر." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/agnostic" }],
  }),
  component: AgnosticPage,
});

function AgnosticPage() {
  return (
    <>
      <MythPage
        eyebrow="AGNOSTIC"
        title="أنت تقول: لا أدري"
        intro="«لا أدري» جوابٌ صادق، ونحن نحترمه أكثر من إيمانٍ مُقلَّد. لكنّ السؤال الذي يستحقّ وقتك: هل بحثتَ فعلًا، أم أرحتَ نفسك من عناء البحث؟"
        blocks={BLOCKS}
        closing={
          <div className="text-center space-y-4">
            <p className="font-arabic text-foreground/80 leading-loose">
              لا نطلب قرارًا اليوم. نطلب خطوةً واحدة صادقة.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/seeking-meaning" className="rounded-full border border-gold/40 px-5 py-2 text-sm text-gold hover:bg-gold/10 transition">
                إن كان سؤالك عن المعنى لا عن الإله
              </Link>
              <Link to="/objections" className="rounded-full border border-border px-5 py-2 text-sm hover:border-gold hover:text-gold transition">
                فهرس الشبهات
              </Link>
              <Link to="/explore" className="rounded-full border border-border px-5 py-2 text-sm hover:border-gold hover:text-gold transition">
                جولة هادئة بلا التزام
              </Link>
            </div>
          </div>
        }
      />
      <div className="px-6 pb-20 bg-background">
        <TrustBar path="/agnostic" />
      </div>
    </>
  );
}
