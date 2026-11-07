import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

export const Route = createFileRoute("/women-in-islam")({
  head: () => ({
    meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { title: "المرأة في الإسلام — حقائق موثّقة | الفطرة" },
      {
        name: "description",
        content:
          "هل ظلم الإسلام المرأة؟ حقائق قرآنيّة ونبويّة عن حقوق المرأة والحجاب والميراث وتعدّد الزوجات — بلا تحيّز.",
      },
      { property: "og:title", content: "المرأة في الإسلام | الفطرة" },
      { property: "og:description", content: "حقوق المرأة في الإسلام — من المصادر الأصليّة." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/women-in-islam" },
    ],
    links: [
      { rel: "canonical", href: "/women-in-islam" },
      ...topicAlternates("women-in-islam", DEEP_HREFLANGS),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: BLOCKS.map((b) => ({
            "@type": "Question",
            name: b.myth,
            acceptedAnswer: { "@type": "Answer", text: b.reality },
          })),
        }),
      },
    ],
  }),
  component: () => (
    <MythPage
      eyebrow="المرأة في الإسلام"
      title="المرأة في الإسلام — حقائق لا صور نمطيّة"
      intro="تُشوَّه صورة المرأة المسلمة كثيرًا. هنا نعرض ما قاله القرآن والنبيّ ﷺ فعلًا — لا ما تفعله بعض الثقافات باسم الدين."
      blocks={BLOCKS}
    />
  ),
});

const BLOCKS: MythBlock[] = [
  {
    myth: "الإسلام يعتبر المرأة أدنى من الرجل.",
    reality: "المرأة والرجل متساويان في الإنسانيّة والجزاء عند الله — الاختلاف في الأدوار لا في القيمة.",
    body: [
      "قال الله: «ومن يعمل من الصالحات من ذكرٍ أو أنثى وهو مؤمن فأولئك يدخلون الجنّة ولا يُظلمون نقيرًا».",
      "قال النبيّ ﷺ: «إنّما النساء شقائق الرجال» — أي نظائرهم في الحقوق والتكاليف.",
      "الإسلام أعطى المرأة حقّ التملّك والإرث والعمل والاختيار في الزواج قبل 14 قرنًا — قبل أن يعرف الغرب هذه الحقوق بقرون.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "124" },
      {
        type: "hadith",
        collectionAr: "أبو داود",
        collectionEn: "Sunan Abi Dawud",
        number: "236",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/abudawud:236",
      },
    ],
  },
  {
    myth: "الحجاب اضطهاد وقمع للمرأة.",
    reality: "الحجاب اختيار عباديّ يحمي كرامة المرأة — لا يُقاس بمقاييس ثقافيّة خارجيّة.",
    body: [
      "الحجاب في الإسلام أمرٌ إلهيّ للمرأة المؤمنة، وهو رمز طاعةٍ لله لا خضوعٍ لرجل.",
      "ملايين المسلمات في الغرب يخترن الحجاب بحرّيّتهنّ الكاملة — وهذا ينسف ادّعاء الإكراه.",
      "الإسلام حرّم إجبار المرأة على الحجاب كما حرّم إجبارها على خلعه — القضيّة قضيّة اختيارٍ حرّ نابعٍ من إيمان.",
    ],
    citations: [
      { type: "quran", surahAr: "النور", surahEn: "An-Nur", surahNumber: 24, ayah: "31" },
      { type: "quran", surahAr: "الأحزاب", surahEn: "Al-Ahzab", surahNumber: 33, ayah: "59" },
    ],
  },
  {
    myth: "ميراث المرأة نصف ميراث الرجل ظلم لها.",
    reality: "المرأة ترث في أكثر من 30 حالة، وفي بعضها ترث أكثر من الرجل أو مثله — والقاعدة ليست عامّة.",
    body: [
      "في حالة الأخت مع الأخ فقط ترث نصف نصيبه — لأنّ الرجل مُلزَم شرعًا بالنفقة عليها وعلى زوجته وأولاده، وهي غير مُلزَمة بالإنفاق على أحد ولو كانت غنيّة.",
      "مالها كلّه لها وحدها. مال الرجل يُنفَق على الأسرة كلّها. فمن الأكثر نفعًا ماليًّا في الواقع؟",
      "في حالات كثيرة (كالأمّ مع الأب، أو البنت الوحيدة) ترث المرأة مثل الرجل أو أكثر.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "11" },
    ],
  },
  {
    myth: "تعدّد الزوجات إهانة للمرأة.",
    reality: "التعدّد مشروطٌ بالعدل الصارم، ومحدودٌ بأربع، وحلٌّ اجتماعيّ لا رخصة شهوة.",
    body: [
      "التعدّد كان قبل الإسلام بلا حدود. الإسلام حدّه بأربع، واشترط العدل التامّ في المسكن والنفقة والمعاملة.",
      "قال الله: «فإن خفتم ألّا تعدلوا فواحدة» — فالأصل واحدة، والتعدّد استثناء لظروف كأرامل الحروب وكثرة النساء.",
      "التعدّد الشرعيّ المسؤول أرحم للمرأة من علاقاتٍ سرّيّةٍ بلا التزام — والأخيرة منتشرة في المجتمعات التي تُحرّم التعدّد.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "3" },
    ],
  },
  {
    myth: "الإسلام يمنع المرأة من التعليم والعمل.",
    reality: "طلب العلم فريضة على كلّ مسلمٍ ومسلمة — والعمل حقّ لها بضوابط الحشمة.",
    body: [
      "قال النبيّ ﷺ: «طلب العلم فريضة على كلّ مسلم» — واللفظ يشمل الذكر والأنثى إجماعًا.",
      "عائشة رضي الله عنها كانت مرجعًا فقهيًّا للصحابة الرجال. خديجة كانت تاجرة كبرى. الشفاء بنت عبد الله كانت معلّمة ومحتسبة في السوق زمن عمر.",
      "منع المرأة من التعليم أو العمل ممارسة ثقافيّة خاطئة، لا حكم إسلاميّ.",
    ],
    citations: [
      {
        type: "hadith",
        collectionAr: "ابن ماجه",
        collectionEn: "Sunan Ibn Majah",
        number: "224",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/ibnmajah:224",
      },
    ],
  },
];
