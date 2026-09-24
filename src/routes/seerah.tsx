import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/seerah")({
  head: () => ({
    meta: [
      { title: "السيرة النبويّة — حياة محمد ﷺ في خطٍّ زمنيّ · الفرقان" },
      { name: "description", content: "خطّ زمنيّ موجز لحياة النبيّ محمد ﷺ: المولد، البعثة، الهجرة، بناء الدولة، فتح مكّة، وحجّة الوداع — بأحداثٍ مؤرَّخة ودروسٍ عمليّة." },
      { property: "og:title", content: "السيرة النبويّة — الفرقان" },
      { property: "og:description", content: "من مكّة إلى المدينة: 23 سنة غيّرت التاريخ." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/seerah" }],
  }),
  component: SeerahPage,
});

const TIMELINE = [
  { y: "٥٧٠م", t: "المولد", b: "وُلد في مكّة يتيم الأب، وماتت أمّه وهو في السادسة، فكفله جدّه ثم عمّه أبو طالب." },
  { y: "٥٩٥م", t: "الزواج من خديجة", b: "عمل بالتجارة واشتُهر بلقب «الصادق الأمين» قبل النبوّة، فتزوّجته خديجة رضي الله عنها." },
  { y: "٦١٠م", t: "البعثة", b: "نزل الوحي في غار حراء بأوّل آيات ﴿اقرأ﴾ — وكان أوّل أمرٍ في الإسلام هو القراءة." },
  { y: "٦١٣م", t: "الدعوة الجهريّة", b: "صدع بالدعوة فلاقى إيذاءً شديدًا هو وأصحابه، وثبت مع المستضعفين كبلال وسميّة." },
  { y: "٦١٥م", t: "الهجرة إلى الحبشة", b: "أرسل أصحابه إلى ملكٍ نصرانيّ عادل — نموذجٌ مبكر للتعايش وطلب العدل عند المخالف." },
  { y: "٦١٩م", t: "عام الحزن والطائف", b: "فقد خديجة وأبا طالب، وأُوذي في الطائف فقال: «اللهمّ اهدِ قومي فإنّهم لا يعلمون»." },
  { y: "٦٢٢م", t: "الهجرة إلى المدينة", b: "بداية التقويم الهجريّ، وتأسيس أوّل مجتمعٍ مدنيّ بوثيقة المدينة التي كفلت حقوق اليهود والمشركين." },
  { y: "٦٢٤م", t: "بدر", b: "أوّل مواجهة كبرى، وقد أطلق أسرى منها مقابل تعليم عشرة من المسلمين القراءة والكتابة." },
  { y: "٦٢٨م", t: "صلح الحديبية", b: "قبل شروطًا بدت مجحفة لأجل السلم، فكان الصلح أعظم فتحٍ سلميّ للدعوة." },
  { y: "٦٣٠م", t: "فتح مكّة", b: "دخلها منتصرًا فقال لمن آذوه وأخرجوه: «اذهبوا فأنتم الطلقاء» — عفوٌ عند المقدرة." },
  { y: "٦٣٢م", t: "حجّة الوداع", b: "خطبة جامعة: حرمة الدم والمال والعرض، ولا فضل لعربيّ على أعجميّ إلّا بالتقوى." },
  { y: "٦٣٢م", t: "الوفاة", b: "توفّي في المدينة ولم يترك دينارًا ولا درهمًا، وترك أمّةً وكتابًا محفوظًا." },
];

function SeerahPage() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      <SiteHeader lang="ar" />

      <section className="pt-32 pb-14 px-6 text-center border-b border-border/50">
        <div className="text-xs tracking-[0.4em] font-display text-gold mb-4 uppercase">SEERAH</div>
        <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-4">السيرة النبويّة</h1>
        <p className="font-arabic text-muted-foreground max-w-2xl mx-auto leading-loose">
          من أراد أن يعرف الإسلام فلينظر إلى الرجل الذي بلّغه. ثلاثٌ وعشرون سنة موثّقة بأدقّ ما وثّقه التاريخ.
        </p>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto relative">
          <div className="absolute top-0 bottom-0 right-4 w-px bg-border" aria-hidden />
          <ol className="space-y-6">
            {TIMELINE.map((e) => (
              <li key={e.y + e.t} className="relative pr-12">
                <span className="absolute right-[9px] top-2 w-3 h-3 rounded-full bg-gold" aria-hidden />
                <div className="rounded-2xl border border-border/60 bg-card p-5 hover:border-gold/50 transition">
                  <div className="font-display text-xs text-gold mb-1">{e.y}</div>
                  <h2 className="font-arabic text-xl font-bold text-primary mb-2">{e.t}</h2>
                  <p className="font-arabic leading-loose text-foreground/85">{e.b}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 text-center flex flex-wrap justify-center gap-3 font-arabic text-sm">
            <Link to="/sahabah" className="text-gold hover:underline">الصحابة ←</Link>
            <Link to="/akhlaq" className="text-gold hover:underline">الأخلاق ←</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
