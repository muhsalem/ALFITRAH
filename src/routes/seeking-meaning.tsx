import { createFileRoute, Link } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";
import { TrustBar } from "@/components/site/TrustBar";

const BLOCKS: MythBlock[] = [
  {
    myth: "أملك كلّ شيء تقريبًا، ومع ذلك أشعر بفراغٍ لا أفهمه.",
    reality: "الفراغ ليس عطلًا فيك — هو إشارة. لم تُخلق النفس لتشبع بما هو أصغر منها.",
    body: [
      "العمل والعلاقات والمتعة تُشبع حاجاتٍ حقيقيّة، لكنّها لا تُجيب عن سؤال «ولماذا كلّ هذا؟». فإذا سكتت الضجّة عاد السؤال.",
      "القرآن يسمّي الجواب: «ألا بذكر الله تطمئنّ القلوب». ليست وعظًا، بل وصفًا لعلاقةٍ بين المخلوق ومَن خلقه.",
      "لا نطلب منك أن تُصدّق هذا الآن. نطلب أن تلاحظ: متى بالضبط شعرت بالسكينة آخر مرّة؟ وممّ جاءت؟",
    ],
    citations: [
      { type: "quran", surahAr: "الرعد", surahEn: "Ar-Ra'd", surahNumber: 13, ayah: "28" },
    ],
  },
  {
    myth: "أبحث عن سلامٍ داخليّ، لا عن عقيدة ولا عن أحكام.",
    reality: "السلام الذي يدوم يحتاج جوابًا عن الموت — وإلّا فهو تسكينٌ مؤقّت.",
    body: [
      "التأمّل واليقظة الذهنيّة يُهدّئان الأعراض، وهذا نافع. لكن سؤال «إلى أين أنا ذاهب؟» يبقى بلا جواب.",
      "الإسلام لا يبدأ بقائمة أوامر، بل بمعنى: أنت مقصودٌ بالخلق، مُحاسَبٌ بالعدل، مرحومٌ بالمغفرة. الأحكام تأتي بعد أن يستقرّ المعنى.",
      "الصلاة نفسها في جوهرها لحظة انفصالٍ عن العالم خمس مرّات يوميًّا — أقرب ما يكون إلى ما تبحث عنه، لكن مع مَن يسمع.",
    ],
    citations: [
      { type: "quran", surahAr: "المؤمنون", surahEn: "Al-Mu'minun", surahNumber: 23, ayah: "115" },
    ],
  },
  {
    myth: "أخاف الموت ولا أعرف كيف أفكّر فيه.",
    reality: "الخوف من الموت طبيعيّ حين يكون الموت نهايةً عبثيّة. يتغيّر تمامًا حين يكون عودةً إلى عدلٍ ورحمة.",
    body: [
      "إن كان الموت فناءً مطلقًا، فكلّ ظلمٍ في التاريخ لم يُنصَف، وكلّ تضحيةٍ خفيّة ضاعت. هل يستقيم هذا مع شعورك الفطريّ بأنّ العدل حقيقة؟",
      "الإسلام يقول: لا تضيع ذرّة. «فمن يعمل مثقال ذرّة خيرًا يره».",
      "ولا يبدأ بتخويفك: أوّل ما يُعرّفك الله بنفسه أنّه «الرحمن الرحيم» — والرحمة تسبق الحساب.",
    ],
    citations: [
      { type: "quran", surahAr: "الزلزلة", surahEn: "Az-Zalzalah", surahNumber: 99, ayah: "7-8" },
    ],
  },
  {
    myth: "ماضيّ ثقيل — لا أظنّ أنّ أحدًا يقبلني.",
    reality: "لا وراثة للذنب في الإسلام، ولا وسيط للغفران. تبدأ من الصفر متى قرّرت.",
    body: [
      "لست مولودًا مذنبًا، ولا تُحاسَب بذنب أحد. «ولا تزر وازرة وزر أخرى».",
      "«قل يا عبادي الذين أسرفوا على أنفسهم لا تقنطوا من رحمة الله، إنّ الله يغفر الذنوب جميعًا» — عرضٌ مفتوح بلا شروطٍ مسبقة.",
      "وقال النبيّ ﷺ: «الإسلام يهدم ما كان قبله».",
    ],
    citations: [
      { type: "quran", surahAr: "الزمر", surahEn: "Az-Zumar", surahNumber: 39, ayah: "53" },
      { type: "hadith", collectionAr: "صحيح مسلم", collectionEn: "Sahih Muslim", number: "121", gradeAr: "صحيح", gradeEn: "Sahih" },
    ],
  },
  {
    myth: "لا أريد أن أنتمي إلى مجموعة تُملي عليّ من أكون.",
    reality: "الإسلام لا يُلغي شخصيّتك ولا ثقافتك — يُلغي عبوديّتك لغير الله فقط.",
    body: [
      "لا تُغيّر اسمك، ولا لغتك، ولا وطنك. تبقى أنت، مع بوصلةٍ مختلفة.",
      "التنوّع مقصودٌ في أصل الخطاب: «وجعلناكم شعوبًا وقبائل لتعارفوا».",
      "ولا سلطة كهنوتيّة بينك وبين الله؛ لا أحد يملك مغفرتك ولا حرمانك.",
    ],
    citations: [
      { type: "quran", surahAr: "الحجرات", surahEn: "Al-Hujurat", surahNumber: 49, ayah: "13" },
    ],
  },
];

export const Route = createFileRoute("/seeking-meaning")({
  head: () => ({
    meta: [
      { title: "أبحث عن معنى — البيّنة | لماذا نحن هنا؟" },
      { name: "description", content: "لمن يبحث عن معنى الحياة والسكينة أكثر من بحثه عن دين: الفراغ، الخوف من الموت، ثقل الماضي، وجوابٌ هادئ من القرآن." },
      { property: "og:title", content: "أبحث عن معنى — لماذا نحن هنا؟" },
      { property: "og:description", content: "بلا وعظ ولا ضغط — أسئلة المعنى وجوابها." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/seeking-meaning" }],
  }),
  component: SeekingMeaningPage,
});

function SeekingMeaningPage() {
  return (
    <>
      <MythPage
        eyebrow="MEANING"
        title="أبحث عن معنى"
        intro="لستَ ملحدًا ولا متديّنًا. أنت فقط تسأل: لماذا أنا هنا؟ ولماذا لا يكفيني ما عندي؟ — هذه الصفحة لك، بلا وعظٍ ولا دعوةٍ مستعجلة."
        blocks={BLOCKS}
        closing={
          <div className="text-center space-y-4">
            <p className="font-arabic text-foreground/80 leading-loose">
              خذ وقتك. لا يوجد عدّاد هنا، ولا أحد ينتظر قرارك.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/reflect" className="rounded-full border border-gold/40 px-5 py-2 text-sm text-gold hover:bg-gold/10 transition">
                جلسة تأمّل قصيرة
              </Link>
              <Link to="/agnostic" className="rounded-full border border-border px-5 py-2 text-sm hover:border-gold hover:text-gold transition">
                إن كان سؤالك: هل يمكن أصلًا أن نعرف؟
              </Link>
              <Link to="/explore" className="rounded-full border border-border px-5 py-2 text-sm hover:border-gold hover:text-gold transition">
                جولة هادئة بلا التزام
              </Link>
            </div>
          </div>
        }
      />
      <div className="px-6 pb-20 bg-background">
        <TrustBar path="/seeking-meaning" />
      </div>
    </>
  );
}
