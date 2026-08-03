import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/sahabah")({
  head: () => ({
    meta: [
      { title: "الصحابة — الجيل الأوّل ونماذج من كلّ خلفيّة · البيّنة" },
      { name: "description", content: "من هم الصحابة؟ نماذج من الجيل الأوّل: أبو بكر، عمر، بلال الحبشيّ، سلمان الفارسيّ، صهيب الروميّ، خديجة وعائشة — وتنوّع أعراقهم وطبقاتهم." },
      { property: "og:title", content: "الصحابة — البيّنة" },
      { property: "og:description", content: "جيلٌ من كلّ لونٍ وعرقٍ وطبقة، وحّدته كلمةٌ واحدة." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/sahabah" }],
  }),
  component: SahabahPage,
});

const PEOPLE = [
  { n: "أبو بكر الصدّيق", o: "تاجر من قريش", b: "أوّل من آمن من الرجال، أنفق ماله في عتق المستضعفين، وخلَف النبيّ ﷺ فحفظ وحدة الأمّة." },
  { n: "عمر بن الخطّاب", o: "من أشدّ خصوم الدعوة", b: "أسلم بعد عداوة شديدة، وأسّس الدواوين وبيت المال، واشتهر بعدله حتى مع غير المسلمين." },
  { n: "بلال بن رباح", o: "عبدٌ حبشيّ", b: "عُذّب على الرمضاء فقال: «أحدٌ أحد». صار مؤذّن النبيّ ﷺ — والدين لا يعرف لون البشرة." },
  { n: "سلمان الفارسيّ", o: "مجوسيّ ثم نصرانيّ ثم مسلم", b: "رحل يبحث عن الحقّ حتى وجده، وأشار بحفر الخندق — تجربةٌ تشبه رحلة كثيرٍ من الباحثين اليوم." },
  { n: "صهيب الروميّ", o: "رومي المنشأ", b: "ترك ماله كلّه ليهاجر بدينه، فقال النبيّ ﷺ: «ربح البيع أبا يحيى»." },
  { n: "خديجة بنت خويلد", o: "سيّدة أعمال مكّيّة", b: "أوّل من آمن على الإطلاق، وأنفقت ثروتها على الدعوة، وكانت سكن النبيّ ﷺ في أشدّ لحظاته." },
  { n: "عائشة بنت أبي بكر", o: "فقيهة ومحدّثة", b: "روت أكثر من ألفَي حديث، وكان كبار الصحابة يرجعون إليها في الفقه والتفسير." },
  { n: "أبو ذرّ الغفاريّ", o: "من قبيلةٍ تقطع الطريق", b: "زاهدٌ صدّاعٌ بالحقّ، وقف في وجه ترف الأغنياء ودافع عن حقّ الفقراء." },
];

function SahabahPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">COMPANIONS</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">الصحابة</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          الجيل الأوّل الذي رأى النبيّ ﷺ وآمن به. لم يكونوا عربًا فحسب: فيهم الحبشيّ والفارسيّ والروميّ، والعبد والسيّد، والرجل والمرأة.
        </p>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          {PEOPLE.map((p) => (
            <article key={p.n} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/50 transition">
              <h2 className="font-arabic text-2xl font-bold text-primary mb-1">{p.n}</h2>
              <div className="font-arabic text-xs text-gold mb-3">{p.o}</div>
              <p className="font-arabic leading-loose text-foreground/85">{p.b}</p>
            </article>
          ))}
        </div>

        <div className="max-w-3xl mx-auto mt-14 rounded-2xl border border-border/60 bg-card p-6 text-center">
          <p className="font-arabic leading-loose text-foreground/85">
            أهل السنّة والجماعة يحبّون الصحابة جميعًا، ويترضّون عنهم، ويكِلون ما شجر بينهم إلى الله — لا يسبّونهم ولا يغلون فيهم.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3 font-arabic text-sm">
            <Link to="/seerah" className="text-gold hover:underline">السيرة النبويّة ←</Link>
            <Link to="/trusted-sources" className="text-gold hover:underline">مصادر موثوقة ←</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
