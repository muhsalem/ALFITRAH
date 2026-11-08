import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

export const Route = createFileRoute("/jihad")({
  head: () => ({
    meta: [
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "الجهاد في الإسلام — المعاني والضوابط | الفطرة" },
      {
        name: "description",
        content:
          "مدخل إلى معاني الجهاد وضوابط القتال، مع التمييز بين النصوص والاجتهاد والتاريخ، ورفض الاعتداء على المدنيين.",
      },
      { property: "og:title", content: "الجهاد في الإسلام — الفطرة" },
      {
        property: "og:description",
        content: "معاني الجهاد وضوابط القتال وحدود هذا العرض التعريفي.",
      },
      { property: "og:url", content: "/jihad" },
    ],
    links: [
      { rel: "canonical", href: "/jihad" },
      ...topicAlternates("jihad", DEEP_HREFLANGS),
    ],
  }),
  component: () => (
    <MythPage
      eyebrow="الجهاد في الإسلام"
      title="الجهاد في الإسلام — المعاني والضوابط"
      intro="للجهاد استعمالات دينية متعددة، منها مجاهدة النفس ومنها القتال في كتب الفقه. نعرض هنا هذه الاستعمالات، وضوابط القتال، مع التمييز بين النصوص والاجتهادات والتطبيقات التاريخية. ولا تبيح هذه المناقشة للأفراد ممارسة العنف أو استهداف المدنيين."
      blocks={BLOCKS}
    />
  ),
});

const BLOCKS: MythBlock[] = [
  {
    myth: "الجهاد يعني قتل غير المسلمين أينما كانوا.",
    reality: "للجهاد استعمالات متعددة؛ ولا يعني مجرد اختلاف الدين إباحة قتل إنسان.",
    body: [
      "قال النبيّ ﷺ: «المجاهد من جاهد نفسه في طاعة الله» (رواه الترمذي وأحمد، وصحّحه الألباني).",
      "الجهاد يشمل: طلب العلم، الإنفاق، برّ الوالدين، قول الحقّ أمام السلطان الجائر، والصبر على الابتلاء.",
    ],
    citations: [
      { type: "quran", surahAr: "العنكبوت", surahEn: "Al-Ankabut", surahNumber: 29, ayah: "69" },
    ],
  },
  {
    myth: "الإسلام انتشر بحدّ السيف.",
    reality: "لا يمكن تفسير انتشار الإسلام بسبب واحد؛ فقد اختلفت مساراته باختلاف الأقاليم والعصور.",
    body: [
      "ساهمت التجارة والدعوة والهجرة والتحولات الاجتماعية والسياسية في انتشار الإسلام، كما وسّعت الفتوحات نطاق الحكم الإسلامي. وينبغي التمييز بين توسع الدولة واعتناق السكان للدين، دون نفي وقائع الإكراه أو تعميمها.",
      "يقرر القرآن: ﴿لا إكراه في الدين﴾ (البقرة: ٢٥٦). أما تفاصيل الأحكام الفقهية المتعلقة بالإكراه فتحتاج إلى عرض مستقل، ولا تختزل في حكم عام على إيمان الأشخاص.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "256" },
      { type: "quran", surahAr: "يونس", surahEn: "Yunus", surahNumber: 10, ayah: "99" },
    ],
  },
  {
    myth: "القتال في الإسلام بلا ضوابط.",
    reality: "تتضمن النصوص الإسلامية نواهي عن الاعتداء وقتل غير المقاتلين، وقد ناقش الفقهاء نطاقها وتطبيقها في أحوال الحرب.",
    body: [
      "ينهى القرآن عن الاعتداء (البقرة: ١٩٠)، وثبت نهي النبي ﷺ عن قتل النساء والصبيان في الحرب (صحيح البخاري: ٣٠١٥).",
      "لا يكفي حديث واحد لتوثيق جميع أحكام الحرب؛ فالتفاصيل والسياقات والخلافات الفقهية تحتاج إلى مصادر متخصصة، وليست هذه الصفحة تعليمات للقتال.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "190" },
      {
        type: "hadith",
        collectionAr: "البخاري",
        collectionEn: "Sahih al-Bukhari",
        number: "3015",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/bukhari:3015",
      },
    ],
  },
  {
    myth: "العمليّات الانتحاريّة وقتل المدنيّين جزءٌ من الجهاد.",
    reality: "استهداف المدنيين والانتحار محرّمان؛ ولا يجعل رفع شعار ديني الاعتداء مشروعًا.",
    body: [
      "قال النبيّ ﷺ: «من قتل معاهدًا لم يَرَح رائحة الجنّة».",
      "الانتحار حرامٌ قطعيّ. والذي يقتل مدنيًّا بريئًا — مسلمًا أو غير مسلم — يبوء بإثمٍ عظيم، وهو من أكبر الكبائر.",
      "لا يُستدل على مشروعية العنف بتسمية الجماعة له «جهادًا». ويجب تقييم الأفعال المحددة ونصوصها وتفسيراتها، بدل ادعاء إجماع يشمل كل ما يسمى تطرفًا في جميع العصور.",
    ],
    citations: [
      { type: "quran", surahAr: "المائدة", surahEn: "Al-Ma'idah", surahNumber: 5, ayah: "32" },
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "29" },
      {
        type: "hadith",
        collectionAr: "البخاري",
        collectionEn: "Sahih al-Bukhari",
        number: "3166",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/bukhari:3166",
      },
    ],
  },
];
