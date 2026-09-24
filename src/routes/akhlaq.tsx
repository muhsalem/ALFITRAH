import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/akhlaq")({
  head: () => ({
    meta: [
      { title: "الأخلاق في الإسلام — الصدق والرحمة وحسن الخلق · الفرقان" },
      { name: "description", content: "منظومة الأخلاق في الإسلام: الصدق، الأمانة، الرحمة، برّ الوالدين، حقّ الجار، الوفاء بالعهد — بنصوصها من القرآن والسنّة وتطبيقها اليوميّ." },
      { property: "og:title", content: "الأخلاق في الإسلام — الفرقان" },
      { property: "og:description", content: "«إنّما بُعثت لأتمّم مكارم الأخلاق»." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/akhlaq" }],
  }),
  component: AkhlaqPage,
});

const VALUES = [
  { t: "الصدق", b: "«عليكم بالصدق، فإنّ الصدق يهدي إلى البرّ». الصدق في القول والمعاملة والوعد — حتى مع المخالف.", how: "لا تبالغ في وصف بضاعتك، ولا تَعِد بما لا تقدر عليه." },
  { t: "الأمانة", b: "﴿إنّ الله يأمركم أن تؤدّوا الأمانات إلى أهلها﴾. تشمل المال والسرّ والوظيفة والوقت.", how: "أعِد ما استُودعت، والتزم ساعات عملك كما لو كنت مراقَبًا." },
  { t: "الرحمة", b: "«الراحمون يرحمهم الرحمن». رحمةٌ بالناس والحيوان والبيئة، لا بأهل دينك وحدهم.", how: "لا تؤذِ حيوانًا، وارفق بمن هو أضعف منك سلطةً." },
  { t: "برّ الوالدين", b: "﴿فلا تقل لهما أفٍّ﴾ — حتى لو كانا على غير الإسلام؛ البرّ باقٍ والطاعة في المعروف.", how: "اتّصل بهما دوريًّا، وأنفق عليهما عند الحاجة، ولا ترفع صوتك." },
  { t: "حقّ الجار", b: "«ما زال جبريل يوصيني بالجار حتى ظننت أنّه سيورّثه». والجار يشمل غير المسلم.", how: "أهدِ جارك، واكفُف أذاك عنه، وتفقّده إذا غاب." },
  { t: "الوفاء بالعهد", b: "﴿وأوفوا بالعهد إنّ العهد كان مسؤولًا﴾. نقض العهد من علامات النفاق العمليّ.", how: "احترم العقود والقوانين في البلد الذي تعيش فيه." },
  { t: "كفّ اللسان", b: "الغِيبة والنميمة والسخرية من كبائر ما يُهدم به الأجر، ولو كان القائل صائمًا قائمًا.", how: "إذا لم يكن في الكلام خير فالصمت أسلم." },
  { t: "العدل", b: "﴿ولا يجرمنّكم شنآنُ قومٍ على ألّا تعدلوا﴾ — العدل واجبٌ مع من تكره.", how: "احكم على الفعل لا على الشخص، واسمع الطرف الآخر." },
];

function AkhlaqPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">AKHLAQ</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">الأخلاق في الإسلام</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          «إنّما بُعثتُ لأتمّم مكارم الأخلاق» — الدين ليس شعائر فحسب، بل سلوكٌ يراه الناس فيك قبل أن يسمعوا منك.
        </p>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          {VALUES.map((v, i) => (
            <div key={v.t} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/50 transition">
              <div className="text-xs text-gold font-display mb-2">{String(i + 1).padStart(2, "0")}</div>
              <h2 className="font-arabic text-2xl font-bold text-primary mb-2">{v.t}</h2>
              <p className="font-arabic leading-loose text-foreground/85 mb-3">{v.b}</p>
              <p className="font-arabic text-sm text-foreground/65 border-t border-border/50 pt-3">
                <span className="text-gold">تطبيق اليوم: </span>{v.how}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-14 text-center">
          <p className="font-arabic text-xl text-primary leading-loose mb-6 text-balance">
            ﴿ وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ ﴾ — القلم: ٤
          </p>
          <div className="flex flex-wrap justify-center gap-3 font-arabic text-sm">
            <Link to="/seerah" className="text-gold hover:underline">السيرة النبويّة ←</Link>
            <Link to="/new-muslim-hub" className="text-gold hover:underline">دليل المسلم الجديد ←</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
