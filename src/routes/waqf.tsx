import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FundraisingPaused } from "@/components/site/FundraisingPaused";
import { FUNDRAISING_PAUSED, pausedHead } from "@/lib/fundraising";
import { RecurringWaqfForm } from "@/components/site/RecurringWaqfForm";
import { Landmark, Infinity as InfinityIcon, ShieldCheck, Sprout, HandHeart, FileText } from "lucide-react";

export const Route = createFileRoute("/waqf")({
  head: () => FUNDRAISING_PAUSED ? pausedHead("/waqf") : ({
    meta: [
      { title: "الوقف الرقميّ — صدقة جارية تعيش بعدك | الفطرة" },
      { name: "description", content: "شارك في وقف «الفطرة» الرقميّ: أهداف واضحة، آليّة صرف معلنة، وتحديثات دوريّة — مع نموذج تبرّع متكرّر شهريّ أو سنويّ." },
      { property: "og:title", content: "الوقف الرقميّ للبيّنة — الأهداف وآليّة الصرف" },
      { property: "og:description", content: "صدقة جارية شفّافة: أهداف التمويل، كيف يُصرف كلّ دولار، وتحديثات دوريّة معلنة." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/waqf" },
      { property: "og:locale", content: "ar_AR" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "الوقف الرقميّ للبيّنة" },
      { name: "twitter:description", content: "أهداف التمويل، آليّة الصرف، والتحديثات — مع تبرّع متكرّر." },
    ],
    links: [
      { rel: "canonical", href: "/waqf" },
      { rel: "alternate", hreflang: "ar", href: "/waqf" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "ما الفرق بين الوقف والصدقة الجارية في الفطرة؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "الوقف يُحبس أصله ويُنفَق من ريعه على تشغيل المنصّة، أمّا الصدقة الجارية فتُصرف مباشرةً على بندٍ مستمرّ الأثر كالترجمة أو هدايا المسلمين الجدد.",
              },
            },
            {
              "@type": "Question",
              name: "كيف تُصرف التبرّعات وكيف أتحقّق من ذلك؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "تُصرف وفق نسب معلنة على التقنية والترجمة والهدايا والمراجعة الشرعيّة، وتُنشر الأرقام المتحقّقة في لوحة الشفافيّة الحيّة وتقارير شهريّة وسنويّة قابلة للتحميل.",
              },
            },
            {
              "@type": "Question",
              name: "هل يمكنني إيقاف التبرّع المتكرّر؟",
              acceptedAnswer: {
                "@type": "Answer",
                text: "نعم، يمكن إيقاف الاشتراك في أيّ وقت دون رسوم، وتسجيل التعهّد لا يخصم أيّ مبلغ قبل تأكيدك.",
              },
            },
          ],
        }),
      },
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

const GOALS = [
  { title: "تشغيل المنصّة سنة كاملة", target: "٣٦٬٠٠٠$", desc: "خوادم، نطاقات، تخزين، واستدعاءات الذكاء الاصطناعيّ لخدمة الزوّار على مدار الساعة." },
  { title: "ترجمة المحتوى الأساسيّ", target: "٢٤٬٠٠٠$", desc: "ترجمة ومراجعة المحتوى الجوهريّ إلى اللغات الأكثر طلبًا بين الباحثين عن الإسلام." },
  { title: "هدايا المسلمين الجدد", target: "١٨٬٠٠٠$", desc: "صناديق هدايا تصل إلى بيوت من أسلموا حديثًا: مصحف، كتب أذكار، وأساسيّات العبادة." },
];

const ALLOCATION = [
  { label: "التقنية والتشغيل", pct: 35, note: "خوادم، نطاقات، أمان، ونماذج الذكاء الاصطناعيّ." },
  { label: "الترجمة والمحتوى", pct: 30, note: "مترجمون ومحرّرون ومراجعة لغويّة." },
  { label: "هدايا المسلمين الجدد", pct: 20, note: "تجهيز الصناديق وشحنها." },
  { label: "المراجعة الشرعيّة", pct: 10, note: "لجنة علميّة تراجع كلّ محتوى قبل النشر." },
  { label: "احتياطيّ الطوارئ", pct: 5, note: "يُحفظ لتغطية انقطاع التمويل ويُعلن استخدامه." },
];

