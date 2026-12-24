import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FUNDRAISING_PAUSED } from "@/lib/fundraising";
import { PiggyBank, Heart, Users, FileText, ShieldCheck } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/transparency")({
  head: () => ({
    meta: [
      { title: "الشفافيّة الماليّة — أين تذهب تبرّعاتك | الفطرة" },
      { name: "description", content: "بيانٌ تفصيليّ لأوجه صرف تبرّعات «الفطرة»: هدايا المسلمين الجدد، ترجمة المحتوى، ودعم الدعاة — بشفافيّةٍ كاملة." },
      { property: "og:title", content: "الشفافيّة الماليّة | الفطرة" },
      { property: "og:description", content: "أين تذهب تبرّعاتك؟ نبيّن كلّ شيء." },
      { property: "og:url", content: "/transparency" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/transparency" },
      { rel: "alternate", hreflang: "ar", href: "/transparency" },
      { rel: "alternate", hreflang: "en", href: "/en/transparency" },
    ],
  }),
  component: TransparencyPage,
});

const ALLOCATIONS = [
  { pct: 40, ar: "هدايا المسلمين الجدد", desc: "حقيبة الترحيب: مصحف، سجّادة صلاة، كتب، وسبحة.", icon: Heart, color: "text-rose-400" },
  { pct: 25, ar: "ترجمة المحتوى", desc: "ترجمة المقالات والفيديوهات إلى أكثر من 10 لغات.", icon: FileText, color: "text-sky-400" },
  { pct: 20, ar: "دعم الدعاة والمرشدين", desc: "تدريب المتطوّعين ومكافأة الوقت المخصّص للمرشدين.", icon: Users, color: "text-emerald" },
  { pct: 10, ar: "البنية التقنيّة", desc: "خوادم، دومين، أدوات ذكاء اصطناعي، وأمان الموقع.", icon: ShieldCheck, color: "text-indigo-400" },
  { pct: 5, ar: "احتياطيّ طوارئ", desc: "لأيّ ظرفٍ عاجل يخدم رسالة الموقع.", icon: PiggyBank, color: "text-gold" },
];

function TransparencyPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6">
        <section className="max-w-3xl mx-auto text-center mb-16">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            FINANCIAL TRANSPARENCY
          </div>
          <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
            الشفافيّة الماليّة
          </h1>
          <p className="font-arabic text-lg text-foreground/75 leading-loose">
            كلّ ريالٍ يصلنا أمانة. نُبيّن لك بوضوح أوجه صرف التبرّعات، ونعِدك بتقريرٍ ربع سنويٍّ مفصّل — لأنّ الأمانة في الدعوة كالأمانة في الفتوى.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
          {FUNDRAISING_PAUSED && (
            <p role="note" className="mt-8 rounded-2xl border border-gold/40 bg-gold/5 p-4 text-sm text-foreground/85 leading-loose font-arabic">
              التبرّع متوقّف حاليًّا، ولا نستقبل أيّ مبالغ. النسب أدناه خطّةٌ معلنة للتوزيع، وليست مبالغ صُرفت.
            </p>
          )}
        </section>

        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-8 text-center">الخطّة المعلنة لصرف التبرّعات</h2>
          <div className="space-y-3">
            {ALLOCATIONS.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.ar} className="flex items-center gap-4 p-5 rounded-2xl border border-border/60 bg-card">
                  <span className={`shrink-0 w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${a.color}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between mb-1">
                      <h3 className="font-arabic font-bold text-primary">{a.ar}</h3>
                      <span className="font-display font-bold text-gold text-lg">{a.pct}%</span>
                    </div>
                    <p className="font-arabic text-sm text-foreground/70">{a.desc}</p>
                    <div className="mt-2 h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div className="h-full bg-gold-gradient" style={{ width: `${a.pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="max-w-3xl mx-auto mb-16">
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-6 text-center">التقارير الربعيّة</h2>
          <div className="rounded-3xl border border-border/60 bg-card p-8 text-center">
            <p className="font-arabic text-foreground/75 leading-loose mb-6">
              نُعِدّ حاليًّا أوّل تقرير ماليّ ربعيّ سيُنشر على هذه الصفحة فور اكتمال أوّل ربعٍ من التشغيل. سيتضمّن التقرير:
            </p>
            <ul className="font-arabic text-right text-foreground/80 space-y-2 max-w-md mx-auto mb-6">
              <li>• إجماليّ التبرّعات المستلمة (بالأرقام).</li>
              <li>• عدد المسلمين الجدد الذين تلقّوا هدايا.</li>
              <li>• عدد اللغات التي تُرجمت إليها المحتويات.</li>
              <li>• عدد المرشدين المُطابَقين مع المسلمين الجدد.</li>
              <li>• أيّ فائض يُحوَّل إلى وقفٍ دائم.</li>
            </ul>
            <p className="font-arabic text-sm text-foreground/60 italic">
              ملاحظة: نحن مبادرة دعويّة مستقلّة في مرحلة التأسيس، ولسنا مؤسّسة خيريّة مرخّصة.
            </p>
          </div>
        </section>

        <section className="max-w-3xl mx-auto text-center">
          <h2 className="font-arabic text-2xl font-bold text-primary mb-4">تعهّدنا لك</h2>
          <p className="font-arabic text-foreground/75 leading-loose mb-8 max-w-xl mx-auto">
            لن نستخدم تبرّعاتك في دعاياتٍ سياسيّة، ولن نحوّلها لأيّ جهة خارج نطاق الرسالة الدعويّة المذكورة. لك الحقّ في طلب تفاصيل صرف تبرّعك في أيّ وقت.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {!FUNDRAISING_PAUSED && (
              <Link
                to="/donate"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition"
              >
                <Heart className="w-4 h-4" />
                تبرّع الآن
              </Link>
            )}
            <Link
              to="/transparency-board"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold/10 font-semibold transition"
            >
              لوحة الشفافيّة الحيّة
            </Link>
            <Link
              to="/reports"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold/10 font-semibold transition"
            >
              التقارير الشهريّة والسنويّة
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold/10 font-semibold transition"
            >
              اسأل عن تبرّعك
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
