import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Heart, BookOpen, Globe, ShieldCheck, Users, Sparkles } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن — البيّنة | منصّة دعويّة عالميّة" },
      {
        name: "description",
        content:
          "البيّنة: منصّة دعويّة هادئة تُعرّف غير المسلمين بالإسلام وترافق المسلمين الجدد في رحلتهم — بالقرآن والسنّة، بلا ضغط ولا أحكام.",
      },
      { property: "og:title", content: "من نحن — البيّنة" },
      {
        property: "og:description",
        content: "منصّة دعويّة عالميّة هادئة، تُعرّف بالإسلام بأسلوب علميّ موثّق.",
      },
      { property: "og:url", content: "/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "من نحن — البيّنة",
          inLanguage: "ar",
          isPartOf: { "@type": "WebSite", name: "Al-Bayyinah — البيّنة" },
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
        <section className="max-w-3xl mx-auto text-center mb-20">
          <div className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">
            AL-BAYYINAH · البيّنة
          </div>
          <h1 className="font-arabic text-4xl md:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
            دعوةٌ هادئة إلى أعظم سؤال في حياتك
          </h1>
          <p className="font-arabic text-lg text-foreground/75 leading-loose">
            «البيّنة» منصّة دعويّة عالميّة، تُقدّم الإسلام بصورته الصافية من القرآن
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
