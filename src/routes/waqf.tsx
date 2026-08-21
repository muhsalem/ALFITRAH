import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Landmark, Infinity as InfinityIcon, ShieldCheck, Sprout, HandHeart, FileText } from "lucide-react";

export const Route = createFileRoute("/waqf")({
  head: () => ({
    meta: [
      { title: "الوقف الرقميّ — صدقة جارية تعيش بعدك | البيّنة" },
      { name: "description", content: "شارك في وقف «البيّنة» الرقميّ: منظومة دعوية عالميّة تُموّل الخوادم والترجمة والمحتوى — أجرٌ يستمرّ ما بقيت المنصّة." },
      { property: "og:title", content: "الوقف الرقميّ للبيّنة" },
      { property: "og:description", content: "صدقة جارية تدعم دعوة الإسلام في أكثر من ١٥ لغة." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/waqf" },
      { property: "og:locale", content: "ar_AR" },
    ],
    links: [
      { rel: "canonical", href: "/waqf" },
      { rel: "alternate", hrefLang: "ar", href: "/waqf" },
    ],
  }),
  component: WaqfPage,
});

const PILLARS = [
  { icon: Sprout, title: "الخوادم والبنية التقنيّة", desc: "خوادم، دومين، تخزين، ذكاء اصطناعي — تكاليف شهريّة ثابتة تضمن بقاء المنصة." },
  { icon: FileText, title: "الترجمة إلى ١٠٠+ لغة", desc: "ترجمة احترافيّة تراعي السياق الثقافي، لا حرفيّة، تصل بالرسالة إلى كلّ قلب." },
  { icon: HandHeart, title: "هدايا المسلمين الجدد", desc: "مصحف، سجّادة، كتب أذكار، ولباس شرعي — هدية مادّية تصل إلى بيت كلّ من أسلم." },
  { icon: ShieldCheck, title: "المراجعة العلميّة والشرعيّة", desc: "مكافأة لجنة علماء وباحثين يراجعون كلّ محتوى قبل النشر." },
];

const LEVELS = [
  { amount: "٥٠$", label: "شريكٌ في الوقف", perk: "يُموِّل ترجمة صفحة كاملة إلى لغة جديدة." },
  { amount: "٢٥٠$", label: "راعٍ شهريّ", perk: "يُغطّي خوادم يومٍ كاملٍ من عمل المنصّة." },
  { amount: "١٠٠٠$", label: "مؤسِّس وقف", perk: "يُموّل ١٠ هدايا مسلم جديد + ترجمة قسم كامل." },
  { amount: "١٠٬٠٠٠$+", label: "وقفٌ مسمّى", perk: "قسم أو لغة يحمل اسم مُتبرِّعك أو والديك، ما بقيت المنصّة." },
];

function WaqfPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6 font-arabic">
        <section className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">DIGITAL WAQF</div>
          <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gold-gradient flex items-center justify-center">
            <Landmark className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 leading-tight">
            وقفٌ رقميٌّ… يعيشُ بعدَك
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 leading-loose">
            المنصات تُغلق حين ينتهي التمويل. وقف «البيّنة» يجعل هذا المشروع
            <strong className="text-gold"> صدقةً جاريةً </strong>
            تعمل بينما أنت في قبرك، وتضخّ حسنات ما بقيت الأرض.
          </p>
          <div className="mx-auto mt-8 h-px w-32 bg-gold-gradient" />
        </section>

        <section className="max-w-3xl mx-auto bg-card border border-gold/30 rounded-3xl p-8 md:p-10 mb-16 text-center">
          <InfinityIcon className="w-10 h-10 text-gold mx-auto mb-4" />
          <p className="text-xl md:text-2xl text-primary leading-loose mb-4">
            «إذا مات ابنُ آدم انقطع عملُه إلا من ثلاث:
            <span className="text-gold"> صدقةٍ جارية</span>،
            وعلمٍ يُنتفعُ به، وولدٍ صالحٍ يدعو له».
          </p>
          <div className="text-xs text-muted-foreground tracking-widest">صحيح مسلم</div>
        </section>

        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-10">
            على ماذا يُنفَق وقفُك؟
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {PILLARS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-border/60 bg-card p-6 hover:border-gold/60 hover:shadow-elegant transition-all">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
                <p className="text-sm text-foreground/75 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-10">
            مستويات المشاركة في الوقف
          </h2>
          <div className="grid md:grid-cols-4 gap-4">
            {LEVELS.map((l) => (
              <div key={l.amount} className="rounded-2xl border border-border/60 bg-card p-6 text-center hover:border-gold/60 transition-all">
                <div className="text-3xl font-display font-bold text-gold mb-2">{l.amount}</div>
                <div className="text-sm font-semibold text-primary mb-3">{l.label}</div>
                <p className="text-xs text-foreground/70 leading-relaxed">{l.perk}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="max-w-2xl mx-auto text-center bg-gradient-to-br from-gold/10 to-transparent border border-gold/40 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
            شارك في الوقف الآن
          </h2>
          <p className="text-foreground/80 mb-8 leading-loose">
            كلّ من هُدي عبر هذه المنصّة، لك مثلُ أجره — بلا أن يُنقَص من أجره شيء.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              to="/donate"
              className="px-8 py-3 rounded-full bg-gold-gradient text-primary font-bold shadow-glow hover:shadow-elegant transition-shadow"
            >
              تبرّع الآن
            </Link>
            <Link
              to="/waqf-plans"
              className="px-8 py-3 rounded-full border-2 border-gold/60 text-gold hover:bg-gold/10 font-semibold transition"
            >
              خطّة شهريّة أو تقسيط
            </Link>
            <Link
              to="/transparency"
              className="px-8 py-3 rounded-full border border-border/60 hover:border-gold/60 font-semibold transition"
            >
              كيف تُصرَف تبرّعاتك؟
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
