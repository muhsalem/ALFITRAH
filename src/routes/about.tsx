import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { PageLanguageBar } from "@/components/site/PageLanguageBar";
import { Heart, BookOpen, Globe, ShieldCheck, Users, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — الفطرة | منصّة دعويّة عالميّة" },
      {
        name: "description",
        content:
          "الفطرة: منصّة دعويّة هادئة تُعرّف غير المسلمين بالإسلام وترافق المسلمين الجدد في رحلتهم — بالقرآن والسنّة، بلا ضغط ولا أحكام.",
      },
      { property: "og:title", content: "من نحن — الفطرة" },
      {
        property: "og:description",
        content: "منصّة دعويّة عالميّة هادئة، تُعرّف بالإسلام بأسلوب علميّ موثّق.",
      },
      { property: "og:url", content: "/about" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_AR" },

      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "الفطرة — من نحن" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "من نحن — الفطرة" },
      { name: "twitter:description", content: "منصّة دعويّة عالميّة هادئة، تُعرّف بالإسلام بأسلوب علميّ موثّق." },

    ],
    links: [{ rel: "canonical", href: "/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "من نحن — الفطرة",
          inLanguage: "ar",
          isPartOf: { "@type": "WebSite", name: "Al-Fitrah — الفطرة" },
        }),
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Heart,
    title: "بلا ضغط",
    desc: "ندعو بالحكمة والموعظة الحسنة. لا نُلحّ، لا نُحرج، ولا نُصدر أحكامًا.",
  },
  {
    icon: BookOpen,
    title: "مصادر موثّقة",
    desc: "كلّ آيةٍ مع سورتها ورقمها، وكلّ حديثٍ مع راويه ودرجته ومصدره الأصليّ.",
  },
  {
    icon: Globe,
    title: "للعالم كلّه",
    desc: "محتوى بعدّة لغات يُخاطب كلّ خلفيّة فكريّة وثقافيّة باحترام.",
  },
  {
    icon: ShieldCheck,
    title: "خصوصيّتك أوّلًا",
    desc: "لا تسجيل إلزاميّ، لا تتبّع. اختياراتك تبقى في متصفّحك.",
  },
  {
    icon: Users,
    title: "مرافقة لا محاضرة",
    desc: "نُرافقك في رحلتك خطوةً بخطوة — قبل الإسلام وبعده.",
  },
  {
    icon: Sparkles,
    title: "هدوء وجمال",
    desc: "تجربة بصريّة هادئة تليق بقدسيّة الموضوع وعمق السؤال.",
  },
];

function AboutPage() {
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />
      <main className="pt-28 pb-24 px-6">
        <PageLanguageBar path="/about" />
        <section className="max-w-3xl mx-auto text-center mb-20">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            AL-FITRAH · الفطرة
          </div>
          <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
            دعوةٌ هادئة إلى أعظم سؤال في حياتك
          </h1>
          <p className="font-arabic text-lg text-foreground/75 leading-loose">
            «الفطرة» منصّة دعويّة عالميّة، تُقدّم الإسلام بصورته الصافية من القرآن
            والسنّة الصحيحة. نُخاطب العقل قبل العاطفة، ونحترم رحلتك مهما طالت.
            هدفنا أن تصل إلى الحقيقة — بهدوء، ووضوح، وكرامة.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-gold-gradient" />
        </section>

        <section className="max-w-5xl mx-auto mb-20">
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary text-center mb-10">
            قيمنا
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-6 rounded-2xl border border-border/60 bg-card hover:border-gold/50 hover:shadow-elegant transition"
                >
                  <span className="inline-flex w-11 h-11 rounded-xl bg-gold-gradient/20 border border-gold/30 items-center justify-center text-gold mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-arabic text-lg font-bold text-primary mb-2">
                    {v.title}
                  </h3>
                  <p className="font-arabic text-sm text-foreground/70 leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="max-w-3xl mx-auto mb-20 text-center" aria-labelledby="about-owner">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            مَن وراء «الفطرة»؟
          </div>
          <h2 id="about-owner" className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-6">
            وقفٌ لله تعالى
          </h2>
          <p className="font-arabic text-lg text-foreground/80 leading-loose">
            «الفطرة» وقفٌ لله، أراد صاحبه أن يكون مجهولًا عند الناس، معلومًا عند الله.
            لذلك لا نذكر اسمه، ولا ننسب المنصّة إلى جهةٍ أو مؤسّسة.
          </p>
          <p className="font-arabic text-sm text-foreground/65 leading-loose mt-4">
            إخفاء الاسم لا يُغني عن التوثيق: كلّ صفحة تُبيّن مصادرها وحالة مراجعتها، لتحكم على المحتوى بدليله لا باسم صاحبه.
          </p>
        </section>

        {/* Editorial standards & sources — trust builder */}
        <section className="max-w-4xl mx-auto mb-20">
          <div className="rounded-3xl border border-gold/25 bg-card p-8 md:p-12">
            <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4 text-center">
              معيار المحتوى
            </div>
            <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary text-center mb-6">
              كيف نضمن صحّة ما نُقدّم؟
            </h2>
            <ul className="font-arabic space-y-4 text-foreground/80 leading-loose">
              <li className="flex gap-3">
                <span className="text-gold shrink-0">◆</span>
                <span>كلّ آيةٍ قرآنيّة مع اسم السورة ورقمها، مطابقة لمصحف المدينة النبويّة.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold shrink-0">◆</span>
                <span>كلّ حديثٍ مع راويه (البخاري/مسلم/غيرهما) ودرجة صحّته وفق منهج المحدّثين.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold shrink-0">◆</span>
                <span>نستند إلى القرآن والسنّة ونبيّن الخلاف المعتبر، ونبدأ مع المسلم الجديد بأصول الإيمان والعبادة دون تشتيته بالتصنيفات والجدالات.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold shrink-0">◆</span>
                <span>في الشبهات الحديثة نحيل إلى مواد المؤسّسات الدعويّة — <a href="/trusted-sources" className="text-gold underline">مصادر خارجية</a>.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold shrink-0">◆</span>
                <span>الأسئلة الفقهيّة التفصيليّة نُحيلها دائمًا إلى العلماء المتخصّصين — لا نُصدر فتاوى.</span>
              </li>
            </ul>
            <div className="mt-8 p-5 rounded-2xl bg-muted/40 border border-border/50">
              <p className="font-arabic text-sm text-foreground/70 leading-loose">
                <span className="font-bold text-primary">ملاحظة صريحة:</span> «الفطرة» ليست جهةً إفتائيّة رسميّة. موادها وترجماتها لا تُعدّ مراجَعة بشريًا وشرعيًا إلا مع دليل للنص المنشور يظهر معه اسم المراجع ومؤهله وتاريخه. ذكر جهة خارجية لا يعني شراكة أو إشرافًا منها. نحن منصّة تعريف وتيسير. في المسائل الشرعيّة الحسّاسة، استشر عالمًا موثوقًا في بلدك أو راسل <a href="/contact" className="text-gold underline">فريقنا</a> لنُحيلك.
              </p>
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto bg-card border border-gold/30 rounded-3xl p-8 md:p-12 text-center shadow-elegant">
          <h2 className="font-arabic text-2xl md:text-3xl font-bold text-primary mb-4">
            عندك سؤال؟
          </h2>
          <p className="font-arabic text-foreground/70 mb-6">
            اكتب لنا بسرّيّة تامّة — وسنردّ بإذن الله.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition font-arabic"
          >
            تواصل معنا →
          </Link>
        </section>
      </main>
    </div>
  );
}
