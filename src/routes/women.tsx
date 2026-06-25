import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

export const Route = createFileRoute("/women")({
  head: () => ({
    meta: [
      { title: "المرأة في الإسلام — حقائق لا شائعات | البيّنة" },
      {
        name: "description",
        content:
          "هل ظلم الإسلامُ المرأة؟ تعرّف على مكانة المرأة الحقيقيّة في القرآن والسنّة، بعيدًا عن العادات والشائعات.",
      },
      { property: "og:title", content: "المرأة في الإسلام — البيّنة" },
      {
        property: "og:description",
        content: "حقائق موثّقة عن مكانة المرأة في الإسلام.",
      },
      { property: "og:url", content: "/women" },
    ],
    links: [{ rel: "canonical", href: "/women" }],
  }),
  component: () => (
    <MythPage
      eyebrow="WOMEN IN ISLAM"
      title="المرأة في الإسلام — حقائق لا شائعات"
      intro="كثيرٌ ممّا يُنسب إلى الإسلام في حقّ المرأة إنّما هو من العادات أو من سوء التطبيق. هنا نعرض ما قاله القرآن والنبيّ ﷺ بوضوح ومصادر موثّقة."
      blocks={BLOCKS}
    />
  ),
});

const BLOCKS: MythBlock[] = [
  {
    myth: "الإسلام يعتبر المرأة أدنى من الرجل في إنسانيّتها.",
    reality: "الرجل والمرأة متساويان في الإنسانيّة والكرامة والجزاء عند الله.",
    body: [
      "خلق الله الرجل والمرأة من نفسٍ واحدة، وجعلهما مكلَّفَين متساويَين في العبوديّة والثواب والعقاب.",
      "الاختلاف بينهما في بعض الأدوار ليس تفضيلًا في القيمة، بل تكاملٌ في الوظيفة كما يتكامل العضوان في الجسد الواحد.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "1" },
      { type: "quran", surahAr: "الأحزاب", surahEn: "Al-Ahzab", surahNumber: 33, ayah: "35" },
      { type: "quran", surahAr: "النحل", surahEn: "An-Nahl", surahNumber: 16, ayah: "97" },
    ],
  },
  {
    myth: "الحجاب قمعٌ للمرأة وفرضٌ ذكوريّ.",
    reality: "الحجاب أمرٌ من الله — لا من الرجل — لحفظ كرامة المرأة لا لإخفائها.",
    body: [
      "أمر الله المؤمنات بالحجاب احترامًا لهنّ، لا تقييدًا. وأمر الرجال أوّلًا بغضّ البصر والعفّة قبل أن يُؤمر النساء بالحجاب.",
      "ملايين المسلمات حول العالم — أطبّاء ومهندسات وعالمات — يخترن الحجاب بحرّيّة كاملة، لأنّه تعبيرٌ عن إيمانهنّ، لا قيدٌ من أحد.",
    ],
    citations: [
      { type: "quran", surahAr: "النور", surahEn: "An-Nur", surahNumber: 24, ayah: "30-31" },
      { type: "quran", surahAr: "الأحزاب", surahEn: "Al-Ahzab", surahNumber: 33, ayah: "59" },
    ],
  },
  {
    myth: "الإسلام يبيح ضرب الزوجة.",
    reality: "الإسلام حرّم إيذاء المرأة، والنبيّ ﷺ لم يضرب امرأةً قطّ.",
    body: [
      "النبيّ ﷺ قال: «خيركم خيركم لأهله، وأنا خيركم لأهلي». وكان أرحم الناس بنسائه.",
      "الآية التي يُساء فهمها في سورة النساء تتحدّث عن خطواتٍ تربويّة متدرّجة لحلّ نزاعٍ خطير، آخرها إشارةٌ رمزيّة غير مؤذية — وقد فسّرها النبيّ ﷺ نفسه بأنّها لا تكون ضربًا مبرّحًا ولا على الوجه ولا تُسبّب أذًى.",
    ],
    citations: [
      {
        type: "hadith",
        collectionAr: "الترمذي",
        collectionEn: "Jami` at-Tirmidhi",
        number: "3895",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        narratorAr: "عائشة",
        narratorEn: "Aisha",
        url: "https://sunnah.com/tirmidhi:3895",
      },
      {
        type: "hadith",
        collectionAr: "أبو داود",
        collectionEn: "Sunan Abi Dawud",
        number: "2142",
        gradeAr: "حسن",
        gradeEn: "Hasan",
        url: "https://sunnah.com/abudawud:2142",
      },
    ],
  },
  {
    myth: "المرأة في الإسلام لا ترث ولا تملك.",
    reality: "المرأة في الإسلام تملك وترث وتتاجر باستقلال تامّ — قبل أوروبا بأكثر من 1300 سنة.",
    body: [
      "خديجة بنت خويلد رضي الله عنها كانت سيّدة أعمال غنيّة، والنبيّ ﷺ عمل عندها قبل الزواج.",
      "للمرأة في الإسلام ذمّةٌ ماليّة مستقلّة تمامًا عن الرجل — لا يحقّ لزوجها ولا لأبيها التصرّف في مالها دون إذنها.",
      "نصيبها من الميراث يختلف بحسب درجة القرابة والمسؤوليّة الماليّة، وقد ترث أكثر من الرجل في حالاتٍ كثيرة.",
    ],
    citations: [
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "7" },
      { type: "quran", surahAr: "النساء", surahEn: "An-Nisa", surahNumber: 4, ayah: "32" },
    ],
  },
  {
    myth: "الإسلام يُجبر المرأة على الزواج.",
    reality: "لا زواج في الإسلام بغير رضا المرأة — وقد ردّ النبيّ ﷺ زواجًا فُرض على فتاة.",
    body: [
      "جاءت فتاةٌ إلى النبيّ ﷺ تشكو أنّ أباها زوّجها بغير رضاها، فخيّرها النبيّ ﷺ بين إمضاء الزواج أو فسخه.",
      "هذا قبل أربعة عشر قرنًا — في زمنٍ كانت فيه المرأة في معظم الحضارات تُباع وتُورَّث.",
    ],
    citations: [
      {
        type: "hadith",
        collectionAr: "النسائي",
        collectionEn: "Sunan an-Nasa'i",
        number: "3269",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/nasai:3269",
      },
    ],
  },
];
