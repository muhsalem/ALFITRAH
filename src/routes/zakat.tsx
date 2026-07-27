import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FiqhDisclaimer } from "@/components/site/FiqhDisclaimer";

export const Route = createFileRoute("/zakat")({
  head: () => ({
    meta: [
      { title: "الزكاة — أساسياتها ونصابها وحاسبتها · البيّنة" },
      { name: "description", content: "دليل مبسّط للزكاة: من تجب عليه، النصاب، المقدار (2.5%)، ومصارفها الثمانية، مع مثال حسابي." },
      { property: "og:title", content: "أساسيات الزكاة — البيّنة" },
      { property: "og:description", content: "من تجب عليه، النصاب، النسبة، والمصارف الثمانية — بشكل بسيط." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/zakat" }],
  }),
  component: ZakatPage,
});

const PILLARS = [
  { t: "من تجب عليه؟", b: "كل مسلم بالغ عاقل يملك النصاب فأكثر لمدة سنة قمرية كاملة (الحول)." },
  { t: "النصاب", b: "ما يعادل قيمة 85 غرامًا من الذهب، أو 595 غرامًا من الفضة — أيّهما أدنى في العُملة المحلية." },
  { t: "المقدار", b: "2.5% من صافي المال الفاضل بعد الحوائج الأصلية والديون المستحقة." },
  { t: "الأموال الزكوية", b: "النقود، الذهب، الفضة، أسهم التجارة، والأنعام السائمة، والزروع والثمار — كلٌّ بشروطه." },
];

const MASARIF = [
  "الفقراء",
  "المساكين",
  "العاملون عليها",
  "المؤلَّفة قلوبهم",
  "في الرقاب",
  "الغارمون",
  "في سبيل الله",
  "ابن السبيل",
];

function ZakatPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">ZAKAT</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">الزكاة</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          الركن الثالث من أركان الإسلام — طُهرةٌ للمال، ورحمةٌ للمجتمع.
        </p>
        <Link to="/new-muslim-hub" className="inline-block mt-6 text-sm text-gold hover:underline font-arabic">
          ← دليل المسلم الجديد
        </Link>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="font-arabic text-center text-xl md:text-2xl text-primary leading-loose mb-12 text-balance">
            ﴿ وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ ﴾ — البقرة: ٤٣
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {PILLARS.map((p, i) => (
              <div key={p.t} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/50 transition">
                <div className="text-xs text-gold font-display mb-2">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-arabic text-2xl font-bold text-primary mb-2">{p.t}</h3>
                <p className="font-arabic leading-loose text-foreground/85">{p.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-primary/5 border-y border-border/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-arabic text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
            المصارف الثمانية للزكاة
          </h2>
          <p className="font-arabic text-center text-muted-foreground max-w-2xl mx-auto mb-10 leading-loose">
            ﴿ إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ ﴾ — التوبة: ٦٠
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {MASARIF.map((m, i) => (
              <div key={m} className="rounded-xl border border-border/60 bg-card p-4 text-center hover:border-gold/50 transition">
                <div className="text-xs text-gold font-display mb-1">{String(i + 1).padStart(2, "0")}</div>
                <div className="font-arabic text-lg text-primary font-semibold">{m}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto rounded-2xl border border-gold/40 bg-card p-8">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-4">مثال حسابي بسيط</h2>
          <ul className="font-arabic space-y-3 leading-loose text-foreground/85">
            <li>• إذا ملكتَ ما يعادل نصاب الفضّة (نحو 595 غ فضة بالسعر الحالي) نقدًا لمدّة سنة كاملة،</li>
            <li>• فالزكاة الواجبة = <span className="text-gold font-bold">صافي المال × 2.5%</span></li>
            <li>• مثال: 10,000 وحدة عملة × 0.025 = <span className="text-gold font-bold">250 وحدة زكاة</span></li>
          </ul>
          <div className="mt-6 text-sm text-muted-foreground font-arabic">
            للحسابات التفصيلية (الذهب، الأسهم، العقارات المؤجَّرة) استشِر عالمًا موثوقًا في بلدك.
          </div>
        </div>
      </section>

      <FiqhDisclaimer lang="ar" />
    </main>
  );
}
