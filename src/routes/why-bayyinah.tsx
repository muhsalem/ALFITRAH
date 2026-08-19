import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { TrustBar } from "@/components/site/TrustBar";
import { Logomark } from "@/components/site/Logomark";

export const Route = createFileRoute("/why-bayyinah")({
  head: () => ({
    meta: [
      { title: "لماذا البيّنة؟ — تموضع المنصّة بين منصّات التعريف بالإسلام" },
      {
        name: "description",
        content:
          "ما الذي يميّز البيّنة عن IslamReligion وWhyIslam وAboutIslam وIslamQA: رحلة شخصيّة، شفافية إسناد، حوكمة ذكاء اصطناعي، خصوصية أولًا، و22 لغة.",
      },
      { property: "og:title", content: "لماذا البيّنة؟ — تموضع المنصّة" },
      {
        property: "og:description",
        content: "رحلة لا موسوعة: إسناد شفّاف، حوكمة للمساعد الآليّ، خصوصية أولًا، و22 لغة.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Why Al-Bayyinah?" },
      { name: "twitter:description", content: "A journey, not an encyclopedia — transparent sourcing, AI governance, privacy-first." },
    ],
    links: [{ rel: "canonical", href: "/why-bayyinah" }],
  }),
  component: WhyBayyinah,
});

const PILLARS: { ar: string; en: string; body: string; num: string }[] = [
  {
    num: "01",
    ar: "رحلةٌ لا موسوعة",
    en: "A journey, not an encyclopedia",
    body: "أكثر المواقع أرشيفُ مقالات يبدأ من محرّك البحث وينتهي عنده. البيّنة تبدأ من حالِ قلبك: مسار متدرّج يعرف أين توقّفت، ويقترح الخطوة التالية وحدها — لا مئة رابط دفعةً واحدة.",
  },
  {
    num: "02",
    ar: "إسنادٌ ظاهرٌ على كلّ صفحة",
    en: "Provenance on every page",
    body: "مَن كتب؟ مَن راجع؟ متى؟ كم مصدرًا؟ وهل المسألة متّفق عليها أم فيها خلافٌ معتبر؟ يظهر ذلك في شريط الثقة أسفل كلّ صفحة، مع سياسة تصحيحٍ معلنة وزرّ إبلاغٍ في كلّ مكان.",
  },
  {
    num: "03",
    ar: "حوكمةٌ للمساعد الآليّ",
    en: "Governed AI, never a mufti",
    body: "المساعد يُفصح أنّه آليّ، ويمتنع عن الفتوى، ولا يخترع نصًّا ولا إسنادًا، ويحيلك إلى عالمٍ مؤهَّل عند المسائل الشخصيّة. سياسةٌ مكتوبة لا وعدٌ تسويقيّ.",
  },
  {
    num: "04",
    ar: "الخصوصيّة أوّلًا وسلامةُ الباحث",
    en: "Privacy-first and seeker safety",
    body: "التقدّم يُحفظ محليًّا افتراضيًّا، وتستطيع تصدير بياناتك أو محوها بضغطة. وزرّ الخروج السريع يمسح الأثر فورًا لمن يتصفّح في بيئةٍ غير آمنة.",
  },
  {
    num: "05",
    ar: "٢٢ لغة بمعجمٍ دلاليّ موحّد",
    en: "22 languages, one semantic glossary",
    body: "الترجمة ليست نسخًا. مصطلحات حسّاسة (الله، الجهاد، درجات الحديث…) مضبوطة بمعجمٍ واحد، مع تدقيقٍ آليّ يرصد أيّ «تحسينٍ تفسيريّ» غير مقصود قبل المراجعة البشريّة.",
  },
  {
    num: "06",
    ar: "لا ضغطَ ولا مقايضة",
    en: "No pressure, no bargaining",
    body: "لا نُجري تجاربَ تحسينٍ على لحظة الشهادة، ولا نربط الهداية بهديّةٍ أو التزام. الهديّة والمرشد وخطّة الأربعين يومًا تأتي بعد القرار، لا لاصطياده.",
  },
];

type Row = { label: string; bayyinah: string; others: string };

const COMPARE: { name: string; strength: string; rows: Row[] } = {
  name: "",
  strength: "",
  rows: [],
};