const UPDATES = [
  { state: "قيد التحصيل", desc: "سُجِّل تعهّدك وأُصدر رقم إيصال، ولم تُستلم الدفعة بعد." },
  { state: "مؤكَّد", desc: "وصلت الدفعة وتحقّق منها إشعار مزوّد الدفع الموقَّع، وظهرت في لوحة الشفافيّة." },
  { state: "مخصَّص لبند", desc: "أُدرج المبلغ ضمن بندٍ معلن من بنود الصرف أعلاه." },
  { state: "تقرير أثر", desc: "نُشر في التقرير الدوريّ ما تحقّق فعليًّا بهذا المبلغ من ترجمة أو هدايا أو تشغيل." },
];

const LEVELS = [
  { amount: "٥٠$", label: "شريكٌ في الوقف", perk: "يُموِّل ترجمة صفحة كاملة إلى لغة جديدة." },
  { amount: "٢٥٠$", label: "راعٍ شهريّ", perk: "يُغطّي خوادم يومٍ كاملٍ من عمل المنصّة." },
  { amount: "١٠٠٠$", label: "مؤسِّس وقف", perk: "يُموّل ١٠ هدايا مسلم جديد + ترجمة قسم كامل." },
  { amount: "١٠٬٠٠٠$+", label: "وقفٌ مسمّى", perk: "قسم أو لغة يحمل اسم مُتبرِّعك أو والديك، ما بقيت المنصّة." },
];

function WaqfPage() {
  return FUNDRAISING_PAUSED ? <FundraisingPaused /> : <OpenWaqfPage />;
}

function OpenWaqfPage() {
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
            المنصات تُغلق حين ينتهي التمويل. وقف «الفطرة» يجعل هذا المشروع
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

        {/* الأهداف */}
        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-3">أهداف الوقف المعلنة</h2>
          <p className="text-center text-sm text-foreground/70 mb-10">
            أهداف تشغيليّة سنويّة نُعلنها مسبقًا، ونُحدّث نسبة تحقّقها في لوحة الشفافيّة الحيّة.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {GOALS.map((g) => (
              <div key={g.title} className="rounded-2xl border border-border/60 bg-card p-6">
                <div className="text-sm font-semibold text-primary mb-2">{g.title}</div>
                <div className="text-2xl font-display text-gold mb-3">{g.target}</div>
                <p className="text-sm text-foreground/70 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* آلية الصرف */}
        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-10">آليّة الصرف</h2>
          <div className="rounded-3xl border border-border/60 bg-card p-6 md:p-8 space-y-5">
            {ALLOCATION.map((a) => (
              <div key={a.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-primary font-semibold">{a.label}</span>
                  <span className="text-gold font-display">{a.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div className="h-full bg-gold" style={{ width: `${a.pct}%` }} />
                </div>
                <p className="text-xs text-foreground/65 mt-1.5 leading-relaxed">{a.note}</p>
              </div>
            ))}
            <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t border-border/60">
              لا تُصرف أيّ مبالغ خارج هذه البنود إلّا بقرار معلن يُنشر في التقارير الدوريّة، وتُوثَّق كلّ دفعة
              بإيصال يمكن تتبّعه عبر رقمه.
            </p>
          </div>
        </section>

        {/* حالات التحديث */}
        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-10">حالات التحديث</h2>
          <ol className="relative space-y-5">
            {UPDATES.map((u) => (
              <li key={u.state} className="rounded-2xl border border-border/60 bg-card p-5 flex gap-4">
                <span className="w-2.5 h-2.5 mt-2 rounded-full bg-gold shrink-0" />
                <div>
                  <div className="text-primary font-semibold mb-1">{u.state}</div>
                  <p className="text-sm text-foreground/70 leading-relaxed">{u.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="text-center mt-6 flex flex-wrap gap-4 justify-center text-sm">
            <Link to="/transparency-board" className="text-gold hover:underline">لوحة الشفافيّة الحيّة</Link>
            <Link to="/reports" className="text-gold hover:underline">التقارير الشهريّة والسنويّة</Link>
            <Link to="/donation-status" className="text-gold hover:underline">تتبّع حالة تبرّعك</Link>
          </div>
        </section>

        {/* نموذج تبرّع متكرّر */}
        <section id="recurring" className="max-w-2xl mx-auto mb-20">
          <RecurringWaqfForm />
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
