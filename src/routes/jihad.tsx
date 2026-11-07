import { topicAlternates, DEEP_HREFLANGS } from "@/lib/hreflang";
import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

export const Route = createFileRoute("/jihad")({
  head: () => ({
    meta: [
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "الجهاد في الإسلام — المعنى الحقيقيّ | الفطرة" },
      {
        name: "description",
        content:
          "هل الجهاد إرهاب؟ تعرّف على المعنى الحقيقيّ للجهاد في القرآن والسنّة، وضوابطه الصارمة التي تمنع الظلم والاعتداء.",
      },
      { property: "og:title", content: "الجهاد في الإسلام — الفطرة" },
      {
        property: "og:description",
        content: "المعنى الحقيقيّ للجهاد وضوابطه في الإسلام.",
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
      title="الجهاد في الإسلام — حقيقةٌ لا صورةً مشوّهة"
      intro="كلمة «جهاد» في الإعلام تختلف تمامًا عن معناها في الإسلام. هنا نعرض المعنى الأصليّ، وضوابطه التي تجعل الاعتداء على الأبرياء جريمةً عظمى عند الله."
      blocks={BLOCKS}
    />
  ),
});

const BLOCKS: MythBlock[] = [
  {
    myth: "الجهاد يعني قتل غير المسلمين أينما كانوا.",
    reality: "الجهاد لغةً يعني «بذل الجهد»، ومن أعظم صوره جهاد النفس، والقتال المشروع جزءٌ منه محكومٌ بضوابط صارمة.",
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
    reality: "الإسلام انتشر بالقدوة والتجارة والأخلاق — لا بالإكراه.",
    body: [
      "إندونيسيا — أكبر بلدٍ مسلم في العالم — وماليزيا لم تدخلهما جيوشٌ مسلمة، وإنّما دخلهما الإسلام عبر التجّار وحسن الأخلاق.",
      "القاعدة القرآنيّة قاطعة: لا إكراه على الدين. ومن دخل الإسلام مكرهًا فإسلامه باطل.",
    ],
    citations: [
      { type: "quran", surahAr: "البقرة", surahEn: "Al-Baqarah", surahNumber: 2, ayah: "256" },
      { type: "quran", surahAr: "يونس", surahEn: "Yunus", surahNumber: 10, ayah: "99" },
    ],
  },
  {
    myth: "القتال في الإسلام بلا ضوابط.",
    reality: "للقتال في الإسلام ضوابط أخلاقيّة صارمة سبقت كلّ مواثيق الحرب الحديثة.",
    body: [
      "وصيّة أبي بكر الصدّيق رضي الله عنه للجيش: «لا تقتلوا امرأةً، ولا صبيًّا، ولا شيخًا كبيرًا، ولا تقطعوا شجرًا مثمرًا، ولا تهدموا عامرًا، ولا تعقروا شاةً ولا بعيرًا إلّا لمأكلة، وستمرّون بأقوامٍ فرّغوا أنفسهم في الصوامع فدعوهم وما فرّغوا أنفسهم له».",
      "النبيّ ﷺ نهى عن قتل النساء والصبيان والرهبان والشيوخ ومن لا يقاتل، ومنع التمثيل بالجثث، وأوجب الوفاء بالعهود حتّى مع الأعداء.",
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
    reality: "قتل المدنيّين وقتل النفس كبيرتان من أعظم الكبائر — لا علاقة لهما بالإسلام.",
    body: [
      "قال النبيّ ﷺ: «من قتل معاهدًا لم يَرَح رائحة الجنّة».",
      "الانتحار حرامٌ قطعيّ. والذي يقتل مدنيًّا بريئًا — مسلمًا أو غير مسلم — يبوء بإثمٍ عظيم، وهو من أكبر الكبائر.",
      "ما يفعله المتطرّفون باسم الإسلام مُجمَعٌ على تحريمه من علماء المسلمين في كلّ زمانٍ ومكان.",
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
