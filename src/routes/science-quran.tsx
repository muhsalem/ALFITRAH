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
          "علاقة القرآن بالعلم الحديث — بلا مبالغة ولا تسطيح. آياتٌ سبقت ما اكتشفه العلم بقرون، مع منهجٍ نقديّ متوازن.",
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
      intro="القرآن ليس كتاب علوم، بل كتاب هداية. لكن فيه إشاراتٍ كونيّةٍ دقيقة سبقت العلم بقرون. نعرضها هنا بمنهجٍ علميّ نزيه — بلا تكلّف ولا مبالغة."
      blocks={BLOCKS}
    />
  ),
});

const BLOCKS: MythBlock[] = [
  {
    myth: "القرآن كتاب دينيّ فقط ولا علاقة له بالعلم.",
    reality: "القرآن كتاب هداية، لكنّه ذكر حقائق كونيّة لم يكن ممكنًا معرفتها في القرن السابع الميلاديّ.",
    body: [
      "القرآن ليس موسوعة علميّة، لكنّ فيه أكثر من 750 آية تتحدّث عن الظواهر الطبيعيّة.",
      "المعيار: هل يمكن أن يعرف رجلٌ أمّيّ في صحراء الجزيرة قبل 1400 عام هذه الحقائق التي لم تُكتشَف إلّا بأجهزةٍ حديثة؟",
    ],
    citations: [
      { type: "quran", surahAr: "فصّلت", surahEn: "Fussilat", surahNumber: 41, ayah: "53" },
    ],
  },
  {
    myth: "لا يوجد إعجاز علميّ حقيقيّ في القرآن.",
    reality: "توجد آيات كثيرة تنطبق بدقّة على اكتشافات حديثة — أمثلة مختارة:",
    body: [
      "توسّع الكون: «والسماءَ بنيناها بأيدٍ وإنّا لموسعون» — لم يُكتشَف تمدّد الكون إلّا عام 1929م (هابل).",
      "أصل الكون من نقطة واحدة (Big Bang): «أوَلَم يرَ الّذين كفروا أنّ السماوات والأرض كانتا رتقًا ففتقناهما» — الأنبياء 30.",
      "مراحل الجنين: وصف القرآن للنطفة، ثمّ العلقة، ثمّ المضغة، ثمّ العظام ثمّ كسوها لحمًا — يطابق ما اكتشفه علم الأجنّة الحديث (الدكتور كيث مور اعترف بذلك).",
      "الحاجز بين البحرَين المالح والعذب: «مرج البحرين يلتقيان * بينهما برزخ لا يبغيان» — أُثبتَ علميًّا في القرن العشرين.",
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
    reality: "نعم — بعض المبالغات موجودة، ونحن نرفضها. لكنّ الحقائق الأصيلة تبقى ثابتة.",
    body: [
      "منهجنا: لا نُلوي عنق النصّ ليوافق العلم، ولا نُلوي عنق العلم ليوافق النصّ.",
      "نأخذ فقط ما هو ظاهر في اللغة القرآنيّة، ونطابقه مع حقائق علميّة راسخة (ليست نظريّات متغيّرة).",
      "ما يُنشر أحيانًا في وسائل التواصل من إعجازٍ متكلَّف نرفضه — الحقّ يكفي نفسه.",
    ],
    citations: [
      { type: "quran", surahAr: "يونس", surahEn: "Yunus", surahNumber: 10, ayah: "36" },
    ],
  },
  {
    myth: "لو كان القرآن من عند الله لذكر كلّ العلوم الحديثة.",
    reality: "غاية القرآن الهداية إلى الله لا تعليم الفيزياء — والإشارات الكونيّة فيه دليل مصدره، لا موضوعه.",
    body: [
      "لو كان القرآن كتاب علومٍ لتغيّرت أحكامه مع كلّ اكتشاف. لكنّه كتاب هدايةٍ ثابتة لكلّ زمانٍ ومكان.",
      "الإشارات الكونيّة فيه تكفي لتُثبت أنّ مصدره ليس بشرًا — ثمّ يبقى موضوعه الأصليّ: من أنت؟ ومَن ربّك؟ وإلى أين المصير؟",
    ],
    citations: [
      { type: "quran", surahAr: "ص", surahEn: "Sad", surahNumber: 38, ayah: "87" },
    ],
  },
];