const TABLE: { platform: string; best: string; gap: string }[] = [
  {
    platform: "IslamReligion.com",
    best: "أغزر أرشيفٍ للمقالات التعريفيّة وقصص المهتدين بلغاتٍ كثيرة.",
    gap: "لا مسارَ شخصيًّا يتذكّر الزائر، ولا إسنادَ مراجعةٍ ظاهرًا على كلّ صفحة.",
  },
  {
    platform: "WhyIslam.org",
    best: "أقوى حضورٍ ميدانيّ: خطّ هاتفيّ، فعاليات، ومطبوعات.",
    gap: "المحتوى الرقميّ أقلّ عمقًا وتدرّجًا، والتغطية اللغويّة محدودة.",
  },
  {
    platform: "AboutIslam.net",
    best: "حوارٌ معاصر وأسئلةٌ حيّة وتفاعلٌ يوميّ مع القضايا.",
    gap: "الخلط بين الرأي التحريريّ والحكم الشرعيّ، وغياب تصنيف اليقين.",
  },
  {
    platform: "IslamQA",
    best: "أعمق تفصيلٍ فقهيّ وأوسع أرشيف فتاوى.",
    gap: "لغةٌ موجّهة للمسلم المتمكّن؛ قد تُرهق غير المسلم الباحث أوّل الطريق.",
  },
  {
    platform: "Discover Islam",
    best: "مطبوعاتٌ مبسّطة وتصميمٌ مريح للمبتدئ.",
    gap: "محدوديّة التفاعل والتتبّع، وقلّة معالجة الشبهات الصعبة.",
  },
];

const PROMISES = [
  "لا نُخفي خلافًا معتبرًا لتبدو الصورة أجمل.",
  "لا ننسب للنبيّ ﷺ ما لم يصحّ إسنادُه.",
  "لا نستعمل الخوف وسيلةَ إقناعٍ أولى.",
  "لا نطلب بياناتك لتقرأ.",
  "نصحّح الخطأ علنًا وبتاريخٍ مُثبَت.",
];

