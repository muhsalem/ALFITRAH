import { createFileRoute } from "@tanstack/react-router";
import { MythPage, type MythBlock } from "@/components/site/MythPage";

export const Route = createFileRoute("/slavery-islam")({
  head: () => ({
    meta: [
      { title: "الإسلام والرقّ — الحقيقة التاريخيّة | البيّنة" },
      {
        name: "description",
        content:
          "هل شرَّع الإسلام العبوديّة؟ كيف عالج الإسلام الرقّ الموجود قبله، وفتح كلّ الأبواب لتحريره تدريجيًّا.",
      },
      { property: "og:title", content: "الإسلام والرقّ | البيّنة" },
      { property: "og:description", content: "الموقف التاريخيّ للإسلام من الرقّ." },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/slavery-islam" },
    ],
    links: [{ rel: "canonical", href: "/slavery-islam" }],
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
      eyebrow="ISLAM & SLAVERY"
      title="الإسلام والرقّ — القصّة كاملة"
      intro="الرقّ كان نظامًا عالميًّا سائدًا قبل الإسلام بآلاف السنين. لم يُلغِه الإسلام دفعةً واحدة، لكنّه فتح كلّ الأبواب لتحريره، وضاق مصادره، ورفَّق أحكامه إلى حدٍّ لم يعرفه العالم من قبل ولا من بعد."
      blocks={BLOCKS}
    />
  ),
});

const BLOCKS: MythBlock[] = [
  {
    myth: "الإسلام هو من أوجد الرقّ.",
    reality: "الرقّ كان قائمًا في كلّ حضارات العالم قبل الإسلام بآلاف السنين — بابل، مصر، اليونان، روما، الفرس.",
    body: [
      "حين جاء الإسلام كان الرقّ نظامًا اقتصاديًّا واجتماعيًّا لا يمكن إلغاؤه بجرّة قلم دون انهيار المجتمع.",
      "منهج الإسلام: تجفيف المنابع + توسيع أبواب العتق + الرحمة بالموجودين — استراتيجيّة إلغاء تدريجيّ.",
    ],
  },
  {
    myth: "الإسلام أباح استرقاق الأحرار.",
    reality: "الإسلام حرّم استرقاق أيّ حرٍّ تحريمًا قاطعًا — المصدر الوحيد كان أسرى الحرب المشروعة.",
    body: [
      "قال النبيّ ﷺ في الحديث القدسيّ: «ثلاثة أنا خصمهم يوم القيامة … ورجل باع حرًّا فأكل ثمنه».",
      "قبل الإسلام كان الإنسان يُستعبَد للدَّين، أو للفقر، أو للحسب. الإسلام أغلق كلّ هذه الأبواب.",
      "أسرى الحرب أنفسهم كان الإمام مخيَّرًا بين: المنّ (الإطلاق) أو الفداء أو الاسترقاق — والأصل المنّ أو الفداء.",
    ],
    citations: [
      {
        type: "hadith",
        collectionAr: "البخاري",
        collectionEn: "Sahih al-Bukhari",
        number: "2227",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/bukhari:2227",
      },
      { type: "quran", surahAr: "محمد", surahEn: "Muhammad", surahNumber: 47, ayah: "4" },
    ],
  },
  {
    myth: "الإسلام لم يُشجّع على تحرير العبيد.",
    reality: "جعل الإسلام تحرير الرقاب من أعظم القربات، وكفّارةً لأكبر الذنوب.",
    body: [
      "كفّارة القتل الخطأ: تحرير رقبة. كفّارة الظهار: تحرير رقبة. كفّارة الحنث في اليمين: تحرير رقبة أو إطعام. كفّارة إفطار رمضان عمدًا: تحرير رقبة.",
      "قال النبيّ ﷺ: «من أعتق رقبة مسلمة أعتق الله بكلّ عضوٍ منه عضوًا منه من النار».",
      "المكاتَبة: يحقّ للعبد أن يشتري نفسه بأقساطٍ، ويجب على سيّده الموافقة. والدولة الإسلاميّة تدفع من الزكاة لتحريره.",
    ],
    citations: [
      { type: "quran", surahAr: "التوبة", surahEn: "At-Tawbah", surahNumber: 9, ayah: "60" },
      {
        type: "hadith",
        collectionAr: "البخاري",
        collectionEn: "Sahih al-Bukhari",
        number: "2517",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/bukhari:2517",
      },
    ],
  },
  {
    myth: "معاملة العبيد في الإسلام كانت قاسية.",
    reality: "معاملة الإسلام للعبيد كانت أرحم بمراحل من كلّ الحضارات المعاصرة له وبعده.",
    body: [
      "قال النبيّ ﷺ: «إخوانكم خَوَلُكم، جعلهم الله تحت أيديكم، فمن كان أخوه تحت يده فليطعمه ممّا يأكل، وليلبسه ممّا يلبس، ولا يُكلِّفه ما يغلبه، فإن كلّفه فليُعِنه».",
      "وصيّته الأخيرة ﷺ عند الموت: «الصلاةَ الصلاةَ، وما ملكت أيمانكم».",
      "بلال الحبشيّ رضي الله عنه — عبد أُعتِق — صار مؤذّن الرسول وأميرًا في الشام. ما من حضارةٍ سبقت هذا التسامح العرقيّ.",
    ],
    citations: [
      {
        type: "hadith",
        collectionAr: "البخاري",
        collectionEn: "Sahih al-Bukhari",
        number: "30",
        gradeAr: "صحيح",
        gradeEn: "Sahih",
        url: "https://sunnah.com/bukhari:30",
      },
    ],
  },
];
