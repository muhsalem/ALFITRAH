import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

export const Route = createFileRoute("/science-quran")({
  head: () => ({
    meta: [
      { name: "twitter:card", content: "summary_large_image" },
      { title: "العلم والقرآن — منهج متوازن | الفطرة" },
      {
        name: "description",
        content:
          "علاقة القرآن بالعلم الحديث — بلا مبالغة ولا تسطيح. تمييز دلالة الآيات عن التأويلات العلمية المعاصرة، مع بيان حدود الاستدلال.",
      },
      { property: "og:title", content: "العلم والقرآن | الفطرة" },
      { property: "og:description", content: "منهج متوازن في قراءة الإشارات الكونيّة في القرآن." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/science-quran" },
    ],
    links: [
      { rel: "canonical", href: "/science-quran" },
      ...topicAlternates("science-quran", DEEP_HREFLANGS),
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
      eyebrow="القرآن والعلم"
      title="القرآن والعلم — منهج متوازن"
      intro="القرآن ليس كتاب علوم، بل كتاب هداية. وفيه دعوة إلى النظر في الكون. نميّز بين دلالة النص والتفسير المعاصر، ولا نجعل المطابقة العلمية المدعاة برهانًا قطعيًا."
      blocks={BLOCKS}
    />
  ),
});

const BLOCKS: MythBlock[] = [
  {
    myth: "القرآن كتاب دينيّ فقط ولا علاقة له بالعلم.",
    reality: "القرآن يدعو إلى التفكر في الكون؛ إثبات سبق علمي محدد يحتاج إلى بحث لغوي وتاريخي وعلمي مستقل.",
    body: [
      "القرآن ليس موسوعة تجريبية؛ تختلف إحصاءات الآيات الكونية بحسب معيار التصنيف.",
      "يُفحص كل ادعاء على حدة: هل المعنى صريح في اللغة والتفسير؟ وما المعارف التاريخية المتاحة؟ وهل الوصف العلمي دقيق؟",
    ],
    citations: [
      { type: "quran", surahAr: "فصّلت", surahEn: "Fussilat", surahNumber: 41, ayah: "53" },
    ],
  },
  {
    myth: "لا يوجد إعجاز علميّ حقيقيّ في القرآن.",
    reality: "تُربط بعض الآيات باكتشافات حديثة؛ هذه قراءات تفسيرية تحتاج إلى فحص، وليست مطابقة قطعية:",
    body: [
      "الذاريات: ٤٧ تُربط معاصرًا بتوسع الكون، لكن لفظ «لموسعون» له تفسيرات لغوية متعددة، فلا تُنسب القراءة الحديثة إلى إجماع المفسرين.",
      "الأنبياء: ٣٠ تذكر الرتق والفتق؛ تفسيرهما بنموذج الانفجار العظيم قراءة معاصرة، والآية لا تعرض تفاصيل النموذج الفيزيائي.",
      "المؤمنون: ١٤ تصف مراحل الخلق؛ المقارنة بعلم الأجنة تحتاج إلى تحديد دلالة الألفاظ والتداخل الزمني للمراحل، ولا يكفي نقل رأي عالم لإثبات التطابق.",
      "الرحمن: ١٩–٢٠ تذكر البحرين والبرزخ، بينما الفرقان: ٥٣ تنص على العذب والملح. المياه تتمازج؛ لا تعني الآيات جدارًا ماديًا يمنع الاختلاط مطلقًا.",
    ],
    citations: [
      { type: "quran", surahAr: "الذاريات", surahEn: "Adh-Dhariyat", surahNumber: 51, ayah: "47" },
      { type: "quran", surahAr: "الأنبياء", surahEn: "Al-Anbiya", surahNumber: 21, ayah: "30" },
      { type: "quran", surahAr: "المؤمنون", surahEn: "Al-Mu'minun", surahNumber: 23, ayah: "14" },
      { type: "quran", surahAr: "الرحمن", surahEn: "Ar-Rahman", surahNumber: 55, ayah: "19-20" },
    ],
  },
  {
    myth: "الإعجاز العلميّ محاولة يائسة لموافقة القرآن للعلم.",
    reality: "نعم — بعض المبالغات موجودة، ونحن نرفضها. ولا يكفي رفض المبالغة لإثبات بقية دعاوى المطابقة.",
    body: [
      "منهجنا: لا نُلوي عنق النصّ ليوافق العلم، ولا نُلوي عنق العلم ليوافق النصّ.",
      "نميّز بين المشاهدات والنماذج والتفسيرات، ولا نستعمل كلمة «نظرية» بمعنى التخمين؛ للنظرية العلمية أدلتها وحدودها.",
      "ما يُنشر أحيانًا في وسائل التواصل من إعجازٍ متكلَّف نرفضه — الحقّ يكفي نفسه.",
    ],
    citations: [
      { type: "quran", surahAr: "يونس", surahEn: "Yunus", surahNumber: 10, ayah: "36" },
    ],
  },
  {
    myth: "لو كان القرآن من عند الله لذكر كلّ العلوم الحديثة.",
    reality: "غاية القرآن الهداية إلى الله لا تعليم الفيزياء — ودعوة النظر في الكون لا تختزل في إثبات سبق علمي.",
    body: [
      "لو كان القرآن كتاب علومٍ لتغيّرت أحكامه مع كلّ اكتشاف. لكنّه كتاب هدايةٍ ثابتة لكلّ زمانٍ ومكان.",
      "لا يكفي ربط آية باكتشاف معاصر وحده لإثبات مصدر النص — ثمّ يبقى موضوعه الأصليّ: من أنت؟ ومَن ربّك؟ وإلى أين المصير؟",
    ],
    citations: [
      { type: "quran", surahAr: "ص", surahEn: "Sad", surahNumber: 38, ayah: "87" },
    ],
  },
];