function WhyBayyinah() {
  void COMPARE;
  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <SiteHeader lang="ar" />

      <main id="main-content" className="pt-28 pb-24 px-6">
        {/* Hero */}
        <header className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex justify-center mb-6">
            <Logomark className="w-14 h-14" />
          </div>
          <p className="text-[10px] tracking-[0.4em] text-gold font-display uppercase mb-4">POSITIONING</p>
          <h1 className="font-arabic text-4xl md:text-5xl font-bold text-primary mb-5 text-balance leading-tight">
            لماذا البيّنة؟
          </h1>
          <p className="font-arabic text-lg text-foreground/80 leading-loose text-balance">
            هناك مواقعُ كثيرة تشرح الإسلام. البيّنة لا تنافسها في عدد المقالات — بل في شيءٍ آخر:
            أن يجد الباحثُ نفسَه مفهومًا، والمصدرَ ظاهرًا، والطريقَ واضحًا خطوةً بخطوة، بلا ضغطٍ ولا وصاية.
          </p>
          <p className="mt-4 text-sm text-muted-foreground" dir="ltr">
            A journey, not an encyclopedia — transparent sourcing, governed AI, privacy-first, 22 languages.
          </p>
        </header>

        {/* Positioning statement */}
        <section aria-labelledby="statement" className="max-w-3xl mx-auto mb-16">
          <div className="relative rounded-3xl border border-gold/40 bg-gradient-to-bl from-gold/10 to-transparent p-8 md:p-10 text-center">
            <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-px bg-gold-gradient" />
            <h2 id="statement" className="font-arabic text-sm tracking-widest text-gold mb-4">
              جملةُ التموضع
            </h2>
            <p className="font-arabic text-xl md:text-2xl leading-loose text-foreground text-balance">
              «البيّنة منصّةٌ ترافق الباحثَ عن الحقيقة — لا تُلقّنه — من أوّل سؤالٍ صادق إلى أوّل صلاة،
              بمحتوًى مُسنَدٍ شفّاف، وأدواتٍ تحترم خصوصيّته وسلامته، بلغتِه هو.»
            </p>
          </div>
        </section>

        {/* Pillars */}
        <section aria-labelledby="pillars" className="max-w-5xl mx-auto mb-20">
          <h2 id="pillars" className="font-arabic text-2xl md:text-3xl font-bold text-primary text-center mb-10">
            ستّةُ فوارقَ جوهريّة
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {PILLARS.map((p) => (
              <article
                key={p.num}
                className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-7 hover:border-gold/50 hover:shadow-elegant transition-all duration-500"
              >
                <div
                  className="absolute top-4 left-5 font-display text-6xl text-gold/10 group-hover:text-gold/20 transition-colors"
                  dir="ltr"
                >
                  {p.num}
                </div>
                <h3 className="relative font-arabic text-xl font-bold text-primary mb-1">{p.ar}</h3>
                <p className="relative text-xs text-muted-foreground mb-3 tracking-wide" dir="ltr">
                  {p.en}
                </p>
                <p className="relative font-arabic leading-loose text-foreground/80">{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Honest comparison */}
        <section aria-labelledby="compare" className="max-w-5xl mx-auto mb-20">
          <h2 id="compare" className="font-arabic text-2xl md:text-3xl font-bold text-primary text-center mb-3">
            مقارنةٌ أمينة مع منصّاتٍ نحترمها
          </h2>
          <p className="font-arabic text-center text-foreground/70 leading-loose mb-8 max-w-2xl mx-auto">
            هذه المنصّات سبقتنا وخدمت الدعوة عقودًا، وننصح بها. نذكر هنا ما تتفوّق فيه بصدق، وأين تقع البيّنة.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-border/60">
            <table className="w-full text-right border-collapse min-w-[640px]">
              <caption className="sr-only">مقارنة بين البيّنة ومنصّات التعريف بالإسلام</caption>
              <thead>
                <tr className="bg-muted/50">
                  <th scope="col" className="font-arabic text-sm font-bold text-primary p-4 border-b border-border/60">
                    المنصّة
                  </th>
                  <th scope="col" className="font-arabic text-sm font-bold text-primary p-4 border-b border-border/60">
                    ما تتفوّق فيه
                  </th>
                  <th scope="col" className="font-arabic text-sm font-bold text-primary p-4 border-b border-border/60">
                    الفجوة التي تسدّها البيّنة
                  </th>
                </tr>
              </thead>
              <tbody>
                {TABLE.map((r) => (
                  <tr key={r.platform} className="odd:bg-background even:bg-muted/20">
                    <th scope="row" className="p-4 align-top border-b border-border/40 font-display text-sm text-foreground" dir="ltr">
                      {r.platform}
                    </th>
                    <td className="p-4 align-top border-b border-border/40 font-arabic text-sm leading-loose text-foreground/80">
                      {r.best}
                    </td>
                    <td className="p-4 align-top border-b border-border/40 font-arabic text-sm leading-loose text-foreground/80">
                      {r.gap}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gold/5">
                  <th scope="row" className="p-4 align-top font-display text-sm text-gold" dir="ltr">
                    Al-Bayyinah
                  </th>
                  <td className="p-4 align-top font-arabic text-sm leading-loose text-foreground/85">
                    مسارٌ شخصيّ متدرّج، شريط ثقةٍ بالإسناد، مساعدٌ آليّ محكوم، خصوصيّة وسلامةٌ أوّلًا، ٢٢ لغة.
                  </td>
                  <td className="p-4 align-top font-arabic text-sm leading-loose text-foreground/85">
                    نعترف: أرشيفنا الفقهيّ أصغر من IslamQA، وحضورنا الميدانيّ أقلّ من WhyIslam — ولذلك نُحيل إليهما.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Promises */}
        <section aria-labelledby="promises" className="max-w-3xl mx-auto mb-20">
          <h2 id="promises" className="font-arabic text-2xl md:text-3xl font-bold text-primary text-center mb-8">
            خمسةُ عهودٍ لا نتنازل عنها
          </h2>
          <ul className="space-y-3">
            {PROMISES.map((p, i) => (
              <li
                key={p}
                className="flex items-start gap-4 rounded-xl border border-border/60 bg-card p-5 hover:border-emerald/50 transition"
              >
                <span className="shrink-0 w-9 h-9 rounded-lg bg-emerald-gradient text-emerald-foreground font-display font-bold flex items-center justify-center text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-arabic leading-loose text-foreground/85">{p}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="max-w-3xl mx-auto text-center">
          <p className="font-arabic text-foreground/75 leading-loose mb-6">
            لا نطلب منك أن تُصدّق. نطلب فقط أن تنظر — بهدوء، وبلا حكمٍ مسبق.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/learning-path"
              className="px-7 py-3.5 rounded-full bg-gold-gradient text-primary font-semibold hover:shadow-glow transition-all hover:scale-[1.02] font-arabic"
            >
              ابدأ مسارك
            </Link>
            <Link
              to="/objections"
              className="px-7 py-3.5 rounded-full border border-border text-foreground hover:bg-muted/50 transition font-arabic"
            >
              عندي اعتراضات أوّلًا
            </Link>
            <Link
              to="/transparency"
              className="px-7 py-3.5 rounded-full border border-border text-foreground hover:bg-muted/50 transition font-arabic"
            >
              الشفافيّة والتمويل
            </Link>
          </div>
        </section>

        <TrustBar path="/why-bayyinah" lang="ar" />
      </main>
    </div>
  );
}
