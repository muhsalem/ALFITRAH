import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

const BLOCKS: MythBlock[] = [
  {
    myth: "البوذيّة والإسلام متعارضان تمامًا.",
    reality: "يشتركان في نقد التعلّق بالدنيا، والدعوة إلى تزكية النفس والرحمة بالمخلوقات — لكنّهما يفترقان في الغاية.",
    body: [
      "البوذيّة تسعى إلى التحرّر من دورة المعاناة (السامسارا) عبر إخماد الرغبات.",
      "الإسلام يوافق أنّ التعلّق بالدنيا سبب الشقاء («وما الحياة الدنيا إلّا متاع الغرور»)، لكنّه يقدّم غايةً أسمى: معرفة الله ولقاؤه.",
      "المعاناة ليست عدوًّا يُقاوَم بالإخماد، بل ابتلاءٌ يُقاوَم بالصبر والتوكّل والدعاء.",
    ],
    citations: [
      { type: "quran", surahAr: "آل عمران", surahEn: "Aal Imran", surahNumber: 3, ayah: "185" },
    ],
  },
  {
    myth: "البوذيّة تكفي: لماذا نحتاج إلهًا أصلًا؟",
    reality: "البوذيّة تعالج المعاناة، لكن لا تُجيب: من أين جئنا؟ ولماذا وُجدنا؟ الإسلام يجيب.",
    body: [
      "بوذا نفسه لم يُنكر الخالق صراحةً — بل سكت عن الأسئلة الميتافيزيقيّة الكبرى ركّز على الأخلاق العمليّة.",
      "الإنسان يحمل سؤالًا فطريًّا: «لماذا؟» — والإسلام يجيب: «وما خلقت الجنّ والإنس إلّا ليعبدون».",
      "بدون خالقٍ، الأخلاق نسبيّة، والغاية عدم. مع الله، للأخلاق مرجع، وللحياة معنى.",
    ],
    citations: [
      { type: "quran", surahAr: "الذاريات", surahEn: "Adh-Dhariyat", surahNumber: 51, ayah: "56" },
    ],
  },
  {
    myth: "التناسخ (Reincarnation) أعدل من الحساب يوم القيامة.",
    reality: "التناسخ يجعل الظالم يُعاقَب على ظلمٍ لا يتذكّره — والإسلام يعاقب على ما تفعله واعيًا مختارًا.",
    body: [
      "لو نُقلت روحك إلى جسدٍ آخر بلا ذاكرة، فأنت لست أنت — والعقوبة لا معنى لها.",
      "الإسلام: تُبعَث بذاكرتك وعقلك، تُوزَن أعمالك، وتُحاسَب على ما اخترته أنت — هذا هو العدل التامّ.",
      "«فمن يعمل مثقال ذرّة خيرًا يره، ومن يعمل مثقال ذرّة شرًّا يره».",
    ],
    citations: [
      { type: "quran", surahAr: "الزلزلة", surahEn: "Az-Zalzalah", surahNumber: 99, ayah: "7-8" },
    ],
  },
  {
    myth: "الإسلام مادّيّ، والبوذيّة روحانيّة.",
    reality: "الإسلام دين الروح والجسد معًا — لا يفصل بينهما ولا يُهمل أحدهما.",
    body: [
      "الصلاة والصوم والذكر تمارين روحيّة عميقة، والتصوّف الإسلاميّ الأصيل مدرسةٌ للتزكية الداخليّة.",
      "لكن الإسلام لا يزهد في العمل والزواج والمجتمع — بل يرى ذلك ميدانًا للعبادة أيضًا.",
      "قال ﷺ: «لا رهبانيّة في الإسلام» — الروحانيّة تُمارَس داخل الحياة، لا بالانسحاب منها.",
    ],
  },
  {
    myth: "الرحمة عند بوذا أعمق منها عند محمّد ﷺ.",
    reality: "النبيّ ﷺ قال: «لا يُؤمن أحدكم حتّى يحبّ لأخيه ما يحبّ لنفسه» — وأمر بالرفق بالحيوان والجار والخصم.",
    body: [
      "قال ﷺ: «الرّاحمون يرحمهم الرحمن، ارحموا من في الأرض يرحمكم من في السماء».",
      "دخلت امرأة النار في هرّةٍ حبستها، ودخلت بغيّ الجنّة في كلبٍ سقته — الرحمة بالحيوان تُدخل الجنّة.",
      "الرحمة في الإسلام ليست عاطفةً فحسب، بل نظامٌ حياتيّ: زكاةٌ للفقير، وحقوقٌ للجار، وعفوٌ عن المسيء.",
    ],
    citations: [
      { type: "hadith", collectionAr: "البخاري", collectionEn: "Sahih al-Bukhari", number: "13", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/bukhari:13" },
      { type: "hadith", collectionAr: "الترمذي", collectionEn: "Jami' at-Tirmidhi", number: "1924", gradeAr: "صحيح", gradeEn: "Sahih", url: "https://sunnah.com/tirmidhi:1924" },
    ],
  },
];

export const Route = createFileRoute("/buddhism-islam")({
  head: () => ({
    meta: [
      { title: "الإسلام والبوذيّة — المعنى والغاية | البيّنة" },
      { name: "description", content: "الإسلام والبوذيّة: نقاط اللقاء والافتراق، ولماذا يعطي الإسلام الحياةَ معنى تتجاوز إخماد الرغبات." },
      { property: "og:title", content: "الإسلام والبوذيّة | البيّنة" },
      { property: "og:description", content: "ما بعد المعاناة — معرفةُ الله." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/buddhism-islam" },
    ],
    links: [
      { rel: "canonical", href: "/buddhism-islam" },
      { rel: "alternate", hreflang: "ar", href: "/buddhism-islam" },
      { rel: "alternate", hreflang: "en", href: "/en/buddhism-islam" },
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
      eyebrow="ISLAM & BUDDHISM"
      title="الإسلام والبوذيّة — طريقٌ إلى المعنى"
      intro="البوذيّة تعالج المعاناة، والإسلام يجيب عن المعنى. الطريقان يلتقيان في تزكية النفس، ويفترقان في الغاية القصوى."
      blocks={BLOCKS}
    />
  ),
});
